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

## P0: Crownfall, six of nine down

**Finding: the losses come from riding out, not from the numbers.** Same save (mixed doctrine, seed 1), 12 seeds × 3 styles, company losses only.
- **No stat lever moved it.** A smaller red war chest (600 or 300), a 12-turn limit, removing the late waves, a blunter Veyrian Blade, no enemy boosts, enemy level 4, the riders delayed to turn 7: 3.5–5.2 down per win every time.
- **Holding the castle did.** With every unit told to keep its post: cautious 0.7 down per win (12/12 won), tactician 2.5 (11/12), aggressive 4.0 (8/12).
- **Where they die:** Tobin in 33–34 of 36 runs and Maud in 27–30, at the bridge around [23,9], after riding out for the villages.

The defence already rewards a formation. The chapter told the player to leave it: Garran's only advice was "Hold the villages, Wren."

**Changed (text):** Garran now names both choices. The walls hold until the Star sets; the villages pay for soldiers, but each is a long ride from the walls. The player chooses the risk knowingly.

**Changed (as a side effect of the Genealogist's clerks, below):** units a chapter names as raiders (`razeLook`) now head for the nearest thing they may burn, instead of joining the fight once nothing burnable is in reach. In Crownfall these are Vantry's horse, who were written to burn the farms ("only they burn, Veyr never does") and mostly didn't.

| Crownfall, 12 seeds | Won | Down per win | Farms burned per run |
|---|---|---|---|
| Before: cautious / tactician / aggressive | 12 / 12 / 12 | 6.6 / 7.6 / 4.6 | 1.2 / 1.4 / 0.6 |
| After | 12 / 12 / 11 | 4.2 / 4.8 / 3.2 | 2.5 / 3.3 / 0.6 |

(The "down" here counts every fallen blue unit, so it reads higher than the 3.5–5.2 above.)

The second problem is now a real one: the farms are in danger unless someone rides for them, and riding is the risk Garran names. Losses fall by about a third. Only a human can tell whether that is enough.

## P1: What the Genealogist Kept, clerks instead of a fire

**The ruling (director):** Crewe's clerks destroy the records deliberately; no second fire after Avel.

**Before:**
- The fire came west through the stacks from turn 1.
- On a win, it burned on and took every record nobody had carried out, so ending the battle quickly cost records.
- Bots lost 0.6–2.0 rolls per run to the fire, plus whatever the win burned.

**Built:** existing mechanics only.
- No fire.
- Three of the white coats in the archive are now Crewe's clerks (arcanists, the clerk look). They wait in the stacks, a shelf from the rolls, holding their posts and striking whatever comes close.
- On turn 2 a shift sends them (`rouse`, as Odo Brask's in the Smoke). Only they destroy records (`raze: 2`, `razeLook: ['clerk']`).
- A win stops them: every record still on its shelf is kept. Speed now saves records, and the trade flips from "end it quickly, lose what's left" to "stop the clerks, or reach the rolls first".
- In fog, the clerks hide in the stacks like anyone in a forest; the goal warns they are there.
- Avel's shelves (Merrin's errand) are out of the clerks' reach (`barred`); the white coats still carry them off on turn 6.

**The engine change:** one addition to the AI, `raidOf` (rules/engine.js). A raider named by `razeLook` makes for the nearest unburned place. Before it, a raider only burned what it could reach that turn, so clerks staged anywhere ignored the rolls and went for the company. This is the only behaviour change outside the chapter's own data. Its effect on Crownfall is above.

**What was tried (10 seeds × 3 styles, the Genealogist save from an aggressive-3 campaign):**

| Clerks | Rolls scraped per run, plain bots | With errand bots |
|---|---|---|
| In the charter halls, no raid goal | 0–0.1 | 0–0.4 |
| At the stacks' east ends and the door, from turn 1 | 1.7–2.0 (unpreventable: a roll gone before the company can arrive) | – |
| The same, from turn 2 or 3 | 0 (the company kills all three on turns 1–2) | 0–1.0 |
| **Hidden in the stacks, sent on turn 2 (adopted)** | **cautious 1.0, tactician 0, aggressive 0** | **cautious 2.0, tactician 1.0, aggressive 1.0** |
| In the stacks, sent on turn 3 | 0 | 0–0.3 |

**What it plays like now (adopted):**
- Won 9–10 of 10 in every style.
- A company that goes into the stacks at once loses nothing.
- A cautious one loses the second roll on turn 2.
- Errand bots, which run for the rolls instead of the clerks, lose one or two.

**Open:** the chapter is now easier than with the fire (9–10/10 won against 6–10/10). It is one of the three Act III chapters due a targeted enemy curve (below).
