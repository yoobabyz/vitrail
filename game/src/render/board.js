// 2.5D stained-glass diorama board: irregular leaded glass shards, thick dark lead cames, obsidian plinth sides, and flat tile-plane fractures.

let cachedGlassGrain = null;

function getGlassGrainPattern(ctx) {
  if (cachedGlassGrain) return cachedGlassGrain;
  const off = document.createElement('canvas');
  off.width = 128; off.height = 128;
  const g = off.getContext('2d');
  const rng = createSeededRng(8841);

  g.strokeStyle = 'rgba(255, 248, 224, 0.08)';
  g.lineWidth = 1.4;
  for (let y = 4; y < 128; y += 11) {
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= 128; x += 16) g.lineTo(x, y + Math.sin(x * 0.08 + y * 0.2) * 2.4);
    g.stroke();
  }
  for (let i = 0; i < 42; i++) {
    g.fillStyle = 'rgba(255, 250, 232, 0.14)';
    g.beginPath();
    g.arc(rng.range(4, 124), rng.range(4, 124), rng.range(0.7, 2.2), 0, Math.PI * 2);
    g.fill();
  }
  cachedGlassGrain = ctx.createPattern(off, 'repeat');
  return cachedGlassGrain;
}

function lerpPt(a, b, t) {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function buildIrregularGlassShards(pts, seed) {
  const rng = createSeededRng(seed);
  const cx = (pts[0].x + pts[2].x) * 0.5;
  const cy = (pts[0].y + pts[2].y) * 0.5;
  const hub = {
    x: cx + rng.range(-0.14, 0.14) * (pts[1].x - pts[3].x),
    y: cy + rng.range(-0.14, 0.14) * (pts[2].y - pts[0].y),
  };
  const e01 = lerpPt(pts[0], pts[1], rng.range(0.32, 0.68));
  const e12 = lerpPt(pts[1], pts[2], rng.range(0.32, 0.68));
  const e23 = lerpPt(pts[2], pts[3], rng.range(0.32, 0.68));
  const e30 = lerpPt(pts[3], pts[0], rng.range(0.32, 0.68));

  if (rng.next() > 0.35) {
    return {
      hub,
      cuts: [e01, e12, e23, e30],
      shards: [
        [pts[0], e01, hub, e30],
        [e01, pts[1], e12, hub],
        [hub, e12, pts[2], e23],
        [e30, hub, e23, pts[3]],
      ],
    };
  }
  return {
    hub,
    cuts: [e01, e23, e30],
    shards: [
      [pts[0], e01, hub, e30],
      [e01, pts[1], pts[2], e23, hub],
      [e30, hub, e23, pts[3]],
    ],
  };
}

function renderBoardAndEntities(ctx, scene, cam, timeSec, entityCallbacks) {
  const c = cam || DEFAULT_CAMERA;
  const tw = c.tileW * c.zoom, th = c.tileH * c.zoom, eh = c.elevH * c.zoom, sh = c.slabH * c.zoom;
  const moveSet = new Set((scene.moveTiles || []).map((t) => `${t.col},${t.row}`));
  const attackMap = new Map((scene.attackTiles || []).map((t) => [`${t.col},${t.row}`, t.kind]));
  const unitMap = new Map((scene.units || []).filter((u) => u.hp > 0).map((u) => [`${u.col},${u.row}`, u]));

  const focalSet = new Set(moveSet);
  for (const k of attackMap.keys()) focalSet.add(k);
  for (const u of scene.units || []) if (u.hp > 0) focalSet.add(`${u.col},${u.row}`);
  if (scene.refractionBeam) {
    focalSet.add(`${scene.refractionBeam.from.col},${scene.refractionBeam.from.row}`);
    focalSet.add(`${scene.refractionBeam.relay.col},${scene.refractionBeam.relay.row}`);
    focalSet.add(`${scene.refractionBeam.to.col},${scene.refractionBeam.to.row}`);
  }

  drawDioramaFloatingShadow(ctx, scene.cols, scene.rows, c);

  // Pass 1: Tiles strictly back-to-front
  for (let sum = 0; sum <= scene.cols + scene.rows - 2; sum++) {
    for (let col = 0; col < scene.cols; col++) {
      const row = sum - col;
      if (row < 0 || row >= scene.rows) continue;
      const tile = scene.tiles[row][col];
      const key = `${col},${row}`;
      const isLit = focalSet.has(key) || tile.state === 'cracked' || tile.mat === 'sanctum';
      drawStainedGlassTile(ctx, tile, c, tw, th, eh, sh, timeSec, isLit);
      if (moveSet.has(key)) drawMoveRangeOverlay(ctx, tile, c, tw, th, timeSec);
      if (attackMap.has(key)) drawAttackRangeOverlay(ctx, tile, c, tw, th, attackMap.get(key), timeSec);
    }
  }

  if (entityCallbacks && entityCallbacks.onAfterTiles) entityCallbacks.onAfterTiles(ctx, scene, c, timeSec);

  // Pass 2: 2.5D props & Units sorted back-to-front
  for (let sum = 0; sum <= scene.cols + scene.rows - 2; sum++) {
    for (let col = 0; col < scene.cols; col++) {
      const row = sum - col;
      if (row < 0 || row >= scene.rows) continue;
      const tile = scene.tiles[row][col];
      const pt = isoProject(col, row, tile.elev, c);
      if (tile.prop === 'pillar') drawLeadedButtressPillar(ctx, pt.x, pt.y, c.zoom);
      else if (tile.prop === 'spire') drawCrystalRelaySpire(ctx, pt.x, pt.y, c.zoom, timeSec);
      const unit = unitMap.get(`${col},${row}`);
      if (unit && entityCallbacks && entityCallbacks.onDrawUnit) entityCallbacks.onDrawUnit(ctx, unit, pt.x, pt.y, tile, c, timeSec);
    }
  }
}

function drawDioramaFloatingShadow(ctx, cols, rows, cam) {
  const top = isoProject(0, 0, 0, cam), right = isoProject(cols - 1, 0, 0, cam);
  const bot = isoProject(cols - 1, rows - 1, 0, cam), left = isoProject(0, rows - 1, 0, cam);
  const cx = (top.x + bot.x) * 0.5, cy = (top.y + bot.y) * 0.5 + 36 * cam.zoom;
  const rx = Math.abs(right.x - left.x) * 0.56, ry = Math.abs(bot.y - top.y) * 0.56;
  ctx.save();
  const grad = ctx.createRadialGradient(cx, cy, rx * 0.14, cx, cy, rx);
  grad.addColorStop(0, 'rgba(255, 198, 96, 0.28)');
  grad.addColorStop(0.52, 'rgba(8, 10, 18, 0.72)');
  grad.addColorStop(1, 'rgba(6, 8, 16, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawStainedGlassTile(ctx, tile, cam, tw, th, eh, sh, timeSec, isLit) {
  if (tile.mat === 'chasm' || tile.state === 'shattered') {
    const pt = isoProject(tile.col, tile.row, 0, cam);
    ctx.save(); tracePolygon(ctx, isoDiamondPoints(pt.x, pt.y, tw * 0.86, th * 0.86));
    ctx.strokeStyle = 'rgba(110, 126, 165, 0.2)'; ctx.setLineDash([5, 5]); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    return;
  }

  const mat = TILE_MATERIALS[tile.mat] || TILE_MATERIALS.cobalt;
  const pt = isoProject(tile.col, tile.row, tile.elev, cam);
  const pts = isoDiamondPoints(pt.x, pt.y, tw, th);
  const depth = sh + tile.elev * eh;
  const tileSeed = (tile.col + 1) * 733 + (tile.row + 1) * 197 + tile.elev * 41;

  ctx.save();
  // Obsidian & hammered lead plinth skirts
  const leftFace = [pts[3], pts[2], { x: pts[2].x, y: pts[2].y + depth }, { x: pts[3].x, y: pts[3].y + depth }];
  tracePolygon(ctx, leftFace);
  const leftGrad = ctx.createLinearGradient(pts[3].x, pts[3].y, pts[2].x, pts[2].y + depth);
  leftGrad.addColorStop(0, '#2a3040'); leftGrad.addColorStop(0.22, '#1a1f2b'); leftGrad.addColorStop(1, '#090b12');
  ctx.fillStyle = leftGrad; ctx.fill();
  if (tile.elev >= 2) {
    ctx.beginPath(); ctx.moveTo(pts[3].x, pts[3].y + eh); ctx.lineTo(pts[2].x, pts[2].y + eh);
    ctx.strokeStyle = 'rgba(182, 198, 230, 0.24)'; ctx.lineWidth = 1.2 * cam.zoom; ctx.stroke();
  }
  if (isLit) {
    ctx.beginPath(); ctx.moveTo(pts[3].x + 4, pts[3].y + 4); ctx.lineTo(pts[2].x - 4, pts[2].y + 4);
    ctx.strokeStyle = 'rgba(255, 208, 120, 0.22)'; ctx.lineWidth = 1.5 * cam.zoom; ctx.stroke();
  }
  ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.lineWidth = 2.2 * cam.zoom; tracePolygon(ctx, leftFace); ctx.stroke();

  const rightFace = [pts[2], pts[1], { x: pts[1].x, y: pts[1].y + depth }, { x: pts[2].x, y: pts[2].y + depth }];
  tracePolygon(ctx, rightFace);
  const rightGrad = ctx.createLinearGradient(pts[2].x, pts[2].y, pts[1].x, pts[1].y + depth);
  rightGrad.addColorStop(0, '#161b26'); rightGrad.addColorStop(0.35, '#0e111a'); rightGrad.addColorStop(1, '#05060b');
  ctx.fillStyle = rightGrad; ctx.fill(); ctx.stroke();

  // Top stained-glass mosaic: 3–4 irregular leaded shards
  const shardColors = isLit ? mat.litShards : mat.dimShards;
  const mosaic = buildIrregularGlassShards(pts, tileSeed);
  tracePolygon(ctx, pts);
  ctx.save(); ctx.clip();

  mosaic.shards.forEach((poly, idx) => {
    let sx = 0, sy = 0;
    for (const p of poly) { sx += p.x; sy += p.y; }
    sx /= poly.length; sy /= poly.length;
    tracePolygon(ctx, poly);
    const sGrad = ctx.createRadialGradient(sx - tw * 0.04, sy - th * 0.04, 2, sx, sy, tw * 0.34);
    sGrad.addColorStop(0, shardColors[idx % shardColors.length]); sGrad.addColorStop(1, '#0d111c');
    ctx.fillStyle = sGrad; ctx.fill();
    ctx.strokeStyle = isLit ? 'rgba(255, 244, 212, 0.24)' : 'rgba(170, 195, 232, 0.09)';
    ctx.lineWidth = 1.0 * cam.zoom; ctx.stroke();
  });

  // Warm candle underside glow through glass center
  const warmGlow = ctx.createRadialGradient(pt.x, pt.y, tw * 0.04, pt.x, pt.y, tw * 0.54);
  if (isLit) {
    warmGlow.addColorStop(0, 'rgba(255, 228, 152, 0.44)'); warmGlow.addColorStop(0.55, mat.underGlow); warmGlow.addColorStop(1, 'rgba(10, 12, 20, 0.32)');
  } else {
    warmGlow.addColorStop(0, 'rgba(255, 212, 134, 0.24)'); warmGlow.addColorStop(0.48, 'rgba(130, 170, 220, 0.08)'); warmGlow.addColorStop(1, 'rgba(6, 8, 14, 0.42)');
  }
  ctx.fillStyle = warmGlow;
  ctx.fillRect(pt.x - tw * 0.52, pt.y - th * 0.52, tw * 1.04, th * 1.04);

  const grain = getGlassGrainPattern(ctx);
  if (grain) {
    ctx.globalAlpha = isLit ? 0.65 : 0.42; ctx.fillStyle = grain;
    ctx.fillRect(pt.x - tw * 0.55, pt.y - th * 0.55, tw * 1.1, th * 1.1); ctx.globalAlpha = 1;
  }

  if (tile.mat === 'canal') {
    const shift = Math.sin(timeSec * 1.6 + (tile.col + tile.row) * 0.9) * 5;
    ctx.strokeStyle = 'rgba(130, 208, 255, 0.28)'; ctx.lineWidth = 1.4;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(pt.x - tw * 0.34, pt.y + i * 7 + shift * 0.25);
      ctx.quadraticCurveTo(pt.x, pt.y + i * 7 - 4 + shift * 0.4, pt.x + tw * 0.34, pt.y + i * 7 + 1); ctx.stroke();
    }
  } else if (tile.mat === 'sanctum') {
    ctx.beginPath(); ctx.ellipse(pt.x, pt.y, tw * 0.22, th * 0.22, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 236, 174, 0.48)'; ctx.fill(); ctx.strokeStyle = '#1b1f2b'; ctx.lineWidth = 2; ctx.stroke();
  }

  // Internal thick lead cames binding shards
  for (const cutPt of mosaic.cuts) {
    ctx.beginPath(); ctx.moveTo(mosaic.hub.x, mosaic.hub.y); ctx.lineTo(cutPt.x, cutPt.y);
    ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.lineWidth = 3.2 * cam.zoom; ctx.stroke();
    ctx.strokeStyle = '#31384a'; ctx.lineWidth = 1.6 * cam.zoom; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mosaic.hub.x - 0.6, mosaic.hub.y - 0.8); ctx.lineTo(cutPt.x - 0.6, cutPt.y - 0.8);
    ctx.strokeStyle = isLit ? 'rgba(255, 240, 206, 0.34)' : 'rgba(180, 198, 228, 0.18)'; ctx.lineWidth = 0.8 * cam.zoom; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(mosaic.hub.x, mosaic.hub.y, 2.2 * cam.zoom, 0, Math.PI * 2);
  ctx.fillStyle = '#2d3446'; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.lineWidth = 1; ctx.stroke();

  if (tile.state === 'cracked') drawFractureSpiderweb(ctx, pt.x, pt.y, tw, th, pts, tile.col * 31 + tile.row * 17, timeSec);
  ctx.restore();

  // Outer thick hammered dark-gray lead came (4.8px) + specular highlight
  tracePolygon(ctx, pts); ctx.lineJoin = 'round';
  ctx.lineWidth = 4.8 * cam.zoom; ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.stroke();
  ctx.lineWidth = 2.8 * cam.zoom; ctx.strokeStyle = '#2b3142'; ctx.stroke();

  ctx.beginPath(); ctx.moveTo(pts[3].x + 2, pts[3].y); ctx.lineTo(pts[0].x, pts[0].y + 1.2); ctx.lineTo(pts[1].x - 2, pts[1].y);
  ctx.strokeStyle = isLit ? 'rgba(255, 242, 208, 0.56)' : 'rgba(182, 198, 226, 0.28)'; ctx.lineWidth = 1.15 * cam.zoom; ctx.stroke();
  ctx.restore();
}

function drawFractureSpiderweb(ctx, cx, cy, tw, th, pts, seed, timeSec) {
  const pulse = 0.88 + 0.12 * Math.sin(timeSec * 4.0 + seed);
  const ip = (u, v) => ({ x: cx + (u - v) * tw * 0.5, y: cy + (u + v) * th * 0.5 });

  ctx.save();
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.5);
  const glow = ctx.createRadialGradient(0, 0, tw * 0.06, 0, 0, tw * 0.56);
  glow.addColorStop(0, `rgba(255, 244, 190, ${0.92 * pulse})`);
  glow.addColorStop(0.45, `rgba(255, 146, 54, ${0.78 * pulse})`);
  glow.addColorStop(0.82, `rgba(223, 63, 80, ${0.46 * pulse})`);
  glow.addColorStop(1, 'rgba(223, 63, 80, 0.12)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, tw * 0.56, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  const fissures = [
    [ip(0,0), ip(-0.22,-0.34), ip(-0.46,-0.44)], [ip(0,0), ip(0.28,-0.22), ip(0.48,-0.38)],
    [ip(0,0), ip(0.32,0.24), ip(0.46,0.44)], [ip(0,0), ip(-0.18,0.34), ip(-0.42,0.46)],
    [ip(0,0), ip(-0.34,0.08), ip(-0.49,0.02)], [ip(0,0), ip(0.12,-0.36), ip(0.06,-0.49)],
    [ip(-0.22,-0.34), ip(0.12,-0.36), ip(0.28,-0.22)], [ip(0.32,0.24), ip(-0.18,0.34), ip(-0.34,0.08)],
  ];
  ctx.lineCap = 'round'; ctx.lineJoin = 'miter';
  const strokeAll = (style, width, oy) => {
    ctx.strokeStyle = style; ctx.lineWidth = width;
    for (const ch of fissures) {
      ctx.beginPath(); ctx.moveTo(ch[0].x, ch[0].y + oy);
      for (let i = 1; i < ch.length; i++) ctx.lineTo(ch[i].x, ch[i].y + oy);
      ctx.stroke();
    }
  };
  strokeAll(`rgba(255, 118, 48, ${0.95 * pulse})`, 4.6, 0);
  strokeAll('#fff6cc', 2.0, 0);
  strokeAll('rgba(18, 6, 10, 0.72)', 0.9, 1.2);
  ctx.restore();
}

