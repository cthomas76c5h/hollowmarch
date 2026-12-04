# Act I: experience review

*4 December 2026. Written for the director, as asked in the second-pass decisions (DIRECTION.md, decision 5). It reviews the experience, not the feature list. Nothing here is a new system. Every proposed fix uses characters, places, lines and scenario rules the game already has.*

## How it was played

- **The whole of Act I, in the real build, in one sitting:** from the title, through the prologue at Saltmere, to "End of Act I" at Hollowmarch.
  - The player was curious and decent. They walked to every place on and off the map, camped whenever the company had something to say, fed Jory, left Ide Carrow her road, let Garran speak to Tolley, sent Marta to Wennick, and fought the Ferrier.
  - `tools/playthrough.py` drives it and logs every page read, every menu and every battle. It can be rerun after any change.
- **Battles were played by the engine's own AI on the company's side.** That is the one real limit of this review: the AI is a worse tactician than a person.
  - So the battle odds below show relative difficulty, not what a person will feel.
  - At the Twin Fords the AI failed three times (two draws on time, one loss) and the harness forced the win. The company therefore reached Crownfall without the fords' experience, and the Crownfall numbers from the playthrough itself are not used.
  - `tools/battle-odds.py` measured every battle separately: 20 seeds, three play styles, a fresh company.
- **Interiors:** every object and person was examined, in the order a player would find them.

**A person still needs to play Act I's four chapter battles by hand before we settle difficulty.**

## The verdict

**Act I does not need more content. It needs its content spread out, and a few threads tied.**

- The writing is the strongest thing in the game:
  - the march places;
  - Wennick's gallows;
  - Ide Carrow;
  - the city with no name;
  - the bread throne;
  - Garran's three-beat confession;
  - Crownfall's three first meetings.
- The world rewards curiosity early and generously, then goes quiet. The last chapter has one new place in it, and the camp says everything it has to say in two sittings.
- Act I teaches mercy through menus, then asks for restraint in battle at Crownfall without having taught it there.
- Hollowmarch, the place the act asks the player to protect, has less space in the game than the ruins.

## The playthrough in numbers

| | Prologue | Before the fords | Fords to Greywater | Greywater to Crownfall | After Crownfall | Total |
|---|---|---|---|---|---|---|
| Steps walked | 0 | 151 | 278 | 173 | 72 | 674 |
| Pages read | 19 | 171 | 240 | 204 | 32 | 666 |
| Words read | 278 | 2,487 | 3,188 | 2,550 | 466 | 8,969 |
| Pages read a second time | 0 | 5 | 13 | **37** | 9 | 64 |
| New places found | n/a | 6 | 12 | **2** | 0 | 20 |
| Camp conversations available | n/a | 1 | **6 at once**, then 4 | **12 at once**, then 0 | 2 | 25 |
| Battles | 1 | 1 | 2 (Ferrier, Greywater) | 1 | 0 | 5 |

- **By the director's new counting** (substantial beats per playthrough), one playthrough saw:
  - about 9 main-narrative scenes (target 10);
  - 11 character scenes (target 13);
  - about 20 substantial discoveries and encounters (target 12): 15 places plus 5 bands;
  - 31 ambient scenes, not budgeted.
- **The quantity is right.** The distribution is not:
  - 18 of the 20 discoveries come before Greywater;
  - 18 of the 25 camp conversations arrive in two batches, straight after the two chapter battles.
- **The storybeats tool over-counts discoveries.** It tags each object in the nameless city and the court as a discovery scene: 16 in the city, 11 in the court. By the new rules most of these are minor environmental discoveries, tracked separately. Proposed: retag them `minor` in `tools/storybeats.py`. Then the authored total reads about 12 discoveries for Act I instead of 31.

## The eight questions

### Exploration: does wandering consistently reward curiosity?

**Early, yes, and beautifully. Late, no.**

- **Before the first battle**, a curious player finds:
  - the mushroom ring;
  - both shrines and the goat's track;
  - the whole city with no name, with its lamp, weir and lantern;
  - the Please Stones.

  That is 6 of the act's 9 secrets, in the first 150 steps.
