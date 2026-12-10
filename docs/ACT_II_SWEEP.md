# Act II sweep (2026-12-10)

Decision (d) in AVEL_REVIEW.md: after Merrin's role was built, sweep all three regions (Hollowwood → Cassiel → Avel) in every play style, against the time and page budget, and give the new text a blind read.

## 1. What was built first (Avel decisions a–c)

- **(a) Merrin reads what the company carries.**
  - **At camp**, one account per rest, as a camp conversation (recruits.js `READINGS`). Each names an office in the capital that lied about the fire:
    - the Chronicle: the Keeper of the Rolls;
    - the Scripture: the Precentor of Starward;
    - the Veyrian history: Veyr's envoy;
    - the survivor's letter: the Captain of the Walls.
  - An account becomes leverage (`leverage.accounts`) **only when its reading is heard**: company.js `nextTalk` runs the talk's `then`. Before this change, carrying an account was enough.
  - **On the march**, walking either of the lantern's roads with Merrin along, he reads the lamplighters' marks, once per road (charter.js `MARKS`, through a new overworld `underfoot` hook). The cave stair's mark ties back to the "FOR WHOEVER COMES" note on the plinth at Avel.
  - **Checked:**
    - 2 new tests (test/avel.test.mjs): only carried accounts are read, one per rest, and leverage comes only once read. The suite is 120 tests, all passing.
    - In the browser: a camp reading set the leverage, and the Spine road's marks played on the step. No page errors.
- **(b) Avel's short time** is accepted, and re-measured below.
- **(c) The harbour without Ysolde.** The first boat (turn 2) never comes: it "lies on its oars, waiting for a lamp from the vault gate". At chapter levels this takes wins from 16 to 19 of 24, and no boat other than the first made any difference.

## 2. The sweep

Four play styles, two seeds each, with the optional adventure on and no forced wins. **All 8 completed with no page errors.** Nobody was lost for good.

| Run | Ysolde | Harbour | Avel | Lamps | Hollowwood | Cassiel | Avel | **Act II** |
|---|---|---|---|---|---|---|---|---|
| Aggressive 1 | fell | 1st try | commander, turn 4 | lit, turn 6 | 37 min / 99 pp | 30 / 87 | 29 / 71 | **96 min / 257 pp** |
| Aggressive 2 | fell | 2nd try | commander, turn 8 | lit, turn 4 | 38 / 101 | 52 / 89 | 23 / 74 | **113 / 264** |
| Mixed 1 | talked | 1st | dawn | lit, turn 4 | 31 / 96 | 38 / 93 | 24 / 72 | **93 / 261** |
| Mixed 2 | talked | 1st | commander, turn 10 | lit, turn 6 | 29 / 85 | 44 / 97 | 23 / 65 | **96 / 247** |
| Restrained 1 | talked | 1st | commander, turn 10 | lit, turn 4 | 34 / 91 | 35 / 99 | 23 / 68 | **92 / 258** |
| Restrained 2 | stood | 2nd try | dawn | dawn | 32 / 89 | 52 / 93 | 38 / 73 | **122 / 255** |
| Peaceful 1 | talked | 1st | commander, turn 7 | lit, turn 6 | 30 / 84 | 36 / 97 | 20 / 72 | **86 / 253** |
| Peaceful 2 | talked | 1st | rout, turn 11 | lit, turn 6 | 28 / 84 | 46 / 99 | 25 / 67 | **99 / 250** |

Times use review 6's rates. Pages are what the player reads in that region.

- **The harbour is fixed for aggressive play.** Before (c), both aggressive runs needed four tries and took 82–86 minutes in Cassiel. Now it's the first or second try, and 30–52 minutes.
- **Merrin joined in all 8 runs. The lamps were won by lighting in 7 of 8.**
- **Time: Act II is about 1.5–2 hours** (86–122 minutes), against a 2¼–3 hour target (three regions at 45–60 minutes each). Every region is under its 45–60:
  - Hollowwood 28–38;
  - Cassiel 30–52;
  - Avel 20–38.

  The readings add about a minute each at camp, after Avel, which isn't simulated.
- **Pages: about 250 for the whole act** (247–264), around 85 per region. That's far inside the 250-per-region ceiling.
- **Still never exercised by a bot:**
  - the paymaster talk at Avel;
  - the scripture and letter accounts (the bots always save the two nearest halls), so their readings are only reachable by a player who chooses differently;
  - the lantern-road marks, because the route doesn't walk those roads after Avel.

## 3. Blind story read

The reader was given only the text, as mixed seed 1 shows it (all three regions), plus the camp readings and the road marks. They had no other context.

**Their verdict on Avel: "mostly no".** What's burning was clear, and Merrin was clear and likeable. But the reader learned *why* the College matters (Aldren burned it) only in the battle narration, after walking the whole village. The readings worked "as a hint, not a payoff".

