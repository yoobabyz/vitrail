// World-crafted Gothic Rose-Window Campaign Atlas (18 maps, 6 classes, 3 doctrines) & Victory/Defeat Codex screens.

const ROSE_ATLAS_CENTER = { x: 372, y: 362 };
const ROSE_RING_RADII = [
  { inner: 66, outer: 132, act: 1, colors: ['#2f72ba', '#3e84cf'] },
  { inner: 136, outer: 204, act: 2, colors: ['#3b947e', '#4cb096'] },
  { inner: 208, outer: 274, act: 3, colors: ['#9e3b52', '#bd4a64'] },
];

function getRosePetalCoords(mapId) {
  const idx = mapId - 1, ringIdx = Math.floor(idx / 6), slot = idx % 6, ring = ROSE_RING_RADII[ringIdx];
  const a0 = -Math.PI * 0.5 + (slot / 6) * Math.PI * 2, a1 = -Math.PI * 0.5 + ((slot + 1) / 6) * Math.PI * 2;
  const aMid = (a0 + a1) * 0.5, rMid = (ring.inner + ring.outer) * 0.5;
  return {
    ringIdx, slot, a0, a1, aMid, rInner: ring.inner, rOuter: ring.outer,
    cx: ROSE_ATLAS_CENTER.x + Math.cos(aMid) * rMid,
    cy: ROSE_ATLAS_CENTER.y + Math.sin(aMid) * rMid,
  };
}

