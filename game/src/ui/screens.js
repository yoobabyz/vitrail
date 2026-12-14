// World-crafted Gothic Rose-Window Campaign Atlas (18 maps, 6 classes, 3 doctrines) & Sunlit Victory/Defeat Codex screens.

const ROSE_ATLAS_CENTER = { x: 372, y: 362 };
const ROSE_RING_RADII = [
  { inner: 66, outer: 132, act: 1, colors: ['#2f72ba', '#4290e0'] },
  { inner: 136, outer: 204, act: 2, colors: ['#3b947e', '#52bd9f'] },
  { inner: 208, outer: 274, act: 3, colors: ['#a63b54', '#c94c68'] },
];

function getRosePetalCoords(mapId) {
  const idx = mapId - 1, ringIdx = Math.floor(idx / 6), slot = idx % 6, ring = ROSE_RING_RADII[ringIdx];
  const a0 = -Math.PI * 0.5 + (slot / 6) * Math.PI * 2, a1 = -Math.PI * 0.5 + ((slot + 1) / 6) * Math.PI * 2;
  const aMid = (a0 + a1) * 0.5, rMid = (ring.inner + ring.outer) * 0.5;
  return { ringIdx, slot, a0, a1, aMid, rInner: ring.inner, rOuter: ring.outer, cx: ROSE_ATLAS_CENTER.x + Math.cos(aMid) * rMid, cy: ROSE_ATLAS_CENTER.y + Math.sin(aMid) * rMid };
}

