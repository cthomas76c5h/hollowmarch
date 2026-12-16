# Hollowmarch Act I: playtest guide

**Purpose.** Watch someone who has never seen the game play Act I, and write down what happens. Don't explain anything to them while they play.

The question is no longer whether Hollowmarch works. It is whether it is worth playing, minute to minute as well as hour to hour.

## playtest-5: Avel and the Nine Lamps (Dec 16)

**Launching.** In `builds/playtest-5/`, double-click `play.cmd`, or run `python play.py`. The browser opens on a start page:
- **Start at Avel** puts the player on the road outside the College. They have a mid-game company of 16, mostly promoted, and Avel itself is unseen.
- **New game** starts the whole march from Saltmere.

The first line they see, "Act I is done…", is the march's ordinary resume line. Ignore it. Recording is always on, and BASELINE.md says what the build is and how its balance was measured.

**The College, before the fire:**
- How long do they stay in the hub? Whom do they talk to?
- Do they find what changes the battle: Wenna's bar, Captain Tull, the truce, the cistern?
- Do they care about the place before it burns? Note anything they say about it.

**The race to the halls (Avel):**
- Do they go for the accounts and the people, or hold and wait out the fire?
- Did they think a full rescue was possible?
- After the battle, ask them about what they lost. Did it feel like their choice, or like the game's?

**The Nine Lamps:**
- Do they light the lamps, or defend?
- Do they try to save both hiding rooms?
- If they couldn't, did they think anyone could?

**Afterwards:** export the record (steps 8–9 below), as for every build.

## Who to recruit

Five to eight people who have never seen Hollowmarch:

| Player type | How many |
|---|---|
| Experienced players of Fire Emblem or other tactical RPGs | 2–3 |
| Narrative RPG players | 2–3 |
| Players new to tactical RPGs | 1–2 |

**Don't tell them** that the game is about restraint, authority or the meaning of violence. See whether they find those themes on their own.

## The build

**The comparison (seventh pass).** Split the players between two builds, with each player type on both: `playtest-4` (three extra recruits and the "who goes" screen) and `playtest-2` (the smaller cast, no choosing). The director won't commit to a larger cast until people show it makes the game better to play, not just bigger. For each player, note how often a meaningful choice came up, how much time went on menus they had to get through, and which units they got attached to.

Within each group, everyone plays the same frozen build, and it doesn't change between participants unless a defect blocks play. Every file's hash is listed in the build's `BUILD.txt`, and the build's name shows in the browser tab.

