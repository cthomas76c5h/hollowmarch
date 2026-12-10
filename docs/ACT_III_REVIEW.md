# Act III and the endings: review in two orders (2026-12-10)

Act III is built in full: the six depths (the square, the genealogist, the city that left, the processional way, Before the Crown, the shaft), the council under the Star, the five endings, and the spring. This review plays the whole campaign in the two orders used for Act II (ACT_II_REVIEW.md):
- **Order A:** every Act II region, then the capital, then Act III.
- **Order B:** two regions, then the capital, then Act III. The company is about two levels lighter, and the Hollowwood and the exile are skipped.

## 1. Measured

Four play styles × 2 seeds per order, full campaigns from the prologue, with no forced wins. Act III is counted from "End of Act II." to the end card. Time uses the ACT_I_REVIEW_5 model.

| | Order A | Order B |
|---|---|---|
| Complete, to the end card | 8 / 8 | 8 / 8 |
| Page errors | none | none |
| Every Act III battle won first try | 8 / 8 | 8 / 8 |
| Act III time | 35–51 min | 34–45 min |
| Act III pages | 199–213 | 198–205 |
| Company level entering Act III | 13.8–14.8 | 11.2–13.2 |
| Shaft won on turn | 3 (all 8) | 4–7 |
| Stone kings woken / broken on the processional way | 0 / 0 (all 8) | 1–2 / 0–1 |
| Stone folk broken at the shaft | 0 | 0–2 |
| Morvane: felled / talked down / stood aside | 5 / 2 / 1 | 2 / 4 / 2 |
| Wren calls Garran *father* | 8 / 8 | 8 / 8 |

Each style reached its ending in both orders:

| Style | Ending |
|---|---|
| aggressive | The Unasked Realm |
| mixed | The Asked Queen |
| peaceful | The Sister's Answer |
| restrained | The Realm Answers |

At the time of the sweep, the Buried Question was reached only by the tests. It is now reached in a sim (see 4.1, item 3).

## 2. The two orders differ where they should

- **Order A finds the shaft's stone folk standing aside.** The company never broke a king on the processional way, so it gets the `shaftaside` field. The shaft is then a three-turn walk to the seat. That is the earned help working as designed, and it is also too short a final battle (see 4.1).
- **Order B arrives lighter.** It wakes a king or two on the processional way and breaks one in most runs. It then meets the stone folk in the gaps, and the shaft takes 4–7 turns. Garran's line, "They stood here so nobody would have to. And we broke them to get in.", plays in 5 of 8 runs.
- **Morvane is talked down more often in order B,** because those runs also found the page and talked Penn round. The aggressive style fells him in both orders. That is a choice, and the game says he lives either way.

## 3. Found and fixed

