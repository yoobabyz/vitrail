// Visual FX: Prism Refraction preview & strike beam, chromatic flare, target reticle, and Pillar Cover Miss-Deflection feedback.

function renderRefractionComboEffects(ctx, scene, cam, timeSec) {
  if (scene.missDeflection) renderMissDeflectionFeedback(ctx, scene, cam, timeSec);
  if (scene.missBanner && !scene.missDeflection) renderLiveMissBanner(ctx, scene.missBanner);
  if (scene.activeAnimation) renderActiveStrikeAnimation(ctx, scene, cam, timeSec);

  const beam = scene.refractionBeam;
  if (!beam) return;
  const s = cam ? cam.zoom : 1;
  const p0 = isoProject(beam.from.col, beam.from.row, scene.tiles[beam.from.row][beam.from.col].elev, cam);
  const p1 = isoProject(beam.relay.col, beam.relay.row, scene.tiles[beam.relay.row][beam.relay.col].elev, cam);
  const p2 = isoProject(beam.to.col, beam.to.row, scene.tiles[beam.to.row][beam.to.col].elev, cam);

  const a = { x: p0.x + 28 * s, y: p0.y - 43 * s }, b = { x: p1.x + 17 * s, y: p1.y - 50 * s }, cCenter = { x: p2.x, y: p2.y - 34 * s };
  const dx = cCenter.x - b.x, dy = cCenter.y - b.y, dist = Math.hypot(dx, dy) || 1, reticleR = 29 * s;
  const cEdge = { x: cCenter.x - (dx / dist) * reticleR, y: cCenter.y - (dy / dist) * reticleR };

  ctx.save();
  ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
  ctx.strokeStyle = 'rgba(247, 196, 95, 0.30)'; ctx.lineWidth = 4.2 * s; ctx.setLineDash([7 * s, 6 * s]); ctx.stroke(); ctx.setLineDash([]);

  drawPrismaticRaySegment(ctx, a, b, s, false);
  drawPrismaticRaySegment(ctx, b, cEdge, 1.42 * s, true);
  drawLightFlare(ctx, a.x, a.y, 14 * s, '#f7c45f', '#fff9e6', 4);
  drawHexagonalPrismFlare(ctx, b.x, b.y, 33 * s, timeSec);
  drawTargetLockReticle(ctx, cCenter.x, cCenter.y, reticleR, s, timeSec);

  const bonus = beam.bonusDmg ?? 5;
  drawFocalImpactCallout(ctx, cCenter.x - 16 * s, cCenter.y - 110 * s, `DMG ${beam.baseDmg} → ${beam.finalDmg}`, beam.lethal ? `PRISM CHAIN +${bonus} · LETHAL` : `PRISM CHAIN +${bonus} · ${beam.hitPct}%`);
  ctx.restore();
}

function renderMissDeflectionFeedback(ctx, scene, cam, timeSec) {
  const md = scene.missDeflection, s = cam ? cam.zoom : 1;
  const pFrom = isoProject(md.from.col, md.from.row, scene.tiles[md.from.row][md.from.col].elev, cam);
  const pPil = isoProject(md.pillar.col, md.pillar.row, scene.tiles[md.pillar.row][md.pillar.col].elev, cam);
  const pDef = isoProject(md.defender.col, md.defender.row, scene.tiles[md.defender.row][md.defender.col].elev, cam);
  const start = { x: pFrom.x - 28 * s, y: pFrom.y - 42 * s }, strike = { x: pPil.x + 8 * s, y: pPil.y - 34 * s }, ricochet = { x: pDef.x - 42 * s, y: pDef.y - 90 * s };

  ctx.save(); ctx.lineCap = 'round';
  for (const [col, w] of [['rgba(223, 63, 80, 0.36)', 15], ['#ff5c72', 4.8], ['#ffe8ec', 1.9]]) {
    ctx.beginPath(); ctx.moveTo(start.x, start.y); ctx.lineTo(strike.x, strike.y); ctx.strokeStyle = col; ctx.lineWidth = w * s; ctx.stroke();
  }

  ctx.save(); ctx.translate(strike.x, strike.y);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) { const ang = (i / 6) * Math.PI * 2; if (i === 0) ctx.moveTo(Math.cos(ang) * 24 * s, Math.sin(ang) * 32 * s); else ctx.lineTo(Math.cos(ang) * 24 * s, Math.sin(ang) * 32 * s); }
  ctx.closePath(); ctx.fillStyle = 'rgba(255, 224, 134, 0.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(255, 232, 158, 0.86)'; ctx.lineWidth = 2 * s; ctx.stroke(); ctx.restore();

  ctx.beginPath(); ctx.moveTo(strike.x, strike.y); ctx.quadraticCurveTo((strike.x + ricochet.x) * 0.5, strike.y - 34 * s, ricochet.x, ricochet.y);
  ctx.strokeStyle = 'rgba(255, 206, 120, 0.88)'; ctx.lineWidth = 3.2 * s; ctx.setLineDash([10 * s, 6 * s]); ctx.stroke(); ctx.setLineDash([]);

  ctx.save(); ctx.translate(ricochet.x, ricochet.y); ctx.rotate(-0.65); ctx.strokeStyle = '#ff7b8b'; ctx.lineWidth = 3.6 * s;
  ctx.beginPath(); ctx.moveTo(-10 * s, 0); ctx.lineTo(10 * s, 0); ctx.stroke(); ctx.restore();

  const pulse = 0.88 + 0.12 * Math.sin(timeSec * 6.0);
  ctx.fillStyle = makeRadGrad(ctx, strike.x, strike.y, 4 * s, strike.x, strike.y, 50 * s, [[0, `rgba(255, 250, 222, ${0.98 * pulse})`], [0.35, `rgba(247, 196, 95, ${0.70 * pulse})`], [0.72, 'rgba(223, 63, 80, 0.24)'], [1, 'rgba(223, 63, 80, 0)']]);
  ctx.beginPath(); ctx.arc(strike.x, strike.y, 50 * s, 0, Math.PI * 2); ctx.fill();

  const rng = createSeededRng(4117);
  for (let i = 0; i < 16; i++) {
    const a = rng.range(-Math.PI * 0.88, Math.PI * 0.45), r1 = rng.range(10, 18) * s, r2 = rng.range(28, 56) * s;
    ctx.beginPath(); ctx.moveTo(strike.x + Math.cos(a) * r1, strike.y + Math.sin(a) * r1); ctx.lineTo(strike.x + Math.cos(a) * r2, strike.y + Math.sin(a) * r2);
    ctx.strokeStyle = i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#ffd878' : '#ff7082'; ctx.lineWidth = rng.range(1.6, 3.2) * s; ctx.stroke();
  }
  drawFocalImpactCallout(ctx, strike.x + 86 * s, strike.y - 52 * s, 'MISS · DEFLECTED', md.calloutTag || 'FULL COVER (-45%)');
  renderLiveMissBanner(ctx, { headline: md.headline, subline: md.subline });
  ctx.restore();
}

