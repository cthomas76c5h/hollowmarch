# Act II plan: *Inheritance* (draft for the director's approval, 2026-12-09)

Act I was signed off by the director on 2026-12-09, after review 6 and its fixes. This is the plan for Act II. **Nothing here is built until the director approves it.** The open decisions are in section 8.

## 1. What Act I taught

Act II is planned against what [ACT_I_REVIEW_6.md](ACT_I_REVIEW_6.md) found, not against how much story there is to tell.

| Act I finding | Act II rule |
|---|---|
| The loop between battles was mostly reading. Walking was 2–3% of a run, and finds paid out in text | **Every find touches a battle.** Lore rides on a find that changes play; it is never the whole payout |
| Every run ended with the same 13–14 items | **Rewards depend on the road taken.** Region order, band answers and battle outcomes decide the kit |
| The finds that change a battle went unused until the march menu named them | **A region's leverage is shown where the player chooses** (the march menu notes, already built) |
| The same six fought every battle; recruits sat | **Each recruit joins with a battle they're plainly the answer to,** in their own region |
| The act was 2–2½ hours, and reading grew with every pass | **A page budget per region,** measured by the harness from the first build |
| Settling a band was the act's most distinctive mechanic | **Talking and settling stay first-class answers** in every region |
| Simulations show structure, not fun | **One region is built and reviewed before the other three** (section 6) |

## 2. Structure (settled in DIRECTION.md; unchanged)

- **Four regions, in any order:**
  - **The Hollowwood**, through the NOT YET door or overland;
  - **Avel**;
  - **Cassiel**, in Morna;
  - **Thale's exile**, hidden, found by following evidence from the other regions.
- **The capital and the Throne Below** open after any two regions. That's Act II's last chapter.
- **Each region challenges one belief:**
  - the Hollowwood: that a community needs recognition to exist;
  - Avel: that an official history can be trusted;
  - Cassiel: that wealth and blood establish legitimacy;
  - Thale: that loyalty requires obedience.
- **New people:** Rook joins from the Hollowwood and Dame Ysolde from Cassiel. Thale is met, not recruited.

## 3. The new loop: leverage between regions

**Proposal.** Each region gives the company *leverage* on the others: something found or won in one region changes a battle in another. The order the player chooses is then a real strategic choice, and a second run in a different order plays differently. This is the review's "every discovery touches a battle", raised to the act's structure.

| Found or won in | Changes a battle in | Example (to be designed) |
|---|---|---|
| The Hollowwood | Cassiel, the capital | Rook scouts: enemy positions are shown before the battle. The Hollow Folk open a forest way in |
| Avel | Cassiel, the capital | The five accounts reveal which of Morvane's officers is lying. One of them can be talked over |
| Cassiel | The Hollowwood, Avel | The Uncrowned Sovereign's coin buys off a mercenary band. Ysolde holds a line nobody else can |
| Thale's exile | The capital | Thale knows the Throne Below's mechanism: one fewer turn of the Star, or one more way to answer it |

**Each region's own loop:**
1. **Arrive.** The region's hub, with a few places that each hold a find with a battle effect, plus its people and its problem.
2. **The region's second problem,** as in Act I (the mill's people, the counting-house, the vale's farms): a clock or a choice inside the battle.
3. **One chapter battle with its own mechanical identity** (section 4), and one or two optional encounters (bands, with the same answers as in Act I).
4. **The recruit's battle,** where the new person is plainly the answer.
5. **Home, written to:** Hollowmarch's Return continues by letter or messenger, and what the company did reaches the march.

## 4. The battles: each its own kind of problem

Act I's chapter battles were each a different problem (a river crossing, a siege, a holding action). Act II keeps that. The archive build's four battles (`rules/campaign.js`: hollowwood, avel, cassiel, throne) are starting points for maps and armies, not finished designs.

