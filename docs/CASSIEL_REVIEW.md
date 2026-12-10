# Cassiel review: unparked (2026-12-10)

The director: "unpark Cassiel", with the Hollowwood and Lock-Keeper's Key as the template.

This review covers three things:
- where Cassiel stood when it was parked;
- what simulation found;
- what was fixed, and what is still the director's call.

## 1. What was already built (2371ce8, parked 2026-12-09)

Every item of the region template (DIRECTION.md, "The Hollowwood is the template") was in place:

| Template item | Cassiel |
|---|---|
| A hub painted from the battle map | The moneychangers' quarter (morna.js `ROOM`), walked on the vault battle's own grid. |
| At least 3 finds that change the battle | **Amaury Quell** changes coin into battle gold, up to 500. **Captain Orrin** gives the harbour post to a company that pays the watch's 150 wages; the post recruits. **Pell** (with Garran) lets Garran talk Ysolde over without wounding her first. |
| A chapter battle with its own identity, and a second problem | *The Moneychangers*: a battle of money. Bribe sellswords by standing beside them with the price; counting houses pay. The second problem: the strongroom has room for one thing, Bain's ledgers or the hoard. |
| An optional band, with one companion's peaceful answer | Corlis's old Grey Pennant company (b9) on the strand road. Pay them and they fight for the company; Corlis can talk them off; or beat them. |
| The recruit's battle, starting from the first battle's outcome | *The Harbour Chain*. Ysolde stands only if Garran reached her. The purse carries over from the vault; the ledgers name the marines' price, and the hoard opens a chest on the quay. |
| A letter home, and leverage | Wren's letter is written on a hiring-chit. The ledgers and the hoard are recorded as leverage. Cassiel **reads** the Hollowwood's leverage: Rook's scouting delays Bain's day-hire, and the counters' forest way brings two Folk archers. |

What was missing was simulation. The route never went past the Hollowwood.

## 2. What simulation found

`tools/route.py` now has a `cassiel` segment: the strand road past b9, then the packet. Each play style spends money its own way:

| Style | Amaury Quell | Orrin | Grey Pennant |
|---|---|---|---|
| Aggressive | doesn't change coin | doesn't pay | fights |
| Mixed | changes coin | pays the watch | hires them |
| Restrained and peaceful | change coin | pay the watch | let Corlis talk |

The harness now reports Cassiel's outcome in its metrics (`cassiel`).

### Blocking: the harbour chain could not be won

In the first full run the vault was won, and **the harbour was then lost five times out of five**. A node probe of the battle alone, at chapter levels (24 runs per variant, three company policies), found two separate faults.

**1. An engine bug.** Whoever stood on the winch was planned as a copy of itself, with `canto: 0`, and that broke it twice over:
- `reach()` matched a unit to its own tile by identity, so the copy found its own tile "occupied" and could stand nowhere.
- `canto` sent it down the after-Breach "only reposition" path, so it could never strike from the winch.

The result was an empty plan. It never showed up before, because nobody ever reached the winch.

**Fixed** (engine.js `reach` matches by id; the winch holder plans with `canto: null`). The test is in test/cassiel.test.mjs, and the suite now has 117 tests, all passing.

**2. The geography corked itself.**
- The marine sergeant started *on* the winch, with `stay`.
- Four marines started on the one-tile-wide mole.
- A boat landed mid-mole every fourth turn.

The mole was the only way to the winch, and it was never open. This stayed at 0/24 in every variant until the marines were moved off it:

| Variant | Won | Winch turned |
|---|---|---|
| As built | 0/24 | never |
| Sergeant not on the winch | 0/24 | never |
| + no mid-mole landings | 0/24 | never |
| Sergeant holds the winch, the rest ashore | 0/24 | never |
| **The first boat beached east of the quay; boats at the beach and west steps; the mole head from turn 5** | **20/24** | in 20 |

The last variant is the one now built (csmap.js `CHAIN_DEPLOY`, campaign.js `harbour`). It is the play the lose screen already described: *put Ysolde on the winch, and let her hold the mole while the others keep the boats off the quay.* From turn 5, boats land at the mole head beside the chain-house, so whoever holds the winch has to hold it.

**Ysolde is plainly the answer** (24 runs each, chapter levels):

