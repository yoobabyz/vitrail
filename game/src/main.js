// VITRAIL main fixed-timestep game loop, deterministic ?shot= capture routing, and AI turn scheduler.

class VitrailApp {
  constructor(canvas) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d');
    this.width = 1280; this.height = 720;
    this.params = new URLSearchParams(window.location.search);
    this.shotMode = this.params.get('shot');
    this.seed = Number(this.params.get('seed') || 1);
    this.staticShot = Boolean(this.shotMode);
    this.timeSec = 1.4; this.aiTimer = 0; this.showHelp = false;
    this.state = new VitrailGameState(this.seed);
    this.camera = { ...DEFAULT_CAMERA };
    this.setupInitialMode();
  }

  setupInitialMode() {
    if (this.shotMode === 'cover' || this.shotMode === 'hero') {
      this.shotScene = buildBelfrySpanHeroScene(); this.camera = { ...DEFAULT_CAMERA };
    } else if (this.shotMode === 'miss') {
      this.shotScene = buildCloseMissFeedbackScene(); this.camera = { ...this.shotScene.closeCamera };
    } else if (this.shotMode === 'atlas') {
      this.state.screen = 'atlas'; this.state.atlasFocusMap = 7;
    } else if (this.shotMode === 'victory') {
      this.shotScene = buildBelfrySpanHeroScene();
      Object.assign(this.shotScene, {
        screen: 'victory', round: 5, parTurns: 6, doctrine: 'master',
        completedMaps: new Set([1, 2, 3, 4, 5, 6, 7]),
        mapMedals: { 1: 3, 2: 3, 3: 2, 4: 3, 5: 3, 6: 2, 7: 3 },
        stats: { peakRefraction: 15, refractionCount: 3, coverMisses: 3, elevBonusDmg: 18, shatterKills: 2, losses: 0 },
        refractionBeam: null, forecast: null,
        shatteredDebris: [{ col: 7, row: 2 }, { col: 6, row: 5 }, { col: 7, row: 4 }, { col: 6, row: 3 }],
        units: this.shotScene.units.filter((u) => u.team === 'player'),
        computeEarnedMedals: () => ({ count: 3, items: [
          { label: 'Zero Wardens Lost', earned: true },
          { label: 'Cleared in 5 Turns (Par 6)', earned: true },
          { label: '3 Prism Refraction Chains', earned: true },
        ] }),
      });
    } else {
      this.state.loadMap(1, this.seed);
    }
  }

  selectAbility(idx) {
    const active = this.state.getActiveUnit();
    if (!active || active.team !== 'player') return;
    this.state.selectedAbilityIdx = Math.max(0, Math.min(2, idx));
    const ab = WARDEN_CLASSES[active.cls].abilities[this.state.selectedAbilityIdx];
    if (ab && (ab.stance || ab.guard)) { this.state.executeActiveAbilityOnTile(getTileAt(this.state, active.col, active.row)); return; }
    vitrailAudio.playSelect(); this.state.recomputeHighlights();
    if (this.state.hoveredTile) this.state.previewTileHover(this.state.hoveredTile);
  }

  endPlayerTurn() {
    const active = this.state.getActiveUnit();
    if (!active || active.team !== 'player') return;
    this.state.advanceTurn(); vitrailAudio.playTurnBell();
  }

  update(dt) {
    this.timeSec += dt;
    if (this.staticShot) return;
    const st = this.state;
    if (st.activeAnimation) { st.activeAnimation.timer -= dt; if (st.activeAnimation.timer <= 0) st.activeAnimation = null; }
    if (st.missBanner) { st.missBanner.timer -= dt; if (st.missBanner.timer <= 0) st.missBanner = null; }
    if (st.screen === 'combat') {
      const active = st.getActiveUnit();
      if (active && active.team === 'enemy') {
        this.aiTimer += dt;
        if (this.aiTimer >= 0.42) { this.aiTimer = 0; st.runEnemyTurn(); }
      } else this.aiTimer = 0;
    }
  }

  renderFrame() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    if (this.shotMode === 'victory' && this.shotScene) { renderVictoryCodexScreen(ctx, this.shotScene, this.camera, this.timeSec, false); return; }
    if (this.state.screen === 'atlas') { renderRoseAtlasScreen(ctx, this.state, this.timeSec); return; }
    if (this.state.screen === 'victory' || this.state.screen === 'defeat') { renderVictoryCodexScreen(ctx, this.state, this.camera, this.timeSec, this.state.screen === 'defeat'); return; }

    const scene = this.shotScene || this.buildLiveRenderScene();
    ctx.drawImage(buildBackdropLayer(this.width, this.height, scene.weather.id), 0, 0);
    renderAtmosphericMotes(ctx, this.width, this.height, this.timeSec, scene.weather.id);
    renderBoardAndEntities(ctx, scene, this.camera, this.timeSec, {
      onDrawUnit: (c, unit, ux, uy, tile, cam, t) => renderUnitFigure(c, unit, ux, uy, tile, cam, t),
    });
    renderRefractionComboEffects(ctx, scene, this.camera, this.timeSec);
    renderCombatHud(ctx, scene, this.timeSec);
    if (this.showHelp) this.renderQuickHelpOverlay(ctx);
  }

  buildLiveRenderScene() {
    const st = this.state;
    return {
      screen: st.screen, mapIndex: st.mapIndex, mapTotal: st.mapTotal, actName: st.actName, mapName: st.mapName,
      round: st.round, defeated: st.defeated, totalEnemies: st.totalEnemies, weather: st.weather,
      cols: st.cols, rows: st.rows, tiles: st.tiles, units: st.units, moveTiles: st.moveTiles, attackTiles: st.attackTiles,
      turnOrder: st.getTurnOrderDisplay(), selectedUnitId: st.selectedUnitId, selectedAbilityIdx: st.selectedAbilityIdx,
      refractionBeam: st.refractionBeam, forecast: st.forecast, missBanner: st.missBanner, activeAnimation: st.activeAnimation, combatLog: st.combatLog, shatteredDebris: st.shatteredDebris,
    };
  }

  renderQuickHelpOverlay(ctx) {
    drawLeadPlaque(ctx, 350, 170, 580, 340, { border: VITRAIL_PALETTE.goldBright });
    ctx.save(); ctx.textAlign = 'center'; ctx.font = 'bold 22px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright;
    ctx.fillText('VITRAIL — TACTICS GUIDE', 640, 212);
    const lines = [
      '• Click highlighted gold-rim glass tiles to move your active Warden.',
      '• Press [1] [2] [3] or click skills, then hover enemies to preview Hit % & Damage.',
      '• PRISM REFRACTION: Fire through allied Thurifer / Spires for +5 DMG & Cover Bypass.',
      '• FRACTURE RISK: Refracting cracks glass under shooter (-30% DEF; 2nd crack shatters!).',
      '• [SPACE] End Turn  ·  [Z] Undo  ·  [R] Restart  ·  [C] 18-Map Atlas  ·  [M] Mute',
    ];
    ctx.textAlign = 'left'; ctx.font = '14px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster;
    lines.forEach((ln, i) => ctx.fillText(ln, 384, 260 + i * 38));
    ctx.textAlign = 'center'; ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#74e3c5';
    ctx.fillText('Press [H] to close', 640, 476);
    ctx.restore();
  }

  start() {
    attachVitrailInput(this);
    this.renderFrame();
    if (!this.staticShot) {
      let last = performance.now();
      const step = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        this.update(dt); this.renderFrame(); requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('vitrail-canvas');
  if (!canvas) return;
  const app = new VitrailApp(canvas);
  window.__VITRAIL_APP__ = app;
  app.start();
});
