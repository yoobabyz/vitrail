// Articulated organic Bezier-illustrated sculpted bronze & stained-glass Warden units and red-rimmed Obsidian Reavers.

function traceScaledPoly(ctx, s, coords, close) {
  ctx.beginPath();
  ctx.moveTo(coords[0] * s, coords[1] * s);
  for (let i = 2; i < coords.length; i += 2) ctx.lineTo(coords[i] * s, coords[i + 1] * s);
  if (close !== false) ctx.closePath();
}

function renderUnitFigure(ctx, unit, cx, cy, tile, cam, timeSec) {
  const s = (cam ? cam.zoom : 1) * (unit.cls === 'bellgolem' ? 1.26 : 1.08);
  const bob = Math.sin(timeSec * 2.2 + unit.col * 1.1 + unit.row * 0.7) * 1.1 * s;
  const isPlayer = unit.team === 'player';

  ctx.save();
  ctx.translate(cx, cy);

  // Soft directional cast contact shadow (315 deg key light -> down-right)
  ctx.fillStyle = 'rgba(5, 7, 13, 0.64)';
  ctx.beginPath();
  ctx.ellipse(7 * s, 4 * s, 22 * s, 10.5 * s, 0.16, 0, Math.PI * 2);
  ctx.fill();

  if (unit.active) {
    const pulse = 0.8 + 0.2 * Math.sin(timeSec * 4.0);
    const aura = ctx.createRadialGradient(0, 0, 5 * s, 0, 0, 36 * s);
    aura.addColorStop(0, `rgba(247, 196, 95, ${0.46 * pulse})`);
    aura.addColorStop(0.6, `rgba(247, 196, 95, ${0.18 * pulse})`);
    aura.addColorStop(1, 'rgba(247, 196, 95, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.ellipse(0, 1 * s, 36 * s, 18 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Turned bronze / obsidian pedestal ring
  ctx.beginPath();
  ctx.ellipse(0, 2 * s, 17 * s, 8.5 * s, 0, 0, Math.PI * 2);
  const pg = ctx.createLinearGradient(-16 * s, -4 * s, 16 * s, 8 * s);
  if (isPlayer) {
    pg.addColorStop(0, '#f5d287'); pg.addColorStop(0.5, '#966524'); pg.addColorStop(1, '#291c0d');
  } else {
    pg.addColorStop(0, '#6a3c52'); pg.addColorStop(0.5, '#291724'); pg.addColorStop(1, '#0c070d');
  }
  ctx.fillStyle = pg;
  ctx.fill();
  ctx.strokeStyle = unit.active ? VITRAIL_PALETTE.goldBright : VITRAIL_PALETTE.leadCame;
  ctx.lineWidth = (unit.active ? 2.2 : 1.8) * s;
  ctx.stroke();

  ctx.save();
  ctx.translate(0, bob);
  if (unit.facing < 0) ctx.scale(-1, 1);
  if (isPlayer) drawWardenFigurine(ctx, unit, s, timeSec);
  else drawObsidianFigurine(ctx, unit, s, timeSec);
  ctx.restore();

  drawUnitStatusBar(ctx, unit, s, timeSec);
  ctx.restore();
}

function drawWardenFigurine(ctx, unit, s, timeSec) {
  const bronze = ctx.createLinearGradient(-14 * s, -68 * s, 16 * s, 0);
  bronze.addColorStop(0, '#ffebb3'); bronze.addColorStop(0.32, '#d1984d'); bronze.addColorStop(0.7, '#6b471e'); bronze.addColorStop(1, '#26180a');
  const cobalt = ctx.createLinearGradient(-16 * s, -48 * s, 12 * s, 0);
  cobalt.addColorStop(0, '#6cb6ff'); cobalt.addColorStop(0.5, '#2a66ad'); cobalt.addColorStop(1, '#102747');
  const verdigris = ctx.createLinearGradient(-16 * s, -48 * s, 12 * s, 0);
  verdigris.addColorStop(0, '#78dfc4'); verdigris.addColorStop(0.5, '#2d7d6a'); verdigris.addColorStop(1, '#10322b');

  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = VITRAIL_PALETTE.leadCame;

  if (unit.cls === 'arbalest') {
    ctx.beginPath();
    ctx.moveTo(-4 * s, -47 * s);
    ctx.bezierCurveTo(-20 * s, -42 * s, -29 * s, -22 * s, -23 * s, -4 * s);
    ctx.quadraticCurveTo(-12 * s, -7 * s, -6 * s, -18 * s);
    ctx.closePath();
    ctx.fillStyle = cobalt; ctx.fill(); ctx.lineWidth = 2 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [-7,-22, -13,-9, -11,2, -4,2, -5,-10, 1,-16, 8,-8, 10,2, 16,1, 14,-11, 5,-23]);
    ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-9 * s, -23 * s); ctx.lineTo(-11 * s, -42 * s);
    ctx.quadraticCurveTo(0, -48 * s, 10 * s, -41 * s); ctx.lineTo(6 * s, -23 * s);
    ctx.closePath(); ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-7 * s, -46 * s);
    ctx.bezierCurveTo(-11 * s, -56 * s, -4 * s, -66 * s, 4 * s, -64 * s);
    ctx.quadraticCurveTo(11 * s, -60 * s, 9 * s, -47 * s);
    ctx.quadraticCurveTo(1 * s, -44 * s, -7 * s, -46 * s);
    ctx.closePath(); ctx.fillStyle = cobalt; ctx.fill(); ctx.stroke();

    traceScaledPoly(ctx, s, [0,-58, 8,-55, 7,-48, 0,-49]);
    ctx.fillStyle = '#241b16'; ctx.fill();
    ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillRect(2 * s, -55 * s, 5.5 * s, 2.2 * s);

    ctx.beginPath();
    ctx.moveTo(-12 * s, -41 * s); ctx.quadraticCurveTo(-5 * s, -50 * s, 4 * s, -42 * s);
    ctx.lineTo(12 * s, -36 * s); ctx.lineTo(9 * s, -31 * s); ctx.lineTo(-6 * s, -34 * s);
    ctx.closePath(); ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();

    // Swept twin-wing gothic Prism Crossbow
    ctx.beginPath();
    ctx.moveTo(19 * s, -37 * s);
    ctx.bezierCurveTo(25 * s, -56 * s, 15 * s, -69 * s, 7 * s, -65 * s);
    ctx.bezierCurveTo(14 * s, -57 * s, 15 * s, -47 * s, 15 * s, -37 * s);
    ctx.bezierCurveTo(15 * s, -27 * s, 13 * s, -19 * s, 8 * s, -14 * s);
    ctx.bezierCurveTo(17 * s, -15 * s, 24 * s, -24 * s, 21 * s, -36 * s);
    ctx.closePath(); ctx.fillStyle = cobalt; ctx.fill(); ctx.lineWidth = 1.9 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [11,-61, 5,-36, 11,-16], false);
    ctx.strokeStyle = 'rgba(255, 235, 179, 0.8)'; ctx.lineWidth = 1.2 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [-1,-36, 28,-40], false);
    ctx.strokeStyle = VITRAIL_PALETTE.leadCame; ctx.lineWidth = 4.6 * s; ctx.stroke();
    ctx.strokeStyle = VITRAIL_PALETTE.goldBright; ctx.lineWidth = 2.4 * s; ctx.stroke();
  } else if (unit.cls === 'thurifer') {
    ctx.beginPath();
    ctx.moveTo(-14 * s, 2 * s);
    ctx.bezierCurveTo(-15 * s, -15 * s, -12 * s, -32 * s, -9 * s, -46 * s);
    ctx.lineTo(8 * s, -46 * s);
    ctx.bezierCurveTo(12 * s, -30 * s, 14 * s, -14 * s, 13 * s, 2 * s);
    ctx.quadraticCurveTo(0, 5 * s, -14 * s, 2 * s);
    ctx.closePath(); ctx.fillStyle = verdigris; ctx.fill(); ctx.lineWidth = 2 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [-4,-45, 4,-45, 5,1, 0,4, -5,1]);
    ctx.fillStyle = bronze; ctx.fill(); ctx.lineWidth = 1.5 * s; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-13 * s, -41 * s); ctx.quadraticCurveTo(0, -51 * s, 13 * s, -41 * s);
    ctx.lineTo(9 * s, -35 * s); ctx.lineTo(-9 * s, -35 * s); ctx.closePath();
    ctx.fillStyle = bronze; ctx.fill(); ctx.lineWidth = 1.9 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [-6,-48, -7,-58, 0,-72, 7,-58, 6,-48]);
    ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#9cf5de'; ctx.fillRect(-3 * s, -55 * s, 6 * s, 2.5 * s);

    ctx.beginPath();
    ctx.moveTo(-11 * s, -38 * s); ctx.lineTo(-21 * s, -32 * s);
    ctx.quadraticCurveTo(-24 * s, -22 * s, -21 * s, -14 * s);
    ctx.strokeStyle = VITRAIL_PALETTE.gold; ctx.lineWidth = 1.8 * s; ctx.stroke();
    traceScaledPoly(ctx, s, [-21,-18, -16,-11, -21,-5, -26,-11]);
    ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCame; ctx.lineWidth = 1.5 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [8,-39, 16,-45], false);
    ctx.strokeStyle = bronze; ctx.lineWidth = 4.2 * s; ctx.stroke();

    // Raised hexagonal crystal prism-shield
    const pulse = 0.82 + 0.18 * Math.sin(timeSec * 4.5);
    const px = 16 * s, py = -47 * s, pr = 16.5 * s;
    ctx.save();
    ctx.shadowColor = '#f7c45f'; ctx.shadowBlur = 16 * pulse;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const hx = px + Math.cos(a) * pr * 0.72, hy = py + Math.sin(a) * pr;
      if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    const prismGrad = ctx.createLinearGradient(px - pr, py - pr, px + pr, py + pr);
    prismGrad.addColorStop(0, '#ffffff'); prismGrad.addColorStop(0.45, '#66c7ae'); prismGrad.addColorStop(1, '#255a96');
    ctx.fillStyle = prismGrad; ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = VITRAIL_PALETTE.goldBright; ctx.lineWidth = 2.2 * s; ctx.stroke();
    ctx.restore();
  } else if (unit.cls === 'ram') {
    traceScaledPoly(ctx, s, [-6,-34, -24,-57], false);
    ctx.strokeStyle = '#d1984d'; ctx.lineWidth = 3.8 * s; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-32 * s, -54 * s);
    ctx.bezierCurveTo(-31 * s, -68 * s, -17 * s, -72 * s, -14 * s, -59 * s);
    ctx.lineTo(-21 * s, -48 * s); ctx.closePath();
    ctx.fillStyle = bronze; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCame; ctx.lineWidth = 2 * s; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-14 * s, 2 * s); ctx.lineTo(-16 * s, -28 * s); ctx.lineTo(-19 * s, -46 * s);
    ctx.quadraticCurveTo(-5 * s, -55 * s, 10 * s, -45 * s); ctx.lineTo(10 * s, 2 * s);
    ctx.closePath(); ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-9 * s, -48 * s); ctx.bezierCurveTo(-10 * s, -62 * s, 0, -68 * s, 8 * s, -58 * s);
    ctx.lineTo(8 * s, -47 * s); ctx.closePath(); ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();
    ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillRect(-1 * s, -55 * s, 7 * s, 2.5 * s);

    // Vaulted leaded cobalt tower shield
    ctx.beginPath();
    ctx.moveTo(1 * s, -49 * s); ctx.quadraticCurveTo(15 * s, -58 * s, 24 * s, -44 * s);
    ctx.bezierCurveTo(26 * s, -24 * s, 22 * s, -6 * s, 12 * s, 4 * s);
    ctx.bezierCurveTo(2 * s, -3 * s, -1 * s, -25 * s, 1 * s, -49 * s);
    ctx.closePath(); ctx.fillStyle = cobalt; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCame; ctx.lineWidth = 2.6 * s; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(12 * s, -49 * s); ctx.lineTo(12 * s, -1 * s);
    ctx.moveTo(3 * s, -29 * s); ctx.lineTo(22 * s, -29 * s);
    ctx.strokeStyle = VITRAIL_PALETTE.goldBright; ctx.lineWidth = 2.4 * s; ctx.stroke();
    ctx.beginPath(); ctx.arc(12 * s, -29 * s, 4.2 * s, 0, Math.PI * 2); ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(17 * s, -52 * s);
    ctx.bezierCurveTo(27 * s, -50 * s, 30 * s, -41 * s, 24 * s, -35 * s);
    ctx.quadraticCurveTo(21 * s, -43 * s, 16 * s, -44 * s);
    ctx.closePath(); ctx.fillStyle = unit.cls === 'sapper' ? '#ff9b4a' : '#f7c45f'; ctx.fill(); ctx.lineWidth = 1.4 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [11,2, 18,-79], false);
    ctx.strokeStyle = '#e8bc72'; ctx.lineWidth = 3 * s; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(18 * s, -79 * s); ctx.lineTo(22 * s, -86 * s);
    ctx.bezierCurveTo(33 * s, -72 * s, 32 * s, -54 * s, 16 * s, -49 * s);
    ctx.bezierCurveTo(22 * s, -58 * s, 21 * s, -68 * s, 16 * s, -74 * s);
    ctx.closePath(); ctx.fillStyle = '#fff3cf'; ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCame; ctx.lineWidth = 1.9 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [-10,2, -8,-16, 0,-18, 4,2, 10,2, 8,-22, -10,-22, -15,1]);
    ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();
    traceScaledPoly(ctx, s, [-10,-18, -12,-44, 10,-44, 8,-18]);
    ctx.fillStyle = cobalt; ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-15 * s, -42 * s); ctx.quadraticCurveTo(0, -52 * s, 14 * s, -41 * s);
    ctx.lineTo(10 * s, -34 * s); ctx.lineTo(-11 * s, -34 * s); ctx.closePath();
    ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-6 * s, -47 * s); ctx.bezierCurveTo(-9 * s, -59 * s, 0, -68 * s, 7 * s, -61 * s);
    ctx.lineTo(8 * s, -48 * s); ctx.closePath(); ctx.fillStyle = bronze; ctx.fill(); ctx.stroke();
    ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillRect(0, -56 * s, 6.5 * s, 2.3 * s);
  }

  ctx.beginPath();
  ctx.moveTo(-9 * s, -48 * s); ctx.quadraticCurveTo(-5 * s, -60 * s, 2 * s, -63 * s);
  ctx.strokeStyle = 'rgba(255, 245, 210, 0.72)'; ctx.lineWidth = 1.4 * s; ctx.stroke();
}