| Region | Battle | Its identity (proposal) | Second problem |
|---|---|---|---|
| The Hollowwood | *The Forty-Seventh Village* | **Defence against fire.** The Ashen Hand burns the village house by house, and fire spreads between trees. Defend, or evacuate along paths only Rook knows | The villagers who won't leave their counting-house |
| Avel | *Sanctuary* | **Preservation under time.** The ruins' archives burn turn by turn. Every room saved is a different account recovered (Avel's five) | Which account you save decides which officer can be talked over later |
| Cassiel | *The Moneychangers* | **A battle of money.** The economy rule (villages pay) becomes the whole field: hire, bribe and buy. Ysolde guards the vault and can be talked over by Garran | Bain's ledgers, or the sceptre: room to carry one |
| Thale's exile | *The Chamberlain* | **An escort under pursuit.** Thale is old and slow, and the Ashen Hand wants him dead before he talks | None: Thale's meeting with Garran is the payoff |
| The capital | *The Throne Below* | **A race against the Star,** with leverage from every region visited (section 3) | Seraphine, held in the capital (leads into Act III's first battle) |

## 5. The Answerer: approved direction, and its place in Act II

The director approved the Answerer as a narrative direction: it may be a genuinely benevolent ancient intelligence. Its nature, its origin and its relationship to the Throne Below stay open. The Well-Cities' achievements stay genuine, and the ancient collapse stays morally ambiguous.

**Proposed role in Act II: evidence, never a reveal.** Act II is the act of *inheritance*, the right place to find how authority was handed over, before Act III goes down to it. Each region holds one strand of the oracle → adviser → guardian → sovereign → god ladder, found and never explained:
- **Avel:** a petition that refused a recommendation; a later copy of the same law with the right of refusal gone.
- **Cassiel:** Morna's oldest ledgers, a century with no war entered as plainly as a harvest.
- **The Hollowwood:** the Hollow Folk "count", and what they refuse to count. They are the people who never handed over their asking.
- **Thale:** he knows what the Throne does when nobody asks it. His argument with Garran is the human-scale version: when does protection become control?

**Guardrails** (from DIRECTION.md):
- Shown only through finds.
- No "obey the god?" choice.
- Never named as an intelligence in a way that turns into an AI allegory.
- The King's Star stays unconscious.
- No new faction or ending.

## 6. Build order: one region first, reviewed before the rest

1. **The vertical slice: one region**, complete. Hub, finds with battle effects, the chapter battle with its second problem, an optional encounter, the recruit and their battle, the home letter. Built to the page budget, with simulation doctrines extended to it.
2. **The same review as Act I's**, on that region alone, by the eight tests. In particular: does a find change how the battle is played, and do different answers produce different kit?
3. **The director decides** whether the region's loop is right before the other three are built.
4. **The other regions, then Thale, then the capital.**
5. **Act II's full review**, including runs in different region orders (replayability through leverage).

**Proposed first region: the Hollowwood.**
- It's reached straight from Act I (the NOT YET door, already in the court under the oak).
- It has the act's clearest new battle mechanic (fire).
- Rook is the most natural recruit-with-a-battle.
- The Hollow Folk carry the Answerer's most important strand: the people who kept their own asking.

## 7. Budgets and measures

| Measure | Proposed target |
|---|---|
| Main-path pages per region | ≤250 |
| Time per region (the review's assumptions) | 45–60 min |
| Act II total | about 4–5 hours |
| Finds per region with a battle effect | at least 3, at least 1 of them affecting another region |
| Kit difference between two region orders | at least 3 items |
| Recruit fielded in their own region's battle (default muster) | always |
| Simulation | all four play styles, no forced wins, at least 2 region orders |

## 8. Decisions for the director

1. **Approve the loop:** leverage between regions (section 3)?
2. **The first slice:** the Hollowwood, or another region?
3. **The Answerer's form:** keep its relationship to the Throne open through Act II (my recommendation), or decide "one mechanism, not two" now so the finds can be written towards it?
4. **Length:** about 4–5 hours for Act II?
5. **Battle identities** (section 4): approve them as directions, to be designed in the slice?
