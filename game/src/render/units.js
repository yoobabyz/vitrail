// Sculpted leaded-glass & bronze Gothic figurines for all 6 Warden classes, 6 Obsidian enemies, HP previews, and Enemy Intent badges.

function traceScaledPoly(ctx, s, coords, close) {
  ctx.beginPath(); ctx.moveTo(coords[0] * s, coords[1] * s);
  for (let i = 2; i < coords.length; i += 2) ctx.lineTo(coords[i] * s, coords[i + 1] * s);
  if (close !== false) ctx.closePath();
}

function fillPolyPart(ctx, s, coords, fill, stroke, lw) {
  traceScaledPoly(ctx, s, coords, true);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = (lw || 1.9) * s; ctx.stroke(); }
}

function renderUnitFigure(ctx, unit, cx, cy, tile, cam, timeSec) {
  const P = VITRAIL_PALETTE, s = (cam ? cam.zoom : 1) * (unit.cls === 'bellgolem' ? 1.28 : 1.10);
  const bob = Math.sin(timeSec * 2.2 + unit.col * 1.1 + unit.row * 0.7) * 1.1 * s, isPlayer = unit.team === 'player';

  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(4, 6, 12, 0.68)';
  ctx.beginPath(); ctx.ellipse(8 * s, 4 * s, 23 * s, 11 * s, 0.16, 0, Math.PI * 2); ctx.fill();

  if (unit.active) {
    const pulse = 0.82 + 0.18 * Math.sin(timeSec * 4.0);
    ctx.fillStyle = makeRadGrad(ctx, 0, 0, 5 * s, 0, 0, 38 * s, [[0, `rgba(255, 224, 124, ${0.52 * pulse})`], [0.55, `rgba(247, 196, 95, ${0.22 * pulse})`], [1, 'rgba(247, 196, 95, 0)']]);
    ctx.beginPath(); ctx.ellipse(0, s, 38 * s, 19 * s, 0, 0, Math.PI * 2); ctx.fill();
  }

  ctx.beginPath(); ctx.ellipse(0, 2 * s, 17.5 * s, 8.8 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = makeLinGrad(ctx, -16 * s, -4 * s, 16 * s, 8 * s, isPlayer ? [[0, '#ffe49e'], [0.45, '#a87228'], [1, '#26180a']] : [[0, '#854666'], [0.48, '#2d1629'], [1, '#0c060e']]);
  ctx.fill(); ctx.strokeStyle = unit.active ? P.goldBright : P.leadCame; ctx.lineWidth = (unit.active ? 2.3 : 1.8) * s; ctx.stroke();

  ctx.save(); ctx.translate(0, bob);
  if (unit.facing < 0) ctx.scale(-1, 1);
  if (isPlayer) drawWardenFigurine(ctx, unit, s, timeSec); else drawObsidianFigurine(ctx, unit, s, timeSec);
  ctx.restore();

  drawUnitStatusBar(ctx, unit, s);
  if (!isPlayer && unit.intent) drawEnemyIntentBadge(ctx, unit, s, timeSec);
  ctx.restore();
}

function drawWardenFigurine(ctx, unit, s, timeSec) {
  const P = VITRAIL_PALETTE, lead = P.leadCame;
  const bronze = makeLinGrad(ctx, -14 * s, -68 * s, 16 * s, 0, [[0, '#fff2c2'], [0.30, '#dba04e'], [0.68, '#754c1e'], [1, '#26170a']]);
  const cobalt = makeLinGrad(ctx, -18 * s, -52 * s, 14 * s, 2 * s, [[0, '#88ccff'], [0.42, '#347cd0'], [1, '#12294d']]);
  const verdigris = makeLinGrad(ctx, -16 * s, -52 * s, 14 * s, 2 * s, [[0, '#96f2d8'], [0.46, '#328c78'], [1, '#0e3029']]);
  const amber = makeLinGrad(ctx, -16 * s, -52 * s, 14 * s, 2 * s, [[0, '#fff0b8'], [0.42, '#f08a38'], [1, '#6b2a12']]);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  if (unit.cls === 'arbalest') {
    ctx.beginPath(); ctx.moveTo(-3 * s, -48 * s); ctx.bezierCurveTo(-22 * s, -43 * s, -32 * s, -22 * s, -25 * s, -2 * s);
    ctx.quadraticCurveTo(-13 * s, -6 * s, -5 * s, -17 * s); ctx.closePath();
    ctx.fillStyle = cobalt; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 2 * s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-10 * s, -41 * s); ctx.quadraticCurveTo(-20 * s, -26 * s, -17 * s, -6 * s);
    ctx.strokeStyle = 'rgba(255, 240, 198, 0.45)'; ctx.lineWidth = 1.2 * s; ctx.stroke();

    fillPolyPart(ctx, s, [-8,-22, -14,-8, -11,3, -4,3, -5,-10, 1,-16, 8,-8, 10,3, 16,2, 14,-11, 5,-23], bronze, lead, 1.9);
    fillPolyPart(ctx, s, [-10,-23, -12,-43, 0,-49, 11,-42, 7,-23], bronze, lead, 1.9);
    fillPolyPart(ctx, s, [-2,-42, 3,-36, -1,-29, -5,-36], cobalt, lead, 1.2);

    ctx.beginPath(); ctx.moveTo(-8 * s, -47 * s); ctx.bezierCurveTo(-12 * s, -58 * s, -4 * s, -68 * s, 5 * s, -65 * s);
    ctx.quadraticCurveTo(12 * s, -60 * s, 9 * s, -47 * s); ctx.closePath(); ctx.fillStyle = cobalt; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 1.9 * s; ctx.stroke();
    fillPolyPart(ctx, s, [0,-59, 9,-56, 8,-48, 0,-49], '#1e1612', lead, 1.2);
    ctx.fillStyle = '#fff5cc'; ctx.fillRect(2 * s, -55.5 * s, 6 * s, 2.3 * s);

    fillPolyPart(ctx, s, [-13,-42, -4,-51, 5,-43, 13,-37, 9,-31, -6,-34], bronze, lead, 1.8);
    ctx.beginPath(); ctx.moveTo(20 * s, -37 * s); ctx.bezierCurveTo(27 * s, -57 * s, 16 * s, -71 * s, 6 * s, -66 * s);
    ctx.bezierCurveTo(15 * s, -57 * s, 16 * s, -47 * s, 16 * s, -37 * s); ctx.bezierCurveTo(16 * s, -27 * s, 14 * s, -19 * s, 8 * s, -13 * s);
    ctx.bezierCurveTo(18 * s, -14 * s, 26 * s, -24 * s, 22 * s, -36 * s); ctx.closePath(); ctx.fillStyle = cobalt; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 1.9 * s; ctx.stroke();
    traceScaledPoly(ctx, s, [11,-62, 4,-36, 11,-15], false); ctx.strokeStyle = 'rgba(255, 240, 190, 0.88)'; ctx.lineWidth = 1.3 * s; ctx.stroke();
    traceScaledPoly(ctx, s, [-1,-36, 30,-40], false); ctx.strokeStyle = lead; ctx.lineWidth = 4.6 * s; ctx.stroke();
    ctx.strokeStyle = P.goldBright; ctx.lineWidth = 2.5 * s; ctx.stroke();
  } else if (unit.cls === 'thurifer') {
    ctx.beginPath(); ctx.moveTo(-15 * s, 3 * s); ctx.bezierCurveTo(-16 * s, -15 * s, -13 * s, -33 * s, -10 * s, -47 * s); ctx.lineTo(9 * s, -47 * s);
    ctx.bezierCurveTo(13 * s, -30 * s, 15 * s, -14 * s, 14 * s, 3 * s); ctx.quadraticCurveTo(0, 6 * s, -15 * s, 3 * s); ctx.closePath();
    ctx.fillStyle = verdigris; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 2 * s; ctx.stroke();
    fillPolyPart(ctx, s, [-4.5,-46, 4.5,-46, 5.5,2, 0,5, -5.5,2], bronze, lead, 1.5);
    fillPolyPart(ctx, s, [-14,-42, 0,-52, 14,-42, 10,-35, -10,-35], bronze, lead, 1.8);
    fillPolyPart(ctx, s, [-7,-48, -8,-60, 0,-75, 8,-60, 7,-48], bronze, lead, 1.9);
    fillPolyPart(ctx, s, [0,-71, 3,-61, 0,-54, -3,-61], '#9cf5de', lead, 1.1);
    ctx.fillStyle = '#d4fff2'; ctx.fillRect(-3.5 * s, -54 * s, 7 * s, 2.4 * s);

    ctx.beginPath(); ctx.moveTo(-12 * s, -39 * s); ctx.lineTo(-22 * s, -32 * s); ctx.quadraticCurveTo(-25 * s, -22 * s, -21 * s, -14 * s);
    ctx.strokeStyle = P.gold; ctx.lineWidth = 1.9 * s; ctx.stroke();
    fillPolyPart(ctx, s, [-21,-19, -15.5,-11, -21,-4, -26.5,-11], amber, lead, 1.5);

    traceScaledPoly(ctx, s, [8,-39, 17,-46], false); ctx.strokeStyle = bronze; ctx.lineWidth = 4.4 * s; ctx.stroke();
    const pulse = 0.84 + 0.16 * Math.sin(timeSec * 4.5), px = 17 * s, py = -48 * s, pr = 17.5 * s;
    ctx.save(); ctx.shadowColor = '#f7c45f'; ctx.shadowBlur = 18 * pulse;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; const hx = px + Math.cos(a) * pr * 0.74, hy = py + Math.sin(a) * pr; if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy); }
    ctx.closePath();
    ctx.fillStyle = makeLinGrad(ctx, px - pr, py - pr, px + pr, py + pr, [[0, '#ffffff'], [0.42, '#78ebd0'], [1, '#2666b0']]);
    ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = P.goldBright; ctx.lineWidth = 2.3 * s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px, py - pr); ctx.lineTo(px, py + pr); ctx.moveTo(px - pr * 0.64, py - pr * 0.48); ctx.lineTo(px + pr * 0.64, py + pr * 0.48);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)'; ctx.lineWidth = 1.1 * s; ctx.stroke(); ctx.restore();
  } else if (unit.cls === 'ram') {
    traceScaledPoly(ctx, s, [-6,-34, -26,-59], false); ctx.strokeStyle = '#e0aa56'; ctx.lineWidth = 4 * s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-34 * s, -55 * s); ctx.bezierCurveTo(-33 * s, -70 * s, -17 * s, -74 * s, -14 * s, -60 * s); ctx.lineTo(-22 * s, -49 * s); ctx.closePath();
    ctx.fillStyle = bronze; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 2 * s; ctx.stroke();

    fillPolyPart(ctx, s, [-15,3, -17,-29, -20,-47, -5,-56, 11,-46, 11,3], bronze, lead, 2);
    fillPolyPart(ctx, s, [-10,-48, -11,-63, 0,-70, 9,-60, 9,-48], bronze, lead, 1.9);
    ctx.fillStyle = '#fff3c4'; ctx.fillRect(-1 * s, -56 * s, 7.5 * s, 2.6 * s);

    ctx.beginPath(); ctx.moveTo(0, -51 * s); ctx.quadraticCurveTo(15 * s, -60 * s, 25 * s, -45 * s);
    ctx.bezierCurveTo(27 * s, -24 * s, 23 * s, -5 * s, 12 * s, 5 * s); ctx.bezierCurveTo(1 * s, -3 * s, -2 * s, -26 * s, 0, -51 * s); ctx.closePath();
    ctx.fillStyle = cobalt; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 2.6 * s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12 * s, -51 * s); ctx.lineTo(12 * s, 0); ctx.moveTo(2 * s, -29 * s); ctx.lineTo(23 * s, -29 * s);
    ctx.strokeStyle = P.goldBright; ctx.lineWidth = 2.5 * s; ctx.stroke();
    ctx.beginPath(); ctx.arc(12 * s, -29 * s, 5 * s, 0, Math.PI * 2); ctx.fillStyle = P.goldBright; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 1.2 * s; ctx.stroke();
  } else if (unit.cls === 'sapper') {
    // Gothic Glassblower Sapper: glowing molten furnace crucible pack, pointed hood + brass visor slit, blazing blowpipe
    ctx.save(); ctx.shadowColor = '#ff8a38'; ctx.shadowBlur = 12 * s;
    fillPolyPart(ctx, s, [-21,-20, -24,-46, -11,-50, -9,-19], amber, lead, 2); ctx.restore();
    fillPolyPart(ctx, s, [-20,-43, -13,-43, -13,-30, -20,-30], '#fff3c4', lead, 1.1);
    fillPolyPart(ctx, s, [-11,3, -10,-19, 1,-19, 4,3, 11,3, 9,-22, -11,-22, -15,2], bronze, lead, 1.9);
    fillPolyPart(ctx, s, [-11,-18, -13,-44, 10,-44, 8,-18], '#6e3a20', lead, 1.9);
    fillPolyPart(ctx, s, [-14,-41, 0,-50, 12,-41, 9,-34, -10,-34], bronze, lead, 1.8);
    // Pointed Gothic Glazier Hood & glowing amber visor slit
    fillPolyPart(ctx, s, [-9,-47, -12,-58, -1,-69, 10,-58, 9,-47], bronze, lead, 1.9);
    fillPolyPart(ctx, s, [0,-59, 9,-56, 8,-49, 0,-50], '#241510', lead, 1.1);
    ctx.fillStyle = '#ffe082'; ctx.fillRect(1.5 * s, -55.5 * s, 6.5 * s, 2.5 * s);
    // Brass glazier blowpipe with blazing molten glass orb
    traceScaledPoly(ctx, s, [-3,-33, 28,-54], false); ctx.strokeStyle = lead; ctx.lineWidth = 4.6 * s; ctx.stroke();
    ctx.strokeStyle = '#ecc278'; ctx.lineWidth = 2.4 * s; ctx.stroke();
    ctx.save(); ctx.shadowColor = '#ff7b36'; ctx.shadowBlur = 16 * s;
    ctx.fillStyle = makeRadGrad(ctx, 29 * s, -56 * s, s, 29 * s, -56 * s, 10 * s, [[0, '#ffffff'], [0.45, '#ffd468'], [1, '#df4826']]);
    ctx.beginPath(); ctx.arc(29 * s, -56 * s, 9 * s, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  } else if (unit.cls === 'rosewarden') {
    ctx.save(); ctx.translate(0, -58 * s); ctx.strokeStyle = P.goldBright; ctx.lineWidth = 1.8 * s;
    ctx.beginPath(); ctx.arc(0, 0, 15 * s, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * 10 * s, Math.sin(a) * 10 * s, 4.2 * s, 0, Math.PI * 2); ctx.fillStyle = i % 2 === 0 ? '#66b2ff' : '#ffd878'; ctx.fill(); }
    ctx.restore();
    fillPolyPart(ctx, s, [-14,3, -17,-44, 12,-44, 15,3], cobalt, lead, 2);
    fillPolyPart(ctx, s, [-5,-44, 5,-44, 7,3, -7,3], bronze, lead, 1.5);
    fillPolyPart(ctx, s, [-7,-47, -8,-62, 0,-70, 8,-62, 7,-47], bronze, lead, 1.9);
    ctx.fillStyle = '#fff5cc'; ctx.fillRect(-1 * s, -56 * s, 7 * s, 2.4 * s);
    traceScaledPoly(ctx, s, [12,2, 22,-78], false); ctx.strokeStyle = P.goldBright; ctx.lineWidth = 3 * s; ctx.stroke();
    fillPolyPart(ctx, s, [22,-88, 28,-70, 22,-64, 16,-70], '#80ebd0', lead, 1.6);
  } else {
    ctx.beginPath(); ctx.moveTo(17 * s, -52 * s); ctx.bezierCurveTo(28 * s, -50 * s, 31 * s, -40 * s, 25 * s, -34 * s);
    ctx.quadraticCurveTo(21 * s, -42 * s, 16 * s, -44 * s); ctx.closePath(); ctx.fillStyle = '#f7c45f'; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 1.4 * s; ctx.stroke();
    traceScaledPoly(ctx, s, [11,2, 18,-80], false); ctx.strokeStyle = '#ecc278'; ctx.lineWidth = 3.1 * s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(18 * s, -80 * s); ctx.lineTo(22 * s, -88 * s); ctx.bezierCurveTo(34 * s, -73 * s, 33 * s, -54 * s, 16 * s, -49 * s);
    ctx.bezierCurveTo(22 * s, -58 * s, 21 * s, -69 * s, 16 * s, -75 * s); ctx.closePath(); ctx.fillStyle = '#fff5d4'; ctx.fill(); ctx.strokeStyle = lead; ctx.lineWidth = 1.9 * s; ctx.stroke();

    fillPolyPart(ctx, s, [-10,3, -8,-16, 0,-18, 4,3, 10,3, 8,-22, -10,-22, -15,2], bronze, lead, 1.9);
    fillPolyPart(ctx, s, [-10,-18, -12,-45, 10,-45, 8,-18], cobalt, lead, 1.9);
    fillPolyPart(ctx, s, [-15,-42, 0,-52, 14,-41, 10,-34, -11,-34], bronze, lead, 1.8);
    ctx.beginPath(); ctx.moveTo(-6 * s, -47 * s); ctx.bezierCurveTo(-9 * s, -60 * s, 0, -69 * s, 8 * s, -61 * s); ctx.lineTo(8 * s, -48 * s); ctx.closePath(); ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff5cc'; ctx.fillRect(0, -56 * s, 6.8 * s, 2.3 * s);
  }
  ctx.beginPath(); ctx.moveTo(-9 * s, -49 * s); ctx.quadraticCurveTo(-5 * s, -61 * s, 2 * s, -64 * s);
  ctx.strokeStyle = 'rgba(255, 248, 216, 0.78)'; ctx.lineWidth = 1.5 * s; ctx.stroke();
}

