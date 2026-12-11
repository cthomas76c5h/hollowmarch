# Screenplay study

Written 2026-12-11. This folder takes the story apart act by act, puts its spine back together as a screenplay, and records what the exercise taught. It began with Act I (Garran and Wren, then the sisters) and that is still the most worked part.

This folder began as a study that changed nothing. On 2026-12-11 the director approved the scenes then written and asked for them to be adapted, so most are now in the game's code (ten files, uncommitted at the time of writing; all 195 tests pass). `ADAPTED.md` lists exactly what changed. `docs/HISTORY.md` and the built game still win wherever a screenplay file disagrees with them.

| File | What it is |
|---|---|
| [DECONSTRUCTION.md](DECONSTRUCTION.md) | What the spine is made of, what already works and why, and the three places it is weaker than the rest. |
| [SCREENPLAY.md](SCREENPLAY.md) | Act I, *The Step*. Eleven scenes in order, then five further ones (12 to 16). Each is marked KEPT, TRIMMED, REBUILT or NEW, with a card saying what each person wants. |
| [SCREENPLAY_ACT_II.md](SCREENPLAY_ACT_II.md) | Act II, *The Keepers*. Eight scenes: three rebuilt, three trimmed, one new opening, and the act's best scene quoted whole. |
| [SCREENPLAY_ACT_III.md](SCREENPLAY_ACT_III.md) | Act III and the endings, *The Seat*. Three scenes rebuilt at the well, two endings trimmed, three short new scenes that pay threads from Act I. |
| [ADAPTED.md](ADAPTED.md) | Exactly what went into the game's code, file by file, and how to undo it. |
| [NARRATIVE_PLAYTEST.md](NARRATIVE_PLAYTEST.md) | The next step: seven open questions for readers who know nothing, and what to look for in their answers. The screenplay does not grow until this is run. |
| [LESSONS.md](LESSONS.md) | Storytelling lessons, each tied to a line in the game. |
| [scenes/](scenes/) | Every scene in the game, act by act, read from the code: source line, who wants what, best lines quoted, a grade, and what a rewrite must not break. About 215 scenes. |
| [out/](out/) | Every scene as one clean file with no working notes. The first line of each says whether it is approved, whether it is in the game, or still a draft. |

## What it read

For Act I, the current scenes in the code, not the stale transcript in `docs/storybeats/README.md`: `rooms.js` (the hearing, `CLASP`, `FAREWELL`), `company.js` (`bread`, `unsaid`, `ride`, `heir`, `sisters`, `veyr`, `oath`), `vale.js` (the parley and its three endings), `rules/campaign.js` (the Greywater win text), `endings.js` (the spring). Also `STORY.md`, `CHARACTERS.md`, `DIRECTION.md` and `PROSE_DRAFTS.md`. For Acts II and III, the three files in `scenes/` list every source line.

## Rules it kept

- Wren never calls Garran father before the spring. "Father, then. Pass the bread." stays the first time.
- "I carried you out so you could choose." is untouched. So is every line of the bread scene and the clasp scene.
- No new antagonist, place, faction or ending. The Throne does not speak. Nobody delivers a verdict on anyone.
- Current names (Agnet Fane, Dav Coldwell, Hamo Thatch).
- Every spoken line is 115 characters or fewer, so any of it could be adapted one line to a page.

## What is new texture

Three things in the Act I screenplay were not in the game before this study: Garran failing three sentences on the Greywater road while Wren waits, the split crown left on the hall floor, and Seraphine's cuff riding up at the parley. They are texture in the sense the cow and the washing are. None of them is a new fact about the world.

Acts II and III add a little more, each flagged where it appears: a burnt twist of reed, Ysolde's sword racked beside the sceptre, one remembered detail about the queen's cloak, a morning with a snare, and a latch left unmortared. One addition is larger than texture: in Act III Morvane has already written the letter of condolence for Seraphine's house. It answers a question the blind reads left open, and the director approved it on 2026-12-11. A second came later: that some of the march had wondered who Wren was and left it alone. The director rewrote that scene.

## Not tested

Nobody has played these scenes. The automated tests pass, but they check that lines load and fit, not that a scene lands. The Greywater change in particular disagrees with earlier reviews, which praised the confession as it stood. The game's original lines are quoted in `SCREENPLAY.md` beside the new ones, and `git` holds the old version.
