// 2.5D stained-glass diorama board: leaded glass shards, obsidian plinths, shattered chasms, fractures, and non-obscuring range rims.

let cachedGlassGrain = null;

function getGlassGrainPattern(ctx) {
  if (cachedGlassGrain) return cachedGlassGrain;
  const off = document.createElement('canvas');
  off.width = 128; off.height = 128;
  const g = off.getContext('2d'), rng = createSeededRng(8841);
  g.strokeStyle = 'rgba(255, 248, 224, 0.09)'; g.lineWidth = 1.4;
  for (let y = 4; y < 128; y += 11) {
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 128; x += 16) g.lineTo(x, y + Math.sin(x * 0.08 + y * 0.2) * 2.4);
    g.stroke();
  }
  for (let i = 0; i < 40; i++) {
    g.fillStyle = 'rgba(255, 250, 232, 0.15)';
    g.beginPath(); g.arc(rng.range(4, 124), rng.range(4, 124), rng.range(0.7, 2.2), 0, Math.PI * 2); g.fill();
  }
  cachedGlassGrain = ctx.createPattern(off, 'repeat');
  return cachedGlassGrain;
}

function lerpPt(a, b, t) { return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }; }

function buildIrregularGlassShards(pts, seed) {
  const rng = createSeededRng(seed), cx = (pts[0].x + pts[2].x) * 0.5, cy = (pts[0].y + pts[2].y) * 0.5;
  const hub = { x: cx + rng.range(-0.14, 0.14) * (pts[1].x - pts[3].x), y: cy + rng.range(-0.14, 0.14) * (pts[2].y - pts[0].y) };
  const e01 = lerpPt(pts[0], pts[1], rng.range(0.32, 0.68)), e12 = lerpPt(pts[1], pts[2], rng.range(0.32, 0.68));
  const e23 = lerpPt(pts[2], pts[3], rng.range(0.32, 0.68)), e30 = lerpPt(pts[3], pts[0], rng.range(0.32, 0.68));
  if (rng.next() > 0.35) return { hub, cuts: [e01, e12, e23, e30], shards: [[pts[0], e01, hub, e30], [e01, pts[1], e12, hub], [hub, e12, pts[2], e23], [e30, hub, e23, pts[3]]] };
  return { hub, cuts: [e01, e23, e30], shards: [[pts[0], e01, hub, e30], [e01, pts[1], pts[2], e23, hub], [e30, hub, e23, pts[3]]] };
}

