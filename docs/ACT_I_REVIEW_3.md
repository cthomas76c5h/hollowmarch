# Act I review, third pass: campaign strategies compared

Date: 2026-12-04. It follows the director's stabilization directive. Act II stays frozen, and no new systems were added.

**The three kinds of evidence are kept apart in this review:**

| Kind | Status |
|---|---|
| Engine correctness | 45 of 45 engine tests pass, the game loads, saves persist, and no console errors appeared in any run below. |
| Mechanical balance | **Measured here, with the engine's AI standing in for a player.** No run in this document was forced to win. |
| Player experience | **Not measured.** Nothing here says the game is enjoyable. That needs people: see `docs/PLAYTEST_GUIDE.md`. |

## 1. What changed since the second pass

- **Revisits.** Coming back to a place shows only the lines the company has not heard there, under "‹place›, again." Pressing z on a place still replays all of it.
- **The Ferrier.** He now speaks before the fight ("Everybody sells somebody, girl… I sell what nobody bothered to count"), and the battle is about the cage-cart:
  - The cart stands behind his line, and anyone who reaches it opens it. The goal says so.
  - The aftermath depends on what you did. If the cart was opened in time, the children are up a tree before he falls. If not, his last man whips the cart toward the coast, and Garran rides after it alone.
  - The ash-grey handprint tally, the Ashen Hand seed, is found nailed inside the cart.
- **The Veyrian Mercy.**
  - Its might drops from 7 to 4. At 7 it outclassed the basic Steel Sword (5) and never killed, which made it a free upgrade.
  - It is now sworn to one hand: whoever first takes it from the packs keeps it.
  - **Conflict for the director:** Act II's campaign data (`campaign.js`, a reward after a later chapter) also gives the Mercy to Wren. Act II is frozen, so I have not touched it.
- **The gibbet, rewritten to say something specific about Veyrian authority.**
  - The board reads "FOR THREE HENS TAKEN AT ASHBY. VEYR HAS PAID. S."
  - In Veyr, whoever orders a sentence signs it, and what was taken is paid back.
  - Maud: "Odo never hanged anybody for taking hens. He just took the hens."
  - Garran: "They make it cheaper to obey them than to hate them."
  - The authority shown is accountable, and also an instrument of rule. Proposed, for review.
- **The fords: one line of information** (proposed). Garran's warning now ends: "Let them come across to us; nobody fights well in wet boots." See section 2 for why.
- **Simulation tools.**
  - `tools/campaign.py` plays the whole act as one doctrine, on any seed, with no forced wins.
  - `tools/playthrough.py` is kept as the diagnostic run and still forces wins.
  - The two share their route (`tools/route.py`).
- **The storybeat archive was regenerated** with the new scenes (`storybeats/`).

## 2. The Twin Fords: why the AI failed

The director's five questions, answered from traces of 12 and 30 seeded battles.

1. **Does the AI understand the victory condition?** Partly.
   - It values Odo, the enemy commander, highly. That's why it goes for him at once.
   - It almost never tries the other condition, holding his fort. Only Wren can take it, and the AI shields its own commander.
2. **Do terrain and deployment create an unavoidable disadvantage?** No.
   - The river has two bridges and two fords, and horses can't use the fords.
   - Odo is a level-5 reaver (38 HP) beside his fort. He is a garrison, not immobile: he leaves his post to strike anything that comes into reach.
3. **Does success depend on something the AI never considers?** Yes. Let them cross.
   - Holding the near bank for five turns and then attacking, with the same AI, wins **30 of 30**. It loses 1.6 units on average, and Garran dies in 3 of 30.
   - Attacking at once wins 5 of 30.
   - What actually fails: on turn 2 the AI sends Garran and Tobin at Odo with lances. Axe beats lance, and the forecast shows Garran hitting 49% for 6 while taking 13 at 77%. Garran dies in 26 of 30 such battles.
   - A human sees that forecast before committing. The AI does not weigh it the way a human would.
4. **Are the starting units too fragile?** Not on the defensive. On the attack, the two riders die to the weapon triangle, not to raw numbers.
5. **Does the player get enough information?** Probably not quite. The goal and the forecast are there, but nothing in the scene suggested waiting. Hence Garran's line. Whether that one line is enough is a question for a human playtest.

**Conclusion.** The fords are a fair puzzle with a clear answer (patience), not a statistical wall. No enemy stats were changed. For an impatient player they remain the first wall, and that is by design until playtests say otherwise.