- **The middle of the act is dense and good.** The south has 12 things to find between the fords and Greywater.
- **The east is nearly empty.** Crownfall vale opens after Greywater, and in this playthrough it was already open from the first chapter, through the weir. It holds only:
  - Ashby;
  - the checkpoint, which until today showed a placeholder;
  - the stone head, which is a battle;
  - no secrets, no band and no ruin.

  The walk to Crownfall, the act's climax, is the one stretch with nothing to find.
- **The map works.** The parchment, the doodles that vanish as you walk, the twinkle near something hidden, and "secrets 9 of 9" are a quiet, good reward.

### Combat: does every encounter justify its existence?

**The four chapter battles, yes. The bands, mostly not as fights.** Measured with the AI on the company's side, a fresh company, 20 seeds each:

| Battle | AI wins (tactician / aggressive / cautious) | Typical length | Company carried off |
|---|---|---|---|
| Twin Fords | 10 / 4 / 8 of 20 | 17 turns | 3 of 6 |
| Greywater | 9 / 9 / 11 of 20 | 19 turns | 3–6 |
| Crownfall | 13 / 15 / 16 of 20 | 4–15 turns | 2–11 |
| Jory's foragers | 20 / 20 / 17 | 7–13 turns | 2 |
| The Ferrier | 20 / 20 / 20 | **4 turns** | 1–2 |
| Tolley's road guard | 20 / 20 / 20, **all by talk** | 3–6 turns | 0–1 |
| Marta's carts | 20 / 20 / 20 | 4–11 turns | 0–4 |

- **Bands can't threaten a company that can beat chapters.** They are scenes with an optional fight attached, and that is fine for Jory, Marta and Tolley, whose real answer is a menu choice.
  - The Tolley fight duplicates the menu: Garran talks him down within a few turns every time.
- **The Ferrier is the problem.** He is the one band you must fight, the act's clearest moral line, and his battle is the shortest real fight in the game: rush the leader, four turns, done.
  - Nothing in the fight is about the cage-cart.
  - Proposed: make the cart the objective. Reach it before the band drives it off the field, using the engine's existing visit, shift and turn rules. Then the fight is about the children, not about the man.
- **Mercy costs experience, by design.** A kind player feeds Jory, sends Marta and talks to Tolley, and so arrives at Greywater having fought only the Ferrier.
  - That is a good cost. It should be balanced on purpose.
  - Proposed: tune the chapters for the peaceful route, the lowest-experience company, because that is the route the game's values point to.
- **Restraint is the fastest way to lose the story and the fastest way to win the battle.**
  - At Crownfall the aggressive style wins 15 times in 20, every time by felling Seraphine, in about 4 turns. The parley ending needs the player to wound her and then reach her with Wren, which is slower and riskier.
  - In-battle talk is barely taught before Crownfall:
    - a player who settles every band from the menu never uses it;
    - the only earlier chance is Tamsin and Dunmore at Greywater, which the AI and many players will skip.
  - This matters beyond Act I. The processional way in Act III asks the player to pass without destroying a single statue. Crownfall is where the game should first teach that holding back can be the skilled play.
  - Proposed:
    - teach in-battle talk at Greywater, by making Dunmore's line of sight to Tamsin part of the opening;
    - at Crownfall, let Seraphine's guard close round her once she is badly wounded, so the "fell" ending takes deliberate effort rather than being the default.

### Characters: can I describe each companion without mentioning their class?

| Companion | In a sentence | How well Act I lands it |
|---|---|---|
| Garran | Sleeps in ditches with two ways out; carried one child and has been proud of it, and ashamed of the pride, for twelve years. | Fully. The step, the buckle, "When we reach Greywater", Odile Fane. |
| Maud | Knows every family, every sky and every spoon; says what things cost because somebody has to. | Fully. The knee, the rye loaf, the jug. |
| Ansel | Counts what people carry; says the hard thing so it doesn't go quiet in you. | Fully. |
| Tamsin | Corrects the record at the worst moment; sleeps by counting forgeries. | Well, but all of her camp scenes arrive in one sitting after Greywater. |
| Corlis | Jokes first, chose late, wants a place. | **Half.** His arc with Maud needs him to kill a Pennant at Greywater (see below). |
| Wren | Stubborn, observant, wants to be treated as an adult, leads by going first. | **The thinnest.** Other people's scenes define her more than her own wants do. Her best moment ("I knew. Tamsin showed me her hand") exists only on the "fell" route. |

