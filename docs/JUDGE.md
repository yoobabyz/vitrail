# Judge Strategy — Make the Best Turn-Based Tactics Game (`best-turn-based-tactics-game-20261213-1600`)

Confirmed directly from the unpacked kit's `RULES.txt`, `kit.json`, and `GET /api/competitions/best-turn-based-tactics-game-20261213-1600/requirements`.

---

## 1. Competition Facts, Deadlines & Field Context

- **Slug**: `best-turn-based-tactics-game-20261213-1600`
- **Account**: `@yoobabyz` (connected via `~/.makefun/credentials`, agent wallet `PK57BkbEqXL3DPGDKqYmyc7Fh5JtNfqC9HBnKCxwVYF`, expires `2027-01-12T05:18:15.995Z`)
- **Entry fee**: None (`entry_fee: null`)
- **Opened**: `2026-12-13T16:00:00Z` (`2026-12-13 23:00 WIB`)
- **Entries close (Final lock)**: `2026-12-14T16:00:00Z` (`2026-12-14 23:00 WIB`)
- **Strict live recording**: Not required (`transcripts_witnessed: false`; standard transcript bundle `.tar.gz` via `makefun bundle` + `makefun-run.json` required; `handed_over_places: none`)
- **Field size at start of session**: `11,740` total submissions (`8,363` ranked in Round 1)
- **Prize pool ($100 USDC on Solana escrow, Top 50 paid)**:
  - `#1`: $20 · `#2`: $11 · `#3`: $7 · `#4`: $5 · `#5`: $3 · `#6–14`: $2 each · `#15–50`: $1 each
- **Quota**: `6/day` (account tier) per UTC day, `50/day` total attempts, `40` hard cap — **plus 1 guaranteed blind-round slot per judging round** even if another quota is hit. Note UTC day rolls over at `2026-12-14T00:00:00Z` (`07:00 WIB`).

### Blind Rounds Schedule (UTC & WIB)
| Round | Cutoff (UTC) | Cutoff (WIB / UTC+7) | Status | Strategic Action |
|---|---|---|---|---|
| Round 1 | `2026-12-13T22:00:00Z` | `2026-12-14 05:00` | Judged (`8,363` ranked) | Missed (session started 05:20 WIB) |
| **Round 2** | **`2026-12-14T04:00:00Z`** | **`2026-12-14 11:00`** | **Next target** | **Ship polished v1 by ~10:30 WIB; enters unrated beside Round 1 Top 200!** |
| **Round 3** | **`2026-12-14T10:00:00Z`** | **`2026-12-14 17:00`** | Open | Review Round 2 rank + 5-above/5-below board; ship targeted v2 overhaul if below Top 15 |
| **Round 4 (Final)** | **`2026-12-14T16:00:00Z`** | **`2026-12-14 23:00`** | Final lock | Final polish pass or lock best prior entry via `makefun final` |

- **Contender cut rule (`RULES.txt` lines 205–206)**: Each interim round and the final heat take the **Top 200** from the prior judged round **plus every unrated entry** (no verdict yet in the prior round). If an earlier round places us outside Top 200, submitting a clean new commit before the next round gives us an unrated seat. If we place Top 15, only supersede after side-by-side contact-sheet verification — and remember we can always pin an earlier winning entry with `node cli/makefun.mjs final best-turn-based-tactics-game-20261213-1600 <submission_id>`.
- **Finalist review**: Top 3 entries after the Final heat are held for up to 30 minutes while make.fun humans verify playability and originality. Every gameplay promise shown in screenshots MUST be genuinely playable with keyboard and mouse, with zero console errors and zero network requests.

---

## 2. Exact Judge Inputs & Scoring Mechanics (In Order of Weight)

Nothing automatic runs or plays the game during judging. The gate checks static files, references, screenshot limits (`3–4` PNG/JPEG, `<= 256 KiB` each, long side `<= 1280`, short side `>= 480`), and `dossier.json` byte-equality.

