# The campaign inventory (Phase 2, 2026-12-16)

This is the first step of Phase 2 (DIRECTION.md, "1.0 rulings on the audit"). It records the canonical campaign as it stands, chapter by chapter, and then reviews it as one experience. Nothing in the game was changed to produce it.

## How it was measured

- **The campaign runs:** nine unforced bot campaigns on the current code (commit 9c0cc15). Three doctrines (aggressive, restrained, mixed), seeds 1–3, casual mode.
- **The prior reviews:** documented weaknesses and figures, cited as file:line.
- **The method caveat:** bot figures are comparable only within one method. The campaign sims win every Act III battle. The generic fixed-level bots of EXPANSION.md:256-261 win the Square, the processional and the shaft 0 of 18 times. Neither method is a human.

## The canonical campaign

**What was cleaned up (commit 9c0cc15):**
- **Removed:** five registered Act III chapters nothing could start: `capital`, `cellars`, `charter`, `kings` and `star`. None had a battlefield. Their ending text already lived in endings.js.
- **Proven safe:** the seeded campaign is byte-identical before and after.
- **Titles:** they are now plain names, and every chapter has its act. The game numbers chapters in the order the march plays them, because Act II's regions come in any order. The muster screen reads "Chapter n · Name".
- **Tests:** test/chapters.test.mjs holds the registry to the sixteen chapters the game starts.

**The sixteen chapters:**

| Act | Chapters |
|---|---|
| I | Prologue · Smoke over Hollowmarch · The False Crown of Greywater · Crownfall |
| II | The Forty-Seventh Village → The Way Under the Leaves (the Hollowwood) · Sanctuary → The Nine Lamps (Avel) · The Upper Ferry · The Moneychangers → The Harbour Chain (Cassiel), in any order · then The Throne Below |
| III | The Square · What the Genealogist Kept · [the city that left, explored] · The Kings Who Were Asked · [before the crown, explored] · The King's Star, then the five endings |

**Side battles:**
- the roaming bands, b1–b12, optional;
- the lamp-house descent: the wick-room, the cistern and the foot of the well, Act I's optional adventure.

## The chapters

Key:
- **W/T:** wins over tries, across the nine runs;
- **turns:** the average winning turn against the limit;
- **fallen:** company down in a win (casual mode), out of the number fielded.

### Act I

**Prologue · The Last Command:** Saltmere harbour by night, 28×18.
- **Purpose:** the tutorial. Garran carries the infant heir out of a burning city.
- **Objective:** escape or boss: Garran reaches the ship, or Rhosk falls.
- **Mechanics:** commander-carries-child; 9 foes, all base class, level 2.
- **Measured:** W/T 8/10; 6.0 of 15 turns; 0.5 of 6 fallen.
- **Documented weaknesses:**
  - the least legible melee (DIRECTION.md:3608);
  - 83–86% per attempt against a 90–95% target (DIRECTION.md:2877).

**1 · Smoke over Hollowmarch:** the Twin Fords, 36×26.
- **Purpose:** the first real battle. A home invaded.
- **Objective:** seize or boss. Odo comes down on turn 14.
- **Mechanics:** fords where whoever stands in the water is easier to hit; Agna's ferry, the chapter's second problem.
- **Measured:** W/T 8/8; 9.1 of 20 turns; 0.5 of 6 fallen.
- **Documented weaknesses:**
  - aggressive play lost 20 of 29 (ACT_I_REVIEW_6.md:258);
  - Agna's ferry is saved 0 of 40 times (ACT_I_REVIEW_6.md:100).
- **Strength:** the art reference for outdoor fields, at 8.5.

**2 · The False Crown of Greywater:** a castle siege, 40×32.
- **Purpose:** Act I's centrepiece. The first false king.
- **Objective:** a siege with four ways in: sluice, turncoat, sortie, postern.
- **Mechanics:** paid soldiers near Vantry; rain and mud; Dunmore is recruited if Tamsin wins her over.
- **Measured:** W/T 8/13; 18.2 of 30 turns; 3.1 of 11 fallen.
- **Documented weaknesses:**
  - the turncoat and postern routes are never taken (ACT_I_REVIEW_6.md:98);
  - the turncoat route kills Tamsin (ACT_I_REVIEW_6.md:120).

