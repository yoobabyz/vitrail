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
  const P = VITRAIL_PALETTE, x = 16, y = 10, w = 232, h = 64;
  drawLeadPlaque(ctx, x, y, w, h, { border: P.brass });
  ctx.save(); ctx.textBaseline = 'top';
  drawText(ctx, `${scene.actName}  ·  ${scene.mapName}`, x + 16, y + 11, `bold 12px ${FONT_UI}`, P.gold, 'left');
  drawText(ctx, `DEFEAT FORCE  ${scene.defeated}/${scene.totalEnemies}`, x + 16, y + 31, `bold 16px ${FONT_SERIF}`, P.alabaster, 'left');

  const pipY = y + 54;
  for (let i = 0; i < scene.totalEnemies; i++) {
    const px = x + 20 + i * 16;
    tracePolygon(ctx, [{ x: px, y: pipY - 4 }, { x: px + 4.5, y: pipY }, { x: px, y: pipY + 4 }, { x: px - 4.5, y: pipY }]);
    ctx.fillStyle = i < scene.defeated ? P.gold : 'rgba(223, 63, 80, 0.72)';
    ctx.fill();
  }
  ctx.restore();
}

function drawTurnOrderRibbon(ctx, scene, timeSec) {
  const P = VITRAIL_PALETTE, x = 262, y = 10, w = 756, h = 64;
  drawLeadPlaque(ctx, x, y, w, h, { border: P.brass });
  ctx.save(); ctx.textBaseline = 'middle';
  drawText(ctx, 'TURN ORDER', x + 56, y + 21, `bold 11px ${FONT_UI}`, P.alabasterDim, 'center');
  drawText(ctx, `ROUND ${scene.round}`, x + 56, y + 43, `bold 18px ${FONT_SERIF}`, P.goldBright, 'center');

  ctx.strokeStyle = 'rgba(196, 150, 76, 0.35)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x + 112, y + 10); ctx.lineTo(x + 112, y + h - 10); ctx.stroke();

  const list = scene.turnOrder || [], startX = x + 150, spacing = 78;
  for (let i = 0; i < Math.min(8, list.length); i++) {
    const item = list[i], mx = startX + i * spacing, my = y + h * 0.5, isAct = Boolean(item.active), rad = isAct ? 22 : 18;
    if (i > 0) {
      ctx.beginPath();
      ctx.moveTo(mx - spacing * 0.5 - 3, my - 4); ctx.lineTo(mx - spacing * 0.5 + 3, my); ctx.lineTo(mx - spacing * 0.5 - 3, my + 4);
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
    ctx.fillStyle = makeRadGrad(ctx, mx - 4, my - 5, 2, mx, my, rad, item.team === 'player'
      ? [[0, isAct ? '#3f7cc4' : '#254f85'], [1, '#10213b']]
      : [[0, '#6e2334'], [1, '#260d15']]);
    ctx.fill();
    ctx.strokeStyle = isAct ? P.goldBright : item.team === 'player' ? '#7fa7d6' : '#c94c5e';
    ctx.lineWidth = isAct ? 2.4 : 1.5; ctx.stroke();
    drawClassMedallionIcon(ctx, item.cls, item.team, mx, my, rad * 0.65);

    if (isAct) {
      tracePolygon(ctx, [{ x: mx - 6, y: my - rad - 1 }, { x: mx, y: my - rad - 7 }, { x: mx + 6, y: my - rad - 1 }]);
      ctx.fillStyle = P.goldBright; ctx.fill();
    }
  }
  ctx.restore();
}

function drawWeatherControlPlaque(ctx, scene) {
  const P = VITRAIL_PALETTE, x = 1032, y = 10, w = 232, h = 64;
  drawLeadPlaque(ctx, x, y, w, h, { border: P.brass });
  ctx.save(); ctx.textBaseline = 'top';
  drawText(ctx, `WEATHER  ·  ${scene.weather.badge}`, x + 16, y + 11, `bold 12px ${FONT_UI}`, '#66c7ae', 'left');
  drawText(ctx, '[Z] Undo   [M] SFX   [C] Atlas', x + 16, y + 35, `13px ${FONT_UI}`, P.alabasterDim, 'left');
  ctx.restore();
}

function drawDamageForecastCard(ctx, f) {
  const P = VITRAIL_PALETTE, x = 964, y = 90, w = 300, h = 258;
  drawLeadPlaque(ctx, x, y, w, h, { border: P.gold, glow: 'rgba(247, 196, 95, 0.25)' });
  ctx.save();
  ctx.fillStyle = 'rgba(247, 196, 95, 0.13)'; ctx.fillRect(x + 6, y + 6, w - 12, 34);
  ctx.textBaseline = 'middle';
  drawText(ctx, `FORECAST  ·  ${f.abilityName}`, x + 16, y + 23, `bold 13px ${FONT_UI}`, P.goldBright, 'left');
  drawText(ctx, `${f.attackerName}  →  ${f.defenderName}`, x + 16, y + 54, `13px ${FONT_SERIF}`, P.alabasterDim, 'left');

  const rowY = y + 92;
  drawText(ctx, `${f.hitPct}%`, x + 16, rowY, `bold 26px ${FONT_UI}`, P.alabaster, 'left');
  drawText(ctx, 'HIT', x + 18, rowY + 19, `bold 11px ${FONT_UI}`, P.alabasterDim, 'left');

  ctx.strokeStyle = 'rgba(196, 150, 76, 0.3)';
  ctx.beginPath(); ctx.moveTo(x + 86, rowY - 14); ctx.lineTo(x + 86, rowY + 22); ctx.stroke();

  drawText(ctx, `${f.baseDmg} → ${f.finalDmg}`, x + 98, rowY, `bold 24px ${FONT_SERIF}`, P.goldBright, 'left');
  drawText(ctx, 'DAMAGE', x + 100, rowY + 19, `bold 11px ${FONT_UI}`, P.gold, 'left');

  if (f.lethal) {
    drawLeadPlaque(ctx, x + 210, rowY - 14, 76, 28, { cut: 5, fillTop: '#a82233', fillBot: '#61121d', border: '#ff8a97' });
    drawText(ctx, 'LETHAL', x + 248, rowY, `bold 12px ${FONT_UI}`, '#fff3f5', 'center');
  }

  let my = y + 134;
  for (const mod of f.modifiers) {
    drawText(ctx, mod.label, x + 16, my, `13px ${FONT_UI}`, P.alabasterDim, 'left');
    const col = mod.tone === 'gold' ? P.goldBright : mod.tone === 'verdigris' ? '#66c7ae' : P.alabaster;
    drawText(ctx, mod.value, x + w - 16, my, `bold 13px ${FONT_UI}`, col, 'right');
    my += 21;
  }

  const riskY = y + h - 38;
  ctx.fillStyle = 'rgba(223, 63, 80, 0.22)'; ctx.fillRect(x + 10, riskY, w - 20, 28);
  ctx.strokeStyle = 'rgba(255, 112, 127, 0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x + 10, riskY, w - 20, 28);
  drawText(ctx, `⚠ ${f.riskText || 'Position for High Ground & Prism Bounce'}`, x + w * 0.5, riskY + 14.5, `bold 11.5px ${FONT_UI}`, '#ffc2c9', 'center');
  ctx.restore();
}

function drawBottomActionDock(ctx, scene) {
  const P = VITRAIL_PALETTE, x = 16, y = 614, w = 1248, h = 72;
  drawLeadPlaque(ctx, x, y, w, h, { border: P.brass });
  const activeUnit = (scene.units || []).find((u) => u.id === scene.selectedUnitId) || scene.units[0];
  const clsData = WARDEN_CLASSES[activeUnit.cls] || WARDEN_CLASSES.arbalest;

  ctx.save();
  const px = x + 42, py = y + h * 0.5;
  ctx.beginPath(); ctx.arc(px, py, 24, 0, Math.PI * 2); ctx.fillStyle = '#1b3e6e'; ctx.fill();
  ctx.strokeStyle = P.gold; ctx.lineWidth = 2.2; ctx.stroke();
  drawClassMedallionIcon(ctx, activeUnit.cls, 'player', px, py, 16);

  ctx.textBaseline = 'top';
  drawText(ctx, clsData.name.toUpperCase(), x + 78, y + 12, `bold 16px ${FONT_SERIF}`, P.alabaster, 'left');
  drawText(ctx, `HP ${activeUnit.hp}/${activeUnit.maxHp}`, x + 78, y + 38, `bold 13px ${FONT_UI}`, '#66c7ae', 'left');
  drawText(ctx, `AP ${'◆'.repeat(activeUnit.ap)}${'◇'.repeat(Math.max(0, activeUnit.maxAp - activeUnit.ap))}`, x + 156, y + 38, `bold 13px ${FONT_UI}`, P.goldBright, 'left');
  drawText(ctx, `MOV ${clsData.move}  RNG ${clsData.range}`, x + 220, y + 38, `bold 13px ${FONT_UI}`, P.alabasterDim, 'left');

  const abStartX = x + 336, abW = 148, abGap = 10;
  clsData.abilities.forEach((ab, idx) => {
    const ax = abStartX + idx * (abW + abGap), ay = y + 10, isSel = idx === scene.selectedAbilityIdx;
    drawLeadPlaque(ctx, ax, ay, abW, 52, {
      cut: 6,
      fillTop: isSel ? 'rgba(66, 54, 28, 0.96)' : 'rgba(22, 30, 46, 0.92)',
      fillBot: isSel ? 'rgba(34, 24, 12, 0.98)' : 'rgba(13, 18, 29, 0.95)',
      border: isSel ? P.goldBright : '#536280',
      glow: isSel ? 'rgba(247, 196, 95, 0.45)' : null,
    });
    ctx.fillStyle = isSel ? P.goldBright : '#36425c'; ctx.fillRect(ax + 8, ay + 8, 20, 18);
    ctx.textBaseline = 'middle';
    drawText(ctx, ab.key, ax + 18, ay + 17, `bold 12px ${FONT_UI}`, isSel ? '#121520' : P.alabaster, 'center');
    drawText(ctx, ab.name, ax + 34, ay + 18, `bold 13.5px ${FONT_SERIF}`, isSel ? P.goldBright : P.alabaster, 'left');
    const sub = ab.refract ? `DMG ${ab.dmg} · REFRACT` : ab.dmg > 0 ? `DMG ${ab.dmg} · RNG ${ab.range}` : 'SUPPORT';
    drawText(ctx, sub, ax + 10, ay + 39, `11.5px ${FONT_UI}`, ab.refract ? '#66c7ae' : P.alabasterDim, 'left');
  });

  const etX = abStartX + 3 * (abW + abGap) + 4;
  drawLeadPlaque(ctx, etX, y + 10, 118, 52, { cut: 6, fillTop: 'rgba(39, 76, 67, 0.94)', fillBot: 'rgba(18, 41, 36, 0.96)', border: '#66c7ae' });
  ctx.textBaseline = 'middle';
  drawText(ctx, 'END TURN', etX + 59, y + 27, `bold 13px ${FONT_SERIF}`, P.alabaster, 'center');
  drawText(ctx, '[SPACE]', etX + 59, y + 45, `bold 11px ${FONT_UI}`, '#8de0c8', 'center');

  const logX = etX + 124;
  ctx.strokeStyle = 'rgba(196, 150, 76, 0.28)';
  ctx.beginPath(); ctx.moveTo(logX - 8, y + 12); ctx.lineTo(logX - 8, y + h - 12); ctx.stroke();

  for (let i = 0; i < Math.min(2, (scene.combatLog || []).length); i++) {
    const entry = scene.combatLog[i], ly = y + 23 + i * 24;
    drawText(ctx, `[${entry.tag}]`, logX, ly, `bold 11px ${FONT_UI}`, entry.tone === 'carmine' ? '#ff8a97' : P.goldBright, 'left');
    drawText(ctx, entry.text, logX + 64, ly, `11.5px ${FONT_UI}`, P.alabasterDim, 'left');
  }
  ctx.restore();
}

function drawBottomContentStrip(ctx, scene) {
  ctx.save();
  ctx.fillStyle = 'rgba(8, 10, 16, 0.96)'; ctx.fillRect(0, 690, 1280, 30);
  ctx.strokeStyle = 'rgba(196, 150, 76, 0.48)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, 690.5); ctx.lineTo(1280, 690.5); ctx.stroke();
  ctx.textBaseline = 'middle';
  drawText(ctx, `VITRAIL  •  ${scene.actName}: MAP ${scene.mapIndex}/${scene.mapTotal}  •  6 CLASSES  •  18 ABILITIES  •  4 WEATHERS  •  4 OBJECTIVES  •  3 DOCTRINES  •  CLICK MOVE/AIM  •  [1-3] SKILLS  •  [SPACE] END TURN`, 640, 706, `bold 12.5px ${FONT_UI}`, VITRAIL_PALETTE.alabasterDim, 'center');
  ctx.restore();
}
