// Locked VITRAIL stained-glass & cathedral lighting palette, isometric projection, and lead-came craft helpers.

const FONT_UI = '"Segoe UI", system-ui, sans-serif';
const FONT_SERIF = 'Georgia, serif';

const VITRAIL_PALETTE = {
  obsidian: '#121520', obsidianDeep: '#080a10', leadCame: '#191d28', leadCameDark: '#0b0e15',
  leadSpecular: 'rgba(176, 192, 224, 0.36)', leadWarmHighlight: 'rgba(255, 238, 196, 0.34)',
  slate: '#232b3d', slateDark: '#141a26', gold: '#f7c45f', goldBright: '#ffebb3', goldDeep: '#b87a1e',
  brass: '#c4964c', brassDark: '#6e4e21', cobalt: '#2f72ba', cobaltBright: '#58a3eb', cobaltDeep: '#183a66',
  verdigris: '#3b947e', verdigrisBright: '#66c7ae', verdigrisDeep: '#1d5245',
  ochre: '#c48e54', ochreBright: '#e8bc80', ochreDeep: '#784e24',
  carmine: '#df3f50', carmineBright: '#ff6678', carmineDeep: '#841b29',
  alabaster: '#f8f2e4', alabasterDim: '#cfc2a6',
};

const TILE_MATERIALS = {
  cobalt: { dimShards: ['#2e5b96','#244a7d','#3c6fae','#1e3e6b'], litShards: ['#5096e3','#3978c4','#6db2f5','#2d62a8'], underGlow: 'rgba(255, 202, 112, 0.30)', label: 'Glass Nave' },
  verdigris: { dimShards: ['#2b7063','#225b51','#388778','#1b4a42'], litShards: ['#52c2a6','#399b83','#72dbc1','#2b7866'], underGlow: 'rgba(255, 218, 134, 0.34)', label: 'Verdigris Terrace' },
  ochre: { dimShards: ['#8f6636','#735129','#a67942','#5e4120'], litShards: ['#e6ac5c','#c98c3e','#f7c77c','#a36b2b'], underGlow: 'rgba(255, 220, 132, 0.42)', label: 'Ochre Bridge' },
  sanctum: { dimShards: ['#9e7534','#825f28','#b88a3e','#6d4e1e'], litShards: ['#f7ca6a','#dba43e','#ffe294','#b88126'], underGlow: 'rgba(255, 228, 146, 0.52)', label: 'Sanctum Glass' },
  canal: { dimShards: ['#1a4c8f','#143c73','#2660ad','#0f2f5c'], litShards: ['#2b68b8','#1e4f91','#397fd4','#163d75'], underGlow: 'rgba(110, 185, 250, 0.34)', label: 'Sapphire Canal' },
  chasm: { dimShards: ['#0d101c','#090b14','#111524','#070910'], litShards: ['#0d101c','#090b14','#111524','#070910'], underGlow: 'rgba(247, 196, 95, 0.06)', label: 'Shattered Chasm' },
};

const DEFAULT_CAMERA = { tileW: 102, tileH: 51, elevH: 20, slabH: 22, originX: 468, originY: 174, zoom: 1 };

function makeLinGrad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [t, c] of stops) g.addColorStop(t, c);
  return g;
}

function makeRadGrad(ctx, x0, y0, r0, x1, y1, r1, stops) {
  const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
  for (const [t, c] of stops) g.addColorStop(t, c);
  return g;
}

function drawText(ctx, text, x, y, font, fill, align) {
  ctx.font = font;
  ctx.fillStyle = fill;
  if (align) ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

function isoProject(col, row, elev, cam) {
  const c = cam || DEFAULT_CAMERA;
  return {
    x: c.originX + (col - row) * (c.tileW * c.zoom * 0.5),
    y: c.originY + (col + row) * (c.tileH * c.zoom * 0.5) - elev * (c.elevH * c.zoom),
  };
}

function isoDiamondPoints(cx, cy, tileW, tileH) {
  const hw = tileW * 0.5, hh = tileH * 0.5;
  return [{ x: cx, y: cy - hh }, { x: cx + hw, y: cy }, { x: cx, y: cy + hh }, { x: cx - hw, y: cy }];
}

function tracePolygon(ctx, pts) {
  ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
}

function drawLeadPlaque(ctx, x, y, w, h, opts) {
  const o = opts || {}, cut = o.cut ?? 8, border = o.border || VITRAIL_PALETTE.brass;
  const octagon = (ox, oy, ow, oh, c) => [
    { x: ox + c, y: oy }, { x: ox + ow - c, y: oy }, { x: ox + ow, y: oy + c }, { x: ox + ow, y: oy + oh - c },
    { x: ox + ow - c, y: oy + oh }, { x: ox + c, y: oy + oh }, { x: ox, y: oy + oh - c }, { x: ox, y: oy + c },
  ];
  ctx.save();
  tracePolygon(ctx, octagon(x, y, w, h, cut));
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 16; }
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, o.fillTop || 'rgba(26, 33, 49, 0.94)');
  grad.addColorStop(1, o.fillBot || 'rgba(13, 17, 27, 0.96)');
  ctx.fillStyle = grad; ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 3.2; ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.stroke();

  tracePolygon(ctx, octagon(x + 1.5, y + 1.5, w - 3, h - 3, cut));
  ctx.lineWidth = 1.2; ctx.strokeStyle = border; ctx.stroke();

  ctx.beginPath(); ctx.moveTo(x + cut + 3, y + 2.5); ctx.lineTo(x + w - cut - 3, y + 2.5);
  ctx.strokeStyle = 'rgba(255, 240, 200, 0.25)'; ctx.lineWidth = 1; ctx.stroke();

  ctx.fillStyle = border;
  for (const [rx, ry] of [[x + cut + 4, y + 6], [x + w - cut - 4, y + 6], [x + cut + 4, y + h - 6], [x + w - cut - 4, y + h - 6]]) {
    tracePolygon(ctx, [{ x: rx, y: ry - 2.2 }, { x: rx + 2.2, y: ry }, { x: rx, y: ry + 2.2 }, { x: rx - 2.2, y: ry }]);
    ctx.fill();
  }
  ctx.restore();
}