function drawObsidianFigurine(ctx, unit, s, timeSec) {
  const obs = ctx.createLinearGradient(-16 * s, -68 * s, 18 * s, 0);
  obs.addColorStop(0, '#784866'); obs.addColorStop(0.32, '#382238'); obs.addColorStop(0.72, '#1b1020'); obs.addColorStop(1, '#0b060e');
  const pulse = 0.84 + 0.16 * Math.sin(timeSec * 3.8 + unit.col);
  const redRim = `rgba(255, 86, 108, ${0.95 * pulse})`;
  ctx.lineJoin = 'miter';
  ctx.strokeStyle = '#07050a';

  if (unit.cls === 'hulk' || unit.cls === 'bellgolem') {
    traceScaledPoly(ctx, s, [-16,2, -14,-22, 0,-18, 6,2, 15,2, 13,-24, -16,-24]);
    ctx.fillStyle = obs; ctx.fill(); ctx.lineWidth = 2.2 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [-18,-22, -24,-45, -14,-54, -21,-70, -6,-57, 3,-58, 13,-68, 14,-51, 22,-42, 15,-20]);
    ctx.fillStyle = obs; ctx.fill(); ctx.stroke();

    ctx.strokeStyle = `rgba(255, 86, 108, ${0.95 * pulse})`; ctx.lineWidth = 2.4 * s;
    ctx.beginPath();
    ctx.moveTo(-8 * s, -44 * s); ctx.lineTo(4 * s, -41 * s);
    ctx.moveTo(-7 * s, -36 * s); ctx.lineTo(5 * s, -33 * s);
    ctx.moveTo(-5 * s, -28 * s); ctx.lineTo(4 * s, -26 * s);
    ctx.stroke();

    ctx.fillStyle = '#ff7b8b'; ctx.fillRect(-5 * s, -53 * s, 4 * s, 2.2 * s); ctx.fillRect(2 * s, -53 * s, 4 * s, 2.2 * s);

    traceScaledPoly(ctx, s, [-18,-22, -24,-45, -14,-54, -21,-70, -6,-57, 3,-58, 13,-68], false);
    ctx.strokeStyle = redRim; ctx.lineWidth = 2.2 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [10,-48, 26,-40, 23,-4, 11,4]);
    ctx.fillStyle = '#241428'; ctx.fill(); ctx.strokeStyle = '#ff6b7c'; ctx.lineWidth = 2.0 * s; ctx.stroke();
  } else if (unit.cls === 'leadbow') {
    traceScaledPoly(ctx, s, [-11,2, -10,-22, 8,-22, 11,2, 4,2, 1,-12, -5,-12, -6,2]);
    ctx.fillStyle = obs; ctx.fill(); ctx.lineWidth = 2 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [-14,-20, -16,-45, -5,-53, -10,-68, 5,-61, 10,-48, 12,-21]);
    ctx.fillStyle = obs; ctx.fill(); ctx.stroke();

    traceScaledPoly(ctx, s, [-14,-20, -16,-45, -5,-53, -10,-68, 5,-61], false);
    ctx.strokeStyle = redRim; ctx.lineWidth = 2.2 * s; ctx.stroke();
    ctx.fillStyle = '#ff7b8b'; ctx.fillRect(2 * s, -55 * s, 5.5 * s, 2.5 * s);

    traceScaledPoly(ctx, s, [17,-60, 26,-39, 16,-17], false);
    ctx.strokeStyle = '#a8445c'; ctx.lineWidth = 3.2 * s; ctx.stroke();
    traceScaledPoly(ctx, s, [3,-39, 29,-39], false);
    ctx.strokeStyle = VITRAIL_PALETTE.carmineBright; ctx.lineWidth = 2.4 * s; ctx.stroke();
  } else if (unit.cls === 'blight') {
    traceScaledPoly(ctx, s, [-12,-5, -16,-29, -9,-50, -12,-62, 0,-68, 9,-56, 14,-27, 9,-6, 1,-14, -5,-6]);
    ctx.fillStyle = obs; ctx.fill(); ctx.lineWidth = 2 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [0,-45, 4,-36, 0,-27, -4,-36]);
    ctx.fillStyle = VITRAIL_PALETTE.carmineBright; ctx.fill();
    for (let i = -1; i <= 1; i++) {
      const oy = Math.abs(i) * 6;
      traceScaledPoly(ctx, s, [i*12,-81+oy, i*12+3.5,-70+oy, i*12-3.5,-70+oy]);
      ctx.fill();
    }
    traceScaledPoly(ctx, s, [-12,-7, -16,-29, -9,-50, -12,-62, 0,-68, 9,-56], false);
    ctx.strokeStyle = redRim; ctx.lineWidth = 2.2 * s; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(15 * s, -3 * s); ctx.lineTo(20 * s, -60 * s); ctx.lineTo(26 * s, -73 * s);
    ctx.moveTo(20 * s, -60 * s); ctx.lineTo(14 * s, -72 * s);
    ctx.strokeStyle = '#c45874'; ctx.lineWidth = 2.6 * s; ctx.stroke();
  } else {
    traceScaledPoly(ctx, s, [-14,2, -10,-19, 3,-17, 11,2, 16,1, 10,-22, -12,-24, -18,1]);
    ctx.fillStyle = obs; ctx.fill(); ctx.lineWidth = 2 * s; ctx.stroke();

    traceScaledPoly(ctx, s, [-12,-22, -18,-42, -22,-54, -8,-48, -5,-62, 4,-54, 11,-44, 9,-22]);
    ctx.fillStyle = obs; ctx.fill(); ctx.stroke();

    traceScaledPoly(ctx, s, [-2,-42, 4,-34, -1,-26, -5,-34]);
    ctx.fillStyle = `rgba(255, 82, 102, ${0.95 * pulse})`; ctx.fill();
    ctx.fillRect(1 * s, -51 * s, 5 * s, 2.2 * s);

    traceScaledPoly(ctx, s, [-12,-22, -18,-42, -22,-54, -8,-48, -5,-62, 4,-54, 11,-44], false);
    ctx.strokeStyle = redRim; ctx.lineWidth = 2.3 * s; ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(8 * s, -34 * s);
    ctx.bezierCurveTo(24 * s, -46 * s, 30 * s, -29 * s, 22 * s, -16 * s);
    ctx.bezierCurveTo(19 * s, -25 * s, 15 * s, -28 * s, 8 * s, -28 * s);
    ctx.closePath(); ctx.fillStyle = '#47182a'; ctx.fill(); ctx.strokeStyle = '#ff788a'; ctx.lineWidth = 2.1 * s; ctx.stroke();
  }
}

