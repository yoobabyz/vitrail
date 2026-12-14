// Visual FX: Prism Refraction preview & strike beam, impact shard bursts, target reticle, and Pillar Cover Miss-Deflection feedback.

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

  const a = { x: p0.x + 28 * s, y: p0.y - 43 * s };
  const b = { x: p1.x + 17 * s, y: p1.y - 50 * s };
  const cCenter = { x: p2.x, y: p2.y - 34 * s };
  const dx = cCenter.x - b.x, dy = cCenter.y - b.y, dist = Math.hypot(dx, dy) || 1, reticleR = 29 * s;
  const cEdge = { x: cCenter.x - (dx / dist) * reticleR, y: cCenter.y - (dy / dist) * reticleR };

  ctx.save();
  ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
  ctx.strokeStyle = 'rgba(247, 196, 95, 0.28)'; ctx.lineWidth = 4.5 * s; ctx.setLineDash([7 * s, 6 * s]); ctx.stroke(); ctx.setLineDash([]);

  drawPrismaticRaySegment(ctx, a, b, 1.0 * s, false);
  drawPrismaticRaySegment(ctx, b, cEdge, 1.38 * s, true);
  drawLightFlare(ctx, a.x, a.y, 13 * s, '#f7c45f', '#fff9e6', 4);
  drawHexagonalPrismFlare(ctx, b.x, b.y, 32 * s, timeSec);
  drawTargetLockReticle(ctx, cCenter.x, cCenter.y, reticleR, s, timeSec);
  drawImpactShardBurst(ctx, cEdge.x, cEdge.y, s, timeSec);

  const bonus = beam.bonusDmg ?? 5;
  drawFocalImpactCallout(ctx, cCenter.x + 12 * s, cCenter.y - 96 * s, `DMG ${beam.baseDmg} → ${beam.finalDmg}`,
    beam.lethal ? `PRISM CHAIN +${bonus} · LETHAL` : `PRISM CHAIN +${bonus} · ${beam.hitPct}%`);
  ctx.restore();
}

function drawImpactShardBurst(ctx, x, y, s, timeSec) {
  const pulse = 0.88 + 0.12 * Math.sin(timeSec * 6.5);
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = makeRadGrad(ctx, 0, 0, 1, 0, 0, 24 * s, [
    [0, `rgba(255, 252, 232, ${0.92 * pulse})`], [0.4, `rgba(247, 196, 95, ${0.55 * pulse})`], [1, 'rgba(223, 63, 80, 0)'],
  ]);
  ctx.beginPath(); ctx.arc(0, 0, 24 * s, 0, Math.PI * 2); ctx.fill();
  drawLightFlare(ctx, 0, 0, 19 * s, '#ffdf88', '#ffffff', 4);
  const shards = [[-14,-10,5], [12,-14,4.5], [16,4,5], [-9,13,4], [8,15,4.2]];
  for (let i = 0; i < shards.length; i++) {
    const [sx, sy, sr] = shards[i];
    traceScaledPoly(ctx, s, [sx,sy-sr, sx+sr*0.65,sy, sx,sy+sr, sx-sr*0.65,sy]);
    ctx.fillStyle = i % 2 === 0 ? '#ffe596' : '#ff6b7e'; ctx.fill();
    ctx.strokeStyle = '#0b0e15'; ctx.lineWidth = 1.0 * s; ctx.stroke();
  }
  ctx.restore();
}