1. From `games/hollowmarch/`, run `python -m http.server 8091`.
2. Open `http://127.0.0.1:8091/builds/playtest-4/index.html`. (Earlier builds: `playtest-3`, the recruits with a weaker default team, is at `builds/playtest-3/`; `playtest-2`, the loop without the recruits, is at `builds/playtest-2/`; `playtest-1`, from before the loop work, is at `games/builds/playtest-1/hollowmarch/index.html`, served from `games/`. Never mix feedback from different builds.)
3. Before each player, clear the save: browser devtools, then `localStorage.clear()`, then reload.
4. When a new march begins, the game asks **casual or classic**. Let the player choose, and write down which.
5. Tell the player only this: "Arrow keys or WASD to move, z to choose, x to go back. Play as you like. Think aloud if you can." Nothing else.
6. **Watch before you help.** If they're stuck for more than five minutes, write down where and why, then give the smallest hint you can and write that down too.
7. Note the clock time at the start and end of each battle. (The game records every battle anyway: each command, how long each turn took, what was saved and what was lost. Your notes are for what the record can't see: where they looked confused, what they said.)
8. **Keep the record.** After the session, reload, and choose **export playtest record** on the title. It downloads one file holding every battle they played and their save, stamped with the build and the rules. Rename it after the player. (If the title has no such line, nothing was recorded: say so in your notes.)
9. **Check it and report it**, from `games/hollowmarch/`:
   - `node tools/replay.mjs <file>` replays every battle from its record. Each must say PASS (SKIP means god mode was on). A FAIL is a bug in the game: report it with the file.
   - `node tools/playtest_report.mjs <file> > <player>.md` writes the table for the record sheet: each battle and attempt, the result, the turns, the mission (what was secured and lost, apart from winning), who fell, the minutes, and their slowest turns.

Before each player, `localStorage.clear()` (step 3) also clears the last player's recordings: export them first.

A lost battle restarts at once. Experience earned in a lost attempt is not kept. Every battle's menu also has **begin again**; note whether they use it.

## When something goes wrong, say which kind it is

Put one of these four letters on every problem you note:

| Code | Kind | Example |
|---|---|---|
| **M** | Mechanical difficulty | They understood the plan and it still failed. |
| **C** | Unclear communication | They didn't know the sluice existed, or what "hold the keep" meant. |
| **N** | Narrative confusion | They didn't know who Vantry was, or why the company was fighting him. |
| **E** | Lack of engagement | They skipped dialogue, sighed, or looked at their phone. |

## The four battles, and what to watch

### 1. Prologue: The Last Command (Saltmere, night)

- **Goal:** get Garran onto the ship at the middle pier, or fell Captain Rhosk. Garran carries the child, and if he falls the game is lost.
- **Watch:**
  - Do they read the goal?
  - Do they visit the houses before running for the pier?
  - Do they understand that Garran must not be risked?

### 2. Chapter 1: Smoke over Hollowmarch (the Twin Fords)

- **Goal:** defeat Odo Brask, or hold his fort through an enemy phase. Wren must not fall.
- **The puzzle:** charging across loses. Letting Odo's men come over the river, then crossing, wins. In simulations, the same AI with the same company won 5 of 30 by charging and 30 of 30 by waiting.
- **Watch:**
  - Do they charge?
  - Does Garran die to Odo's axe?
  - After a loss, do they change plan? Did Garran's line about "wet boots" register?
  - Do they look at the hit and damage forecast before attacking?
  - **When do they first seem to understand combat?** Note the moment.

### 3. Chapter 2: The False Crown of Greywater

- **Goal:** fell Lord Vantry, or hold his keep. The drawbridge is up, and there are three ways in:
  - open the sluice by the sea;
  - have Tamsin win over Captain Dunmore at the bridge foot;
  - wait for Vantry to come out.
- **Note:** in targeted simulations each way opens the castle (the sluice and Dunmore by about turn 5, the sortie on turn 7), and patient play wins by each about equally often. This tests whether people find them and choose between them.
- **Watch:**
  - Which way in do they take? Did they consider another?
  - Do they read the goal text, or work it out from the map?
  - How long are they stuck at the wall?

### 4. Chapter 3: Crownfall (the vale)

- **Goal:** hold out for 14 turns, or fell Princess Seraphine, or wound her and reach her with Wren. If a Veyrian holds your castle through a whole phase, the vale is lost. Villages pay for reinforcements.
- **Note:** in simulations, holding out and killing Seraphine both happen. Talking her down never happened in 135 scripted attempts. Since playtest-2 she no longer drinks her elixir while Wren could reach her, but the real blocker is getting Wren there alive. **The most important thing to watch here is whether any person manages the talk, and whether they ever see a way to try.**
- **Watch:**
  - Do they try to reach her?
  - When they could kill her, do they hesitate? The game asks before any blow that could kill her.
  - Do they try to talk?
  - How do they react to the ending they get?

### Between battles (the road, camp, Hollowmarch)

- **Watch:**
  - Do they open the company screen (x on the road)?
  - Do they give items out or promote anyone? When does a promotion first become possible, and do they notice it?
  - If more than one person could take the insignia, how do they choose?
  - Do they meet Jory, and what do they choose?
  - Do they get to the Ferrier's cage-cart in time? If not, do they notice later what it cost?
  - Do they come back to places, and does what they hear there feel new or repeated?

### The loop (new in playtest-2)

- **Level-ups:** each one opens a panel where the stats tick in. Do they watch it or skip it? Do they react to "a great level!"?
- **Promotions:** the company screen says what each promotion will bring before it happens. Do they plan for it ("I want Maud at 5 for the bow range")? After the ceremony, do they use the new ability (bows and tomes reaching 3 tiles, healing from 2)?
- **Hob, the quartermaster** (the west cottage in Hollowmarch): do they find him? What do they buy, what do they save for, and do they sell anything? Is spending coin exciting, or just a chore?
- **New weapons:** does a weapon make them change how they play?
- **Classic only:** if someone is lost for good, how do they react? Do they begin again to save them, or carry on?

### The recruits and choosing who goes (new in playtest-3)

Three people can join in Act I, and each can be missed:

- **Kit Sallow**, on the Hill of Lost Hats (a hidden place), any time after the fords;
- **Odile Pennywort**, at Wennick, only between the fords and Greywater;
- **Captain Edda Dunmore**, after Greywater, only if Tamsin won her over at the bridge.

Once the company has more people than a battle has room for, a "who goes" screen appears before the battle.

- **Watch:**
  - Which of the three do they find? Do they find Kit by accident?
  - At the "who goes" screen: do they change the team, or just march? Who do they leave out, and why ("she's weak", "I want to level him", "I like her")?
  - Do they field a newcomer, and keep fielding them?
  - Does anyone become attached to someone who isn't central to the plot?
  - Does the choosing screen feel like a decision or a chore?

### Small moments to watch for

These are the reactions that make the next ten minutes worth playing, and no simulation can measure them. Note any that happen, with the battle and the moment:

- **Five seconds:**
  - a reaction to a critical hit or a level-up;
  - a groan at a miss;
  - a laugh at a line.
- **Thirty seconds:**
  - a clever move they're pleased with;
  - a rescue;
  - a counterattack that turns a fight.
- **Five minutes:**
  - looking forward to something: "I want to get her to level 5", "what's in that tower?";
  - a favourite unit forming.
- **Stories of their own:** any moment they retell afterwards that nobody wrote, like "Maud held that bridge on two HP".

## Record sheet (one per player)

Player: ______  Player type: tactical / narrative / new  Build: ______  Date: ______

| Battle | Start | End | Minutes | Attempts lost | Difficulty, 1 (trivial) to 5 (unfair) | How it was won |
|---|---|---|---|---|---|---|
| Prologue | | | | | | pier / Rhosk |
| Twin Fords | | | | | | Odo / fort |
| Greywater | | | | | | sluice / Dunmore / waited / Vantry felled |
| Crownfall | | | | | | held / Seraphine felled / talked |

Mode: casual / classic   Lost for good (classic): ______   Promoted (who, to what): ______   Bought from Hob: ______
Recruited: Kit / Odile / Dunmore   Usually left out: ______

**Problems, each with its letter (M, C, N or E), the battle and the moment:**

**Tactical decisions they made aloud or clearly** (e.g. "waited at the river", "sent Tamsin to the captain"):

**Hints given** (where, what, and after how long):

**Small moments** (from the list above):

**Narrative impressions:**

- Characters they named unprompted:
- A moment they hesitated before a kill (who, which battle):
- A discovery they mentioned afterwards (tally post, sealed hall, gibbet, boundary stone, the cart, the Old Guard insignia):
- Did anything feel like grinding, or like repetition?

**Ask at the end, in this order, without leading:**

1. Who was your favourite character, and why?
2. When did you first feel that you understood combat?
3. Did you ever choose not to kill someone? Why?
4. Which discovery made you curious about the world's history?
5. Did you feel rewarded for exploring?
6. What was the hardest decision you made?
7. Do you want to keep playing? What do you think happens next?
8. Which of your people did you get most attached to? Was it someone you expected to?
9. If you played Act I again, what would you do differently with your company?
10. How would you describe the game to a friend? (Note whether they mention the politics at all. The director's test: would they recommend it without mentioning its themes?)