Two blind readers each got only the Act III text of one run (order B with The Realm Answers, order A with The Sister's Answer), with no other context. Some of what they flagged is an artefact of reading harness text rather than playing:
- battle visit cards and the battle itself;
- the speaker key `oswin` for Thale;
- names introduced in Acts I–II;
- "Master" for Merrin in level-up lines.

The rest was real and is fixed:

| Reader found | Fix |
|---|---|
| "Wren carries the crown. In the light they hum." | Singular when she carries one ("it hums"). |
| "Penn kept his word", but Penn never gave it | "Penn is holding the road, like he said." (His talk ends "I'll hold this road for them.") |
| Seraphine's "Ask me at the bottom" (the quay) is never answered | Looking at the quay is now recorded. At the council she says: "You asked me which I'd have been, at the quay. The ones in stone. The ones who stayed." |
| "He hasn't said which" contradicts Morvane's "the princess goes in" | "Morvane wants me in a seat like that. Or you, if you bring him those." |
| The sceptre disappears: order A carried only the crown and the ring, but the page says "all three" | At the council, Morvane names what the company didn't bring: "The sceptre I found myself. It is on the seat. The rest I needed you for." The endings name all three. |
| "Asked tonight, out loud, it answers with the fire": the opaque "it" | "Ask it out loud tonight, and it will answer with its fire." The quote is reworded the same way. |
| Morvane's question "Will you accept one peace?" doesn't fit Seraphine's "No one" | The rite's old question is stated: Morvane says "Not the old one, 'Who answers for us?' Mine: 'Will you accept one peace?'", and the Asked Queen and the Sister's Answer both name it. "I am" and "No one" now answer the same question. |
| The Sister's Answer reads as the right answer: "everyone ... finds they agree", with no cost to the realm, and Wren never decides | Wren holds the regalia out. Then: "Afterwards, some of them wonder whose agreeing it was." Then: "Nobody is quite sure they said no." |
| The Realm Answers absorbs Maud's warning, and Merrin's "Don't stop." closes on approval | Maud: "I counted who wasn't free to say no. In the march alone, eleven." Morvane now has the last word: "I was not wrong." |
| Seraphine has no epilogue; nothing says what became of Morvane | The spring opens with one line each, per ending (see 4.4). |

**Also fixed (found in the browser):** the spring played the city score, because the score only played home music in the room `hollowmarch`. It now plays home, full. The end card plays the home tune on a lone harp (the `camp` arrangement).

## 4. The director's note on the endings (2026-12-10), as built

| Note | Built |
|---|---|
| Don't replace the ending at Garran's step | Unchanged. Each ending's scene still ends "Father, then. Pass the bread." / "He passes the bread.", and a test now checks it for every ending. |
| Keep Morvane unguarded on the palace steps | Unchanged. |
| The Realm Answers must not become the secret good ending: show the consequences | In the spring, Hessa Mott is sent to the council, and "the Coles answered against her, and haven't spoken to the Motts since". Old Abner Rusk "says the steward told him how to answer". Maud visits one of the eleven every week. |
| The other endings need real goods | **The Asked Queen:** "Nobody burns at the fords that year, or the next. Children are born in the march who will never see a fire." **The Unasked Realm:** "In the third year the council forbids crossings ... None of them can be made king." **The Buried Question:** "In the march people plant, marry, and quarrel over fences, and never hear the Star." **The Sister's Answer:** "The fords are quiet that summer." |
| Short companion epilogues that remember the journey | One line each, chosen from this campaign. **Garran:** by ending (queen: "This spring she came to him"; unasked: "no king anywhere who can call him away"; sister; buried: "He said no. He has a step."), or for the realm, the Guard's first oath if the company found it. **If Garran fell:** "Garran's step was mended this spring. Nobody sits on it." Then Wren says *Father* anyway. **Maud:** the eleven names (realm). **Ansel:** the Avel letter pinned in the hall, if it was found. **Tamsin:** the buried page (buried). **Corlis:** the hammer (unasked). **Rook:** the counters will say where it's buried (buried). **Seraphine and Morvane:** a line each per ending. |
| A plain end card; the village motif on fewer instruments | The card is unchanged: Hollowmarch / the ending's title / The End. Its music is now the home tune on the harp. |

### 4.1 Left for the director

1. **The unbroken shaft was a three-turn walk.** Built (2026-12-10): with the stone folk aside, the Hand's first wave comes up on turn 2 at [10, 5], in front of the west gap, between the company and the seat. Before, it came up on turn 3 behind the ring.
   - **Probe** (16 seeds × 3 policies; the shaft won every time):
     - unbroken shaft: 4.1–4.4 turns, up from 3.4–3.8;
     - company units lost per battle: 1.3–2.8;
     - the broken-king shaft is unchanged at 5.8–7.6 turns.
   - **Campaign:** order A restrained went from a turn-3 seize to a turn-4 talk-down.
   - **Tried and dropped:** the wave at the seat, split into the open gaps, on turn 1, or with the turn-6 wave brought forward. None went past about 4 turns. The bots fell Morvane once one strong unit reaches the ring. Only the stone folk blocking all four gaps held the broken shaft to 6–8 turns.
   - **Morvane's guard (built later the same day, on the director's instruction).**
     - **Guards made no difference.** Two Veyr wardens (`stay`, plain or boosted to +10 HP, +4 defence, +3 resistance, with lance or javelin) were tried in the open north and south gaps, at his flanks [15,4]/[15,6], and in all four places. They gave 3.9–4.4 turns, the same as with no guard: the company cuts through wardens in a turn.
     - **What lengthens it is Morvane himself.** In the unbroken shaft only, he gets +20 HP and +5 defence (`MORVANE_ASIDE`), and a line after the folk stand aside: "They stood aside for you. Nobody will stand aside for me. I have been ready for this a long time."
     - **Probe** (24 seeds × 3 policies):

       | Save | Unbroken shaft, turns | Losses | Broken shaft, turns |
       |---|---|---|---|
       | All regions | 4.9–5.2 | 0 of 72 | 6.3–7.0 |
       | Two regions | 4.7–5.1 | 1 of 72 (aggressive) | – |

     - **Page read:** when Seraphine has read Morvane's page, she can still talk him down unwounded in 3.4–3.9 turns. That reward is kept.
     - **Rejected:** +30 HP starts losing battles and reaches the broken shaft's length.
     - **Campaigns,** order A, mixed and aggressive: both shafts went from turn 3 to turn 5, and both reached the end card.
2. **Act III is easy for the bots.** All 16 runs won all four Act III battles at the first try. Act II's capital still sometimes took 3–5 tries. The note says tactical depth needs evaluation, so this belongs with that work rather than a quick foe bump.
3. **The Buried Question was never chosen by a sim play style.** Built (2026-12-10). tools/campaign.py now gives the peaceful style the Sister's Answer on odd seeds and the Buried Question on even seeds (it has both in its preferences), so a two-seed sweep reaches all five endings. `--ending=<key>` makes any style choose that ending.
   - **Peaceful, order A, seed 2:** complete, the Buried Question. Every line of the ending and the spring played, including Rook, the forty-seventh village, and Garran's "He has a step."
   - **Aggressive, order B, `--ending=buried`:** complete. Rook and the forty-seventh village are correctly absent, since that company never went to the Hollowwood.
   - Wren says *Father, then* in both.
   - **Sweep comparison:** earlier sweeps of peaceful seed 2 (r3A, r3B) chose the Sister's Answer, so peaceful seed 2 results from before this change aren't comparable on the ending.
