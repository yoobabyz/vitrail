// Turn-order initiative queue, AP resolution, 1-step Undo, objective checks, and campaign progression state.

class VitrailGameState {
  constructor(seed) {
    this.rng = createSeededRng(seed || 107);
    this.screen = 'combat';
    this.doctrine = 'master';
    this.selectedSquad = ['arbalest', 'thurifer', 'ram', 'halberdier'];
    this.completedMaps = new Set([1, 2, 3, 4, 5, 6]);
    this.mapMedals = { 1: 3, 2: 3, 3: 2, 4: 3, 5: 3, 6: 2 };
    this.unlockedRelics = ['Chartres Prism Lens'];
    this.currentMapNum = 7; this.atlasFocusMap = 7;
    this.cols = 9; this.rows = 8; this.tiles = []; this.units = [];
    this.turnQueue = []; this.turnPointer = 0; this.round = 1;
    this.defeated = 0; this.totalEnemies = 0;
    this.weather = CATHEDRAL_WEATHERS[0];
    this.objectiveType = 'rout'; this.objectiveLabel = 'DEFEAT FORCE'; this.parTurns = 6;
    this.selectedUnitId = null; this.selectedAbilityIdx = 0; this.hoveredTile = null;
    this.moveTiles = []; this.attackTiles = [];
    this.forecast = null; this.refractionBeam = null; this.missBanner = null;
    this.activeAnimation = null; this.undoSnapshot = null; this.combatLog = []; this.shatteredDebris = [];
    this.stats = { peakRefraction: 0, refractionCount: 0, coverMisses: 0, elevBonusDmg: 0, shatterKills: 0, losses: 0 };
  }

  loadMap(mapNum, seedOverride) {
    const def = getCampaignMapDefinition(mapNum);
    this.currentMapNum = def.id; this.atlasFocusMap = def.id;
    this.actName = def.actName; this.mapName = def.name;
    this.mapIndex = def.id; this.mapTotal = VITRAIL_CAMPAIGN_MAPS.length;
    this.objectiveType = def.objectiveType; this.objectiveLabel = def.objectiveLabel; this.parTurns = def.parTurns;
    this.weather = CATHEDRAL_WEATHERS[def.weatherIdx % CATHEDRAL_WEATHERS.length];
    this.rng = createSeededRng(seedOverride || def.id * 919 + 17);

    const built = instantiateMapBoard(def, this.selectedSquad, this.doctrine);
    this.cols = built.cols; this.rows = built.rows; this.tiles = built.tiles; this.units = built.units;
    this.round = 1; this.defeated = 0;
    this.totalEnemies = this.units.filter((u) => u.team === 'enemy').length;
    this.screen = 'combat'; this.missBanner = null; this.activeAnimation = null; this.undoSnapshot = null; this.shatteredDebris = [];
    this.combatLog = [
      { tag: 'BRIEF', text: `${def.name} · ${def.objectiveLabel}`, tone: 'gold' },
      { tag: 'TIP', text: 'Aim Prism Shot through Thurifer/Spire (+5 DMG)', tone: 'gold' },
    ];
    this.stats = { peakRefraction: 0, refractionCount: 0, coverMisses: 0, elevBonusDmg: 0, shatterKills: 0, losses: 0 };
    this.rebuildTurnQueue();
    this.beginActiveTurn();
  }

  rebuildTurnQueue() {
    const alive = this.units.filter((u) => u.hp > 0);
    alive.sort((a, b) => {
      const sa = a.team === 'player' ? WARDEN_CLASSES[a.cls].speed : OBSIDIAN_CLASSES[a.cls].speed;
      const sb = b.team === 'player' ? WARDEN_CLASSES[b.cls].speed : OBSIDIAN_CLASSES[b.cls].speed;
      return sb !== sa ? sb - sa : a.team === 'player' ? -1 : 1;
    });
    this.turnQueue = alive.map((u) => u.id);
    this.turnPointer = 0;
  }

  getActiveUnit() {
    const id = this.turnQueue[this.turnPointer];
    return this.units.find((u) => u.id === id && u.hp > 0) || null;
  }

  getTurnOrderDisplay() {
    const list = [];
    const aliveIds = this.turnQueue.filter((id) => this.units.some((u) => u.id === id && u.hp > 0));
    if (!aliveIds.length) return list;
    const startIdx = Math.max(0, aliveIds.indexOf(this.turnQueue[this.turnPointer]));
    for (let i = 0; i < Math.min(8, aliveIds.length); i++) {
      const u = this.units.find((x) => x.id === aliveIds[(startIdx + i) % aliveIds.length]);
      if (u) list.push({ id: u.id, cls: u.cls, team: u.team, active: i === 0 });
    }
    return list;
  }

