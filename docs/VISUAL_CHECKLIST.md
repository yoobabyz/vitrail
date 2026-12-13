# Visual Checklist — VITRAIL (`best-turn-based-tactics-game-20261213-1600`)

Every visual requirement copied directly from `RULES.txt` (The Task + The Judge Criteria 1–4) plus `visual-qa-critic` checks. Every single box must be recognizable **without a caption** at `1280×720`, `768×480` (cover), and `320×180` (thumbnail).

## Mandatory Gameplay Elements (Criterion 1)
- [ ] **Readable Grid**: 2.5D beveled isometric stained-glass tiles separated by crisp dark hammered lead cames with unmistakable 3-tier elevation extrusion (`Elev 0 / +1 / +2`).
- [ ] **Units with Moves & Ranges**: Active player Warden selected; reachable movement tiles and attack target tiles highlighted cleanly via translucent backlit rims & corner ticks (never opaque flat squares).
- [ ] **Turn Order**: Prominent top-center **Turn Order Ribbon** showing active unit medallion (raised golden crest), upcoming ally & enemy portraits in exact turn order, and current Round counter (`ROUND 3`).
- [ ] **Enemy Force to Defeat**: Distinct hostile Obsidian Reaver squad (jagged silhouettes, dark obsidian + carmine glowing cores, segmented HP bars/pips) + top-left Mission Objective counter (`DEFEAT ENEMY FORCE 2/5`).
- [ ] **Map That Ends**: Real **MAP CLEARED** victory result screen (Shot 4) with medals, stats, campaign progression, unlocked relic, and crisp `NEXT MAP [ENTER]` + `REPLAY [R]` buttons.

## Fun & Depth (Criterion 2)
- [ ] **Positioning That Matters**: Visible 3-tier elevation ledges, flanking angles, cover buttress pillars, and canal chasms that visibly dictate movement and targeting.
- [ ] **Unit Abilities That Combine**: Visible 2-unit **Prism Refraction Chain** (Arbalest firing through allied Thurifer's raised crystal prism shield to bend around a cover buttress and amplify damage `+5 PRISM`).
- [ ] **Maps Whose Terrain Changes the Plan**: Fractured/shatterable glass tiles (glowing cracks under shooter), crystal relay spires, leaded cover pillars, and sapphire chasm canals across **18 Maps × 4 Weathers × 4 Objectives** shown on the Rose-Window Atlas (Shot 3) and bottom content strip.

## Feel & Polish (Criterion 3)
- [ ] **Move That Previews Its Damage**: Right floating **Damage Forecast Card** + segmented lethal-damage preview on target HP bar (`DMG 6 -> 15 • +4 HIGH +5 PRISM • 92% HIT • LETHAL` + Fracture Risk notice).
- [ ] **Turn That Resolves Cleanly**: Kinetic mid-impact motion arc, impact starburst + glass shard particles, clean AP pip readout, and Turn Order Ribbon advancing visibly.
- [ ] **Feedback That Tells You Why a Shot Missed**: Shot 2 explicitly shows a deflected enemy bolt bursting into sparks against a leaded cover pillar with bold readable banner **`MISS — FULL PILLAR COVER (-45%) + LOW GROUND (-15%)`** and roll breakdown (`ROLL 61 vs 32% HIT`).

## Look, Craft & Originality (Criterion 4)
- [ ] **Atmospheric Lighting & Figure-Ground Contrast**: Deep midnight-obsidian cathedral surroundings framing a warmly backlit jewel-glass stage — zero flat pale-beige worksheet feel, zero dark neon cyber cliché.
- [ ] **Organic Illustrated Silhouettes (Zero Primitives)**: Every Warden & Obsidian Reaver drawn with asymmetric `bezierCurveTo` silhouettes, action poses, multi-stop gradients, upper-left rim light, and soft cast ground contact shadows — distinct even in grayscale.
- [ ] **Non-Obscuring Range Overlay**: Backlit rim glow + subtle corner chevrons keep 100% of stained-glass texture, elevation bevels, and cracks readable underneath.
- [ ] **Zero Label Soup & Zero Overlaps**: At most 1–2 bold focal callouts on the playfield; zero floating `YOU` / `ENEMY` / `HIGH` tags; zero clipped text, zero duplicate hotkeys, all readable text `>= 14 px` with `>= 4.5:1` contrast.
- [ ] **4 Visibly Distinct Silhouettes**: Cover wide combat, close-up miss/cover exchange, circular Rose-Window Campaign Atlas, and framed Victory Plaque look unmistakably distinct even at `250×140 px`.
