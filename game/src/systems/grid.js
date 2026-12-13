// Isometric grid topology, tile picking, BFS movement reach, line-of-sight, and leaded-pillar cover rules.

function tileDistance(a, b) {
  return Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
}

function isTileInBounds(state, col, row) {
  return col >= 0 && col < state.cols && row >= 0 && row < state.rows;
}

function getTileAt(state, col, row) {
  return isTileInBounds(state, col, row) ? state.tiles[row][col] : null;
}

function getUnitAt(state, col, row) {
  for (const u of state.units) if (u.hp > 0 && u.col === col && u.row === row) return u;
  return null;
}

function isTileWalkable(state, col, row) {
  const t = getTileAt(state, col, row);
  if (!t || t.mat === 'chasm' || t.mat === 'canal' || t.state === 'shattered' || t.prop) return false;
  return !getUnitAt(state, col, row);
}

function computeMoveRange(state, unit) {
  if (!unit || unit.hp <= 0) return [];
  const cls = unit.team === 'player' ? WARDEN_CLASSES[unit.cls] : OBSIDIAN_CLASSES[unit.cls];
  const maxSteps = cls ? cls.move : 3;
  const dist = new Map([[`${unit.col},${unit.row}`, 0]]);
  const queue = [{ col: unit.col, row: unit.row, steps: 0 }];
  const reachable = [];
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.steps >= maxSteps) continue;
    const curTile = getTileAt(state, cur.col, cur.row);
    for (const [dc, dr] of dirs) {
      const nc = cur.col + dc, nr = cur.row + dr, key = `${nc},${nr}`;
      if (!isTileWalkable(state, nc, nr)) continue;
      const nextTile = getTileAt(state, nc, nr);
      if (Math.abs(nextTile.elev - curTile.elev) > 1) continue;
      const ns = cur.steps + 1;
      if (!dist.has(key) || ns < dist.get(key)) {
        dist.set(key, ns);
        queue.push({ col: nc, row: nr, steps: ns });
        reachable.push({ col: nc, row: nr, steps: ns });
      }
    }
  }
  return reachable;
}

function traceLineTiles(a, b) {
  const tiles = [], seen = new Set();
  const steps = Math.max(Math.abs(b.col - a.col), Math.abs(b.row - a.row)) * 3;
  for (let i = 1; i < steps; i++) {
    const t = i / steps, c = Math.round(a.col + (b.col - a.col) * t), r = Math.round(a.row + (b.row - a.row) * t);
    if ((c === a.col && r === a.row) || (c === b.col && r === b.row)) continue;
    const key = `${c},${r}`;
    if (!seen.has(key)) { seen.add(key); tiles.push({ col: c, row: r }); }
  }
  return tiles;
}

function evaluateCoverBetween(state, attacker, defender) {
  const dx = Math.sign(attacker.col - defender.col), dy = Math.sign(attacker.row - defender.row);
  let coverKind = 'none', coverSource = '';
  const checkCoord = (c, r) => {
    const tile = getTileAt(state, c, r);
    if (tile && tile.prop === 'pillar') { coverKind = 'full'; coverSource = 'Full Pillar Cover'; return true; }
    const u = getUnitAt(state, c, r);
    if (u && u.team === defender.team && u.guard && coverKind === 'none') { coverKind = 'half'; coverSource = 'Came Bulwark Cover'; }
    return false;
  };
  if (dx !== 0) checkCoord(defender.col + dx, defender.row);
  if (coverKind !== 'full' && dy !== 0) checkCoord(defender.col, defender.row + dy);
  if (coverKind !== 'full') {
    for (const m of traceLineTiles(attacker, defender)) {
      const t = getTileAt(state, m.col, m.row);
      if (t && t.prop === 'pillar') { coverKind = 'full'; coverSource = 'Full Pillar Cover'; break; }
    }
  }
  if (defender.guard && coverKind === 'none') { coverKind = 'half'; coverSource = 'Tower-Shield Brace'; }
  const wx = state.weather && state.weather.id === 'eclipse' && coverKind !== 'none' ? 15 : 0;
  return { kind: coverKind, source: coverSource, penalty: coverKind === 'full' ? 45 + wx : coverKind === 'half' ? 30 + wx : 0 };
}

function pickTileFromScreen(state, sx, sy, cam) {
  const c = cam || DEFAULT_CAMERA, tw = c.tileW * c.zoom, th = c.tileH * c.zoom;
  for (let sum = state.cols + state.rows - 2; sum >= 0; sum--) {
    for (let col = state.cols - 1; col >= 0; col--) {
      const row = sum - col;
      if (row < 0 || row >= state.rows) continue;
      const tile = state.tiles[row][col];
      if (tile.mat === 'chasm' || tile.state === 'shattered') continue;
      const pt = isoProject(col, row, tile.elev, c);
      if (Math.abs(sx - pt.x) / (tw * 0.5) + Math.abs(sy - pt.y) / (th * 0.5) <= 1.02) return tile;
      if (getUnitAt(state, col, row) && Math.abs(sx - pt.x) <= 24 * c.zoom && sy >= pt.y - 68 * c.zoom && sy <= pt.y + 8 * c.zoom) return tile;
    }
  }
  return null;
}
