# Theme Brief — VITRAIL (`best-turn-based-tactics-game-20261213-1600`)

> **Locked Concept**: **Concept A — `VITRAIL`** (*Backlit Stained-Glass & Hammered Lead-Came Turn-Based Tactics*), approved by user.

---

## 1. Mandatory Elements (Quoted from `RULES.txt`)

| Quoted Requirement from `RULES.txt` | Shot 1 (`01-cover-refraction.jpg`: Wide Combat & Combo) | Shot 2 (`02-close-miss-feedback.jpg`: Close Exchange & Miss Feedback) | Shot 3 (`03-rose-campaign-atlas.jpg`: Rose-Window Atlas & Squad) | Shot 4 (`04-victory-codex.jpg`: Map Cleared & Progression) |
|---|---|---|---|---|
| **"a grid"** & **"a grid you can read"** | Full 2.5D beveled isometric stained-glass grid (`9×8`, 3 elevation tiers) with hammered dark lead cames | 1.45× zoomed isometric choke-point grid showcasing raised ledges, buttress pillars & cracked fissures | Miniature isometric terrain icons set inside 18 rose-window map petals | Dimmed glowing conquered grid visible behind the Victory plaque |
| **"units with moves and ranges"** & **"a range overlay that never hides the board"** | Selected Warden with translucent backlit amber move-rim tiles & ruby target-rim tiles — 100% of stained-glass texture stays visible | Enemy threat trajectory & allied counter-range perimeter ticks clearly drawn without painting over tiles | 6-class Squad Roster displaying each Warden's Move, Range, HP & Prism Combo role | Surviving squad portraits with combat honors & stats |
| **"a turn order"** | Top-center leaded-brass **Turn Order Ribbon** with 7–8 illustrated unit medallions, golden active crest & `ROUND 3` | Turn Order Ribbon visibly advancing cleanly to the next unit after enemy shot resolves | Replaced by 3-Act concentric Rose-Window Campaign Progress for distinct silhouette | Final turn count (`Cleared in 5 Turns • Par 6`) |
| **"an enemy force to defeat on a map that ends"** | 4–5 distinct Obsidian Reaver units with crimson HP pips & top-left objective (`DEFEAT ENEMY FORCE 2/5`) | Enemy vanguard pressing the bridge (`3/5 REMAINING`) | 18-map progression showing cleared/active/boss maps & 4 objective modes | **MAP CLEARED** headline, 3 Medallions, unlocked Glass Relic, `NEXT MAP [ENTER]` & `REPLAY [R]` |
| **"positioning that matters, unit abilities that combine, and maps whose terrain changes the plan"** | High-ground terrace (+2 elev), canal chasm, cover pillars & active 2-unit **Prism Refraction Chain** bending around cover | Low-ground penalty, full leaded-pillar cover, and cracked cliff tile primed for lethal knockback shove | Stage info card listing terrain gimmick, cathedral weather & combo tip | Run ledger recording Peak Refraction Chain, Elevation Bonus & Terrain Kills |
| **"a move that previews its damage, a turn that resolves cleanly, and feedback that tells you why a shot missed"** | Right floating **Damage Forecast Card** (`DMG 6 -> 15 • +4 HIGH +5 PRISM • 92% • LETHAL`) + segmented enemy HP bar + kinetic mid-flight beam | **Deflected enemy shot**: prismatic shield-spark arc off a buttress pillar + bold top banner **`MISS — FULL PILLAR COVER (-45%) + LOW GROUND (-15%)`** + roll proof (`ROLL 61 vs 32% HIT`) | Ability tooltips listing damage, range, fracture risk & prism bounce rules | Accuracy, Cover Deflections & Combo Turn efficiency summary |
| **"unit classes distinct in silhouette"** | 4 bronze-and-gold Warden classes vs. 3 jagged Obsidian Reaver classes — unmistakable asymmetric Bezier silhouettes in color and grayscale | Close-up showcasing ornate shields, gothic arbalest wings, crystal staves, rim lights & cast contact shadows | Full 6-class Warden gallery with bespoke crests & silhouettes | MVP Warden portrait & promoted class crest |

---

## 2. Avoid

- **Rejected Settings**: Medieval grass-and-castle knights/orcs; dark cyber-neon sci-fi mechs; flat parchment/feudal samurai scrolls (also avoiding prior craft mediums: linocut press, matchbox, sumi-e).
- **Rejected Palettes**: Cyan/magenta neon glow; flat cartoon grass green + mud brown + solid opaque blue/red range squares; washed-out all-pale beige worksheet.
- **Rejected Cameras**: Flat top-down 2D orthographic checkerboards; four repetitive screenshots with identical zoom/HUD frames; floating playfield text-label soup (`YOU`, `ENEMY`, `HIGH`, `COVER`).
- **Rejected Names**: *Ember, Neon, Aurora, Lantern, Harbour, Azure, Rovers, Sunset, Dusk, Vanguard, Bastion, Aegis, Nexus, Chronicles*.
- **Feed Note**: Blind Rounds (`board: hidden`) hides rival entries during development; `VITRAIL`'s backlit leaded-glass diorama ensures extreme visual uniqueness regardless of the field.

