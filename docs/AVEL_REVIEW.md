# Avel review: built (2026-12-10)

The director accepted decision (d) in CASSIEL_REVIEW.md, "Avel next". The region order is now fixed: Hollowwood → Cassiel → Avel.

## 1. What was built

| Template item | Avel |
|---|---|
| A hub painted from the battle map | The College of Avel (charter.js `ROOM`, painted by avel.js): honey stone, dark timber halls with blue doors, birch, the lit reading room, the stair-house with its sun-disc. It is walked on the battle's own grid. |
| At least 3 finds that change the battle | **Master Merrin** shows the cistern wheel: turn it and the east walk floods. **Daune and Tull**, two officers, a Veyrian and an Avarran (they need Garran or Tamsin present), hold the east road, so no riders come. **Wenna Tarle** bars one of the old gates, so half the torch-bearers never arrive. |
| A chapter battle with its own identity and a second problem | *Sanctuary*: Inquisitor Calder fires the College from the east on turn 2. Four halls hold accounts of Avel (chronicle, scripture, the Veyrian account, the letter). Each burns when the fire reaches it, so the company can't save them all. The fifth account, the scorch lines, only Tamsin can read. |
| An optional band, with one companion's peaceful answer | The Ashen guides (b11) on the Avel road. If they are beaten or turned, no one shows the hunters the old gates. |
| The recruit's battle, straight after | *The Nine Lamps*: the next night, in the dark (fog). Only Merrin can light the College's three lamps, and the hunters keep coming until all three are lit. If three or more accounts were carried out, the south lamp is already lit. If Calder fell, two fewer hunters come. |
| A letter home, and leverage | Wren's letter. The accounts carried out become leverage (`leverage.accounts`). Avel **reads** Cassiel's leverage: Bain's ledgers name the Ashen paymaster, and Tamsin can talk him out of the fight. |

**Merrin Lisle** (arcanist, level 8) carries a lamp: he is always visible, and he lights the ground around him.
- **Personality:** he has lit the College's lamps every night for twenty years, for a charter nobody else keeps.
- **Tactical reason:** a mage who sees in the dark, which nobody else in the company can.
- **Something to look forward to:** the charter's officers in two colours.
- **Outside-combat role:** not defined yet. This is decision (a) below.

## 2. What simulation found, and what was fixed

**The lamps were won by waiting, not by lighting.** In the first version, the company killed everything and Merrin usually died. Four fixes:

1. **Waves** (engine `scenario.waves`). While red reinforcements are still due, killing everything on the field is not a win. In the lamps battle, one hunter comes off the west road on each of turns 2 to 10. They arrive one at a time, never as a wall.
2. **Errands go nearest first** (engine `errandOf`). The bot sent Merrin to the lamps in list order: north lamp, then the stair-house across the map, then back south, and he died on the way back. Now he lights north, then south, then the stair-house last, and the last lamp ends the battle.
3. **The company keeps off lamps it can't light.** Wren's paladin liked the stair-house's high ground and stood on its lamp, so Merrin couldn't reach it.
4. **A sturdier Merrin** (+12 hp, +5 def) and **slower foe growth** (6 → 3).

**Measured** (node probe from a real campaign's company, 18 runs across three policies, with errands):

| | Won by lighting | Merrin stands |
|---|---|---|
| As first built | 4 of 18 | 9 of 18 |
| With all four fixes | 14 of 18 | 17 of 18 |

**Bug: the ledgers' payoff was unreachable.** If Ysolde had joined, the Avel battle made her the only one who could talk the paymaster down. But Ysolde is never fielded at Avel. Tamsin now talks him down; she is always on that field.

**Bug: fog was never drawn.** The engine has always run fog: the enemy only sees what its lights reach. But the battle screen showed every unit, so the player could see all the hunters in a battle whose goal says "it is dark". Fixed in tactics.js:
- ground the company can't see is shaded;
- foes standing in it aren't drawn, and the cursor won't read them;
- the company's moves are planned from what it can see, so walking into a hidden foe is an ambush, as the engine intends.

This was checked in the browser with no page errors. The lamps battle is the only live fog battle: the cellars chapter also has fog but is not wired into the game.

## 3. Campaigns

Four play styles, two seeds each, with the optional adventure on and no forced wins. **All 8 completed with no page errors.** **Merrin joined in all 8.**

| Run | Guides (b11) | Sanctuary | Accounts carried | Calder | Lamps | Avel time | Pages |
|---|---|---|---|---|---|---|---|
| Aggressive 1 | beaten | commander, turn 4 | chronicle, Veyrian | fell | lit, turn 6 | ~29 min | 71 |
| Aggressive 2 | beaten | commander, turn 3 | chronicle, Veyrian | fell | dawn, Merrin alive | ~30 min | 74 |
| Mixed 1 | turned | dawn | chronicle, scorch lines, Veyrian | fled | lit, turn 4 | ~24 min | 72 |
| Mixed 2 | turned | commander, turn 10 | chronicle, Veyrian | fell | lit, turn 6 | ~23 min | 65 |
| Restrained 1 | turned | commander, turn 10 | chronicle, Veyrian, scorch lines | fell | lit, turn 4 | ~23 min | 68 |
| Restrained 2 | turned | dawn | chronicle, Veyrian | fled | dawn, Merrin alive | ~38 min | 72 |
| Peaceful 1 | turned | commander, turn 7 | chronicle, Veyrian | fell | lit, turn 6 | ~20 min | 72 |
| Peaceful 2 | turned | rout, turn 11 | chronicle, Veyrian | fell | lit, turn 6 | ~25 min | 67 |

Times use review 6's rates. The same script reproduces the Cassiel review's figures exactly.

- **Time: short.** About 20–38 minutes, against a 45–60 target. Avel is the shortest region so far (Hollowwood 28–38, Cassiel 35–46 in the same runs).
- **Pages: within budget.** 65–74.
- **The second problem bites.** The scripture account was never saved, and the letter never left a hall in any run: in 6 runs it burned, and in the 2 aggressive runs Calder fell before the fire reached it. The bots always save the two nearest halls. A player can choose differently.
- **The paymaster talk was never exercised.** Calder usually falls by turn 7–10, and Tamsin is the only one who can carry the scorch lines, so the bots spend her on that. The talk is offered in the goal text, but no bot has played it.
- **The hub finds are found in every run**, because the route talks to everyone. Whether a player finds them is untested.

**Cassiel, seen again with the adventure company.** Aggressive play has no Ysolde at the harbour (decision c), and with this company it needed **four tries** in both seeds; restrained seed 2 needed three. My engine changes don't affect it: the harbour probe gives identical results with and without them. The earlier Cassiel runs were without the adventure. This is within decision (c), but it's harsh.

## 4. Decisions for the director

**a) Merrin's outside-combat role.** The Adventure Directive asks for one.
*Recommend:* **he reads what the company carries.** The accounts saved at Avel become leverage only once Merrin has read them at camp, one per rest, each with a line about what it names. On the march, he reads the old inscriptions the lantern finds. This builds on things that already exist, and gives the accounts a payoff the player can see.

**b) Avel is short (20–38 minutes).**
*Recommend:* **accept it for now.** Building (a) adds camp time and a reason to come back. Re-measure after that rather than padding the battles.

**c) The aggressive harbour (four tries).**
*Recommend:* if Ysolde is lost, **one fewer boat of marines** comes. That is the cheapest softening, and it doesn't touch the other play styles.

**d) What's next after Avel.**
*Recommend:* (a), then a full Act II sweep: all three regions, every play style, a time and page budget for the act, and a blind story read of the new text.
