# Act II slice review: the Hollowwood (2026-12-09)

**Asked for by the director:** "approve the plan, start with the Hollowwood". The plan ([ACT_II_PLAN.md](ACT_II_PLAN.md), section 7) says the slice is built, reviewed with the same eight tests as Act I, and the director decides before any other region is built.

**I do not approve the slice here.** This document gives the evidence and my assessment. The decision is the director's.

Passing tests, careful writing, page counts and successful simulations are **not** evidence that the region is fun. Section 4 is my judgment from reading the runs. Only playing it can settle that.

## 1. What was built

**The way in.** After the Hollowmarch departure, the court's NOT YET door says NOW and opens straight into the wood. The alternative is to walk overland to the Hollowwood on the map (4,21). Leaving the Hollowmarch adds an "Act II. The Throne Below." page.

**The hub.** The Forty-Seventh Village is a walkable room painted from the battle map itself, so the houses you walk past are the houses you defend. It holds about 42 pages, all optional except the eldest. It has three finds that change the battle:

| Find | Who | Effect in battle |
|---|---|---|
| **The ditch** | The ditch-keeper | Adds a sluice on the road at (11,5). Opening it floods the ditch at x=11, and fire can't cross the ditch. |
| **The counters' promise** | The head counter | Anyone may now carry the counters out of the counting-house, not only Wren or Rook. It also opens the forest way for Cassiel (recorded only; see gaps). |
| **Rook's false trails** | Rook | The party coming round to the brook-head, behind the long-house, arrives on turn 7 instead of turn 5, and the goal panel says where. Rook's scouting is also recorded as leverage for Cassiel. |

**The optional encounter.** The outriders (band b8) are on the road home. Their leader is Brother Edric, a novice from Ansel's house.
- If Ansel speaks to him, the outriders leave ('turned').
- If they are beaten, the turn-4 riders don't come either.
- If they are left alone, the riders join the battle.

**The chapter battle**, *The Forty-Seventh Village*.
- At the end of turn 1, the Ashen Hand light a fire line at x=16. The fire spreads every turn through trees and houses, then burns out to ash.
- Houses the fire reaches are lost.
- Fire scorches anyone standing in it but never kills. Rook moves through the wood easily.
- Torch-Captain Abel Sarn holds the far road.
- **Ways to win:** kill the captain, or hold until turn 10.
- **The second problem:** the villagers in the counting-house (12,1) won't leave. Unless someone carries the counters out, the house burns with the count.

**Afterwards.** The village's state is written into the after-battle pages: how many houses came through, whether the count was saved, the ditch. Rook joins. A home letter reflects what happened.

**Supporting work.**
- New engine features: fire spread, ash, scorch, units that move easily through woods, visits only some units can make, and houses torches can't raze.
- The new rules have their own tests (`test/fire.test.mjs`, 8 tests). The full suite of 103 tests passes.
- Rook has a sprite, recruit lines and the roster entries a fallen or mended companion needs.
- **Canon fix:** Old Nan leaves the company after Crownfall in both modes. Before this fix she was still fielded and levelling in Act II. Across all 40 runs, she now appears in no Act II text.

## 2. Method, and what it can't show

**Full campaigns:** the four play styles × 10 seeds, from a new game to after the Hollowwood, in casual mode.
- The styles are aggressive, mixed, peaceful and restrained, defined as in Act I review 6.
- The mixed, peaceful and restrained styles now carry out errands: one unit is sent to the counting-house.

**Snapshot experiments:** the battle alone, replayed from a save, with and without each find, under five battle policies.

**Time:** estimated with review 6's rates.

**Limits:**
- The harness walks a fixed route.
- It knows where the counting-house is. A player has to read the hub to learn it matters.
- It doesn't get bored or attached.

## 3. The evidence

### The plan's slice criteria

