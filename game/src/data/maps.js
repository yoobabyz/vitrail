// 18 handcrafted campaign maps across 3 Rose-Window Acts plus deterministic shot builders for VITRAIL.

function defineCampaignMap(id, act, name, layout, weatherIdx, objectiveType, objectiveLabel, parTurns, relic, enemies, note) {
  return { id, act, actName: act === 1 ? 'ACT I' : act === 2 ? 'ACT II' : 'ACT III', name, layout, weatherIdx, objectiveType, objectiveLabel, parTurns, relic, enemies, note };
}

const VITRAIL_CAMPAIGN_MAPS = [
  defineCampaignMap(1, 1, 'NAVE CROSSING', 'bridge', 0, 'rout', 'DEFEAT FORCE', 6, 'Lead Sight Pin', ['reaver','reaver','leadbow','hulk'], 'Twin ochre spans over a sapphire canal.'),
  defineCampaignMap(2, 1, 'LEAD CLOISTER', 'terrace', 0, 'hold', 'HOLD BELFRY 5T', 5, 'Annealed Ward', ['reaver','hulk','leadbow','blight'], 'Defend elevated buttress terraces.'),
  defineCampaignMap(3, 1, 'SUNKEN FONT', 'canal_split', 1, 'rout', 'DEFEAT FORCE', 6, 'Gale Vane', ['reaver','leadbow','leadbow','faultsapper'], 'Crosswind boosts shove distance into canal.'),
  defineCampaignMap(4, 1, 'PILLAR APSE', 'pillars', 3, 'escort', 'ESCORT RELIC', 6, 'Nocturne Came', ['hulk','reaver','blight','leadbow'], 'Dense stone buttresses reward Prism bounce.'),
  defineCampaignMap(5, 1, 'BROKEN MULLION', 'fractured', 2, 'idol', 'SHATTER IDOL', 6, 'Crackling Core', ['faultsapper','reaver','hulk','blight'], 'Pre-cracked glass lanes amplify Shatter Storm.'),
  defineCampaignMap(6, 1, 'BELL-KEEPER GATE', 'boss_sanctum', 2, 'rout', 'SLAY BOSS', 7, 'Belfry Signet', ['bellgolem','reaver','leadbow','blight'], 'Act I Boss guards the rising sanctum stair.'),
  defineCampaignMap(7, 2, 'BELFRY SPAN', 'belfry_span', 0, 'rout', 'DEFEAT FORCE', 6, 'Chartres Prism Lens', ['reaver','hulk','leadbow','blight'], 'High terrace, sapphire canal & relay spires.'),
  defineCampaignMap(8, 2, 'CLERESTORY ARCH', 'terrace', 1, 'hold', 'HOLD ARCH 6T', 6, 'Archway Brace', ['hulk','hulk','leadbow','faultsapper','blight'], 'Narrow high spans punish low-ground fire.'),
  defineCampaignMap(9, 2, 'CHOIR TRIFORIUM', 'pillars', 3, 'rout', 'DEFEAT FORCE', 6, 'Vesper Lens', ['reaver','reaver','blight','leadbow','hulk'], 'Eclipse shadows raise cover defense +15%.'),
  defineCampaignMap(10, 2, 'GLAZIER KILN', 'fractured', 2, 'idol', 'SHATTER IDOL', 6, 'Molten Tongs', ['faultsapper','faultsapper','hulk','leadbow','blight'], 'Shatter cracked panes to drop foes below.'),
  defineCampaignMap(11, 2, 'SHATTER CAUSEWAY', 'canal_split', 1, 'escort', 'ESCORT RELIC', 6, 'Crown Anchor', ['reaver','hulk','leadbow','blight','faultsapper'], 'Twin spires link diagonally across the chasm.'),
  defineCampaignMap(12, 2, 'OBSIDIAN CARILLON', 'boss_sanctum', 3, 'rout', 'SLAY BOSS', 7, 'Carillon Heart', ['bellgolem','hulk','leadbow','blight','reaver'], 'Act II Boss flanked by shadowed arbalests.'),
  defineCampaignMap(13, 3, 'ROSE GALLERY', 'belfry_span', 2, 'rout', 'DEFEAT FORCE', 7, 'Rose Facet', ['reaver','hulk','leadbow','blight','faultsapper'], 'Triple-tier rose terrace under Shatter Storm.'),
  defineCampaignMap(14, 3, 'CENSER BALCONY', 'terrace', 1, 'hold', 'HOLD BALCONY 6T', 6, 'Gilded Chain', ['hulk','reaver','reaver','leadbow','blight'], 'Steep drop-offs reward Vault Shove & Hook.'),
  defineCampaignMap(15, 3, 'TRANSEPT CHASM', 'canal_split', 3, 'escort', 'ESCORT RELIC', 7, 'Lead Mantle', ['hulk','leadbow','leadbow','blight','faultsapper'], 'Suspended glass bridges over deep void.'),
  defineCampaignMap(16, 3, 'CROWN BUTTRESS', 'pillars', 2, 'idol', 'SHATTER IDOL', 7, 'Sanctum Prism', ['hulk','hulk','faultsapper','blight','leadbow'], 'Refract around fortress pillars to crack core.'),
  defineCampaignMap(17, 3, 'VESPER SPIRE', 'fractured', 3, 'rout', 'DEFEAT FORCE', 7, 'Twilight Came', ['reaver','hulk','leadbow','blight','blight','faultsapper'], 'Fragile crystal floor rewards precise footing.'),
  defineCampaignMap(18, 3, 'THE GREAT VITRAIL', 'boss_sanctum', 2, 'rout', 'SLAY GRAND BOSS', 8, 'Master Glazier Crown', ['bellgolem','hulk','leadbow','blight','faultsapper','reaver'], 'Grand finale atop the cathedral rose lightbox.'),
];