**3 · Crownfall:** a border vale, 44×30.
- **Purpose:** Act I's climax, against Seraphine.
- **Objective:** defense: survive 14 turns, fell Seraphine, or parley.
- **Mechanics:** villages pay for reinforcements; the weir floods the ford; the Mercy; the horn.
- **Measured:** W/T 8/10; 11.5 of 14 turns; 6.0 of 9 fallen. The bloodiest chapter in the game.
- **Documented weaknesses:**
  - needs "an identity beyond being cleaner" (DIRECTION.md:3364);
  - the parley is never chosen by the bots (ACT_I_REVIEW_6.md:99);
  - Nan's death line conflicts with her fighting here (ACT_I_REVIEW_6.md:196).

### Act II

**The Forty-Seventh Village:** a wood village, 36×26.
- **Purpose:** opens Act II and introduces the Ashen Hand.
- **Objective:** defense or rescue: hold until the fire burns out, or fell Sarn.
- **Mechanics:** fire spreading house to house; families carried out; the hub's fire-ditch changes the battle.
- **Measured:** W/T 8/9; 10.9 of 10 turns; 3.9 of 9 fallen.
- **Documented weaknesses:**
  - "too short and too safe" (ACT_II_SLICE_REVIEW.md:116);
  - patient play loses most of the village (ACT_II_SLICE_REVIEW.md:226).

**The Way Under the Leaves:** a wood road, 40×24.
- **Purpose:** Rook's recruit battle. The evacuation.
- **Objective:** escape (an escort): the Hollow Folk go west.
- **Mechanics:** hidden ways open only near Rook; the wood burns from the north.
- **Measured:** W/T 7/17. **The bots' worst chapter:** 10 lost escorts, and one campaign stalled here. 1.3 of 9 fallen.
- **Documented weaknesses:**
  - the Folk can't be carried (DIRECTION.md:2968);
  - the burnt wood reads as a flat block (EXPANSION.md:266);
  - art score 6.5.

**Sanctuary:** the College of Avel, 32×26.
- **Purpose:** Calder burns the College; the accounts saved become the capital's leverage.
- **Objective:** rescue: carry out what the halls hold before the fire reaches them.
- **Mechanics:** fire moving west; torch-bearers; Tamsin reads the scorch lines; hub finds.
- **Measured:**
  - campaign runs: W/T 7/7; 7.9 of 12 turns; 0.9 of 8 fallen;
  - playtest-5 baseline: no clean win in 60 runs, and cautious play wins by waiting.
- **Documented weaknesses:**
  - the east halls burn in every win (DIRECTION.md:3357);
  - the scripture and letter accounts are never saved (AVEL_REVIEW.md:66).

**The Nine Lamps:** Avel by night, in fog.
- **Purpose:** Merrin's recruit battle.
- **Objective:** seize several points: light three lamps, the great one by Merrin only.
- **Mechanics:** the game's only fog-of-war battle; waves; two hiding rooms on clocks.
- **Measured:** W/T 6/13. **Two of the nine campaigns stalled here:** cautious play times out every try. Winning runs lit every lamp by turn 5.8, killing 4 of 13.
- **Documented weaknesses:** no style saves both hiding rooms (BASELINE.md:68).

**The Upper Ferry:** a river bank, 32×22.
- **Purpose:** take Thale, the old chamberlain, to safety. He gives the capital its leverage.
- **Objective:** escape (an escort). Thale can be carried.
- **Mechanics:** hunters behind, riders ahead, a 10-turn clock.
- **Measured:** W/T 6/10; one aggressive run lost Thale four times.
- **Documented weaknesses:**
  - "the finds make the battle safe" (EXILE_REVIEW.md:58);
  - otherwise easy on fresh seeds.

**The Moneychangers:** Cassiel's quarter, 32×24.
- **Purpose:** the sceptre. A battle about money.
- **Objective:** siege: take the vault, or fell Bain.
- **Mechanics:** counting houses pay; sellswords can be bribed; carry the ledgers or the hoard, not both. Ysolde holds the gate.
- **Measured:** W/T 7/8; 12.4 of 17 turns; 5.1 of 9 fallen. Cautious play draws on the clock.
- **Documented weaknesses:**
  - "Why come back? Weak" (CASSIEL_REVIEW.md:107);
  - the roofs are drawn as a grid (EXPANSION.md:265).

**The Harbour Chain:** a harbour mole, 36×26.
- **Purpose:** Ysolde's recruit battle.
- **Objective:** defense at a chokepoint: hold the winch for three turns.
- **Mechanics:** a one-stone-wide mole; boats landing; Hesper can be talked over. The heron scouts here are the only enemy fliers.
- **Measured:** W/T 7/7; 5.7 of 12 turns; 1.7 fallen.

