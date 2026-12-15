# The Twin Fords: playtest kit

**Purpose.** Find out whether one battle, the Twin Fords, is fun to play at its new size. You need no knowledge of how the game is built. Watch, time, and write down what happens. Don't explain anything while they play.

One session takes 30–45 minutes per player: 5 minutes to set up, 20–30 minutes of play, and 10 minutes of questions.

## Setting up

1. In the folder `games/hollowmarch/`, run `python -m http.server 8091`.
2. Open `http://127.0.0.1:8091/index.html?proto=ford` in Chrome or Firefox, full screen. The battle starts at once. It has no title screen and saves nothing.
3. To start again for the next player, reload the page.
4. Tell the player only this: *"Arrow keys or WASD move the cursor. Z chooses, X goes back. The map is bigger than the screen: the cursor scrolls it. Play as you like, and think aloud if you can."*
5. If they are stuck for more than five minutes, note where and why. Then give the smallest hint you can, and note that too.

## The battle, for you (not for the player)

The company of ten starts on the west bank of a river. Odo Brask, the enemy commander, holds a camp on the east bank. **Defeating Odo wins.** If the company's leader (the white-armoured knight on horseback) falls, the battle is lost. If 18 turns pass, the battle is also lost.

Four other things pull the company apart. None of them is required:

| What | Where | Deadline |
|---|---|---|
| People trapped in the burning mill | North-east, across the stone bridge | Turn 5: the roof falls |
| A prisoner chained at the stone bridge | The far end of the north bridge | None. Anyone who stands next to her frees her, and she fights for you. |
| Farms and a ferry-house | South, across the shallows | Raiders burn them from turn 4 |
| Enemy riders arriving | South-east corner on turn 4; east road on turn 6 | The game shows dust on the road and a flashing mark on the minimap two turns ahead |

There are three ways across the river: the stone bridge (north), the timber bridge (centre), and the shallows (south).

## The record sheet: fill one in per player

**Player:** ________ **Plays tactics games?** never / some / a lot **Start time:** ____ **End time:** ____

**Result:** won / lost (leader fell) / lost (turns ran out) **On turn:** ____ **Units lost:** ____ of 10

| Turn | Where did most of the company go? | Did they fight, or only walk? | Anything they said |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10+ | | | |

| Side goal | Done? | When? | Did they notice it before it was too late? |
|---|---|---|---|
| The mill | yes / no | turn | yes / no |
| The prisoner | yes / no | turn | yes / no |
| The farms (how many saved?) | __ of 3 | | yes / no |
| The riders (turn 4, turn 6) | — | — | yes / no: did they look before the riders came? |

**Items used** (healing salves and so on): ____ **Turns spent only walking, with no fighting, healing or visiting:** ____

## The fifteen questions

Answer each from what you saw, using **yes**, **partly**, or **no**, and add a line of evidence. Don't ask the player these questions directly.

**Tactics**
1. Did the player consider more than one opening (north, centre or south) before committing?
2. Did choosing a crossing feel like a decision, with a cost and a gain, rather than an obvious answer?
3. Did horses and the flying heron rider get used differently from the foot soldiers?
4. If the player split the company, did it help? If they didn't, did they think about it?

**Pacing**
5. Did the player understand by turn 3 that the mill had a deadline?
6. When the riders arrived, did the player expect them? (Watch for surprise: "where did they come from?")
7. Were there long stretches of only walking? (See the turn table.)
8. At the end, did the turn limit feel tense, or did it feel unfair?

**Presentation**
9. Could the player tell the kinds of foot soldier apart (sword, lance, axe, bow)?
10. Were the blue (movement) and red (danger) areas always clear?
11. Did the scrolling camera ever leave them lost or looking for their units?
12. Did any information window cover something they needed to see?

**Story**
13. Could the player say, in a sentence, why the company is fighting here?
14. Did the mill, the prisoner and the farms feel like one situation, or like three chores?
15. Did the result feel like it mattered (who was saved, what burned)?

## The experience: eight things to judge (the director's priority over difficulty)

Write a line of evidence for each.

| Quality | What to look for |
|---|---|
| Geography | Do they remember the battlefield, or keep checking the minimap? |
| Anticipation | Do they see a problem developing several turns before it arrives? |
| Command | Do they split the company into groups without being told? |
| Character | Do they give particular units particular jobs because of their strengths? |
| Movement | Are they advancing with purpose, or just spending turns walking? |
| Tension | Do they have to give up something they really wanted to save? |
| Replayability | After the battle, do they want to try a different way? |
| Narrative | Can they tell you the story of their battle afterwards? |

## Questions to ask afterwards

Ask these in this order. Write down their words.

1. "What was going on in that battle?"
2. "What was the hardest decision?"
3. "Was there a moment you were bored?"
4. "Was there a moment something happened you didn't see coming? Was that fair?"
5. "Would you play it again a different way? Which way?"
6. "Tell me what happened in your battle, as a story." (Write it down word for word. A good battle produces stories nobody wrote.)

## For the director: what the simulations say

The AI player is crude. Use these numbers to point the playtest, not to replace it. Each strategy was played over 12 seeds by the general AI with one steer added: which crossing each unit uses. The leader is never steered, just as a player keeps the leader back. The full record is in `docs/evidence/fords-routes.json`, produced by `python -I tools/fordroutes.py docs/evidence/fords-routes.json --seeds=12`.

| Strategy | Won | Turns | Units lost | Mill saved | Prisoner freed | Farms burnt (of 3) | Items used | Idle turns | Odo fell on turn |
|---|---|---|---|---|---|---|---|---|---|
| AI's own game | 3/12 | 16.8 | 7.8 | 10/12 | 12/12 | 3.0 | 5.1 | 2.0 | 13, 17, 18 |
| North (stone bridge, mill) | 4/12 | 14.0 | 8.0 | 11/12 | 12/12 | 3.0 | 8.2 | 3.0 | 10, 10, 11, 16 |
| Centre (timber bridge, at Odo) | 9/12 | 8.1 | 5.3 | 0/12 | 10/12 | 2.0 | 1.8 | 3.0 | 4–9 |
| South (shallows, farms) | 1/12 | 9.8 | 2.6 | 0/12 | 11/12 | 1.1 | 6.0 | 3.0 | 12 |
| Split (quick units south, rest north) | 2/12 | 11.3 | 6.6 | 0/12 | 12/12 | 1.0 | 7.1 | 2.6 | 13, 15 |

What the numbers suggest, for the playtest to confirm or overturn:
- **The centre rush is the strongest opening for the AI.** It reaches Odo in 4–9 turns and lets the mill burn. North saves the mill and the prisoner at a cost in units. Watch whether people feel that trade.
- **Few dead turns.** The company first fights on turn 2 or 3, and only 2–3 turns per battle pass without a decision.
- **The south and split losses are mostly the AI's fault.** The leader is left alone near the stone bridge and falls. A player would cover the leader. Watch whether players do.
- **The objectives were checked by script.** The mill falls on turn 5 if no one reaches it. The riders arrive on turns 4 and 6. Farms burn from turn 4. Felling Odo wins. Turn 18 ends it.

### The leader's death on turn 7 (the sixth review's question)

The company was given the game's bare default equipment: one weapon each and nothing to heal with. Wounded units, the leader included, could only fight on or stand still, so the leader bled out by turns 4–17. The campaign's company always carries a healing salve and a second weapon. The prototype now does too: each unit has its class's full kit. The enemy is unchanged, so difficulty was not reduced on the enemy's side. After the change, the leader still falls when the AI leaves it alone (the south and split rows). That is the AI's poor escorting, not the map.
