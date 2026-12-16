# Hollowmarch 1.0: where the game stands (audit, 2026-12-16)

The director's 1.0 direction is in DIRECTION.md ("Hollowmarch 1.0", Dec 16). This file measures the current repository against its release checklist. Each status rests on evidence in the code. Nothing here is a plan to add content.

**Status key:**
- **met:** true now;
- **partial:** the base exists but falls short of the standard;
- **gap:** missing;
- **unmeasured:** no evidence yet.

## The release checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | Every chapter enjoyable and tactically distinct | partial | 21 battles are registered (rules/campaign.js `CHAPTERS`) and their objectives already vary (see the chapter table below). But Avel and the Nine Lamps have no clean win in 120 bot runs (docs/playtest-5/BASELINE.md), and no chapter has been reviewed against a single standard. |
| 2 | Finished artwork for every playable character and class | partial | The user's sprites cover all 8 base classes and all 17 promoted classes (art/). Portraits: the painted busts were rejected, and dialogue uses enlarged pixel sprites. Whether named characters and enemy commanders look distinct enough is unaudited. |
| 3 | All intended combat animations | partial; needs a ruling | Combat plays on the map (stage/choreo.js): swing arcs, hit-stop, camera punch on crits, light flashes. There is no GBA-style battle screen with per-class attack animations, so a promoted unit gets new art but no new attack. |
| 4 | Progression, promotions, equipment, economy balanced | partial | Bot campaigns finish all three acts without forced wins. The promotion curve looks early: the Avel start save has 11 of 16 units promoted by mid-Act II. The economy refactor was deferred. |
| 5 | The narrative edited and polished | partial | Story work stopped on Dec 14 after a 6.5/10 external review. Chapter numbering is inconsistent: "Chapter 5" comes before Avel, Avel and the Upper Ferry have no number, and Act III titles repeat. |
| 6 | All five endings satisfying and verified | partial | All five endings can be reached by forced sims (tools/campaign.py `--ending`), and test/endings.test.mjs covers them. Whether they satisfy hasn't been judged since the story stopped. |
| 7 | Music and sound complete | gap | Six tracks (home, night, camp, road, battle, city) and two stings (victory, defeat), all synthesised (stage/music.js). There are 11 sound-effect cues. The table below maps them to the director's ten purposes. |
| 8 | Menus, controls, tutorials, forecasts intuitive | partial | The forecast shows the chance to kill and to die, with reasons, and promotions are previewed (README). No tutorial or onboarding code was found. |
| 9 | Human playtesting of the whole campaign | gap | playtest-5 is frozen with recording and replay (builds/playtest-5) and awaits a player. There are no human testers. |
| 10 | Distributable without developer tools | gap | `play.cmd` needs Python, and ES modules won't load over `file://`. |
| 11 | No game-breaking bugs or progression blockers | unmeasured | The bot campaigns complete with no errors. Act III registers four chapter pairs (see "Possible dead content"); whether each is reachable needs checking. |
| 12 | Title, opening, epilogue and credits | partial | The epilogue cards are written (afterwards.js `AFTER`), with shared cards for A supports. No credits were found. |

**Verified: 0 of 12.** Items 2, 3, 7 and 9 depend on things only the user can supply: art, a ruling, or players.

## The chapters as battle types

The director's seven battle types, against the objectives in the registry:

| Chapter | Objective | Type |
|---|---|---|
| Prologue · The Last Command | ride Garran to the ship, or fell Rhosk | Escape / Seize |
| 1 · Smoke over Hollowmarch | fell Odo or hold his fort; Odo comes down on turn 14 | Seize |
| 2 · The False Crown of Greywater | fell Vantry or take the keep; paid soldiers near him | Boss / Seize |
| 3 · Crownfall | survive 14 turns, or fell Seraphine; villages pay for reinforcements | Defense |
| 4 · The Forty-Seventh Village | hold the burning village until turn 10 | Defense / Rescue |
| 5 · The Way Under the Leaves | escort the Hollow Folk west | Escape (escort) |
| Avel · Sanctuary | carry out what the halls hold before the fire reaches them | Rescue |
| Avel · The Nine Lamps | light three lamps in fog while protecting the hiding rooms | Seize (multi-point) |
| The Upper Ferry | take Thale west; a rider can carry him | Escape (escort) |
| 6 · The Moneychangers | take the vault; counting houses pay, watch posts hire | Siege, with an economy |
| 7 · The Harbour Chain | hold the winch for three turns on a one-tile mole | Defense (chokepoint) |
| The Throne Below | Wren holds the throne before turn 13 | Seize (race) |
| The Square | free Seraphine, then get her out west | Rescue / Escape |
| What the Genealogist Kept | reach the rolls before the fire does | Rescue (of evidence) |
| The Kings Who Were Asked | reach the stair before turn 12; sleeping statues | Seize (race) |
| The King's Star | the seat or Morvane before the light reaches it | Boss / Seize |

**What the table shows:**
- **Rout is missing.** No chapter tests plain offensive efficiency, where the player gets to feel powerful.
- **Siege is thin.** Cassiel is the only one, and it is about money.
- **Fire is overused.** Hollowwood, Avel and the Genealogist are all "something burns toward you". In Phase 2, one of them should become a different kind of battle, by changing its map rather than adding a mechanic.

## Possible dead content

These later Act III chapters duplicate the depths in title or role:
- `capital` (Chapter 8)
- `cellars` (Chapter 9)
- `charter` (Chapter 10)
- `kings` (Chapter 11)
- `star` (Chapter 12)

The depths that replaced them are `square`, `genealogist`, `processional` and `shaft`. Phase 2 starts by finding out which are reachable. A finished game ships no unreachable chapters.

## Music against the director's ten purposes

| Purpose | Now |
|---|---|
| Title theme | the home tune, reused |
| Campaign map | `road` |
| Player phase | `battle` |
| Enemy phase | the same track: gap |
| Castle battles | `city` (partly) |
| Recruitment | gap |
| Promotion | gap (the level cue only) |
| Character death | gap (the `die` sound only) |
| Final battle | gap |
| Ending and credits | `night` / `home`; no credits |

## The order of work

These follow the director's phases, with the existing tools:

1. **Phase 2, refinement:**
   - find which Act III chapters are dead, and settle the numbering;
   - review one act at a time to one standard: tactical personality, an achievable best outcome, pacing, dialogue cuts;
   - fix maps before numbers;
   - measure first-playthrough time, using the bots' turn counts and the reading pages.
2. **Phase 3, presentation:**
   - rule on the battle screen;
   - list the art each character still needs, for the user to supply;
   - fill the music gaps above, then credits.
3. **Phase 4:** human playthroughs of the whole campaign, in different orders and with different armies.
4. **Phase 5:**
   - a no-install build: bundle the modules into one file so the game opens from disk;
   - onboarding, settings, final regression.
