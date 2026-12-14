// Mouse and keyboard input controller for combat grid, ability dock, Rose-Window Atlas, and Victory screens.

function canvasCoordsFromEvent(canvas, evt) {
  const r = canvas.getBoundingClientRect();
  return { x: ((evt.clientX - r.left) / r.width) * canvas.width, y: ((evt.clientY - r.top) / r.height) * canvas.height };
}

function attachVitrailInput(app) {
  const canvas = app.canvas;
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('mousemove', (e) => {
    if (app.staticShot || app.state.screen !== 'combat') return;
    const pt = canvasCoordsFromEvent(canvas, e);
    app.state.previewTileHover(pickTileFromScreen(app.state, pt.x, pt.y, app.camera));
  });

  canvas.addEventListener('mousedown', (e) => {
    if (app.staticShot) return;
    vitrailAudio.ensureContext();
    const pt = canvasCoordsFromEvent(canvas, e);
    if (e.button === 2) { app.state.undoLastMove(); return; }
    if (app.state.screen === 'atlas') { handleAtlasClick(app, pt.x, pt.y); return; }
    if (app.state.screen === 'victory' || app.state.screen === 'defeat') { handleResultClick(app, pt.x, pt.y); return; }

    if (pt.y >= 10 && pt.y <= 74 && pt.x >= 1032 && pt.x <= 1264) {
      if (pt.x < 1106) app.state.undoLastMove();
      else if (pt.x < 1184) vitrailAudio.toggleMute();
      else app.state.screen = 'atlas';
      return;
    }

    if (pt.y >= 614 && pt.y <= 686) {
      for (let i = 0; i < 3; i++) {
        const ax = 352 + i * 158;
        if (pt.x >= ax && pt.x <= ax + 148) { app.selectAbility(i); return; }
      }
      if (pt.x >= 830 && pt.x <= 948) app.endPlayerTurn();
      return;
    }

    const tile = pickTileFromScreen(app.state, pt.x, pt.y, app.camera);
    const active = app.state.getActiveUnit();
    if (!tile || !active || active.team !== 'player') return;
    const ab = WARDEN_CLASSES[active.cls].abilities[app.state.selectedAbilityIdx] || WARDEN_CLASSES[active.cls].abilities[0];
    if (ab.stance || ab.guard) { app.state.executeActiveAbilityOnTile(tile); return; }
    const unitOnTile = getUnitAt(app.state, tile.col, tile.row);
    if (unitOnTile && unitOnTile.id !== active.id && app.state.executeActiveAbilityOnTile(tile)) return;
    if (ab.summonSpire && tileDistance(active, tile) <= ab.range && isTileWalkable(app.state, tile.col, tile.row) && app.state.executeActiveAbilityOnTile(tile)) return;
    app.state.moveActiveUnitTo(tile.col, tile.row);
  });

  window.addEventListener('keydown', (e) => {
    if (app.staticShot) return;
    const key = e.key.toLowerCase();
    if (key === 'm') { vitrailAudio.toggleMute(); return; }
    if (key === 'c') { app.state.screen = app.state.screen === 'atlas' ? 'combat' : 'atlas'; vitrailAudio.playSelect(); return; }
    if (key === 'h') { app.showHelp = !app.showHelp; return; }

    if (app.state.screen === 'atlas') {
      if (key === 'enter') { app.state.loadMap(app.state.atlasFocusMap); vitrailAudio.playTurnBell(); }
      else if (key === 's') app.state.loadMap((app.state.atlasFocusMap % 18) + 1, Date.now() & 0xffff);
      else if (key === 'arrowright') app.state.atlasFocusMap = (app.state.atlasFocusMap % 18) + 1;
      else if (key === 'arrowleft') app.state.atlasFocusMap = ((app.state.atlasFocusMap + 16) % 18) + 1;
      return;
    }
    if (app.state.screen === 'victory' || app.state.screen === 'defeat') {
      if (key === 'enter') app.state.loadMap(app.state.screen === 'victory' ? Math.min(18, app.state.currentMapNum + 1) : app.state.currentMapNum);
      else if (key === 'r') app.state.loadMap(app.state.currentMapNum);
      return;
    }
    if (key === '1') app.selectAbility(0);
    else if (key === '2') app.selectAbility(1);
    else if (key === '3') app.selectAbility(2);
    else if (key === ' ') { e.preventDefault(); app.endPlayerTurn(); }
    else if (key === 'z') app.state.undoLastMove();
    else if (key === 'r') app.state.loadMap(app.state.currentMapNum);
  });
}

function handleAtlasClick(app, x, y) {
  const st = app.state, dx = x - ROSE_ATLAS_CENTER.x, dy = y - ROSE_ATLAS_CENTER.y, dist = Math.hypot(dx, dy);
  if (dist >= 66 && dist <= 276) {
    let a = Math.atan2(dy, dx) + Math.PI * 0.5;
    if (a < 0) a += Math.PI * 2;
    st.atlasFocusMap = (dist < 134 ? 0 : dist < 206 ? 1 : 2) * 6 + (Math.floor((a / (Math.PI * 2)) * 6) % 6) + 1;
    vitrailAudio.playSelect();
    return;
  }
  if (y >= 242 && y <= 276) {
    DOCTRINES.forEach((doc, idx) => { if (x >= 804 + idx * 148 && x <= 942 + idx * 148) { st.doctrine = doc.id; vitrailAudio.playSelect(); } });
    return;
  }
  Object.values(WARDEN_CLASSES).forEach((cls, idx) => {
    const bx = 716 + (idx % 2) * 268, by = 346 + Math.floor(idx / 2) * 80;
    if (x >= bx && x <= bx + 258 && y >= by && y <= by + 72) {
      const pos = st.selectedSquad.indexOf(cls.id);
      if (pos >= 0 && st.selectedSquad.length > 2) st.selectedSquad.splice(pos, 1);
      else if (pos < 0) { if (st.selectedSquad.length >= 4) st.selectedSquad.shift(); st.selectedSquad.push(cls.id); }
      vitrailAudio.playSelect();
    }
  });
  if (y >= 610 && y <= 678) {
    if (x >= 698 && x <= 1068) { st.loadMap(st.atlasFocusMap); vitrailAudio.playTurnBell(); }
    else if (x >= 1080 && x <= 1264) { st.loadMap((st.atlasFocusMap % 18) + 1, Date.now() & 0xffff); vitrailAudio.playTurnBell(); }
  }
}

function handleResultClick(app, x, y) {
  const st = app.state, x0 = (1280 - 820) * 0.5, btnY = 532;
  if (y < btnY || y > btnY + 66) return;
  if (x >= x0 + 40 && x <= x0 + 356) st.loadMap(st.screen === 'victory' ? Math.min(18, st.currentMapNum + 1) : st.currentMapNum);
  else if (x >= x0 + 372 && x <= x0 + 570) st.loadMap(st.currentMapNum);
  else if (x >= x0 + 586 && x <= x0 + 780) st.screen = 'atlas';
}