function drawUnitStatusBar(ctx, unit, s) {
  const bw = unit.targeted ? 52 * s : 40 * s;
  const bh = unit.targeted ? 9 * s : 7 * s;
  const bx = -bw * 0.5, by = 11 * s;

  ctx.save();
  ctx.fillStyle = 'rgba(8, 10, 16, 0.96)';
  ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
  ctx.strokeStyle = unit.targeted ? VITRAIL_PALETTE.goldBright : unit.active ? VITRAIL_PALETTE.gold : '#44516e';
  ctx.lineWidth = unit.targeted ? 1.8 : 1.3;
  ctx.strokeRect(bx - 2, by - 2, bw + 4, bh + 4);

  const hpRatio = Math.max(0, Math.min(1, unit.hp / unit.maxHp));
  const fillW = bw * hpRatio;
  ctx.fillStyle = unit.team === 'player' ? '#49b898' : '#df3f50';
  ctx.fillRect(bx, by, fillW, bh);

  if (unit.previewDmg && unit.previewDmg > 0) {
    const dmgRatio = Math.min(hpRatio, unit.previewDmg / unit.maxHp);
    const dmgW = bw * dmgRatio;
    const dmgX = bx + fillW - dmgW;
    ctx.save();
    ctx.beginPath(); ctx.rect(dmgX, by, dmgW, bh); ctx.clip();
    ctx.fillStyle = '#ffe285'; ctx.fillRect(dmgX, by, dmgW, bh);
    ctx.strokeStyle = '#c41f35'; ctx.lineWidth = 2.2;
    for (let sx = dmgX - bh; sx < dmgX + dmgW + bh; sx += 6.5) {
      ctx.beginPath(); ctx.moveTo(sx, by + bh); ctx.lineTo(sx + bh, by); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.strokeRect(dmgX, by, dmgW, bh);

    if (unit.previewDmg >= unit.hp) {
      ctx.font = `bold ${Math.round(10.5 * s)}px "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(130, 18, 34, 0.94)'; ctx.fillRect(-26 * s, by + bh + 4, 52 * s, 14 * s);
      ctx.strokeStyle = '#ff9aa7'; ctx.lineWidth = 1.1; ctx.strokeRect(-26 * s, by + bh + 4, 52 * s, 14 * s);
      ctx.fillStyle = '#fff5f7'; ctx.fillText('LETHAL', 0, by + bh + 5.5);
    }
  }

  ctx.fillStyle = 'rgba(8, 10, 16, 0.58)';
  const segs = Math.max(3, Math.round(unit.maxHp / 4));
  for (let i = 1; i < segs; i++) ctx.fillRect(bx + (bw * i) / segs, by, 1, bh);

  if (unit.cover) {
    const sx = bx + bw + 8 * s, sy = by + bh * 0.5;
    traceScaledPoly(ctx, 1, [sx,sy-5*s, sx+4.5*s,sy-3*s, sx+3.5*s,sy+2.5*s, sx,sy+5*s, sx-3.5*s,sy+2.5*s, sx-4.5*s,sy-3*s]);
    ctx.fillStyle = unit.team === 'player' ? VITRAIL_PALETTE.gold : '#c8b4d6';
    ctx.fill(); ctx.strokeStyle = VITRAIL_PALETTE.leadCameDark; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();
}

function drawClassMedallionIcon(ctx, cls, team, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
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
    traceScaledPoly(ctx, r, [0,-0.62, 0.54,-0.36, 0.44,0.32, 0,0.66, -0.44,0.32, -0.54,-0.36]);
    ctx.fill(); ctx.stroke();
  } else if (cls === 'halberdier') {
    ctx.beginPath(); ctx.moveTo(-r * 0.35, r * 0.62); ctx.lineTo(r * 0.25, -r * 0.62); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.2, -r * 0.28, r * 0.36, -Math.PI * 0.45, Math.PI * 0.55); ctx.fill();
  } else if (cls === 'sapper') {
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.68);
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
    traceScaledPoly(ctx, r, [-0.56,0.45, -0.46,-0.52, 0,-0.1, 0.46,-0.52, 0.56,0.45]);
    ctx.fill(); ctx.stroke();
  } else if (cls === 'blight') {
    traceScaledPoly(ctx, r, [0,-0.68, 0.25,0.15, 0,0.55, -0.25,0.15]);
    ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-r * 0.55, r * 0.5); ctx.quadraticCurveTo(0, -r * 0.1, r * 0.55, -r * 0.55);
    ctx.moveTo(r * 0.55, r * 0.5); ctx.quadraticCurveTo(0, -r * 0.1, -r * 0.55, -r * 0.55);
    ctx.stroke();
  }
  ctx.restore();
}
