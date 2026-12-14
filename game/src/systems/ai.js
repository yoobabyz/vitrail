// Tactical enemy AI: evaluates elevation, cover, hazard avoidance, focus-fire targets, and live Enemy Intent telegraphs.

function chooseEnemyAction(state, enemy) {
  const players = state.units.filter((u) => u.team === 'player' && u.hp > 0);
  if (!players.length) return { type: 'wait' };

  const cls = OBSIDIAN_CLASSES[enemy.cls] || OBSIDIAN_CLASSES.reaver;
  const enemyAbility = { id: 'enemy_strike', name: cls.range > 1 ? 'Obsidian Bolt' : 'Shard Cleave', dmg: cls.dmg, range: cls.range, hit: cls.hit, refract: false };
  const candidates = [{ col: enemy.col, row: enemy.row }, ...computeMoveRange(state, enemy)];
  let bestPlan = null;

  for (const pos of candidates) {
    const tile = getTileAt(state, pos.col, pos.row);
    const virtualEnemy = { ...enemy, col: pos.col, row: pos.row };
    let posScore = (tile ? tile.elev : 0) * 6 + (tile && tile.state === 'cracked' ? -14 : 0);
    let bestTarget = null, bestAttackScore = -999;

    for (const p of players) {
      if (tileDistance(virtualEnemy, p) <= cls.range) {
        const fc = computeAttackForecast(state, virtualEnemy, enemyAbility, p);
        const expected = (fc.hitPct / 100) * fc.finalDmg + (fc.lethal ? 24 : 0);
        if (expected > bestAttackScore) { bestAttackScore = expected; bestTarget = { target: p, forecast: fc }; }
      }
    }

    let totalScore = posScore;
    if (bestTarget) totalScore += 40 + bestAttackScore * 2.5;
    else {
      let minDist = 99;
      for (const p of players) minDist = Math.min(minDist, tileDistance(virtualEnemy, p));
      totalScore += (15 - minDist) * 4;
    }

    if (!bestPlan || totalScore > bestPlan.score) {
      bestPlan = { score: totalScore, moveTo: pos.col === enemy.col && pos.row === enemy.row ? null : pos, attack: bestTarget, ability: enemyAbility };
    }
  }
  return bestPlan || { type: 'wait' };
}

function computeEnemyIntents(state) {
  for (const u of state.units) {
    if (u.team !== 'enemy' || u.hp <= 0) { u.intent = null; continue; }
    const cls = OBSIDIAN_CLASSES[u.cls] || OBSIDIAN_CLASSES.reaver;
    const plan = chooseEnemyAction(state, u);
    if (plan && plan.attack) {
      u.intent = { kind: 'attack', dmg: plan.attack.forecast.finalDmg, hitPct: plan.attack.forecast.hitPct, ranged: cls.range > 1, targetId: plan.attack.target.id };
    } else {
      u.intent = null;
    }
  }
}
