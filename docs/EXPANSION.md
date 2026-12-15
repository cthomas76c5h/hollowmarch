# Act I at the new scale: the battlefield expansion

The director's Battlefield Expansion directive (Dec 15) set the work: expand Act I's existing battlefields to the approved scale, chapter by chapter, without reinventing them. That scale is 20 px tiles, a 400×225 camera, 80% sprites, faction outlines, the scrolling camera, a minimap on large maps, and environmental effects (DIRECTION.md, "Battlefield scale and camera"). For each chapter this records the original and expanded size, what moved and why, the screenshots, and the test results.

## How a field is expanded

The playable ground grows; the picture is not stretched. Each expanded field has two parts:
- a data module, `rules/wide-<name>.js`, holding the new tile rows, the remap from old tiles to new, the deployments and the keeps;
- a painter, `<name>wide.js`, composed natively at 20 px in the original's palette and vocabulary.

`rules/wide.js` does the remapping. `remapper` sends every old tile to its new place: rows and columns spread apart (`XS`, `YS`), with named exceptions (`MOVES`). `relocate` walks a chapter and moves every `at: [x, y]` and every `tiles: [...]` through the remap: visits, homes, shifts, reinforcements, prisoners, the horn and caches. Text and functions are untouched. Overrides in `field.moved` cover anything that should land somewhere other than where the remap puts it.

Chapters are still written in their original coordinates (`rules/campaign.js` is unchanged) and moved onto the new field when the battle opens (`game.js`, `relocate(chapter, f)`). So the story, the dialogue, the recruitment and the objectives are the same text, and each original field stays registered as `<id>16` for regression.

**Checks.**
- `test/wide.test.mjs` (and one test file per forked field) checks that every scenario point of every chapter lands on ground that can hold it: a visit on a house, a shift's tiles inside the field, a reinforcement on passable ground. It also checks that no two points collide.
- `tools/fieldcheck.py <out> <battle> --old` opens the battle as the game does, photographs it, and plays it bot against bot on the expanded field and the original.
- Results are summarised by three bot styles × seeds: wins, turns, first contact, losses on both sides, visits and razes.

**Telegraphing (sixth review).** On every field, an enemy column due within two turns now shows:
- dust rising on the road where it will come in, thicker as it nears;
- a red mark on its entry tile;
- a flashing square on the minimap;
- "enemies coming in N turns" in the terrain panel when the cursor is on that tile (tactics.js, `coming()`).

## Prologue: The Last Command (Saltmere Harbor)

| | Original | Expanded |
|---|---|---|
| Tiles | 20×11 | **28×18** (target 16×12, "modest") |
| Pixels | 320×176 at 16 px | 560×360 at 20 px |
| Files | fields.js `saltmere16` | rules/wide-saltmere.js, saltwide.js |

The target was 16×12, but the original was already 20×11 and could not shrink without cutting the harbour. It grew to 28×18, which is still small enough to see whole in two screens.