function drawObsidianFigurine(ctx, unit, s, timeSec) {
  const obsLight = makeLinGrad(ctx, -18 * s, -72 * s, 18 * s, 2 * s, [[0, '#a6648c'], [0.28, '#4e2a4d'], [0.68, '#23132b'], [1, '#0d0712']]);
  const facet = makeLinGrad(ctx, -14 * s, -62 * s, 6 * s, -16 * s, [[0, '#c77aa6'], [0.5, '#66345c'], [1, '#29142e']]);
  const pulse = 0.84 + 0.16 * Math.sin(timeSec * 3.8 + unit.col), redRim = `rgba(255, 96, 118, ${0.96 * pulse})`, dark = '#08050c';
  ctx.lineJoin = 'miter';

  if (unit.cls === 'hulk' || unit.cls === 'bellgolem') {
    fillPolyPart(ctx, s, [-16,3, -14,-22, 0,-18, 6,3, 15,3, 13,-24, -16,-24], obsLight, dark, 2.1);
    fillPolyPart(ctx, s, [-19,-22, -25,-46, -14,-55, -22,-72, -6,-58, 3,-59, 14,-70, 15,-51, 23,-42, 15,-20], obsLight, dark, 2.1);
    fillPolyPart(ctx, s, [-15,-26, -18,-44, -4,-51, -1,-24], facet, dark, 1.3);
    if (unit.cls === 'bellgolem') fillPolyPart(ctx, s, [-12,-58, -9,-78, 0,-84, 9,-78, 12,-58], '#b87a3e', dark, 1.8);
    ctx.strokeStyle = redRim; ctx.lineWidth = 2.6 * s;
    ctx.beginPath(); ctx.moveTo(-9 * s, -45 * s); ctx.lineTo(5 * s, -42 * s); ctx.moveTo(-8 * s, -36 * s); ctx.lineTo(5 * s, -33 * s); ctx.moveTo(-5 * s, -28 * s); ctx.lineTo(4 * s, -26 * s); ctx.stroke();
    ctx.fillStyle = '#ff9aa8'; ctx.fillRect(-5 * s, -54 * s, 4 * s, 2.4 * s); ctx.fillRect(2 * s, -54 * s, 4 * s, 2.4 * s);
    traceScaledPoly(ctx, s, [-19,-22, -25,-46, -14,-55, -22,-72, -6,-58, 3,-59, 14,-70], false); ctx.strokeStyle = redRim; ctx.lineWidth = 2.3 * s; ctx.stroke();
    fillPolyPart(ctx, s, [9,-50, 27,-41, 24,-4, 11,5], '#2e1633', '#ff788a', 2);
    fillPolyPart(ctx, s, [18,-33, 22,-23, 18,-13, 14,-23], '#ff5c72', dark, 1.1);
  } else if (unit.cls === 'leadbow') {
    fillPolyPart(ctx, s, [-11,3, -10,-22, 8,-22, 11,3, 4,3, 1,-12, -5,-12, -6,3], obsLight, dark, 2);
    fillPolyPart(ctx, s, [-15,-20, -17,-46, -5,-54, -11,-70, 6,-62, 11,-48, 12,-21], obsLight, dark, 2);
    fillPolyPart(ctx, s, [-12,-24, -13,-44, -2,-50, -1,-24], facet, dark, 1.2);
    traceScaledPoly(ctx, s, [-15,-20, -17,-46, -5,-54, -11,-70, 6,-62], false); ctx.strokeStyle = redRim; ctx.lineWidth = 2.2 * s; ctx.stroke();
    ctx.fillStyle = '#ff9aa8'; ctx.fillRect(2 * s, -56 * s, 6 * s, 2.6 * s);
    traceScaledPoly(ctx, s, [17,-62, 27,-40, 16,-16], false); ctx.strokeStyle = '#c4546e'; ctx.lineWidth = 3.4 * s; ctx.stroke();
    traceScaledPoly(ctx, s, [3,-40, 31,-40], false); ctx.strokeStyle = '#ff788a'; ctx.lineWidth = 2.6 * s; ctx.stroke();
  } else if (unit.cls === 'blight') {
    fillPolyPart(ctx, s, [-12,-5, -17,-30, -9,-51, -13,-64, 0,-70, 10,-57, 15,-28, 9,-6, 1,-14, -5,-6], obsLight, dark, 2);
    fillPolyPart(ctx, s, [-11,-16, -13,-34, -2,-46, -1,-18], facet, dark, 1.2);
    fillPolyPart(ctx, s, [0,-46, 5,-36, 0,-26, -5,-36], '#ff687c', dark, 1.1);
    for (let i = -1; i <= 1; i++) { const oy = Math.abs(i) * 6; fillPolyPart(ctx, s, [i*13,-83+oy, i*13+4,-71+oy, i*13-4,-71+oy], '#ff788a', dark, 1.1); }
    traceScaledPoly(ctx, s, [-12,-7, -17,-30, -9,-51, -13,-64, 0,-70, 10,-57], false); ctx.strokeStyle = redRim; ctx.lineWidth = 2.2 * s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15 * s, -3 * s); ctx.lineTo(20 * s, -62 * s); ctx.lineTo(27 * s, -76 * s); ctx.moveTo(20 * s, -62 * s); ctx.lineTo(13 * s, -74 * s);
    ctx.strokeStyle = '#d96480'; ctx.lineWidth = 2.8 * s; ctx.stroke();
  } else {
    fillPolyPart(ctx, s, [-14,3, -10,-19, 3,-17, 11,3, 16,2, 10,-22, -12,-24, -18,2], obsLight, dark, 2);
    fillPolyPart(ctx, s, [-13,-22, -19,-43, -24,-56, -8,-49, -5,-64, 5,-55, 12,-44, 10,-22], obsLight, dark, 2);
    fillPolyPart(ctx, s, [-11,-25, -15,-42, -5,-50, -3,-25], facet, dark, 1.2);
    fillPolyPart(ctx, s, [-2,-43, 4.5,-34, -1,-25, -5.5,-34], `rgba(255, 92, 114, ${0.98 * pulse})`, dark, 1.1);
    ctx.fillStyle = '#ffa2ae'; ctx.fillRect(1 * s, -52 * s, 5.5 * s, 2.3 * s);
    traceScaledPoly(ctx, s, [-13,-22, -19,-43, -24,-56, -8,-49, -5,-64, 5,-55, 12,-44], false); ctx.strokeStyle = redRim; ctx.lineWidth = 2.3 * s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8 * s, -35 * s); ctx.bezierCurveTo(25 * s, -48 * s, 32 * s, -29 * s, 23 * s, -15 * s);
    ctx.bezierCurveTo(20 * s, -25 * s, 15 * s, -28 * s, 8 * s, -28 * s); ctx.closePath(); ctx.fillStyle = '#5e1e36'; ctx.fill(); ctx.strokeStyle = '#ff8092'; ctx.lineWidth = 2.2 * s; ctx.stroke();
  }
}

