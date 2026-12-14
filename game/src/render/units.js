// Articulated gothic leaded-glass & sculpted bronze Warden figurines and faceted volcanic-obsidian Reavers.

function traceScaledPoly(ctx, s, coords, close) {
  ctx.beginPath();
  ctx.moveTo(coords[0] * s, coords[1] * s);
  for (let i = 2; i < coords.length; i += 2) ctx.lineTo(coords[i] * s, coords[i + 1] * s);
  if (close !== false) ctx.closePath();
}

function fillStrokePath(ctx, fill, stroke, lw) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

function polyPath(ctx, coords, fill, stroke, lw, close) {
  traceScaledPoly(ctx, 1, coords, close);
  fillStrokePath(ctx, fill, stroke, lw);
}

function quadStroke(ctx, x0, y0, cx, cy, x1, y1, stroke, lw) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1);
  ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke();
}

function segLine(ctx, x0, y0, x1, y1, stroke, lw) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke();
}

function renderUnitFigure(ctx, unit, cx, cy, tile, cam, timeSec) {
  const P = VITRAIL_PALETTE, s = (cam ? cam.zoom : 1) * (unit.cls === 'bellgolem' ? 1.28 : 1.13);
  const bob = Math.sin(timeSec * 2.2 + unit.col * 1.1 + unit.row * 0.7) * 1.1 * s, isPlayer = unit.team === 'player';

  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = makeRadGrad(ctx, 7 * s, 4 * s, 3 * s, 7 * s, 4 * s, 26 * s, [
    [0, 'rgba(4, 6, 12, 0.76)'], [0.68, 'rgba(4, 6, 12, 0.42)'], [1, 'rgba(4, 6, 12, 0)'],
  ]);
  ctx.beginPath(); ctx.ellipse(8 * s, 4 * s, 25 * s, 11.5 * s, 0.16, 0, Math.PI * 2); ctx.fill();

  if (unit.active) {
    const pulse = 0.82 + 0.18 * Math.sin(timeSec * 4.0);
    ctx.fillStyle = makeRadGrad(ctx, 0, 1 * s, 5 * s, 0, 1 * s, 38 * s, [
      [0, `rgba(255, 224, 128, ${0.52 * pulse})`], [0.55, `rgba(247, 196, 95, ${0.22 * pulse})`], [1, 'rgba(247, 196, 95, 0)'],
    ]);
    ctx.beginPath(); ctx.ellipse(0, 1 * s, 38 * s, 19 * s, 0, 0, Math.PI * 2); ctx.fill();
  }

  ctx.beginPath(); ctx.ellipse(0, 3.2 * s, 18.5 * s, 9.2 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = isPlayer ? '#1d140a' : '#09050c'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 1.5 * s, 17.5 * s, 8.6 * s, 0, 0, Math.PI * 2);
  const pg = makeLinGrad(ctx, -17 * s, -5 * s, 17 * s, 8 * s, isPlayer
    ? [[0, '#ffebb3'], [0.38, '#b57c32'], [0.76, '#573814'], [1, '#1f1308']]
    : [[0, '#7a4762'], [0.42, '#351c2e'], [0.78, '#170b17'], [1, '#09050a']]);
  fillStrokePath(ctx, pg, unit.active ? P.goldBright : P.leadCameDark, (unit.active ? 2.2 : 1.9) * s);

  ctx.beginPath(); ctx.ellipse(0, 1.2 * s, 13.5 * s, 6.4 * s, 0, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = isPlayer ? 'rgba(255, 240, 196, 0.52)' : 'rgba(255, 112, 132, 0.40)';
  ctx.lineWidth = 1.1 * s; ctx.stroke();

  ctx.save(); ctx.translate(0, bob); ctx.scale(unit.facing < 0 ? -s : s, s);
  if (isPlayer) drawWardenFigurine(ctx, unit, timeSec);
  else drawObsidianFigurine(ctx, unit, timeSec);
  ctx.restore();

  drawUnitStatusBar(ctx, unit, s);
  ctx.restore();
}

function drawWardenFigurine(ctx, unit, timeSec) {
  const lead = VITRAIL_PALETTE.leadCameDark;
  const gold = VITRAIL_PALETTE.goldBright;
  const bronze = makeLinGrad(ctx, -16, -70, 18, 2, [
    [0, '#fff3cc'], [0.24, '#e3ad5b'], [0.56, '#8a5c26'], [0.85, '#3b240e'], [1, '#1c1106'],
  ]);
  const darkIron = makeLinGrad(ctx, -14, -40, 14, 4, [[0, '#5a6680'], [0.5, '#2b3245'], [1, '#121620']]);
  const steel = makeLinGrad(ctx, -10, -78, 18, -32, [[0, '#ffffff'], [0.35, '#d6e2f5'], [0.72, '#697d9e'], [1, '#263044']]);
  const cobalt = makeLinGrad(ctx, -24, -56, 14, 4, [[0, '#86ccff'], [0.36, '#357cd1'], [0.72, '#1a4278'], [1, '#0c1e3b']]);
  const verdigris = makeLinGrad(ctx, -18, -54, 14, 4, [[0, '#9cf5dc'], [0.42, '#3a9c84'], [0.78, '#1a5246'], [1, '#0c2621']]);
  const amber = makeLinGrad(ctx, -18, -52, 14, 4, [[0, '#ffe3a8'], [0.42, '#d48234'], [0.78, '#6e3b14'], [1, '#2c1507']]);

  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (unit.cls === 'arbalest') {
    ctx.beginPath(); ctx.moveTo(-5, -49); ctx.bezierCurveTo(-25, -45, -34, -22, -27, 0); ctx.quadraticCurveTo(-15, -4, -5, -15); ctx.closePath();
    fillStrokePath(ctx, cobalt, lead, 2.0);
    quadStroke(ctx, -12, -42, -23, -24, -19, -3, 'rgba(11, 14, 21, 0.78)', 1.6);
    quadStroke(ctx, -26, -1, -16, -4, -7, -13, gold, 1.6);

    ctx.beginPath(); ctx.moveTo(-8, -23); ctx.quadraticCurveTo(-16, -12, -12, 2); ctx.lineTo(-4, 2);
    ctx.quadraticCurveTo(-5, -9, 0, -15); ctx.quadraticCurveTo(6, -10, 10, 2); ctx.lineTo(17, 1); ctx.quadraticCurveTo(15, -12, 7, -23); ctx.closePath();
    fillStrokePath(ctx, darkIron, lead, 1.9);
    polyPath(ctx, [-11,-8, -6,-10, -5,0, -11,0], bronze, lead, 1.2);
    polyPath(ctx, [8,-9, 14,-8, 16,0, 10,0], bronze, lead, 1.2);

    ctx.beginPath(); ctx.moveTo(-10, -22); ctx.quadraticCurveTo(-13, -34, -10, -45); ctx.quadraticCurveTo(1, -50, 11, -42); ctx.quadraticCurveTo(10, -32, 7, -22); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.9);
    polyPath(ctx, [-10,-26, 8,-26, 9,-21, -11,-21], cobalt, lead, 1.3);
    segLine(ctx, -10, -26, 8, -26, gold, 1.6);

    ctx.beginPath(); ctx.moveTo(-14, -42); ctx.bezierCurveTo(-10, -53, 2, -51, 6, -42); ctx.lineTo(15, -37); ctx.lineTo(10, -31); ctx.lineTo(-6, -34); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.8);

    ctx.beginPath(); ctx.moveTo(-16, -45); ctx.bezierCurveTo(-18, -56, -8, -68, 4, -67); ctx.lineTo(12, -57); ctx.lineTo(9, -46); ctx.quadraticCurveTo(-2, -43, -16, -45); ctx.closePath();
    fillStrokePath(ctx, cobalt, lead, 1.9);
    polyPath(ctx, [-1,-61, 10,-57, 8,-48, -1,-49], '#121018', lead, 1.1);
    ctx.beginPath(); ctx.arc(5.5, -54.5, 2.3, 0, Math.PI * 2); ctx.fillStyle = '#fff0a8'; ctx.fill();
    quadStroke(ctx, -11, -53, -4, -65, 5, -65, gold, 1.5);

    ctx.beginPath(); ctx.moveTo(19, -38); ctx.bezierCurveTo(28, -58, 17, -73, 6, -68); ctx.bezierCurveTo(15, -59, 16, -48, 15, -38);
    ctx.bezierCurveTo(15, -27, 13, -18, 6, -12); ctx.bezierCurveTo(18, -14, 27, -24, 21, -37); ctx.closePath();
    fillStrokePath(ctx, cobalt, lead, 1.9);
    segLine(ctx, 16, -57, 23, -54, gold, 1.5); segLine(ctx, 16, -24, 23, -27, gold, 1.5);
    polyPath(ctx, [10,-64, 4,-38, 10,-15], null, 'rgba(255, 242, 192, 0.88)', 1.3, false);
    polyPath(ctx, [-2,-37, 29,-41], null, lead, 4.8, false); polyPath(ctx, [-2,-37, 29,-41], null, gold, 2.5, false);
    ctx.beginPath(); ctx.arc(28, -41, 3.4, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
  } else if (unit.cls === 'thurifer') {
    ctx.beginPath(); ctx.moveTo(-16, 2); ctx.bezierCurveTo(-17, -16, -13, -34, -10, -47); ctx.lineTo(9, -47);
    ctx.bezierCurveTo(13, -32, 16, -15, 15, 2); ctx.quadraticCurveTo(0, 6, -16, 2); ctx.closePath();
    fillStrokePath(ctx, verdigris, lead, 2.0);
    segLine(ctx, -9, -40, -11, 1, 'rgba(11, 24, 22, 0.58)', 1.4); segLine(ctx, 9, -40, 11, 1, 'rgba(11, 24, 22, 0.58)', 1.4);
    polyPath(ctx, [-4.5,-46, 4.5,-46, 6,2, 0,5.5, -6,2], bronze, lead, 1.5);
    for (const dy of [-34, -22, -10]) polyPath(ctx, [0,dy-3, 2.6,dy, 0,dy+3, -2.6,dy], null, 'rgba(255, 244, 200, 0.72)', 1.1);

    ctx.beginPath(); ctx.moveTo(-15, -41); ctx.quadraticCurveTo(0, -53, 15, -41); ctx.lineTo(10, -34); ctx.quadraticCurveTo(0, -37, -10, -34); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.9);
    ctx.beginPath(); ctx.moveTo(-7, -48); ctx.quadraticCurveTo(-9, -61, 0, -76); ctx.quadraticCurveTo(9, -61, 7, -48); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.9);
    ctx.fillStyle = '#0d1c1b'; ctx.fillRect(-5, -57, 10, 5); ctx.fillStyle = '#b0ffec'; ctx.fillRect(-3.5, -55.5, 7, 2.2);

    ctx.beginPath(); ctx.moveTo(-12, -39); ctx.lineTo(-23, -33); ctx.quadraticCurveTo(-26, -22, -22, -14);
    ctx.strokeStyle = VITRAIL_PALETTE.gold; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = makeRadGrad(ctx, -22, -11, 1, -22, -11, 12, [[0, 'rgba(255, 222, 128, 0.75)'], [1, 'rgba(255, 190, 80, 0)']]);
    ctx.beginPath(); ctx.arc(-22, -11, 12, 0, Math.PI * 2); ctx.fill();
    polyPath(ctx, [-22,-18, -16,-11, -22,-4, -28,-11], bronze, lead, 1.5);

    polyPath(ctx, [8,-40, 16,-47], null, bronze, 4.6, false);
    const pulse = 0.84 + 0.16 * Math.sin(timeSec * 4.5), px = 17, py = -49, pr = 18.5;
    const verts = Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      return { x: px + Math.cos(a) * pr * 0.74, y: py + Math.sin(a) * pr };
    });
    ctx.save(); ctx.shadowColor = '#f7c45f'; ctx.shadowBlur = 18 * pulse;
    tracePolygon(ctx, verts);
    ctx.fillStyle = makeLinGrad(ctx, px - pr, py - pr, px + pr, py + pr, [[0, '#ffffff'], [0.42, '#7ef0d2'], [0.78, '#2b6cb0'], [1, '#16345c']]);
    ctx.fill(); ctx.shadowBlur = 0;
    for (let i = 0; i < 6; i++) {
      tracePolygon(ctx, [{ x: px, y: py }, verts[i], verts[(i + 1) % 6]]);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 252, 232, 0.26)' : 'rgba(18, 52, 84, 0.24)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255, 240, 188, 0.45)'; ctx.lineWidth = 0.9; ctx.stroke();
    }
    tracePolygon(ctx, verts); ctx.strokeStyle = gold; ctx.lineWidth = 2.3; ctx.stroke();
    ctx.restore();
  } else if (unit.cls === 'ram') {
    polyPath(ctx, [-7,-34, -26,-60], null, '#d9a152', 4.0, false);
    ctx.beginPath(); ctx.moveTo(-36, -56); ctx.bezierCurveTo(-35, -73, -17, -77, -14, -60); ctx.lineTo(-22, -48); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 2.0);
    quadStroke(ctx, -31, -59, -24, -68, -17, -61, 'rgba(255, 244, 200, 0.78)', 1.5);

    polyPath(ctx, [-15,2, -16,-22, 10,-22, 10,2], darkIron, lead, 2.0);
    polyPath(ctx, [-16,-22, -18,-47, 10,-46, 10,-22], bronze, lead, 2.0);
    quadStroke(ctx, -16, -24, -3, -20, 10, -24, gold, 1.9);
    polyPath(ctx, [-14,-21, -4,-21, -5,-5, -14,-7], bronze, lead, 1.4);
    ctx.beginPath(); ctx.arc(-13, -44, 10, Math.PI * 0.85, Math.PI * 2.1); fillStrokePath(ctx, bronze, lead, 1.9);

    ctx.beginPath(); ctx.moveTo(-8, -63); ctx.quadraticCurveTo(-1, -74, 7, -64); fillStrokePath(ctx, gold, lead, 1.4);
    ctx.beginPath(); ctx.moveTo(-10, -49); ctx.bezierCurveTo(-11, -64, -1, -71, 9, -60); ctx.lineTo(9, -48); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.9);
    ctx.fillStyle = '#151218'; ctx.fillRect(-3, -57, 10, 4); ctx.fillStyle = gold; ctx.fillRect(-1, -56, 7.5, 2.2);

    ctx.beginPath(); ctx.moveTo(0, -52); ctx.quadraticCurveTo(15, -63, 26, -45); ctx.bezierCurveTo(28, -24, 23, -5, 12, 5); ctx.bezierCurveTo(1, -3, -2, -26, 0, -52); ctx.closePath();
    fillStrokePath(ctx, cobalt, lead, 2.7);
    ctx.beginPath(); ctx.moveTo(3, -47); ctx.quadraticCurveTo(14, -56, 22, -43); ctx.bezierCurveTo(24, -24, 20, -9, 12, 0); ctx.bezierCurveTo(4, -7, 2, -26, 3, -47); ctx.closePath();
    ctx.strokeStyle = 'rgba(255, 232, 160, 0.65)'; ctx.lineWidth = 1.3; ctx.stroke();
    segLine(ctx, 12.5, -51, 12.5, 1, gold, 2.6); segLine(ctx, 2, -29, 24, -29, gold, 2.6);
    ctx.beginPath(); ctx.arc(12.5, -29, 4.8, 0, Math.PI * 2); fillStrokePath(ctx, gold, lead, 1.3);
  } else if (unit.cls === 'sapper') {
    ctx.beginPath(); ctx.moveTo(-20, -47); ctx.quadraticCurveTo(-26, -33, -19, -19); ctx.lineTo(-9, -22); ctx.lineTo(-9, -46); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.9);
    ctx.fillStyle = '#ff9234'; ctx.fillRect(-19, -39, 5.5, 12); ctx.fillStyle = '#fff2b8'; ctx.fillRect(-18, -37, 2.5, 8);

    ctx.beginPath(); ctx.moveTo(-13, -24); ctx.quadraticCurveTo(-23, -12, -19, 2); ctx.quadraticCurveTo(-7, 4, -2, -10);
    ctx.quadraticCurveTo(5, -6, 10, 2); ctx.lineTo(17, 1); ctx.quadraticCurveTo(15, -13, 9, -25); ctx.closePath();
    fillStrokePath(ctx, amber, lead, 1.9);
    quadStroke(ctx, -15, -3, -8, -8, -2, -17, 'rgba(255, 226, 156, 0.60)', 1.4);

    ctx.beginPath(); ctx.moveTo(-11, -23); ctx.quadraticCurveTo(-13, -35, -10, -45); ctx.quadraticCurveTo(0, -50, 10, -43); ctx.quadraticCurveTo(11, -33, 9, -23); ctx.closePath();
    fillStrokePath(ctx, verdigris, lead, 1.9);
    ctx.beginPath(); ctx.moveTo(-15, -42); ctx.quadraticCurveTo(0, -53, 14, -41); ctx.lineTo(10, -34); ctx.lineTo(-10, -34); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.8);

    ctx.beginPath(); ctx.moveTo(-12, -46); ctx.bezierCurveTo(-14, -59, -3, -70, 7, -64); ctx.lineTo(13, -55); ctx.lineTo(8, -46); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.9);
    polyPath(ctx, [0,-59, 11,-55, 8,-48, 0,-49], '#161116', lead, 1.0);
    segLine(ctx, 2, -55.5, 9.5, -54, '#ffdf7e', 2.3);

    polyPath(ctx, [-4,-34, 28,-50], null, lead, 5.0, false); polyPath(ctx, [-4,-34, 28,-50], null, '#e8bc72', 2.6, false);
    const ox = 31, oy = -52, pulse = 0.86 + 0.14 * Math.sin(timeSec * 5.2);
    ctx.fillStyle = makeRadGrad(ctx, ox, oy, 2, ox, oy, 19, [[0, `rgba(255, 252, 218, ${0.95 * pulse})`], [0.42, `rgba(255, 148, 48, ${0.70 * pulse})`], [1, 'rgba(255, 92, 34, 0)']]);
    ctx.beginPath(); ctx.arc(ox, oy, 19, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(ox, oy, 7.2, 0, Math.PI * 2);
    fillStrokePath(ctx, makeRadGrad(ctx, ox - 2, oy - 2, 1, ox, oy, 7.5, [[0, '#ffffff'], [0.45, '#ffcb5c'], [1, '#d9481a']]), lead, 1.4);
  } else if (unit.cls === 'rosewarden') {
    ctx.beginPath(); ctx.arc(0, -57, 14, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255, 228, 148, 0.72)'; ctx.lineWidth = 2.0; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-15, 2); ctx.bezierCurveTo(-19, -16, -15, -36, -10, -47); ctx.lineTo(10, -47); ctx.bezierCurveTo(15, -32, 16, -14, 14, 2); ctx.closePath();
    fillStrokePath(ctx, cobalt, lead, 2.0);
    polyPath(ctx, [-5,-46, 5,-46, 6,2, -6,2], bronze, lead, 1.5);
    polyPath(ctx, [-7,-48, -9,-61, -3,-57, 0,-68, 3,-57, 9,-61, 7,-48], bronze, lead, 1.8);
    polyPath(ctx, [12,2, 20,-78], null, '#f7c45f', 3.2, false);
    polyPath(ctx, [20,-89, 25,-72, 20,-66, 15,-72], '#fff3cf', lead, 1.6);
  } else {
    ctx.beginPath(); ctx.moveTo(17, -53); ctx.bezierCurveTo(29, -51, 32, -40, 25, -33); ctx.quadraticCurveTo(21, -42, 16, -44); ctx.closePath();
    fillStrokePath(ctx, makeLinGrad(ctx, 16, -52, 29, -34, [[0, '#ffebb3'], [0.6, '#e6a63e'], [1, '#8c5316']]), lead, 1.5);
    polyPath(ctx, [11,2, 19,-80], null, lead, 5.0, false); polyPath(ctx, [11,2, 19,-80], null, '#e8bc72', 2.6, false);

    ctx.beginPath(); ctx.moveTo(19, -80); ctx.lineTo(23, -89); ctx.bezierCurveTo(35, -73, 34, -53, 17, -48); ctx.bezierCurveTo(23, -58, 22, -69, 17, -75); ctx.closePath();
    fillStrokePath(ctx, steel, lead, 1.9);
    ctx.beginPath(); ctx.moveTo(23, -86); ctx.bezierCurveTo(32, -72, 31, -57, 20, -51); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.3; ctx.stroke();

    ctx.beginPath(); ctx.moveTo(-11, 2); ctx.quadraticCurveTo(-13, -12, -9, -22); ctx.lineTo(8, -22); ctx.quadraticCurveTo(12, -11, 11, 2);
    ctx.lineTo(4, 2); ctx.lineTo(1, -13); ctx.lineTo(-4, -13); ctx.lineTo(-5, 2); ctx.closePath();
    fillStrokePath(ctx, darkIron, lead, 1.9);
    ctx.beginPath(); ctx.moveTo(-11, -17); ctx.quadraticCurveTo(-14, -32, -11, -44); ctx.lineTo(10, -44); ctx.quadraticCurveTo(12, -31, 9, -17); ctx.quadraticCurveTo(0, -14, -11, -17); ctx.closePath();
    fillStrokePath(ctx, cobalt, lead, 1.9);
    segLine(ctx, -9, -40, 8, -21, gold, 2.0);

    ctx.beginPath(); ctx.moveTo(-16, -42); ctx.quadraticCurveTo(0, -53, 15, -41); ctx.lineTo(10, -34); ctx.lineTo(-11, -34); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.9);
    ctx.beginPath(); ctx.moveTo(-4, -64); ctx.quadraticCurveTo(-16, -69, -20, -57); ctx.quadraticCurveTo(-12, -61, -7, -56); ctx.closePath();
    fillStrokePath(ctx, gold, lead, 1.3);
    ctx.beginPath(); ctx.moveTo(-7, -48); ctx.bezierCurveTo(-11, -61, 0, -70, 8, -62); ctx.lineTo(9, -48); ctx.closePath();
    fillStrokePath(ctx, bronze, lead, 1.9);
    ctx.fillStyle = '#151218'; ctx.fillRect(-1, -57, 8.5, 3.6); ctx.fillStyle = gold; ctx.fillRect(0.5, -56, 6.5, 2.2);
  }
  quadStroke(ctx, -10, -49, -5, -62, 3, -65, 'rgba(255, 246, 214, 0.80)', 1.45);
}