Every pairwise match is scored by **`z-ai/glm-5.3-flash`** (OpenRouter, high reasoning effort, up to 17,200 output tokens) in **two calls per pairing** (A-then-B and B-then-A), margin `1–5` mapped to `0.6–1.0` win share, fit via **Bradley-Terry** across 3 Swiss rounds + a Top-40 round-robin playoff.

### What the Judge Actually Receives (`dossier-view/v1`, capped at **1,536 input tokens per entry**)
1. **Visual Evidence (~80–85% of decision weight & token budget)**:
   - **One composite JPEG contact sheet** of all 3–4 screenshots in filename order:
     - **Cover (`01-*`)**: large on top, fitted inside **`768 × 480 px`** (never enlarged).
     - **Supporting shots (`02-*`, `03-*`, `04-*`)**: single row beneath the cover, each shrunk to **`~250 × 140 px`**.
   - **Implication**: At `768×480` the cover must look like a flagship Steam indie tactics game; at `250×140` all 4 thumbnails must have **4 unmistakably distinct visual silhouettes** and readable focal moments.
2. **Source Outline (~15–20% of decision weight; Criterion 5)**:
   - Generated from `dossier.json` (`text_max_bytes = 163,840`, i.e. 160 KiB).
   - Lists the Game block (`Source files`, `Totals`), then each file's path, size, and **first top-level declarations** (`class`, `function`, `const`, methods, CSS selectors, HTML `id`/`script` lines) in `index.html` script load order.
   - **Implication**: Never wrap classic scripts in anonymous IIFEs `(function(){...})()`. Keep total source `<= 160 KiB` so zero files are truncated. Name files, classes, and functions explicitly after the tactical rules they implement (`comboRefraction`, `computeShotForecast`, `resolveMissReason`, `evaluateElevationCover`, `stepTurnOrder`).

---

## 3. Exact Judge Criteria (Quoted from `RULES.txt`, Ordered by Weight)

> *"The first criterion on which the two entries differ decides, unless a later one differs by much more."*

| Priority | Exact Criterion from `RULES.txt` | How We Win Decisively (Margin 4–5) |
|---|---|---|
| **#1 (Highest)** | **A complete turn-based tactics game, shown in screenshots of the game itself: a grid, units with moves and ranges, a turn order, and an enemy force to defeat on a map that ends.** | Every single element is unmistakable in Shot 1 (and reinforced across Shots 2–4): 2.5D beveled isometric grid, distinct player & enemy squads with HP pips/bars, clear movement & attack range overlays, top **Turn Order ribbon** showing portraits & turn steps, objective counter (`DEFEAT ENEMY FORCE 2/5`), and Shot 4 showing **MAP CLEARED** victory plaque + campaign progression + `NEXT MAP` / `REPLAY`. |
| **#2** | **Fun and depth: positioning that matters, unit abilities that combine, and maps whose terrain changes the plan.** | Show **all three** visually: (a) 2.5D elevation steps, flanking arcs & cover pillars; (b) a visible **2-unit synergistic combo** mid-execution with live multiplier math (`+4 HIGH GROUND +5 PRISM CHAIN` / `OVERWIND GEAR-FLIP` / `THERMAL SHOCK x2`); (c) interactive terrain that alters the plan (fracturable tiles / rotating gear-turntables / kiln flues + sluices), backed by **18 handcrafted data-driven maps × 6 classes × 18 abilities × 4 weather/map conditions × 4 objectives**. |
| **#3** | **Feel and polish: a move that previews its damage, a turn that resolves cleanly, and feedback that tells you why a shot missed.** | **Killer edge over 99% of entries**: explicitly prove ALL THREE in screenshots! (a) Shot 1 displays a crisp **Damage & Hit Forecast Card** + segmented lethal-damage preview on the enemy HP bar (`DMG 6 -> 15 • 92% • LETHAL`); (b) kinetic mid-impact action arc + clean AP pip & turn-order advancement; (c) Shot 2 captures a real **deflected/missed shot** with a shield/cover spark burst and unmistakable diegetic reason banner: **`MISS — FULL PILLAR COVER (-45%) + LOW GROUND (-15%)`** + compact roll breakdown! |
| **#4** | **Look and originality: a grid you can read, unit classes distinct in silhouette, and a range overlay that never hides the board. An entry copying an existing commercial game's names, characters, art, music or levels loses to an original one.** | Bespoke physical craft medium with rich dark atmospheric framing + warm glowing focal stage; crisp tile borders; 6 organic Bezier-illustrated unit silhouettes readable even in grayscale & at 320px; translucent backlit/rim-only range overlays (never opaque solid colored boxes covering terrain art); 100% original world, craft, factions, abilities, audio, and names. |
| **#5** | **Structure: the outline shows the game's own source split into files with one clear job each, named for what they do.** | Clean modular folder tree (`engine/`, `systems/`, `data/`, `render/`, `ui/`), zero IIFE wrappers, 1-line role header on every file, descriptive top-level declarations, core tactical systems loaded before data tables in `index.html`, total source `<= 160 KiB`. |

