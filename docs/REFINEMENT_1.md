# The first refinement pass: results (2026-12-16)

The direction is in DIRECTION.md, "The first refinement pass".

**Evidence.** Every figure below is **bot evidence** unless it says otherwise. No human has played any of these changes. playtest-5 stays the frozen baseline. All runs use its Avel start save: the real mid-game company of 16, with Act I, the Hollowwood and Cassiel behind them.

**The diagnostic.** `variants.py` (scratchpad, not shipped) replays one battle from that save with the chapter changed one way per variant: 10–20 seeds × the engine's three bot styles. It can add two stand-ins for a player who has read the goal:
- **errands:** the engine's own `errandOf`, which sends the nearest free unit to an objective;
- **a courier:** one named unit walks the shortest route to an objective; the bots play everyone else.

A clean win by either proves a legal sequence exists. Failing to find one proves nothing.

## P0: Avel, Sanctuary

**Finding: a complete rescue was impossible.**
- Every enemy burns the hall it stops in, from `raze: 2`.
- Two enemies start one and two tiles from the library's and the east hall's accounts.
- Ignoring every enemy, the fastest unit in the company (Garran, a paladin, move 8) reaches the library on turn 3 and the east hall on turn 4.
- In 60 runs across every style, with and without the hub's finds, the Scripture, the letter and the Chronicle were all burned by torches on turn 2. Zero clean wins.

The rescue had not been designed hard. It was impossible by arithmetic: the burning came a turn before anyone could arrive.

**What was tried (20 seeds × 3 styles each):**

| Variant | Clean wins, plain bots | Clean wins, errand bots |
|---|---|---|
| As built, torches from turn 2 | 0/60 | 0/60 |
| Torches from turn 4 | 0/60 | 0/30 |
| Torches from turn 4, the two hall-side enemies moved back | 0/30 | 0/30 |
| **Torches from turn 5** | **1/60** | **14/60** |

**Changed:** `raze: 2` became `raze: 5` (rules/campaign.js), and the goal now says "from the fifth turn".
- **The fiction:** Calder lets the birch fire do the work first, so it looks as if it spread. He sends torches in only once his guides hold the gates on turn 4. This is the scorch lines' point: "Fire doesn't choose. Someone did."
- **Two clocks now:** the fire reaches the east halls around turns 4–5 (the cistern find stops it), and the torches come from turn 5.

**What it plays like now:**
- **Military victory:** still open to every style; all wins in 60.
- **A complete rescue:** achievable, and only with intent. Errand bots win clean 14 of 60 times, plain bots once.
- **The cost of trying:** errand bots lose 3–4.8 units, against 1–3 when not trying. A reckless rescue is a real risk.
- **Not changed:** no enemy stats, no deployment, no new mechanic.

## P0: Avel, the Nine Lamps

**Finding: already solvable.** The gap was discoverability, not balance.
- Every objective is 1–3 turns from the reading room. The hiding rooms are due on turns 5 and 6.
- **Aggressive bots** light all three lamps on turn 3, which ends the battle before the north-west hall is reached. They secure 1 of 2 rooms.
- **Cautious and tactician bots** freeze in the fog and run out the night. They draw 15–18 of 20.

**With a courier strategy:** couriers fetch both rooms first, and the last lamp waits until they're out.

| Couriers | Style | Clean wins |
|---|---|---|
| Dunmore to the north-west, Rook to the south-east | aggressive | **20/20** |
| | tactician | **13/20** |
| Garran sent instead | tactician | **Merrin dies 17/20** |

Garran's job is guarding Merrin. That is the chapter's intended trade-off, working.

**Changed:** one clause in the goal, "the battle ends at once: reach anyone hiding first". No balance change.

**Open, narrative (P2):** saving the hiding people is remembered nowhere after the battle (charter.js `lampsOutcome`). A complete victory should change something afterwards.

**Open, bots:** the cautious bot's fear of fog is a bot limitation, not evidence about the chapter. Only a human can tell whether the fog reads as too punishing.
