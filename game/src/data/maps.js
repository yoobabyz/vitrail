// 18 handcrafted campaign maps across 3 Rose-Window Acts plus deterministic shot builders for VITRAIL.

const VITRAIL_CAMPAIGN_MAPS = [
  { id: 1, act: 1, actName: 'ACT I', name: 'NAVE CROSSING', layout: 'bridge', weatherIdx: 0, objectiveType: 'rout', objectiveLabel: 'DEFEAT FORCE', parTurns: 6, relic: 'Lead Sight Pin', enemies: ['reaver','reaver','leadbow','hulk'], note: 'Twin ochre spans over a sapphire canal.' },
  { id: 2, act: 1, actName: 'ACT I', name: 'LEAD CLOISTER', layout: 'terrace', weatherIdx: 0, objectiveType: 'hold', objectiveLabel: 'HOLD BELFRY 5T', parTurns: 5, relic: 'Annealed Ward', enemies: ['reaver','hulk','leadbow','blight'], note: 'Defend elevated buttress terraces.' },
  { id: 3, act: 1, actName: 'ACT I', name: 'SUNKEN FONT', layout: 'canal_split', weatherIdx: 1, objectiveType: 'rout', objectiveLabel: 'DEFEAT FORCE', parTurns: 6, relic: 'Gale Vane', enemies: ['reaver','leadbow','leadbow','faultsapper'], note: 'Crosswind boosts shove distance into canal.' },
  { id: 4, act: 1, actName: 'ACT I', name: 'PILLAR APSE', layout: 'pillars', weatherIdx: 3, objectiveType: 'escort', objectiveLabel: 'ESCORT RELIC', parTurns: 6, relic: 'Nocturne Came', enemies: ['hulk','reaver','blight','leadbow'], note: 'Dense stone buttresses reward Prism bounce.' },
  { id: 5, act: 1, actName: 'ACT I', name: 'BROKEN MULLION', layout: 'fractured', weatherIdx: 2, objectiveType: 'idol', objectiveLabel: 'SHATTER IDOL', parTurns: 6, relic: 'Crackling Core', enemies: ['faultsapper','reaver','hulk','blight'], note: 'Pre-cracked glass lanes amplify Shatter Storm.' },
  { id: 6, act: 1, actName: 'ACT I', name: 'BELL-KEEPER GATE', layout: 'boss_sanctum', weatherIdx: 2, objectiveType: 'rout', objectiveLabel: 'SLAY BOSS', parTurns: 7, relic: 'Belfry Signet', enemies: ['bellgolem','reaver','leadbow','blight'], note: 'Act I Boss guards the rising sanctum stair.' },
  { id: 7, act: 2, actName: 'ACT II', name: 'BELFRY SPAN', layout: 'belfry_span', weatherIdx: 0, objectiveType: 'rout', objectiveLabel: 'DEFEAT FORCE', parTurns: 6, relic: 'Chartres Prism Lens', enemies: ['reaver','hulk','leadbow','blight'], note: 'High terrace, sapphire canal & relay spires.' },
  { id: 8, act: 2, actName: 'ACT II', name: 'CLERESTORY ARCH', layout: 'terrace', weatherIdx: 1, objectiveType: 'hold', objectiveLabel: 'HOLD ARCH 6T', parTurns: 6, relic: 'Archway Brace', enemies: ['hulk','hulk','leadbow','faultsapper','blight'], note: 'Narrow high spans punish low-ground fire.' },
  { id: 9, act: 2, actName: 'ACT II', name: 'CHOIR TRIFORIUM', layout: 'pillars', weatherIdx: 3, objectiveType: 'rout', objectiveLabel: 'DEFEAT FORCE', parTurns: 6, relic: 'Vesper Lens', enemies: ['reaver','reaver','blight','leadbow','hulk'], note: 'Eclipse shadows raise cover defense +15%.' },
  { id: 10, act: 2, actName: 'ACT II', name: 'GLAZIER KILN', layout: 'fractured', weatherIdx: 2, objectiveType: 'idol', objectiveLabel: 'SHATTER IDOL', parTurns: 6, relic: 'Molten Tongs', enemies: ['faultsapper','faultsapper','hulk','leadbow','blight'], note: 'Shatter cracked panes to drop foes below.' },
  { id: 11, act: 2, actName: 'ACT II', name: 'SHATTER CAUSEWAY', layout: 'canal_split', weatherIdx: 1, objectiveType: 'escort', objectiveLabel: 'ESCORT RELIC', parTurns: 6, relic: 'Crown Anchor', enemies: ['reaver','hulk','leadbow','blight','faultsapper'], note: 'Twin spires link diagonally across the chasm.' },
  { id: 12, act: 2, actName: 'ACT II', name: 'OBSIDIAN CARILLON', layout: 'boss_sanctum', weatherIdx: 3, objectiveType: 'rout', objectiveLabel: 'SLAY BOSS', parTurns: 7, relic: 'Carillon Heart', enemies: ['bellgolem','hulk','leadbow','blight','reaver'], note: 'Act II Boss flanked by shadowed arbalests.' },
  { id: 13, act: 3, actName: 'ACT III', name: 'ROSE GALLERY', layout: 'belfry_span', weatherIdx: 2, objectiveType: 'rout', objectiveLabel: 'DEFEAT FORCE', parTurns: 7, relic: 'Rose Facet', enemies: ['reaver','hulk','leadbow','blight','faultsapper'], note: 'Triple-tier rose terrace under Shatter Storm.' },
  { id: 14, act: 3, actName: 'ACT III', name: 'CENSER BALCONY', layout: 'terrace', weatherIdx: 1, objectiveType: 'hold', objectiveLabel: 'HOLD BALCONY 6T', parTurns: 6, relic: 'Gilded Chain', enemies: ['hulk','reaver','reaver','leadbow','blight'], note: 'Steep drop-offs reward Vault Shove & Hook.' },
  { id: 15, act: 3, actName: 'ACT III', name: 'TRANSEPT CHASM', layout: 'canal_split', weatherIdx: 3, objectiveType: 'escort', objectiveLabel: 'ESCORT RELIC', parTurns: 7, relic: 'Lead Mantle', enemies: ['hulk','leadbow','leadbow','blight','faultsapper'], note: 'Suspended glass bridges over deep void.' },
  { id: 16, act: 3, actName: 'ACT III', name: 'CROWN BUTTRESS', layout: 'pillars', weatherIdx: 2, objectiveType: 'idol', objectiveLabel: 'SHATTER IDOL', parTurns: 7, relic: 'Sanctum Prism', enemies: ['hulk','hulk','faultsapper','blight','leadbow'], note: 'Refract around fortress pillars to crack core.' },
  { id: 17, act: 3, actName: 'ACT III', name: 'VESPER SPIRE', layout: 'fractured', weatherIdx: 3, objectiveType: 'rout', objectiveLabel: 'DEFEAT FORCE', parTurns: 7, relic: 'Twilight Came', enemies: ['reaver','hulk','leadbow','blight','blight','faultsapper'], note: 'Fragile crystal floor rewards precise footing.' },
  { id: 18, act: 3, actName: 'ACT III', name: 'THE GREAT VITRAIL', layout: 'boss_sanctum', weatherIdx: 2, objectiveType: 'rout', objectiveLabel: 'SLAY GRAND BOSS', parTurns: 8, relic: 'Master Glazier Crown', enemies: ['bellgolem','hulk','leadbow','blight','faultsapper','reaver'], note: 'Grand finale atop the cathedral rose lightbox.' },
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
  return {
    screen: 'combat', mapIndex: 7, mapTotal: 18, actName: 'ACT II', mapName: 'BELFRY SPAN',
    round: 3, defeated: 2, totalEnemies: 6, weather: CATHEDRAL_WEATHERS[0],
    cols: built.cols, rows: built.rows, tiles: built.tiles,
    units: [
      { id: 'w1', team: 'player', cls: 'arbalest', name: 'Prism Arbalest', col: 1, row: 3, hp: 14, maxHp: 14, ap: 2, maxAp: 2, facing: 1, pose: 'aim', active: true, cover: false },
      { id: 'w2', team: 'player', cls: 'thurifer', name: 'Siphon Thurifer', col: 4, row: 3, hp: 15, maxHp: 15, ap: 1, maxAp: 2, facing: 1, pose: 'prism', prismStance: true, cover: false },
      { id: 'w3', team: 'player', cls: 'ram', name: 'Belfry Ram', col: 4, row: 5, hp: 20, maxHp: 22, ap: 2, maxAp: 2, facing: 1, pose: 'brace', guard: true, cover: true },
      { id: 'w4', team: 'player', cls: 'halberdier', name: 'Censer Halberdier', col: 1, row: 5, hp: 17, maxHp: 17, ap: 2, maxAp: 2, facing: 1, pose: 'ready', cover: false },
      { id: 'e1', team: 'enemy', cls: 'reaver', name: 'Shard Reaver', col: 7, row: 2, hp: 11, maxHp: 13, ap: 2, maxAp: 2, facing: -1, pose: 'ready', targeted: true, previewDmg: 15, cover: true },
      { id: 'e2', team: 'enemy', cls: 'hulk', name: 'Obsidian Hulk', col: 6, row: 5, hp: 18, maxHp: 21, ap: 2, maxAp: 2, facing: -1, pose: 'ready', cover: false },
      { id: 'e3', team: 'enemy', cls: 'leadbow', name: 'Lead Arbalest', col: 7, row: 4, hp: 12, maxHp: 12, ap: 2, maxAp: 2, facing: -1, pose: 'aim', cover: false },
      { id: 'e4', team: 'enemy', cls: 'blight', name: 'Blight Caster', col: 8, row: 1, hp: 13, maxHp: 13, ap: 2, maxAp: 2, facing: -1, pose: 'ready', cover: false },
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
      { tag: 'STANCE', text: 'Thurifer raised Prism (Prism Chain +5)', tone: 'gold' },
      { tag: 'MISS', text: 'Leadbow MISSED Ram (Cover -45%)', tone: 'carmine' },
    ],
  };
}