function renderBoardAndEntities(ctx, scene, cam, timeSec, entityCallbacks) {
  const c = cam || DEFAULT_CAMERA, tw = c.tileW * c.zoom, th = c.tileH * c.zoom, eh = c.elevH * c.zoom, sh = c.slabH * c.zoom;
  const moveSet = new Set((scene.moveTiles || []).map((t) => `${t.col},${t.row}`));
  const attackMap = new Map((scene.attackTiles || []).map((t) => [`${t.col},${t.row}`, t.kind]));
  const unitMap = new Map((scene.units || []).filter((u) => u.hp > 0).map((u) => [`${u.col},${u.row}`, u]));
  const debrisSet = new Set((scene.shatteredDebris || []).map((d) => `${d.col},${d.row}`));

  const focalSet = new Set(moveSet);
  for (const k of attackMap.keys()) focalSet.add(k);
  for (const u of scene.units || []) if (u.hp > 0) focalSet.add(`${u.col},${u.row}`);
  if (scene.refractionBeam) for (const p of [scene.refractionBeam.from, scene.refractionBeam.relay, scene.refractionBeam.to]) focalSet.add(`${p.col},${p.row}`);

  drawDioramaFloatingShadow(ctx, scene.cols, scene.rows, c, scene.screen === 'victory');

  for (let sum = 0; sum <= scene.cols + scene.rows - 2; sum++) {
    for (let col = 0; col < scene.cols; col++) {
      const row = sum - col;
      if (row < 0 || row >= scene.rows) continue;
      const tile = scene.tiles[row][col], key = `${col},${row}`;
      const isLit = scene.screen === 'victory' || focalSet.has(key) || tile.state === 'cracked' || tile.mat === 'sanctum';
      drawStainedGlassTile(ctx, tile, c, tw, th, eh, sh, timeSec, isLit);
      if (debrisSet.has(key)) drawFallenObsidianShards(ctx, tile, c, tw, th);
      if (moveSet.has(key)) drawMoveRangeOverlay(ctx, tile, c, tw, th, timeSec);
      if (attackMap.has(key)) drawAttackRangeOverlay(ctx, tile, c, tw, th, attackMap.get(key), timeSec);
    }
  }
  if (entityCallbacks && entityCallbacks.onAfterTiles) entityCallbacks.onAfterTiles(ctx, scene, c, timeSec);

  for (let sum = 0; sum <= scene.cols + scene.rows - 2; sum++) {
    for (let col = 0; col < scene.cols; col++) {
      const row = sum - col;
      if (row < 0 || row >= scene.rows) continue;
      const tile = scene.tiles[row][col], pt = isoProject(col, row, tile.elev, c);
      if (tile.prop === 'pillar') drawLeadedButtressPillar(ctx, pt.x, pt.y, c.zoom);
      else if (tile.prop === 'spire') drawCrystalRelaySpire(ctx, pt.x, pt.y, c.zoom, timeSec);
      const unit = unitMap.get(`${col},${row}`);
      if (unit && entityCallbacks && entityCallbacks.onDrawUnit) entityCallbacks.onDrawUnit(ctx, unit, pt.x, pt.y, tile, c, timeSec);
    }
  }
}

