# Battlefield scale review, Acts II and III (Dec 16)

The director's directive (Dec 16): map size is a tool for pacing and variety, not a measure of quality. Use a deliberate mix of small, medium and large fields, as GBA Fire Emblem did. Review the existing maps for unnecessary movement, empty space, encounter density, composition and engagement, with the Genealogist, the Nine Lamps, the Processional and the King's Star first. Present any change of dimensions before implementing it. The director approved proposals 1–3 and held the Hollow Way; the outcome is at the end. The review is closed.

Reference sizes: **small** 20×14, **medium** 28×22, **large** 36×28, **grand** 48×36. The screen is 20×11.

## Evidence (bot, not human)

The evidence is the first-refinement after-batch: 9 full campaigns (aggressive, mixed and cautious bots), counting every battle attempt. It is automated play only.

**Engagement** is attacks per blue action. The rest of a unit's actions are moves and waits, so low engagement means turns spent walking. Defence and objective chapters are low by nature, so this measure flags a field for a look; it is not a verdict on it.

| Chapter | Act | Field | Size class | Turns (limit) | Engagement |
|---|---|---|---|---|---|
| Hollowwood (the 47th village) | II | 36×26 | large | 10.5 (10) | 0.18 |
| The Hollow Way | II | 40×24 | large+ | 11.1 (16) | 0.15 |
| Avel (Sanctuary) | II | 32×26 | medium-large | 8.7 (12) | 0.24 |
| **The Nine Lamps** | II | 32×26 | medium-large | 10.5 (14) | **0.10**, the lowest in the campaign |
| The Upper Ferry | II | 32×22 | medium | 5.6 (10) | 0.44, the highest |
| Cassiel (the moneychangers) | II | 32×24 | medium-large | 15.0 (17) | 0.16 |
| Cassiel harbour | II | 36×26 | large | 6.1 (12) | 0.23 |
| The Throne Below | II | 28×17 | medium | 9.2 (15) | 0.34 |
| The Square | III | 32×24 | medium-large | 5.8 (12) | 0.34 |
| **What the Genealogist Kept** | III | 24×13 | small | 6.8 | 0.30 |
| **The Processional** | III | 36×19 | long | 11.7 (12) | 0.21 |
| **The King's Star** | III | 32×23 | medium-large | 8.7 (13) | 0.29 |

For comparison, Act I's Greywater is 40×32 at 0.12. It is outside this review's scope and is noted only.

## Proposals

Five changes, ordered by evidence.

1. **The Nine Lamps: play it on the College only, about 22×20 (small-medium), instead of the whole city (32×26).**
   - Every objective is east of the run: the three lamps and the two hiding places (x 15–28).
   - The west town is only the road the dark walks in on. The pairs enter at the west edge and spend turns crossing it.
   - The proposal is a window on Avel's one geography (columns 10–31, rows 2–21), not a new map. The dark comes in at the bridge and the two fords instead, and over the east terraces from turn 5 as now.
   - The same place the next night, made close: lamplight, the dark near.
   - Cost: the complete-rescue evidence (docs/evidence/lamps-complete.json) must be redone, and the turn limit re-tested; it will likely drop from 14.

2. **The Processional: 36×19 to about 30×17.**
   - Keep all nine figures and the empty plinth, and keep the puzzle: the files stand on the road's edges with one row between.
   - Put a figure every 5 tiles instead of 6, and make each aisle two rows deep instead of three.
   - The bots use 11.7 of the 12 turns, and the cautious bot times out, which is walking time, not fighting.
   - Its long, single-axis identity stays; only the dead distance goes.

3. **The King's Star: 32×23 to about 26×19.**
   - Take about 6 columns out of the west floor between the stair and the ring: the stair-to-ring walk drops from about 16 tiles to about 10.
   - Take two rows out of the rock corners.
   - The ring, the benches, the seat and the four gaps stay as they are, so the central structure fills more of every screen.
   - Re-time the Star's band to the new width so that it still reaches each place on the same turn.
   - Re-place the arcade's six broken columns and the rubble in proportion.
   - The finale becomes the most concentrated arena, not the widest.

4. **The Hollow Way: 40×24 to about 32×20 (medium-large).**
   - It is the widest Act II field. It is a road through the wood, and much of its length is approach.
   - Low priority; it needs its own look before a firm number.

5. **Hollowwood: hold for now.**
   - Its engagement is low because it is a defence against fire on a clock, where waiting is the play.
   - Shrinking it would change the fire's timing, which is not shown to be a problem.
   - It can be revisited after human play.

**Keep as they are**, with the reasons:
- **The Genealogist:** it is already the smallest field (small class) and one of the densest. Its weakness is visual: the archive should feel enclosed and dense. That belongs to the art polish backlog (DIRECTION.md), not to its dimensions.
- **The Square:** a broad urban field suits the promoted army, and it is dense.
- **Avel (Sanctuary):** medium-large, the first production chapter, with P0 just closed on it.
- **Cassiel:** the siege; large is earned.
- **The harbour:** its battles are short (6 turns) and engagement is ordinary.
- **The Upper Ferry and the Throne Below:** already dense.

The result is a mixed run:
- Act II: large, large, medium-large, **small** (the Lamps), medium, large, large, medium.
- Act III: medium-large, small, **long and narrow**, then a **concentrated** finale.

## How each change would be made

Each change would be made one chapter at a time, in its own commit:
- Edit only the field data (rules/wide-*.js or avel-place.js), the deploy and the painter's coordinates.
- Re-run the chapter's sims against the baseline, checking win rate, turns, engagement and down-per-win.
- Redo any complete-rescue evidence and re-test its turn limit.
- Report before and after numbers.

No new mechanics, chapters or objectives.

## Outcome (Dec 16): the review is closed

The director approved proposals 1–3 as targets, not requirements, each to be made separately and checked at game scale. The Hollow Way is held for further review. Greywater is an observation only; no workstream. No campaign-wide resizing pass follows. All numbers below are bot evidence (10 seeds per bot), not human play.

| Field | Decision | Before | After |
|---|---|---|---|
| **The Nine Lamps** (3cba1eb) | Built: the College only, 22×20 (a window on Avel). The dark comes in at the two fords, the west pair a turn later (without it, Merrin fell in 3 of 10 courier games). Turn limit stays 14. | Unforced wins: cautious 1/10, tactician 1/10 | Cautious 6/10, tactician 7/10. The complete rescue was re-recorded and replays legal (docs/evidence/lamps-complete.json: won turn 6, both halls, none down). |
| **The Processional** (2e146b5) | **Kept at 36×19.** Tried 31×17 (two-row aisles) and 31×19 (figures every 5). Both cramped the groups onto the road together. The length is room to manoeuvre round the waking figures, not commuting. Only the painter changed: its geometry now follows the data. | Tactician 9/10, down 1.2 | 31×17: 3/10, down 3.3. 31×19: 5/10, down 2.1. Both withdrawn. |
| **The King's Star** (08940ca) | Built: 26×19. The stair-to-ring walk drops from 17 tiles to 12. The ring, seat and gaps fill the opening screen. The band starts at −2.5: it reaches the seat on the last turn, the drain and the west gap on the same turns as before, and the page a turn later. | Folk aside: cautious 3/10, tactician 8/10, aggressive 7/10 | Cautious 5/10, tactician 9/10 (down 4.0 → 2.5), aggressive 10/10. Folk in the gaps: 0/30 both before and after (the bots don't solve the gaps). |

The King's Star is now a little kinder to bots, from less time walking under reinforcements. Its difficulty lever stays the Act III curve (foeCurve 0.6), if human play finds the finale light.