function renderLiveMissBanner(ctx, banner) {
  const w = 900, h = 56, x = (1280 - w) * 0.5, y = 78;
  ctx.save();
  drawLeadPlaque(ctx, x, y, w, h, { cut: 8, fillTop: 'rgba(54, 18, 28, 0.94)', fillBot: 'rgba(20, 9, 16, 0.96)', border: '#ff8596', glow: 'rgba(223, 63, 80, 0.44)' });
  ctx.textBaseline = 'middle';
  drawText(ctx, banner.headline, 640, y + 20, `bold 21px ${FONT_SERIF}`, VITRAIL_PALETTE.goldBright, 'center');
  drawText(ctx, banner.subline, 640, y + 42, `bold 12.5px ${FONT_UI}`, '#ffd4da', 'center');
  ctx.restore();
}

function renderActiveStrikeAnimation(ctx, scene, cam, timeSec) {
  const anim = scene.activeAnimation;
  if (!anim || anim.timer <= 0) return;
  const s = cam ? cam.zoom : 1, fTile = getTileAt(scene, anim.from.col, anim.from.row), tTile = getTileAt(scene, anim.to.col, anim.to.row);
  if (!fTile || !tTile) return;
  const p0 = isoProject(anim.from.col, anim.from.row, fTile.elev, cam), p2 = isoProject(anim.to.col, anim.to.row, tTile.elev, cam);
  const a = { x: p0.x, y: p0.y - 38 * s }, c = { x: p2.x, y: p2.y - 34 * s };
  ctx.save(); ctx.globalAlpha = Math.min(1, anim.timer * 1.6);
  if (anim.relay) {
    const rTile = getTileAt(scene, anim.relay.col, anim.relay.row), p1 = isoProject(anim.relay.col, anim.relay.row, rTile ? rTile.elev : 1, cam);
    const b = { x: p1.x, y: p1.y - 44 * s };
    drawPrismaticRaySegment(ctx, a, b, 1.1 * s, false); drawPrismaticRaySegment(ctx, b, c, 1.45 * s, true);
    drawHexagonalPrismFlare(ctx, b.x, b.y, 30 * s, timeSec);
  } else drawPrismaticRaySegment(ctx, a, c, s, false);
  drawLightFlare(ctx, c.x, c.y, 28 * s, '#f7c45f', '#ffffff', 6);
  ctx.restore();
}

