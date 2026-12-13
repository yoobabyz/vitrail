// Offscreen-cached atmospheric midnight bell-tower backdrop, vaulted stonework, light shafts, and dust motes.

let cachedBackdropCanvas = null;
let cachedBackdropKey = '';

function buildBackdropLayer(width, height, weatherId) {
  const key = `${width}x${height}:${weatherId || 'vesper'}`;
  if (cachedBackdropCanvas && cachedBackdropKey === key) return cachedBackdropCanvas;

  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  const rng = createSeededRng(4207);

  const baseGrad = ctx.createRadialGradient(width * 0.41, height * 0.52, 40, width * 0.45, height * 0.5, width * 0.78);
  if (weatherId === 'eclipse') { baseGrad.addColorStop(0, '#1e2036'); baseGrad.addColorStop(0.45, '#101321'); baseGrad.addColorStop(1, '#06070d'); }
  else if (weatherId === 'shatterstorm') { baseGrad.addColorStop(0, '#2a2234'); baseGrad.addColorStop(0.45, '#131524'); baseGrad.addColorStop(1, '#07080f'); }
  else { baseGrad.addColorStop(0, '#242b3f'); baseGrad.addColorStop(0.42, '#121725'); baseGrad.addColorStop(1, '#06080f'); }
  ctx.fillStyle = baseGrad; ctx.fillRect(0, 0, width, height);

  drawGothicArchColumn(ctx, 84, height * 0.52, 168, 590, 0.34);
  drawGothicArchColumn(ctx, width - 92, height * 0.52, 185, 590, 0.28);
  drawDistantRoseSilhouette(ctx, width * 0.41, height * 0.46, 375);

  ctx.save(); ctx.globalAlpha = 0.14; ctx.strokeStyle = '#6c7ca3'; ctx.lineWidth = 1.5;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(width * 0.42 + i * 70, height * 0.48); ctx.lineTo(width * 0.42 + i * 260, height); ctx.stroke();
  }
  ctx.restore();

  const underGlow = ctx.createRadialGradient(width * 0.39, height * 0.53, 30, width * 0.39, height * 0.53, 440);
  underGlow.addColorStop(0, 'rgba(247, 196, 95, 0.24)'); underGlow.addColorStop(0.38, 'rgba(196, 134, 52, 0.12)');
  underGlow.addColorStop(0.72, 'rgba(47, 114, 186, 0.06)'); underGlow.addColorStop(1, 'rgba(8, 10, 16, 0)');
  ctx.fillStyle = underGlow; ctx.fillRect(0, 0, width, height);

  ctx.save();
  for (let i = 0; i < 4; i++) {
    const sx = -80 + i * 240, beamW = 90 + i * 26;
    const bg = ctx.createLinearGradient(sx, 0, sx + 380, height * 0.9);
    bg.addColorStop(0, 'rgba(255, 224, 150, 0.075)'); bg.addColorStop(0.55, 'rgba(247, 196, 95, 0.025)'); bg.addColorStop(1, 'rgba(247, 196, 95, 0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + beamW, 0); ctx.lineTo(sx + beamW + 420, height); ctx.lineTo(sx + 340, height); ctx.closePath(); ctx.fill();
  }
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rng.next() > 0.5 ? 'rgba(255, 240, 200, 0.024)' : 'rgba(5, 7, 12, 0.06)';
    ctx.beginPath(); ctx.arc(rng.range(0, width), rng.range(0, height), rng.range(0.6, 2.2), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  const vig = ctx.createRadialGradient(width * 0.46, height * 0.5, width * 0.28, width * 0.5, height * 0.5, width * 0.72);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)'); vig.addColorStop(0.75, 'rgba(6, 8, 14, 0.34)'); vig.addColorStop(1, 'rgba(4, 5, 10, 0.72)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, width, height);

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

  const gg = ctx.createLinearGradient(cx, topY, cx, botY);
  gg.addColorStop(0, '#5a88c4'); gg.addColorStop(0.42, '#2d5385'); gg.addColorStop(0.78, '#7a5a32'); gg.addColorStop(1, '#121724');
  ctx.fillStyle = gg; ctx.fill();
  ctx.strokeStyle = '#090b12'; ctx.lineWidth = 3; ctx.stroke();

  ctx.beginPath(); ctx.moveTo(cx, topY + h * 0.03); ctx.lineTo(cx, botY);
  for (let y = topY + h * 0.25; y < botY; y += 54) { ctx.moveTo(cx - hw * 0.6, y); ctx.lineTo(cx + hw * 0.6, y); }
  ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#0c0f19'; ctx.fillRect(cx - hw, topY, hw * 0.36, h); ctx.fillRect(cx + hw * 0.64, topY, hw * 0.36, h);
  ctx.restore();
}

function drawDistantRoseSilhouette(ctx, cx, cy, radius) {
  ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha = 0.075; ctx.strokeStyle = '#d9b574'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * radius * 0.24, Math.sin(a) * radius * 0.24); ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius); ctx.stroke();
  }
  ctx.restore();
}

function renderAtmosphericMotes(ctx, width, height, timeSec) {
  const rng = createSeededRng(9103);
  ctx.save();
  for (let i = 0; i < 38; i++) {
    const bx = rng.range(40, width - 40), by = rng.range(70, height - 80), speed = rng.range(4, 14), phase = rng.range(0, Math.PI * 2);
    const px = bx + Math.sin(timeSec * 0.6 + phase) * 14;
    const py = ((by - timeSec * speed) % (height - 140) + (height - 140)) % (height - 140) + 70;
    const size = rng.range(1.1, 2.7), alpha = 0.18 + 0.25 * (0.5 + 0.5 * Math.sin(timeSec * 1.4 + phase));
    const grad = ctx.createRadialGradient(px, py, 0, px, py, size * 3);
    grad.addColorStop(0, `rgba(255, 232, 168, ${alpha})`); grad.addColorStop(1, 'rgba(247, 196, 95, 0)');
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(px, py, size * 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