---

## 3. Medium — Backlit Dal-de-Verre Stained Glass & Hammered Lead-Came

A **2.5D beveled thick-glass cathedral diorama** resting inside a dark midnight-slate bell-tower workshop, backlit from beneath by warm candle-amber glassworks light.

1. **Edges (Hammered Lead Cames & Beveled Glass Chamfers)**: Every tile, HUD plaque, portrait medallion, and ability seal is framed by hand-forged dark pewter-lead cames (`2–3 px` contour) with a crisp `1 px` upper-left specular chamfer highlight.
2. **Shading (Backlit Internal Translucency & Sculpted Bronze Rim Light)**: Tiles glow warmly from inside out toward deep jewel-saturated edges near their lead cames, with diagonal faceted glass catch-lights. Units are sculpted dark-patina bronze & stained-glass figures grounded by soft dark cast contact shadows and bright upper-left candle-gold rim highlights.
3. **Texture (Glass Bubbles, Rippled Striae, Fracture Crazing & Forged Patina)**: Offscreen-baked glass ripple grain, trapped micro-bubbles, glowing molten hairline cracks on fractured tiles, and brushed bronze patina on HUD frames. Lettering uses sharp chiseled serif display titles paired with crisp tabular UI figures (`>= 14 px`, `>= 4.5:1` contrast).

---

## 4. Palette & Lighting

- **Stage Light Logic**: Deep midnight-obsidian cathedral surroundings (`#090B12`–`#121520`) framing a warmly lit focal stained-glass diorama, lit consistently from **upper-left (315°)** plus **warm underside candle pools**.

| # | Color | Base / Shadow Shade | Role |
|---|---|---|---|
| 1 | **Bell-Tower Obsidian** | `#121520` / `#080A10` | Deep atmospheric backdrop, edge vignette, hammered lead cames & cast shadows |
| 2 | **Cathedral Slate** | `#232B3D` / `#161C29` | Vaulted stonework silhouettes, unlit chasm walls, HUD plaque fill |
| 3 | **Candlelight Gold (Hero Exclusive)** | `#F7C45F` / `#B87A1E` | **Hero-only color** — active Warden crest, Prism Refraction beam, golden move-rim glow, victory stars |
| 4 | **Chartres Cobalt** | `#2F72BA` / `#1A4273` | Player Warden crystal cores, deep backlit sapphire water canals, calm mid-value glass |
| 5 | **Verdigris Glass** | `#3B947E` / `#1E594B` | Mossy leaded terrace tiles, ally prism-ward glow, healing/shield accents |
| 6 | **Warm Ochre Sandstone** | `#C48E54` / `#7A5127` | Elevated cathedral walkways, leaded buttress cover pillars, warm neutral high-ground |
| 7 | **Carmine Fracture (Hostile)** | `#DF3F50` / `#8A1C2A` | Enemy Obsidian Reaver cores, hostile threat telegraph arcs, lethal damage preview & tile cracks |
| 8 | **Alabaster Specular** | `#F8F2E4` / `#CFC2A6` | High-contrast HUD lettering, glass bevel catch-lights, shield-deflect spark cores |

---

## 5. Frame at 1280×720 & 4 Visually Distinct Shot Layouts

- **Top HUD (`y: 10–74`)**: Left Mission Goal Plaque (`x: 16–244`), Center **Turn Order Ribbon** (`x: 266–1014`, 7–8 medallions), Right Weather & Controls (`x: 1036–1264`).
- **Hero Playfield (`x: 28–952, y: 84–612`)**: 2.5D beveled `9×8` isometric stained-glass diorama (`TW = 94 px`, `TH = 47 px`, `ELEV_H = 18 px`, `SLAB_H = 20 px`), zero overlap with HUD.
- **Right Floating Damage Forecast Card (`x: 964–1264, y: 92–346`)**: Appears on target hover/preview — shows `Before -> After` damage math, hit %, modifier breakdown, lethal badge, and Fracture Risk warning.
- **Bottom Action Dock (`x: 16–1264, y: 618–686`)**: Selected Warden portrait/HP/AP, 3 unique-hotkey abilities (`[1]`, `[2]`, `[3]`), `[SPACE] END TURN`, `[Z] UNDO`, and compact 2-line Combat Feed.
- **Bottom Slim Content Strip (`x: 0–1280, y: 690–720`)**: `VITRAIL  •  ACT II: MAP 7/18  •  6 CLASSES  •  18 ABILITIES  •  4 WEATHERS  •  4 OBJECTIVES  •  3 DOCTRINES  •  [M] MUTE  [C] ATLAS`.