  pushLog(tag, text, tone) {
    this.combatLog.unshift({ tag, text, tone: tone || 'gold' });
    if (this.combatLog.length > 4) this.combatLog.length = 4;
  }

  beginActiveTurn() {
    for (const u of this.units) { u.active = false; u.targeted = false; u.previewDmg = 0; }
    const active = this.getActiveUnit();
    if (!active) { this.advanceTurn(); return; }
    active.active = true; active.ap = active.maxAp; active.movedThisTurn = false;
    active.guard = false; active.prismStance = active.cls === 'thurifer';
    this.selectedUnitId = active.id; this.selectedAbilityIdx = active.cls === 'arbalest' ? 1 : 0;
    this.undoSnapshot = null; this.forecast = null; this.refractionBeam = null;
    this.refreshUnitCoverBadges();
    computeEnemyIntents(this);
    if (active.team === 'player') this.recomputeHighlights();
    else { this.moveTiles = []; this.attackTiles = []; }
  }

  refreshUnitCoverBadges() {
    for (const u of this.units) {
      if (u.hp <= 0) continue;
      u.cover = this.units.some((f) => f.hp > 0 && f.team !== u.team && evaluateCoverBetween(this, f, u).kind !== 'none');
    }
  }

  recomputeHighlights() {
    const active = this.getActiveUnit();
    if (!active || active.team !== 'player') { this.moveTiles = []; this.attackTiles = []; return; }
    this.moveTiles = active.ap > 0 && !active.movedThisTurn ? computeMoveRange(this, active) : [];
    const ab = WARDEN_CLASSES[active.cls].abilities[this.selectedAbilityIdx] || WARDEN_CLASSES[active.cls].abilities[0];
    this.attackTiles = [];
    if (active.ap <= 0) return;

    if (ab.dmg < 0 || ab.grantAp) {
      for (const ally of this.units) {
        if (ally.hp > 0 && ally.team === 'player' && tileDistance(active, ally) <= ab.range) {
          this.attackTiles.push({ col: ally.col, row: ally.row, kind: 'relay' });
        }
      }
    } else if (ab.range > 0) {
      for (const foe of this.units) {
        if (foe.hp <= 0 || foe.team === 'player') continue;
        if (tileDistance(active, foe) <= ab.range || findBestRefractionPath(this, active, foe, ab)) {
          this.attackTiles.push({ col: foe.col, row: foe.row, kind: 'range' });
        }
      }
      if (ab.refract) {
        for (const relay of collectPrismRelays(this, active)) {
          if (tileDistance(active, relay) <= ab.range) this.attackTiles.push({ col: relay.col, row: relay.row, kind: 'relay' });
        }
      }
    }
  }

  previewTileHover(tile) {
    this.hoveredTile = tile;
    for (const u of this.units) { u.targeted = false; u.previewDmg = 0; }
    this.forecast = null; this.refractionBeam = null;
    const active = this.getActiveUnit();
    if (!active || active.team !== 'player' || active.ap <= 0 || !tile) return;

    const ab = WARDEN_CLASSES[active.cls].abilities[this.selectedAbilityIdx] || WARDEN_CLASSES[active.cls].abilities[0];
    const targetUnit = getUnitAt(this, tile.col, tile.row);
    if (!targetUnit || targetUnit.team !== 'enemy' || ab.dmg <= 0) return;
    if (tileDistance(active, targetUnit) > ab.range && !findBestRefractionPath(this, active, targetUnit, ab)) return;

    const fc = computeAttackForecast(this, active, ab, targetUnit);
    this.forecast = fc; targetUnit.targeted = true; targetUnit.previewDmg = fc.finalDmg;
    if (fc.refractPath) {
      this.refractionBeam = {
        from: { col: active.col, row: active.row },
        relay: { col: fc.refractPath.relay.col, row: fc.refractPath.relay.row },
        to: { col: targetUnit.col, row: targetUnit.row },
        baseDmg: fc.baseDmg, finalDmg: fc.finalDmg, hitPct: fc.hitPct,
        lethal: fc.lethal, bonusDmg: fc.refractPath.bonusDmg, previewMode: true,
      };
    }
  }