function drawDioramaFloatingShadow(ctx, cols, rows, cam, sunlit) {
  const top = isoProject(0, 0, 0, cam), right = isoProject(cols - 1, 0, 0, cam), bot = isoProject(cols - 1, rows - 1, 0, cam), left = isoProject(0, rows - 1, 0, cam);
  const cx = (top.x + bot.x) * 0.5, cy = (top.y + bot.y) * 0.5 + 36 * cam.zoom, rx = Math.abs(right.x - left.x) * 0.58, ry = Math.abs(bot.y - top.y) * 0.58;
  ctx.save();
  ctx.fillStyle = makeRadGrad(ctx, cx, cy, rx * 0.14, cx, cy, rx, [[0, sunlit ? 'rgba(255, 224, 134, 0.46)' : 'rgba(255, 206, 108, 0.36)'], [0.54, 'rgba(8, 10, 18, 0.68)'], [1, 'rgba(6, 8, 16, 0)']]);
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawShatteredChasmTile(ctx, tile, cam, tw, th, timeSec) {
  const pt = isoProject(tile.col, tile.row, 0, cam), pts = isoDiamondPoints(pt.x, pt.y, tw * 0.96, th * 0.96);
  const pulse = 0.8 + 0.2 * Math.sin(timeSec * 3.4 + tile.col + tile.row);
  ctx.save();
  tracePolygon(ctx, pts);
  ctx.fillStyle = makeRadGrad(ctx, pt.x, pt.y + 4 * cam.zoom, 2, pt.x, pt.y, tw * 0.54, [[0, `rgba(255, 146, 58, ${0.38 * pulse})`], [0.44, 'rgba(24, 14, 36, 0.88)'], [1, 'rgba(5, 7, 13, 0.96)']]);
  ctx.fill();

  for (let i = 0; i < 4; i++) {
    const a = pts[i], b = pts[(i + 1) % 4], tip = lerpPt(lerpPt(a, b, 0.5), pt, 0.36);
    tracePolygon(ctx, [lerpPt(a, b, 0.24), lerpPt(a, b, 0.74), tip]);
    ctx.fillStyle = 'rgba(255, 182, 86, 0.78)'; ctx.fill();
    ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.lineWidth = 1.4 * cam.zoom; ctx.stroke();
  }
  const rng = createSeededRng(tile.col * 91 + tile.row * 37 + 19);
  for (let i = 0; i < 4; i++) {
    const sx = pt.x + rng.range(-tw * 0.22, tw * 0.22), sy = pt.y + rng.range(-th * 0.16, th * 0.22), sz = rng.range(3.2, 6.2) * cam.zoom;
    tracePolygon(ctx, [{ x: sx, y: sy - sz }, { x: sx + sz * 0.7, y: sy }, { x: sx - sz * 0.2, y: sy + sz * 0.8 }, { x: sx - sz * 0.8, y: sy - sz * 0.1 }]);
    ctx.fillStyle = i % 2 === 0 ? `rgba(255, 228, 150, ${0.78 * pulse})` : 'rgba(255, 104, 122, 0.62)'; ctx.fill();
  }
  tracePolygon(ctx, pts);
  ctx.strokeStyle = 'rgba(255, 156, 78, 0.90)'; ctx.lineWidth = 2.4 * cam.zoom; ctx.stroke();
  ctx.restore();
}

function drawFallenObsidianShards(ctx, tile, cam, tw, th) {
  const pt = isoProject(tile.col, tile.row, tile.elev, cam), s = cam.zoom, rng = createSeededRng(tile.col * 61 + tile.row * 113);
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const sx = pt.x + rng.range(-tw * 0.26, tw * 0.26), sy = pt.y + rng.range(-th * 0.20, th * 0.20), r = rng.range(4, 8.5) * s;
    tracePolygon(ctx, [{ x: sx - r, y: sy }, { x: sx, y: sy - r * 0.5 }, { x: sx + r * 0.9, y: sy + r * 0.25 }, { x: sx - r * 0.2, y: sy + r * 0.55 }]);
    ctx.fillStyle = i % 2 === 0 ? '#3a1a2c' : '#63263e'; ctx.fill();
    ctx.strokeStyle = i % 3 === 0 ? '#ff7082' : '#0b0812'; ctx.lineWidth = 1.1 * s; ctx.stroke();
  }
  ctx.restore();
}