### Four Distinct Contact-Sheet Silhouettes
1. **`01-cover-refraction.jpg`**: Wide `9×8` isometric combat — kinetic golden Prism Refraction beam bouncing off an ally's raised crystal shield into an Obsidian Reaver, spreading tile fracture cracks under shooter, live Damage Forecast Card (`DMG 6 -> 15 • 92% • LETHAL`), Turn Order Ribbon, translucent backlit move/attack rims.
2. **`02-close-miss-feedback.jpg`**: 1.45× zoomed close-up over a raised bridge choke-point (no right forecast card; wide bold kinetic top banner) — enemy bolt deflecting off a Warden's Leaded Buttress Pillar with bright prism sparks and **`MISS — FULL PILLAR COVER (-45%) + LOW GROUND (-15%)`** + `ROLL 61 vs 32% HIT`.
3. **`03-rose-campaign-atlas.jpg`**: Full-screen world-crafted **Cathedral Rose-Window Campaign Atlas** (circular radial stained-glass layout holding 18 clickable map petals across 3 Acts) + right-hand 6-Class Squad & Combo Synergy preview panel.
4. **`04-victory-codex.jpg`**: Centered leaded-glass **VICTORY PLAQUE** over the dimmed glowing battlefield — `MAP 7/18 CLEARED`, 3 Gold Medallions, tactical breakdown (Peak Refraction Chain, Cover Deflections, Elevation Bonus), unlocked Glass Relic, and `NEXT MAP [ENTER]` / `REPLAY [R]`.

---

## 6. Signature Mechanic — Prism Refraction & Fracture

- **Reward**: Fire a ranged or beam ability *through* an ally unit (in Prism Stance or passive Lens) or a board **Crystal Spire** to bend the ray around full cover and amplify damage (**`+50% DMG per bounce`** — e.g., `6 DMG` base -> `+4 HIGH GROUND` + `+5 PRISM CHAIN` = **`15 DMG LETHAL`**).
- **Risk**: Firing a refracted beam fractures the stained-glass tile beneath the shooter (`CRACKED: -30% DEF`); a second fracture or enemy knockback **shatters** the tile into a lethal chasm!
- **Still-Image Proof**: One glance shows the bent golden light ray reflecting off an ally's raised hexagonal prism shield into a shattering enemy AND glowing molten fault-lines spiderwebbing across the shooter's tile.

---

## 7. Content Axes (Real, Playable, Data-Driven)

- **18 Tactical Maps** (3 Rose-Window Acts × 6 maps, unique height/cover/canal/crystal layouts)
- **6 Player Warden Classes** (Prism Arbalest, Siphon Thurifer, Belfry Ram, Censer Halberdier, Glassblower Sapper, Rose-Warden) — **18 Active & Combo Abilities**
- **6 Enemy Obsidian Archetypes** (Shard Reaver, Obsidian Hulk, Lead Arbalest, Blight Caster, Fault Sapper, Bell-Golem Boss)
- **4 Cathedral Weathers** (Vesper Calm, Candle-Draft, Shatter-Storm, Nave Eclipse)
- **4 Mission Objectives** (Defeat Force, Hold Belfry, Escort Relic, Shatter Idol)
- **3 Difficulty Doctrines** (Apprentice, Master, Glassbreaker) + **Seeded Skirmish Mode**

---

## 8. Cover Moment Choreography (`01-cover-refraction.jpg`)

- **Map**: *Act II, Map 7/18 — Belfry Span* (3-tier stained-glass diorama split by a luminous sapphire canal and linked by a cracked ochre bridge with leaded buttress pillars).
- **Action Peak**:
  - **Left High Terrace (Elev +2)**: Player **Prism Arbalest** in recoil pose fires a blazing golden **Refraction Ray** downward — glowing orange-crimson fracture lines spiderweb across her cracked glass tile beneath her boots.
  - **Center Bridge (Elev +1)**: Allied **Siphon Thurifer** holds aloft his hexagonal verdigris-gold crystal shield — the beam strikes it in a crisp prismatic flare and bends 75° around a leaded stone buttress straight into a flanking **Obsidian Shard Reaver**!
  - **Right Ledge (Elev +1)**: Kinetic starburst + faceted crimson shards erupting off the Reaver with **one bold impact badge** (`DMG 6 -> 15 • PRISM CHAIN x2`) paired with the right-side **Damage Forecast Card** (`92% HIT • +4 HIGH • +5 PRISM • LETHAL` / `RISK: TILE CRACKED`).
  - **Supporting Battle Context**: Allied **Belfry Ram** & **Censer Halberdier** holding the lower bridge against an **Obsidian Hulk**, **Lead Arbalest**, and **Blight Caster**; backlit amber move-rims and crimson attack-rims preserve 100% of the glass tile detail; zero floating text-label soup.
