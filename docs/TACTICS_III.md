# Act III: the tactical-depth pass (started 2026-12-10)

The narrative is frozen (DIRECTION.md, 2026-12-10). This pass works on what living through Act III's four battles is like. The principle it protects is from Act I: *Hollowmarch rewards battlefield judgment, not just battlefield strength. Don't flatten the tactical depth to raise a win rate.* So the question for each battle is whether it asks for judgment. Whether it is hard is a separate question.

## 1. Measured: the 16-campaign re-sweep (ACT_III_REVIEW.md, section 6)

Every Act III battle was won at the first try in all 16 runs.

| Battle | Its identity | Turns | Runs with nobody down | How it ended | What varies with play |
|---|---|---|---|---|---|
| **The square** | free Seraphine before the Star; clear her road west | 2–7 | 4 / 16 | seize or rout | who falls (1–5, often guests) |
| **The cellars** | the fire against the rolls: end it fast, or carry more out | 3–9 | 13 / 16 | Crewe felled or talked round, by turn 3–5 in 13 runs | records kept: 1–4 |
| **The processional way** | don't wake the kings; the road is short, the aisles long | 4–9 | 14 / 16 | Penn felled (t4) or talked round (t7–9) | kings woken / broken: 0/0 (A), 1–2 / 0–1 (B) |
| **The shaft** | reach the seat, or deal with Morvane, before the light | 3–7 | 9 / 16 | Morvane felled, talked down, or the seat | folk broken; Morvane's fate |

**Reading:**
- **The square and the shaft put the company under pressure.** People fall, and the result depends on how it was played.
- **The cellars and the processional way ask for judgment, but don't press.** Their decisions are real, with consequences that last: records kept, kings broken, Penn's word. But nothing on the field threatens a company that simply plays carefully. The only danger in the processional way is one the player causes, and every style avoids it.

## 2. Found and fixed

**The cellars: a quick win kept whatever the fire hadn't reached.** The design says taking the desk ends the battle but "the fire burns on", so ending fast trades away what nobody carried. The code kept every unburned roll on a win.
- **Fixed:** on a win, the rolls still in the stacks burn with the fire, as the win text says. The stone vaults (the physician's day-book, the sword) are kept, and Crewe talked round still gives back his drafts. Test added.
- **Effect on the sims:** none. By turn 3 the fire had already reached every roll nobody carried, so nothing was left in the stacks to keep. When the bots kept 3–4 rolls on turn 3, it was because Crewe was talked round, which is the reward for knowing about Edric and is intended. The fix only matters to a player who wins faster still. It closes the hole the design names.

## 3. Proposals: not built, for the director

The constraint: no new gameplay system, and no blanket enemy stat increases (DIRECTION.md: "Enemy stat changes are not authorized"). Morvane's unbroken buff was an explicit instruction. Each proposal works through what the battle already has.

1. **The processional way: the Hand uses the kings.** The white coats already broke a figure in the city "and laughed". Let the Ashen Hand strike a sleeping king when one of the company is within reach of it, waking it, and those within 2 of it, in the company's path.
   - **What it changes:** the danger stops being self-inflicted. The player has to screen or kill the Hand before it reaches the files: priority targeting, and a reason to spend the turn.
   - **Cost:** one AI rule, in the reverse of the existing "don't stop beside a king in stone" weight. The engine already wakes kings when they are struck.
   - **Recommend:** build this first.
2. **The cellars: the expedition comes back behind the company.** The turn-3 wave (a Veyr duelist and rider) arrives at the entrance instead of the old stair beyond Crewe.
   - **What it changes:** the player must split between carrying rolls, guarding the rear and reaching the desk. That is the same decision with pressure on it.
   - **Cost:** a reinforcement position, nothing else.
3. **The square and the shaft:** leave them. They already press, and the shaft was tuned today.
4. **A target to tune against (the director's call).** Act II's capital took 3–5 tries for the restrained style; Act III takes one everywhere. *Suggested:*
   - most runs lose someone in each Act III battle;
   - the careful styles sometimes need a second try at one Act III battle;
   - no battle ever becomes a wall (the Act II rule: the cost of going early is in what the company lacks, not a wall).

## 4. Proposal 1 built, measured, and rolled back (2026-12-10)

**Built:**
- the Ashen Hand's units (`wakes`) woke a sleeping king, and those within 2 of it, when they ended a move beside it with one of the company within 2 of it;
- an AI pull toward those tiles;
- a Garran line;
- a bot rule that careful styles step away from an awake king.

**The processional probe** (all-regions save, 16 seeds × 3 policies):
- the Hand woke 1.8–3.1 kings per battle;
- battles ran 1–2 turns longer;
- company units lost per battle stayed at 0.1–0.7, the same as before;
- the woken kings were mostly broken by the company's own counterattacks, until the step-away rule;
- the step-away rule alone caused careful bots to time out (13–15 of 16 in the two-region save, with or without the Hand).

**The 16-campaign sweep:**
- **No danger added:** the processional way was won first try in all 16 runs, and nobody fell in any of them.
- **A wall downstream:** three all-regions campaigns failed outright at the shaft (5 straight time-outs), and a fourth took 4 tries.

**Why the shaft walled.** Those companies had asked the stones' leave (`facing`), then had kings broken. So in the shaft the stone folk stand in all four gaps, and with the leave only a blow wakes them. The ring is sealed unless the company strikes one, and the bots won't. No earlier sweep reached this combination, because no company with the leave had broken a king.

**Rolled back:** the Hand rule, its AI pull, Garran's line and the bot step-away rule. The probe is back to its old numbers exactly; 173 tests pass.

**Lessons for the pass:**
1. Pressure applied to the kings turns into broken kings, not danger. The processional way's identity is restraint; the danger there is meant to be the player's own.
2. **An open finding** (not caused by the Hand, only exposed by it): *leave asked + a king broken anyway* seals the shaft's ring for anyone unwilling to strike the folk.
   - A human can break their way in, so this is not an absolute wall, but it is untested and harsh.
   - *Recommend:* a company that asked leave and broke kings anyway forfeits the leave in the shaft. The folk then wake when passed, which is the tested broken shaft (21 of 24 won in the probe).
3. Every Act III battle is easy for the same reason: the company's veteran power against these maps and foes. The director's note says to balance the whole progression curve, not battle by battle. The pass should start there (section 5).

## 5. Next

The director (2026-12-10): examine the whole progression curve (veteran unit power, action economy, map traversal) instead of strengthening individual battles.
- **First:** measure it across all three acts from the campaign logs: company level against foe level, the damage the company takes, actions per turn, turns per battle, losses per battle, first-try rate.
- **Then:** find where the curve flattens.
- Proposal 2 (the cellars' rear wave) waits for that.

## 6. Superseded plan

Build proposal 1, then 2. After each: probe single battles (24 seeds × 3 policies, as for the shaft), then a 16-campaign sweep, measured against the target in 3.4.
