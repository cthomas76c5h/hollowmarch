# Act I review, fourth pass: the playtest candidate

Date: 2026-12-04. It follows the director's fourth-pass directive. Act II stays frozen apart from the one continuity correction the directive authorized. No enemy stats were changed.

**As before, three kinds of evidence are kept apart:**

| Kind | Status |
|---|---|
| Engine correctness | 45 of 45 engine tests pass, and no page errors appeared in any run below. |
| Mechanical balance | Measured, with the engine's AI standing in for a player. No victory in this document was forced. |
| Player experience | **Not measured.** The playtest build is ready (section 7). |

## 1. What changed

- **Experience for a chapter won.**
  - Everyone deployed shares 50 experience when the fords, Greywater or Crownfall is won, including those who fell.
  - It happens once per chapter and can't be repeated.
  - Shared level-ups are announced with their stat gains, as level-ups in battle already were. (`progress.js` `share`, `game.js` `chapterShare`)
- **Experience for a band answered without a blow.**
  - The whole company shares 30 when a band is settled by an answer on the road (food, words, leaving them be, ordering them off) or talked down mid-battle.
  - It happens once per band. (`game.js` `bandShare`)
- **Promotion stays at level 5**, and there are still three insignia in Act I.
- **One Veyrian Mercy.**
  - The Act I sword (found at the gibbet, sworn to one hand) is canonical.
  - The Act II reward that gave Wren a second one is removed. A comment marks the spot (`hollowmarch-archive/campaign.js`, the sanctuary chapter's rewards).
  - **Continuity note for when Act II thaws:** Seraphine's "Take this" still hands Wren a sword. Rewrite that moment so she recognises the company's Mercy and says something about its history.
- **The cage-cart, when it isn't reached in time.**
  - The battle is still won, and the children are still gone. Garran rides after the cart and loses the wheel marks where the road turns to stone. He brings back the cart's tailboard with the ash-grey tally still nailed to it, so the Act II seed survives either way.
  - The march remembers it in three places:
    - At the Sunken Hand, five places along the reed bank are cut back to the mud and left. No children are there, and there is no twist of reed for Wren.
    - At camp after the fight, Garran says he'll ask after the cart in every port, and Ansel says he'll ask in every chapel.
    - In the court under the leaves, five places are laid at the long table with bread, and nobody sits there. The door still opens, because the company fought for them.
  - **A bug fixed along the way:** the victory line "The cage-cart is opened…" used to appear even when the cart got away.
- **Promoted units now wear the Old Guard insignia in battle**, a small gold pin at the chest that catches the light. Before this, a promoted unit looked exactly like an unpromoted one.
- **A frozen playtest build** (section 7).

## 2. The completion figures and Seraphine (the reconciliation)

There was no inconsistency, but the third-pass review should have said this plainly.

- A campaign counts as **complete** when the game records Crownfall as won. That happens only on a real Crownfall victory, and every run here had zero forced wins.
- Crownfall has three victory conditions:
  - survive 14 turns ("held");
  - fell Seraphine;
  - wound her and reach her with Wren (the parley).
- All seven third-pass completions were "held". The company outlasted the Veyrian columns without ever reaching her. That is a legitimate win, and it is the ending the goal text puts first.
- In this pass, with the new experience, the AI also **kills Seraphine**: 3 of 5 mixed completions and both aggressive ones.
- **The parley has never happened in any simulation** (see section 4).

## 3. The campaigns, re-measured

The same three doctrines and the same six seeds as the third pass, with no forced victories.

| | Aggressive | Restrained | Mixed |
|---|---|---|---|
| **Completed** (third pass, then now) | 0/6, then **2/6** | 5/6, then **6/6** | 2/6, then **5/6** |
| Where the rest stopped | the fords (3), Greywater (1) | — | Crownfall (1) |
| Fords: attempts won | 3 of 22 (unchanged) | 6 of 7 | 6 of 6 |
| Greywater: attempts won | 2 of 8 | 6 of 11 | 6 of 9 |
| Crownfall: attempts won | 2 of 2 | 6 of 7 | 5 of 14 |
| How Greywater fell | sluice ×2 | sortie ×4, sluice ×2 | sortie ×5 |
| How Crownfall ended | Seraphine felled ×2 | held ×6 | felled ×3, held ×2 |
| Average level of the core six at the end | 4.75 | **5.33** | 5.27 |
| Wren / Garran / Maud / Ansel / Tamsin / Corlis (means) | 5.5 / 7.0 / 4.0 / 5.0 / 4.0 / 3.0 | 6.0 / 8.3 / 5.2 / 4.5 / 4.3 / 3.7 | 7.2 / 6.8 / 5.2 / 5.4 / 3.8 / 3.2 |
| First promotion possible | stage 1–2 | **stage 1 in 6 of 6** | stage 1 in 6 of 6 |
| Promotions by the end | 2, 2 | 3, 3, 3, 2, 3, 2 | 2 in every run |
| At level 5 or more by the end (insignia available) | 2–4 (2) | 2–5 (3) | 3–5 (2) |
| Enemies killed (completed runs) | 32 | 48 | 52 |
| Company members downed, all attempts / in wins | 24 / 16 | 20 / 12 | 24 / 18 |
| Items, record entries, key scenes (completed runs) | 10–11, 7, 8 | 10–11, 7, 8–9 | 9–10, 7, 8–9 |

The fords are the first chapter, so no experience share reaches them. Their figures are unchanged, and the aggressive campaigns that stop there are the same impatient play as before.

Two regression campaigns on a fresh seed (restrained and mixed, seed 7) both completed, at average levels 5.0 and 6.5, with no page errors.

### Against the director's targets

| Target | Measured |
|---|---|
| First promotion before Crownfall | **Met.** Possible at stage 1 in every completed run of every doctrine. 9 of 16 restrained promotions and 8 of 10 mixed were made before Crownfall. |
| End of Act I, level 5–7 for regulars | **Met for the core four** (Wren, Garran, Maud, Ansel). Tamsin and Corlis, who join at Greywater, end at 3–4. |
| Two or more characters competing for an insignia | **Met in most runs.** Mixed runs end with 3–5 people at level 5 or more and only 2 insignia (they fight Marta's carts, so the Wennick insignia never comes). Restrained runs have 3 insignia and 2–5 candidates. |
| Support characters keep up | **Largely met.** Maud and Ansel now average 4.5–5.4, up from 1.8–3.0. They're still behind Garran, who averages 7–8 because the AI keeps him on the front line. |
| Peaceful resolution is not an exploit | **Met.** Restrained and mixed companies finish within 0.1 of a level of each other. The restrained company earns about 120 more from shares, and the mixed company earns about as much more from killing. |
| Different play styles build different companies | **Partly.** Restrained companies promote three people, including Maud (marksman) or Tamsin (magister), and mixed ones promote two (always Wren and Garran). That's because the third insignia comes from Marta's carts, not because of any rule about restraint. |

### Where the experience comes from (estimate)

- A restrained company earns 270 from shares: 150 from three chapters and 120 from four bands.
- A mixed company earns 210 (150 and 60); an aggressive one earns 180 (150, plus Carrow ordered off).
- For a support character ending at about level 5 (about 400 experience), that means roughly two-thirds came from shares and one-third from their own actions.
- For Garran (about level 8), shares are roughly a third.
- That is what the director asked for: the share keeps those who were there from falling behind, and the ones who fight still lead.

## 4. Greywater and Crownfall: each intended route, tested on purpose

**Method.**

- `tools/routes.py` plays each chapter many times with the engine's AI.
- Each route adds the one intention the AI would not form on its own:
  - a runner goes for the sluice-wheel, crossing only ground no enemy can strike;
  - Tamsin goes to Captain Dunmore and talks;
  - the company waits for the sortie.
- Wren keeps her post until the way in is open, as a player keeps a commander back.
- The company is staged at two strengths:
  - *issue:* the chapter's own levels;
  - *measured:* about the levels the campaigns reach by then (Greywater: Wren 4, Garran 4, Maud 3, Ansel 3).
- 15 seeds each, nothing forced.

### Greywater

| Route (measured company) | The way opens | When it opens | Won | Drawn (30-turn limit) | Lost |
|---|---|---|---|---|---|
| Sortie (wait for Vantry) | 15 of 15 | turn 7 | 7 | 8 | 0 |
| Sluice | 11 of 15 (4 times Tamsin's AI turned Dunmore first) | turn 5.6 | 5 | 10 | 0 |
| Turncoat (Dunmore) | 14 of 15 | turn 5.1 | 5 | 10 | 0 |

That's with patient play after the way opens. If the company charges as soon as it's open, the sluice route wins 1 of 15, the turncoat 4 and the sortie 7: an early opening invites an early charge across mud under the walls. At the chapter's issue levels, the sluice runner never reaches the wheel before the sortie comes out at turn 7.

**Verdict:**

- **All three routes are real.** Each opens the castle when somebody means to use it, and with patient play each wins about equally often.
- None of them is decorative. None of them is dominant either.
- What tells them apart is timing and risk: the sluice and Dunmore open two turns sooner, at the cost of exposing the runner or Tamsin. Each is remembered afterwards (`SIEGE.after`, and the march's key scenes).
- **The real difficulty at Greywater is finishing, not getting in.** About half of all patient battles hit the turn limit, because the AI won't commit Wren to the keep.

### Crownfall

| Route | Issue company | Measured company |
|---|---|---|
| Held (survive 14 turns) | 5 won of 15 | 9 won of 15 |
| Seraphine felled | 11 of 15 (she comes forward and dies by turn 3) | 1 of 15 (Wren dies first, 14 times) |
| **Parley** | **0 of 15** | **0 of 15** |

**The parley was tried three ways, 90 attempts in all, and never happened:**

1. Wren waits until Seraphine is below half, then closes in carefully.
2. Wren goes straight to her once she is below half.
3. Wren advances every turn and acts last, after the others have wounded her.

Two reasons, from traces:

- **Seraphine carries an elixir.** When she drops below half, she drinks it on her own phase, before Wren can reach her. She was below half in 9 of 15 measured battles and never stayed there.
- **Wren dies on the way.** Walking toward Seraphine killed Wren by turn 2–3 in all 30 runs of the third approach.

A diagnostic run in the simulation only, with her elixir removed, gave **1 parley in 15** at measured strength. The elixir is part of the problem, not all of it.

**Verdict:** as things stand, the restraint ending at Crownfall is the director's warning come true, one real solution (two, counting the kill) and one decorative one. A skilled human may manage it, and the playtest should watch for exactly that.

If people can't reach it either, the levers are authored, not stat changes. Not implemented; the director's decision:

- Seraphine doesn't drink her elixir once Wren is within reach.
- She listens below two-thirds instead of below half.
- Wren can call to her from two tiles away.

## 5. The fun audit, against the eight principles

This comes from reading what the game shows and does, not from watching anyone play.

| Principle | Where Act I stands | Evidence |
|---|---|---|
| **Anticipation** (what does the player want next?) | Better than at the third pass | Promotion is now in reach in stage 1. The company screen shows "(level 5, and an Old Guard insignia)", with a mark beside anyone who is ready. **Gap:** nothing tells the player insignia exist before the first one is found. A hint (Tolley or Hessa mentioning the Old Guard's badges) would turn a reward into something to look forward to. |
| **Agency** (what can the player do differently?) | Strong, now verified | Three real ways into Greywater. Bands answered five ways. The cart opened or lost. Who gets the insignia. |
| **Feedback** (does success feel good?) | Partly | In battle, a level-up gets a gold burst, a flash, a fanfare and the stat gains. A critical hit gets hit-stop, screen shake and a ring. Promotion is a menu choice and four lines of dialogue, plus (new) a pin on the sprite. **Gap:** a promoted unit's moves and silhouette don't change, and promotion has no on-field moment. |
| **Growth** (can the player feel stronger?) | Fixed on paper | The core four end at about level 5–6 instead of 3, and 2–3 people are promoted. |
| **Ownership** (what makes this run theirs?) | New | More candidates than insignia in most runs. Different third promotions (Maud, Tamsin, Corlis). Different endings at the cart, Greywater and Crownfall. |
| **Surprise** | Unmeasured | — |
| **Variety** | Unmeasured | The four battles differ in shape: escape, river crossing, siege, and holding a castle. Whether the rhythm feels varied is a playtest question. |
| **Discovery** (rewarded mechanically too?) | Yes | About ten named items reach the company: Gilded Lance, Lamplight, Killing Edge, the Mercy, Armorslayer and others. Secrets give elixirs and an insignia. |

**The five-second and five-minute scales are the least proven,** as you suspected. The code has the feedback a Fire Emblem player expects. Whether it lands is exactly what the playtest is for, so the guide now has a section on small moments.

## 6. The proposed scenes

The new and changed lines from this pass are added to `docs/PROPOSED_SCENES.md`: the escaped cart, the reed bank, Garran's and Ansel's lines at camp, the empty places in the court, and the Mercy continuity note. The director's full read of that document is still outstanding.

## 7. The playtest build

- **`games/builds/playtest-1/`** is a frozen copy of exactly what the game loads.
- `BUILD.txt` lists a hash for every file, and the build's name shows in the browser tab and is written into every save.
- `tools/build_playtest.py` refuses to overwrite an existing build: to change anything, name a new one.
- The guide (`docs/PLAYTEST_GUIDE.md`, also copied into the build) now covers:
  - the director's recruitment mix (2–3 tactical, 2–3 narrative, 1–2 new to the genre);
  - the four kinds of problem to tell apart (mechanical, communication, narrative, engagement);
  - the seven closing questions;
  - small moments to watch for;
  - keeping each player's save.

## 8. Recommendation

**Act I is ready for external playtesting. It isn't ready to close.**

- **Done:**
  - The progression problem is solved in simulation.
  - Greywater's three routes are proven real.
  - The cart's failure now has a consequence that lasts.
- **Open:**
  - the parley at Crownfall (section 4), the one route that has never worked;
  - promotion feedback;
  - the director's read of the proposed scenes;
  - everything a person has to tell us.

## How to reproduce

```
python -m http.server 8091                              (from games/)
python -I tools/campaign.py <out> <doctrine> 1 2 3 4 5 6  (aggressive / restrained / mixed)
python -I tools/routes.py 15                            (each route, charging as soon as the way opens)
python -I tools/routes.py 15 --patient                  (Greywater, patient after it opens)
python -I tools/build_playtest.py <name>                (a new frozen build)
```

`tools/routes.py` runs the first parley approach. The other two approaches and the elixir diagnostic were one-off variants of it.

## Addendum: Seraphine's elixir (same day)

**The change.**

- Seraphine no longer drinks her elixir while Wren could reach her next phase (`engine.js` `waitingToTalk`).
- The rule applies to any foe who listens only once wounded, but Seraphine is the only one in Act I.
- An engine test was added. 46 of 46 tests pass.

**The re-measure.** The three parley approaches, 15 seeds each, gave **exactly the same results as before: 0 parleys**.

**Why the rule changed nothing:**

- When Seraphine is wounded, Wren is never close enough for the rule to fire.
- When Wren walks toward her, she dies by turn 2–3.

**Verdict:** the rule is correct and does what was asked, but the parley's real blocker is getting Wren there alive.

**Build:** the frozen `playtest-1` build does not include this change.
