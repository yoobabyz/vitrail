// Signature VITRAIL mechanic: Prism Refraction Chains through allies/spires and glass-tile Fracture Risk.

function collectPrismRelays(state, attacker) {
  const relays = [];
  // Board Crystal Relay Spires
  for (let r = 0; r < state.rows; r++) {
    for (let c = 0; c < state.cols; c++) {
      if (state.tiles[r][c].prop === 'spire') {
        relays.push({ col: c, row: r, kind: 'spire', label: 'Crystal Spire' });
      }
    }
  }
  // Allied Wardens acting as Prism Relays (Thurifer passive/stance or Rose-Warden)
  for (const u of state.units) {
    if (u.hp <= 0 || u.id === attacker.id || u.team !== attacker.team) continue;
    if (u.prismStance || u.cls === 'thurifer' || u.cls === 'rosewarden') {
      const short = WARDEN_CLASSES[u.cls] ? WARDEN_CLASSES[u.cls].short : u.name;
      relays.push({
        col: u.col,
        row: u.row,
        kind: u.prismStance ? 'stance' : 'ally',
        label: short,
        unitId: u.id,
      });
    }
  }
  return relays;
}

function findBestRefractionPath(state, attacker, target, ability) {
  if (!ability || !ability.refract) return null;
  const maxRange = ability.range || 5;
  const relays = collectPrismRelays(state, attacker);
  let best = null;

  for (const relay of relays) {
    const leg1 = tileDistance(attacker, relay);
    const leg2 = tileDistance(relay, target);
    if (leg1 === 0 || leg2 === 0) continue;
    // Refraction extends reach through the prism node cleanly
    if (leg1 <= maxRange && leg2 <= maxRange) {
      const weatherExtra = state.weather ? state.weather.refractBonus || 0 : 0;
      const bonusDmg = (relay.kind === 'stance' ? 5 : 4) + weatherExtra;
      const score = bonusDmg * 10 - (leg1 + leg2);
      if (!best || score > best.score) {
        best = {
          relay,
          bounces: 1,
          bonusDmg,
          score,
          label: `Prism Chain (${relay.label})`,
        };
      }
    }
  }
  return best;
}

function applyTileFracture(state, col, row) {
  const tile = getTileAt(state, col, row);
  if (!tile || tile.mat === 'canal' || tile.mat === 'chasm') {
    return { outcome: 'none', tile };
  }
  if (tile.state === 'intact') {
    tile.state = 'cracked';
    return { outcome: 'cracked', tile };
  }
  if (tile.state === 'cracked') {
    tile.state = 'shattered';
    tile.mat = 'chasm';
    tile.prop = null;
    return { outcome: 'shattered', tile };
  }
  return { outcome: 'none', tile };
}

function annealGlassTile(state, col, row) {
  const tile = getTileAt(state, col, row);
  if (tile && tile.state === 'cracked') {
    tile.state = 'intact';
    return true;
  }
  return false;
}