4. **Two long look-walks back to back.** Cut (2026-12-10, on the director's instruction). One stop per idea. Every thing that carries a clue record is kept, as are the gate and the well that move the story on.
   - **Count** (with everyone present): the two rooms went from 28 stops and 61 lines to 21 stops and 43 lines.
   - **The city that left:** 15 stops and 36 lines became 12 and 25.
     - Cut: the packed house (its raked fire went into the laid table), the one-cloak house, the capped shaft (it also contradicted the grille later), Corlis at the bench, Tamsin at the lintels, Ansel in the child's room, and Merrin at the lamp.
     - Shortened: the chisels are folded into the mason's yard, and Rook's two cord lines are one.
     - The water-road now shows only to a company that came by it with Rook.
     - The lamp stays, trimmed to its line and Wren's question. It is the answerer strand: evidence only, never explained. The readers' "never paid off" is the design.
   - **Before the Crown:** 13 stops and 25 lines became 9 and 18.
     - Merged: the first two barrow-stones are one stop ("HE SAT AT THE WELL. The next: HE SAT. HIS SON SITS.").
     - Cut: the opened barrow, the folded banner, the anvil (it went into the moulds' line), and Tamsin at the seat.
     - Shortened: the seat and the well are one line each.
   - **Campaign** (restrained, order A): all ten records in the two rooms were still found. Act III read 196 pages, against 208 for the same run before the cut. Complete, with no errors.
5. **XP and level-up blocks interrupt story beats.** For the shaft, built (2026-12-10): its experience is earned at once, but the pages (the level-ups and "Those who kept the camp") are held in `save.found.councilShare`.
   - **When they play:** after the climb into the square, once the company walks back out of the council to the road.
   - **If Wren answers at the well first,** they are dropped. The ending and the spring stay clear, and the levels are already on the roster.
   - **Checked:**
     - a full campaign (mixed, order A) now goes from the floor of the shaft straight into "The square, the same night.";
     - in the browser, the held level-up panel plays on the map after leaving the square, with no errors.
   - Level-ups after the other chapters are unchanged.
6. **Human playtest.** The note asks for a first-time player, told nothing beforehand, asked what happened, whom they remember, and why they chose their ending. There are no playtesters on this project, so this is yours to arrange if you can. The two blind reads are the nearest substitute, and their findings are in section 3.

## 5. Checks

- **npm test:** 171 pass, 0 fail. The three new tests check:
  - the father scene is whole, and Garran's line differs, in every ending;
  - every ending shows a good and a cost, and the realm's spring shows the fracture;
  - the rite's question is stated, the missing regalia are named, and Seraphine's quay is answered.
- **Browser:** order-A snapshot (crown and ring) → council (Morvane names the sceptre) → five options plus "not yet" → The Realm Answers → spring (home score) → Garran → end card (harp). No errors.
- **Regression campaigns on the edited build:** see DIRECTION.md, "Act III review".

## 6. Re-sweep after the fixes (2026-12-10)

The same 16 campaigns (4 styles × seeds 1–2 × 2 orders) on the build with all of section 3 and 4.1 in it: the seat-side wave, Morvane's +20 HP / +5 defence when unbroken, the held level-ups, the Buried Question in the harness, and the cut look-walks.

| | Order A, first sweep | Order A, now | Order B, first sweep | Order B, now |
|---|---|---|---|---|
| Complete, no errors | 8 / 8 | 8 / 8 | 8 / 8 | 8 / 8 |
| Every Act III battle won first try | 8 / 8 | 8 / 8 | 8 / 8 | 8 / 8 |
| Shaft won on turn | 3 (all 8) | 3–5 (5,5,5,4,3,3,4,4) | 4–7 | 4–7 (unchanged) |
| Act III pages | 199–213 | 185–200 | 198–205 | 180–192 |
| Act III time | 35–51 min | 38–51 min | 34–45 min | 33–44 min |
| Endings reached | 4 of 5 | all 5 | 4 of 5 | all 5 |
| Wren calls Garran *father* | 8 / 8 | 8 / 8 | 8 / 8 | 8 / 8 |

- **Order B is unchanged in play.** Its runs break a king on the processional way, so they meet the shaft as it was.
- **Order A's shaft is longer:** six of eight runs went past turn 3. Two peaceful runs still ended on turn 3:
  - seed 1 felled Morvane;
  - seed 2 had Wren reach the seat.

  The peaceful style fights like the aggressive one, so turn-3 finishes stay possible but less common. That matches the probe (4.9–5.2 turns on average).
- **Pages fell** by about 13–15 per run in order A and 15–19 in order B: the look-walk cuts and the held level-ups.
- **Time in order A rose slightly,** because the longer shaft costs more battle time than the cut text saves.