function drawEnemyIntentBadge(ctx, unit, s, timeSec) {
  const intent = unit.intent;
  if (!intent || intent.kind !== 'attack') return;
  // Offset slightly to upper-right shoulder so it never collides with adjacent units' HP bars
  const ix = 24 * s, iy = (unit.cls === 'blight' ? -84 : unit.cls === 'bellgolem' ? -90 : -62) * s;
  const pulse = 0.86 + 0.14 * Math.sin(timeSec * 4.5 + unit.col), w = 42 * s, h = 18 * s;
  ctx.save(); ctx.translate(ix, iy);
  ctx.fillStyle = `rgba(56, 14, 26, ${0.94 * pulse})`; ctx.strokeStyle = '#ff788a'; ctx.lineWidth = 1.4 * s;
  tracePolygon(ctx, [{ x: -w * 0.5 + 4 * s, y: -h * 0.5 }, { x: w * 0.5 - 4 * s, y: -h * 0.5 }, { x: w * 0.5, y: 0 }, { x: w * 0.5 - 4 * s, y: h * 0.5 }, { x: -w * 0.5 + 4 * s, y: h * 0.5 }, { x: -w * 0.5, y: 0 }]);
  ctx.fill(); ctx.stroke();
  ctx.textBaseline = 'middle';
  drawText(ctx, `${intent.ranged ? '➶' : '⚔'} ${intent.dmg}`, 0, 0.5 * s, `bold ${Math.round(10.5 * s)}px ${FONT_UI}`, '#ffe5e9', 'center');
  ctx.restore();
}