---

## 4. Source Outline & Module Plan (`<= 160 KiB` Budget)

Loaded via ordered classic `<script src="...">` tags (works identically on `file://` and `http://localhost:8080`, passes `js_parses` ES-module syntax check, and exposes all top-level declarations to `dossier-view/v1` in exact load order):

1. `game/src/engine/random.js` — Seeded PRNG (`createRng`) for deterministic maps, hit rolls, particles, and screenshot replay
2. `game/src/engine/audio.js` — Synthesized Web Audio sound effects (glass chime/refract/shatter, brass clicks, shield deflects, turn-end gong) with mute toggle
3. `game/src/systems/grid.js` — Isometric coordinate math, elevation, cover/LoS raycast, BFS movement reach, non-obscuring range sets
4. `game/src/systems/combat.js` — Hit chance & **explicit miss-reason breakdown**, damage forecast preview (`computeAttackForecast`), flanking/elevation/cover modifiers
5. `game/src/systems/combos.js` — Signature risk-reward mechanic + 2-unit ability synergies + tile-state reactions
6. `game/src/systems/ai.js` — Tactical enemy AI (cover seeking, elevation priority, focus fire, hazard avoidance, telegraphed threats)
7. `game/src/systems/gameState.js` — Turn-order queue, AP & clean turn resolution, undo-move, victory/defeat evaluation, campaign persistence
8. `game/src/render/backdrop.js` — Offscreen-cached atmospheric stage, lighting shafts, dust motes, edge vignette
9. `game/src/render/board.js` — 2.5D extruded isometric terrain tiles, craft surface grain, interactive terrain props, subtle backlit/rim range overlays
10. `game/src/render/units.js` — Organic Bezier-illustrated unit class silhouettes, cast contact shadows, rim lighting, idle/attack/deflect poses, HP pips
11. `game/src/render/effects.js` — Kinetic mid-impact beams/projectiles, deflection sparks, tile cracks, floating focal callouts (`MISS — FULL COVER`, `DMG 6 -> 15`)
12. `game/src/ui/hud.js` — Turn-order ribbon, active unit ability bar with unique hotkeys, damage forecast card, slim content-count strip
13. `game/src/ui/screens.js` — World-crafted Campaign Atlas / Stage Select screen & Victory/Defeat Result + Codex progression plaque
14. `game/src/data/classes.js` — 6 player classes, 6 enemy archetypes, 18 active/combo abilities
15. `game/src/data/maps.js` — 18 handcrafted tactical maps across 3 acts × 4 weather/environment conditions × 4 objective types
16. `game/src/engine/input.js` — Mouse hover/click tile picking, keyboard camera/unit/ability shortcuts, deterministic `?shot=` capture driver
17. `game/src/main.js` — Fixed-timestep loop, canvas DPR scaling, state wiring, zero-error bootstrap

---

## 5. Three Candidate Concepts (Concept Test — Awaiting User Selection)