| Criterion (plan) | Result |
|---|---|
| ≤250 main-path pages per region | **Met.** About 110 pages from the door to the letter, 42 of them optional hub. |
| 45–60 minutes per region | **Not met.** About 20–22 minutes. The recruit's battle is merged into the chapter (see 5b). |
| ≥3 finds with battle effects | **Met.** The ditch, the counters' promise, and Rook's false trails. Turning the outriders also removes a reinforcement. |
| ≥1 find with a cross-region effect | **Recorded, not playable yet.** `save.leverage` holds Rook's scouting and the forest way for Cassiel. Nothing reads it until Cassiel exists. |
| The recruit is fielded by default | **Met.** Rook was fielded in 40 of 40 runs. |
| Simulated with all four doctrines | **Met.** 40 campaigns, no page errors. |

### Results by play style (40 campaigns)

| Style | Won first try | How it ended | Fell (of fielded) | Houses standing (of 4) | Count saved | Ditch found | Outriders |
|---|---|---|---|---|---|---|---|
| Aggressive | 8/8 * | Captain killed 6, held 2; ~turn 8 | 33/72 | 4.0 | 1/8 | 8/8 | beaten 8 |
| Mixed | 10/10 | Mostly held, turn 11 | 52/90 | 1.1 | 1/10 | 7/10 | turned 10 |
| Peaceful | 10/10 | Held 10 | 44/90 | 1.0 | 6/10 | 7/10 | turned 10 |
| Restrained | 10/10 | Held 9 | 15/90 | 1.0 | 0/10 | 4/10 | turned 10 |

\* The two aggressive campaigns that failed in Act I never reached the wood.

"Fell" counts units who fell in the battle. In casual mode they return afterwards.

### Does a find change how the battle is played? (snapshot experiments)

**The ditch** changes the result.
- With the sluice open, 3.3–4.0 houses come through, depending on the policy.
- Without it, 2.0–2.8 come through.
- Opening the sluice costs a unit's turn on the road, early, in the fire's path.

**The counting-house is saved when someone is sent.** With an errand, 7–10 of 10 runs save it. Without one, it is almost never saved.
- Without the counters' promise, only Wren or Rook can carry the counters out. Rook is also the best unit to open the sluice, so there is a real choice between the two.
- The promise removes that conflict. This is the clearest case in the slice of a hub conversation changing a battle decision.

**Rook's false trails** keep the company standing. They don't change the village's outcome.
- This was added during the review: the hub conversation had set a flag that nothing read.
- Measured with no other finds, the share of the company still standing at the end rises:
  - 40% → 53% under the cautious policy;
  - 59% → 71% tactician;
  - 64% → 71% rescuer;
  - 31% → 35% errand.
- Errand losses fall from 3 of 12 to 1 of 12.
- With every find taken, the effect is mostly hidden: the ditch already holds the fire off.

**Without finds, the battle can be lost.** In snapshot runs with no finds, 2 of 12 aggressive and 3 of 12 errand runs lost. With every find, none lost. The full campaigns never lost, because their companies had taken most finds.

## 4. The eight tests (my assessment)

| Test | Assessment |
|---|---|
| **Anticipation** | **Good.** Smoke rises over the eastern trees in the hub, the eldest names the Ashen Hand, and the door says NOW. The Act II page and the child's hook make it feel like a new act. |
| **Curiosity** | **Fair.** The hub is small and every conversation matters, but it is one screen. The counters' line about refusing to count the answers is the only Answerer evidence. That is the right size for the director's rule, but easy to miss. |
| **Progression** | **Weak.** Rook joins and the ring is a reward, but the region gives no new class or promotion. Foes are levelled to match the company, so the company doesn't feel stronger. |
| **Attachment** | **Fair.** Edric gives Ansel a scene that only Ansel can play, and Rook has a voice. The villagers are types more than people, except the head counter. |
| **Discovery** | **Good for the ditch, weak elsewhere.** The ditch is the plan's rule working: a conversation changes the battle and the change is visible as water. The shrine line and the elixir cache are small. |
| **Replayability** | **Better than Act I's middle battles.** Outcomes really differ: aggressive play saves the houses by killing the captain, and patient play loses houses but saves people. The count is a third axis. Peaceful play saves the count most often, because it errands rather than fights. |
| **Pacing** | **Too short and too safe.** One battle, no losses, about 21 minutes. The fire gives each turn pressure, but nothing can be lost except houses. |
| **Identity** | **Strong.** No other battle in the game plays like this one. The threat is the map itself, and a tile you stood on last turn is now impassable. |