**What changed.**
- **The town got depth.** North of the plaza are the burning houses, the baker and the chandler. The west wall and its gate are where the company comes in. South of the plaza are a row of houses and the ruin.
- **The harbour got its piers.** There are three: the Morna trader is moored at the middle one (Garran's goal, 22,8), with rowing boats at the others.
- **Landmarks were repositioned, not invented:** the well at the plaza's centre (11,7), the shuttered house (4,8), the shrine on its headland (22,1), and the stone hand on the quay (12–13,15).
- **Deployments.** The company starts inside the west gate. The Pennants are spread across the plaza, the north lanes and the quay.

**Unchanged:** the story events, the dialogue, Rhosk, Garran carrying the child, the visits (baker, chandler, shuttered house, shrine) and the goal (reach the ship, or fell Rhosk).

**Tests** (30 runs each):

| | Won | Turns | First contact | Company lost | Pennants felled | Visits |
|---|---|---|---|---|---|---|
| Original 20×11 | 23/30 | 6.5 | turn 1 | 1.30 | 6.5 | 3.0 |
| Expanded 28×18 | 29/30 | 7.4 | turn 1 | 1.07 | 4.7 | 2.7 |

The expanded prologue is somewhat easier for the bots: the ship is reached more often (9 seize wins against 1). It was left alone. It is the tutorial, its first contact is still turn 1, and the director wanted it kept intimate rather than harder. Every visit and event fires, and there are no page errors.

**Screenshots:** `prologue-opening.png` and `prologue-field.png`.

## Chapter 1: Smoke over Hollowmarch (the Twin Fords)

| | Original | Expanded |
|---|---|---|
| Tiles | 14×10 | **36×26** (target 36×26) |
| Pixels | 224×160 at 16 px, in a 320×180 frame | 720×520 at 20 px |
| Files | fields.js `ford16` | rules/wide-ford.js, fordwide.js |

This is the same valley the Fords prototype was built on (prototype.js, still at `index.html?proto=ford`). Chapter 1 keeps its own story, enemies and goal on it.

**What changed.**
- **The river runs the length of the field,** with the stone bridge (18–19,7), the timber bridge (17–18,12), the southern shallows (14–16,22), and the mill-stream's two fords (24,15), (29,15).
- **Landmarks were moved to where the land puts them:**
  - the watch post (now the mill-keeper's hut, 9,4);
  - the company's keep on the west bank (3,11);
  - Odo's fort (27,9);
  - the burnt chapel (32,13);
  - the miller's cottage (28,2);
  - the ferry-house (25,18);
  - the cache in the alder roots (12,3).
- **Deployments.** The company stands on the west bank around (12,11). Odo's men hold the bridges' far ends and the camp.

**Forts redrawn (your note: "clean up the castles and forts now they are bigger").** At 20 px the old 16 px fort sprite looked thin, and every fort looked the same. Each is now drawn natively:
- the **keep**: squared stone on a plinth, with crenels, arrow slits, a door arch and a pennon;
- the **watch post**: a timber tower on braced legs, with a thatched roof and a ladder;
- **Odo's camp**: a palisade of stakes round a grey tent, with a lance flying a grey rag;
- the **burnt chapel**: a gable, charred rafters and soot, still smoking.

**Unchanged:** the story, the dialogue, Odo Brask, the goal (fell Odo or hold his fort), the visits and the cache.

**Tests** (30 runs each):

| | Won | Turns | First contact | Company lost | Pennants felled | Visits |
|---|---|---|---|---|---|---|
| Original 14×10 | 30/30 | 3.4 | turn 2 | 0.03 | 1.4 | 1.3 |
| Expanded 36×26 | 30/30 | 7.1 | turn 1 | 0.30 | 5.5 | 1.0 |

On the old field the bots took Odo's fort in three turns, fighting almost no one. On the new field the battle lasts seven turns, and the company fights most of Odo's men on the way. That is the point of the expansion. The company's losses stay low: Chapter 1 is the second battle.

**Screenshots:** `smoke-opening.png`, `smoke-field.png` and `forts.png`.

## The woodland encounters (the Pennant camps)

| | Original | Expanded |
|---|---|---|
| Tiles | 20×11 | **24×20** (target 24×20) |
| Pixels | 320×176 at 16 px | 480×400 at 20 px |
| Files | fields.js `camp-day16`, `camp-dusk16`, `camp-deep16` | rules/wide-camp.js, campwide.js |

One field serves every roaming band (bands.js) in three lights (day, dusk and deep night), and the evening's talk round the fire (campfire.js).

**What changed.**
- **The old forest closes in** to the north and south, with a forest track to the upper ford and a deer path to the lower one.
- **The cart track runs out east** through the trees.
- **The meadow west of the brook grew.**
- **The camp itself was not pulled apart.** No line was added through it, so the fire, the tents and the evening's seats are where they were. The camp-fire scene is framed on the fire at the new size.

**Tests:** every band that fights on this field, 24 runs each (b1 and b4 at 3 styles × 8 seeds, like the rest). There is no band b2.

| Band | Original: won, turns, company lost | Expanded: won, turns, company lost | How it changed |
|---|---|---|---|
| b1 (Jory) | 12/24, 16.1, 1.38 | 11/24, 15.3, 0.83 | more talk-downs (7 against 4) |
| b3 | 24/24, 7.1, 0.21 | 24/24, 6.2, 0.21 | the same |
| b4 | 24/24, 2.0, 0 | 24/24, 2.0, 0 | a talk-down, as written |
| b5 | 24/24, 4.4, 0.38 | 24/24, 4.2, 0.46 | the same |
| b6 | 11/24, 15.0, 1.42 | 8/24, 17.3, 1.46 | harder: fewer talk-downs (1 against 8), more turn-outs |
| b7 | 18/24, 15.3, 1.42 | 23/24, 11.7, 1.38 | easier: no turn-outs |
| b8 | 7/24, 16.9, 0.79 | 13/24, 15.9, 1.21 | easier |
| b9 | 22/24, 11.1, 0.46 | 24/24, 5.1, 0.12 | easier: the band's leader is reached early |
| b10 | 23/24, 9.1, 0.62 | 21/24, 8.8, 0.29 | the same (talk-downs) |
| b11 | 15/24, 16.0, 0.88 | 24/24, 12.7, 0.62 | easier: no turn-outs |
| b12 | 17/24, 15.0, 0.50 | 23/24, 8.7, 0.75 | easier: more talk-downs |

**Reading it.** On the cramped old camp, the bots often ran out of turns while jammed among the tents. On the larger field they reach the band, or its leader, and finish. So most bands got easier (b7, b8, b9, b11, b12), b6 got harder, and the rest stayed the same. Bands are optional and repeatable, and no band's talk-down or recruitment was lost. The spread is left as it is for the human playtest to judge; no band was retuned. No page errors.

**Screenshots:** `camp-day.png`, `camp-dusk.png`, `camp-deep.png`, `campfire-dusk.png` and `landing-camp.png`.

## Chapter 2: Greywater

| | Original | Expanded |
|---|---|---|
| Tiles | 20×11 | **40×32** (target 40×32) |
| Pixels | 320×176 at 16 px | 800×640 at 20 px |
| Files | fields.js `greywater16` | rules/wide-greywater.js, greywide.js, test/wide-greywater.test.mjs |

**What changed.**
- **The castle is drawn for 20 px:**
  - a two-tile moat lined in stone;
  - an outer bailey and an inner ward, divided by an arched inner wall;
  - towers along the walls and a square-towered gatehouse with its braziers and drawbridge;
  - a bigger keep, with lit windows and the grey banner with the gilt crown;
  - a stable and siege stores inside.
- **The siege's changes are drawn from the battle state:** the drained moat as silt and puddles, the drawbridge up or down, the postern's stepping stones and door, and the rain's mud. The mud now covers 59 tiles in the low ground south of the road; the old field had 26.
- **Outside the walls:** the road winding to the bridge, a coast road with the fishers' hamlet, the sluice and the gate-stone, hedgerows, wheat, and two more farmsteads.
- **Every scripted point was placed by hand on the same kind of ground:** the keep, gate, bridge and bridge foot, the gate-stone, the sluice, the counting-house, the postern, the riders' arrival, the smugglers' landing, the horn, the road column and the four villages.
- **Three doors were moved back onto the line of march, to keep their old visit rates:**
  - the fishers' hamlet, beside the sluice: visited in 1/30 runs before the move, 20/30 after;
  - the tenant farm, nearer the camp: 7/30 before, 30/30 after;
  - the miller's widow, at the head of the camp's lane: 9/30 before, 30/30 after.

**Unchanged:** the story, the dialogue, Vantry, Captain Dunmore at the bridge foot, the sluice, turncoat and sortie routes, every timing in siege.js, and the goal.

**Tests** (20 seeds × 3 styles):

| | Won | Turns | Walked | Company lost | Garrison felled |
|---|---|---|---|---|---|
| Original 20×11 | 28/60 | 16.1 | 1.0 | 4.0 | 8.5 |
| Expanded 40×32 | 36/60 | 15.8 | 1.0 | 4.5 | 10.1 |

Greywater is slightly easier on the expanded field, by about 1.4 standard errors. The tactician bot wins 15/20 on both fields; the cautious and aggressive bots gain. Visits per run are 5.5 against 5.9. One retune was tried and reverted: moving an archer to the road hill gave an early kill and raised wins to 41/60. Left as it is for the playtest. If parity is wanted, the next lever is the arcanist in the south wood. tools/routes.py reads the sluice from the relocated chapter and needed no change.

**Screenshots:** `greywater-opening.png`, `greywater-field.png`, and `greywater-siege.png` (moat drained, bridge down, mud, postern open).

## Chapter 3: Crownfall Vale

| | Original | Expanded |
|---|---|---|
| Tiles | 20×11 | **44×30** (target 40–48 × 28–36) |
| Pixels | 320×176 at 16 px | 880×600 at 20 px |
| Files | fields.js `crownfall16` | rules/wide-crownfall.js, crownwide.js, test/wide-crownfall.test.mjs |

**What changed.**
- **The vale is whole.** Its mountains are lilac at noon. The river has three crossings: the imperial stone bridge, the stepping-stone ford and the timber valley bridge. Three passes come through the mountains: the shepherds' pass, the river gorge, and Veyr's east road.
- **The Avarran castle is redrawn for 20 px:**
  - a crenellated curtain wall with four round towers and slate cones;
  - a gatehouse on the east wall with its portcullis raised;
  - Mist banners on the south wall, and the keep flying the Star.
- **The watchtower is stone below and a timber platform above,** with the eagle over the door.
- **The Veyr camp around Seraphine's pavilion is larger,** with horse lines and a wagon. The fallen head lies by the ford.
- **Every home and visit was moved by hand onto a village tile:**
  - the shepherds' croft with its fold;
  - the watch house;
  - the deserter's farm with its fallen roof;
  - the hilltop shrine with its star;
  - the west croft and Ashby's farm.
- **The flooded ford** now covers both tiles of the wider crossing.
- **New entry points:**
  - columns from the north come in at the mouth of the pass, (15,4);
  - columns from the west come in on the west road below the castle, (0,21);
  - the horn and Petra Voss's deserters come in on a sheep-track behind the castle, (0,14).
- **The sisters' scene at the head** is framed so the dialogue box doesn't cover it.
- **The pavilion is at (27,13),** 15 tiles from the gate (12 on the old field). Seraphine's army is packed round it. A first layout with the pavilion at (30,14) was far too easy (26/30) and was replaced.

**Unchanged:** the story, the dialogue, Seraphine, the parley, the Survey (its slots pinned: the watchtower, a hill and open ground), the horn, the 14-turn limit and the rules.

**Tests** (10 seeds × 3 styles):

| | Won | Turns | Walked | Company lost | Enemy felled |
|---|---|---|---|---|---|
| Original 20×11 | 14/30 | 7.8 | 1 | 6.5 | 5.5 |
| Expanded 44×30 | 14/30 | 11.4 | 2 | 7.3 | 9.5 |

Overall the result is the same, but the styles shifted:
- **Aggressive:** on the old field, the aggressive bot reached Seraphine in about three turns and talked her down (5/10). On the wide field it overreaches and Garran falls every time (0/10).
- **Tactician:** improves, from 3/10 to 7/10.
- **Cautious:** about the same, 6/10 to 7/10.

A careful plan now beats a charge, which is the field doing its job. Worth a human playthrough.

**Screenshots:** `crownfall-opening.png`, `crownfall-field.png` and `crownfall-sisters.png`.

## Not expanded

- **The lamphouse and the descent under it** (the Lock-Keeper's Key, Act I's optional adventure). These are rooms and stairs underground, not a battlefield, and the directive's size targets don't name them. They are left at their size and kept playable.
- **The Fords prototype** (`index.html?proto=ford`) was already at the standard. Its playtest kit is docs/PLAYTEST_FORDS.md.

# Acts II and III

Expanded the same way as Act I (Dec 15). Each battle has its own `rules/wide-<name>.js` data, a native 20 px painter, and a test file that checks every scenario point of the dressed chapter lands on the same kind of ground. Each original stays registered as `<id>16`. **Underground battles were grown modestly and kept enclosed**, as the director wants for the lamphouse: room to manoeuvre, not open fields.

## Changes to the shared code

- **rules/wide.js `relocate` now also carries:**
  - `own: [[x, y, side]]`: ground held when the battle opens (Bain's counting houses);
  - lists of places under `at` and `exit`: an escort's starts and its way out, and fire lines;
  - named overrides in `field.moved`: `lists` (`'escort.exit'`), `star` (the Star's band at the shaft, which no remap can carry) and `rules` (a field may lengthen the clock).

  All of these are tested in test/wide.test.mjs.
- **rules/engine.js:** the AI now steps off the field at an escort's exit with whoever it is carrying, before anything else. The simulated company used to stand beside the exit trading blows, so the bots understated every escort chapter. This changes bot play only, on the old fields as well as the new.
- **tools/fieldcheck.py:**
  - opens any chapter as `<chapter>@<field>`;
  - `--flags=` sets the save flags the chapter expects;
  - `--level=N` stages the company at campaign strength, which late chapters need;
  - it presses through long opening dialogue before the photo.
- **hollowfolk.js `outcome()`:** reads the village's houses in the new coordinates, so the count of houses left standing is right.
- **square.js `outcome()`:** reads the water-road from the field's keep instead of a hard-coded old tile.

## Results

Bot sims compare the new field with the original. "Won" counts victories in that many runs.

| Battle | Size: old → new | Won, old | Won, new | Notes |
|---|---|---|---|---|
| Ch. 4 The Forty-Seventh Village | 20×11 → 36×26 | 9/18 | 11/18 | More houses burn on the bigger field. The fire still reaches each house on its old turn. |
| Ch. 5 The Way Under the Leaves | 20×11 → 40×24 | 31/36 | 27/36 | Road twice as long; **turn limit 12 → 16**. Both figures staged with all six parties. Plain staging gives 12/36 → 7/36, the Folk lost more often. |
| Avel · Sanctuary | 20×11 → 32×26 | 8/30 | 11/30 | One town shared with the Nine Lamps. |
| Avel · The Nine Lamps | 20×11 → 32×26 | 9/30 | 13/30 | Both plinth lamps lit in 30/30 runs. The north-west hiding room is rarely reached. |
| The Upper Ferry | 20×11 → 32×22 | 34/36 | 30/36 | Thale's road is 18 tiles (17 before). The mountains are redrawn as a range of peaks. |
| Ch. 6 The Moneychangers (Cassiel) | 20×11 → 32×24 | 2/18 | 3/18 | The company lands at the middle pier; from the west piers it ran out of turns. |
| Ch. 7 The Harbour Chain | 20×11 → 36×26 | 17/18 | 15/18 | The aggressive bot chases marines instead of holding the winch. |
| The Throne Below | 20×11 → 28×17 | 0/18 | 2/18 | Company at level 14. Most runs end when the seat breaks on turn 13, as written. |
| The Square | 20×11 → 32×24 | 0/18 | 0/18 | The bots can't win this escort on either field. Seraphine is freed later and lives longer. 32×24 rather than 32×28: the turn-12 deadline is fixed. |
| What the Genealogist Kept | 20×11 → 24×13 | 8/36 | 10/36 | Company at level 16. Kept small: the fire and the 14 turns decide which records can be reached. |
| The Kings Who Were Asked | 20×11 → 36×19 | 0/18 | 0/18 | Figures 6 tiles apart (3 before): waking one wakes fewer neighbours. |
| The King's Star (finale) | 20×11 → 32×23 | 0/18 | 0/18 | The bots lose on both fields, usually by Wren falling. 1.7 turns of approach now. |

The generic bots can't play the late Act III chapters well, on either field. Those need a human playthrough more than a sim.

## Known weak spots, for the visual review

- Cassiel and the Harbour Chain draw the town's roofs as a fairly regular grid.
- In the Way Under the Leaves, the burnt wood reads as a flat dark block with straight lines of flame.
- The hub scenes of the Forty-Seventh Village and the Upper Ferry (the walk-around before the battle) still use their old pictures. They are separate scenes and were not part of this pass.

**Screenshots:** Downloads/hollowmarch-act2-3-expansion/.
