# playtest-5: the frozen baseline (2026-12-16)

This is what playtest-5 was measured as when it was cut. Every later change to Avel and the Nine Lamps is compared against it.

## Identity

- **Game code.** Commit `7e5314d` ("Playtest infrastructure"). The build copies the game files at that commit, unchanged, apart from the BUILD stamp in game.js.
- **Tools.** tools/build_playtest.py and tools/make_start.py, as of the commit that adds this file.
- **Rules fingerprint.** Every recording carries the fnv hash of rules/engine.js (rules/record.js), so `node tools/replay.mjs` can tell whether a record came from these rules.
- **File hashes.** BUILD.txt in the build lists the hash of every file.
- **Balance.** Frozen: nothing about either chapter's numbers changed for this build.

## Launching

- Double-click `play.cmd` in `builds/playtest-5/`, or run `python play.py`.
- It serves the folder on the first free port from 8095 and opens `playtest.html`, which offers three buttons:

  | Button | What it does |
  |---|---|
  | **Continue** | the march this browser already holds |
  | **New game** | Saltmere, from the start |
  | **Start at Avel** | the march as a mid-game player has it, on the road outside the College, with Avel itself unseen |

- Starting afresh clears the previous player's save and recordings, after a confirmation. Export them first.

## The Avel start save (starts/avel.json)

**How it was made:**
- `python -I tools/campaign.py <dir> mixed 1 --snapshot=avel`, a full unforced campaign: 19 battles won, none forced, no errors;
- then `python -I tools/make_start.py <snapshot> avel <out>`, which forgets everything done in Avel: the `found.av*` keys, `seen.avel`, and Avel's heard lines.

**What the player arrives with:**

| | |
|---|---|
| Battles behind them | Act I, the Hollowwood and Cassiel |
| Company | 16 named, average level about 11, eleven promoted |
| Coin | 208 |
| Position | [55, 23], at the College gate |

**Checked:** the save loads, and the College hub opens on its arrival line with no errors.

## Balance as measured (battle-odds, 20 seeds per style)

Reproduce with `python -I tools/battle-odds.py avel,lamps` (server on :8091). The run on Dec 16 matched the Dec 15 table exactly.

| | Wins | Draws | Turns | Fallen | Secured | Lost | Clean wins |
|---|---|---|---|---|---|---|---|
| Avel, tactician | 3/20 | 0 | 10.6 | 4.5 | 2.1 of 6 | 3 | 0 |
| Avel, aggressive | 2/20 | 0 | 9.3 | 4.7 | 2.1 | 3 | 0 |
| Avel, cautious | 13/20 | 0 | 11.6 | 3.5 | 1.1 | 3 | 0 |
| Nine Lamps, tactician | 4/20 | 10 | 12.8 | 1.9 | 3.2 of 5 | 1 | 0 |
| Nine Lamps, aggressive | 17/20 | 0 | 6.3 | 1.0 | 3.5 | 0.9 | 0 |
| Nine Lamps, cautious | 2/20 | 10 | 11.9 | 2.3 | 3.0 | 0.9 | 0 |

**How each battle ended:**
- **Avel:**
  - tactician: commander 14, rout 3, survive 3;
  - aggressive: commander 14, rout 6;
  - cautious: commander 8, survive 12.
- **The Nine Lamps:**
  - tactician: time 10, kindle 4, protect 4, commander 2;
  - aggressive: kindle 17, commander 2, protect 1;
  - cautious: time 10, protect 6, kindle 2, commander 2.

**What the bots show:**
- **Avel:** the cautious style wins by outlasting the fire and rescues the least. No style wins clean.
- **The Nine Lamps:** aggressive lighting wins, and no style saves both hiding rooms.

These are bot evidence, not proof of what can be won. Solvability is a separate question, for the solver.
