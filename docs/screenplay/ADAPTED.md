# What went into the game on 2026-12-11

The approved screenplay scenes were adapted into the game's dialogue. Nothing was committed; `git diff` shows all of it and `git checkout -- .` undoes all of it. `npm test`: 195 of 195 pass before and after.

| File | Change | Screenplay scene |
|---|---|---|
| `company.js` | The bread scene is marked major, so it cannot be skipped. | Act I, 2 |
| `company.js` | New camp scene `road`: Garran fails three sentences while Wren waits. Plays before `unsaid`. | Act I, 3 |
| `rules/campaign.js` | Greywater win: the confession is staged in the empty hall. "You never once let me call you father" is gone. | Act I, 6 |
| `company.js` | New camp scene `told`: Wren tells the company. Some had wondered; Maud had said it was none of their business. "Still isn't." | Act I, 12 |
| `rules/campaign.js` | Before Greywater's gate: Tamsin is met copying the gate-stone; Vantry asks for a bill. "It isn't a bill." / "Then I cannot help you." | Act I, 13 |
| `rules/campaign.js` | The crown splits: "I kept the roads." / "Four for a coffin." | Act I, 14 |
| `vale.js` | Crownfall held: Tamsin reads "Sister" and hands the letter over. Crownfall fell: the officer brings a glove, and nobody explains it. | Act I, 15 and 16 |
| `company.js` | `heir`: "Seven years." cut from Maud's line. | Act I, 7 |
| `vale.js` | The parley: the briefing is an exchange; Wren sees the mark herself; Tamsin's "Look at her hand" is gone. The evening: two hands side by side; Morvane's speech split in three. One line in the `fell` ending changed to match. | Act I, 8 and 9 |
| `rooms.js` | The gate: Wren's summary line shortened; Garran checks the clasp. | Act I, 11 |
| `game.js` | Act II opens on the burnt reed, not a menu. The two bracketed map notes are kept, at the end. | Act II, 1 |
| `rules/campaign.js` | Ysolde at the vault gate: "That was the order." Thale named by Tamsin; Garran remembers the grip. | Act II, 2 |
| `exile.js` | Thale at noon: "And which of us kept it?" replaces the two lines that answered it. | Act II, 3 |
| `capital.js` | The memorial stops at the evidence. The crown scene: the cloak, "Go on.", and Wren's hand out of her pocket. | Act II, 5 and 7 |
| `company.js` | The badge: two summary lines became one. | Act II, 6 |
| `square.js` | The back street: one sentence cut. | Act II, 8 |
| `company.js` | New camp scene `morning`: the snare. Plays after the sisters' first night. One narrator line cut from that night. | Act III, 1 |
| `shaft.js` | The stair: two lines of narration, if Garran and Seraphine both live. | Act III, 2 |
| `rules/campaign.js`, `shaft.js` | Morvane's argument: "I don't know." and "Held by whom?" | Act III, 3 |
| `rules/campaign.js` | Seraphine and Morvane: the letter for her house. | Act III, 4 |
| `shaft.js` | Under the Star: Tamsin's gloss cut; the letter line is said to Morvane, and he answers unless he fell. | Act III, 5 |
| `endings.js` | The Sister's Answer: the wire, if the morning was played. The Buried Question: the latch; the list of strata and Rook's line are gone. | Act III, 7 and 8 |

## Differences from the screenplay text

- **Stage directions are thinner.** Battle talks carry spoken lines only, so Seraphine rubbing her wrist is not in the game.
- **Lines that named someone who might be absent were reworded.** At the well Wren says "Your princess said that to me in the vale", so the line works if Seraphine is not there.
- **Act II, 1:** the game's last direction is "turns off the road", because Garran may not be alive to turn the horse.
- **Act III, 6** was withdrawn; the game's own line is better.

## Inventions now in the game

Each is flagged in the screenplay files. The two that are more than texture:

1. **Some of the march had wondered who Wren was, and left it alone** (`told`). The director's version; an earlier draft in which they knew was turned down.
2. **Morvane had already written the condolence letter for Seraphine's house.**

## Not adapted

Nothing. Every scene in the three screenplay files is in the game, except Act III scene 6, which was withdrawn.

## What comes next

The director's call on 2026-12-11: stop adding scenes and run a narrative playtest. The questions are in `NARRATIVE_PLAYTEST.md`.