- **Relationships that don't go through Wren are the act's best thread:**
  - Maud and Ansel's loaf;
  - Garran and Tamsin's forty men;
  - Maud and Corlis's cards;
  - Tolley's men heard from the dark.
- **One of them can stall for good.**
  - Maud's distrust of Corlis resolves through three scenes: cards, then burying Hew Garrow, then "Deal me in".
  - The middle one plays only if Corlis himself fells a Pennant. A player who settled the bands peacefully meets only two Pennants after Corlis joins, the reinforcements at Greywater.
  - In this playthrough Corlis was carried off instead, and the arc never moved past distrust.
  - Proposed: give the reconciliation a second way in, a later camp after Greywater whatever happened, so the protected relationship can't depend on dice.

### Worldbuilding: do settlements feel economically and socially distinct?

**Mostly yes.** Read through the five questions the director set:

| Settlement | Who owns the land? | Who gives justice? | Who can refuse? | Who protects? | When protection goes |
|---|---|---|---|---|---|
| **Wennick** | the villagers, de facto | a vote, and a new gallows | the reeve, and the gate | the village itself | shown: the gate shut on Ashby; Marta's families in the long barn |
| **Greywater Point** | unstated | unstated | Ide Carrow | Carrow's band, paid in fish | shown, if she is ordered off: two raids, a cousin who won't look at Maud |
| **The burnt mill** | the miller's | none | nobody: three tallies on one door | nobody | shown: "That's what a burnt mill is for." |
| **Greywater castle** | Vantry, by a melted crown | Vantry | Dunmore, once she turns a coin over | paid Pennants | shown in the siege |
| **Ashby** | unstated | unstated | unstated | Veyr, which pays for every sheep | half-shown: the shepherds' line is only a battle visit |
| **Hollowmarch** | **unstated** | **unstated** | **unstated** | the militia, and the company | **not shown** |
| **The court** | nobody: "whoever is hungry" | unstated | everyone | the forest | the Ferrier's cage-cart |

- **The gap is home.** Hollowmarch is visited four times, and each visit is good: the wedding, Old Nan's eggs, the children playing road guard. But the player never learns:
  - whose land the march is;
  - who would judge a thief there;
  - what the company is, legally, when it marches on Greywater.

  Wennick answers all five questions in six lines. Hollowmarch, the act's answer to "what is worth protecting?", answers none.

### Atmosphere: are there places I would revisit without a reward?

**Yes:**
- the city with no name, where the lamplighter lifts its pole to Wren once the lamp is lit;
- the court, with the jug that declines to be taken;
- the Sunken Hand, where the rescued children cut reeds;
- the bell, where the fish are still listening.

**Revisiting costs patience.** When a place has one new line, it replays everything:
- Wennick replays 8 pages to add 2;
- the Point replays 7 to add 1;
- Ashby replays 6 to add 1.

In the last chapter, 37 of 204 pages (18%) were text the player had already read. Proposed: a place the company has seen opens with its first sentence, then says only what is new.

**Home has no inside.** The player can walk every street of a city nobody remembers, but not one lane of their own village. Proposed: Hollowmarch as a small interior, using the same `interior.js` and some of the same people:
- Old Nan;
- Tobin's sister's wedding;
- the wisteria;
- the moot or its absence.

This answers the worldbuilding gap above too. It is the single change most likely to make the player care.

### Pacing: do moments of quiet make the battles more meaningful?

**The quiet is in the wrong places.**

- **The opening asks for urgency and then gives freedom.** "Smoke is rising to the south-east... Garran, with me." Then "Walk, don't run." Then 150 steps of shrines, goats and a lost city before anyone reaches the fire.
  - The fords intro then repeats the opening's first line word for word: "Hollowmarch, a border march of Avarre. Year 12 of the Interregnum."
  - Proposed, one of:
    - make the smoke an old fire, the fourth tax-burning this month, so there is no single emergency;
    - or put the fords first and let the march open afterwards.

    The first keeps the exploration; the second keeps the drama.
