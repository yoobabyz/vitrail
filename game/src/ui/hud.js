// Hammered-lead & brass stained-glass HUD: Turn Order Ribbon, Goal Plaque, Damage Forecast Card, Action Dock & Content Strip.

function renderCombatHud(ctx, scene, timeSec) {
  drawMissionGoalPlaque(ctx, scene);
  drawTurnOrderRibbon(ctx, scene, timeSec);
  drawWeatherControlPlaque(ctx, scene);
  if (scene.forecast) drawDamageForecastCard(ctx, scene.forecast);
  drawBottomActionDock(ctx, scene);
  drawBottomContentStrip(ctx, scene);
}

function drawMissionGoalPlaque(ctx, scene) {
  const x = 16, y = 10, w = 232, h = 64;
  drawLeadPlaque(ctx, x, y, w, h, { border: VITRAIL_PALETTE.brass });
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.gold;
  ctx.fillText(`${scene.actName}  ·  ${scene.mapName}`, x + 16, y + 11);
  ctx.font = 'bold 16px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster;
  ctx.fillText(`DEFEAT FORCE  ${scene.defeated}/${scene.totalEnemies}`, x + 16, y + 31);

  const pipY = y + 54;
  for (let i = 0; i < scene.totalEnemies; i++) {
    const px = x + 20 + i * 16;
    tracePolygon(ctx, [{ x: px, y: pipY - 4 }, { x: px + 4.5, y: pipY }, { x: px, y: pipY + 4 }, { x: px - 4.5, y: pipY }]);
    ctx.fillStyle = i < scene.defeated ? VITRAIL_PALETTE.gold : 'rgba(223, 63, 80, 0.72)';
    ctx.fill();
  }
  ctx.restore();
}

