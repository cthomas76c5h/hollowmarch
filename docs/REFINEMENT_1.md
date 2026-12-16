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

## P1: deadlines

Every chapter has a turn limit; most were tuned in M1.5, with the reason noted in the chapter. From 18 full bot campaigns (the inventory runs and this pass's before batch):

| Chapter | Limit | Won in (turns) | Timed out |
|---|---|---|---|
| The Processional | 12 | 8–12 | **13 of 23 tries** |
| Cassiel | 17 | 9–17 | 10 of 25 |
| The Nine Lamps | 14 | 3–5 | 19 of 33: the cautious bot stalling in fog (above) |
| Greywater | 24 | 10–25 | 2 of 30 |
| The Genealogist | 14 | 4–11 | 0 |
| Everyone else | | well inside the limit | 0 |

**Changed:** the Genealogist, 14 turns to 20. Its clock is now the clerks, early. Once they are stopped, the cellars reward taking the white coats and the rearguard apart carefully, which the director asked some chapters to do.

**The Processional:** kept at 12. Tested 12 against 14 with the new curve (its save from a mixed-3 campaign, 10 seeds × 3):
- At 12, tactician and aggressive bots win 9/10, timing out once each.
- The cautious bot wins 2/10 at 12 and 4/10 at 14.

The time-outs are the cautious doctrine. For the others the stair sealing behind the expedition is a deadline they can meet.

**Not changed:** Cassiel. Its 17 was set because 16 ran careful play out of the clock and 18 made it too easy. Its time-outs are the bots' slowest doctrines.

## P1: the economy

**Reviewed:** prices, stock and availability (shop.js), what each chapter pays (game.js `CHAPTER_COIN`), and every bot purchase in 18 campaigns.

**Finding: the competing uses already exist.** The coin left over is a bot artefact.
- **What coin can buy:** Hob's Old Guard insignia (2,500) or Cassiel's and the capital's (3,000); stat boosters (700–1,200); silver (1,600–1,900) and quick weapons (2,200); the Stormcall (2,400); Restore staves (1,100); repairs; and the deserters on the road (bands).
- **What the company earns:** 300–800 a chapter. Coin reaches insignia price only in aggressive runs, around the Harbour, so an insignia is a real sacrifice against steel and the bands.
- **Why the bot ends with 750–1,600:**
  - It keeps a 400 reserve.
  - It buys only its main weapon kind, never slayer weapons, boosters or staves.
  - It never goes back up to the capital armoury before the King's Star, which a player can (the Processional and the cellars both let the company go "back out to the road first").

**Not changed.** Nothing in the evidence says prices or rewards are wrong. Whether a player feels coin is scarce is a question for the human playtest (Phase 4).

## P1: late recruits

**Finding: in Act III the muster's default never sends a late recruit.**
- The muster fills the field with the chapter's written cast first. Its cap is that cast plus one (muster.js `capOf`).
- Act III's written casts are the same eight, so the one free place goes to whoever is strongest or has waited longest.
- Fielded across the nine inventory runs:

| Recruit | Times fielded |
|---|---|
| Wren, Garran, Maud, Ansel | 194 each |
| Merrin | 31 |
| Dunmore | 24 |
| Hesper | 1 |

**The worst case:** the Genealogist is written for Merrin. Only he can carry Avel's shelves out, and the goal says so. Yet the default muster left him behind and took Kit.

**Changed:** when Merrin is with the company, the Genealogist writes him into its cast (genealogist.js dress), so he goes by default and has his errand. The player can still bench him. This adds one place to that chapter.

**Not changed:**
- **Join levels:** Merrin joins at 8 among a company at 8–11, so his start is competitive.
- **Hesper:** she joined in one run of 18, because she comes over only if Wren talks her down at the harbour chain, which the bots rarely do. Not evidence about her strength.

## P1: the Square, the promoted army's release

**Finding:** the Square already is the power chapter (0.0–0.4 down, foes cut down in about 6 turns), and nothing in its text calls the company helpless. But nothing says the company is strong either.

**Changed:** one line for Garran after "Then we take her": "Twelve years I waited for a company that could do this. Go through them. Mind the Star." The danger is the Star's clock, not the guard. Enemy numbers are unchanged; the Square keeps the default enemy curve below.

## P2: the Nine Lamps, the people in hiding remembered

**Changed:** the outcome records who was reached in hiding (charter.js `lampsOutcome`: `saved`).
- Each saved hall gets one line after the battle: the copyists writing down what they saw, and the porter lighting his lamp in the gateway.
- Nobody who wasn't reached is named.

## P0: the Act III curve

**Finding: the cause is the enemy curve, not promotion timing.**
- Promotions begin after the Hollowwood, about one a chapter (4–5 promoted by Avel, 9–12 by the end), which is genre-normal. The inventory's "6–12 by Avel" was wrong and is corrected there.
- What flattens is the enemy:
  - foes gain little past level 5 (engine.js `FOE.curve` 0.4), and rank only at 17;
  - from Cassiel on, the company deals up to 0.78 of a foe's HP an exchange and takes 0.15–0.27, against 0.32–0.38 in Act I.

**Changed:** no global inflation. Three chapters get their own `foeCurve`: the Genealogist, the Processional and the King's Star, all 0.6. The King's Star was first set to 0.8; see "The King's Star, reviewed" for why it came down.

The Square keeps the default: it is the power chapter.

**Before and after.** Nine full unforced campaigns each (3 doctrines × seeds 1–3) at the same commit, the curve the only difference. Every chapter up to the Throne Below came out identical in both, as it must. "Taken" and "dealt" are the fraction of HP a blow does in a company-vs-enemy exchange.

| Chapter | Won/tries before | after | Down per win before | after | Taken before | after |
|---|---|---|---|---|---|---|
| The Square (unchanged) | 5/5 | 5/5 | 0.4 | 0.4 | 0.19 | 0.19 |
| The Genealogist | 5/5 | 5/5 | 2.0 | 2.6 | 0.28 | 0.31 |
| The Processional | 4/12 | 5/12 | 1.8 | 1.2 | 0.23 | 0.27 |
| The King's Star | 4/5 | 5/6 | 1.8 | **3.4** | 0.26 | **0.36** |

(This table is the provisional 0.8 version of the King's Star, as first reported.)

**Caveats (director, Dec 16):**
- Only 4–5 of the 9 runs reach Act III (stalls at the Way, the Lamps and Cassiel are the bots' known limits), so each Act III figure rests on about five battles.
- Those are the armies that survived everything before: survivorship bias.
- "Losses doubled" turned out to be largely which saves reached the finale (see the review below).

## P0: Avel and the Nine Lamps, complete rescues demonstrated

**The question (director):** can a player win either chapter while saving everyone? A legal sequence of moves that does it is enough evidence; nobody has to win it often.

**The method:**
- A plan written by hand from the map (couriers, below); the bots fight around it.
- One game where it worked is recorded action by action.
- The recording is replayed from the start and checked. Every company action must be in its own phase, by a unit that hasn't moved, to a tile in reach as the player sees it in fog (tactics.js `dangerOf`), at a target the chosen weapon reaches.
- The replay reproduces the game exactly; the engine is deterministic for a given seed.

**Reproduce:** `python -I tools/disk_run.py . tools/variants.py <out.json> avel avel builds/playtest-5/starts/avel.json docs/evidence/avel-complete.json`, and the same with `lamps lamps docs/evidence/lamps.start.json docs/evidence/lamps-complete.json`.

### Avel (the playtest-5 Avel start, no finds from the hub)

**Result:** won on turn 6 by felling Calder, with all six objectives taken, nothing lost and **nobody down**. 93 actions, all legal.

**The plan:**

| Turn | Moves |
|---|---|
| 1 | Corlis takes the Veyrian history beside the start (6,16). Maud reads the scorch lines (16,10). Everyone else moves east along the middle road. |
| 2 | Wren and Dunmore break Paymaster Arden on the road. Garran turns north; Maud goes east. |
| 3 | Garran takes the Royal Chronicle in the north hall (19,5). Maud takes the Starward Scripture (24,13). |
| 4 | Tamsin and Wren clear the east halls' guards. Maud waits by the south hall. |
| 5 | Maud takes the survivor's letter (23,18), before the torches start in the enemy phase. Rook reads the south lamp-plinth. Wren and Tamsin go for Calder. |
| 6 | Wren fells Calder. |

**How robust the plan is:** 20 seeds × 2 styles, with combat rolls going differently.
- Won 20 of 20.
- Every objective taken in 13 of 20.
- All of them with nobody down in 4 of 20.

A player who reads the goal and splits the company this way has a credible chance. A clean sweep with no losses also needs good rolls.

### The Nine Lamps (Avel's own aftermath save)

**Result:** won on turn 5 with all three lamps lit, both hiding rooms reached first and **nobody down**. All actions legal.

**The plan:**
- Dunmore goes for the north-west hall (reached turn 3); Ansel and Rook go south-east (reached turn 1).
- The rest hold the middle and clear the reading room.
- Merrin lights the stair-house lamp last, on turn 5, once both rooms are out.

**How robust:** the same plan won 10 of 10 aggressive games with both rooms saved and nobody down, and 7 of 10 tactician games.

### Verdict

Both complete rescues are possible, with legal play, no losses and no change to either chapter. Avel's needed `raze: 5` (built earlier in this pass); the Nine Lamps' only change was the goal's wording. P0 for both is closed on bot evidence. Whether players find these plans is the playtest's question.

## P0: the King's Star, reviewed for tactical quality

**Played on:** the field the game actually uses for most companies, "shaftaside". With the processional crossed and nothing broken, the people in stone stand aside from the gaps.

**The battlefield:**
- The floor of the shaft: 32×23 of open flagstones with scattered rubble (+1 defence, +15 avoid, cover).
- In the middle, a walled ring round the well-head with four gaps. The seat is inside (a castle tile: +3 defence, +30 avoid, heals).
- Morvane stands beside the seat, rooted: a magister with Thunder and the Lamplight, 81 HP.
- Inside the ring:
  - two bastions holding the west and east gaps;
  - a marksman and a magister behind them.
- Outside: six of the Ashen Hand roaming (ravagers, blademasters, a marksman, a magister).
- Reinforcements:
  - three of the Hand from the drain on turn 2;
  - Veyr's rearguard down the stair behind the company on turn 4, unless Penn holds the road;
  - two more from the east on turn 6.
- **The Star's light:** a band three tiles wide crosses the floor from the stair to the seat over 13 turns. It burns everyone except whoever bears the regalia, and heals them.

**Against the director's five questions:**

| Question | Finding |
|---|---|
| Terrain and positioning | The light is the positioning: a moving wall that pushes the company across open ground. The ring and its four gaps are the real terrain decision: which gap, and who holds it. Outside the ring the floor is open, with rubble the only cover. |
| Classes showing their strengths | Bastions in the gaps want hammers and armour-slayers; the marksman and magister behind them punish fliers and mounted units coming through; Morvane's resistance wants physical hitters. Wren as regalia-bearer is healed by the light, so the lord walks through it. Fliers gain nothing special. |
| Formations needing thought | The inner guard is a fixed formation: two armoured units in the gaps, ranged support behind. The roaming Hand and the turn-2 drain wave break the company's own formation. |
| A boss that rewards preparation | Yes, and this is the chapter's strength. Each Act III find changes it: the page lets Seraphine talk without wounding him; the regalia heal Wren in the light; Penn removes the rearguard; an unbroken processional opens the gaps. |
| Armies with earlier losses | The win needs only Wren on the seat, or Seraphine to talk. With Garran, Maud and Corlis removed from one company, it still won 20 of 30 at 0.6. |

**The curve, measured on one company:** the aggressive-1 save, 10 seeds × 3 styles.

| `foeCurve` | Full company won | By talk | Without Garran, Maud and Corlis |
|---|---|---|---|
| 0.4 (before) | 23/30 | 12 | 10/30 |
| **0.6 (adopted)** | 18/30 | 0 | 20/30 |
| 0.8 (first version) | 9/30 | 0 | 12/30 |

- Losses per win were about 3–5 at every setting, so the campaign batch's 1.8 → 3.4 was mostly which saves reached the finale.
- At 0.8 a full company won under a third of the time. That is the stat check the director warned against, so it was withdrawn.
- 0.6 puts the King's Star in line with the Genealogist and the Processional.
- (Removing three people sometimes did better than the full company: they're the bots' mounted chargers, and without them the bots go for the seat. Small samples; read it as "still winnable".)

**Open:** the bots stop winning by talk once the curve rises. Without the page, the talk needs Morvane wounded first, and the bots seize the seat instead. A human with the page talks at once. Whether that route is too hard to find without the page is a playtest question, not a number to change now.
