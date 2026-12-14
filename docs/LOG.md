# Submission & Experiment Log — VITRAIL (`best-turn-based-tactics-game-20261213-1600`)

- **Account**: `@yoobabyz`
- **Repository**: `https://github.com/yoobabyz/vitrail`
- **Blind Rounds Schedule (WIB)**:
  - Round 1: `2026-12-14 05:00` (missed; session started `05:20 WIB`)
  - Round 2: `2026-12-14 11:00` (v1 submitted ~06:28 WIB, enters unrated beside Top 200!)
  - Round 3: `2026-12-14 17:00`
  - Final: `2026-12-14 23:00`

## Submissions

| Ver | Time (WIB) | Commit SHA | Submission ID | Round / Rank | Notes |
|---|---|---|---|---|---|
| v1 | `2026-12-14 06:28` | `e1533cfb63b95fb30985e8d59b8b314a2c4fa260` | `01a271bb-2177-737f-a555-cf1b970acbd7` | **Round 2: Rank #16 of 10,382 (Top 0.15%, Score `777,212`)** | Full playable game: 18 maps, 6 classes, 18 abilities, 4 weathers, 4 objectives, 3 doctrines; 4 distinct 1280×720 JPEGs (`196.5 / 226.1 / 197.5 / 123.3 KiB`), 100% un-truncated `dossier.json` (`163,630 B`), 99.7% authored. Gap above: #15 `778,936` (+1,724), #14 `782,451` (+5,239), #13 `787,019` (+9,807), #12 `793,144` (+15,932), #11 `803,581` (+26,369). |
| v2 | `2026-12-14 14:05` | `3c1a2764accb722a64b526e5d2918d081638d21b` | `01a2735e-b3bc-7062-bc21-0ff78567749b` | **Round 3: Rank #252 of 11,154 (Score `668,958`, cut outside Top 200)** | Visual overhaul regressed on contact sheet: bright striped lancet cones distracted from board, floating `⚔`/`➶` intent badges overlapped unit silhouettes, milky cyan move fills obscured stained glass, boxy Sapper on Shot 2, cramped half-width Victory Plaque over greyed-out `dawn` board, and dropped `[MISS]` log line from Shot 1. |
| v3 | `2026-12-14 19:05` | *(pending commit)* | *(pending submit)* | Final (`23:00 WIB`) target | Clean v3 built directly on v1 (#16) baseline, reverting all 6 v2 regressions while elevating unit craft (sculpted gothic Warden & faceted Obsidian figurines with zero label soup), luminous non-obscuring aquamarine-gold Move Range filigree rims, kinetic Prism Refraction impact shards, air-gapped Shot 2 banner + hexagonal pillar ward + gothic Glassblower Sapper, jeweled Rose Atlas bezel, and monumental centered Victory Plaque framed by backlit conquered board & golden cathedral rays; `162,688 / 163,840 B` zero-truncation dossier, 4 JPEGs (`220.5 / 214.6 / 216.2 / 147.5 KiB`), `17 passed, 0 failed` (`99.5%` authored). |

## Round 3 Post-Mortem (#16 → #252 → v3 Recovery)
- **Why v2 dropped to #252:** Side-by-side contact sheet analysis at judge scale (`768×581`) revealed 6 simultaneous visual regressions (loud striped lancet cones, colliding `⚔ 8` / `➶ 6` label soup, opaque-looking cyan range wash obscuring tiles, boxy Lego-legged Sapper, cramped right-half Victory plaque over washed-out grey board, and missing `[MISS]` proof in Shot 1's log).
- **v3 Recovery Protocol:** Pinned v1 (`01a271bb-2177-737f-a555-cf1b970acbd7`) as safety floor first, reverted cleanly to v1's winning layout/palette/silhouette foundation, applied strictly targeted upgrades verified side-by-side against v1 in color and grayscale, confirmed zero dossier truncation (`162,688 / 163,840 B`) and `17/17` local checks before submitting for Final (`23:00 WIB`).

## Round 2 Post-Mortem (#16 / 10,382 → Target Top 5 in Round 3)
- **Strengths that drove v1 to #16:** Backlit Chartres stained-glass identity, visible Prism Refraction chain (`DMG 6 → 15`) with live hit/damage Forecast Card, explicit `MISS — FULL PILLAR COVER (-45%) + LOW GROUND (-15%)` shot feedback, Rose-Window Campaign Atlas, and 100% un-truncated modular source outline.
- **Weaknesses capping v1 at #16 (v2 Targets before Round 3 `17:00 WIB`):**
  1. **Character/unit art still geometric-primitive:** Wardens & Obsidian foes read as simple stacked pawns/flat silhouettes instead of richly illustrated leaded-glass gothic figurines with distinct armor, capes, faceted cores, and crisp silhouettes.
  2. **Lighting & stained-glass luminosity:** Backdrop is overly dark/flat navy; needs warm backlit cathedral light shafts, rose-window refraction bokeh, jewel-like tile caustics, and radiant shattered-chasm glow.
  3. **Tactical depth signals on board:** Shot 1 lacks visible non-obscuring **Movement Range** rim overlays alongside the Prism Shot arc AND lacks **Enemy Next-Turn Intent Telegraphs** (threat arrows/icons on enemies).
  4. **Shot 2 & Shot 4 visual distinction & polish:** Shot 2 shares too much framing with Shot 1, its wide `MISS` banner overlaps the top board edge, and bottom-right log text kisses the border. Shot 4 is a dark text modal over a nearly black screen instead of a luminous sunlit cathedral victory showcase over the cleared board.
  5. **Dossier headroom:** v1 sits at `163,630 / 163,840 B` (`210 B` left) — v2 must tighten redundant comments/code so all upgrades stay `<= 163,840 B` with zero truncation.
