// Offscreen-cached luminous gothic bell-tower backdrop: backlit stained-glass lancets, rose apse, light shafts, and dust motes.

let cachedBackdropCanvas = null;
let cachedBackdropKey = '';

const BACKDROP_THEMES = {
  vesper: { c0: '#273452', c1: '#13192b', c2: '#070911', lancet: ['#5da4f0','#2b66ad','#d99a45','#439c88'], glow: 'rgba(255, 208, 108, 0.30)', shaft: 'rgba(255, 224, 146, 0.11)', roseTint: 'rgba(247, 196, 95, 0.17)' },
  draft: { c0: '#1f3b46', c1: '#10202b', c2: '#060c12', lancet: ['#6de0c6','#2c7f7c','#e8a94c','#3679b8'], glow: 'rgba(116, 228, 198, 0.28)', shaft: 'rgba(136, 236, 210, 0.10)', roseTint: 'rgba(102, 212, 184, 0.18)' },
  shatterstorm: { c0: '#3b2434', c1: '#1a1220', c2: '#08060d', lancet: ['#ff8864','#b8364e','#f7c45f','#6c3a7a'], glow: 'rgba(255, 148, 86, 0.30)', shaft: 'rgba(255, 184, 114, 0.11)', roseTint: 'rgba(255, 128, 104, 0.18)' },
  eclipse: { c0: '#261e3d', c1: '#110f22', c2: '#06060d', lancet: ['#8c6cd6','#432b7a','#e6a84c','#2d5796'], glow: 'rgba(186, 142, 255, 0.24)', shaft: 'rgba(247, 196, 95, 0.085)', roseTint: 'rgba(176, 134, 245, 0.16)' },
  dawn: { c0: '#4a3a28', c1: '#211c29', c2: '#0b0c15', lancet: ['#ffebb3','#f0ad44','#68b8ff','#5ccca8'], glow: 'rgba(255, 224, 132, 0.44)', shaft: 'rgba(255, 236, 168, 0.17)', roseTint: 'rgba(255, 224, 138, 0.30)' },
};

