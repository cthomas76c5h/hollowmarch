# Exploration and battle in one place: plan

From the ninth review: arrive at a place, walk it, fight in it, and come back to see what changed. Avel is the example. One environment is shared by the walk-around and the battle. Each mode has its own interaction rules, and scenario state sits on top. This is a design only: no code has changed.

## Current state

**Battle pipeline**
- `fields.js` builds each expanded field with `widen(old, data, painted)`. The result is `{ rows, W, H, T: 20, draw, front, ambience, places, remap, old }`.
  - The data comes from `rules/wide-<place>.js` (ROWS, XS/YS/MOVES, DEPLOY, KEEP, MOVED, PLACES).
  - The painter is `make<Place>Wide(20, opts)` (e.g. `avelwide.js`, which uses the `art/kit20.js` buildings and props).
- `tactics.js` shows the field through `stage/view.js` (a 400×225 window, frozen standard).
- `stage/stage.js` draws units at `spriteScale = 0.8`.

**Walk-around pipeline**
- `interior.js` (`Interior`) walks a room from `rooms.js` or a region file:
  - `grid` (letters), `solid`, `exits`, `start`/`startAt`;
  - `paint(Pix)`, `anim`, `over`;
  - `npcs` and things to look at, each `{ at, when, lines, draw }`;
  - `intro`, `onEnter`.
- It uses fixed 16 px tiles and a 320×180 view. The camera already scrolls for rooms larger than the screen (`camFor`).
- Wren is the 24×24 cast frame. NPCs are drawn by each room's own functions, recoloured militia sprites.
- `game.js` `enterRoom(id)` opens a room, and its `onExit` decides which chapter follows.

**The two already share a place, but on the old maps.** These hubs are already built from their battle's grid and picture:

| Hub | Battle | Hub built from (old, 16 px) | Battle now fought on (wide, 20 px) |
|---|---|---|---|
| `charter.js` Avel | avel, lamps | `rules/avmap.js` ROWS + `avel.js` picture() | `rules/wide-avel.js` 32×26 + `avelwide.js` |
| `hollowfolk.js` the village | hollowwood | `hollowwood.js` rows + picture() | `rules/wide-hollowwood.js` + `hwwide.js` |
| `morna.js` Cassiel | cassiel (and harbour) | `rules/csmap.js` + `cassiel.js` | `rules/wide-cassiel.js` + `cassielwide.js` |
| `exile.js` the upper ferry | exile | `rules/thmap.js` + `ferry.js` | `rules/wide-exile.js` + `ferrywide.js` |
| `capital.js` / `endings.js` (starnight) | square | `throne.js` HUB_ROWS + hubPicture() | `rules/wide-square.js` + `squarewide.js` |

So the principle exists, but the expansion broke it. The player walks a 20×11 Avel at 16 px with the old art, then fights in a 32×26 Avel at 20 px with the new art: two Avels. Fixing this is a repair, not a new feature.

**Precedent.** `campfire.js` already stages a non-battle scene on a wide field (`FIELDS['camp-*']`). It uses `Stage`, the battle's sprites and `field.remap` to carry old positions over. The walk screen should follow the same pattern.

**Bespoke rooms with no battle counterpart** (out of scope; they stay rooms):
- `rooms.js` city, court and hollowmarch (home);
- `lockhouse.js`, `cityleft.js`, `beforecrown.js`.

Home has no battle, so it belongs in the outdoor-asset consolidation instead.

## Proposed shared representation

**A place is defined once:**
- **Ground:** `rules/wide-<place>.js` ROWS and their state variants (Avel already has `LAMP_ROWS`, derived from ROWS).
- **Painter:** `make<Place>Wide(T, state)`, one painter that takes a state (e.g. `{ night, burned: [...] }`), cached per state.
- **Named points:**
  - `PLACES` already names tiles.
  - Add `PROPS` (pure data): the well, stalls, hives, garden beds and benches that `avelwide.js` currently places inline. The painter draws from that list, and the walk layer blocks those tiles.

**Each mode adds a layer on top.**

- **Battle layer (exists):** DEPLOY, KEEP, MOVED, the chapter's scenario. Props stay decorative in battle; the rules are frozen.
- **Walk layer (per hub file):**
  - Solidity comes from the row letters, as `GRID` does today (f/h → `#`, v → hall, T → plinth, …), plus PROPS.
  - Exits, start, NPCs and things keep their existing old-coordinate `at`s, passed through the same `remap()` the battle uses.
  - A per-hub `WALK_MOVES` override handles points that land inside a now-thicker wall.
  - The lines are untouched.