function buildCloseMissFeedbackScene() {
  const scene = buildBelfrySpanHeroScene();
  Object.assign(scene, { actName: 'ACT II', mapIndex: 8, mapName: 'CLERESTORY ARCH', round: 4, defeated: 3, totalEnemies: 6, weather: CATHEDRAL_WEATHERS[1] });
  Object.assign(scene.tiles[4][3], { elev: 2, mat: 'ochre' });
  Object.assign(scene.tiles[4][4], { elev: 2, mat: 'sanctum', prop: 'pillar' });
  Object.assign(scene.tiles[4][5], { elev: 1, mat: 'verdigris' });
  Object.assign(scene.tiles[4][6], { elev: 1, mat: 'cobalt' });
  Object.assign(scene.tiles[3][3], { elev: 2, mat: 'verdigris' });
  Object.assign(scene.tiles[5][5], { elev: 1, state: 'cracked' });
  scene.tiles[6][3].prop = null;

  scene.units = [
    { id: 'w3', team: 'player', cls: 'ram', name: 'Belfry Ram', col: 3, row: 4, hp: 20, maxHp: 22, ap: 2, maxAp: 2, facing: 1, pose: 'brace', guard: true, cover: true },
    { id: 'w5', team: 'player', cls: 'sapper', name: 'Glassblower Sapper', col: 2, row: 5, hp: 15, maxHp: 15, ap: 2, maxAp: 2, facing: 1, pose: 'ready', active: true, cover: false },
    { id: 'e3', team: 'enemy', cls: 'leadbow', name: 'Lead Arbalest', col: 6, row: 4, hp: 12, maxHp: 12, ap: 0, maxAp: 2, facing: -1, pose: 'aim', cover: false },
    { id: 'e2', team: 'enemy', cls: 'hulk', name: 'Obsidian Hulk', col: 5, row: 6, hp: 16, maxHp: 21, ap: 2, maxAp: 2, facing: -1, pose: 'ready', cover: false },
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
    { tag: 'MISS', text: 'Roll 61 vs 32% (Cover -45%, Low -15%)', tone: 'carmine' },
    { tag: 'TURN', text: 'Turn advances cleanly to Sapper', tone: 'gold' },
  ];
  scene.closeCamera = { tileW: 102, tileH: 51, elevH: 20, slabH: 22, originX: 604, originY: 104, zoom: 1.46 };
  return scene;
}