function renderRoseAtlasScreen(ctx, state, timeSec) {
  const P = VITRAIL_PALETTE, { x: cx, y: cy } = ROSE_ATLAS_CENTER;
  ctx.drawImage(buildBackdropLayer(1280, 720, 'vesper'), 0, 0);
  renderAtmosphericMotes(ctx, 1280, 720, timeSec, 'vesper');

  ctx.fillStyle = makeRadGrad(ctx, cx, cy, 40, cx, cy, 355, [[0, 'rgba(255, 228, 146, 0.42)'], [0.55, 'rgba(66, 142, 220, 0.18)'], [1, 'rgba(8, 10, 16, 0)']]);
  ctx.fillRect(0, 0, 820, 720);

  drawLeadPlaque(ctx, 16, 10, 1248, 56, { border: P.brass });
  ctx.save(); ctx.textBaseline = 'middle';
  drawText(ctx, 'VITRAIL', 38, 38, `bold 24px ${FONT_SERIF}`, P.goldBright, 'left');
  drawText(ctx, 'ROSE-WINDOW CAMPAIGN ATLAS  ·  18 MAPS  ·  3 ACTS  ·  6 WARDEN CLASSES  ·  18 ABILITIES', 162, 39, `bold 13.5px ${FONT_UI}`, P.alabasterDim, 'left');
  const totalStars = Object.values(state.mapMedals || {}).reduce((a, b) => a + b, 0);
  drawText(ctx, `CAMPAIGN ${state.completedMaps.size}/18  ·  ★ ${totalStars}/54`, 1244, 38, `bold 15px ${FONT_SERIF}`, P.gold, 'right');
  ctx.restore();

  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, 296, 0, Math.PI * 2);
  ctx.fillStyle = makeRadGrad(ctx, cx - 40, cy - 40, 236, cx, cy, 298, [[0, '#323b52'], [0.7, '#181e2c'], [1, '#090b12']]);
  ctx.fill(); ctx.strokeStyle = P.brass; ctx.lineWidth = 2.6; ctx.stroke();

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 285, cy + Math.sin(a) * 285, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? '#f7c45f' : '#66c7ae'; ctx.fill(); ctx.strokeStyle = '#090c14'; ctx.lineWidth = 1.6; ctx.stroke();
  }

  const pulse = 0.82 + 0.18 * Math.sin(timeSec * 4.0);
  for (const mapDef of VITRAIL_CAMPAIGN_MAPS) {
    const geom = getRosePetalCoords(mapDef.id), ring = ROSE_RING_RADII[geom.ringIdx];
    const cleared = state.completedMaps.has(mapDef.id), selected = state.atlasFocusMap === mapDef.id;
    const stars = state.mapMedals[mapDef.id] || 0, isBoss = mapDef.id % 6 === 0;

    ctx.beginPath(); ctx.arc(cx, cy, geom.rOuter, geom.a0 + 0.024, geom.a1 - 0.024); ctx.arc(cx, cy, geom.rInner, geom.a1 - 0.024, geom.a0 + 0.024, true); ctx.closePath();
    ctx.fillStyle = makeRadGrad(ctx, geom.cx, geom.cy, 4, geom.cx, geom.cy, 64,
      selected ? [[0, '#fff7cc'], [0.42, '#f5b442'], [1, '#824b12']]
        : cleared ? [[0, '#7cc4ff'], [0.56, ring.colors[0]], [1, '#122748']]
        : geom.ringIdx === 1 ? [[0, '#52ba9e'], [0.56, '#266b5b'], [1, '#102b25']]
        : [[0, isBoss ? '#db4b68' : '#9c3754'], [0.56, isBoss ? '#852239' : '#591e34'], [1, '#1d0b17']]);
    ctx.fill();

    const midR = (geom.rInner + geom.rOuter) * 0.5;
    ctx.strokeStyle = 'rgba(11, 14, 21, 0.72)'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(geom.a0 + 0.03) * midR, cy + Math.sin(geom.a0 + 0.03) * midR); ctx.lineTo(cx + Math.cos(geom.aMid) * (geom.rOuter - 8), cy + Math.sin(geom.aMid) * (geom.rOuter - 8));
    ctx.moveTo(cx + Math.cos(geom.a1 - 0.03) * midR, cy + Math.sin(geom.a1 - 0.03) * midR); ctx.lineTo(cx + Math.cos(geom.aMid) * (geom.rInner + 8), cy + Math.sin(geom.aMid) * (geom.rInner + 8));
    ctx.stroke();

    ctx.beginPath(); ctx.arc(cx, cy, geom.rOuter, geom.a0 + 0.024, geom.a1 - 0.024); ctx.arc(cx, cy, geom.rInner, geom.a1 - 0.024, geom.a0 + 0.024, true); ctx.closePath();
    ctx.strokeStyle = selected ? `rgba(255, 244, 192, ${pulse})` : '#0b0e15'; ctx.lineWidth = selected ? 3.8 : 4.4; ctx.stroke();

    ctx.textBaseline = 'middle';
    drawText(ctx, isBoss ? `♛ ${mapDef.id}` : `${mapDef.id}`, geom.cx, geom.cy - (stars > 0 || selected ? 7 : 0), selected ? `bold 17px ${FONT_SERIF}` : `bold 14.5px ${FONT_SERIF}`, selected ? '#16100a' : P.alabaster, 'center');
    if (stars > 0) drawText(ctx, '★'.repeat(stars), geom.cx, geom.cy + 10, `bold 11px ${FONT_UI}`, P.goldBright, 'center');
    else if (selected) drawText(ctx, 'ACTIVE', geom.cx, geom.cy + 11, `bold 10px ${FONT_UI}`, '#2b1908', 'center');
  }

  for (const r of [66, 134, 206, 276]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#1b202d'; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = 'rgba(226, 184, 102, 0.40)'; ctx.lineWidth = 1; ctx.stroke();
  }

  ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fillStyle = makeRadGrad(ctx, cx, cy - 8, 6, cx, cy, 62, [[0, '#3d301e'], [1, '#101420']]);
  ctx.fill(); ctx.strokeStyle = P.goldBright; ctx.lineWidth = 3; ctx.stroke();
  ctx.textBaseline = 'middle';
  drawText(ctx, '3 ACTS', cx, cy - 16, `bold 12px ${FONT_UI}`, P.gold, 'center');
  drawText(ctx, '18 MAPS', cx, cy + 4, `bold 19px ${FONT_SERIF}`, P.alabaster, 'center');
  drawText(ctx, 'CLICK PETAL', cx, cy + 24, `bold 11px ${FONT_UI}`, '#72dbbf', 'center');
  drawText(ctx, 'INNER: ACT I (1–6)', cx - 165, 668, `bold 12px ${FONT_UI}`, '#66b2ff', 'center');
  drawText(ctx, 'MID: ACT II (7–12)', cx, 668, `bold 12px ${FONT_UI}`, '#72dbbf', 'center');
  drawText(ctx, 'OUTER: ACT III (13–18)', cx + 165, 668, `bold 12px ${FONT_UI}`, '#ff8a99', 'center');
  ctx.restore();

  const rx = 698, rw = 566, focusDef = getCampaignMapDefinition(state.atlasFocusMap), focusWeather = CATHEDRAL_WEATHERS[focusDef.weatherIdx % CATHEDRAL_WEATHERS.length];
  drawLeadPlaque(ctx, rx, 78, rw, 214, { border: P.gold });
  ctx.save(); ctx.textBaseline = 'top';
  drawText(ctx, `${focusDef.actName}  ·  MAP ${focusDef.id}/18  ·  PAR ${focusDef.parTurns} TURNS`, rx + 20, 94, `bold 12.5px ${FONT_UI}`, P.gold, 'left');
  drawText(ctx, focusDef.name, rx + 20, 114, `bold 26px ${FONT_SERIF}`, P.alabaster, 'left');
  drawText(ctx, focusDef.note, rx + 20, 150, `14px ${FONT_UI}`, P.alabasterDim, 'left');

  [['OBJECTIVE', focusDef.objectiveLabel, '#ff8a97'], ['WEATHER', focusWeather.badge, '#72dbbf'], ['RELIC REWARD', focusDef.relic, P.goldBright]].forEach(([lbl, val, col], idx) => {
    const cxBox = rx + 20 + idx * 178;
    drawLeadPlaque(ctx, cxBox, 178, 168, 52, { cut: 5, border: '#465370' });
    drawText(ctx, lbl, cxBox + 12, 187, `bold 10.5px ${FONT_UI}`, P.alabasterDim, 'left');
    drawText(ctx, val, cxBox + 12, 206, `bold 12.5px ${FONT_SERIF}`, col, 'left');
  });

  drawText(ctx, 'DOCTRINE:', rx + 20, 252, `bold 11.5px ${FONT_UI}`, P.alabasterDim, 'left');
  DOCTRINES.forEach((doc, idx) => {
    const dx = rx + 106 + idx * 148, isSel = state.doctrine === doc.id;
    drawLeadPlaque(ctx, dx, 242, 138, 34, { cut: 5, fillTop: isSel ? 'rgba(78, 60, 26, 0.96)' : 'rgba(20, 26, 40, 0.92)', border: isSel ? P.goldBright : '#465370' });
    drawText(ctx, doc.name, dx + 69, 253, `bold 12px ${FONT_UI}`, isSel ? P.goldBright : P.alabasterDim, 'center');
  });
  ctx.restore();

  drawLeadPlaque(ctx, rx, 304, rw, 294, { border: P.brass });
  ctx.save(); ctx.textBaseline = 'top';
  drawText(ctx, `WARDEN SQUAD DRAFT (${state.selectedSquad.length}/4 DEPLOYED  ·  6 CLASSES  ·  18 ABILITIES)`, rx + 20, 318, `bold 13px ${FONT_UI}`, P.goldBright, 'left');

  Object.values(WARDEN_CLASSES).forEach((cls, idx) => {
    const bx = rx + 18 + (idx % 2) * 268, by = 346 + Math.floor(idx / 2) * 80, inSquad = state.selectedSquad.includes(cls.id);
    drawLeadPlaque(ctx, bx, by, 258, 72, { cut: 6, fillTop: inSquad ? 'rgba(36, 56, 84, 0.96)' : 'rgba(18, 22, 34, 0.92)', border: inSquad ? P.gold : '#3c465e' });
    ctx.beginPath(); ctx.arc(bx + 32, by + 36, 20, 0, Math.PI * 2);
    ctx.fillStyle = inSquad ? '#24528d' : '#181e2c'; ctx.fill(); ctx.strokeStyle = inSquad ? P.goldBright : '#525f7d'; ctx.lineWidth = 2; ctx.stroke();
    drawClassMedallionIcon(ctx, cls.id, 'player', bx + 32, by + 36, 13);
    drawText(ctx, cls.name, bx + 62, by + 11, `bold 14.5px ${FONT_SERIF}`, inSquad ? P.goldBright : P.alabaster, 'left');
    drawText(ctx, cls.role, bx + 62, by + 32, `11.5px ${FONT_UI}`, '#74e3c5', 'left');
    drawText(ctx, `HP ${cls.maxHp} · MOV ${cls.move} · RNG ${cls.range}`, bx + 62, by + 50, `bold 11px ${FONT_UI}`, P.alabasterDim, 'left');
    if (inSquad) drawText(ctx, '✓ IN', bx + 246, by + 13, `bold 11px ${FONT_UI}`, P.goldBright, 'right');
  });
  ctx.restore();

  drawLeadPlaque(ctx, rx, 610, 370, 68, { cut: 8, fillTop: 'rgba(124, 88, 28, 0.96)', fillBot: 'rgba(64, 42, 14, 0.98)', border: P.goldBright, glow: 'rgba(247, 196, 95, 0.45)' });
  ctx.save(); ctx.textBaseline = 'middle';
  drawText(ctx, `DEPLOY TO MAP ${focusDef.id}/18  [ENTER]`, rx + 185, 636, `bold 18px ${FONT_SERIF}`, '#fff8df', 'center');
  drawText(ctx, `${focusDef.name}  ·  ${focusDef.objectiveLabel}`, rx + 185, 658, `bold 11.5px ${FONT_UI}`, P.goldBright, 'center');
  drawLeadPlaque(ctx, rx + 382, 610, 184, 68, { cut: 8, fillTop: 'rgba(32, 62, 58, 0.95)', fillBot: 'rgba(16, 34, 32, 0.98)', border: '#66c7ae' });
  drawText(ctx, 'SEED SKIRMISH', rx + 474, 636, `bold 15px ${FONT_SERIF}`, P.alabaster, 'center');
  drawText(ctx, '[S] DAILY BOARD', rx + 474, 658, `bold 11.5px ${FONT_UI}`, '#74e3c5', 'center');
  ctx.restore();

  drawBottomContentStrip(ctx, { actName: focusDef.actName, mapIndex: focusDef.id, mapTotal: 18 });
}