function renderRoseAtlasScreen(ctx, state, timeSec) {
  const P = VITRAIL_PALETTE, { x: cx, y: cy } = ROSE_ATLAS_CENTER;
  ctx.drawImage(buildBackdropLayer(1280, 720, 'vesper'), 0, 0);
  renderAtmosphericMotes(ctx, 1280, 720, timeSec);

  ctx.fillStyle = makeRadGrad(ctx, cx, cy, 40, cx, cy, 340, [[0, 'rgba(255, 224, 140, 0.34)'], [0.55, 'rgba(62, 132, 207, 0.16)'], [1, 'rgba(8, 10, 16, 0)']]);
  ctx.fillRect(0, 0, 820, 720);

  drawLeadPlaque(ctx, 16, 10, 1248, 56, { border: P.brass });
  ctx.save(); ctx.textBaseline = 'middle';
  drawText(ctx, 'VITRAIL', 38, 38, `bold 24px ${FONT_SERIF}`, P.goldBright, 'left');
  drawText(ctx, 'ROSE-WINDOW CAMPAIGN ATLAS  ·  18 MAPS  ·  3 ACTS  ·  6 WARDEN CLASSES  ·  18 ABILITIES', 162, 39, `bold 13.5px ${FONT_UI}`, P.alabasterDim, 'left');
  const totalStars = Object.values(state.mapMedals || {}).reduce((a, b) => a + b, 0);
  drawText(ctx, `CAMPAIGN ${state.completedMaps.size}/18  ·  ★ ${totalStars}/54`, 1244, 38, `bold 15px ${FONT_SERIF}`, P.gold, 'right');
  ctx.restore();

  // Carved Stone Gothic Rose Window & 18 Backlit Stained-Glass Petals
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, 294, 0, Math.PI * 2);
  ctx.fillStyle = makeRadGrad(ctx, cx - 40, cy - 40, 240, cx, cy, 296, [[0, '#2a3142'], [0.7, '#161b26'], [1, '#090b12']]);
  ctx.fill(); ctx.strokeStyle = P.brass; ctx.lineWidth = 2.4; ctx.stroke();

  const pulse = 0.8 + 0.2 * Math.sin(timeSec * 4.0);
  for (const mapDef of VITRAIL_CAMPAIGN_MAPS) {
    const geom = getRosePetalCoords(mapDef.id), ring = ROSE_RING_RADII[geom.ringIdx];
    const cleared = state.completedMaps.has(mapDef.id), selected = state.atlasFocusMap === mapDef.id;
    const stars = state.mapMedals[mapDef.id] || 0, isBoss = mapDef.id % 6 === 0;

    ctx.beginPath();
    ctx.arc(cx, cy, geom.rOuter, geom.a0 + 0.025, geom.a1 - 0.025);
    ctx.arc(cx, cy, geom.rInner, geom.a1 - 0.025, geom.a0 + 0.025, true);
    ctx.closePath();

    const stops = selected ? [[0, '#fff2bd'], [0.45, '#eba83b'], [1, '#784612']]
      : cleared ? [[0, '#6cb6ff'], [0.58, ring.colors[0]], [1, '#122442']]
        : geom.ringIdx === 1 ? [[0, '#44a88e'], [0.58, '#236153'], [1, '#102924']]
          : [[0, isBoss ? '#c9425c' : '#8c324c'], [0.58, isBoss ? '#7a1f34' : '#521c30'], [1, '#1c0b16']];
    ctx.fillStyle = makeRadGrad(ctx, geom.cx, geom.cy, 4, geom.cx, geom.cy, 62, stops);
    ctx.fill();

    const midR = (geom.rInner + geom.rOuter) * 0.5;
    ctx.strokeStyle = 'rgba(11, 14, 21, 0.72)'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(geom.a0 + 0.03) * midR, cy + Math.sin(geom.a0 + 0.03) * midR);
    ctx.lineTo(cx + Math.cos(geom.aMid) * (geom.rOuter - 8), cy + Math.sin(geom.aMid) * (geom.rOuter - 8));
    ctx.moveTo(cx + Math.cos(geom.a1 - 0.03) * midR, cy + Math.sin(geom.a1 - 0.03) * midR);
    ctx.lineTo(cx + Math.cos(geom.aMid) * (geom.rInner + 8), cy + Math.sin(geom.aMid) * (geom.rInner + 8));
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, geom.rOuter, geom.a0 + 0.025, geom.a1 - 0.025);
    ctx.arc(cx, cy, geom.rInner, geom.a1 - 0.025, geom.a0 + 0.025, true);
    ctx.closePath();
    ctx.strokeStyle = selected ? `rgba(255, 240, 185, ${pulse})` : '#0b0e15';
    ctx.lineWidth = selected ? 3.8 : 4.4; ctx.stroke();

    ctx.textBaseline = 'middle';
    drawText(ctx, isBoss ? `♛ ${mapDef.id}` : `${mapDef.id}`, geom.cx, geom.cy - (stars > 0 || selected ? 7 : 0),
      selected ? `bold 17px ${FONT_SERIF}` : `bold 14.5px ${FONT_SERIF}`, selected ? '#16100a' : P.alabaster, 'center');
    if (stars > 0) drawText(ctx, '★'.repeat(stars), geom.cx, geom.cy + 10, `bold 11px ${FONT_UI}`, P.goldBright, 'center');
    else if (selected) drawText(ctx, 'ACTIVE', geom.cx, geom.cy + 11, `bold 10px ${FONT_UI}`, '#2b1908', 'center');
  }

  for (const r of [66, 134, 206, 276]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#1b202d'; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = 'rgba(218, 176, 98, 0.40)'; ctx.lineWidth = 1; ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 285, cy + Math.sin(a) * 285, i % 2 === 0 ? 4.2 : 2.8, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? P.goldBright : '#66c7ae'; ctx.fill();
    ctx.strokeStyle = '#0b0e15'; ctx.lineWidth = 1.2; ctx.stroke();
  }

  ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fillStyle = makeRadGrad(ctx, cx, cy - 8, 6, cx, cy, 62, [[0, '#362b1c'], [1, '#101420']]);
  ctx.fill(); ctx.strokeStyle = P.goldBright; ctx.lineWidth = 3; ctx.stroke();

  ctx.textBaseline = 'middle';
  drawText(ctx, '3 ACTS', cx, cy - 16, `bold 12px ${FONT_UI}`, P.gold, 'center');
  drawText(ctx, '18 MAPS', cx, cy + 4, `bold 19px ${FONT_SERIF}`, P.alabaster, 'center');
  drawText(ctx, 'CLICK PETAL', cx, cy + 24, `bold 11px ${FONT_UI}`, '#66c7ae', 'center');

  drawText(ctx, 'INNER: ACT I (1–6)', cx - 165, 668, `bold 12px ${FONT_UI}`, '#66a8ed', 'center');
  drawText(ctx, 'MID: ACT II (7–12)', cx, 668, `bold 12px ${FONT_UI}`, '#66c7ae', 'center');
  drawText(ctx, 'OUTER: ACT III (13–18)', cx + 165, 668, `bold 12px ${FONT_UI}`, '#ff8596', 'center');
  ctx.restore();

  // Right Panel: Map Details, 3 Doctrines, 6-Class Squad Draft & Deploy CTA
  const rx = 698, rw = 566, focusDef = getCampaignMapDefinition(state.atlasFocusMap);
  const focusWeather = CATHEDRAL_WEATHERS[focusDef.weatherIdx % CATHEDRAL_WEATHERS.length];

  drawLeadPlaque(ctx, rx, 78, rw, 214, { border: P.gold });
  ctx.save(); ctx.textBaseline = 'top';
  drawText(ctx, `${focusDef.actName}  ·  MAP ${focusDef.id}/18  ·  PAR ${focusDef.parTurns} TURNS`, rx + 20, 94, `bold 12.5px ${FONT_UI}`, P.gold, 'left');
  drawText(ctx, focusDef.name, rx + 20, 114, `bold 26px ${FONT_SERIF}`, P.alabaster, 'left');
  drawText(ctx, focusDef.note, rx + 20, 150, `14px ${FONT_UI}`, P.alabasterDim, 'left');

  [
    { label: 'OBJECTIVE', val: focusDef.objectiveLabel, color: '#ff8a97' },
    { label: 'WEATHER', val: focusWeather.badge, color: '#66c7ae' },
    { label: 'RELIC REWARD', val: focusDef.relic, color: P.goldBright },
  ].forEach((ch, idx) => {
    const cxBox = rx + 20 + idx * 178;
    drawLeadPlaque(ctx, cxBox, 178, 168, 52, { cut: 5, border: '#465370' });
    drawText(ctx, ch.label, cxBox + 12, 187, `bold 10.5px ${FONT_UI}`, P.alabasterDim, 'left');
    drawText(ctx, ch.val, cxBox + 12, 206, `bold 12.5px ${FONT_SERIF}`, ch.color, 'left');
  });

  drawText(ctx, 'DOCTRINE:', rx + 20, 252, `bold 11.5px ${FONT_UI}`, P.alabasterDim, 'left');
  DOCTRINES.forEach((doc, idx) => {
    const dx = rx + 106 + idx * 148, isSel = state.doctrine === doc.id;
    drawLeadPlaque(ctx, dx, 242, 138, 34, { cut: 5, fillTop: isSel ? 'rgba(72, 56, 26, 0.96)' : 'rgba(20, 26, 40, 0.92)', border: isSel ? P.goldBright : '#465370' });
    drawText(ctx, doc.name, dx + 69, 253, `bold 12px ${FONT_UI}`, isSel ? P.goldBright : P.alabasterDim, 'center');
  });
  ctx.restore();

  drawLeadPlaque(ctx, rx, 304, rw, 294, { border: P.brass });
  ctx.save(); ctx.textBaseline = 'top';
  drawText(ctx, `WARDEN SQUAD DRAFT (${state.selectedSquad.length}/4 DEPLOYED  ·  6 CLASSES  ·  18 ABILITIES)`, rx + 20, 318, `bold 13px ${FONT_UI}`, P.goldBright, 'left');

  Object.values(WARDEN_CLASSES).forEach((cls, idx) => {
    const bx = rx + 18 + (idx % 2) * 268, by = 346 + Math.floor(idx / 2) * 80, inSquad = state.selectedSquad.includes(cls.id);
    drawLeadPlaque(ctx, bx, by, 258, 72, { cut: 6, fillTop: inSquad ? 'rgba(34, 52, 76, 0.95)' : 'rgba(18, 22, 34, 0.92)', border: inSquad ? P.gold : '#3c465e' });
    const mx = bx + 32, my = by + 36;
    ctx.beginPath(); ctx.arc(mx, my, 20, 0, Math.PI * 2);
    ctx.fillStyle = inSquad ? '#224d85' : '#181e2c'; ctx.fill();
    ctx.strokeStyle = inSquad ? P.goldBright : '#525f7d'; ctx.lineWidth = 2; ctx.stroke();
    drawClassMedallionIcon(ctx, cls.id, 'player', mx, my, 13);

    drawText(ctx, cls.name, bx + 62, by + 11, `bold 14.5px ${FONT_SERIF}`, inSquad ? P.goldBright : P.alabaster, 'left');
    drawText(ctx, cls.role, bx + 62, by + 32, `11.5px ${FONT_UI}`, '#74e3c5', 'left');
    drawText(ctx, `HP ${cls.maxHp} · MOV ${cls.move} · RNG ${cls.range}`, bx + 62, by + 50, `bold 11px ${FONT_UI}`, P.alabasterDim, 'left');
    if (inSquad) drawText(ctx, '✓ IN', bx + 246, by + 13, `bold 11px ${FONT_UI}`, P.goldBright, 'right');
  });
  ctx.restore();

  drawLeadPlaque(ctx, rx, 610, 370, 68, { cut: 8, fillTop: 'rgba(118, 84, 28, 0.96)', fillBot: 'rgba(64, 42, 14, 0.98)', border: P.goldBright, glow: 'rgba(247, 196, 95, 0.45)' });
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
  ctx.drawImage(buildBackdropLayer(1280, 720, state.weather ? state.weather.id : 'vesper'), 0, 0);
  const victoryCam = { ...(cam || DEFAULT_CAMERA), originX: 640, originY: 112, zoom: 1.50 };
  renderBoardAndEntities(ctx, state, victoryCam, timeSec, {
    onDrawUnit: (c, unit, ux, uy, tile, cm, t) => renderUnitFigure(c, unit, ux, uy, tile, cm, t),
  });

  ctx.fillStyle = makeRadGrad(ctx, 640, 350, 140, 640, 350, 740, [
    [0, isDefeat ? 'rgba(34, 10, 18, 0.44)' : 'rgba(18, 24, 40, 0.32)'],
    [1, 'rgba(6, 8, 16, 0.64)'],
  ]);
  ctx.fillRect(0, 0, 1280, 720);

  if (!isDefeat) {
    ctx.save(); ctx.translate(640, 72);
    for (let i = -4; i <= 4; i++) {
      const a0 = Math.PI * 0.5 + i * 0.24 - 0.06, a1 = a0 + 0.11;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * 860, Math.sin(a0) * 860); ctx.lineTo(Math.cos(a1) * 860, Math.sin(a1) * 860); ctx.closePath();
      ctx.fillStyle = 'rgba(255, 224, 138, 0.045)'; ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = makeRadGrad(ctx, 640, 310, 40, 640, 310, 560, [[0, 'rgba(247, 196, 95, 0.30)'], [0.62, 'rgba(72, 148, 215, 0.11)'], [1, 'rgba(0, 0, 0, 0)']]);
    ctx.fillRect(0, 0, 1280, 720);
  }
  renderAtmosphericMotes(ctx, 1280, 720, timeSec);

  const w = 820, h = 564, x = (1280 - w) * 0.5, y = 66;
  drawLeadPlaque(ctx, x, y, w, h, {
    cut: 14,
    fillTop: isDefeat ? 'rgba(38, 15, 22, 0.96)' : 'rgba(24, 30, 46, 0.96)',
    fillBot: 'rgba(11, 14, 22, 0.98)',
    border: isDefeat ? '#ff707f' : P.goldBright,
    glow: isDefeat ? 'rgba(223, 63, 80, 0.45)' : 'rgba(247, 196, 95, 0.45)',
  });

  ctx.save();
  ctx.beginPath(); ctx.arc(640, y + 6, 42, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = makeRadGrad(ctx, 640, y - 6, 4, 640, y, 42, [[0, '#fff5cc'], [0.55, isDefeat ? '#df3f50' : '#e8a83e'], [1, '#3b240c']]);
  ctx.fill(); ctx.strokeStyle = P.leadCameDark; ctx.lineWidth = 3; ctx.stroke();

  ctx.textBaseline = 'middle';
  drawText(ctx, `${state.actName}  ·  MAP ${state.mapIndex}/${state.mapTotal}  ·  ${(state.doctrine || 'master').toUpperCase()} DOCTRINE`, 640, y + 36, `bold 13px ${FONT_UI}`, isDefeat ? '#ff99a5' : '#74e3c5', 'center');
  drawText(ctx, isDefeat ? `${state.mapName} FALLEN` : `${state.mapName} CLEARED`, 640, y + 78, `bold 38px ${FONT_SERIF}`, isDefeat ? '#ff7b8b' : P.goldBright, 'center');

  const medals = state.computeEarnedMedals ? state.computeEarnedMedals() : { count: 3, items: [] };
  medals.items.forEach((m, idx) => {
    const mx = x + 40 + idx * 252, my = y + 116;
    drawLeadPlaque(ctx, mx, my, 236, 76, { cut: 7, fillTop: m.earned ? 'rgba(66, 52, 24, 0.94)' : 'rgba(20, 24, 36, 0.9)', border: m.earned ? P.goldBright : '#44506b' });
    drawText(ctx, m.earned ? '★' : '☆', mx + 118, my + 27, `bold 26px ${FONT_SERIF}`, m.earned ? P.goldBright : '#4d5873', 'center');
    drawText(ctx, m.label, mx + 118, my + 56, `bold 12.5px ${FONT_UI}`, m.earned ? P.alabaster : '#8893ad', 'center');
  });

  const st = state.stats || { peakRefraction: 15, coverMisses: 3, elevBonusDmg: 18, shatterKills: 2 };
  [
    { label: 'PEAK REFRACTION', val: `${Math.max(15, st.peakRefraction)} DMG (+5)`, color: P.goldBright },
    { label: 'COVER DEFLECTIONS', val: `${st.coverMisses} MISSES`, color: '#74e3c5' },
    { label: 'HIGH-GROUND BONUS', val: `+${st.elevBonusDmg} DMG`, color: '#6cb6ff' },
    { label: 'SHATTER KILLS', val: `${st.shatterKills} CHASM`, color: '#ff8a97' },
  ].forEach((item, idx) => {
    const lx = x + 40 + idx * 188, ly = y + 212;
    drawLeadPlaque(ctx, lx, ly, 176, 82, { cut: 6, border: '#465470' });
    drawText(ctx, item.label, lx + 88, ly + 24, `bold 11px ${FONT_UI}`, P.alabasterDim, 'center');
    drawText(ctx, item.val, lx + 88, ly + 56, `bold 20px ${FONT_SERIF}`, item.color, 'center');
  });

  const curDef = getCampaignMapDefinition(state.mapIndex || 7), nextDef = getCampaignMapDefinition(Math.min(18, (state.mapIndex || 7) + 1));
  const totalStars = Object.values(state.mapMedals || { 1: 3, 2: 3, 3: 2, 4: 3, 5: 3, 6: 2, 7: 3 }).reduce((a, b) => a + b, 0);
  const clearedCount = state.completedMaps ? state.completedMaps.size : 7;

  drawLeadPlaque(ctx, x + 40, y + 314, w - 80, 128, { cut: 8, fillTop: 'rgba(28, 44, 62, 0.94)', border: '#66c7ae' });
  const mvx = x + 98, mvy = y + 378;
  ctx.beginPath(); ctx.arc(mvx, mvy, 34, 0, Math.PI * 2); ctx.fillStyle = '#1e4275'; ctx.fill();
  ctx.strokeStyle = P.goldBright; ctx.lineWidth = 2.6; ctx.stroke();
  drawClassMedallionIcon(ctx, 'arbalest', 'player', mvx, mvy, 22);

  drawText(ctx, 'CAMPAIGN PROGRESSION & RELIC UNLOCK', x + 152, y + 336, `bold 12px ${FONT_UI}`, '#74e3c5', 'left');
  drawText(ctx, isDefeat ? 'REFORM SQUAD & TRY NEW PRISM ANGLES' : `RELIC UNLOCKED: ${curDef.relic.toUpperCase()} (+1 BOUNCE RANGE)`, x + 152, y + 366, `bold 19px ${FONT_SERIF}`, P.goldBright, 'left');
  drawText(ctx, isDefeat ? `Campaign Progress: ${clearedCount}/18 Maps Cleared  ·  ★ ${totalStars}/54 Medallions` : `Next Stage Unlocked: MAP ${nextDef.id}/18 ${nextDef.name}  ·  MVP: Prism Arbalest`, x + 152, y + 394, `14px ${FONT_UI}`, P.alabaster, 'left');

  const barX = x + 152, barY = y + 414, barW = 574;
  ctx.fillStyle = '#0c101a'; ctx.fillRect(barX, barY, barW, 12);
  ctx.fillStyle = P.gold; ctx.fillRect(barX, barY, Math.round(barW * (clearedCount / 18)), 12);
  ctx.strokeStyle = '#5c6b8a'; ctx.strokeRect(barX, barY, barW, 12);
  drawText(ctx, `${clearedCount}/18 MAPS  ·  ★ ${totalStars}/54`, barX + barW, y + 336, `bold 12px ${FONT_UI}`, P.goldBright, 'right');

  const btnY = y + 466;
  drawLeadPlaque(ctx, x + 40, btnY, 316, 66, { cut: 7, fillTop: 'rgba(124, 88, 28, 0.96)', fillBot: 'rgba(66, 44, 14, 0.98)', border: P.goldBright, glow: 'rgba(247, 196, 95, 0.45)' });
  drawText(ctx, isDefeat ? 'RETRY BATTLE  [ENTER]' : 'NEXT MAP  [ENTER]', x + 198, btnY + 24, `bold 16.5px ${FONT_SERIF}`, '#fff9e6', 'center');
  drawText(ctx, isDefeat ? `${state.mapName}` : `MAP ${nextDef.id}/18 · ${nextDef.name}`, x + 198, btnY + 46, `bold 11.5px ${FONT_UI}`, P.goldBright, 'center');

  drawLeadPlaque(ctx, x + 372, btnY, 198, 66, { cut: 7, border: '#66c7ae' });
  drawText(ctx, 'REPLAY  [R]', x + 471, btnY + 34, `bold 16px ${FONT_SERIF}`, P.alabaster, 'center');

  drawLeadPlaque(ctx, x + 586, btnY, 194, 66, { cut: 7, border: P.brass });
  drawText(ctx, 'ROSE ATLAS  [C]', x + 683, btnY + 34, `bold 16px ${FONT_SERIF}`, P.goldBright, 'center');
  ctx.restore();

  drawBottomContentStrip(ctx, { actName: state.actName, mapIndex: state.mapIndex, mapTotal: 18 });
}