function drawMoveRangeOverlay(ctx, tile, cam, tw, th, timeSec) {
  const pt = isoProject(tile.col, tile.row, tile.elev, cam);
  const outer = isoDiamondPoints(pt.x, pt.y, tw * 0.86, th * 0.86);
  const pulse = 0.84 + 0.16 * Math.sin(timeSec * 2.4 + tile.col * 0.4);
  ctx.save();
  tracePolygon(ctx, outer);
  ctx.strokeStyle = `rgba(255, 224, 134, ${0.88 * pulse})`; ctx.lineWidth = 2.2 * cam.zoom; ctx.stroke();
  ctx.fillStyle = `rgba(255, 246, 206, ${0.95 * pulse})`;
  for (const c of outer) {
    tracePolygon(ctx, [{ x: c.x, y: c.y - 2.8 * cam.zoom }, { x: c.x + 2.8 * cam.zoom, y: c.y }, { x: c.x, y: c.y + 2.8 * cam.zoom }, { x: c.x - 2.8 * cam.zoom, y: c.y }]);
    ctx.fill();
  }
  ctx.restore();
}

function drawAttackRangeOverlay(ctx, tile, cam, tw, th, kind, timeSec) {
  const pt = isoProject(tile.col, tile.row, tile.elev, cam);
  const outer = isoDiamondPoints(pt.x, pt.y, tw * 0.88, th * 0.88);
  const pulse = 0.82 + 0.18 * Math.sin(timeSec * 4.2);
  ctx.save(); tracePolygon(ctx, outer);
  if (kind === 'relay') {
    ctx.strokeStyle = `rgba(112, 224, 194, ${0.96 * pulse})`; ctx.lineWidth = 2.8 * cam.zoom; ctx.stroke();
  } else if (kind === 'target') {
    ctx.strokeStyle = `rgba(255, 96, 114, ${0.98 * pulse})`; ctx.lineWidth = 3.0 * cam.zoom; ctx.stroke();
    tracePolygon(ctx, isoDiamondPoints(pt.x, pt.y, tw * 0.72, th * 0.72));
    ctx.strokeStyle = 'rgba(255, 232, 158, 0.72)'; ctx.lineWidth = 1.4 * cam.zoom; ctx.stroke();
  } else {
    ctx.strokeStyle = 'rgba(223, 63, 80, 0.62)'; ctx.setLineDash([5 * cam.zoom, 4 * cam.zoom]); ctx.lineWidth = 2.0 * cam.zoom; ctx.stroke();
  }
  ctx.restore();
}