  moveActiveUnitTo(col, row) {
    const active = this.getActiveUnit();
    if (!active || active.team !== 'player' || active.ap <= 0 || active.movedThisTurn) return false;
    if (!this.moveTiles.some((t) => t.col === col && t.row === row)) return false;

    this.undoSnapshot = { unitId: active.id, col: active.col, row: active.row, ap: active.ap, facing: active.facing };
    active.facing = col >= active.col ? 1 : -1;
    active.col = col; active.row = row; active.ap = Math.max(0, active.ap - 1); active.movedThisTurn = true;
    this.missBanner = null; vitrailAudio.playStep();
    this.refreshUnitCoverBadges(); computeEnemyIntents(this); this.recomputeHighlights();
    return true;
  }

  undoLastMove() {
    if (!this.undoSnapshot) return false;
    const u = this.units.find((x) => x.id === this.undoSnapshot.unitId);
    if (!u || !u.active) return false;
    Object.assign(u, { col: this.undoSnapshot.col, row: this.undoSnapshot.row, ap: this.undoSnapshot.ap, facing: this.undoSnapshot.facing, movedThisTurn: false });
    this.undoSnapshot = null; vitrailAudio.playSelect();
    this.refreshUnitCoverBadges(); computeEnemyIntents(this); this.recomputeHighlights();
    return true;
  }

  executeActiveAbilityOnTile(tile) {
    const active = this.getActiveUnit();
    if (!active || active.team !== 'player' || active.ap <= 0) return false;
    const cls = WARDEN_CLASSES[active.cls];
    const ab = cls.abilities[this.selectedAbilityIdx] || cls.abilities[0];

    if (ab.stance === 'prism' || ab.guard) {
      if (ab.stance) active.prismStance = true; else active.guard = true;
      active.ap = Math.max(0, active.ap - ab.ap); this.undoSnapshot = null;
      this.pushLog(ab.stance ? 'STANCE' : 'GUARD', ab.stance ? `${cls.short} raised Prism (Prism Chain +5)` : `${cls.short} braced Came Bulwark (-30% Hit)`, 'gold');
      vitrailAudio.playSelect(); this.refreshUnitCoverBadges(); this.recomputeHighlights();
      return true;
    }
    if (ab.summonSpire && tile && isTileWalkable(this, tile.col, tile.row) && tileDistance(active, tile) <= ab.range) {
      tile.prop = 'spire'; active.ap = Math.max(0, active.ap - ab.ap); this.undoSnapshot = null;
      this.pushLog('SPIRE', `${cls.short} planted Crystal Relay Spire`, 'gold');
      vitrailAudio.playRefractShot(); this.recomputeHighlights();
      return true;
    }

    const target = tile ? getUnitAt(this, tile.col, tile.row) : null;
    if (!target) return false;

    if (target.team === 'player' && (ab.dmg < 0 || ab.grantAp) && tileDistance(active, target) <= ab.range) {
      if (ab.dmg < 0) {
        target.hp = Math.min(target.maxHp, target.hp + Math.abs(ab.dmg));
        if (ab.mendTile) annealGlassTile(this, target.col, target.row);
        this.pushLog('ANNEAL', `${cls.short} restored ${target.name} & sealed tile`, 'gold');
      } else {
        target.ap = Math.min(target.maxAp + 1, target.ap + 1);
        this.pushLog('ORDER', `${cls.short} granted +1 AP to ${target.name}`, 'gold');
      }
      active.ap = Math.max(0, active.ap - ab.ap); this.undoSnapshot = null;
      vitrailAudio.playSelect(); this.recomputeHighlights();
      return true;
    }

    if (target.team === 'enemy' && ab.dmg > 0) {
      if (tileDistance(active, target) > ab.range && !findBestRefractionPath(this, active, target, ab)) return false;
      active.facing = target.col >= active.col ? 1 : -1;
      const result = resolveCombatStrike(this, active, ab, target, this.rng);
      active.ap = Math.max(0, active.ap - ab.ap);
      this.undoSnapshot = null; this.forecast = null; this.refractionBeam = null;

      if (result.hit) {
        if (result.forecast.refractPath) {
          this.stats.refractionCount++;
          this.stats.peakRefraction = Math.max(this.stats.peakRefraction, result.forecast.finalDmg);
          vitrailAudio.playRefractShot();
          this.pushLog('PRISM', `${cls.short} refracted ${result.forecast.finalDmg} DMG (+${result.forecast.refractPath.bonusDmg})`, 'gold');
        } else {
          vitrailAudio.playHit();
          this.pushLog('STRIKE', `${cls.short} hit ${target.name} for ${result.forecast.finalDmg} DMG`, 'gold');
        }
        if (result.forecast.elevDiff > 0) this.stats.elevBonusDmg += 4;
        if (result.shatterKill) this.stats.shatterKills++;
        if (result.fractureOutcome !== 'none') vitrailAudio.playCrack();
        if (result.killed) { this.defeated++; this.shatteredDebris.push({ col: target.col, row: target.row }); }
        this.activeAnimation = { kind: result.forecast.refractPath ? 'refract_hit' : 'hit', from: { col: active.col, row: active.row }, relay: result.forecast.refractPath ? result.forecast.refractPath.relay : null, to: { col: target.col, row: target.row }, dmg: result.forecast.finalDmg, timer: 0.75 };
      } else {
        vitrailAudio.playMissDeflect();
        this.pushLog('MISS', `${cls.short} MISSED (${result.forecast.hitPct}% · Roll ${result.roll})`, 'carmine');
        this.missBanner = { headline: result.reasonHeadline, subline: result.reasonSubline, from: { col: active.col, row: active.row }, to: { col: target.col, row: target.row }, timer: 2.2 };
      }
      this.refreshUnitCoverBadges(); this.checkVictoryOrDefeat();
      if (this.screen === 'combat') { this.recomputeHighlights(); if (active.ap <= 0) this.advanceTurn(); }
      return true;
    }
    return false;
  }