**Fixed now** (each is a bug, or a cut under the "cut story hard" rule):

| Found | Fix |
|---|---|
| "1 of the 2 parties", "The elders does not", "we walked 1 parties of them out" (hollowfolk.js) | Numbers in words, singular and plural handled, past tense ("The elders did not.") |
| Wren's letter didn't mention the dead elders | It names who didn't come out |
| "the forty-seventh village is ash and turf", then "burned 3 of their houses" | "smoke still hangs over the forty-seventh village" |
| Calder speaks in the Hollowwood before anyone says who he is | Narration names him first: "Inquisitor Calder of the Church" |
| Garran, after Pell has told him Ysolde is alive: "I thought she died holding it" | If Pell was heard: "Pell was right: Ysolde, on the vault gate…" The surprise stays only for players who skipped Pell |
| "500 more gold", then "0 gold left from the vault" | "After 3 bribes on the hill, the company has 0 gold left…" |
| Tamsin's lore note on the sceptre's "impossible purity" | "Older than Avarre's mint. Older than Avarre." |
| Avel's stakes came late | Tamsin's arrival line: "Twenty years ago King Aldren burned this city. Five accounts of why are kept here, and no two of them agree." |
| "Five accounts… in five halls", while the letter counted 3 and camp showed 4 | "four in the halls, one in the stone itself". The letter separates books from what Tamsin read off the stones |
| Readings unclear as a payoff; "Keeper of the Rolls" and "Precentor" untagged | Each office is tagged ("the king's record-keeper", "the Church's own house"). Each reading ends: "(Merrin marks the page for the hearing. It names someone who is still in office.)" |
| The cave-stair mark depended on a plinth note the reader never saw | It stands alone now: "Lamplighters don't write that. Somebody else has been keeping these lamps." |
| The officers promise the east road three times | The first mention is cut |

**Protected** (the reader's best lines):
- "Edric. You used to carry spiders out of the dormitory in your cap. Go home."
- "I am counting you. Come down."
- "Lamplighters never sign anything. We just come back the next night."

**Not done: these need the director:**
1. **One name for the enemy.** The text uses five: white coats, the Inquisitor's men, the Church, the Ashen riders, the Ashen Hand. Act I and the later acts use these too, so this is a canon decision.
2. **Everyone talks in epigrams.** The clerk, Corlis, Ysolde, the counter's eldest and Merrin all speak in neat inversions. The reader suggests one epigram-speaker per region, with plain speech for the rest. That's a voice pass across all of Act II.
3. **References without setup in the Hollowwood:** "the forty-seventh village" (of what?), "the census of the year 297", "Tell Dav the stone is by the hawthorn". Some of these are Act I callbacks a real player would have met; the reader didn't have Act I. Check them against Act I before cutting.
4. **The charter-law press display** (an Answerer clue) reads as impenetrable. That may be intended, since it is evidence only.

## 4. Decisions 1–4, built (2026-12-10)

1. **One enemy name: the Ashen Hand.**
   - Both possible first sightings now tie "white coats" to the name: Rook's warning ("Men in white coats… the Ashen Hand") and the forest-road outriders ("Ashen Hand tokens on every one").
   - "Ashen riders", "the Inquisitor's men" and "the Ashen paymaster" now read "Ashen Hand riders", "the Ashen Hand" and "the Ashen Hand's paymaster".
   - "White coats" stays as what people see. "Inquisitor" stays as Calder's title, and "the Church" as the institution.
   - None of these terms appear in Act I.
2. **Voice pass.** One epigram-speaker per region: the counters' eldest in the Hollowwood, Ysolde in Cassiel, Merrin in Avel (and Calder may sneer). Everyone else now speaks plainly:
   - Rook: three lines. The counters' saying is no longer repeated.
   - Corlis: two lines.
   - The Cassiel clerk.
   - The Cassiel opening narration.
   - Garran's answer to Ysolde: now just "Yes."
   - Tamsin's "burn the arguments".
   - Daune.
   - Wren's Avel letter.

   The survivor's letter reading now names Wenna Tarle, whom the player met in the hub.
3. **References checked against Act I.**
   - **Kept as real callbacks:** Dav and the hawthorn, Maud's mother's washing tune, Hob, Saltmere, Crownfall, the Star, "is the child alive" (Wren, carried out in the prologue), and the census of 297 (explained in its own line).
   - **Kept as a deliberate Answerer clue:** "the year the others handed theirs over".
   - **Given a setup:** "the forty-seventh village" (Maud, or narration if she's absent: "The march has forty-six villages on the rolls… This would make forty-seven"), and Oswin Thale ("the Lord Chamberlain").
4. **A shorter Act II is accepted**, at about 1½–2 hours. No padding.