- **State layer:** read from the save, choosing the rows variant and the painter state.
  - Avel before = day rows, day painter.
  - The Nine Lamps = `LAMP_ROWS`, night painter.
  - After = day light with `av.burned` halls as ash on their footings, plus the reading-room lamp.
  - This replaces `charter.js aftermath()`, which overlays pixels at old 16 px coordinates.

**Engine: generalise `Interior`, don't fork it.**
- A room may give `place: { field, state }` in place of `grid`/`paint`.
- When it does, the world is drawn at the field's T through `View` at 400×225, and people through `Stage`/`spriteOf` at 0.8, exactly as in battle. Wren looks the same walking as fighting.
- Rooms without `place` keep the current 16 px path, so the bespoke rooms are unaffected.
- NPC `draw` functions on migrated hubs become sprite specs (`cls`, `look`, palette map), using existing troop and cast art only.

## Migration order and effort

| Step | Work | Effort |
|---|---|---|
| 1 | `Interior` gains `place`: View camera, Stage sprites, remapped points, per-state paint cache. A test for every migrated hub: start, exits, NPCs and things stand on walkable ground reachable from the start. | 1–2 sessions |
| 2 | **Avel pilot.** The hub on `FIELDS.avel` by day; PROPS exported from `avelwide.js`; NPCs and things remapped; the after state from `av.burned` on the wide halls; Nine Lamps unchanged. Screenshots: hub → Sanctuary → Lamps → after, same framing. | 1–2 sessions |
| 3 | **The village** (`hollowfolk.js` already imports the wide remapper for its house count): before, and after (lost houses as ash) | 1 session |
| 4 | **The upper ferry** (`exile.js`): BYRE, HOUSE and BEACON standing or burned after | 1 session |
| 5 | **Cassiel** (`morna.js`), and its harbour return | 1–1.5 sessions |
| 6 | **The capital** (`capital.js` and `endings.js` starnight together, since they share `hubPicture`) on the wide square | 1.5 sessions |
| 7 | Retire the old pictures from hub use. `<id>16` fields stay only for `fieldcheck --old` regressions. | 0.5 session |

Avel first: it has the richest new art (the kit), two battles on one place, and a clear before/fire/after arc.

## Post-battle consequences on the shared map

Consequences are drawn from existing save state, with no cutscene and no new text:

| Place | State it reads | What the map shows |
|---|---|---|
| Avel | `av.burned`, `av.carried` | Burned halls as ash on stone footings (the Lamps painter already draws this; feed it the real list); one lamp lit in the reading room |
| The village | `hollowfolk.js` outcome (houses standing) | Lost houses as ash rings; standing ones lit |
| The upper ferry | Byre, house, beacon | Burned or standing |
| Everywhere | NPC `when` (already used: `wenna` → `wenna2`); the overworld's `worldpaint.js` flags (already repaints fires) | Who is present before and after |

## Risks

- **Scale:**
  - Wide hubs are about four times the old area: Avel goes from 320×176 to 640×520 px.
  - Walking takes longer: tighten `STEP` (about 130 ms at 20 px), start Wren near the people who matter, and let held direction keys run.
- **Placement:**
  - Remapped NPCs and things can land in walls that grew thicker. Handle this with `WALK_MOVES` overrides and the reachability test.
  - Multi-tile things (halls, tables) need their areas widened to cover the new door tiles.
- **Sprites:**
  - Hub NPCs move from hand-offset 16 px drawing to the battle's 0.8 Stage sprites.
  - The art is user-supplied, so reuse existing troop and cast sprites only. Any missing look waits for the user's art.
- **Frozen narrative:**
  - No new lines.
  - New props (well, hives, stalls) are solid but not examinable unless an existing line already fits. Only lines that already exist in the hub files and in `afterLines()` are used.
  - Aftermath is visual only.
- **Frozen balance:** battle rows, deploys and scenario points are unchanged. PROPS never enter the battle rules.
- **Performance:** the wide painters are per-pixel and heavy. Paint each state once and cache it, as `hollowwood.js` CACHE does.
- **Shared pictures:** `capital.js` and `endings.js` must move together.