function renderMissDeflectionFeedback(ctx, scene, cam, timeSec) {
  const md = scene.missDeflection, s = cam ? cam.zoom : 1;
  const pFrom = isoProject(md.from.col, md.from.row, scene.tiles[md.from.row][md.from.col].elev, cam);
  const pPil = isoProject(md.pillar.col, md.pillar.row, scene.tiles[md.pillar.row][md.pillar.col].elev, cam);
  const pDef = isoProject(md.defender.col, md.defender.row, scene.tiles[md.defender.row][md.defender.col].elev, cam);

  const start = { x: pFrom.x - 28 * s, y: pFrom.y - 42 * s };
  const strike = { x: pPil.x + 8 * s, y: pPil.y - 34 * s };
  const ricochet = { x: pDef.x - 42 * s, y: pDef.y - 96 * s };

  ctx.save(); ctx.lineCap = 'round';
  const strokeBolt = (col, w) => { ctx.beginPath(); ctx.moveTo(start.x, start.y); ctx.lineTo(strike.x, strike.y); ctx.strokeStyle = col; ctx.lineWidth = w * s; ctx.stroke(); };
  strokeBolt('rgba(223, 63, 80, 0.35)', 14); strokeBolt('#ff5c70', 4.6); strokeBolt('#ffe5e9', 1.8);

  ctx.beginPath(); ctx.moveTo(strike.x, strike.y);
  ctx.quadraticCurveTo((strike.x + ricochet.x) * 0.5, strike.y - 36 * s, ricochet.x, ricochet.y);
  ctx.strokeStyle = 'rgba(255, 198, 112, 0.82)'; ctx.lineWidth = 3.2 * s; ctx.setLineDash([10 * s, 7 * s]); ctx.stroke(); ctx.setLineDash([]);

  ctx.save(); ctx.translate(ricochet.x, ricochet.y); ctx.rotate(-0.65);
  ctx.strokeStyle = '#ff7b8b'; ctx.lineWidth = 3.5 * s;
  ctx.beginPath(); ctx.moveTo(-10 * s, 0); ctx.lineTo(10 * s, 0); ctx.stroke(); ctx.restore();

  const pulse = 0.88 + 0.12 * Math.sin(timeSec * 6.0);
  ctx.fillStyle = makeRadGrad(ctx, strike.x, strike.y, 4 * s, strike.x, strike.y, 46 * s, [
    [0, `rgba(255, 248, 214, ${0.95 * pulse})`], [0.35, `rgba(247, 196, 95, ${0.65 * pulse})`],
    [0.7, 'rgba(223, 63, 80, 0.24)'], [1, 'rgba(223, 63, 80, 0)'],
  ]);
  ctx.beginPath(); ctx.arc(strike.x, strike.y, 46 * s, 0, Math.PI * 2); ctx.fill();

  // Hexagonal gilded cover-ward barrier rippling on the pillar face
  ctx.save(); ctx.translate(strike.x, strike.y);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    if (i === 0) ctx.moveTo(Math.cos(a) * 18 * s, Math.sin(a) * 26 * s);
    else ctx.lineTo(Math.cos(a) * 18 * s, Math.sin(a) * 26 * s);
  }
  ctx.closePath();
  ctx.fillStyle = `rgba(102, 199, 174, ${0.22 * pulse})`; ctx.fill();
  ctx.strokeStyle = `rgba(255, 232, 152, ${0.86 * pulse})`; ctx.lineWidth = 2.0 * s; ctx.stroke();
  ctx.restore();

  const rng = createSeededRng(4117);
  for (let i = 0; i < 14; i++) {
    const a = rng.range(-Math.PI * 0.85, Math.PI * 0.45), r1 = rng.range(10, 18) * s, r2 = rng.range(28, 56) * s;
    ctx.beginPath(); ctx.moveTo(strike.x + Math.cos(a) * r1, strike.y + Math.sin(a) * r1);
    ctx.lineTo(strike.x + Math.cos(a) * r2, strike.y + Math.sin(a) * r2);
    ctx.strokeStyle = i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#f7c45f' : '#ff6e7e'; ctx.lineWidth = rng.range(1.6, 3.2) * s; ctx.stroke();
  }
  drawFocalImpactCallout(ctx, strike.x + 56 * s, strike.y - 72 * s, 'MISS · DEFLECTED', md.calloutTag || 'FULL COVER (-45%)');
  renderLiveMissBanner(ctx, { headline: md.headline, subline: md.subline });
  ctx.restore();
}