function drawLeadedButtressPillar(ctx, cx, cy, zoom) {
  const s = zoom || 1, w = 15.5 * s, h = 44 * s;
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(6, 8, 14, 0.56)';
  ctx.beginPath(); ctx.ellipse(8 * s, 3 * s, 22 * s, 10 * s, 0.22, 0, Math.PI * 2); ctx.fill();

  tracePolygon(ctx, [{ x: -w, y: 1 * s }, { x: 0, y: 6.5 * s }, { x: 0, y: -h }, { x: -w, y: -h - 5.5 * s }]);
  const lGrad = ctx.createLinearGradient(-w, -h, 0, 7 * s);
  lGrad.addColorStop(0, '#c99b60'); lGrad.addColorStop(0.55, '#7a5832'); lGrad.addColorStop(1, '#362414');
  ctx.fillStyle = lGrad; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.lineWidth = 2.2 * s; ctx.stroke();

  tracePolygon(ctx, [{ x: 0, y: 6.5 * s }, { x: w, y: 1 * s }, { x: w, y: -h - 5.5 * s }, { x: 0, y: -h }]);
  const rGrad = ctx.createLinearGradient(0, -h, w, 5 * s);
  rGrad.addColorStop(0, '#45311c'); rGrad.addColorStop(1, '#18110c');
  ctx.fillStyle = rGrad; ctx.fill(); ctx.stroke();

  ctx.beginPath(); ctx.moveTo(-w * 0.7, -6 * s); ctx.lineTo(-w * 0.7, -h * 0.62);
  ctx.quadraticCurveTo(-w * 0.36, -h * 0.84, -w * 0.22, -h * 0.55); ctx.lineTo(-w * 0.22, -2 * s); ctx.closePath();
  ctx.fillStyle = '#3b947e'; ctx.fill(); ctx.lineWidth = 1.4 * s; ctx.stroke();

  tracePolygon(ctx, isoDiamondPoints(0, -h - 5.5 * s, w * 2.1, w * 1.12));
  ctx.fillStyle = '#d9b078'; ctx.fill(); ctx.lineWidth = 1.8 * s; ctx.stroke();

  traceScaledPoly(ctx, s, [0,-h/s*0.42, 4.5,-h/s*0.36, 3.8,-h/s*0.2, 0,-h/s*0.14, -3.8,-h/s*0.2, -4.5,-h/s*0.36]);
  ctx.fillStyle = '#f7c45f'; ctx.fill(); ctx.lineWidth = 1.2 * s; ctx.stroke();
  ctx.restore();
}