const DOCTRINES = [
  { id: 'apprentice', name: 'APPRENTICE', hpScale: 0.85, desc: '-15% Enemy HP' },
  { id: 'master', name: 'MASTER', hpScale: 1.0, desc: 'Standard Balance' },
  { id: 'glassbreaker', name: 'GLASSBREAKER', hpScale: 1.2, desc: '+20% Enemy HP' },
];

function getCampaignMapDefinition(mapNum) {
  return VITRAIL_CAMPAIGN_MAPS.find((m) => m.id === mapNum) || VITRAIL_CAMPAIGN_MAPS[0];
}

function instantiateMapBoard(def, squadIds, doctrineId) {
  const cols = 9, rows = 8, tiles = [];
  const doc = DOCTRINES.find((d) => d.id === doctrineId) || DOCTRINES[1];

  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      let mat = 'cobalt', elev = 1, prop = null, state = 'intact';
      if ((c === 0 || c === 8) && (r === 0 || r === 7)) { mat = 'chasm'; elev = 0; }
      else if (def.layout === 'belfry_span' || def.layout === 'bridge') {
        if (c === 4 && r !== 2 && r !== 3 && r !== 5) { mat = 'canal'; elev = 0; }
        else if (c === 4 && (r === 2 || r === 3 || r === 5)) mat = 'ochre';
        if (c <= 2 && r >= 1 && r <= 4) { elev = 2; mat = (c + r) % 2 === 0 ? 'ochre' : 'verdigris'; }
        if (c >= 6 && r >= 1 && r <= 5) { elev = r <= 2 ? 2 : 1; mat = r <= 2 ? 'ochre' : 'verdigris'; }
        if (c === 4 && r === 3) mat = 'sanctum';
        if ((c === 5 && r === 2) || (c === 3 && r === 6)) prop = 'pillar';
        if ((c === 3 && r === 1) || (c === 5 && r === 7)) prop = 'spire';
        if (c === 5 && r === 4) state = 'cracked';
      } else if (def.layout === 'terrace') {
        if (c >= 3 && c <= 5 && r >= 2 && r <= 5) { elev = 2; mat = (c + r) % 2 === 0 ? 'ochre' : 'verdigris'; }
        if (c === 4 && r === 3) mat = 'sanctum';
        if ((c === 2 && r === 0) || (c === 6 && r === 7)) { mat = 'canal'; elev = 0; }
        if ((c === 3 && r === 2) || (c === 5 && r === 5)) prop = 'pillar';
        if ((c === 2 && r === 4) || (c === 6 && r === 3)) prop = 'spire';
      } else if (def.layout === 'canal_split') {
        if ((c === 3 || c === 5) && r !== 2 && r !== 5) { mat = 'canal'; elev = 0; }
        else if (c === 4) { elev = 2; mat = r === 3 || r === 4 ? 'sanctum' : 'ochre'; }
        if ((c === 4 && r === 1) || (c === 4 && r === 6)) prop = 'spire';
        if ((c === 2 && r === 3) || (c === 6 && r === 4)) prop = 'pillar';
        if (c === 4 && r === 2) state = 'cracked';
      } else if (def.layout === 'pillars') {
        if (c >= 2 && c <= 6 && r >= 2 && r <= 5) mat = (c + r) % 2 === 0 ? 'verdigris' : 'cobalt';
        if (c === 4 && r === 3) { elev = 2; mat = 'sanctum'; }
        if ((c === 3 || c === 5) && (r === 2 || r === 5)) prop = 'pillar';
        if (c === 4 && (r === 1 || r === 6)) prop = 'spire';
      } else if (def.layout === 'fractured') {
        if ((c + r) % 3 === 0 && c >= 2 && c <= 6 && r >= 1 && r <= 6) { state = 'cracked'; mat = 'ochre'; }
        if (c >= 3 && c <= 5 && r >= 2 && r <= 5) elev = 2;
        if (c === 4 && r === 4) mat = 'sanctum';
        if ((c === 2 && r === 2) || (c === 6 && r === 5)) prop = 'pillar';
        if ((c === 5 && r === 2) || (c === 3 && r === 5)) prop = 'spire';
      } else {
        if (c >= 5 && r >= 2 && r <= 5) { elev = 2; mat = c === 6 && (r === 3 || r === 4) ? 'sanctum' : 'ochre'; }
        if (c === 3 && (r <= 1 || r >= 6)) { mat = 'canal'; elev = 0; }
        if (c === 4 && (r === 2 || r === 5)) prop = 'pillar';
        if ((c === 3 && r === 3) || (c === 5 && r === 6)) prop = 'spire';
        if (c === 5 && r === 3) state = 'cracked';
      }
      row.push({ col: c, row: r, mat, elev, prop, state });
    }
    tiles.push(row);
  }

  const playerSpawns = [{ col: 1, row: 3 }, { col: 2, row: 3 }, { col: 2, row: 5 }, { col: 1, row: 5 }];
  const enemySpawns = [{ col: 7, row: 2 }, { col: 6, row: 5 }, { col: 7, row: 4 }, { col: 8, row: 3 }, { col: 6, row: 1 }, { col: 7, row: 6 }];
  const units = [];
  const clearSpawn = (sp, fallbackMat) => {
    const t = tiles[sp.row][sp.col]; t.prop = null;
    if (t.mat === 'canal' || t.mat === 'chasm') { t.mat = fallbackMat; t.elev = 1; }
  };

  (squadIds && squadIds.length ? squadIds : ['arbalest','thurifer','ram','halberdier']).slice(0, 4).forEach((clsId, idx) => {
    const cls = WARDEN_CLASSES[clsId] || WARDEN_CLASSES.arbalest, sp = playerSpawns[idx];
    clearSpawn(sp, 'ochre');
    units.push({ id: `w${idx+1}`, team: 'player', cls: cls.id, name: cls.name, col: sp.col, row: sp.row, hp: cls.maxHp, maxHp: cls.maxHp, ap: 2, maxAp: 2, facing: 1, pose: 'ready', active: false, prismStance: cls.id === 'thurifer', guard: false, cover: false });
  });

  (def.enemies || ['reaver','hulk','leadbow','blight']).forEach((eId, idx) => {
    const cls = OBSIDIAN_CLASSES[eId] || OBSIDIAN_CLASSES.reaver, sp = enemySpawns[idx % enemySpawns.length];
    clearSpawn(sp, 'verdigris');
    const hp = Math.max(8, Math.round(cls.maxHp * doc.hpScale));
    units.push({ id: `e${idx+1}`, team: 'enemy', cls: cls.id, name: cls.name, col: sp.col, row: sp.row, hp, maxHp: hp, ap: 2, maxAp: 2, facing: -1, pose: 'ready', active: false, cover: false });
  });

  return { cols, rows, tiles, units };
}