function renderLiveMissBanner(ctx, banner) {
  const w = 944, h = 66, x = (1280 - w) * 0.5, y = 80;
  ctx.save();
  drawLeadPlaque(ctx, x, y, w, h, { cut: 9, fillTop: 'rgba(54, 18, 28, 0.96)', fillBot: 'rgba(22, 10, 18, 0.97)', border: '#ff8596', glow: 'rgba(223, 63, 80, 0.48)' });
  ctx.textBaseline = 'middle';
  drawText(ctx, banner.headline, 640, y + 24, `bold 22px ${FONT_SERIF}`, VITRAIL_PALETTE.goldBright, 'center');
  drawText(ctx, banner.subline, 640, y + 48, `bold 13px ${FONT_UI}`, '#ffd2d8', 'center');
  ctx.restore();
}

function renderActiveStrikeAnimation(ctx, scene, cam, timeSec) {
  const anim = scene.activeAnimation;
  if (!anim || anim.timer <= 0) return;
  const s = cam ? cam.zoom : 1;
  const fTile = getTileAt(scene, anim.from.col, anim.from.row), tTile = getTileAt(scene, anim.to.col, anim.to.row);
  if (!fTile || !tTile) return;
  const p0 = isoProject(anim.from.col, anim.from.row, fTile.elev, cam), p2 = isoProject(anim.to.col, anim.to.row, tTile.elev, cam);
  const a = { x: p0.x, y: p0.y - 38 * s }, c = { x: p2.x, y: p2.y - 34 * s };
  ctx.save(); ctx.globalAlpha = Math.min(1, anim.timer * 1.6);
  if (anim.relay) {
    const rTile = getTileAt(scene, anim.relay.col, anim.relay.row);
    const p1 = isoProject(anim.relay.col, anim.relay.row, rTile ? rTile.elev : 1, cam);
    const b = { x: p1.x, y: p1.y - 44 * s };
    drawPrismaticRaySegment(ctx, a, b, 1.1 * s, false); drawPrismaticRaySegment(ctx, b, c, 1.45 * s, true);
    drawHexagonalPrismFlare(ctx, b.x, b.y, 30 * s, timeSec);
  } else drawPrismaticRaySegment(ctx, a, c, 1.0 * s, false);
  drawLightFlare(ctx, c.x, c.y, 28 * s, '#f7c45f', '#ffffff', 6);
  ctx.restore();
}

function drawPrismaticRaySegment(ctx, start, end, weight, amplified) {
  const dx = end.x - start.x, dy = end.y - start.y, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  ctx.save(); ctx.lineCap = 'round';
  const line = (ox, oy, col, w) => { ctx.beginPath(); ctx.moveTo(start.x + ox, start.y + oy); ctx.lineTo(end.x + ox, end.y + oy); ctx.strokeStyle = col; ctx.lineWidth = w * weight; ctx.stroke(); };
  line(0, 0, amplified ? 'rgba(247, 196, 95, 0.34)' : 'rgba(247, 196, 95, 0.22)', 18);
  if (amplified) { line(nx * 4.2, ny * 4.2, 'rgba(102, 199, 174, 0.72)', 2.8); line(-nx * 4.2, -ny * 4.2, 'rgba(255, 102, 118, 0.72)', 2.8); }
  line(0, 0, '#f7c45f', 7.2); line(0, 0, '#fffdf4', 2.8);

  const ux = dx / len, uy = dy / len;
  for (const t of (amplified ? [0.25, 0.55, 0.84] : [0.42, 0.76])) {
    const mx = start.x + dx * t, my = start.y + dy * t, sz = (amplified ? 8.5 : 6.5) * weight;
    ctx.beginPath();
    ctx.moveTo(mx + ux * sz, my + uy * sz); ctx.lineTo(mx - ux * sz * 0.7 + nx * sz * 0.65, my - uy * sz * 0.7 + ny * sz * 0.65);
    ctx.moveTo(mx + ux * sz, my + uy * sz); ctx.lineTo(mx - ux * sz * 0.7 - nx * sz * 0.65, my - uy * sz * 0.7 - ny * sz * 0.65);
    ctx.strokeStyle = 'rgba(255, 250, 224, 0.92)'; ctx.lineWidth = 1.9 * weight; ctx.stroke();
  }
  ctx.restore();
}