function drawStainedGlassTile(ctx, tile, cam, tw, th, eh, sh, timeSec, isLit) {
  if (tile.state === 'shattered') { drawShatteredChasmTile(ctx, tile, cam, tw, th, timeSec); return; }
  if (tile.mat === 'chasm') return; // Clean octagonal cathedral silhouette corners

  const P = VITRAIL_PALETTE, mat = TILE_MATERIALS[tile.mat] || TILE_MATERIALS.cobalt;
  const pt = isoProject(tile.col, tile.row, tile.elev, cam), pts = isoDiamondPoints(pt.x, pt.y, tw, th);
  const depth = sh + tile.elev * eh, tileSeed = (tile.col + 1) * 733 + (tile.row + 1) * 197 + tile.elev * 41;

  ctx.save();
  const leftFace = [pts[3], pts[2], { x: pts[2].x, y: pts[2].y + depth }, { x: pts[3].x, y: pts[3].y + depth }];
  tracePolygon(ctx, leftFace);
  ctx.fillStyle = makeLinGrad(ctx, pts[3].x, pts[3].y, pts[2].x, pts[2].y + depth, [[0, '#323a4f'], [0.24, '#1d2436'], [1, '#090c14']]);
  ctx.fill();
  if (tile.elev >= 2) { ctx.beginPath(); ctx.moveTo(pts[3].x, pts[3].y + eh); ctx.lineTo(pts[2].x, pts[2].y + eh); ctx.strokeStyle = 'rgba(255, 224, 152, 0.30)'; ctx.lineWidth = 1.4 * cam.zoom; ctx.stroke(); }
  if (isLit) { ctx.beginPath(); ctx.moveTo(pts[3].x + 4, pts[3].y + 4); ctx.lineTo(pts[2].x - 4, pts[2].y + 4); ctx.strokeStyle = 'rgba(255, 218, 128, 0.30)'; ctx.lineWidth = 1.6 * cam.zoom; ctx.stroke(); }
  ctx.strokeStyle = P.leadCameDark; ctx.lineWidth = 2.2 * cam.zoom; tracePolygon(ctx, leftFace); ctx.stroke();

  const rightFace = [pts[2], pts[1], { x: pts[1].x, y: pts[1].y + depth }, { x: pts[2].x, y: pts[2].y + depth }];
  tracePolygon(ctx, rightFace);
  ctx.fillStyle = makeLinGrad(ctx, pts[2].x, pts[2].y, pts[1].x, pts[1].y + depth, [[0, '#1a2130'], [0.36, '#101420'], [1, '#05060b']]);
  ctx.fill(); ctx.stroke();

  const shardColors = isLit ? mat.litShards : mat.dimShards, mosaic = buildIrregularGlassShards(pts, tileSeed);
  tracePolygon(ctx, pts); ctx.save(); ctx.clip();

  mosaic.shards.forEach((poly, idx) => {
    let sx = 0, sy = 0; for (const p of poly) { sx += p.x; sy += p.y; } sx /= poly.length; sy /= poly.length;
    tracePolygon(ctx, poly);
    ctx.fillStyle = makeRadGrad(ctx, sx - tw * 0.05, sy - th * 0.05, 2, sx, sy, tw * 0.38, [[0, shardColors[idx % shardColors.length]], [1, '#0e1424']]);
    ctx.fill(); ctx.strokeStyle = isLit ? 'rgba(255, 246, 216, 0.30)' : 'rgba(182, 208, 246, 0.13)'; ctx.lineWidth = cam.zoom; ctx.stroke();
  });

  ctx.fillStyle = makeRadGrad(ctx, pt.x, pt.y, tw * 0.03, pt.x, pt.y, tw * 0.56, isLit
    ? [[0, 'rgba(255, 236, 168, 0.48)'], [0.52, mat.underGlow], [1, 'rgba(10, 14, 24, 0.28)']]
    : [[0, 'rgba(255, 218, 142, 0.28)'], [0.50, 'rgba(128, 176, 236, 0.12)'], [1, 'rgba(6, 9, 16, 0.36)']]);
  ctx.fillRect(pt.x - tw * 0.52, pt.y - th * 0.52, tw * 1.04, th * 1.04);

  const grain = getGlassGrainPattern(ctx);
  if (grain) { ctx.globalAlpha = isLit ? 0.62 : 0.40; ctx.fillStyle = grain; ctx.fillRect(pt.x - tw * 0.55, pt.y - th * 0.55, tw * 1.1, th * 1.1); ctx.globalAlpha = 1; }

  if (tile.mat === 'canal') {
    const shift = Math.sin(timeSec * 1.6 + (tile.col + tile.row) * 0.9) * 5;
    ctx.strokeStyle = 'rgba(150, 222, 255, 0.42)'; ctx.lineWidth = 1.5;
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(pt.x - tw * 0.34, pt.y + i * 7 + shift * 0.25); ctx.quadraticCurveTo(pt.x, pt.y + i * 7 - 4 + shift * 0.4, pt.x + tw * 0.34, pt.y + i * 7 + 1); ctx.stroke(); }
  } else if (tile.mat === 'sanctum') {
    ctx.beginPath(); ctx.ellipse(pt.x, pt.y, tw * 0.24, th * 0.24, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 240, 178, 0.56)'; ctx.fill(); ctx.strokeStyle = '#1b1f2b'; ctx.lineWidth = 2; ctx.stroke();
  }

  for (const cutPt of mosaic.cuts) {
    ctx.beginPath(); ctx.moveTo(mosaic.hub.x, mosaic.hub.y); ctx.lineTo(cutPt.x, cutPt.y);
    ctx.strokeStyle = P.leadCameDark; ctx.lineWidth = 3.1 * cam.zoom; ctx.stroke();
    ctx.strokeStyle = '#343c52'; ctx.lineWidth = 1.5 * cam.zoom; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mosaic.hub.x - 0.6, mosaic.hub.y - 0.8); ctx.lineTo(cutPt.x - 0.6, cutPt.y - 0.8);
    ctx.strokeStyle = isLit ? 'rgba(255, 244, 212, 0.40)' : 'rgba(186, 206, 238, 0.20)'; ctx.lineWidth = 0.8 * cam.zoom; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(mosaic.hub.x, mosaic.hub.y, 2.2 * cam.zoom, 0, Math.PI * 2);
  ctx.fillStyle = '#333b50'; ctx.fill(); ctx.strokeStyle = P.leadCameDark; ctx.lineWidth = 1; ctx.stroke();

  if (tile.state === 'cracked') drawFractureSpiderweb(ctx, pt.x, pt.y, tw, th, pts, tile.col * 31 + tile.row * 17, timeSec);
  ctx.restore();

  tracePolygon(ctx, pts); ctx.lineJoin = 'round';
  ctx.lineWidth = 4.6 * cam.zoom; ctx.strokeStyle = P.leadCameDark; ctx.stroke();
  ctx.lineWidth = 2.6 * cam.zoom; ctx.strokeStyle = '#2e364a'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(pts[3].x + 2, pts[3].y); ctx.lineTo(pts[0].x, pts[0].y + 1.2); ctx.lineTo(pts[1].x - 2, pts[1].y);
  ctx.strokeStyle = isLit ? 'rgba(255, 246, 214, 0.62)' : 'rgba(188, 206, 238, 0.32)'; ctx.lineWidth = 1.2 * cam.zoom; ctx.stroke();
  ctx.restore();
}

