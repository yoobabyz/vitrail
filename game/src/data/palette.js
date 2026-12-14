// Locked VITRAIL stained-glass & cathedral lighting palette, isometric projection, and lead-came craft helpers.

const FONT_UI = '"Segoe UI", system-ui, sans-serif';
const FONT_SERIF = 'Georgia, serif';

const VITRAIL_PALETTE = {
  obsidian: '#111522', obsidianDeep: '#070911', leadCame: '#191e2c', leadCameDark: '#0a0d15',
  leadSpecular: 'rgba(196, 214, 246, 0.44)', leadWarmHighlight: 'rgba(255, 240, 198, 0.42)',
  slate: '#232c40', slateDark: '#131926', gold: '#f7c45f', goldBright: '#ffefb8', goldDeep: '#b87a1e',
  brass: '#cc9c50', brassDark: '#6e4e21', cobalt: '#347cd0', cobaltBright: '#66b2ff', cobaltDeep: '#183c6b',
  verdigris: '#3ea189', verdigrisBright: '#72dbbf', verdigrisDeep: '#1c5448',
  ochre: '#cf9554', ochreBright: '#f2c888', ochreDeep: '#7d5022',
  carmine: '#e64256', carmineBright: '#ff7082', carmineDeep: '#841b29',
  alabaster: '#faf4e6', alabasterDim: '#d4c6a8',
};

const TILE_MATERIALS = {
  cobalt: { dimShards: ['#3669ad','#2a538c','#467ec4','#224473'], litShards: ['#5aa4f2','#4085d4','#7ac0ff','#2f6ab5'], underGlow: 'rgba(255, 206, 118, 0.34)', label: 'Glass Nave' },
  verdigris: { dimShards: ['#328070','#27665a','#409684','#1e5248'], litShards: ['#5cd4b6','#40ad93','#80ebd0','#2e8571'], underGlow: 'rgba(130, 238, 206, 0.36)', label: 'Verdigris Terrace' },
  ochre: { dimShards: ['#9e713b','#80592c','#b58347','#664621'], litShards: ['#f2b863','#d69740','#ffd48a','#b37428'], underGlow: 'rgba(255, 222, 134, 0.46)', label: 'Ochre Bridge' },
  sanctum: { dimShards: ['#b08238','#91692a','#c99844','#75531f'], litShards: ['#ffd46e','#e6ab3e','#ffea9c','#c48824'], underGlow: 'rgba(255, 234, 152, 0.56)', label: 'Sanctum Glass' },
  canal: { dimShards: ['#1e569e','#164380','#2a6ec2','#113566'], litShards: ['#3278cf','#225da8','#4a96eb','#1a4987'], underGlow: 'rgba(118, 196, 255, 0.42)', label: 'Sapphire Canal' },
  chasm: { dimShards: ['#0c0f1a','#080a12','#101422','#06080e'], litShards: ['#0c0f1a','#080a12','#101422','#06080e'], underGlow: 'rgba(255, 162, 66, 0.16)', label: 'Shattered Chasm' },
};

const DEFAULT_CAMERA = { tileW: 102, tileH: 51, elevH: 20, slabH: 22, originX: 468, originY: 174, zoom: 1 };

function isoProject(col, row, elev, cam) {
  const c = cam || DEFAULT_CAMERA;
  return { x: c.originX + (col - row) * (c.tileW * c.zoom * 0.5), y: c.originY + (col + row) * (c.tileH * c.zoom * 0.5) - elev * (c.elevH * c.zoom) };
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

function makeLinGrad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [t, col] of stops) g.addColorStop(t, col);
  return g;
}

function makeRadGrad(ctx, x0, y0, r0, x1, y1, r1, stops) {
  const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
  for (const [t, col] of stops) g.addColorStop(t, col);
  return g;
}

function drawText(ctx, text, x, y, font, fill, align, maxW) {
  ctx.font = font; ctx.fillStyle = fill;
  if (align) ctx.textAlign = align;
  if (maxW) ctx.fillText(text, x, y, maxW); else ctx.fillText(text, x, y);
}

function drawLeadPlaque(ctx, x, y, w, h, opts) {
  const P = VITRAIL_PALETTE, o = opts || {}, cut = o.cut ?? 8, border = o.border || P.brass;
  const oct = (ox, oy, ow, oh, c) => [
    { x: ox + c, y: oy }, { x: ox + ow - c, y: oy }, { x: ox + ow, y: oy + c }, { x: ox + ow, y: oy + oh - c },
    { x: ox + ow - c, y: oy + oh }, { x: ox + c, y: oy + oh }, { x: ox, y: oy + oh - c }, { x: ox, y: oy + c },
  ];
  ctx.save();
  tracePolygon(ctx, oct(x, y, w, h, cut));
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 18; }
  ctx.fillStyle = makeLinGrad(ctx, x, y, x, y + h, [[0, o.fillTop || 'rgba(26, 35, 54, 0.94)'], [1, o.fillBot || 'rgba(12, 16, 27, 0.97)']]);
  ctx.fill(); ctx.shadowBlur = 0;
  ctx.lineWidth = 3.2; ctx.strokeStyle = P.leadCameDark; ctx.stroke();

  tracePolygon(ctx, oct(x + 1.5, y + 1.5, w - 3, h - 3, cut));
  ctx.lineWidth = 1.25; ctx.strokeStyle = border; ctx.stroke();

  ctx.beginPath(); ctx.moveTo(x + cut + 3, y + 2.5); ctx.lineTo(x + w - cut - 3, y + 2.5);
  ctx.strokeStyle = 'rgba(255, 242, 204, 0.30)'; ctx.lineWidth = 1; ctx.stroke();

  ctx.fillStyle = border;
  for (const [rx, ry] of [[x + cut + 4, y + 6], [x + w - cut - 4, y + 6], [x + cut + 4, y + h - 6], [x + w - cut - 4, y + h - 6]]) {
    tracePolygon(ctx, [{ x: rx, y: ry - 2.2 }, { x: rx + 2.2, y: ry }, { x: rx, y: ry + 2.2 }, { x: rx - 2.2, y: ry }]);
    ctx.fill();
  }
  ctx.restore();
}