function drawTurnOrderRibbon(ctx, scene, timeSec) {
  const x = 262, y = 10, w = 756, h = 64;
  drawLeadPlaque(ctx, x, y, w, h, { border: VITRAIL_PALETTE.brass });
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim; ctx.fillText('TURN ORDER', x + 56, y + 21);
  ctx.font = 'bold 18px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillText(`ROUND ${scene.round}`, x + 56, y + 43);

  ctx.strokeStyle = 'rgba(196, 150, 76, 0.35)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x + 112, y + 10); ctx.lineTo(x + 112, y + h - 10); ctx.stroke();

  const list = scene.turnOrder || [], startX = x + 150, spacing = 78;
  for (let i = 0; i < Math.min(8, list.length); i++) {
    const item = list[i], mx = startX + i * spacing, my = y + h * 0.5, isAct = Boolean(item.active), rad = isAct ? 22 : 18;
    if (i > 0) {
      ctx.beginPath(); ctx.moveTo(mx - spacing * 0.5 - 3, my - 4); ctx.lineTo(mx - spacing * 0.5 + 3, my); ctx.lineTo(mx - spacing * 0.5 - 3, my + 4);
      ctx.strokeStyle = 'rgba(247, 196, 95, 0.48)'; ctx.lineWidth = 1.6; ctx.stroke();
    }
    if (isAct) {
      ctx.beginPath(); ctx.arc(mx, my, rad + 5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(247, 196, 95, ${0.24 * (0.78 + 0.22 * Math.sin(timeSec * 4.0))})`; ctx.fill();
    }
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      if (k === 0) ctx.moveTo(mx + Math.cos(a) * rad, my + Math.sin(a) * rad);
      else ctx.lineTo(mx + Math.cos(a) * rad, my + Math.sin(a) * rad);
    }
    ctx.closePath();
    const mGrad = ctx.createRadialGradient(mx - 4, my - 5, 2, mx, my, rad);
    if (item.team === 'player') { mGrad.addColorStop(0, isAct ? '#3f7cc4' : '#254f85'); mGrad.addColorStop(1, '#10213b'); }
    else { mGrad.addColorStop(0, '#6e2334'); mGrad.addColorStop(1, '#260d15'); }
    ctx.fillStyle = mGrad; ctx.fill();
    ctx.strokeStyle = isAct ? VITRAIL_PALETTE.goldBright : item.team === 'player' ? '#7fa7d6' : '#c94c5e';
    ctx.lineWidth = isAct ? 2.4 : 1.5; ctx.stroke();
    drawClassMedallionIcon(ctx, item.cls, item.team, mx, my, rad * 0.65);

    if (isAct) {
      tracePolygon(ctx, [{ x: mx - 6, y: my - rad - 1 }, { x: mx, y: my - rad - 7 }, { x: mx + 6, y: my - rad - 1 }]);
      ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fill();
    }
  }
  ctx.restore();
}

function drawWeatherControlPlaque(ctx, scene) {
  const x = 1032, y = 10, w = 232, h = 64;
  drawLeadPlaque(ctx, x, y, w, h, { border: VITRAIL_PALETTE.brass });
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#66c7ae';
  ctx.fillText(`WEATHER  ·  ${scene.weather.badge}`, x + 16, y + 11);
  ctx.font = '13px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim;
  ctx.fillText('[Z] Undo   [M] SFX   [C] Atlas', x + 16, y + 35);
  ctx.restore();
}

function drawDamageForecastCard(ctx, f) {
  const x = 964, y = 90, w = 300, h = 258;
  drawLeadPlaque(ctx, x, y, w, h, { border: VITRAIL_PALETTE.gold, glow: 'rgba(247, 196, 95, 0.25)' });
  ctx.save();
  ctx.fillStyle = 'rgba(247, 196, 95, 0.13)'; ctx.fillRect(x + 6, y + 6, w - 12, 34);
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright;
  ctx.fillText(`FORECAST  ·  ${f.abilityName}`, x + 16, y + 23);
  ctx.font = '13px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim;
  ctx.fillText(`${f.attackerName}  →  ${f.defenderName}`, x + 16, y + 54);

  const rowY = y + 92;
  ctx.font = 'bold 26px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster; ctx.fillText(`${f.hitPct}%`, x + 16, rowY);
  ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim; ctx.fillText('HIT', x + 18, rowY + 19);

  ctx.strokeStyle = 'rgba(196, 150, 76, 0.3)';
  ctx.beginPath(); ctx.moveTo(x + 86, rowY - 14); ctx.lineTo(x + 86, rowY + 22); ctx.stroke();

  ctx.font = 'bold 24px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillText(`${f.baseDmg} → ${f.finalDmg}`, x + 98, rowY);
  ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.gold; ctx.fillText('DAMAGE', x + 100, rowY + 19);

  if (f.lethal) {
    drawLeadPlaque(ctx, x + 210, rowY - 14, 76, 28, { cut: 5, fillTop: '#a82233', fillBot: '#61121d', border: '#ff8a97' });
    ctx.textAlign = 'center'; ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#fff3f5'; ctx.fillText('LETHAL', x + 248, rowY);
  }

  let my = y + 134;
  for (const mod of f.modifiers) {
    ctx.textAlign = 'left'; ctx.font = '13px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim; ctx.fillText(mod.label, x + 16, my);
    ctx.textAlign = 'right'; ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = mod.tone === 'gold' ? VITRAIL_PALETTE.goldBright : mod.tone === 'verdigris' ? '#66c7ae' : VITRAIL_PALETTE.alabaster;
    ctx.fillText(mod.value, x + w - 16, my);
    my += 21;
  }

  const riskY = y + h - 38;
  ctx.fillStyle = 'rgba(223, 63, 80, 0.22)'; ctx.fillRect(x + 10, riskY, w - 20, 28);
  ctx.strokeStyle = 'rgba(255, 112, 127, 0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x + 10, riskY, w - 20, 28);
  ctx.textAlign = 'center'; ctx.font = 'bold 11.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#ffc2c9';
  ctx.fillText(`⚠ ${f.riskText || 'Position for High Ground & Prism Bounce'}`, x + w * 0.5, riskY + 14.5);
  ctx.restore();
}

function drawBottomActionDock(ctx, scene) {
  const x = 16, y = 614, w = 1248, h = 72;
  drawLeadPlaque(ctx, x, y, w, h, { border: VITRAIL_PALETTE.brass });
  const activeUnit = (scene.units || []).find((u) => u.id === scene.selectedUnitId) || scene.units[0];
  const clsData = WARDEN_CLASSES[activeUnit.cls] || WARDEN_CLASSES.arbalest;

  ctx.save();
  const px = x + 42, py = y + h * 0.5;
  ctx.beginPath(); ctx.arc(px, py, 24, 0, Math.PI * 2); ctx.fillStyle = '#1b3e6e'; ctx.fill();
  ctx.strokeStyle = VITRAIL_PALETTE.gold; ctx.lineWidth = 2.2; ctx.stroke();
  drawClassMedallionIcon(ctx, activeUnit.cls, 'player', px, py, 16);

  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.font = 'bold 16px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster; ctx.fillText(clsData.name.toUpperCase(), x + 78, y + 12);
  ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#66c7ae'; ctx.fillText(`HP ${activeUnit.hp}/${activeUnit.maxHp}`, x + 78, y + 38);
  ctx.fillStyle = VITRAIL_PALETTE.goldBright; ctx.fillText(`AP ${'◆'.repeat(activeUnit.ap)}${'◇'.repeat(Math.max(0, activeUnit.maxAp - activeUnit.ap))}`, x + 156, y + 38);
  ctx.fillStyle = VITRAIL_PALETTE.alabasterDim; ctx.fillText(`MOV ${clsData.move}  RNG ${clsData.range}`, x + 220, y + 38);

  const abStartX = x + 336, abW = 148, abGap = 10;
  clsData.abilities.forEach((ab, idx) => {
    const ax = abStartX + idx * (abW + abGap), ay = y + 10, isSel = idx === scene.selectedAbilityIdx;
    drawLeadPlaque(ctx, ax, ay, abW, 52, {
      cut: 6,
      fillTop: isSel ? 'rgba(66, 54, 28, 0.96)' : 'rgba(22, 30, 46, 0.92)',
      fillBot: isSel ? 'rgba(34, 24, 12, 0.98)' : 'rgba(13, 18, 29, 0.95)',
      border: isSel ? VITRAIL_PALETTE.goldBright : '#536280',
      glow: isSel ? 'rgba(247, 196, 95, 0.45)' : null,
    });
    ctx.fillStyle = isSel ? VITRAIL_PALETTE.goldBright : '#36425c'; ctx.fillRect(ax + 8, ay + 8, 20, 18);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = isSel ? '#121520' : VITRAIL_PALETTE.alabaster; ctx.fillText(ab.key, ax + 18, ay + 17);

    ctx.textAlign = 'left'; ctx.font = 'bold 13.5px Georgia, serif';
    ctx.fillStyle = isSel ? VITRAIL_PALETTE.goldBright : VITRAIL_PALETTE.alabaster; ctx.fillText(ab.name, ax + 34, ay + 18);
    ctx.font = '11.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = ab.refract ? '#66c7ae' : VITRAIL_PALETTE.alabasterDim;
    ctx.fillText(ab.refract ? `DMG ${ab.dmg} · REFRACT` : ab.dmg > 0 ? `DMG ${ab.dmg} · RNG ${ab.range}` : 'SUPPORT', ax + 10, ay + 39);
  });

  const etX = abStartX + 3 * (abW + abGap) + 4;
  drawLeadPlaque(ctx, etX, y + 10, 118, 52, { cut: 6, fillTop: 'rgba(39, 76, 67, 0.94)', fillBot: 'rgba(18, 41, 36, 0.96)', border: '#66c7ae' });
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 13px Georgia, serif'; ctx.fillStyle = VITRAIL_PALETTE.alabaster; ctx.fillText('END TURN', etX + 59, y + 27);
  ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = '#8de0c8'; ctx.fillText('[SPACE]', etX + 59, y + 45);

  const logX = etX + 132;
  ctx.strokeStyle = 'rgba(196, 150, 76, 0.28)';
  ctx.beginPath(); ctx.moveTo(logX - 10, y + 12); ctx.lineTo(logX - 10, y + h - 12); ctx.stroke();

  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  for (let i = 0; i < Math.min(2, (scene.combatLog || []).length); i++) {
    const entry = scene.combatLog[i], ly = y + 23 + i * 24;
    ctx.font = 'bold 11px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = entry.tone === 'carmine' ? '#ff8a97' : VITRAIL_PALETTE.goldBright;
    ctx.fillText(`[${entry.tag}]`, logX, ly);
    ctx.font = '12px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim;
    ctx.fillText(entry.text, logX + 66, ly);
  }
  ctx.restore();
}

function drawBottomContentStrip(ctx, scene) {
  ctx.save();
  ctx.fillStyle = 'rgba(8, 10, 16, 0.96)'; ctx.fillRect(0, 690, 1280, 30);
  ctx.strokeStyle = 'rgba(196, 150, 76, 0.48)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, 690.5); ctx.lineTo(1280, 690.5); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 12.5px "Segoe UI", system-ui, sans-serif'; ctx.fillStyle = VITRAIL_PALETTE.alabasterDim;
  ctx.fillText(`VITRAIL  •  ${scene.actName}: MAP ${scene.mapIndex}/${scene.mapTotal}  •  6 CLASSES  •  18 ABILITIES  •  4 WEATHERS  •  4 OBJECTIVES  •  3 DOCTRINES  •  CLICK MOVE/AIM  •  [1-3] SKILLS  •  [SPACE] END TURN`, 640, 706);
  ctx.restore();
}