| Harbour | Won | Turn won |
|---|---|---|
| With Ysolde | 20/24 | 6.3 |
| Without her (Garran didn't reach her at the vault) | 16/24 | 5.5 |
| Without her, with 300 gold for the watch-post | 19/24 | 5.6 |

## 3. Full campaigns (four styles × 2 seeds, casual, no forced wins)

All 8 complete through Cassiel, with no page errors.

| Style | Band | Vault | Strongroom | Ysolde | Harbour | Region time | Pages |
|---|---|---|---|---|---|---|---|
| Aggressive | beaten 2/2 | commander, turns 7 and 10 | ledgers 2 | fell 2 | won 1st and 2nd try, without her | ~29 and ~52 min | 86 |
| Mixed | hired 2/2 | rout, turns 13–14; 3–5 bribed | ledgers, hoard | talked 2 | won 1st, turn 8 | ~43–45 min | 97–99 |
| Peaceful | turned 2/2 | rout, turns 13–14 | ledgers 2 | talked 2 | won 1st, turns 7–10 | ~41–46 min | 99–100 |
| Restrained | turned 2/2 | rout, turns 11–12 | hoard 2 | talked 2 | won 1st, turns 6–8 | ~36–39 min | 94–99 |

Times use review 6's rates. The same method gives the Hollowwood 31–37 minutes in these runs, matching its own review.

**Against the plan's measures:**
- **Pages: met.** 86–100, against a budget of ≤250.
- **Time: nearly met.** About 36–46 minutes against 45–60, the nearest of any region yet. Only three runs reach the range: mixed seed 1, peaceful seed 2, and aggressive seed 2 (52 minutes, with a harbour retry). Aggressive seed 1 is the shortest, at 29.
- **Finds with a battle effect: met.** There are three (coin, watch, Pell) plus the band, and every non-aggressive run found all three.
- **Cross-region leverage: now felt, not just recorded.** The Hollowwood's forest way brought the Folk archers into the vault battle in the 2 runs that saved the counters. Rook's scouting applies only when the Pennant are still on Bain's books, and no run left them there.
- **The recruit, fielded in their own battle:** always, when she stands.

**Different answers give different outcomes.**
- Aggressive play never talks, so Ysolde falls at the vault and never joins. The harbour is then the harder, Ysolde-less battle, and is still won.
- The strongroom choice splits ledgers and hoard across styles.
- The purse left for the harbour ranges from 50 to 525.

## 4. The Adventure Directive's checklist (my assessment)

| Question | Cassiel |
|---|---|
| Why visit of your own accord? | **Main path, not curiosity.** The packet appears once the Folk are west, and the sceptre is the reason. |
| What makes the player curious? | **Good.** A coin with no face on it, a dome older than Morna's mint, a woman on the gate who makes Garran stop walking, and Pell's scar. |
| What else is there to do, and who to meet? | **Fair.** Four people, four things, all on one screen. There is no optional side adventure. |
| What can be acquired, and what does it unlock? | **Good.** Ledgers or hoard, Ysolde, and the purse. The ledgers price the marines in the very next battle. |
| Why come back? | **Weak.** Afterwards the quarter has one line and a clerk. |
| What is mechanically and visually distinct? | **Strong.** Money is the battlefield, and the palette is Cassiel's own (clay, cobble, green-black sea). |
| Does the recruit get four things? | **Three of four.** She has a voice and a silhouette, and a tactical job nobody else does (she holds a line). She has nothing to look forward to yet. **She does nothing outside battle.** |

## 5. Decisions for the director

**a. Ysolde's role outside battle.** The directive requires one, and she has none. Proposal: *she knows who is bought.* Ysolde stood twelve years on a gate watching Bain pay people, and that gives her one new answer, "Ysolde names their price", for:
- any band of hired swords;
- any officer the ledgers name.

Today that is only the Grey Pennant, and she joins after them. It is felt only in regions not yet built (Avel's officers, the capital). Build the hook now, or wait for Avel?

**b. A reason to come back to Cassiel.** Proposal: after the vault, Amaury Quell weighs **found coin**. Old coins picked up in Act I and II are kept and shown in her scales with a line each: *what this face was, and who struck it*. That is a collection with a payoff, and it is the "peculiar treasure" archetype. It's small, but it is new content, so it's the director's call.

**c. Aggressive play loses Ysolde every time.** Garran's talk needs the player to choose it, and the aggressive harness never talks. That is the intended consequence, and a real player would see the talk prompt. Accept?

**d. Next region.** With Cassiel playable, the remaining Act II pieces are Avel, Thale's exile and the capital. Proposal: **Avel next.** It has the plan's other leverage strand (which officer can be talked over), and it gives the ledgers somewhere to land.