function drawFractureSpiderweb(ctx, cx, cy, tw, th, pts, seed, timeSec) {
  const pulse = 0.88 + 0.12 * Math.sin(timeSec * 4.0 + seed), ip = (u, v) => ({ x: cx + (u - v) * tw * 0.5, y: cy + (u + v) * th * 0.5 });
  ctx.save();
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.5);
  ctx.fillStyle = makeRadGrad(ctx, 0, 0, tw * 0.05, 0, 0, tw * 0.58, [[0, `rgba(255, 248, 198, ${0.95 * pulse})`], [0.45, `rgba(255, 146, 54, ${0.82 * pulse})`], [0.82, `rgba(223, 63, 80, ${0.48 * pulse})`], [1, 'rgba(223, 63, 80, 0.12)']]);
  ctx.beginPath(); ctx.arc(0, 0, tw * 0.58, 0, Math.PI * 2); ctx.fill(); ctx.restore();

  const fissures = [[ip(0,0), ip(-0.22,-0.34), ip(-0.46,-0.44)], [ip(0,0), ip(0.28,-0.22), ip(0.48,-0.38)], [ip(0,0), ip(0.32,0.24), ip(0.46,0.44)], [ip(0,0), ip(-0.18,0.34), ip(-0.42,0.46)], [ip(0,0), ip(-0.34,0.08), ip(-0.49,0.02)], [ip(0,0), ip(0.12,-0.36), ip(0.06,-0.49)], [ip(-0.22,-0.34), ip(0.12,-0.36), ip(0.28,-0.22)], [ip(0.32,0.24), ip(-0.18,0.34), ip(-0.34,0.08)]];
  ctx.lineCap = 'round'; ctx.lineJoin = 'miter';
  for (const [style, w, oy] of [[`rgba(255, 118, 48, ${0.96 * pulse})`, 4.8, 0], ['#fff7d1', 2.1, 0], ['rgba(18, 6, 10, 0.72)', 0.9, 1.2]]) {
    ctx.strokeStyle = style; ctx.lineWidth = w;
    for (const ch of fissures) { ctx.beginPath(); ctx.moveTo(ch[0].x, ch[0].y + oy); for (let i = 1; i < ch.length; i++) ctx.lineTo(ch[i].x, ch[i].y + oy); ctx.stroke(); }
  }
  ctx.restore();
}

