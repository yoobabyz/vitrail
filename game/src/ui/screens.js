// World-crafted Gothic Rose-Window Campaign Atlas (18 maps, 6 classes, 3 doctrines) & Victory/Defeat Codex screens.

const ROSE_ATLAS_CENTER = { x: 372, y: 362 };
const ROSE_RING_RADII = [
  { inner: 66, outer: 132, act: 1, colors: ['#2f72ba', '#3e84cf'] },
  { inner: 136, outer: 204, act: 2, colors: ['#3b947e', '#4cb096'] },
  { inner: 208, outer: 274, act: 3, colors: ['#9e3b52', '#bd4a64'] },
];

function getRosePetalCoords(mapId) {
  const idx = mapId - 1, ringIdx = Math.floor(idx / 6), slot = idx % 6;
  const ring = ROSE_RING_RADII[ringIdx];
  const a0 = -Math.PI * 0.5 + (slot / 6) * Math.PI * 2;
  const a1 = -Math.PI * 0.5 + ((slot + 1) / 6) * Math.PI * 2;
  const aMid = (a0 + a1) * 0.5, rMid = (ring.inner + ring.outer) * 0.5;
  return {
    ringIdx, slot, a0, a1, aMid, rInner: ring.inner, rOuter: ring.outer,
    cx: ROSE_ATLAS_CENTER.x + Math.cos(aMid) * rMid,
    cy: ROSE_ATLAS_CENTER.y + Math.sin(aMid) * rMid,
  };
}