function buildBelfrySpanHeroScene() {
  const built = instantiateMapBoard(getCampaignMapDefinition(7), ['arbalest','thurifer','ram','halberdier'], 'master');
  built.tiles[3][1].state = 'cracked';
  built.tiles[4][5].state = 'cracked';
  // Mid-battle shattered glass chasm + fallen obsidian debris showing terrain evolution
  Object.assign(built.tiles[5][5], { state: 'shattered', mat: 'chasm', elev: 0, prop: null });
  return {
    screen: 'combat', mapIndex: 7, mapTotal: 18, actName: 'ACT II', mapName: 'BELFRY SPAN',
    round: 3, defeated: 2, totalEnemies: 6, weather: CATHEDRAL_WEATHERS[0],
    cols: built.cols, rows: built.rows, tiles: built.tiles,
    shatteredDebris: [{ col: 6, row: 3 }, { col: 5, row: 6 }],
    units: [
      { id: 'w1', team: 'player', cls: 'arbalest', name: 'Prism Arbalest', col: 1, row: 3, hp: 14, maxHp: 14, ap: 2, maxAp: 2, facing: 1, pose: 'aim', active: true, cover: false },
      { id: 'w2', team: 'player', cls: 'thurifer', name: 'Siphon Thurifer', col: 4, row: 3, hp: 15, maxHp: 15, ap: 1, maxAp: 2, facing: 1, pose: 'prism', prismStance: true, cover: false },
      { id: 'w3', team: 'player', cls: 'ram', name: 'Belfry Ram', col: 4, row: 5, hp: 20, maxHp: 22, ap: 2, maxAp: 2, facing: 1, pose: 'brace', guard: true, cover: true },
      { id: 'w4', team: 'player', cls: 'halberdier', name: 'Censer Halberdier', col: 1, row: 5, hp: 17, maxHp: 17, ap: 2, maxAp: 2, facing: 1, pose: 'ready', cover: false },
      { id: 'e1', team: 'enemy', cls: 'reaver', name: 'Shard Reaver', col: 7, row: 2, hp: 11, maxHp: 13, ap: 2, maxAp: 2, facing: -1, pose: 'ready', targeted: true, previewDmg: 15, cover: true },
      { id: 'e2', team: 'enemy', cls: 'hulk', name: 'Obsidian Hulk', col: 6, row: 5, hp: 18, maxHp: 21, ap: 2, maxAp: 2, facing: -1, pose: 'ready', cover: false, intent: { kind: 'attack', dmg: 8, ranged: false } },
      { id: 'e3', team: 'enemy', cls: 'leadbow', name: 'Lead Arbalest', col: 7, row: 4, hp: 12, maxHp: 12, ap: 2, maxAp: 2, facing: -1, pose: 'aim', cover: false, intent: { kind: 'attack', dmg: 6, ranged: true } },
      { id: 'e4', team: 'enemy', cls: 'blight', name: 'Blight Caster', col: 8, row: 1, hp: 13, maxHp: 13, ap: 2, maxAp: 2, facing: -1, pose: 'ready', cover: false, intent: { kind: 'attack', dmg: 6, ranged: true } },
    ],
    moveTiles: [[0,3],[1,2],[2,2],[2,3],[1,4],[2,4],[3,3],[3,2],[3,4],[0,2],[0,4]].map(([col,row]) => ({ col, row })),
    attackTiles: [{ col: 4, row: 3, kind: 'relay' }, { col: 7, row: 2, kind: 'target' }, { col: 6, row: 5, kind: 'range' }],
    turnOrder: [
      { id: 'w1', cls: 'arbalest', team: 'player', active: true }, { id: 'e1', cls: 'reaver', team: 'enemy' },
      { id: 'w2', cls: 'thurifer', team: 'player' }, { id: 'e3', cls: 'leadbow', team: 'enemy' },
      { id: 'w4', cls: 'halberdier', team: 'player' }, { id: 'e4', cls: 'blight', team: 'enemy' },
      { id: 'w3', cls: 'ram', team: 'player' }, { id: 'e2', cls: 'hulk', team: 'enemy' },
    ],
    selectedUnitId: 'w1', selectedAbilityIdx: 1,
    refractionBeam: { from: { col: 1, row: 3 }, relay: { col: 4, row: 3 }, to: { col: 7, row: 2 }, baseDmg: 6, finalDmg: 15, hitPct: 92, lethal: true, bonusDmg: 5, previewMode: true },
    forecast: {
      abilityName: 'PRISM SHOT', attackerName: 'Prism Arbalest', defenderName: 'Shard Reaver',
      defenderHp: 11, defenderMaxHp: 13, hitPct: 92, baseDmg: 6, finalDmg: 15, lethal: true,
      modifiers: [
        { label: 'Base Prism Bolt', value: '6', tone: 'neutral' },
        { label: 'High Ground (+1 Elev)', value: '+4', tone: 'gold' },
        { label: 'Prism Chain (Thurifer)', value: '+5', tone: 'verdigris' },
        { label: 'Pillar Cover Bypassed', value: '0%', tone: 'gold' },
      ],
      riskText: 'RISK: Shooter tile cracks (-30% DEF)',
    },
    combatLog: [
      { tag: 'STANCE', text: 'Thurifer Prism Relay (+5 DMG)', tone: 'gold' },
      { tag: 'CHASM', text: 'Shattered glass drops Reaver!', tone: 'carmine' },
    ],
  };
}