**Across the doctrines:**
- **Aggressive** gets the best village outcome (4/4 houses) and the worst count outcome. It wins by killing the captain before the fire matters.
- **Restrained** loses the fewest units and the most houses. That fits the style, but restrained players found the ditch least often (4/10), because they spoke to fewer people.
- **Peaceful** is the only style that regularly saves the count.

The styles produce different villages, which is what the plan asked for. The risk is that aggressive play is clearly best for the houses. The fire rewards speed more than defence. That is backwards for a battle whose identity is "defence against fire".

## 5. Gaps, and decisions for the director

**a. Losses are rare.** No full campaign lost. Only snapshot runs with no finds did (2–3 of 12 under some policies). Holding to turn 10 almost always wins, and the usual worst outcome is a burned village.
- **Options:**
  - (1) Leave it: the loss is the village, not the battle.
  - (2) Lose if all four houses and the count are lost.
  - (3) Make the captain advance from turn 6.
- **Recommendation: (2).** It keeps the identity (defend, don't race) and punishes only total neglect.

**b. The region is half its time budget** (about 21 minutes against 45–60).
- The plan's separate recruit battle was merged into the chapter, because Rook is the answer to the fire and that is shown in the chapter itself.
- **Options:**
  - (1) Accept a shorter region.
  - (2) Build Rook's own battle: an evacuation along forest paths, which is the plan's "evacuate" half of the identity, still unbuilt.
- **Recommendation: (2).** It also fixes the aggressive-is-best problem, because evacuating can't be raced.

**c. Aggressive play is best for the houses.**
- **Options:**
  - (1) The captain's death doesn't stop fires already lit.
  - (2) Leave it.
- **Recommendation: (1),** once (a) is decided.

**d. Cross-region leverage is recorded, not felt.** This is unavoidable until Cassiel is built. It is flagged so it isn't mistaken for done.

**e. There is no Ashen Hand art.** They are drawn as Pennant soldiers. **Recommendation:** recolour the soldiers' sprites ash-grey, as was done for Rook.

**f. The full campaigns ran before Rook's false trails were added.** The snapshot runs above measure them; the 40 campaigns weren't re-run.

**g. The harness changed.** It now walks round wary bands and runs errands, and this may move Act I numbers slightly. Act I has not been re-measured.

**Decision asked of the director:**
- (a), (b) and (c);
- then whether the Hollowwood pattern (a walkable hub painted from the battle map, finds as terrain changes, an optional band with one companion's scene) is the template for Cassiel and the other regions.

## Addendum: the director's decisions a, b and c, built (2026-12-09)

The director: "accept your recommendations for a, b and c".

### What was built

**(a) A loss condition.** The village battle is lost if every house and the counting-house burn, or are torched, before anyone has brought their people out (`scenario.village`, engine reason `village`). A house whose people came out doesn't count, even if it later burns.

**(c) The fire burns on.** Killing the torch-captain (or every Ashen soldier) still wins. The fire he lit then plays on to turn 10 with nobody on the field (`fire.burnsOn`, `engine.js burnOut`), and any house it reaches is lost. The goal panel says so.

**(b) Rook's battle, *Chapter 5 · The Way Under the Leaves*.** It follows straight on from the village battle, and Rook joins between the two. This builds the plan's "evacuate" half of the region's identity.
- **Who walks out depends on the first battle.**
  - The elders always walk.
  - So does one household for every house the company got its people out of, and the counters if their count was saved.
  - Each party is a unit of Hollow Folk: unarmed, moved by the player, gone from the map when it reaches the steadings path on the west edge.
- **Rook is the answer.**
  - Three ways through the wood look like forest until Rook comes within two tiles. Then each opens as a path anyone can walk, and the fire can't burn it.
  - An old bridge stands alone in the wood as the hint. The only other crossing is a slow ford.
  - If Rook falls, the ways not yet opened stay shut. Rook's death doesn't lose the battle.
- **The pressure.**
  - The wood is fired from the north on turn 2 and burns south.
  - Hunters are already in the wood. Riders come out of the village behind on turn 4, a party cuts across to the steadings path on turn 5, and a second column arrives on turn 6.
- **Winning and losing.** It is won when the last party is out of the wood (killing every enemy, once no more are due, also lets the rest walk out). It is lost if none get out, or if Wren falls.
- **The consequence.** If the counters fall on the way, the forest way for Cassiel is lost (`save.leverage.forestWay`). The after-battle text and the letter home say who got out.

**Supporting work.**
- New engine rules: `scenario.escort`, `scenario.ways`, `scenario.village`, `fire.burnsOn`, and a non-combat `folk` class (no weapon, not recruitable, not in random armies).
- New tests in `test/fire.test.mjs`. 108 tests pass.
- The painted field (`FIELDS.hollowway`: the stream, the old bridge, the ford, paths drawn as they open), and an animation for a party leaving the map.

### What it measured

**The village battle, from a snapshot (12 seeds per policy).**
- **(c) works.** Without the ditch, killing the captain early no longer saves the houses: under aggressive play, houses standing fell from 3.3 to 2.2. With the ditch nothing changes, because the ditch stops the fire. The ditch is now the answer to the fire, and speed isn't.
- **(a) never triggered,** in any campaign or snapshot run. Every play style brings some people out of some house. It punishes only total neglect, which is what was intended.

**Rook's battle, from a snapshot (10 seeds per policy), by who walks.**

| Walking | Cautious | Tactician | Aggressive |
|---|---|---|---|
| 6 parties (every house and the counters) | won 10/10, 5.7 out | won 10/10, 5.5 out | won 10/10, 5.1 out |
| 2 parties | won 10/10 | won 10/10 | won 7/10 |
| The elders alone | won 9/10 | won 10/10 | won 4/10 |

Rook opened all three ways in nearly every run. A company that neglected the village and then plays recklessly can lose the second battle.

**Full campaigns (40, four styles).** Every campaign that reached the Hollowwood won both battles at the first attempt. The two aggressive campaigns that fail in Act I are not counted.

| Style | Village: houses came / stood | Way: how won | Folk out | Counters lost on the way | Region time |
|---|---|---|---|---|---|
| Aggressive | 3.9 / 4.0 | escape 7, rout 1 | 33/40 | 0 | ~39 min |
| Mixed | 1.1 / 1.1 | escape 9, rout 1 | 19/22 | 0 | ~34 min |
| Peaceful | 1.0 / 1.0 | escape 10 | 23/26 | 0 | ~34 min |
| Restrained | 1.0 / 1.0 | escape 6, rout 4 | 19/20 | 0 | ~36 min |

- **Time:** the region now runs about 34–39 minutes, up from about 21. It is still under the plan's 45–60.
- **Pages:** about 111–115, against the budget of 250.
- **Nan:** she appears in no Act II text in any run.

**Two changes to the harness, not the game.**
- The harness's play styles hold their posts for the first turns. In an escort that sent the Folk out alone, and three mixed campaigns gave up after five attempts. Holding is now off in escort battles; no player would hold.
- The harness moves the Folk decisively, whatever its style. A player simply walks them to the exit.

Before those two changes, mixed and peaceful campaigns needed 2–5 attempts. That shows how a player who doesn't guard the Folk fares: badly, which is the battle working.

### What's still open
- **Patient play still loses most of the village**, because it holds by the long-house. It now walks fewer people out, so a decision in the first battle carries into the second. But it's still the play style the slice rewards least.
- **Region length:** about 35 minutes against 45–60. The next steps, if wanted, are hub content after the battles or Rook's own camp scene. Neither was asked for.
- **Not yet felt:** cross-region leverage (until Cassiel exists), and Ashen Hand art.