function renderRoseAtlasScreen(ctx, state, timeSec) {
  const { x: cx, y: cy } = ROSE_ATLAS_CENTER;
  ctx.drawImage(buildBackdropLayer(1280, 720, 'vesper'), 0, 0);
  renderAtmosphericMotes(ctx, 1280, 720, timeSec);

  const roseHalo = ctx.createRadialGradient(cx, cy, 40, cx, cy, 340);
  roseHalo.addColorStop(0, 'rgba(255, 224, 140, 0.34)');
  roseHalo.addColorStop(0.55, 'rgba(62, 132, 207, 0.16)');
  roseHalo.addColorStop(1, 'rgba(8, 10, 16, 0)');
  ctx.fillStyle = roseHalo; ctx.fillRect(0, 0, 820, 720);

  // Header Banner
  drawLeadPlaque(ctx, 16, 10, 1248, 56, { border: VITRAIL_PALETTE.brass });
  ctx.save();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.font = 'bold 24px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillText('VITRAIL', 38, 38);
  ctx.font = 'bold 13.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim;
  ctx.fillText('ROSE-WINDOW CAMPAIGN ATLAS  ·  18 MAPS  ·  3 ACTS  ·  6 WARDEN CLASSES  ·  18 ABILITIES', 162, 39);
  const totalStars = Object.values(state.mapMedals || {}).reduce((a, b) => a + b, 0);
  ctx.textAlign = 'right'; ctx.font = 'bold 15px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.gold;
  ctx.fillText(`CAMPAIGN ${state.completedMaps.size}/18  ·  ★ ${totalStars}/54`, 1244, 38);
  ctx.restore();

  // Carved Stone Gothic Rose Window & 18 Backlit Stained-Glass Petals
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, 294, 0, Math.PI * 2);
  const stoneGrad = ctx.createRadialGradient(cx - 40, cy - 40, 240, cx, cy, 296);
  stoneGrad.addColorStop(0, '#2a3142'); stoneGrad.addColorStop(0.7, '#161b26'); stoneGrad.addColorStop(1, '#090b12');
  ctx.fillStyle = stoneGrad; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.brass; ctx.lineWidth = 2.4; ctx.stroke();

  const pulse = 0.8 + 0.2 * Math.sin(timeSec * 4.0);
  for (const mapDef of VITRAIL_CAMPAIGN_MAPS) {
    const geom = getRosePetalCoords(mapDef.id);
    const ring = ROSE_RING_RADII[geom.ringIdx];
    const cleared = state.completedMaps.has(mapDef.id);
    const selected = state.atlasFocusMap === mapDef.id;
    const stars = state.mapMedals[mapDef.id] || 0;
    const isBoss = mapDef.id % 6 === 0;

    ctx.beginPath();
    ctx.arc(cx, cy, geom.rOuter, geom.a0 + 0.025, geom.a1 - 0.025);
    ctx.arc(cx, cy, geom.rInner, geom.a1 - 0.025, geom.a0 + 0.025, true);
    ctx.closePath();

    const pGrad = ctx.createRadialGradient(geom.cx, geom.cy, 4, geom.cx, geom.cy, 62);
    if (selected) { pGrad.addColorStop(0, '#fff2bd'); pGrad.addColorStop(0.45, '#eba83b'); pGrad.addColorStop(1, '#784612'); }
    else if (cleared) { pGrad.addColorStop(0, '#6cb6ff'); pGrad.addColorStop(0.58, ring.colors[0]); pGrad.addColorStop(1, '#122442'); }
    else if (geom.ringIdx === 1) { pGrad.addColorStop(0, '#44a88e'); pGrad.addColorStop(0.58, '#236153'); pGrad.addColorStop(1, '#102924'); }
    else { pGrad.addColorStop(0, isBoss ? '#c9425c' : '#8c324c'); pGrad.addColorStop(0.58, isBoss ? '#7a1f34' : '#521c30'); pGrad.addColorStop(1, '#1c0b16'); }
    ctx.fillStyle = pGrad; ctx.fill();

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

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = selected ? 'bold 17px Georgia, serif' : 'bold 14.5px Georgia, serif';
    ctx.fillStyle = selected ? '#16100a' : VITRAIL_PALETTE.alabaster;
    ctx.fillText(isBoss ? `♛ ${mapDef.id}` : `${mapDef.id}`, geom.cx, geom.cy - (stars > 0 || selected ? 7 : 0));

    if (stars > 0) {
      ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright;
      ctx.fillText('★'.repeat(stars), geom.cx, geom.cy + 10);
    } else if (selected) {
      ctx.font = 'bold 10px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#2b1908';
      ctx.fillText('ACTIVE', geom.cx, geom.cy + 11);
    }
  }

  for (const r of [66, 134, 206, 276]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#1b202d'; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = 'rgba(218, 176, 98, 0.35)'; ctx.lineWidth = 1; ctx.stroke();
  }

  ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  const hubGrad = ctx.createRadialGradient(cx, cy - 8, 6, cx, cy, 62);
  hubGrad.addColorStop(0, '#362b1c'); hubGrad.addColorStop(1, '#101420');
  ctx.fillStyle = hubGrad; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.goldBright; ctx.lineWidth = 3; ctx.stroke();

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.gold; ctx.fillText('3 ACTS', cx, cy - 16);
  ctx.font = 'bold 19px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster; ctx.fillText('18 MAPS', cx, cy + 4);
  ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#66c7ae'; ctx.fillText('CLICK PETAL', cx, cy + 24);

  ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#66a8ed'; ctx.fillText('INNER: ACT I (1–6)', cx - 165, 668);
  ctx.fillStyle = '#66c7ae'; ctx.fillText('MID: ACT II (7–12)', cx, 668);
  ctx.fillStyle = '#ff8596'; ctx.fillText('OUTER: ACT III (13–18)', cx + 165, 668);
  ctx.restore();

  // Right Panel: Map Details, 3 Doctrines, 6-Class Squad Draft & Deploy CTA
  const rx = 698, rw = 566;
  const focusDef = getCampaignMapDefinition(state.atlasFocusMap);
  const focusWeather = CATHEDRAL_WEATHERS[focusDef.weatherIdx % CATHEDRAL_WEATHERS.length];

  drawLeadPlaque(ctx, rx, 78, rw, 214, { border: VITRAIL_PALETTE.gold });
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.font = 'bold 12.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.gold;
  ctx.fillText(`${focusDef.actName}  ·  MAP ${focusDef.id}/18  ·  PAR ${focusDef.parTurns} TURNS`, rx + 20, 94);
  ctx.font = 'bold 26px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster; ctx.fillText(focusDef.name, rx + 20, 114);
  ctx.font = '14px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim; ctx.fillText(focusDef.note, rx + 20, 150);

  const chips = [
    { label: 'OBJECTIVE', val: focusDef.objectiveLabel, color: '#ff8a97' },
    { label: 'WEATHER', val: focusWeather.badge, color: '#66c7ae' },
    { label: 'RELIC REWARD', val: focusDef.relic, color: VITRAIL_PALETTE.goldBright },
  ];
  chips.forEach((ch, idx) => {
    const cxBox = rx + 20 + idx * 178;
    drawLeadPlaque(ctx, cxBox, 178, 168, 52, { cut: 5, border: '#465370' });
    ctx.font = 'bold 10.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim; ctx.fillText(ch.label, cxBox + 12, 187);
    ctx.font = 'bold 12.5px Georgia, serif'; ctx.fillStyle = ch.color; ctx.fillText(ch.val, cxBox + 12, 206);
  });

  ctx.font = 'bold 11.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim; ctx.fillText('DOCTRINE:', rx + 20, 252);
  DOCTRINES.forEach((doc, idx) => {
    const dx = rx + 106 + idx * 148, isSel = state.doctrine === doc.id;
    drawLeadPlaque(ctx, dx, 242, 138, 34, { cut: 5, fillTop: isSel ? 'rgba(72, 56, 26, 0.96)' : 'rgba(20, 26, 40, 0.92)', border: isSel ? VITRAIL_PALETTE.goldBright : '#465370' });
    ctx.textAlign = 'center'; ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = isSel ? VITRAIL_PALETTE.goldBright : VITRAIL_PALETTE.alabasterDim; ctx.fillText(doc.name, dx + 69, 253); ctx.textAlign = 'left';
  });
  ctx.restore();

  drawLeadPlaque(ctx, rx, 304, rw, 294, { border: VITRAIL_PALETTE.brass });
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright;
  ctx.fillText(`WARDEN SQUAD DRAFT (${state.selectedSquad.length}/4 DEPLOYED  ·  6 CLASSES  ·  18 ABILITIES)`, rx + 20, 318);

  Object.values(WARDEN_CLASSES).forEach((cls, idx) => {
    const bx = rx + 18 + (idx % 2) * 268, by = 346 + Math.floor(idx / 2) * 80;
    const inSquad = state.selectedSquad.includes(cls.id);
    drawLeadPlaque(ctx, bx, by, 258, 72, { cut: 6, fillTop: inSquad ? 'rgba(34, 52, 76, 0.95)' : 'rgba(18, 22, 34, 0.92)', border: inSquad ? VITRAIL_PALETTE.gold : '#3c465e' });
    const mx = bx + 32, my = by + 36;
    ctx.beginPath(); ctx.arc(mx, my, 20, 0, Math.PI * 2);
    ctx.fillStyle = inSquad ? '#224d85' : '#181e2c'; ctx.fill();
    ctx.strokeStyle = inSquad ? VITRAIL_PALETTE.goldBright : '#525f7d'; ctx.lineWidth = 2; ctx.stroke();
    drawClassMedallionIcon(ctx, cls.id, 'player', mx, my, 13);

    ctx.textAlign = 'left'; ctx.font = 'bold 14.5px Georgia, serif';
    ctx.fillStyle = inSquad ? VITRAIL_PALETTE.goldBright : VITRAIL_PALETTE.alabaster; ctx.fillText(cls.name, bx + 62, by + 11);
    ctx.font = '11.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#74e3c5'; ctx.fillText(cls.role, bx + 62, by + 32);
    ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim;
    ctx.fillText(`HP ${cls.maxHp} · MOV ${cls.move} · RNG ${cls.range}`, bx + 62, by + 50);
    if (inSquad) { ctx.textAlign = 'right'; ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillText('✓ IN', bx + 246, by + 13); ctx.textAlign = 'left'; }
  });
  ctx.restore();

  drawLeadPlaque(ctx, rx, 610, 370, 68, { cut: 8, fillTop: 'rgba(118, 84, 28, 0.96)', fillBot: 'rgba(64, 42, 14, 0.98)', border: VITRAIL_PALETTE.goldBright, glow: 'rgba(247, 196, 95, 0.45)' });
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 18px Georgia, serif'; ctx.fillStyle = '#fff8df'; ctx.fillText(`DEPLOY TO MAP ${focusDef.id}/18  [ENTER]`, rx + 185, 636);
  ctx.font = 'bold 11.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillText(`${focusDef.name}  ·  ${focusDef.objectiveLabel}`, rx + 185, 658);

  drawLeadPlaque(ctx, rx + 382, 610, 184, 68, { cut: 8, fillTop: 'rgba(32, 62, 58, 0.95)', fillBot: 'rgba(16, 34, 32, 0.98)', border: '#66c7ae' });
  ctx.font = 'bold 15px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster; ctx.fillText('SEED SKIRMISH', rx + 474, 636);
  ctx.font = 'bold 11.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#74e3c5'; ctx.fillText('[S] DAILY BOARD', rx + 474, 658);
  ctx.restore();

  drawBottomContentStrip(ctx, { actName: focusDef.actName, mapIndex: focusDef.id, mapTotal: 18 });
}