function buildBackdropLayer(width, height, weatherId) {
  const key = `${width}x${height}:${weatherId || 'vesper'}`;
  if (cachedBackdropCanvas && cachedBackdropKey === key) return cachedBackdropCanvas;
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d'), rng = createSeededRng(4207), th = BACKDROP_THEMES[weatherId] || BACKDROP_THEMES.vesper;

  ctx.fillStyle = makeRadGrad(ctx, width * 0.40, height * 0.46, 36, width * 0.46, height * 0.50, width * 0.80, [[0, th.c0], [0.46, th.c1], [1, th.c2]]);
  ctx.fillRect(0, 0, width, height);

  drawDistantRoseApse(ctx, width * 0.41, height * 0.44, 340, th);
  drawGothicLancetWindow(ctx, 88, height * 0.50, 152, 570, th, 0.56);
  drawGothicLancetWindow(ctx, width - 92, height * 0.50, 158, 570, th, 0.48);

  ctx.save(); ctx.globalAlpha = 0.17; ctx.strokeStyle = '#92a8d4'; ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(width * 0.42 + i * 95, 0); ctx.quadraticCurveTo(width * 0.42 + i * 150, height * 0.42, width * 0.42 + i * 270, height); ctx.stroke(); }
  ctx.restore();

  ctx.fillStyle = makeRadGrad(ctx, width * 0.39, height * 0.52, 24, width * 0.39, height * 0.52, 460, [[0, th.glow], [0.45, 'rgba(196, 136, 54, 0.14)'], [0.75, 'rgba(47, 114, 186, 0.08)'], [1, 'rgba(8, 10, 16, 0)']]);
  ctx.fillRect(0, 0, width, height);
  drawCathedralLightShafts(ctx, width, height, th);

  for (let i = 0; i < 650; i++) {
    ctx.fillStyle = rng.next() > 0.48 ? 'rgba(255, 242, 204, 0.028)' : 'rgba(5, 7, 12, 0.055)';
    ctx.beginPath(); ctx.arc(rng.range(0, width), rng.range(0, height), rng.range(0.6, 2.1), 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = makeRadGrad(ctx, width * 0.46, height * 0.5, width * 0.30, width * 0.5, height * 0.5, width * 0.74, [[0, 'rgba(0,0,0,0)'], [0.76, 'rgba(6,8,14,0.28)'], [1, 'rgba(4,5,10,0.68)']]);
  ctx.fillRect(0, 0, width, height);

  cachedBackdropCanvas = canvas; cachedBackdropKey = key;
  return canvas;
}

function drawCathedralLightShafts(ctx, width, height, th) {
  ctx.save();
  for (let i = 0; i < 5; i++) {
    const sx = -110 + i * 215, bw = 86 + (i % 3) * 34;
    ctx.fillStyle = makeLinGrad(ctx, sx, 0, sx + 420, height * 0.92, [[0, th.shaft], [0.52, 'rgba(247, 196, 95, 0.032)'], [1, 'rgba(247, 196, 95, 0)']]);
    ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + bw, 0); ctx.lineTo(sx + bw + 430, height); ctx.lineTo(sx + 330, height); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawGothicLancetWindow(ctx, cx, cy, w, h, th, alpha) {
  ctx.save(); ctx.globalAlpha = alpha;
  const topY = cy - h * 0.5, botY = cy + h * 0.5, hw = w * 0.5;
  ctx.beginPath(); ctx.moveTo(cx - hw * 0.64, botY); ctx.lineTo(cx - hw * 0.64, topY + h * 0.30);
  ctx.quadraticCurveTo(cx - hw * 0.54, topY + h * 0.08, cx, topY + h * 0.02);
  ctx.quadraticCurveTo(cx + hw * 0.54, topY + h * 0.08, cx + hw * 0.64, topY + h * 0.30); ctx.lineTo(cx + hw * 0.64, botY); ctx.closePath();

  ctx.save(); ctx.clip();
  const paneH = 44;
  for (let row = 0; row < Math.ceil(h / paneH); row++) {
    const py = topY + row * paneH;
    for (let col = 0; col < 2; col++) {
      const px = cx - hw * 0.64 + col * hw * 0.64;
      ctx.fillStyle = makeLinGrad(ctx, px, py, px + hw * 0.64, py + paneH, [[0, th.lancet[(row + col) % th.lancet.length]], [1, '#101829']]);
      ctx.fillRect(px, py, hw * 0.64, paneH);
    }
    const dcy = py + paneH * 0.5;
    tracePolygon(ctx, [{ x: cx, y: dcy - 11 }, { x: cx + 10, y: dcy }, { x: cx, y: dcy + 11 }, { x: cx - 10, y: dcy }]);
    ctx.fillStyle = row % 2 === 0 ? '#f7c45f' : th.lancet[0]; ctx.fill(); ctx.strokeStyle = '#090c14'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.fillStyle = makeLinGrad(ctx, cx, topY, cx, botY, [[0, 'rgba(255, 240, 198, 0.24)'], [0.55, 'rgba(20, 28, 48, 0.14)'], [1, 'rgba(6, 8, 14, 0.85)']]);
  ctx.fillRect(cx - hw, topY, w, h); ctx.restore();

  ctx.strokeStyle = '#090c14'; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, topY + h * 0.03); ctx.lineTo(cx, botY);
  for (let y = topY + h * 0.22; y < botY; y += 44) { ctx.moveTo(cx - hw * 0.62, y); ctx.lineTo(cx + hw * 0.62, y); }
  ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = '#0b0e18'; ctx.fillRect(cx - hw, topY, hw * 0.34, h); ctx.fillRect(cx + hw * 0.66, topY, hw * 0.34, h);
  ctx.restore();
}

function drawDistantRoseApse(ctx, cx, cy, radius, th) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = makeRadGrad(ctx, 0, 0, radius * 0.12, 0, 0, radius * 1.15, [[0, th.roseTint], [0.65, 'rgba(56, 114, 186, 0.07)'], [1, 'rgba(8, 10, 16, 0)']]);
  ctx.beginPath(); ctx.arc(0, 0, radius * 1.15, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 0.18; ctx.strokeStyle = '#e8c47c'; ctx.lineWidth = 2.2;
  for (const r of [radius, radius * 0.72, radius * 0.42]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, aMid = ((i + 0.5) / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * radius * 0.18, Math.sin(a) * radius * 0.18); ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius); ctx.stroke();
    ctx.beginPath(); ctx.arc(Math.cos(aMid) * radius * 0.85, Math.sin(aMid) * radius * 0.85, radius * 0.09, 0, Math.PI * 2);
    ctx.fillStyle = th.lancet[i % th.lancet.length]; ctx.globalAlpha = 0.08; ctx.fill(); ctx.globalAlpha = 0.18; ctx.stroke();
  }
  ctx.restore();
}

function renderAtmosphericMotes(ctx, width, height, timeSec, weatherId) {
  const rng = createSeededRng(9103), isWind = weatherId === 'draft', isStorm = weatherId === 'shatterstorm';
  ctx.save();
  for (let i = 0; i < 44; i++) {
    const bx = rng.range(40, width - 40), by = rng.range(70, height - 70), spd = rng.range(5, 16), ph = rng.range(0, Math.PI * 2);
    const px = isWind ? ((bx + timeSec * spd * 3.5) % (width - 80) + 40) : bx + Math.sin(timeSec * 0.7 + ph) * 14;
    const py = ((by - timeSec * spd) % (height - 140) + (height - 140)) % (height - 140) + 70;
    const sz = rng.range(1.1, 2.8), alpha = 0.20 + 0.28 * (0.5 + 0.5 * Math.sin(timeSec * 1.5 + ph));
    if (isWind && i % 3 === 0) {
      ctx.strokeStyle = `rgba(140, 238, 214, ${alpha * 0.62})`; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(px - 22, py + 7); ctx.lineTo(px + 22, py - 7); ctx.stroke();
    } else {
      ctx.fillStyle = makeRadGrad(ctx, px, py, 0, px, py, sz * 3.2, [[0, isStorm && i % 2 === 0 ? `rgba(255, 138, 102, ${alpha})` : `rgba(255, 236, 174, ${alpha})`], [1, 'rgba(247, 196, 95, 0)']]);
      ctx.beginPath(); ctx.arc(px, py, sz * 3.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}