function drawCrystalRelaySpire(ctx, cx, cy, zoom, timeSec) {
  const s = zoom || 1, pulse = 0.82 + 0.18 * Math.sin(timeSec * 3.1 + cx * 0.02);
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(6, 8, 14, 0.52)';
  ctx.beginPath(); ctx.ellipse(5 * s, 3 * s, 17 * s, 8 * s, 0.15, 0, Math.PI * 2); ctx.fill();

  const aura = ctx.createRadialGradient(0, -24 * s, 3 * s, 0, -24 * s, 28 * s);
  aura.addColorStop(0, `rgba(102, 199, 174, ${0.42 * pulse})`); aura.addColorStop(1, 'rgba(102, 199, 174, 0)');
  ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(0, -24 * s, 28 * s, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = '#c4964c'; ctx.lineWidth = 2.6 * s;
  ctx.beginPath(); ctx.moveTo(-10 * s, 3 * s); ctx.lineTo(0, -10 * s); ctx.lineTo(10 * s, 3 * s); ctx.moveTo(0, 6 * s); ctx.lineTo(0, -10 * s); ctx.stroke();

  traceScaledPoly(ctx, s, [0,-50, -9.5,-31, -6.5,-10, 0,-6]);
  const cLeft = ctx.createLinearGradient(-9.5 * s, -50 * s, 0, -6 * s);
  cLeft.addColorStop(0, '#ffebb3'); cLeft.addColorStop(0.45, '#66c7ae'); cLeft.addColorStop(1, '#266858');
  ctx.fillStyle = cLeft; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.lineWidth = 1.8 * s; ctx.stroke();

  traceScaledPoly(ctx, s, [0,-50, 9.5,-31, 6.5,-10, 0,-6]);
  const cRight = ctx.createLinearGradient(0, -50 * s, 9.5 * s, -6 * s);
  cRight.addColorStop(0, '#59b59d'); cRight.addColorStop(1, '#143830');
  ctx.fillStyle = cRight; ctx.fill(); ctx.stroke();

  ctx.beginPath(); ctx.moveTo(0, -47 * s); ctx.lineTo(0, -9 * s);
  ctx.strokeStyle = 'rgba(255, 250, 224, 0.85)'; ctx.lineWidth = 1.4 * s; ctx.stroke();
  ctx.restore();
}
