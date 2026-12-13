# Art Bible — VITRAIL

## 1. One-Sentence Setting
A sunlit-to-vesper cathedral glassworks bell-tower at twilight, where thick faceted *dal-de-verre* stained-glass tactical dioramas float over a warm candle-lit brass lightbox inside deep midnight-obsidian vaulted stonework during a crisp mountain evening.

## 2. Light Direction & Atmospheric Lighting
- **Primary Key Light**: Upper-left (`315°`, elevation `42°`), warm candle-amber (`#FFE3A3`) casting crisp upper-left bevel catch-lights on every lead came, stone buttress, and sculpted bronze shoulder, and soft elliptical dark contact shadows (`rgba(6,8,14,0.62)`) stretching down-right beneath every figure.
- **Secondary Under-Light (Craft Signature)**: Warm molten amber-gold illumination rising *from beneath* the translucent stained-glass diorama, making walkable & active tiles glow warmly from their centers while surrounding chasms drop into deep midnight indigo.
- **Rim Lighting**: Every player Warden carries a warm gold upper-left rim stroke (`#FCE09B`); every enemy Obsidian Reaver carries a cold carmine-violet inner crack glow (`#FF4D61`) so faction identity survives both `320 px` scale and full grayscale.

## 3. Color Palette (Base + Shadow Shade + Role)
1. **Bell-Tower Obsidian**: `#121520` / `#080A10` — Outer atmospheric void, vignette, hammered lead cames, cast ground shadows.
2. **Cathedral Slate**: `#232B3D` / `#151B28` — Distant gothic stonework arches, unlit slab skirts, HUD plaque fill.
3. **Candlelight Gold (Hero Exclusive)**: `#F7C45F` / `#B87A1E` — Hero-only focal accent: active Warden crest, Prism Refraction light beam, golden move-range inner rim, active turn highlight, gold medallions.
4. **Chartres Cobalt**: `#2F72BA` / `#1A4273` — Player Warden glass inlays, deep sapphire water canals, standard backlit glass floor tiles.
5. **Verdigris Glass**: `#3B947E` / `#1E594B` — Elevated mossy glass terraces, ally prism-stance ward aura, crystal relay spires.
6. **Warm Ochre Sandstone**: `#C48E54` / `#7A5127` — High-ground cathedral walkway tiles, leaded cover buttress pillars, warm brass trims.
7. **Carmine Fracture (Hostile)**: `#DF3F50` / `#8A1C2A` — Enemy Obsidian Reaver fracture cores, hostile attack arcs, lethal HP damage preview, glowing tile fracture fissures.
8. **Alabaster Specular**: `#F8F2E4` / `#CFC2A6` — Primary HUD typography, tabular numbers, glass specular diagonals, deflection spark cores.

## 4. Outline Color & Width
- **Lead-Came Tile Borders**: Deep hammered pewter-obsidian `#0B0E16`, width `2.4 px` (scaled proportionally on close-up camera), paired with a `1.0 px` warm specular inner edge (`rgba(255,240,205,0.28)`) on upper-left diamond faces.
- **Unit & Prop Contours**: Forged dark bronze-obsidian `#0A0C12`, width `2.0 px` outer silhouette contour with crisp `1.2 px` directional rim highlight along upper-left curves.
- **HUD Frames**: `2.0 px` dark lead outer border + `1.0 px` antique brass inner bevel (`#B58842`) with corner diamond rivets.

## 5. Camera & Exact On-Screen Sizes (`1280×720`)
- **Projection**: 2.5D Isometric Dimetric (`2:1` diamond ratio).
- **Wide Combat Camera (`01-cover`)**:
  - Playfield clear box: `x = 28..952`, `y = 84..612` (board origin centered around `cx = 490, cy = 198`).
  - Tile diamond: **`94 px` wide × `47 px` tall**; Elevation tier step: **`18 px`** vertical extrusion; Base glass slab depth: **`20 px`**.
  - Player Wardens & Enemy Reavers: **`64–82 px` tall × `42–56 px` wide** (Boss Bell-Golem: **`96 px` tall × `68 px` wide**).
  - Cover Buttress Pillars: **`58 px` tall** beveled leaded stone columns with carved gothic arch cutouts.
  - Crystal Relay Spires: **`54 px` tall** faceted verdigris-gold quartz prisms resting in brass tripods.
- **Close-Up Action Camera (`02-close-miss-feedback`)**:
  - `1.45×` zoom centered on the contested bridge choke-point (`TW = 136 px`, `TH = 68 px`, units `92–118 px` tall!), creating an unmistakably different thumbnail silhouette from Shot 1.
- **Rose-Window Campaign Atlas (`03-rose-campaign-atlas`)**:
  - Radial circular stained-glass rose window (`radius = 276 px`, centered at `x = 390, y = 368`) with 3 concentric glass rings holding 18 clickable petal nodes + right-side Squad & Combo panel (`x = 720..1244`).
- **Victory Plaque (`04-victory-codex`)**:
  - Centered leaded-glass gothic cartouche (`760 × 520 px`, centered at `640, 356`) floating over the dimmed glowing conquered board.

## 6. Three Signature Details Only VITRAIL Has
1. **Backlit Dal-de-Verre Glass Facets & Trapped Air Bubbles**: Every tile displays subtle hand-rolled glass ripple bands, seeded micro-bubbles, and warm underside candle glow pooling brightest at the tile center and deepening toward the hammered lead cames — so even empty terrain reads as luminous hand-crafted stained glass.
2. **Spiderweb Fracture Fissures Bleeding Candlelight**: Whenever a unit fires a Prism Refraction combo, glowing orange-carmine hairline fault-lines crack radially outward from under its boots across the glass tile, leaking molten light from beneath — visually telegraphing the `-30% DEF` / imminent shatter risk with zero text clutter.
3. **Hexagonal Prism-Shield Flare & Bent Light-Ray**: When a shot refracts off an ally's raised crystal prism or a board spire, a crisp hexagonal golden halo flares at the pivot node with subtle chromatic dispersion edges (gold core + faint sapphire/carmine prismatic fringes) as the beam snaps around stone cover into its target.