function buildCloseMissFeedbackScene() {
  const scene = buildBelfrySpanHeroScene();
  Object.assign(scene, { actName: 'ACT II', mapIndex: 8, mapName: 'CLERESTORY ARCH', round: 4, defeated: 3, totalEnemies: 6, weather: CATHEDRAL_WEATHERS[1] });
  Object.assign(scene.tiles[4][3], { elev: 2, mat: 'ochre' });
  Object.assign(scene.tiles[4][4], { elev: 2, mat: 'sanctum', prop: 'pillar' });
  Object.assign(scene.tiles[4][5], { elev: 1, mat: 'verdigris', state: 'intact' });
  Object.assign(scene.tiles[4][6], { elev: 1, mat: 'cobalt' });
  Object.assign(scene.tiles[3][3], { elev: 2, mat: 'verdigris' });
  // Visible shattered glass chasm & cracked kiln glass cutting the close-up battlefield!
  Object.assign(scene.tiles[5][4], { state: 'shattered', mat: 'chasm', elev: 0, prop: null });
  Object.assign(scene.tiles[5][5], { elev: 1, mat: 'ochre', state: 'cracked', prop: null });
  Object.assign(scene.tiles[6][5], { elev: 1, mat: 'ochre', state: 'cracked', prop: null });
  scene.tiles[6][3].prop = null;

  scene.units = [
    { id: 'w3', team: 'player', cls: 'ram', name: 'Belfry Ram', col: 3, row: 4, hp: 20, maxHp: 22, ap: 2, maxAp: 2, facing: 1, pose: 'brace', guard: true, cover: true },
    { id: 'w5', team: 'player', cls: 'sapper', name: 'Glassblower Sapper', col: 2, row: 5, hp: 15, maxHp: 15, ap: 2, maxAp: 2, facing: 1, pose: 'ready', active: true, cover: false },
    { id: 'e3', team: 'enemy', cls: 'leadbow', name: 'Lead Arbalest', col: 6, row: 4, hp: 12, maxHp: 12, ap: 0, maxAp: 2, facing: -1, pose: 'aim', cover: false },
    { id: 'e2', team: 'enemy', cls: 'hulk', name: 'Obsidian Hulk', col: 5, row: 6, hp: 16, maxHp: 21, ap: 2, maxAp: 2, facing: -1, pose: 'ready', cover: false, intent: { kind: 'attack', dmg: 8, ranged: false } },
  ];
  scene.moveTiles = [[1,5],[2,4],[2,6],[3,5]].map(([col,row]) => ({ col, row }));
  scene.attackTiles = [{ col: 5, row: 6, kind: 'range' }];
  scene.selectedUnitId = 'w5'; scene.selectedAbilityIdx = 1; scene.forecast = null; scene.refractionBeam = null;
  scene.turnOrder = [
    { id: 'e3', cls: 'leadbow', team: 'enemy', active: false }, { id: 'w5', cls: 'sapper', team: 'player', active: true },
    { id: 'e2', cls: 'hulk', team: 'enemy' }, { id: 'w3', cls: 'ram', team: 'player' },
  ];
  scene.missDeflection = {
    from: { col: 6, row: 4 }, pillar: { col: 4, row: 4 }, defender: { col: 3, row: 4 },
    headline: 'MISS — FULL PILLAR COVER (-45%) + LOW GROUND (-15%)',
    subline: 'ROLL 61 vs 32% HIT  •  BELFRY RAM UNHARMED  •  TURN ADVANCES TO SAPPER',
    calloutTag: 'DEFLECTED (-60%)',
  };
  scene.combatLog = [
    { tag: 'MISS', text: 'Roll 61 vs 32% (Cover -45%)', tone: 'carmine' },
    { tag: 'TURN', text: 'Turn passes cleanly to Sapper', tone: 'gold' },
  ];
  scene.closeCamera = { tileW: 102, tileH: 51, elevH: 20, slabH: 22, originX: 604, originY: 162, zoom: 1.32 };
  return scene;
}
