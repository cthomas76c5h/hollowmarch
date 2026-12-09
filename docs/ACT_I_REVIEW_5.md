# Act I review, fifth pass: the sign-off review

Date: 2026-12-09. Asked for by the director before any Act II work. **This review does not sign Act I off.** It sets out the evidence and an assessment, and the decision is the director's.

## How to read this

There are three kinds of evidence here, and they are not equal:

| Kind | What it can show | What it can't |
|---|---|---|
| **Simulation** (the engine's AI playing the whole act) | Structure: length, where losses happen, which options are ever reached, how runs differ | Whether any of it is fun. The AI doesn't get bored, curious, attached or surprised |
| **Route tests** (the AI given one intention) | Whether an intended way through a battle works for someone who means to take it | Whether a person would see that way |
| **Judgment** (reading the game as a player would meet it) | Where attachment, curiosity and meaning are likely to come from or fail to | Anything certain. There are no playtesters (DIRECTION.md) |

Passing tests, good writing, the amount of content and successful simulations are **not** treated as evidence of fun below.

## 1. What was run

- **Campaigns:**
  - 30 casual: 10 seeds each of aggressive, restrained and mixed;
  - 18 classic (permadeath): 6 each.
  - Zero forced victories and zero page errors in all 48. The game was served from disk through Playwright (no dev server) with today's code.
- **Route tests:** `tools/routes.py 12 --patient`. Greywater and Crownfall, each route, at the chapter's own levels ("issue") and at the levels campaigns actually reach ("measured").
- **Engine tests:** 91 pass. That proves correctness, not fun.

## 2. The measurements

### Completion (casual, nothing forced)

| Style | Finished | Where the rest stopped |
|---|---|---|
| Aggressive | 6 of 10 | the fords ×2, Greywater ×2 |
| Restrained | 8 of 10 | the fords, Greywater |
| Mixed | 9 of 10 | Crownfall |

That's about the same as the last measured pass (judgment pass 1: 3, 5 and 6 of 6). **Classic mode:** aggressive 1 of 6, mixed 4 of 6, restrained 6 of 6. Tobin, Nan, Ansel and Kit die in most runs.

**The fords are where extremes fail.** The aggressive AI won 8 of 29 attempts there: 14 routs, 7 Wren deaths, mostly by turn 5–9, crossing the river into the fort's teeth. The restrained AI won 9 of 27: all 18 failures were turn-limit draws at turn 21, because it never crossed. Mixed won 10 of 10. This is the act's first real battle.

### Length

The harness has no clock, so this is an estimate with stated assumptions:
- 9 seconds per player action;
- 8 per enemy phase;
- 3.5 per page of text;
- 0.3 per step walked;
- 20 per menu choice.

| Style (finished runs) | Battles | Player actions | Pages read | **Estimated total** | Reading | Battle |
|---|---|---|---|---|---|---|
| Aggressive | 11.5 | 493 | 971 | **~2 h 30** | 57 min | 87 min |
| Restrained | 8 | 786 | 972 | **~3 h 15** | 57 min | 132 min |
| Mixed | 9 | 536 | 937 | **~2 h 30** | 55 min | 91 min |

Halve the seconds per action for a fast Fire Emblem player and the totals are still **about 1 h 45 to 2 h**, against the director's target of 60 to 90 minutes. **Pages read have grown from ~620 (judgment pass 1, 4 December) to ~950.** Reading alone is close to an hour. The harness reads everything it meets, as a completionist would. A player who skips optional things reads less, but the act is built around wanting them to find those things.

### Pacing

- **Choices outside battle:** 15–18 per run.
- **Pages between choices:** median 15–35; the longest stretch is 106–113 pages.
- **The longest stretch is always the city with no name,** walked and read end to end. Each thing there is the player's choice to look at, so this is the least worrying stretch. It does mean the Zelda slice is mostly reading.

### Progression

- **Average level at the end:** about 6. Wren ends at 4–11, depending on how much she fights.
- **Who gets promoted:**

| Promoted (casual, 30 runs) | Garran 27 | Wren 18 | Maud 12 | Ansel 1 | Tamsin 0 | Corlis 0 |
|---|---|---|---|---|---|---|

- **The first person ready for promotion is almost always a militia member:** Old Nan or Tobin, in 22 of 30 runs.
- **Who fights:** the starting six fight every battle (Wren, Garran, Maud, Ansel and the two militia, Tobin and Nan). In the mixed style:
  - **Tamsin and Corlis:** about half the battles each;
  - **Kit:** 22 of 81 battles;
  - **Tolley:** 16;
  - **Odile:** 13;
  - **Dunmore:** 10.
  
  The muster's default team is what the AI fields. A player who accepts the default does the same.

### Choices, and how runs differ

| | Aggressive | Restrained | Mixed |
|---|---|---|---|
| Bands | all fought; Carrow driven off | fed, spared, joined, sent | fought; Carrow spared, Tolley joined |
| Greywater | sluice | sluice or sortie | sortie |
| Crownfall | fell | held | fell (one held, one parley in classic) |
| Mill (miller / ferry / ledgers) | miller saved, ferry burned | all burned | all burned, ledgers sometimes |
| Key scenes heard | carts, sluice, ferrier | jory, wheel, tolley, sluice | tolley, waited, saved |

Different styles lead to genuinely different scenes, fates and endings. Within one style the AI is nearly deterministic, so these runs can't show how varied two playthroughs *by people* would be.

### Options that the simulations never or almost never reach

| Option | Reached |
|---|---|
| **Agna Reed's ferry saved** (the fords' second problem) | **0 of 48 campaigns** |
| The miller saved | only by the aggressive style (8 of 10); never by restrained or mixed |
| **The Well-Lamp** (the descent's last chamber) | **0 of 48 campaigns** |
| Greywater by the turncoat (Dunmore) | 0 campaigns. Route test, measured: 0 of 12 won; Tamsin died in 10 |
| Crownfall parley | 1 of 48 campaigns. Route test, measured: **8 of 12** when the company means it |

### Greywater, by route (route tests, patient play)

| Route | Issue: won / draw | Measured: won / draw | Runner lost |
|---|---|---|---|
| Sortie | 6 / 6 | 2 / 10 | — |
| Sluice | 4 / 8 | 4 / 8 | Corlis, 10 of 12 |
| Turncoat | 1 / 11 | 0 / 12 | Tamsin, 9–10 of 12 |

**Correction (see the addendum):** in whole campaigns Greywater drew in only 8 of 51 attempts (aggressive 2, restrained 6, mixed 0). The route tests force patient play at fixed levels and overstate the problem.

**Draws** are the 30-turn limit running out. The fourth review found the same: "The real difficulty at Greywater is finishing, not getting in". It's worse now than then (sortie 7 of 15 then, 2 of 12 measured now). The rain from the fourteenth pass (mud and wet bowstrings) is the change between the two.

## 3. The game as a player meets it (judgment)

### Fire Emblem: do I care about my roster, promotions, equipment, recruitment and tactics?

- **Roster: yes, more than most games of this size.** After-battle scenes come from what actually happened: who saved whom, who fell, who was pulled back from the edge. Camp scenes give every one of the core six a voice. That's the part of Fire Emblem players remember, and it's here.
- **Promotions: on paper, not in practice.** Six promotion fantasies are designed and drawn. A typical run sees two or three, and they're the same two or three every time: Garran, Wren, sometimes Maud. Tamsin and Corlis, the most distinctive classes, were promoted in 0 of 30 runs. Militia reach the threshold first. So the first time the player gets to spend an insignia, the obvious candidate is Old Nan.
- **Equipment: good.** The items have verbs: the pavise, the boathook, the horn, the Mercy, the lantern. Each arrives with a reason to use it.
- **Recruitment: thin where it counts.** Four recruits join, then mostly sit out. Each has a voice at home and at camp. None has a battle where they're the obvious answer, the way the Armorslayer is the answer at Greywater.
- **Tactics: mixed.**
  - Crownfall's three endings are each a real plan.
  - Greywater's three ways in are real, but the battle mostly ends in a slow grind against the turn limit.
  - The fords punish both charging and waiting. That's fair for a river crossing. It's harsh for the first real battle a newcomer plays.

### Zelda: am I compelled to explore beyond the objective?

- **Probably yes, early.** Several things pull a player off the road:
  - a parchment map that fills in as you walk;
  - a goat that walks up a mountain;
  - a post that says PLEASE;
  - a city lamplighter that gives you a job.

  Those are good hooks, and each opens a new path.
- **The pull fades in the second half.** The hidden places are found by stage 2. After that, exploring mostly means revisiting.
- **The descent is the one new depth, and nobody reaches its bottom** in 48 simulated campaigns. That's only partly evidence: the AI's appetite for risk isn't a person's.
- **The simulations walk a fixed route,** so they can't measure voluntary exploration at all. Every run "finds" 33 things.

### Dark Souls: does a discovery change how I understand the world?

- **Yes. This is Act I's strongest pillar.**
  - The sluice under Greywater.
  - The mile-stone under the lion and the star.
  - The word on Crownfall's crown.
  - The blue ring in the player's own village, seen differently after the city.
  - The weir that changes the Crownfall flood.

  Several of these change play as well as understanding.
- **The risk is explanation.** Tamsin still says what most finds mean. The best moments are the ones nobody explains: the benches facing inward, the well that answers in a hundred voices, the bell in the shallows.

### Final Fantasy: does returning mean something?

- **Yes, and this is where today's version is strongest.** Hollowmarch changes after every chapter:
  - people the company saved turn up on the green;
  - promotions are honoured without speeches;
  - the tally post gains lines;
  - the last night gathers whoever the company was kind to;
  - the gate scene closes the act.
- **The caveat is the same as for exploration:** the best rewards depend on things the simulations rarely achieve. Agna Reed, and the miller, are on the green only if they were saved.

## 4. The three biggest weaknesses in the complete experience

### 1. It's too long, and the length is reading. **Blocking against the director's own criterion.**

About 2 to 2½ hours against a 60–90 minute target, with roughly 950 pages, up 50% in five days. Every recent pass, this one included, added text: the Return, the last night, the descent, and today's story review. None removed any. The danger isn't any one scene. It's that the act's rhythm tilts from *play, then a scene* to *a scene, then some play*.

**Smallest change with the most effect:**
- **Set a page budget for the main path**, measured by the harness (for example, at most 600 pages on a run that skips optional looks).
- **Cut to fit it.** In order:
  1. place scenes that replay in full when revisited at a later stage (the Sunken Hand, Wennick and Hollowmarch replay their opening lines before adding the new ones);
  2. narration that restates what the picture shows;
  3. camp scenes beyond the *major* dozen. Leave them available, but don't let them interrupt.
- **Nothing written today needs to go first.** The weight is spread thin across everything.
- **Then re-estimate the time.** If the battles alone still pass 90 minutes, Greywater's length is the next lever (weakness 3).

### 2. The roster narrows to the same five or six people. **Not blocking, but it's the Fire Emblem pillar's main gap.**

Recruits join and sit down. Two militia take a quarter of every battle. Promotion always goes to the same people, so the promoted sprites, arts and home honours for Tamsin, Corlis and Ansel go mostly unseen.

**Smallest change with the most effect:**
- **The muster's default team prefers the named cast and the newest recruit over militia.** Militia fill empty slots only.
- **Give each recruit one fight where they're plainly the answer.** For example, Kit and a locked postern or cart, Odile against a poisoned or worn-down company, Dunmore holding a bridge. These can be in battles that already exist, as the Armorslayer is.
- **Militia promote** only if the director wants that. Otherwise they cap at level 5 without the insignia prompt.

### 3. Options that look real but almost never happen. **Greywater's grind is blocking; the rest is polish.**

- **Greywater:** patient play ends in a turn-limit draw about two times in three, since the rain arrived. This is the act's centrepiece siege, so a draw at turn 30 is the experience a careful player is most likely to have.
- **The turncoat route** gets Tamsin killed.
- **The ferry** has never been saved, in any run.
- **The descent's bottom** has never been reached in a campaign.
- **The parley** works when intended (8 of 12) but is almost never chosen. That one is fine: it's meant to be hard to see.

**Smallest change with the most effect:**
- **Greywater:**
  - once the way in is open, the garrison breaks after the gate falls, or Vantry comes down to the yard;
  - or give back the turns the mud costs (30 → 34).
  - Re-measure patient play after the change. The aim is draws as the exception.
- **The turncoat:** Dunmore comes down from the bridge foot to meet Tamsin once Tamsin is in sight, so the talker doesn't have to cross the killing ground.
- **The ferry:** delay the ferry-house raiders by two turns, or put Agna's house on the company's side of the river. Check that a mixed-style run can save it in some seeds.
- **The descent:** leave it. A gamble is meant to be risky. Only look again if people say so.

## 5. Blocking versus polish

| Blocking (before sign-off) | Polish (fine to carry into Act II) |
|---|---|
| Length: the act is about twice the director's target, mostly from reading | The fords' harshness for a newcomer's first battle (consider a clearer warning, not easier stats) |
| Greywater's draw rate since the rain | The ferry and the miller hardly ever saved |
| | The roster narrowing: muster default, a fight per recruit, militia promotion |
| | The turncoat route killing Tamsin |
| | Old Nan's death says "two nights ago, in her chair", but she usually fights at Crownfall days before. Reword to "walked home from the vale, and…" |
| | Tamsin explaining what discoveries mean |

The roster could reasonably be called blocking too. It decides whether the Fire Emblem question has a yes. That's a judgment for the director.

## 6. What this review can't tell you

- Whether the fords and Greywater feel hard but fair, or just slow.
- Whether anyone is curious enough to go back down the stair.
- Whether the home scenes move people, or whether they skim past them.
- Whether 2 hours feels like too much, or like a full evening.

The simulations found structure. Fun is still the director's call, from playing it.

## Reproduce

```
python tools/disk_run.py <game> tools/campaign.py <out>/casual  <style> 1 2 3 4 5 6 7 8 9 10
python tools/disk_run.py <game> tools/campaign.py <out>/classic <style> 1 2 3 4 5 6 --classic
python tools/disk_run.py <game> tools/routes.py 12 --patient
```

`tools/disk_run.py` runs any tool with the game folder served from disk, so no dev server is needed. `<game>` and the tool path must be absolute.

## Addendum: after the blocking fixes (2026-12-09)

Requested: "fix the blocking issues". Same method: all three styles, 10 casual seeds each, no forced wins. Before = this morning's runs, after = the runs with every fix below.

### Two corrections to this review

- **Greywater's draws were overstated.** The route tests (forced patient play at fixed levels) drew about two times in three. Whole campaigns drew 8 times in 51 attempts: aggressive 2, restrained 6, mixed 0.
- **"The length is reading" was half right.** With the review's own assumptions, reading is about 55 of 150 minutes. Battles are about 90 minutes in mixed play and 133 in restrained play. No text cut can bring the act to 60–90 minutes.

### Greywater: the purse

- On turn 20, Vantry's money runs out (siege.js, shift `purse`). Nobody near him is paid any more, and he comes down from the keep himself. His garrison stays at its posts.
- Engine support:
  - turn shifts can carry `unpay` (a side's paymasters stop paying) and `rouse` (a side, or named units, leave their posts);
  - a roused commander drops the commander's caution and the garrison's home field;
  - two new tests; `npm test` 93/93.

| Greywater, campaigns | Before | After |
|---|---|---|
| Aggressive: won / lost / drawn | 6 / 14 / 2 | 7 / 15 / 0 |
| Restrained | 8 / 2 / 6 | 9 / 2 / 2 |
| Mixed | 10 / 3 / 0 | 10 / 0 / 0 |

- Draws went from 8 to 2. Both remaining draws come from restrained play.
- Aggressive losses are unchanged. They come from the commander falling around turn 11, long before the purse.
- Route tests, measured, patient: sortie draws 10 → 6 of 12, sluice 8 → 7, turncoat 12 → 9. The turncoat route still gets Tamsin killed (polish, below).

### Length

**Budget.** The main path (story pages plus reward notices, first attempts, no optional looks inside Hollowmarch, the city or the court) should be **at most 600 pages**, measured by the harness:
- `metrics.fun.pagesByWhere` and `pagesByScene`;
- `<run>.talk.json`, which holds every page read.

**Changes.** No beat was removed, and no new scenes were added.
1. **Revisits don't replay** (interior.js `news`). A person or thing in Hollowmarch, the city or the court shows only what has changed since it was last read, under "<name>, again.". With nothing new, it shows its first line as a reminder. The map already worked this way (overworld.js), so the review's "the Sunken Hand, Wennick and Hollowmarch replay in full" was true only of the village's interiors.
2. **A battle begun again opens on its first line** (game.js `retold`). The goal panel carries the rest. Before, every retry replayed the whole opening (one run read the Crownfall parley twice and the prologue three times).
3. **Reward notices share pages** (dialogue.js `packNotices`). Consecutive bracketed notices share pages, and "Received:" items become one list.
4. **Text trims** in 28 places: narration that restated the picture, or said what the goal panel or an item card already says.
   - Greywater's two openings both introduced the castle. Garran's bridge line repeated the narration.
   - The mill's race was described twice.
   - Also trimmed: the cliff shrine's floor, the oak's nails, the hill of hats, the bell-post, the checkpoint chain, the survey, the horn, the Mercy, Ashby's hearth and coat, the recruits' long lines, and Garran's Crownfall tactics.
5. **Camp scenes already don't interrupt.** The road menu offers "make camp". Only the one talk after a battle is forced. No change.

| Style (finished runs) | Pages read | Main path (story + notices) | Optional interiors | Reading | Battle | **Estimated total** |
|---|---|---|---|---|---|---|
| Aggressive | 974 → **852** | ~630 → **584** | 266 | 57 → 50 min | 89 min | 2 h 36 → **2 h 28** |
| Restrained | 973 → **887** | → **618** | 265 | 57 → 52 min | 133 min | 3 h 17 → **3 h 12** |
| Mixed | 937 → **859** | ~630 → **595** | 263 | 55 → 50 min | 91 min | 2 h 33 → **2 h 29** |

Completion: aggressive 7/10, restrained 9/10, mixed 9/10, with no errors. This morning it was 6, 8 and 9.

The budget is met for aggressive and mixed play and narrowly missed for restrained (618). **The time is not met, and can't be met by text.** In the faster styles, battles alone take about 90 minutes.

### What's left for the director

The 60–90 minute target is a decision about battles, not words. Options, smallest first:
1. **Accept about 2 to 2½ hours** for a first-time player. A fast Fire Emblem player's estimate is about 1 h 30 to 1 h 45 at half the seconds per action.
2. **Make the band fights optional.** They already are on the map, but the harness and most players take three or four. They're about a third of the battles.
3. **Shorten the chapter battles.** Crownfall 14 turns → 12, Greywater's purse on turn 15 instead of 20. Measurable, but it changes the difficulty the review just checked.
4. **Cut one more battle from the main path.** This is a structural change to the act.

Polish is unchanged from section 5. Still open: the turncoat route killing Tamsin, the ferry, the roster narrowing, and Old Nan's line ("two nights ago, in her chair", though she usually fights at Crownfall).

### Reproduce the length table

```
python tools/disk_run.py <game> tools/campaign.py <out> <style> 1 2 3 4 5 6 7 8 9 10
```
Each run writes `<style>-<seed>.json` (metrics, with `fun.pagesByWhere` and `fun.pagesByScene`) and `<style>-<seed>.talk.json` (every page read). Times use this review's assumptions: 9 s per action, 8 s per enemy phase, 3.5 s per page, 0.3 s per step, 20 s per choice.

## Addendum 2: band fights made optional (2026-12-09, the director: "make the band fights optional")

**What changed:**
- **Slipping away lasts.** A band the company has slipped away from stops hunting it, and keeps to its camp (overworld.js `b.wary`). Before, it was back on the company's heels six steps later. The fight is still there for whoever walks up to the camp.
- **Jory's ambush is a choice** (game.js `joryAmbush`). After the encounter, the company can "give them food, send them home" or "fight". Feeding settles the band (fed), with the usual reward for settling without a blow. Fighting is the old battle, which can still end by talking him down.
- Unchanged:
  - Ide Carrow, Bram Tolley, Marta Quell and Petra Voss already had peaceful answers.
  - The Ferrier still has none. Declining him means the cart reaches the coast, and the court under the oak stays shut. That's the price of the choice.
- **Harness:**
  - it now plays choice screens by the doctrine's preferences;
  - new doctrine **peaceful**: it answers every band with food or words, slips away from the rest, and fights like mixed.

**Measured** (10 casual seeds per style, no forced wins):

| Style | Finished | Band battles per run | Battle time (won / lost or drawn attempts) | Greywater attempts per finished run | Estimated total |
|---|---|---|---|---|---|
| Aggressive | 7 | 4–5 | 60 / 28 min | 1–5 | ~2 h 29 |
| Mixed | 9 | 4 | 86 / 5 min | 1 | ~2 h 30 |
| Restrained | 9 | 1 (the Ferrier) | 96 / 40 min | 1–2 | ~3 h 06 |
| **Peaceful** | **10** | **0** | **60 / 44 min** | **1–3** | **~2 h 36** |

**Findings:**
- **Optional in fact, not only on paper:** peaceful finished all 10 runs without a band battle. Its levels end near mixed's (average 4.8–6.3, against 4–6.5).
- **But skipping the bands doesn't shorten the act.** It saves about 26 minutes of battles and gives them back at Greywater. Without the bands' experience and kit, Greywater was lost 7 times and drawn 3 times in 20 attempts. Mixed play lost none.
- **The time target is still open.** The next lever is Greywater itself, for a company that comes to it lighter. One option is to let a peaceful settlement count for more: settling without a blow currently gives +30 experience to those present, against about +50 to +100 for a won fight. That's a balance decision, so I've left it.

## Addendum 3: peaceful settlements give more experience (2026-12-09, the director: "make peaceful settlements give more experience")

**Change.** A band settled without a blow now gives the whole company **50** experience, up from 30. That's the same as a chapter's share (progress.js `SHARE.band`).

**Why 50.** At the first Greywater attempt, the peaceful company's core six averaged level 4.08, against mixed play's 4.42. A peaceful company settles four bands before Greywater and mixed play settles two. So +20 a settlement closes about that gap without making peace the stronger road.

**Measured** (10 casual seeds per style, no forced wins; before → after):

| Style | Finished | Level at first Greywater | Greywater won / lost / drawn | Crownfall lost | Estimated total |
|---|---|---|---|---|---|
| Aggressive | 7 → 7 | 4.00 → 4.08 | 7/15/0 → 7/9/0 | 2 → 1 | 2 h 29 → 2 h 24 |
| Restrained | 9 → 9 | 4.17 → 5.17 | 9/0/1 → 9/1/0 | 0 → 0 | 3 h 06 → 3 h 15 |
| Mixed | 9 → 10 | 4.42 → 4.83 | 10/0/0 → 10/2/1 | 10 → 4 | 2 h 30 → 2 h 35 |
| **Peaceful** | 10 → 10 | 4.08 → **4.92** | 10/7/3 → **10/1/0** | 2 → 4 | 2 h 36 → **1 h 53** |

**Findings:**
- **Skipping the bands now shortens the act.** A peaceful run fights only the four chapter battles (the prologue, the fords, Greywater and Crownfall). Battles take about 58 minutes, and the whole act about 1 h 53, the first style under two hours.
- **The fights are a real choice now.** Fighting the bands buys equipment, the court under the oak and its people. Settling them buys time and about the same levels.
- **No style became easy.**
  - The fords are unchanged: they come before any settlement.
  - Every style still loses some chapter attempts.
  - Mixed play lost Greywater 3 times where it lost none before. That's within seed noise at 10 runs, but worth watching.
- Promotions follow levels: Maud was promoted in 9 of 10 restrained runs (5 before). The same few people are still promoted (weakness 2, unchanged).
- **Against the 60–90 minute target:** the fastest route is now about 1 h 53 at the review's seconds per action, and about 1 h 20 to 1 h 30 for a fast player at half those seconds. Whether that meets the target is the director's call.