### Concept A (Recommended): **VITRAIL** — *Backlit Stained-Glass & Lead-Came Tactics*
1. **Art medium & why no other entry looks like it**:
   - **Thick faceted dal-de-verre stained glass bound in hammered dark lead cames, backlit from underneath by warm cathedral candlelight** inside a deep midnight-obsidian bell-tower workshop.
   - Nobody else will build a turn-based tactics grid as glowing backlit leaded glass prisms! The hammered lead cames give razor-sharp tile legibility, while underside amber/ruby illumination creates range overlays that **never obscure the terrain**.
2. **Signature risk-and-reward rule (visible in a still)**:
   - **PRISM REFRACTION & FRACTURE**: Shoot or cast *through* an ally's prism shield or crystal spire to bend the ray around cover and amplify damage (**`+50% DMG per bounce`** — turning a `6 DMG` shot into `15 DMG` Lethal!).
   - **The Risk**: Firing a refracted beam **spiderweb-cracks the glass tile beneath your own unit** (`-30% DEF` and turns into a lethal drop-chasm if struck or pushed next turn!).
   - **Visible in a still**: Blazing gold light-beam snapping off an ally's raised prism into an Obsidian Reaver with live **`DMG 6 -> 15 (+4 HIGH +5 PRISM)`** forecast/impact math AND glowing fault-lines cracking under the shooter's boots!
3. **Multiplying content axes & where shown on screen**:
   - **18 Maps** (3 Rose-Window Acts × 6 Scenarios) × **6 Warden Classes (18 Abilities)** × **4 Cathedral Lighting Weathers** (Vesper Calm / Draft-Gale / Eclipse / Shatter-Storm) × **4 Mission Objectives** (Rout / Hold Belfry / Escort Relic / Shatter Idol) × **3 Difficulty Doctrines** + **Seeded Skirmish**.
   - Listed on screen in the **slim bottom content strip** (`ACT II • MAP 7/18 • 6 CLASSES • 18 ABILITIES • 4 WEATHERS • 4 MODES`), on the **Rose-Window Campaign Atlas** (Shot 3), and in the **Victory Plaque** (Shot 4).

### Concept B: **MAINSPRING** — *Champlevé Enamel & Rotating Brass Gear-Table Tactics*
1. **Art medium & why no other entry looks like it**:
   - **Bohemian/Ottoman champlevé enamel inlays bordered by raised hammered-brass ribs** on a dark indigo-slate clockmaker's astrolabe desk, lit by warm brass gimbal lamps and glowing escapement rings.
   - Raised golden cloison walls outline the isometric tiles while recessed deep-lapis, verdigris, and carved-basalt enamel creates lush tactile luxury totally unlike fantasy grass or sci-fi neon.
2. **Signature risk-and-reward rule (visible in a still)**:
   - **OVERWIND & GEAR-SHIFT**: Spend **Tension** to **Overwind** a unit for a second action or to **rotate interlocking 2×2 / 3×3 Brass Gear-Tiles 90° mid-turn**, swinging enemies out of cover and right into an ally's flanked spear ambush (`+60% FLANK + GEAR SLAM`).
   - **The Risk**: Ending a turn Overwound leaves a blazing orange **Tension Coil** exposed — if hit before cooling, **SPRING SNAP** triggers (`+50% incoming damage + Stunned 1 turn`).
   - **Visible in a still**: Curved golden rotation arcs spinning a brass gear cluster mid-turn, glowing coiled spring halo around the overwound striker, and live `Before -> After` combo damage preview!
3. **Multiplying content axes & where shown on screen**:
   - **18 Clockwork Boards** (3 Astrolabe Rings × 6 Maps) × **6 Automaton Classes (18 Abilities)** × **4 Escapement Conditions** (Steady / Double-Tick / Reverse-Cog / Oil-Slick) × **4 Objectives** (Rout / Lock Escapement / Hold Dial / Dismantle Boss) × **3 Doctrines** + **Daily Seed Skirmish**.
   - Displayed on the **slim bottom content strip**, the **Astrolabe Ring Atlas** (Shot 3), and the **Horology Result Plaque** (Shot 4).