function drawObsidianFigurine(ctx, unit, timeSec) {
  const obs = makeLinGrad(ctx, -18, -72, 20, 4, [[0, '#8c587c'], [0.28, '#4a2b4a'], [0.62, '#211128'], [1, '#0a050d']]);
  const obsLit = makeLinGrad(ctx, -20, -68, 4, -22, [[0, '#b57aa4'], [0.52, '#5e365c'], [1, '#26132c']]);
  const pulse = 0.84 + 0.16 * Math.sin(timeSec * 3.8 + unit.col);
  const redRim = `rgba(255, 92, 114, ${0.96 * pulse})`;
  const darkEdge = '#07040a';
  ctx.lineJoin = 'miter';

  if (unit.cls === 'hulk' || unit.cls === 'bellgolem') {
    polyPath(ctx, [-17,2, -15,-23, -1,-18, 6,2, 16,2, 14,-25, -17,-25], obs, darkEdge, 2.2);
    polyPath(ctx, [-19,-22, -27,-46, -15,-56, -24,-74, -6,-59, 4,-60, 16,-72, 15,-52, 23,-42, 16,-20], obs, darkEdge, 2.2);
    polyPath(ctx, [-19,-24, -25,-45, -14,-55, -22,-71, -7,-58, -5,-30], obsLit, null, 0);
    ctx.beginPath(); ctx.moveTo(-5, -56); ctx.lineTo(-4, -22); ctx.moveTo(6, -56); ctx.lineTo(8, -22);
    ctx.strokeStyle = darkEdge; ctx.lineWidth = 1.3; ctx.stroke();

    ctx.strokeStyle = `rgba(255, 92, 112, ${0.96 * pulse})`; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-9, -45); ctx.lineTo(4, -42); ctx.moveTo(-8, -36); ctx.lineTo(5, -33); ctx.moveTo(-6, -27); ctx.lineTo(4, -25); ctx.stroke();
    ctx.fillStyle = '#ffe0e5'; ctx.fillRect(-5, -54, 4, 2.2); ctx.fillRect(2, -54, 4, 2.2);

    polyPath(ctx, [-19,-22, -27,-46, -15,-56, -24,-74, -6,-59, 4,-60, 16,-72], null, redRim, 2.1, false);

    // Faceted spiked obsidian tower bulwark with glowing crimson diamond rune
    polyPath(ctx, [9,-51, 27,-41, 24,-3, 11,5], makeLinGrad(ctx, 9, -51, 27, 4, [[0, '#5e3356'], [0.45, '#26132b'], [1, '#0e0712']]), '#ff7084', 2.0);
    polyPath(ctx, [18,-35, 22.5,-22, 18,-9, 13.5,-22], '#ff4d66', '#ffd6dd', 1.1);
  } else if (unit.cls === 'leadbow') {
    polyPath(ctx, [-12,2, -11,-22, 9,-22, 12,2, 5,2, 2,-12, -5,-12, -6,2], obs, darkEdge, 2.0);
    polyPath(ctx, [-17,-18, -19,-45, -6,-54, -13,-71, 6,-62, 11,-48, 13,-21], obs, darkEdge, 2.0);
    polyPath(ctx, [-16,-21, -18,-44, -6,-53, -11,-68, -2,-56, -4,-26], obsLit, null, 0);
    ctx.beginPath(); ctx.moveTo(-4, -52); ctx.lineTo(-7, -21); ctx.strokeStyle = darkEdge; ctx.lineWidth = 1.4; ctx.stroke();
    polyPath(ctx, [-17,-18, -19,-45, -6,-54, -13,-71, 6,-62], null, redRim, 2.1, false);
    ctx.fillStyle = '#ffa8b4'; ctx.fillRect(2, -56, 5.5, 2.4);

    ctx.beginPath(); ctx.moveTo(15, -64); ctx.quadraticCurveTo(29, -40, 15, -16);
    ctx.strokeStyle = '#c9506d'; ctx.lineWidth = 3.5; ctx.stroke();
    polyPath(ctx, [15,-62, 6,-40, 15,-18], null, 'rgba(255, 164, 178, 0.76)', 1.2, false);
    polyPath(ctx, [3,-40, 30,-40], null, VITRAIL_PALETTE.carmineBright, 2.6, false);
    ctx.fillStyle = '#ffe5e9'; ctx.beginPath(); ctx.arc(29, -40, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (unit.cls === 'blight') {
    polyPath(ctx, [-13,-5, -18,-29, -10,-52, -13,-64, 0,-72, 10,-58, 15,-27, 10,-6, 1,-15, -5,-5], obs, darkEdge, 2.0);
    polyPath(ctx, [-12,-9, -16,-29, -9,-51, -11,-62, -1,-69, -2,-26], obsLit, null, 0);
    polyPath(ctx, [0,-47, 5,-37, 0,-27, -5,-37], '#ff4d68', '#ffd8df', 1.1);
    for (let i = -1; i <= 1; i++) {
      const oy = Math.abs(i) * 6;
      polyPath(ctx, [i*13,-84+oy, i*13+4,-71+oy, i*13-4,-71+oy], VITRAIL_PALETTE.carmineBright, darkEdge, 1.2);
    }
    polyPath(ctx, [-13,-7, -18,-29, -10,-52, -13,-64, 0,-72, 10,-58], null, redRim, 2.1, false);
    ctx.beginPath(); ctx.moveTo(15, -3); ctx.lineTo(20, -61); ctx.lineTo(27, -75); ctx.moveTo(20, -61); ctx.lineTo(13, -74);
    ctx.strokeStyle = '#d4607e'; ctx.lineWidth = 2.8; ctx.stroke();
    ctx.beginPath(); ctx.arc(20, -71, 4.3, 0, Math.PI * 2); ctx.fillStyle = '#ffa0ae'; ctx.fill();
  } else {
    // Shard Reaver / Fault Sapper
    polyPath(ctx, [-15,2, -11,-19, 3,-17, 11,2, 17,1, 11,-22, -13,-24, -19,1], obs, darkEdge, 2.0);
    polyPath(ctx, [-13,-22, -19,-43, -25,-57, -9,-50, -5,-66, 5,-56, 12,-45, 10,-22], obs, darkEdge, 2.0);
    polyPath(ctx, [-12,-23, -18,-42, -23,-55, -8,-49, -4,-63, -2,-28], obsLit, null, 0);
    polyPath(ctx, [-2,-43, 5,-35, -1,-26, -6,-35], `rgba(255, 86, 108, ${0.96 * pulse})`, '#ffdce2', 1.0);
    ctx.fillStyle = '#ffc0ca'; ctx.fillRect(1, -52, 5.5, 2.3);
    polyPath(ctx, [-13,-22, -19,-43, -25,-57, -9,-50, -5,-66, 5,-56, 12,-45], null, redRim, 2.2, false);

    ctx.beginPath();
    ctx.moveTo(8, -35); ctx.bezierCurveTo(26, -48, 32, -29, 23, -15);
    ctx.bezierCurveTo(20, -25, 16, -29, 8, -28); ctx.closePath();
    fillStrokePath(ctx, makeLinGrad(ctx, 10, -44, 28, -16, [[0, '#852644'], [0.55, '#3b1122'], [1, '#14060d']]), '#ff7a8d', 2.1);
  }
}

function drawUnitStatusBar(ctx, unit, s) {
  const P = VITRAIL_PALETTE, bw = (unit.targeted ? 52 : 40) * s, bh = (unit.targeted ? 9 : 7) * s;
  const bx = -bw * 0.5, by = 11 * s;

  ctx.save();
  ctx.fillStyle = 'rgba(8, 10, 16, 0.96)'; ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
  ctx.strokeStyle = unit.targeted ? P.goldBright : unit.active ? P.gold : '#44516e';
  ctx.lineWidth = unit.targeted ? 1.8 : 1.3; ctx.strokeRect(bx - 2, by - 2, bw + 4, bh + 4);

  const hpRatio = Math.max(0, Math.min(1, unit.hp / unit.maxHp)), fillW = bw * hpRatio;
  ctx.fillStyle = unit.team === 'player' ? '#49b898' : '#df3f50'; ctx.fillRect(bx, by, fillW, bh);

  if (unit.previewDmg && unit.previewDmg > 0) {
    const dmgW = bw * Math.min(hpRatio, unit.previewDmg / unit.maxHp), dmgX = bx + fillW - dmgW;
    ctx.save(); ctx.beginPath(); ctx.rect(dmgX, by, dmgW, bh); ctx.clip();
    ctx.fillStyle = '#ffe285'; ctx.fillRect(dmgX, by, dmgW, bh);
    ctx.strokeStyle = '#c41f35'; ctx.lineWidth = 2.2;
    for (let sx = dmgX - bh; sx < dmgX + dmgW + bh; sx += 6.5) {
      ctx.beginPath(); ctx.moveTo(sx, by + bh); ctx.lineTo(sx + bh, by); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.strokeRect(dmgX, by, dmgW, bh);

    if (unit.previewDmg >= unit.hp) {
      ctx.fillStyle = 'rgba(130, 18, 34, 0.94)'; ctx.fillRect(-26 * s, by + bh + 4, 52 * s, 14 * s);
      ctx.strokeStyle = '#ff9aa7'; ctx.lineWidth = 1.1; ctx.strokeRect(-26 * s, by + bh + 4, 52 * s, 14 * s);
      ctx.textBaseline = 'top';
      drawText(ctx, 'LETHAL', 0, by + bh + 5.5, `bold ${Math.round(10.5 * s)}px ${FONT_UI}`, '#fff5f7', 'center');
    }
  }

  ctx.fillStyle = 'rgba(8, 10, 16, 0.58)';
  const segs = Math.max(3, Math.round(unit.maxHp / 4));
  for (let i = 1; i < segs; i++) ctx.fillRect(bx + (bw * i) / segs, by, 1, bh);

  if (unit.cover) {
    const sx = bx + bw + 8 * s, sy = by + bh * 0.5;
    traceScaledPoly(ctx, 1, [sx,sy-5*s, sx+4.5*s,sy-3*s, sx+3.5*s,sy+2.5*s, sx,sy+5*s, sx-3.5*s,sy+2.5*s, sx-4.5*s,sy-3*s]);
    fillStrokePath(ctx, unit.team === 'player' ? P.gold : '#c8b4d6', P.leadCameDark, 1.2);
  }
  ctx.restore();
}

function drawClassMedallionIcon(ctx, cls, team, cx, cy, r) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = team === 'player' ? '#ffebb3' : '#ff8c9a';
  ctx.fillStyle = team === 'player' ? '#f7c45f' : '#df3f50';
  ctx.lineWidth = 1.9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  if (cls === 'arbalest' || cls === 'leadbow') {
    ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.45); ctx.lineTo(r * 0.55, -r * 0.45); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.15, -r * 0.15, r * 0.55, -Math.PI * 0.85, Math.PI * 0.35); ctx.stroke();
  } else if (cls === 'thurifer') {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.68);
      else ctx.lineTo(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.68);
    }
    ctx.closePath(); ctx.fillStyle = '#66c7ae'; ctx.fill(); ctx.stroke();
  } else if (cls === 'ram') {
    traceScaledPoly(ctx, r, [0,-0.62, 0.54,-0.36, 0.44,0.32, 0,0.66, -0.44,0.32, -0.54,-0.36]); ctx.fill(); ctx.stroke();
  } else if (cls === 'halberdier') {
    ctx.beginPath(); ctx.moveTo(-r * 0.35, r * 0.62); ctx.lineTo(r * 0.25, -r * 0.62); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.2, -r * 0.28, r * 0.36, -Math.PI * 0.45, Math.PI * 0.55); ctx.fill();
  } else if (cls === 'sapper') {
    ctx.beginPath(); ctx.moveTo(0, -r * 0.68);
    ctx.bezierCurveTo(r * 0.56, -r * 0.12, r * 0.52, r * 0.56, 0, r * 0.64);
    ctx.bezierCurveTo(-r * 0.52, r * 0.56, -r * 0.56, -r * 0.12, 0, -r * 0.68);
    ctx.closePath(); ctx.fillStyle = '#ff9b4a'; ctx.fill(); ctx.stroke();
  } else if (cls === 'rosewarden') {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34, r * 0.24, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#ffebb3' : '#6cb6ff'; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2); ctx.fillStyle = '#f7c45f'; ctx.fill(); ctx.stroke();
  } else if (cls === 'hulk' || cls === 'bellgolem') {
    traceScaledPoly(ctx, r, [-0.56,0.45, -0.46,-0.52, 0,-0.1, 0.46,-0.52, 0.56,0.45]); ctx.fill(); ctx.stroke();
  } else if (cls === 'blight') {
    traceScaledPoly(ctx, r, [0,-0.68, 0.25,0.15, 0,0.55, -0.25,0.15]); ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.5); ctx.quadraticCurveTo(0, -r * 0.1, r * 0.55, -r * 0.55);
    ctx.moveTo(r * 0.55, r * 0.5); ctx.quadraticCurveTo(0, -r * 0.1, -r * 0.55, -r * 0.55); ctx.stroke();
  }
  ctx.restore();
}