**The Throne Below:** imperial halls, 28×17.
- **Purpose:** Act II's finale. The race for the crown; Seraphine taken.
- **Objective:** seize, a race: Wren holds the Throne before turn 13.
- **Mechanics:** fog; officers named in Merrin's readings can be talked over; leverage from the regions visited.
- **Measured:** W/T 6/6; 9.8 of 15 turns; 1.5 fallen.
- **Documented weaknesses:**
  - turning the officers changes nothing tactically (CAPITAL_REVIEW.md:75);
  - wants walls and elevation; art 7.

### Act III

**The Square:** the palace square, 32×24.
- **Purpose:** free Seraphine.
- **Objective:** rescue, then escape: strike off her chains, then out by the west street.
- **Mechanics:** rooftops for fliers; a captive under a deadline.
- **Measured:** W/T 6/6; 6.2 of 12 turns; **0.0 fallen**; 16.5 of 17.5 foes killed.
- **Documented weaknesses:** generic bots can't play it (EXPANSION.md:256).

**What the Genealogist Kept:** the royal cellars, 24×13.
- **Purpose:** the evidence of the royal line.
- **Objective:** rescue (of evidence): reach the rolls before the fire.
- **Mechanics:** fire through the stacks; Crewe can be felled or talked round.
- **Measured:** W/T 6/7; 6.3 of 14 turns; 1.7 fallen.
- **Documented weaknesses:**
  - "doesn't press a careful company"; the rear wave was proposed but never built (TACTICS_III.md:18,34);
  - art 6.5.

**The Kings Who Were Asked:** the processional way, 36×19.
- **Purpose:** restraint: don't wake the kings.
- **Objective:** seize, a race: the stair before turn 12.
- **Mechanics:** stone kings wake if disturbed, and a broken king changes the finale; the Hand come from behind.
- **Measured:** W/T 6/11. All five losses timed out one turn past the limit.
- **Documented weaknesses:**
  - "the only danger is self-inflicted" (TACTICS_III.md:18);
  - art 6.

**The King's Star:** the floor of the shaft, 32×23.
- **Purpose:** the finale.
- **Objective:** boss or seize: the seat or Morvane, before the light.
- **Mechanics:** the Star's moving light heals regalia-bearers and burns everyone else; the stone folk stand or stand aside depending on the processional.
- **Measured:** W/T 6/6; 8.8 of 13 turns; 2.7 of 9 fallen.
- **Documented weaknesses:**
  - it was a three-turn walk, fixed (ACT_III_REVIEW.md:80-99);
  - the stones' leave is still open (TACTICS_III.md:68).

## The campaign as one experience

### 1. Does the difficulty rise naturally? No: it peaks in Act I and falls away.

| Stretch | Casualties per win | Retries |
|---|---|---|
| Greywater and Crownfall | 3.1 and 6.0 | |
| Act II | about 1–5 | the escort and the Lamps stalls |
| Act III | 0.0–2.7 | the Kings' clock only |

- **The finale is not a culmination.** The King's Star costs fewer people than Cassiel or Crownfall and is won at the first try in every run.
- **This was diagnosed before:** "the difficulty curve is inverted" (DIRECTION.md:2835), with veteran power as the cause (TACTICS_III.md:71-75).

~~The likely cause is progression, not maps~~ **Corrected (REFINEMENT_1.md):** progression is genre-normal. Promotions begin after the Hollowwood (chapter 5), about one per chapter: 4–5 people are promoted by Avel and 9–12 by the end. (This section first said "6–12 by Avel"; that was wrong.) The cause is the enemy curve: foes grow little past level 5 (`foeCurve` 0.4) and only rank at 17, so from Cassiel on the company deals up to 0.78 of a foe's HP an exchange and takes 0.15–0.27.

### 2. Does the promoted army get to feel strong? By accident, not by design.

- **The Square is already the power chapter:** nobody falls, and 16 of 17 foes are cut down in 6 turns.
- **Its fiction asks for desperation instead:** Seraphine in chains, with a deadline.

No chapter is built to say "look what your army has become". The answer isn't to add a rout chapter. Either make the Square deliberately the release, the company at full strength breaking the guard, or pick one Act II chapter for it.

### 3. Do mechanics repeat? Yes, in three places.

