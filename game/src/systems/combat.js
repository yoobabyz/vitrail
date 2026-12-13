// Tactical combat forecast, flanking/elevation/cover calculations, and explicit Miss-Reason breakdown.

function isFlankingTarget(state, attacker, defender) {
  for (const ally of state.units) {
    if (ally.hp <= 0 || ally.id === attacker.id || ally.team !== attacker.team) continue;
    if (tileDistance(ally, defender) <= 2) {
      if ((attacker.col - defender.col) * (ally.col - defender.col) + (attacker.row - defender.row) * (ally.row - defender.row) <= 0) return true;
    }
  }
  return false;
}

function computeAttackForecast(state, attacker, ability, defender) {
  const aTile = getTileAt(state, attacker.col, attacker.row), dTile = getTileAt(state, defender.col, defender.row);
  const elevDiff = (aTile ? aTile.elev : 1) - (dTile ? dTile.elev : 1);
  const dist = tileDistance(attacker, defender);
  const refractPath = findBestRefractionPath(state, attacker, defender, ability);
  const cover = evaluateCoverBetween(state, attacker, defender);
  const flanked = dist <= 2 && isFlankingTarget(state, attacker, defender);
  const weatherHit = state.weather && dist >= 4 ? state.weather.hitMod || 0 : 0;

  let hitPct = ability.hit ?? 85, dmg = ability.dmg ?? 6;
  const modifiers = [{ label: `Base ${ability.name}`, value: `${dmg}`, tone: 'neutral' }];
  const missFactors = [];

  if (elevDiff > 0) {
    const eb = elevDiff >= 2 ? 4 : 3; dmg += eb; hitPct += 10;
    modifiers.push({ label: `High Ground (+${elevDiff} Elev)`, value: `+${eb}`, tone: 'gold' });
  } else if (elevDiff < 0) {
    hitPct -= 15; missFactors.push({ label: 'LOW GROUND', penalty: -15 });
    modifiers.push({ label: `Low Ground (${elevDiff} Elev)`, value: '-15% Hit', tone: 'carmine' });
  }

  if (refractPath) {
    dmg += refractPath.bonusDmg; hitPct += 7;
    modifiers.push({ label: refractPath.label, value: `+${refractPath.bonusDmg}`, tone: 'verdigris' });
    if (cover.kind !== 'none') modifiers.push({ label: 'Pillar Cover Bypassed', value: '0%', tone: 'gold' });
  } else if (cover.kind !== 'none' && dist > 1) {
    hitPct -= cover.penalty; missFactors.push({ label: cover.source.toUpperCase(), penalty: -cover.penalty });
    modifiers.push({ label: cover.source, value: `-${cover.penalty}% Hit`, tone: 'carmine' });
  }

  if (dTile && dTile.state === 'cracked') { dmg += 3; modifiers.push({ label: 'Cracked Glass (-30% DEF)', value: '+3', tone: 'gold' }); }
  if (flanked) {
    const fb = state.weather && state.weather.id === 'eclipse' ? 4 : 3; dmg += fb; hitPct += 10;
    modifiers.push({ label: 'Flank Crossfire', value: `+${fb}`, tone: 'gold' });
  }
  if (weatherHit < 0) {
    hitPct += weatherHit; missFactors.push({ label: state.weather.badge, penalty: weatherHit });
    modifiers.push({ label: state.weather.name, value: `${weatherHit}% Hit`, tone: 'carmine' });
  }

  hitPct = Math.max(15, Math.min(98, Math.round(hitPct)));
  const riskText = ability.fractureSelf && refractPath
    ? (aTile && aTile.state === 'cracked' ? 'RISK: Shooter tile SHATTERS into chasm!' : 'RISK: Shooter tile cracks (-30% DEF)')
    : ability.push ? `SHOVE: Pushes target ${ability.push} tiles (Chasm = Kill)` : '';

  return {
    abilityId: ability.id, abilityName: ability.name.toUpperCase(), attackerId: attacker.id, attackerName: attacker.name,
    defenderId: defender.id, defenderName: defender.name, defenderHp: defender.hp, defenderMaxHp: defender.maxHp,
    hitPct, baseDmg: ability.dmg, finalDmg: dmg, lethal: dmg >= defender.hp,
    elevDiff, cover, refractPath, modifiers, missFactors, riskText,
  };
}

function formatMissReasonHeadline(forecast) {
  if (!forecast.missFactors || !forecast.missFactors.length) return 'MISS — GLANCING WARDEN EVASION';
  return `MISS — ${forecast.missFactors.map((f) => `${f.label} (${f.penalty}%)`).join(' + ')}`;
}

function resolveCombatStrike(state, attacker, ability, defender, rng) {
  const forecast = computeAttackForecast(state, attacker, ability, defender);
  const roll = rng ? rng.int(1, 100) : Math.floor(Math.random() * 100) + 1;
  const hit = roll <= forecast.hitPct;

  let fractureOutcome = 'none';
  if (ability.fractureSelf && forecast.refractPath) {
    fractureOutcome = applyTileFracture(state, attacker.col, attacker.row).outcome;
    if (fractureOutcome === 'shattered') attacker.hp = Math.max(1, attacker.hp - 5);
  }
  if (!hit) {
    return {
      hit: false, roll, forecast, fractureOutcome, killed: false, shatterKill: false,
      reasonHeadline: formatMissReasonHeadline(forecast),
      reasonSubline: `ROLL ${roll} vs ${forecast.hitPct}% HIT  •  ${defender.name.toUpperCase()} UNHARMED  •  TURN ADVANCES`,
    };
  }

  defender.hp = Math.max(0, defender.hp - forecast.finalDmg);
  let shatterKill = false, pushedTo = null;
  if (ability.crackTarget && defender.hp > 0) applyTileFracture(state, defender.col, defender.row);
  if (ability.shatterCracked) {
    const dt = getTileAt(state, defender.col, defender.row);
    if (dt && dt.state === 'cracked') { applyTileFracture(state, defender.col, defender.row); defender.hp = 0; shatterKill = true; }
  }
  if (ability.push && defender.hp > 0) {
    const dc = Math.sign(defender.col - attacker.col), dr = Math.sign(defender.row - attacker.row);
    const pushDist = ability.push + (state.weather && state.weather.id === 'draft' ? 1 : 0);
    for (let step = 0; step < pushDist; step++) {
      const nc = defender.col + dc, nr = defender.row + dr, nt = getTileAt(state, nc, nr);
      if (!nt || nt.prop || getUnitAt(state, nc, nr)) { defender.hp = Math.max(0, defender.hp - 4); break; }
      if (nt.mat === 'chasm' || nt.mat === 'canal' || nt.state === 'shattered') { defender.col = nc; defender.row = nr; defender.hp = 0; shatterKill = true; break; }
      defender.col = nc; defender.row = nr; pushedTo = { col: nc, row: nr };
    }
  }
  return { hit: true, roll, forecast, fractureOutcome, killed: defender.hp <= 0, shatterKill, pushedTo };
}