function drawMoveRangeOverlay(ctx, tile, cam, tw, th, timeSec) {
  const pt = isoProject(tile.col, tile.row, tile.elev, cam), outer = isoDiamondPoints(pt.x, pt.y, tw * 0.87, th * 0.87), inner = isoDiamondPoints(pt.x, pt.y, tw * 0.74, th * 0.74);
  const pulse = 0.84 + 0.16 * Math.sin(timeSec * 2.6 + tile.col * 0.4);
  ctx.save();
  tracePolygon(ctx, outer);
  ctx.strokeStyle = `rgba(116, 232, 255, ${0.42 * pulse})`; ctx.lineWidth = 5.0 * cam.zoom; ctx.stroke();
  ctx.strokeStyle = `rgba(176, 248, 255, ${0.95 * pulse})`; ctx.lineWidth = 2.0 * cam.zoom; ctx.stroke();
  tracePolygon(ctx, inner);
  ctx.strokeStyle = `rgba(255, 232, 152, ${0.65 * pulse})`; ctx.lineWidth = 1.1 * cam.zoom; ctx.stroke();
  ctx.fillStyle = `rgba(255, 250, 224, ${0.96 * pulse})`;
  for (const c of outer) { tracePolygon(ctx, [{ x: c.x, y: c.y - 3 * cam.zoom }, { x: c.x + 3 * cam.zoom, y: c.y }, { x: c.x, y: c.y + 3 * cam.zoom }, { x: c.x - 3 * cam.zoom, y: c.y }]); ctx.fill(); }
  ctx.restore();
}

function drawAttackRangeOverlay(ctx, tile, cam, tw, th, kind, timeSec) {
  const pt = isoProject(tile.col, tile.row, tile.elev, cam), outer = isoDiamondPoints(pt.x, pt.y, tw * 0.88, th * 0.88), pulse = 0.82 + 0.18 * Math.sin(timeSec * 4.2);
  ctx.save(); tracePolygon(ctx, outer);
  if (kind === 'relay') { ctx.strokeStyle = `rgba(112, 242, 206, ${0.98 * pulse})`; ctx.lineWidth = 3.0 * cam.zoom; ctx.stroke(); }
  else if (kind === 'target') {
    ctx.strokeStyle = `rgba(255, 96, 118, ${0.98 * pulse})`; ctx.lineWidth = 3.2 * cam.zoom; ctx.stroke();
    tracePolygon(ctx, isoDiamondPoints(pt.x, pt.y, tw * 0.72, th * 0.72));
    ctx.strokeStyle = 'rgba(255, 234, 162, 0.82)'; ctx.lineWidth = 1.5 * cam.zoom; ctx.stroke();
  } else { ctx.strokeStyle = 'rgba(255, 102, 118, 0.76)'; ctx.setLineDash([5 * cam.zoom, 4 * cam.zoom]); ctx.lineWidth = 2.2 * cam.zoom; ctx.stroke(); }
  ctx.restore();
}