function drawHexagonalPrismFlare(ctx, x, y, r, timeSec) {
  const pulse = 0.9 + 0.1 * Math.sin(timeSec * 5.0);
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = makeRadGrad(ctx, 0, 0, 2, 0, 0, r * 1.35, [
    [0, 'rgba(255, 252, 232, 0.95)'], [0.35, 'rgba(247, 196, 95, 0.68)'], [0.65, 'rgba(102, 199, 174, 0.32)'], [1, 'rgba(102, 199, 174, 0)'],
  ]);
  ctx.beginPath(); ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2); ctx.fill();

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    if (i === 0) ctx.moveTo(Math.cos(a) * r * 0.84 * pulse, Math.sin(a) * r * 0.84 * pulse);
    else ctx.lineTo(Math.cos(a) * r * 0.84 * pulse, Math.sin(a) * r * 0.84 * pulse);
  }
  ctx.closePath(); ctx.strokeStyle = '#fff5d1'; ctx.lineWidth = 2.2; ctx.stroke();
  drawLightFlare(ctx, 0, 0, r * 0.92, '#66c7ae', '#ffffff', 6);
  ctx.restore();
}

function drawTargetLockReticle(ctx, x, y, r, s, timeSec) {
  const rr = r * (1 + 0.04 * Math.sin(timeSec * 6.0)), dr = rr * 1.16;
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255, 224, 130, 0.72)'; ctx.lineWidth = 2.0 * s; ctx.setLineDash([7 * s, 5 * s]); ctx.stroke(); ctx.setLineDash([]);

  tracePolygon(ctx, [{ x: 0, y: -dr }, { x: dr, y: 0 }, { x: 0, y: dr }, { x: -dr, y: 0 }]);
  ctx.strokeStyle = 'rgba(255, 92, 112, 0.92)'; ctx.lineWidth = 2.4 * s; ctx.stroke();

  ctx.strokeStyle = '#fff5cc'; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
  for (const [x1, y1, x2, y2] of [[0,-dr-7*s,0,-rr+4*s], [dr+7*s,0,rr-4*s,0], [0,dr+7*s,0,rr-4*s], [-dr-7*s,0,-rr+4*s,0]]) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  ctx.fillStyle = VITRAIL_PALETTE.goldBright;
  for (const [px, py] of [[0, -dr], [dr, 0], [0, dr], [-dr, 0]]) {
    ctx.beginPath(); ctx.arc(px, py, 3.2 * s, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#14080c'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();
}

function drawLightFlare(ctx, x, y, r, colorOuter, colorInner, rays) {
  ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < rays; i++) {
    ctx.save(); ctx.rotate((i / rays) * Math.PI);
    ctx.beginPath(); ctx.moveTo(-r, 0); ctx.quadraticCurveTo(0, -2.4, r, 0); ctx.quadraticCurveTo(0, 2.4, -r, 0); ctx.closePath();
    ctx.fillStyle = colorOuter; ctx.fill(); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2); ctx.fillStyle = colorInner; ctx.fill();
  ctx.restore();
}

function drawFocalImpactCallout(ctx, cx, cy, headline, subline) {
  const w = 198, h = 52, x = cx - w * 0.5, y = cy - h * 0.5;
  ctx.save();
  drawLeadPlaque(ctx, x, y, w, h, { cut: 7, fillTop: 'rgba(34, 18, 28, 0.95)', fillBot: 'rgba(14, 10, 18, 0.97)', border: VITRAIL_PALETTE.goldBright, glow: 'rgba(247, 196, 95, 0.5)' });
  ctx.textBaseline = 'middle';
  drawText(ctx, headline, cx, y + 19, `bold 20px ${FONT_SERIF}`, VITRAIL_PALETTE.goldBright, 'center');
  drawText(ctx, subline, cx, y + 39, `bold 12px ${FONT_UI}`, '#74e3c5', 'center');
  ctx.restore();
}