function drawUnitStatusBar(ctx, unit, s) {
  const P = VITRAIL_PALETTE, bw = unit.targeted ? 52 * s : 40 * s, bh = unit.targeted ? 9 * s : 7 * s, bx = -bw * 0.5, by = 11 * s;
  ctx.save();
  ctx.fillStyle = 'rgba(8, 10, 16, 0.96)'; ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
  ctx.strokeStyle = unit.targeted ? P.goldBright : unit.active ? P.gold : '#4b5a7a';
  ctx.lineWidth = unit.targeted ? 1.8 : 1.3; ctx.strokeRect(bx - 2, by - 2, bw + 4, bh + 4);

  const hpRatio = Math.max(0, Math.min(1, unit.hp / unit.maxHp)), fillW = bw * hpRatio;
  ctx.fillStyle = unit.team === 'player' ? '#4ec4a2' : '#e64256'; ctx.fillRect(bx, by, fillW, bh);

  if (unit.previewDmg && unit.previewDmg > 0) {
    const dmgRatio = Math.min(hpRatio, unit.previewDmg / unit.maxHp), dmgW = bw * dmgRatio, dmgX = bx + fillW - dmgW;
    ctx.save(); ctx.beginPath(); ctx.rect(dmgX, by, dmgW, bh); ctx.clip();
    ctx.fillStyle = '#ffe48a'; ctx.fillRect(dmgX, by, dmgW, bh);
    ctx.strokeStyle = '#c41f35'; ctx.lineWidth = 2.2;
    for (let sx = dmgX - bh; sx < dmgX + dmgW + bh; sx += 6.5) { ctx.beginPath(); ctx.moveTo(sx, by + bh); ctx.lineTo(sx + bh, by); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.strokeRect(dmgX, by, dmgW, bh);
    if (unit.previewDmg >= unit.hp) {
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(136, 18, 36, 0.96)'; ctx.fillRect(-26 * s, by + bh + 4, 52 * s, 14 * s);
      ctx.strokeStyle = '#ffa0ad'; ctx.lineWidth = 1.1; ctx.strokeRect(-26 * s, by + bh + 4, 52 * s, 14 * s);
      drawText(ctx, 'LETHAL', 0, by + bh + 5.5, `bold ${Math.round(10.5 * s)}px ${FONT_UI}`, '#fff5f7', 'center');
    }
  }
  ctx.fillStyle = 'rgba(8, 10, 16, 0.58)';
  const segs = Math.max(3, Math.round(unit.maxHp / 4));
  for (let i = 1; i < segs; i++) ctx.fillRect(bx + (bw * i) / segs, by, 1, bh);

  if (unit.cover) {
    const sx = bx + bw + 8 * s, sy = by + bh * 0.5;
    fillPolyPart(ctx, 1, [sx,sy-5*s, sx+4.5*s,sy-3*s, sx+3.5*s,sy+2.5*s, sx,sy+5*s, sx-3.5*s,sy+2.5*s, sx-4.5*s,sy-3*s], unit.team === 'player' ? P.gold : '#c8b4d6', P.leadCameDark, 1.2);
  }
  ctx.restore();
}

function drawClassMedallionIcon(ctx, cls, team, cx, cy, r) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = team === 'player' ? '#ffefb8' : '#ff94a2'; ctx.fillStyle = team === 'player' ? '#f7c45f' : '#e64256';
  ctx.lineWidth = 1.9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (cls === 'arbalest' || cls === 'leadbow') {
    ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.45); ctx.lineTo(r * 0.55, -r * 0.45); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.15, -r * 0.15, r * 0.55, -Math.PI * 0.85, Math.PI * 0.35); ctx.stroke();
  } else if (cls === 'thurifer') {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; if (i === 0) ctx.moveTo(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.68); else ctx.lineTo(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.68); }
    ctx.closePath(); ctx.fillStyle = '#66c7ae'; ctx.fill(); ctx.stroke();
  } else if (cls === 'ram') { traceScaledPoly(ctx, r, [0,-0.62, 0.54,-0.36, 0.44,0.32, 0,0.66, -0.44,0.32, -0.54,-0.36]); ctx.fill(); ctx.stroke(); }
  else if (cls === 'halberdier') { ctx.beginPath(); ctx.moveTo(-r * 0.35, r * 0.62); ctx.lineTo(r * 0.25, -r * 0.62); ctx.stroke(); ctx.beginPath(); ctx.arc(r * 0.2, -r * 0.28, r * 0.36, -Math.PI * 0.45, Math.PI * 0.55); ctx.fill(); }
  else if (cls === 'sapper') { ctx.beginPath(); ctx.moveTo(0, -r * 0.68); ctx.bezierCurveTo(r * 0.56, -r * 0.12, r * 0.52, r * 0.56, 0, r * 0.64); ctx.bezierCurveTo(-r * 0.52, r * 0.56, -r * 0.56, -r * 0.12, 0, -r * 0.68); ctx.closePath(); ctx.fillStyle = '#ff9b4a'; ctx.fill(); ctx.stroke(); }
  else if (cls === 'rosewarden') {
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34, r * 0.24, 0, Math.PI * 2); ctx.fillStyle = i % 2 === 0 ? '#ffefb8' : '#6cb6ff'; ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2); ctx.fillStyle = '#f7c45f'; ctx.fill(); ctx.stroke();
  } else if (cls === 'hulk' || cls === 'bellgolem') { traceScaledPoly(ctx, r, [-0.56,0.45, -0.46,-0.52, 0,-0.1, 0.46,-0.52, 0.56,0.45]); ctx.fill(); ctx.stroke(); }
  else if (cls === 'blight') { traceScaledPoly(ctx, r, [0,-0.68, 0.25,0.15, 0,0.55, -0.25,0.15]); ctx.fill(); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.5); ctx.quadraticCurveTo(0, -r * 0.1, r * 0.55, -r * 0.55); ctx.moveTo(r * 0.55, r * 0.5); ctx.quadraticCurveTo(0, -r * 0.1, -r * 0.55, -r * 0.55); ctx.stroke(); }
  ctx.restore();
}