## 3. The campaigns

Three doctrines, six seeds each, 18 campaigns, **0 forced victories.** Rules:

- A chapter lost five times in a row ends the campaign.
- A band lost three times is walked round from then on.
- The prologue (Garran's night at Saltmere) is played the same way under every doctrine, until won.
- Experience from a lost attempt is discarded, as it is in the game.

| Doctrine | What it does |
|---|---|
| **Aggressive** | Attacks from turn 1, never talks, takes every fight on the road. |
| **Restrained** | Holds its ground for five turns, then advances carefully. Talks when it can, and won't land a blow with more than a 25% chance of killing someone who could be talked down. Answers bands with food and words; fights only the Ferrier. |
| **Mixed** | Holds for five turns, then commits. Talks when it is handy. Makes peace with Ide Carrow and Tolley, and fights Jory's people, the Ferrier and Marta's carts. |

| Metric | Aggressive | Restrained | Mixed |
|---|---|---|---|
| **Campaigns completed** | **0 of 6** | **5 of 6** | **2 of 6** |
| Where the rest stopped | the fords (3), Greywater (3) | Crownfall (1) | Greywater (4) |
| Fords: attempts won | 3 of 22 | 6 of 7 | 6 of 6 |
| Greywater: attempts won | 0 of 15 | 6 of 14 | 2 of 24 |
| Crownfall: attempts won | (never reached) | 5 of 18 | 2 of 3 |
| How Greywater fell | — | waiting for Vantry, every time | waiting for Vantry, every time |
| How Crownfall ended | — | held to the Star, every time | held to the Star, every time |
| Enemies killed (completed runs) | 26 per run, before stopping | 50 | 43 |
| Leaders talked down | 0 (cannot) | 0–2 per run | 0–4 per run |
| Company members downed (all attempts / in wins) | 28 / 8, before stopping | 36 / 15 | 32 / 20 |
| Core experience at the end (completed) | — | 1,563 | 1,654 |
| Average level of the core six (completed) | 1.9, before stopping | 3.1 | 3.2 |
| Wren / Maud / Ansel at the end | — | 4–6 / 1–2 / 1–3 | 5–6 / 3 / 2–3 |
| Promotions by the end | none | 1–2 | 1–2 |
| First promotion became possible | stage 1, 2 of 6 runs | **after Crownfall** in 4 of 5 completed runs | stage 1 in 4 of 6 runs |
| Distinct items collected (completed) | 2 | 10 | 9–10 |
| Record entries (completed) | 2 | 6–7 | 7 |
| Insignia unused at the end | 0–1 | 1–2 | 0–1 |
| Camp and road conversations heard | 4 | 13 | 13 |
| Key relationship scenes | 2–3 | 8–10 | 7–8 |
| Band outcomes | all beaten, Carrow driven off | Jory fed, Carrow spared, Tolley joined, Marta sent to Wennick | Carrow spared, Tolley joined, the rest beaten |

### What the table says

- **Restraint is viable over a whole campaign.** In these runs it was the most reliable way through Act I. That is partly the AI's character: patience suits the engine's AI better than aggression does. Don't read it as proof that restraint is easier for a person.
- **Recklessness doesn't finish Act I.** That's acceptable only if a reckless *human* learns from the fords and Greywater, and only playtests can show whether they do.
- **Greywater, not the fords, is the real bottleneck.**
  - Every Greywater win in all 18 campaigns came from waiting for Vantry to come out.
  - The AI never opened the sluice or turned Captain Dunmore, and Wren dies at the wall around turns 8–14 under impatient play.
  - The goal text names both clever ways in, so the open question is not discovery but whether a person can carry them out under pressure. A human needs to show that before anyone touches the stats.
- **Seraphine was never talked down or felled** in any simulation. The AI doesn't reach her. Both endings are reachable only by a person, so they are unmeasured. The lethal-strike prompt is in the interface only, so no run exercised it either.

## 4. The progression audit

**Do peaceful resolutions create an experience disadvantage?** Not by the end, but in timing.

- At the end of Act I, restrained and mixed companies finish within 6% of each other in experience (1,563 against 1,654) and level (3.1 against 3.2).
- The gap is *when*. Every band answered with food or words is a fight not fought:
  - mixed and aggressive companies could first promote during stage 1 (after about 3–4 wins);
  - restrained companies, in 4 of 5 completed runs, only after Crownfall.
- The peaceful player therefore misses the director's target of a first promotion before Crownfall. Their company still catches up in the end, so the act does not reward killing overall, but it rewards it early.

**When does the first promotion become possible?** For fighters, early in stage 1. For the restrained, mostly after Crownfall.

**Against the director's targets:**

| | Target | Measured (completed runs) |
|---|---|---|
| After the Twin Fords | 2–3 | Wren and Garran about 2, the rest 1 |
| End of Act I | 5–7 for regulars | Wren 4–6, Garran 3–5. Tamsin 2–6, Corlis 2–3, Maud 1–3, Ansel 1–3 |
| Promotions by the end | 1–2 | 1–2 |

**Experience supply is about half the target.**

- A completed campaign earns the core six roughly 1,600 experience.
- Spread perfectly evenly, that is level 3.7 each.
- The targets need about twice that.
- The AI also concentrates kills on its strongest front-liners, which starves Maud and Ansel. A person may spread it better, but even a perfect spread misses the target.

**Does item scarcity create allocation decisions?** Not yet.

- Three insignia appear in Act I. With levels this low, the level-5 threshold is the constraint, not the insignia: one or two lie unused at the end of every completed run.
- If the experience supply rises, the insignia become the constraint (three badges for four or five candidates). That's the intended tension.
- About ten distinct items reach a completed company. The harness doesn't hand them out, so it can't say whether choosing who carries them feels meaningful. That's a playtest question.

**Does every encounter use only the currently recruited roster?** Yes, after the second-pass fix.

- Bands field the company as it stands: the fords roster until Greywater, the Crownfall roster after it.
- The fords field the six who went down from the hearing.
- Tamsin and Corlis join at Greywater on screen, in that chapter's own opening lines. Ree and the Hollow Shield are Greywater's local allies and stay there.

**Does the nonlethal equipment trivialize restraint?** It did on paper (more damage than steel, and never kills). It is now weaker than steel and held by one person. The harness never equips it, so its effect in play is unmeasured.

### Recommendations (need the director's decision; not implemented)

1. **A chapter share.** On each chapter win, everyone deployed gets 40–50 experience: "the company was there".
   - That gives about +1.5 levels across the act, mostly to the people who never land killing blows (Maud, Ansel, Nan).
   - It is not repeatable, so it stays inside the no-farming rule.
2. **Experience for an answer, not a fight.** A band settled without battle gives the company a small one-time share, around 30 each.
   - That closes the timing gap for peaceful players.
   - It keeps different consequences (no stores looted, different scenes, different allies) without making violence the faster road to rank.
3. **Keep promotion at level 5 and three insignia.** Re-measure after 1 and 2. Lower the threshold to 4 only if the first promotion still lands after Crownfall.
4. **Greywater:** before changing numbers, watch whether people use the sluice and Captain Dunmore. The goal already names both. If people still wait at the wall, the map needs to point harder (Garran or Tamsin naming the sluice at turn 3, say), not the walls to be weaker.

## 5. Is Act I ready to close?

**Not yet. It is ready for people to play.**

- **Content:** Act I's content is complete. Every item on the director's checklist is in, and the proposed scenes are collected for review (`docs/PROPOSED_SCENES.md`).
- **Mechanics:** no simulated strategy is blocked by a bug. Restraint completes reliably, and a reckless AI does not complete.
- **Still open:**
  - the experience-supply decision (section 4);
  - Greywater's discoverability;
  - the whole of the player-experience column: attachment, curiosity, hesitation before a kill, looking forward to a promotion, remembering a discovery, wanting to know what lies beyond Crownfall.
- **Next step:** run `docs/PLAYTEST_GUIDE.md` with three or four people who have never seen the game.
- **Recommendation:** close Act I if they finish it in a reasonable time, and if at least some of them hesitate at Jory or at Seraphine without being told to.

## How to reproduce

```
python -m http.server 8091                      (from games/)
python -I tools/campaign.py <out> aggressive 1 2 3 4 5 6
python -I tools/campaign.py <out> restrained 1 2 3 4 5 6
python -I tools/campaign.py <out> mixed 1 2 3 4 5 6
python -I tools/battle-odds.py                  (single battles, level-1 company)
python -I tools/playthrough.py <out>            (diagnostic only: forces wins)
```

The figures above come from 18 runs of the first three commands (seeds 1–6), about 15 minutes each in parallel.
