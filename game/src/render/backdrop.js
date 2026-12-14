// Offscreen-cached atmospheric midnight bell-tower backdrop, recessed gothic arches, warm cathedral shafts, and dust motes.

let cachedBackdropCanvas = null;
let cachedBackdropKey = '';

function buildBackdropLayer(width, height, weatherId) {
  const key = `${width}x${height}:${weatherId || 'vesper'}`;
  if (cachedBackdropCanvas && cachedBackdropKey === key) return cachedBackdropCanvas;

  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  const rng = createSeededRng(4207);

  const stops = weatherId === 'eclipse'
    ? [[0, '#1e2138'], [0.46, '#101322'], [1, '#05060c']]
    : weatherId === 'shatterstorm'
      ? [[0, '#2c2238'], [0.46, '#131526'], [1, '#06070e']]
      : weatherId === 'draft'
        ? [[0, '#222e42'], [0.46, '#101726'], [1, '#05070e']]
        : [[0, '#262f46'], [0.44, '#121827'], [1, '#05070e']];
  ctx.fillStyle = makeRadGrad(ctx, width * 0.41, height * 0.50, 40, width * 0.45, height * 0.50, width * 0.78, stops);
  ctx.fillRect(0, 0, width, height);

  // Subtle recessed architectural cathedral lancet windows (dark & quiet so the diorama owns the frame)
  drawGothicArchColumn(ctx, 84, height * 0.52, 168, 590, 0.28);
  drawGothicArchColumn(ctx, width - 92, height * 0.52, 184, 590, 0.24);
  drawDistantRoseSilhouette(ctx, width * 0.41, height * 0.46, 375);

  // Perspective cathedral floor stonework lines
  ctx.save();
  ctx.globalAlpha = 0.13; ctx.strokeStyle = '#6c7ca3'; ctx.lineWidth = 1.4;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(width * 0.42 + i * 70, height * 0.48); ctx.lineTo(width * 0.42 + i * 260, height); ctx.stroke();
  }
  ctx.restore();

  // Warm candlelit amber lightbox glow beneath the stained-glass diorama
  ctx.fillStyle = makeRadGrad(ctx, width * 0.39, height * 0.53, 28, width * 0.39, height * 0.53, 460, [
    [0, 'rgba(255, 206, 108, 0.30)'],
    [0.36, 'rgba(206, 142, 56, 0.14)'],
    [0.72, 'rgba(47, 114, 186, 0.07)'],
    [1, 'rgba(8, 10, 16, 0)'],
  ]);
  ctx.fillRect(0, 0, width, height);

  // Silky diagonal cathedral light shafts from upper-left (315 deg)
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const sx = -90 + i * 235, beamW = 86 + i * 28;
    const bg = makeLinGrad(ctx, sx, 0, sx + 400, height * 0.92, [
      [0, 'rgba(255, 228, 158, 0.095)'],
      [0.52, 'rgba(247, 196, 95, 0.032)'],
      [1, 'rgba(247, 196, 95, 0)'],
    ]);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(sx, 0); ctx.lineTo(sx + beamW, 0); ctx.lineTo(sx + beamW + 430, height); ctx.lineTo(sx + 345, height);
    ctx.closePath(); ctx.fill();
  }

  // Subtle mineral stone-grain texture
  for (let i = 0; i < 820; i++) {
    ctx.fillStyle = rng.next() > 0.5 ? 'rgba(255, 240, 200, 0.025)' : 'rgba(5, 7, 12, 0.06)';
    ctx.beginPath(); ctx.arc(rng.range(0, width), rng.range(0, height), rng.range(0.6, 2.1), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // Atmospheric edge vignette framing the glowing stage
  ctx.fillStyle = makeRadGrad(ctx, width * 0.45, height * 0.5, width * 0.28, width * 0.5, height * 0.5, width * 0.72, [
    [0, 'rgba(0, 0, 0, 0)'], [0.74, 'rgba(6, 8, 14, 0.34)'], [1, 'rgba(4, 5, 10, 0.74)'],
  ]);
  ctx.fillRect(0, 0, width, height);

  cachedBackdropCanvas = canvas; cachedBackdropKey = key;
  return canvas;
}

function drawGothicArchColumn(ctx, cx, cy, w, h, alpha) {
  ctx.save(); ctx.globalAlpha = alpha;
  const topY = cy - h * 0.5, botY = cy + h * 0.5, hw = w * 0.5;
  ctx.beginPath();
  ctx.moveTo(cx - hw * 0.62, botY); ctx.lineTo(cx - hw * 0.62, topY + h * 0.32);
  ctx.quadraticCurveTo(cx - hw * 0.55, topY + h * 0.08, cx, topY + h * 0.02);
  ctx.quadraticCurveTo(cx + hw * 0.55, topY + h * 0.08, cx + hw * 0.62, topY + h * 0.32);
  ctx.lineTo(cx + hw * 0.62, botY); ctx.closePath();

  ctx.fillStyle = makeLinGrad(ctx, cx, topY, cx, botY, [
    [0, '#4f7cb8'], [0.40, '#274878'], [0.76, '#664c2b'], [1, '#101421'],
  ]);
  ctx.fill();
  ctx.strokeStyle = '#090b12'; ctx.lineWidth = 3; ctx.stroke();

  // Gothic double-lancet stone mullions & recessed pointed sub-arches
  ctx.beginPath();
  ctx.moveTo(cx, topY + h * 0.03); ctx.lineTo(cx, botY);
  ctx.moveTo(cx - hw * 0.60, topY + h * 0.36); ctx.quadraticCurveTo(cx - hw * 0.30, topY + h * 0.20, cx, topY + h * 0.36);
  ctx.moveTo(cx, topY + h * 0.36); ctx.quadraticCurveTo(cx + hw * 0.30, topY + h * 0.20, cx + hw * 0.60, topY + h * 0.36);
  for (let y = topY + h * 0.36; y < botY; y += 54) {
    ctx.moveTo(cx - hw * 0.6, y); ctx.lineTo(cx + hw * 0.6, y);
  }
  ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#0b0e17';
  ctx.fillRect(cx - hw, topY, hw * 0.36, h);
  ctx.fillRect(cx + hw * 0.64, topY, hw * 0.36, h);
  ctx.restore();
}

function drawDistantRoseSilhouette(ctx, cx, cy, radius) {
  ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha = 0.095;
  ctx.strokeStyle = '#e0bc78'; ctx.lineWidth = 2;
  for (const frac of [1.0, 0.74, 0.46]) {
    ctx.beginPath(); ctx.arc(0, 0, radius * frac, 0, Math.PI * 2); ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * radius * 0.22, Math.sin(a) * radius * 0.22);
    ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.stroke();
  }
  ctx.restore();
}

function renderAtmosphericMotes(ctx, width, height, timeSec) {
  const rng = createSeededRng(9103);
  ctx.save();
  for (let i = 0; i < 42; i++) {
    const bx = rng.range(40, width - 40), by = rng.range(70, height - 80), speed = rng.range(4, 14), phase = rng.range(0, Math.PI * 2);
    const px = bx + Math.sin(timeSec * 0.6 + phase) * 14;
    const py = ((by - timeSec * speed) % (height - 140) + (height - 140)) % (height - 140) + 70;
    const size = rng.range(1.1, 2.8), alpha = 0.20 + 0.28 * (0.5 + 0.5 * Math.sin(timeSec * 1.4 + phase));
    ctx.fillStyle = makeRadGrad(ctx, px, py, 0, px, py, size * 3, [
      [0, `rgba(255, 236, 174, ${alpha})`], [1, 'rgba(247, 196, 95, 0)'],
    ]);
    ctx.beginPath(); ctx.arc(px, py, size * 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