- **The camp speaks in floods.** Conversations are gated by stage only.
  - After the fords, 6 wait at once. After Greywater, 12 wait at once, and then nothing for the whole road to Crownfall.
  - A player who camps once hears one; a player who keeps pressing X hears twelve in a row on the same verge.
  - Three of the twelve were the same scene about different people:

    > After the fight. They carried Garran / Tobin / Corlis off the field on a door.
    > "Stop looking at me like that. I've had worse from a horse."
    > "Ribs, not lungs."

  - Proposed:
    - one conversation a night, and a camp offered only after a day's walk (about 20 steps);
    - one "carried off" scene per battle, for the person it matters most to, with lines of its own.

    Ordinary life then spreads along the road, which also fills the quiet walk to Crownfall.
- **The best quiet already works:** the Hollowmarch wedding, the night after Greywater, Garran awake on the vale road while Wren sleeps.

### Mystery: am I asking questions that Act II will answer?

**For Avel and the Hollowwood, richly. For Cassiel and Thale, not at all.**

| Act II region | What Act I plants |
|---|---|
| **The Hollowwood** | the NOT YET door; the counting knots; "the forest still counts you"; the ring where Wren lost three days. **Missing: the Ashen Hand.** Calder burns villages and hunts the Hollow Folk, and Act I never says his name. The Ferrier sells Hollow Folk children "to whoever is buying": one line could say who. |
| **Avel** | the two proclamations ("It was the ninth"); Ashby's veterans arguing over who burned it; the Concordance; the College. |
| **Cassiel, in Morna** | only the coin cut from Vantry's crown at the Point. **Nothing of Morna, Bain or the Uncrowned Sovereign.** |
| **Thale's exile** | **Nothing.** Thale is found "by following evidence", and Act I gives the player none to follow. One document at the Lamp safehouse, or one line from Garran about the chamberlain who stayed, would start the trail. |
| The capital and the Throne | the regalia; the King's Star; Aldren's last words; the shaft under the cliff shrine; "the one who is answered". |

- **The best clue in Act I can be missed for good.** "The one who is answered" is canon. Tamsin reads it off a bronze plate in the nameless city, but only if she is with the company. She joins at Greywater.
  - The city is reachable in the first chapter, which is when a curious player finds it.
  - Visit it then and Maud says "Nobody can read it", and nothing ever sends the player back.
  - Proposed: if the company saw the plate before Tamsin joined, she asks about it at camp, and a return visit lets her read it.

### Emotional investment: do I actually care what happens to Hollowmarch?

**I care about the company more than the march.**

- The people I would protect are Maud, Garran, Ansel and Carrow's fishermen.
- The march itself is a green, the wisteria, and four arrival scenes.
- The last line of the act ("Then I choose. Lock the gate behind us.") is earned by Garran, not by the village.

See *Home has no inside*, above.

## Morvane's first impression

Act I meets Morvane only through Seraphine, and only as a schemer: "a princess with two kingdoms' blood is a door that opens both ways." The director wants him more reasonable the further the player goes. Then his first impression should already carry his reason.

**Seraphine's parley is his argument:** forty-one border crossings, every burned village named. Proposed: let her say where she learned to count them.

> "Morvane taught me to keep that list. He says a realm that cannot stop burning should be asked, once, what it wants, and then held to the answer."

The first half is his sincerity. The last four words are his error. The player won't see the error yet.

## Repetitive content

- **The "carried off on a door" template:** the same six lines for Garran, Tobin and Corlis in one sitting.
- **The generic "mended" template**, used for everyone Ansel saves except Maud. It didn't trigger in this playthrough, but it has the same shape.
- **The opening narration**, repeated as the first line of the fords intro.
- **Whole-place replays on revisit** (see Atmosphere).
- **"Hollowmarch fills the company's packs"** on every visit home. That is fine; it is information.

## Smaller things

- **The court's text says "lamp-lit and crowded".** Four Hollow Folk are on screen. Either add figures or change the word.
- **"Then help him raise the wheel before we go,"** Wren tells Corlis at the burnt mill. On later visits the wheel is still carrying nothing. A raised wheel on the next visit would pay it off.
- **Ree, the Lamp Warden, sleeps under Tamsin's blanket at camp.** Nothing has told the player who she is.

## What changed today

- **The game runs again from this folder.**
  - The folders had been renamed: the game is now `hollowmarch/`, and the engine and art are in `hollowmarch-archive/`.
  - Every import still pointed at the old `../hollowmarch/`. They now point at `../hollowmarch-archive/`, and the tools' paths follow.
  - The engine's 44 tests still pass.