  runEnemyTurn() {
    const enemy = this.getActiveUnit();
    if (!enemy || enemy.team !== 'enemy') return;
    const plan = chooseEnemyAction(this, enemy);
    if (plan.moveTo) {
      enemy.facing = plan.moveTo.col >= enemy.col ? 1 : -1;
      enemy.col = plan.moveTo.col; enemy.row = plan.moveTo.row; vitrailAudio.playStep();
    }
    if (plan.attack) {
      const target = plan.attack.target;
      enemy.facing = target.col >= enemy.col ? 1 : -1;
      const result = resolveCombatStrike(this, enemy, plan.ability, target, this.rng);
      if (result.hit) {
        vitrailAudio.playHit();
        this.pushLog('ENEMY', `${enemy.name} struck ${target.name} for ${result.forecast.finalDmg}`, 'carmine');
        if (result.killed) this.stats.losses++;
      } else {
        this.stats.coverMisses++; vitrailAudio.playMissDeflect();
        this.pushLog('MISS', `${enemy.name} MISSED ${target.name} (${result.forecast.hitPct}%)`, 'carmine');
        this.missBanner = { headline: result.reasonHeadline, subline: result.reasonSubline, from: { col: enemy.col, row: enemy.row }, to: { col: target.col, row: target.row }, timer: 2.4 };
      }
    }
    this.refreshUnitCoverBadges(); this.checkVictoryOrDefeat();
    if (this.screen === 'combat') this.advanceTurn();
  }

  advanceTurn() {
    if (this.screen !== 'combat') return;
    for (let step = 0; step < this.turnQueue.length; step++) {
      this.turnPointer++;
      if (this.turnPointer >= this.turnQueue.length) { this.turnPointer = 0; this.round++; vitrailAudio.playTurnBell(); }
      const next = this.getActiveUnit();
      if (next && next.hp > 0) { this.beginActiveTurn(); return; }
    }
  }

  checkVictoryOrDefeat() {
    if (!this.units.some((u) => u.team === 'player' && u.hp > 0)) { this.screen = 'defeat'; return; }
    if (!this.units.some((u) => u.team === 'enemy' && u.hp > 0) || (this.objectiveType === 'hold' && this.round > this.parTurns)) {
      this.screen = 'victory'; this.completedMaps.add(this.currentMapNum);
      const medals = this.computeEarnedMedals();
      this.mapMedals[this.currentMapNum] = Math.max(this.mapMedals[this.currentMapNum] || 0, medals.count);
      vitrailAudio.playVictory();
    }
  }

  computeEarnedMedals() {
    const noLoss = this.stats.losses === 0, underPar = this.round <= this.parTurns, prismMaster = this.stats.refractionCount >= 2;
    return {
      count: (noLoss ? 1 : 0) + (underPar ? 1 : 0) + (prismMaster ? 1 : 0),
      items: [
        { label: 'Zero Wardens Lost', earned: noLoss },
        { label: `Cleared in ${this.round} Turns (Par ${this.parTurns})`, earned: underPar },
        { label: '2+ Prism Refraction Chains', earned: prismMaster },
      ],
    };
  }
}