function drawLeadedButtressPillar(ctx, cx, cy, zoom) {
  const s = zoom || 1, w = 16 * s, h = 45 * s, lead = VITRAIL_PALETTE.leadCameDark;
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(6, 8, 14, 0.58)'; ctx.beginPath(); ctx.ellipse(8 * s, 3 * s, 23 * s, 10.5 * s, 0.22, 0, Math.PI * 2); ctx.fill();

  tracePolygon(ctx, [{ x: -w, y: s }, { x: 0, y: 6.5 * s }, { x: 0, y: -h }, { x: -w, y: -h - 5.5 * s }]);
  ctx.fillStyle = makeLinGrad(ctx, -w, -h, 0, 7 * s, [[0, '#deb072'], [0.55, '#856036'], [1, '#362414']]);
  ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 2.2 * s; ctx.stroke();

  tracePolygon(ctx, [{ x: 0, y: 6.5 * s }, { x: w, y: s }, { x: w, y: -h - 5.5 * s }, { x: 0, y: -h }]);
  ctx.fillStyle = makeLinGrad(ctx, 0, -h, w, 5 * s, [[0, '#4f3820'], [1, '#18110c']]); ctx.fill(); ctx.stroke();

  ctx.beginPath(); ctx.moveTo(-w * 0.72, -6 * s); ctx.lineTo(-w * 0.72, -h * 0.64);
  ctx.quadraticCurveTo(-w * 0.36, -h * 0.86, -w * 0.20, -h * 0.56); ctx.lineTo(-w * 0.20, -2 * s); ctx.closePath();
  ctx.fillStyle = '#4cb89c'; ctx.fill(); ctx.lineWidth = 1.4 * s; ctx.stroke();

  tracePolygon(ctx, isoDiamondPoints(0, -h - 5.5 * s, w * 2.15, w * 1.14));
  ctx.fillStyle = '#e8c188'; ctx.fill(); ctx.lineWidth = 1.8 * s; ctx.stroke();
  traceScaledPoly(ctx, s, [0,-h/s*0.44, 5,-h/s*0.37, 4,-h/s*0.20, 0,-h/s*0.13, -4,-h/s*0.20, -5,-h/s*0.37]);
  ctx.fillStyle = '#ffdf88'; ctx.fill(); ctx.lineWidth = 1.2 * s; ctx.stroke();
  ctx.restore();
}

function drawCrystalRelaySpire(ctx, cx, cy, zoom, timeSec) {
  const s = zoom || 1, pulse = 0.82 + 0.18 * Math.sin(timeSec * 3.1 + cx * 0.02), lead = VITRAIL_PALETTE.leadCameDark;
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(6, 8, 14, 0.52)'; ctx.beginPath(); ctx.ellipse(5 * s, 3 * s, 17 * s, 8 * s, 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = makeRadGrad(ctx, 0, -26 * s, 3 * s, 0, -26 * s, 30 * s, [[0, `rgba(114, 232, 200, ${0.52 * pulse})`], [1, 'rgba(102, 199, 174, 0)']]);
  ctx.beginPath(); ctx.arc(0, -26 * s, 30 * s, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#d4a352'; ctx.lineWidth = 2.6 * s;
  ctx.beginPath(); ctx.moveTo(-10 * s, 3 * s); ctx.lineTo(0, -10 * s); ctx.lineTo(10 * s, 3 * s); ctx.moveTo(0, 6 * s); ctx.lineTo(0, -10 * s); ctx.stroke();
  traceScaledPoly(ctx, s, [0,-52, -10,-32, -6.5,-10, 0,-6]);
  ctx.fillStyle = makeLinGrad(ctx, -10 * s, -52 * s, 0, -6 * s, [[0, '#fff4cc'], [0.45, '#72e0c4'], [1, '#246b5c']]);
  ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 1.8 * s; ctx.stroke();
  traceScaledPoly(ctx, s, [0,-52, 10,-32, 6.5,-10, 0,-6]);
  ctx.fillStyle = makeLinGrad(ctx, 0, -52 * s, 10 * s, -6 * s, [[0, '#5cc2a8'], [1, '#133a32']]); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -49 * s); ctx.lineTo(0, -9 * s); ctx.strokeStyle = 'rgba(255, 252, 228, 0.90)'; ctx.lineWidth = 1.5 * s; ctx.stroke();
  ctx.restore();
}