function drawPrismaticRaySegment(ctx, start, end, weight, amplified) {
  const dx = end.x - start.x, dy = end.y - start.y, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  ctx.save(); ctx.lineCap = 'round';
  const line = (ox, oy, col, w) => { ctx.beginPath(); ctx.moveTo(start.x + ox, start.y + oy); ctx.lineTo(end.x + ox, end.y + oy); ctx.strokeStyle = col; ctx.lineWidth = w * weight; ctx.stroke(); };
  line(0, 0, amplified ? 'rgba(255, 208, 108, 0.40)' : 'rgba(247, 196, 95, 0.24)', 20);
  if (amplified) { line(nx * 5.2, ny * 5.2, 'rgba(114, 232, 200, 0.80)', 3); line(-nx * 5.2, -ny * 5.2, 'rgba(255, 108, 128, 0.80)', 3); line(nx * 8.4, ny * 8.4, 'rgba(108, 186, 255, 0.48)', 1.8); }
  line(0, 0, '#f7c45f', 7.4); line(0, 0, '#fffdf5', 3.0);

  const ux = dx / len, uy = dy / len;
  for (const t of (amplified ? [0.24, 0.54, 0.82] : [0.42, 0.76])) {
    const mx = start.x + dx * t, my = start.y + dy * t, sz = (amplified ? 8.8 : 6.5) * weight;
    ctx.beginPath(); ctx.moveTo(mx + ux * sz, my + uy * sz); ctx.lineTo(mx - ux * sz * 0.7 + nx * sz * 0.65, my - uy * sz * 0.7 + ny * sz * 0.65);
    ctx.moveTo(mx + ux * sz, my + uy * sz); ctx.lineTo(mx - ux * sz * 0.7 - nx * sz * 0.65, my - uy * sz * 0.7 - ny * sz * 0.65);
    ctx.strokeStyle = 'rgba(255, 252, 228, 0.94)'; ctx.lineWidth = 2.0 * weight; ctx.stroke();
  }
  ctx.restore();
}

function drawHexagonalPrismFlare(ctx, x, y, r, timeSec) {
  const pulse = 0.9 + 0.1 * Math.sin(timeSec * 5.0);
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = makeRadGrad(ctx, 0, 0, 2, 0, 0, r * 1.45, [[0, 'rgba(255, 254, 238, 0.98)'], [0.34, 'rgba(255, 208, 108, 0.72)'], [0.66, 'rgba(102, 212, 184, 0.36)'], [1, 'rgba(102, 199, 174, 0)']]);
  ctx.beginPath(); ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + Math.PI / 6; if (i === 0) ctx.moveTo(Math.cos(a) * r * 0.86 * pulse, Math.sin(a) * r * 0.86 * pulse); else ctx.lineTo(Math.cos(a) * r * 0.86 * pulse, Math.sin(a) * r * 0.86 * pulse); }
  ctx.closePath(); ctx.strokeStyle = '#fff6d6'; ctx.lineWidth = 2.3; ctx.stroke();
  drawLightFlare(ctx, 0, 0, r * 0.96, '#72e0c4', '#ffffff', 6);
  ctx.restore();
}

function drawTargetLockReticle(ctx, x, y, r, s, timeSec) {
  const rr = r * (1 + 0.04 * Math.sin(timeSec * 6.0)), dr = rr * 1.16;
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255, 224, 130, 0.76)'; ctx.lineWidth = 2 * s; ctx.setLineDash([7 * s, 5 * s]); ctx.stroke(); ctx.setLineDash([]);
  tracePolygon(ctx, [{ x: 0, y: -dr }, { x: dr, y: 0 }, { x: 0, y: dr }, { x: -dr, y: 0 }]);
  ctx.strokeStyle = 'rgba(255, 92, 114, 0.95)'; ctx.lineWidth = 2.5 * s; ctx.stroke();
  ctx.strokeStyle = '#fff5cc'; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
  for (const [x1, y1, x2, y2] of [[0,-dr-7*s,0,-rr+4*s], [dr+7*s,0,rr-4*s,0], [0,dr+7*s,0,rr-4*s], [-dr-7*s,0,-rr+4*s,0]]) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  ctx.fillStyle = VITRAIL_PALETTE.goldBright;
  for (const [px, py] of [[0, -dr], [dr, 0], [0, dr], [-dr, 0]]) { ctx.beginPath(); ctx.arc(px, py, 3.2 * s, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#14080c'; ctx.lineWidth = 1.2; ctx.stroke(); }
  ctx.restore();
}

function drawLightFlare(ctx, x, y, r, colorOuter, colorInner, rays) {
  ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < rays; i++) { ctx.save(); ctx.rotate((i / rays) * Math.PI); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.quadraticCurveTo(0, -2.5, r, 0); ctx.quadraticCurveTo(0, 2.5, -r, 0); ctx.closePath(); ctx.fillStyle = colorOuter; ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2); ctx.fillStyle = colorInner; ctx.fill();
  ctx.restore();
}

function drawFocalImpactCallout(ctx, cx, cy, headline, subline) {
  const w = 202, h = 52, x = cx - w * 0.5, y = cy - h * 0.5;
  ctx.save();
  drawLeadPlaque(ctx, x, y, w, h, { cut: 7, fillTop: 'rgba(34, 18, 28, 0.95)', fillBot: 'rgba(14, 10, 18, 0.97)', border: VITRAIL_PALETTE.goldBright, glow: 'rgba(247, 196, 95, 0.52)' });
  ctx.textBaseline = 'middle';
  drawText(ctx, headline, cx, y + 19, `bold 20px ${FONT_SERIF}`, VITRAIL_PALETTE.goldBright, 'center');
  drawText(ctx, subline, cx, y + 39, `bold 12px ${FONT_UI}`, '#78ebd0', 'center');
  ctx.restore();
}
