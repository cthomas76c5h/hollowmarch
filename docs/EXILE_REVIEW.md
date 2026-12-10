# Thale's exile: build review (2026-12-10)

Act II's fourth region, built to the region template and docs/ACT_II_PLAN.md: a hidden place found by following evidence, an escort under pursuit, and Thale met but never recruited.

## What was built

- **The way there.** Each earlier region holds one pointer to the upper ferry. When two agree, the ferry goes on the map as a lead (explore.js LEADS `thale`, world.js place at 46,16).
  - Hollowwood: Rook says the counters sell cord-paper to an old man at the upper ferry. Rook must be alive.
  - Cassiel: Bain's sale-book, against the sceptre: "Paid to O. T., at the upper ferry."
  - Avel: Merrin says someone writes every winter to ask whether the College lamps are lit. Merrin must have joined.
- **The hub** (exile.js ROOM; painter ferry.js): the ferry-house at dusk, the evening before. Three people change the battle, each through a different companion:

  | Find | Who it needs | Effect in the battle |
  |---|---|---|
  | Nell's rope | Rook | the rope parts under the second boat, so only the first boat lands |
  | Cobb's beacon | Maud | the riders on the bank road come three turns late |
  | The mule | Corlis | Thale moves one tile further |

  Thale's table holds a ledger of twelve years of quiet nights, plus its first page. This is the Answerer strand (evidence only), recorded as `thalenotes`.
- **The optional encounter** (band b12, the bounty men, near 47,18). Ways to deal with them:
  - Garran speaks to them;
  - Ysolde names their price (the existing sellsword hook);
  - pay them 150;
  - fight them.

  Any of these removes the bounty group from the battle.
- **The battle** ("The Upper Ferry", map rules/thmap.js): take Oswin Thale west along the bank road and off the field within 12 turns.
  - Boats come over at the landing, hunters come down the hill path, and riders come in from the west.
  - The battle is lost if Thale falls.
- **After:**
  - Garran and Thale: two oaths, both kept.
  - Wren asks what the Throne does when nobody asks it.
  - A letter home.
  - `leverage.thale` is set for the capital: Thale knows the way down.

## Measured

**Sweep:** 4 play styles × 2 seeds, full campaigns with the adventure, before the retune below.
- 8/8 complete, 0 forced, no page errors, nobody lost.
- Every run found all three clues, the lead, and all three finds.
- The bounty men were beaten (aggressive) or turned (the others).
- The exile was won on the first try every time, by escape on **turn 4** (turn 6 for restrained).
- Region time: **9–14 min, about 60 pages.**

**Probe:** the battle alone, Avel-end roster, 18 runs per variant.

| Variant | Before retune | After retune |
|---|---|---|
| No finds | 12/18 wins, Thale lost 6 | (unchanged) |
| All finds | 18/18, escape on turn 4.8, Thale never knocked down | 18/18, turn 6.3 |

**Retune made:** the first boat now always lands (the rope parts under the *second*), and the mule gives +1 movement instead of +2.

**Re-run after the retune** (aggressive and mixed, seed 1): both complete, 0 forced, no errors. Escape on turn 5; the region took 11–15 min.

## For the director

1. **The finds make the battle safe.** With all three, Thale never falls. This is "earned help as difficulty" working as designed: a player who skips the ferry's people gets a real fight (1 in 3 lost). But the bots find everything, and most players will too. Recommendation: accept it for now and judge it in the Act II review, alongside the other regions' first-try wins.
2. **The region is short:** 9–14 minutes against the template's 30–45. Its weight is the meeting, not the battle. Recommendation: accept (consistent with sweep decision 4); don't pad it.
3. **Region order is still fixed** by the sims' route; the ferry's lead can only complete after two regions. Recommendation: test two region orders in the full Act II review, as planned.
4. **Thale is not seen again until the capital.** The capital (*The Throne Below*) is next. It should spend `leverage.thale` and the accounts Merrin has read.