function renderVictoryCodexScreen(ctx, state, cam, timeSec, isDefeat) {
  const P = VITRAIL_PALETTE;
  ctx.drawImage(buildBackdropLayer(1280, 720, isDefeat ? 'eclipse' : 'dawn'), 0, 0);

  // Full unclipped sunlit cleared diorama on the left half (x: 18..600)
  const stageCam = { tileW: 102, tileH: 51, elevH: 20, slabH: 22, originX: 304, originY: 252, zoom: 0.78 };
  const stageScene = { ...state, screen: isDefeat ? 'defeat' : 'victory', moveTiles: [], attackTiles: [] };
  renderBoardAndEntities(ctx, stageScene, stageCam, timeSec, {
    onDrawUnit: (c, unit, ux, uy, tile, cm, t) => renderUnitFigure(c, { ...unit, active: false }, ux, uy, tile, cm, t),
  });

  ctx.save();
  if (!isDefeat) {
    ctx.fillStyle = makeRadGrad(ctx, 290, 330, 30, 310, 360, 420, [[0, 'rgba(255, 236, 166, 0.34)'], [0.55, 'rgba(247, 196, 95, 0.14)'], [1, 'rgba(247, 196, 95, 0)']]);
    ctx.fillRect(0, 0, 720, 720);
  }
  renderAtmosphericMotes(ctx, 1280, 720, timeSec, isDefeat ? 'eclipse' : 'vesper');

  ctx.fillStyle = makeLinGrad(ctx, 520, 0, 760, 0, [[0, 'rgba(8, 10, 18, 0)'], [1, isDefeat ? 'rgba(28, 10, 16, 0.72)' : 'rgba(10, 14, 24, 0.68)']]);
  ctx.fillRect(520, 0, 760, 720);

  drawLeadPlaque(ctx, 22, 18, 566, 56, { cut: 8, fillTop: 'rgba(42, 34, 22, 0.90)', fillBot: 'rgba(18, 16, 22, 0.94)', border: isDefeat ? '#ff7082' : P.goldBright });
  ctx.textBaseline = 'middle';
  drawText(ctx, isDefeat ? 'SANCTUM FALLEN · WARDEN SQUAD LOST' : 'CATHEDRAL SANCTUM RECLAIMED · VICTORY', 42, 35, `bold 12px ${FONT_UI}`, isDefeat ? '#ff94a2' : '#78ebd0', 'left');
  const aliveWardens = state.units ? state.units.filter((u) => u.team === 'player' && u.hp > 0).length : 4;
  drawText(ctx, `${state.actName}  ·  ${state.mapName}  (${aliveWardens}/4 WARDENS SURVIVED)`, 42, 56, `bold 17px ${FONT_SERIF}`, P.goldBright, 'left');
  ctx.restore();

  const x = 616, y = 36, w = 642, h = 638, cx = x + w * 0.5;
  drawLeadPlaque(ctx, x, y, w, h, { cut: 14, fillTop: isDefeat ? 'rgba(40, 15, 22, 0.96)' : 'rgba(24, 32, 50, 0.96)', fillBot: 'rgba(11, 15, 25, 0.98)', border: isDefeat ? '#ff707f' : P.goldBright, glow: isDefeat ? 'rgba(223, 63, 80, 0.45)' : 'rgba(247, 196, 95, 0.48)' });

  ctx.save();
  ctx.beginPath(); ctx.arc(cx, y + 6, 36, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = makeRadGrad(ctx, cx, y - 4, 4, cx, y, 36, [[0, '#fff7d4'], [0.55, isDefeat ? '#e64256' : '#f0b243'], [1, '#3b240c']]);
  ctx.fill(); ctx.strokeStyle = P.leadCameDark; ctx.lineWidth = 3; ctx.stroke();

  ctx.textBaseline = 'middle';
  drawText(ctx, `${state.actName}  ·  MAP ${state.mapIndex}/${state.mapTotal}  ·  ${(state.doctrine || 'master').toUpperCase()} DOCTRINE`, cx, y + 32, `bold 12.5px ${FONT_UI}`, isDefeat ? '#ff99a5' : '#78ebd0', 'center');
  drawText(ctx, isDefeat ? `${state.mapName} FALLEN` : `${state.mapName} CLEARED`, cx, y + 70, `bold 34px ${FONT_SERIF}`, isDefeat ? '#ff7b8b' : P.goldBright, 'center');

  const medals = state.computeEarnedMedals ? state.computeEarnedMedals() : { count: 3, items: [] };
  medals.items.forEach((m, idx) => {
    const mx = x + 26 + idx * 200, my = y + 106;
    drawLeadPlaque(ctx, mx, my, 190, 76, { cut: 7, fillTop: m.earned ? 'rgba(76, 58, 24, 0.95)' : 'rgba(20, 24, 36, 0.90)', border: m.earned ? P.goldBright : '#44506b' });
    drawText(ctx, m.earned ? '★' : '☆', mx + 95, my + 27, `bold 26px ${FONT_SERIF}`, m.earned ? P.goldBright : '#4d5873', 'center');
    drawText(ctx, m.label, mx + 95, my + 56, `bold 11.5px ${FONT_UI}`, m.earned ? P.alabaster : '#8893ad', 'center', 174);
  });

  const st = state.stats || { peakRefraction: 15, coverMisses: 3, elevBonusDmg: 18, shatterKills: 2 };
  [
    ['PEAK REFRACTION', `${Math.max(15, st.peakRefraction)} DMG (+5)`, P.goldBright],
    ['COVER DEFLECTIONS', `${st.coverMisses} MISSES`, '#78ebd0'],
    ['HIGH-GROUND BONUS', `+${st.elevBonusDmg} DMG`, '#6cb6ff'],
    ['SHATTER KILLS', `${st.shatterKills} CHASM`, '#ff8a97'],
  ].forEach(([lbl, val, col], idx) => {
    const lx = x + 26 + (idx % 2) * 302, ly = y + 200 + Math.floor(idx / 2) * 86;
    drawLeadPlaque(ctx, lx, ly, 288, 74, { cut: 6, fillTop: 'rgba(28, 37, 56, 0.94)', border: '#4d5e80' });
    drawText(ctx, lbl, lx + 16, ly + 23, `bold 11px ${FONT_UI}`, P.alabasterDim, 'left');
    drawText(ctx, val, lx + 16, ly + 50, `bold 22px ${FONT_SERIF}`, col, 'left');
  });

  const curDef = getCampaignMapDefinition(state.mapIndex || 7), nextDef = getCampaignMapDefinition(Math.min(18, (state.mapIndex || 7) + 1));
  const totalStars = Object.values(state.mapMedals || { 1: 3, 2: 3, 3: 2, 4: 3, 5: 3, 6: 2, 7: 3 }).reduce((a, b) => a + b, 0);
  const clearedCount = state.completedMaps ? state.completedMaps.size : 7;

  drawLeadPlaque(ctx, x + 26, y + 382, w - 52, 136, { cut: 8, fillTop: 'rgba(30, 50, 72, 0.95)', border: '#72dbbf' });
  ctx.beginPath(); ctx.arc(x + 78, y + 450, 32, 0, Math.PI * 2); ctx.fillStyle = '#1e467c'; ctx.fill();
  ctx.strokeStyle = P.goldBright; ctx.lineWidth = 2.6; ctx.stroke();
  drawClassMedallionIcon(ctx, 'arbalest', 'player', x + 78, y + 450, 21);

  drawText(ctx, 'CAMPAIGN PROGRESSION & RELIC UNLOCK', x + 126, y + 404, `bold 11.5px ${FONT_UI}`, '#78ebd0', 'left');
  drawText(ctx, isDefeat ? 'REFORM SQUAD & TRY NEW PRISM ANGLES' : `RELIC: ${curDef.relic.toUpperCase()} (+1 BOUNCE)`, x + 126, y + 434, `bold 18px ${FONT_SERIF}`, P.goldBright, 'left', 470);
  drawText(ctx, isDefeat ? `Campaign: ${clearedCount}/18 Maps  ·  ★ ${totalStars}/54 Medallions` : `Unlocked: MAP ${nextDef.id}/18 ${nextDef.name}  ·  MVP: Prism Arbalest`, x + 126, y + 462, `13.5px ${FONT_UI}`, P.alabaster, 'left', 470);

  const barX = x + 126, barY = y + 486, barW = 468;
  ctx.fillStyle = '#0c101a'; ctx.fillRect(barX, barY, barW, 13);
  ctx.fillStyle = makeLinGrad(ctx, barX, barY, barX + barW, barY, [[0, '#f7c45f'], [1, '#78ebd0']]);
  ctx.fillRect(barX, barY, Math.round(barW * (clearedCount / 18)), 13);
  ctx.strokeStyle = '#627496'; ctx.strokeRect(barX, barY, barW, 13);
  drawText(ctx, `${clearedCount}/18 MAPS · ★ ${totalStars}/54`, barX + barW, y + 404, `bold 12px ${FONT_UI}`, P.goldBright, 'right');

  const btnY = y + 544;
  drawLeadPlaque(ctx, x + 26, btnY, 250, 64, { cut: 7, fillTop: 'rgba(134, 94, 28, 0.96)', fillBot: 'rgba(68, 44, 14, 0.98)', border: P.goldBright, glow: 'rgba(247, 196, 95, 0.48)' });
  drawText(ctx, isDefeat ? 'RETRY  [ENTER]' : 'NEXT MAP  [ENTER]', x + 151, btnY + 23, `bold 16px ${FONT_SERIF}`, '#fff9e6', 'center');
  drawText(ctx, isDefeat ? `${state.mapName}` : `MAP ${nextDef.id}/18 · ${nextDef.name}`, x + 151, btnY + 45, `bold 11.5px ${FONT_UI}`, P.goldBright, 'center');

  drawLeadPlaque(ctx, x + 290, btnY, 156, 64, { cut: 7, border: '#66c7ae' });
  drawText(ctx, 'REPLAY  [R]', x + 368, btnY + 33, `bold 15.5px ${FONT_SERIF}`, P.alabaster, 'center');
  drawLeadPlaque(ctx, x + 460, btnY, 156, 64, { cut: 7, border: P.brass });
  drawText(ctx, 'ATLAS  [C]', x + 538, btnY + 33, `bold 15.5px ${FONT_SERIF}`, P.goldBright, 'center');
  ctx.restore();

  drawBottomContentStrip(ctx, { actName: state.actName, mapIndex: state.mapIndex, mapTotal: 18 });
}