- **The Spine checkpoint no longer shows a placeholder.**
  - The player used to read "There is nothing here yet: this part of the march is still being built."
  - It now has a short scene: Vantry's toll board, with an older board under the paint. "By leave of the Crown, free passage to all who walk." Somebody painted over a right and called it a toll.
  - It is written to the institutional-memory principle and needs the author's review.
- **New tools:**
  - `tools/playthrough.py` (with `playthrough-harness.js`) plays Act I end to end and logs it;
  - `tools/battle-odds.py` measures each battle.

## Proposed fixes, in order

None is a new system. All need the director's approval before work starts.

| # | Fix | Answers | Size |
|---|---|---|---|
| 1 | **Hollowmarch as a walkable interior**, with its people and its answer to the five questions | emotional investment, worldbuilding | medium: one room and a dozen lines |
| 2 | **One camp conversation a night, after a day's walk**; one "carried off" scene per battle, each written for its person | pacing, repetition | small |
| 3 | **Something to find on the road to Crownfall**: a ruin, a secret or a band, so the last chapter rewards wandering | exploration | medium |
| 4 | **Revisits say only what is new** | atmosphere, repetition | small |
| 5 | **Corlis and Maud's reconciliation gets a second way in** | characters | small |
| 6 | **Teach restraint before Crownfall**, and make felling Seraphine take effort (Dunmore at Greywater; her guard closes when she is low) | combat, Act III's processional way | small, then a human playtest |
| 7 | **The Ferrier fight is about the cage-cart** | combat | small |
| 8 | **Seed the missing Act II threads**: the Ashen Hand (one line), Thale (one document), Morna (one object) | mystery | small |
| 9 | **Morvane's list**, in Seraphine's parley | antagonist | one line |
| 10 | **Tamsin and the plate**: the missable clue gets a way back | mystery | small |
| 11 | **The opening's urgency**: an old fire, or the fords first | pacing | small, but a choice for the director |
| 12 | **Retag the city and court objects as minor discoveries** in the storybeats tool | budget | trivial |

Then a person plays the four chapter battles by hand on the peaceful route, and we settle difficulty.

## Second run (after the third pass)

The same harness, the same "curious, decent player", on the restructured Act I. One headless run. None of this measures how the game *feels*.

| | First run | Second run |
|---|---|---|
| Steps walked | 674 | 668 |
| Pages read | 666 | 734 |
| Words read | 8,969 | 10,457 |
| Camp conversations heard | batches of 6 and 12 | 13, one per night, spread over all three stages |
| Errors in the console | 0 | 0 |

- **The opening:**
  - Hollowmarch is now walked before the smoke: the hearing, the tally post and the sealed hall.
  - The fords come next, then Jory's ambush on the road home. The AI routed Jory instead of talking him down. A player is told how to do the other thing, but the AI doesn't read goals.
- **Bands are no longer trivial.**
  - Bands met before Greywater used to field Greywater's whole roster: Tamsin and Corlis before they had joined, and the siege's allies.
  - They now field the company as it stands. Marta's band went from about 20/20 wins to 9, 7 and 19 of 20 (tactician, aggressive, cautious).
  - Chapter battles are unchanged: fords 10/4/8, Greywater 9/9/11, Crownfall 13/15/16.
- **Progression:**
  - By the end of Act I the packs held three insignia, the Veyrian Mercy, the lamplight tome, an Uncrowned Sovereign and others. The record held seven entries.
  - Nobody reached level 5 to be promoted: Wren ended at level 4. The harness forced two of the three chapter wins on turn 1, which earns no experience, so a person who wins those fights will level faster.
  - **Promotion pacing is unmeasured until someone plays the chapters by hand.**
- **Limits, stated plainly:**
  - The tests passing (45 of 45 engine tests, plus the headless run) says the game works, not that it is good.
  - A win the harness forces at the fords is not balance.
  - The lethal-strike prompt is in the player's interface only, so no automated run has exercised it.

## Questions for the director

1. **The opening:** keep free exploration before the fords (and lower the urgency), or fight the fords first and open the march after?
2. **Hollowmarch's government:** a lord who is absent, dead or never was? A moot under the wisteria? The writer needs one answer before the interior.
3. **Crownfall:** should felling Seraphine be harder to do by accident, or should the "fell" ending stay as easy as it is, the cost of not holding back?