- **Fire against something you carry out:**
  - the Forty-Seventh Village (houses);
  - Sanctuary (the halls' accounts);
  - What the Genealogist Kept (the rolls).

  Sanctuary and the Genealogist share one premise: documents in a burning building, with the enemy commander at the far end. The Way Under the Leaves also burns.
- **Escorts:** the Way Under the Leaves, the Upper Ferry, and the Square's second half.
- **A clock:** almost every chapter has a deadline that ends it, either a turn limit with a time win or a seal. Only Greywater and Smoke play without urgency. A deadline makes chapters feel urgent, but when every chapter has one, none of them stands out as desperate.

**Never or barely used:** a plain rout (most chapters can end in a rout, none is built for one), the fliers' open ground, and enemy fliers (one chapter).

### 4. Do places and encounters grow more impressive?

**Size and enemy numbers:** yes. Foes go from level 2 to 18, and from 9 to 15–17 of them.

**Art: not consistently.** The scores from the visual milestone:

| Chapter | Score |
|---|---|
| Ford, Shaft | 8.5 |
| Hollowwood | 8 |
| Throne | 7 |
| Way, Genealogist | 6.5 |
| Processional | 6 |

The Act III middle is the weakest-looking stretch, just when the story is at its most mysterious.

### 5. Does Act III deliver on Acts I and II?

**In story structure, yes.** Seraphine's arc, the leverage and the stone kings all pay off. Both region orders reach all five endings.

**In play, it is the shortest act:**
- 33–51 min (ACT_III_REVIEW.md:146);
- two of its six depths have no battle;
- three of its four battles are won at the first try with few losses.

### 6. Is the final battle a culmination?

**In mechanics and meaning:** yes. The light, the stones and Morvane's three ends draw on everything before.

**In challenge:** no (see 1).

### 7. Recruitment and the roster

**Recruits:**
- 8 can join: Kit, Odile, Dunmore, Rook, Bryony, Ysolde, Merrin, Hesper.
- Three are recruited mid-battle, the GBA way: Dunmore through Tamsin, Ysolde by holding the chain, Hesper by talk.

**Late recruits barely fight.** In a full run:
- Merrin fought twice;
- Kit, Dunmore and Odile five or six times each;
- the first six fought every battle.

**Why:**
- Merrin and Hesper join with only Act III left;
- the default muster favours the battle's written cast.

### 8. Promotions, equipment, economy

**Promotions:** see 1.
- The same people are promoted every run.
- The Hollowwood gives no new class.

**Economy: gold doesn't matter.**
- Every run ends with 750–1,600 coin unspent.
- The bots bought 2–8 items in a whole campaign, and no boosters.

These are bot buying habits, but DIRECTION.md:2836 found the same: 1,100–2,400 unspent. Prices and income were never retuned.

### 9. Length

**The documented times:**
- Act I: about 2–2.5 h (ACT_I_REVIEW_6.md:60);
- Act II: 1–3.5 h (ACT_II_REVIEW.md:26);
- Act III: under an hour.

**Altogether:** about 4–7 h. A first-time human with restarts might take 6–10 h.

**The 15–25 h target can't be met without new chapters.** That conflicts with the no-expansion rule, so the director needs to rule on it. The recommendation: drop the hours target and judge by "the player wants one more chapter".

## Missing versus unfinished

| Unfinished: a defect to fix | Missing: absent, not a defect |
|---|---|
| The difficulty curve: inverted, with an easy finale | a rout chapter |
| Avel's and the Lamps' complete rescues | a second siege |
| Sanctuary and the Genealogist duplicate each other | portraits (ruled optional) |
| The economy: gold has no pull | a battle screen (deferred) |
| The Act III art standard | |
| Late recruits have nowhere to fight | |
| Music cues (RELEASE_1_0.md); credits | |

## Recommendations

These are for the director's ruling. Nothing here adds a chapter.

1. **Rebalance the whole curve.** Act III bears the weight, and the levers are progression timing (when insignia come), the late foes' rank, and the Act III maps' pressure: the Genealogist's rear wave, already designed. Measure it as a curve across the nine runs, not battle by battle. One chapter in each act should be built to be easy on purpose.
2. **Give the Genealogist a different battle.** The records stay, and they are lost to Crewe's clerks, who carry them toward the hearths, instead of to fire. Enemies that target objectives already exist (torch-bearers, enemy priorities). That removes the duplicate of Sanctuary.
3. **Make the Square the promoted army's release:** a short, brutal break-in where the company's strength is the point. Its desperation moves to its deadline, which already exists.
4. **Investigate Avel and the Nine Lamps through the map,** using the existing geography and enemy priorities, before any tool. That is the next piece of work.
5. **Tighten the economy:** fewer coins, or better things to buy. Judge it by coin at the end and by what gets bought.
6. **Fix the late-recruit gap:** Merrin and Hesper should get a battle in their own regions that fits their kit. The muster default should rotate newcomers in.
7. **Rule on the hours target.**
8. **Bring Act III's art to the Act I standard:** the Processional, the Genealogist and the Way, in that order.