function renderVictoryCodexScreen(ctx, state, cam, timeSec, isDefeat) {
  ctx.drawImage(buildBackdropLayer(1280, 720, state.weather ? state.weather.id : 'vesper'), 0, 0);
  renderBoardAndEntities(ctx, state, cam || DEFAULT_CAMERA, timeSec, {
    onDrawUnit: (c, unit, ux, uy, tile, cm, t) => renderUnitFigure(c, unit, ux, uy, tile, cm, t),
  });

  const scrim = ctx.createRadialGradient(640, 350, 120, 640, 350, 720);
  scrim.addColorStop(0, isDefeat ? 'rgba(34, 10, 18, 0.52)' : 'rgba(24, 30, 48, 0.42)');
  scrim.addColorStop(1, 'rgba(6, 8, 16, 0.72)');
  ctx.fillStyle = scrim; ctx.fillRect(0, 0, 1280, 720);

  if (!isDefeat) {
    const celebHalo = ctx.createRadialGradient(640, 320, 40, 640, 320, 520);
    celebHalo.addColorStop(0, 'rgba(247, 196, 95, 0.24)');
    celebHalo.addColorStop(0.65, 'rgba(72, 148, 215, 0.09)');
    celebHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = celebHalo; ctx.fillRect(0, 0, 1280, 720);
  }

  const w = 820, h = 564, x = (1280 - w) * 0.5, y = 66;
  drawLeadPlaque(ctx, x, y, w, h, {
    cut: 14,
    fillTop: isDefeat ? 'rgba(38, 15, 22, 0.96)' : 'rgba(24, 30, 46, 0.96)',
    fillBot: 'rgba(11, 14, 22, 0.98)',
    border: isDefeat ? '#ff707f' : VITRAIL_PALETTE.goldBright,
    glow: isDefeat ? 'rgba(223, 63, 80, 0.45)' : 'rgba(247, 196, 95, 0.45)',
  });

  ctx.save();
  ctx.beginPath(); ctx.arc(640, y + 6, 42, Math.PI, 0); ctx.closePath();
  const crownGrad = ctx.createRadialGradient(640, y - 6, 4, 640, y, 42);
  crownGrad.addColorStop(0, '#fff5cc'); crownGrad.addColorStop(0.55, isDefeat ? '#df3f50' : '#e8a83e'); crownGrad.addColorStop(1, '#3b240c');
  ctx.fillStyle = crownGrad; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.lineWidth = 3; ctx.stroke();

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = isDefeat ? '#ff99a5' : '#74e3c5';
  ctx.fillText(`${state.actName}  ·  MAP ${state.mapIndex}/${state.mapTotal}  ·  ${(state.doctrine || 'master').toUpperCase()} DOCTRINE`, 640, y + 36);
  ctx.font = 'bold 38px Georgia, serif'; ctx.fillStyle = isDefeat ? '#ff7b8b' : VITRAIL_PALETTE.goldBright;
  ctx.fillText(isDefeat ? `${state.mapName} FALLEN` : `${state.mapName} CLEARED`, 640, y + 78);

  const medals = state.computeEarnedMedals ? state.computeEarnedMedals() : { count: 3, items: [] };
  medals.items.forEach((m, idx) => {
    const mx = x + 40 + idx * 252, my = y + 116;
    drawLeadPlaque(ctx, mx, my, 236, 76, { cut: 7, fillTop: m.earned ? 'rgba(66, 52, 24, 0.94)' : 'rgba(20, 24, 36, 0.9)', border: m.earned ? VITRAIL_PALETTE.goldBright : '#44506b' });
    ctx.textAlign = 'center'; ctx.font = 'bold 26px Georgia, serif'; ctx.fillStyle = m.earned ? VITRAIL_PALETTE.goldBright : '#4d5873';
    ctx.fillText(m.earned ? '★' : '☆', mx + 118, my + 27);
    ctx.font = 'bold 12.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = m.earned ? VITRAIL_PALETTE.alabaster : '#8893ad';
    ctx.fillText(m.label, mx + 118, my + 56);
  });

  const st = state.stats || { peakRefraction: 15, coverMisses: 3, elevBonusDmg: 18, shatterKills: 2 };
  [
    { label: 'PEAK REFRACTION', val: `${Math.max(15, st.peakRefraction)} DMG (+5)`, color: VITRAIL_PALETTE.goldBright },
    { label: 'COVER DEFLECTIONS', val: `${st.coverMisses} MISSES`, color: '#74e3c5' },
    { label: 'HIGH-GROUND BONUS', val: `+${st.elevBonusDmg} DMG`, color: '#6cb6ff' },
    { label: 'SHATTER KILLS', val: `${st.shatterKills} CHASM`, color: '#ff8a97' },
  ].forEach((item, idx) => {
    const lx = x + 40 + idx * 188, ly = y + 212;
    drawLeadPlaque(ctx, lx, ly, 176, 82, { cut: 6, border: '#465470' });
    ctx.textAlign = 'center'; ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim; ctx.fillText(item.label, lx + 88, ly + 24);
    ctx.font = 'bold 20px Georgia, serif'; ctx.fillStyle = item.color; ctx.fillText(item.val, lx + 88, ly + 56);
  });

  const curDef = getCampaignMapDefinition(state.mapIndex || 7);
  const nextDef = getCampaignMapDefinition(Math.min(18, (state.mapIndex || 7) + 1));
  const totalStars = Object.values(state.mapMedals || { 1: 3, 2: 3, 3: 2, 4: 3, 5: 3, 6: 2, 7: 3 }).reduce((a, b) => a + b, 0);
  const clearedCount = state.completedMaps ? state.completedMaps.size : 7;

  drawLeadPlaque(ctx, x + 40, y + 314, w - 80, 128, { cut: 8, fillTop: 'rgba(28, 44, 62, 0.94)', border: '#66c7ae' });
  const mvx = x + 98, mvy = y + 378;
  ctx.beginPath(); ctx.arc(mvx, mvy, 34, 0, Math.PI * 2); ctx.fillStyle = '#1e4275'; ctx.fill();
  ctx.strokeStyle = VITRAIL_PALETTE.goldBright; ctx.lineWidth = 2.6; ctx.stroke();
  drawClassMedallionIcon(ctx, 'arbalest', 'player', mvx, mvy, 22);

  ctx.textAlign = 'left'; ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#74e3c5';
  ctx.fillText('CAMPAIGN PROGRESSION & RELIC UNLOCK', x + 152, y + 336);
  ctx.font = 'bold 19px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright;
  ctx.fillText(isDefeat ? 'REFORM SQUAD & TRY NEW PRISM ANGLES' : `RELIC UNLOCKED: ${curDef.relic.toUpperCase()} (+1 BOUNCE RANGE)`, x + 152, y + 366);
  ctx.font = '14px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster;
  ctx.fillText(isDefeat ? `Campaign Progress: ${clearedCount}/18 Maps Cleared  ·  ★ ${totalStars}/54 Medallions` : `Next Stage Unlocked: MAP ${nextDef.id}/18 ${nextDef.name}  ·  MVP: Prism Arbalest`, x + 152, y + 394);

  const barX = x + 152, barY = y + 414, barW = 574;
  ctx.fillStyle = '#0c101a'; ctx.fillRect(barX, barY, barW, 12);
  ctx.fillStyle = VITRAIL_PALETTE.gold; ctx.fillRect(barX, barY, Math.round(barW * (clearedCount / 18)), 12);
  ctx.strokeStyle = '#5c6b8a'; ctx.strokeRect(barX, barY, barW, 12);
  ctx.textAlign = 'right'; ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright;
  ctx.fillText(`${clearedCount}/18 MAPS  ·  ★ ${totalStars}/54`, barX + barW, y + 336);

  const btnY = y + 466;
  drawLeadPlaque(ctx, x + 40, btnY, 316, 66, { cut: 7, fillTop: 'rgba(124, 88, 28, 0.96)', fillBot: 'rgba(66, 44, 14, 0.98)', border: VITRAIL_PALETTE.goldBright, glow: 'rgba(247, 196, 95, 0.45)' });
  ctx.textAlign = 'center'; ctx.font = 'bold 16.5px Georgia, serif'; ctx.fillStyle = '#fff9e6';
  ctx.fillText(isDefeat ? 'RETRY BATTLE  [ENTER]' : 'NEXT MAP  [ENTER]', x + 198, btnY + 24);
  ctx.font = 'bold 11.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright;
  ctx.fillText(isDefeat ? `${state.mapName}` : `MAP ${nextDef.id}/18 · ${nextDef.name}`, x + 198, btnY + 46);

  drawLeadPlaque(ctx, x + 372, btnY, 198, 66, { cut: 7, border: '#66c7ae' });
  ctx.font = 'bold 16px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster; ctx.fillText('REPLAY  [R]', x + 471, btnY + 34);

  drawLeadPlaque(ctx, x + 586, btnY, 194, 66, { cut: 7, border: VITRAIL_PALETTE.brass });
  ctx.font = 'bold 16px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillText('ROSE ATLAS  [C]', x + 683, btnY + 34);
  ctx.restore();

  drawBottomContentStrip(ctx, { actName: state.actName, mapIndex: state.mapIndex, mapTotal: 18 });
}
