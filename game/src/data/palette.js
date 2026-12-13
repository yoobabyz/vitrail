// Locked VITRAIL stained-glass & cathedral lighting palette, isometric projection, and lead-came craft helpers.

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
  cobalt: { dimShards: ['#305a91','#264978','#3c6ca8','#203d66'], litShards: ['#4b90db','#3675bd','#66a8ed','#2b5fa1'], underGlow: 'rgba(255, 198, 108, 0.26)', label: 'Glass Nave' },
  verdigris: { dimShards: ['#2d6d61','#24594f','#388274','#1d4941'], litShards: ['#50ba9f','#38967f','#6dd4ba','#2b7362'], underGlow: 'rgba(255, 212, 128, 0.30)', label: 'Verdigris Terrace' },
  ochre: { dimShards: ['#8a6335','#704f29','#9e7440','#5c4020'], litShards: ['#dea558','#c4873c','#f0bf75','#9e682a'], underGlow: 'rgba(255, 216, 126, 0.38)', label: 'Ochre Bridge' },
  sanctum: { dimShards: ['#997132','#7d5b26','#b0843c','#694b1d'], litShards: ['#f2c464','#d69f3c','#ffdc8a','#b57e24'], underGlow: 'rgba(255, 224, 140, 0.48)', label: 'Sanctum Glass' },
  canal: { dimShards: ['#1c4987','#153a6e','#265ca3','#102e59'], litShards: ['#2863ad','#1c4b8a','#3578c9','#163b70'], underGlow: 'rgba(105, 175, 245, 0.30)', label: 'Sapphire Canal' },
  chasm: { dimShards: ['#0d101c','#090b14','#111524','#070910'], litShards: ['#0d101c','#090b14','#111524','#070910'], underGlow: 'rgba(247, 196, 95, 0.05)', label: 'Shattered Chasm' },
};

const DEFAULT_CAMERA = { tileW: 102, tileH: 51, elevH: 20, slabH: 22, originX: 468, originY: 174, zoom: 1 };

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