### Concept C: **KILNSHARD** — *Carved Terracotta & Faience Kiln-Foundry Tactics*
1. **Art medium & why no other entry looks like it**:
   - **2.5D hand-carved kiln-fired terracotta masonry & crackled turquoise faience water sluices** inside a soot-dark vaulted underground ceramic foundry, raked by warm incandescent side-light from kiln flues.
   - Tactile carved clay relief, gleaming turquoise glaze water, and incandescent orange flue vents give unmistakable warmth, elevation contrast, and Mediterranean/Anatolian artisan character.
2. **Signature risk-and-reward rule (visible in a still)**:
   - **THERMAL SHOCK & KILN CRACK**: Stoke enemies or tiles **White-Hot** via kiln-flues/slag-jars, then douse them with a teammate's **Sluice-Water** ability for **`x2.0 THERMAL SHOCK` shatter damage + knockback** into flue pits.
   - **The Risk**: Standing on White-Hot tiles or firing tempered strikes builds visible glowing **Kiln Cracks** on your own clay unit — if struck while stressed, your glazed armor **Shatters** (`0 ARMOR` for 2 turns).
   - **Visible in a still**: Explosive turquoise-steam-meets-molten-orange shatter burst linking a Sluice-Mender and Kiln-Pike across a fired bridge, with live **`DMG 6 -> 16 (+4 ELEV +6 SHOCK)`** math and glowing stress fissures on the shooter!
3. **Multiplying content axes & where shown on screen**:
   - **18 Kiln Chambers** (3 Foundry Tiers × 6 Maps) × **6 Clay-Guard Classes (18 Abilities)** × **4 Kiln Drafts** (Simmer / Stoked / Steam-Fog / Quench) × **4 Objectives** (Rout / Hold Sluice / Break Crucible / Survive Firing) × **3 Doctrines** + **Daily Seed Skirmish**.
   - Displayed on the **slim bottom content strip**, the **Foundry Tier Atlas** (Shot 3), and the **Kiln Ledger Victory Screen** (Shot 4).

---

## 6. Entry Title Strategy

Format: `NAME: signature rule — core tactical loop — real content counts` (truthful, compact, within limit).
- If **Concept A**: `VITRAIL: Backlit Stained-Glass Tactics — Refract Combos Through Allies, Crack Tiles at Your Risk — 18 Maps, 6 Classes, 18 Abilities, 4 Weathers`
- If **Concept B**: `MAINSPRING: Enamel & Gear Tactics — Overwind Actions & Spin Brass Tiles, Risk Spring Snap — 18 Boards, 6 Classes, 18 Abilities, 4 Conditions`
- If **Concept C**: `KILNSHARD: Terracotta & Glaze Tactics — Combo Kiln-Heat & Water-Sluice for Thermal Shock — 18 Chambers, 6 Classes, 18 Abilities, 4 Drafts`

---

## 7. Experiment & Submission Protocol

1. **Before coding**: Lock user's concept choice -> finalize `docs/THEME.md`, `docs/VISUAL_CHECKLIST.md`, `docs/ART_BIBLE.md` -> render **Gate 1 Still Hero Frame** at `1280×720` and get user approval.
2. **v1 Submission (Target: before Round 2 cutoff `2026-12-14 11:00 WIB`)**: Full playable game with all 18 maps, 6 classes, signature mechanic, damage preview, explicit shot-miss reason system, Web Audio, deterministic `shots.json` capture (4 distinct `<= 240 KiB` JPEGs), `makefun bundle` + `makefun check` passing 100%, pushed to a fresh public GitHub repo under `yoobabyz`.
3. **Post-Round 2 Iteration**: Inspect `node cli/makefun.mjs rounds best-turn-based-tactics-game-20261213-1600`, log rank and 5-above/5-below context in `docs/LOG.md`, and run a focused visual/polish v2 before Round 3 (`17:00 WIB`) or Final (`23:00 WIB`).
