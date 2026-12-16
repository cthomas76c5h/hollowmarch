# Hollowmarch: direction

*The director's decisions of 4 December 2026, recorded as settled: the ten decisions, then the second pass, which settles what the first left open. They replace the re-evaluation proposal that stood here before. Where STORY.md or CAMPAIGN_OVERVIEW.md disagree with this file, this file wins.*

> The deeper the player descends, the more they discover that previous civilizations were not simply more powerful. They knew things about living together that the present world has forgotten. Not everything they knew deserves recovering. Discovering which parts do is the adventure.

> Grow deeper rather than wider. We are making a world worth inheriting, not merely a kingdom worth saving.

## The game

**An exploration tactics RPG of 10–20 hours.** You walk an unknown world that opens as you explore it. You find hidden places and the history under the kingdom, and you meet people with reasons of their own. At the story's turning points you fight tactical battles, and talking can count as much as winning.

- **Tone:** melancholy and whimsical.
  - The melancholy belongs to the war and the politics.
  - The whimsy belongs to the Hollow Folk, the Well-City relics and ordinary life.
  - Whimsy never undercuts a battle or a death.
- **The test of the slice:** if the main quest disappeared for an hour, would the player still want to explore Hollowmarch?

**The three pillars:**

| Pillar | What it is |
|---|---|
| Exploration | curiosity and discovery |
| Tactics | conflict and consequence |
| Narrative | people and inheritance |

## What each act asks

| | Name | The question |
|---|---|---|
| Act I | *Belonging* | What is worth protecting? |
| Act II | *Inheritance* | What have we inherited? |
| Act III | *Responsibility* | What will we leave behind? |
| Epilogue | *Home* | Wren calls Garran father. |

## The ten decisions

### 1. One game

`hollowmarch/` is the game. (Until 4 December 2026 it was `hollowmarch-world/`; older notes use that name.)
- **The game is self-contained** (settled 2026-12-04, at the user's direction): the rules engine and chapter data are in `rules/`, the art scripts in `art/`, and the engine tests in `test/`. They were copied in from `hollowmarch-archive/`, which the game no longer reads.
- `hollowmarch-archive/` is kept outside this folder as a reference: the Lab and simulators, the art build tools, and the original front end. Anything needed from it is copied in, not linked.
- Acts II and III will be rebuilt in the open-world style, not ported from the old maps.

**Done.**

### 2. No food clock

- The company no longer eats as it walks, and nobody fights hungry.
- Provisions stay as something to **give**:
  - to Jory's farmers;
  - to Marta's carts;
  - to whoever asks.
- Villages and the court under the leaves refill them.

**Done** (`game.js`, `overworld.js`).

### 3. Bands

- **The four principal encounters:**
  - Jory Pask (feed them and send them home);
  - Bram Tolley (Garran brings him over);
  - the Ferrier (there is nothing to talk about);
  - Marta Quell (the cost of mercy).
- **Ide Carrow stays, as an optional encounter you can't fight.**
  - She keeps the Point's road because nobody else would, and nobody appointed her.
  - Garran asks by whose leave she keeps it. She asks him the same.
  - The company can leave her to her road, or order her off it, and then the Point is raided.
- **Cut:** the crown-tax men, Stane's company and the Magpie. The mill's three tallies still carry the toll-men.

**Done** (`bands.js`, `world.js`, `march.js`, `company.js`).

### 4. Camp conversations

- **About a dozen major conversations a playthrough in Act I.** They are the ones that move a person's story:
  - Garran's unsaid sentence;
  - Corlis finding a place;
  - Wren on leading;
  - Ysolde holding the street;
  - the battle aftermaths;
  - what each band cost;
  - how Greywater fell;
  - Mirren Fane (was Odile Fane).
- They are marked `major: true` in `company.js`. There are 18 written, because a band spared and a band driven off each get their own, and one playthrough hears about 13.
- **Ordinary life is not budgeted.** Keep all of it:
  - weather, stew, cards and buckles;
  - Maud distrusting Corlis;
  - Garran liking Tamsin;
  - Ansel challenging Garran.

  Do not cut ordinary life to hit a number.

**Done.** Cut with their systems: the toll, Stane and Magpie talks, and the two hunger talks. Wren's line "If I'm hungry I'll know what I'm asking of them" moved into the talk after Marta's carts are fed.

### 5. Cast

**Reduce the active political cast, not the implied size of the world.**
- **Crake merges into Inquisitor Calder.** The Ashen Hand both burns villages and hunts the Hollow Folk.
- **Steyne, Crewe and Corve remain**, met through historical evidence rather than as boss fights. Crewe's scraped genealogy is a stronger find than his face.
- **Kestrel Maun is removed.** Corlis already carries the Pennant-turncoat story.
- **Oswin Thale is alive**, an old man in exile. His loyalty (break the oath, save the realm) stands against Garran's (keep the oath).
- **Morna remains a nation**, even if Cassiel is the only place in it the player visits.
- **Rook joins from the court under the leaves.** Ysolde is talked over by Garran, and Tolley joins from his band.

### 6. Structure

- **Act II is nonlinear.** Its regions can be visited in any order; see the table below.
- **Act III is a four-battle descent.** All six ages are physically present on the way down, through architecture, interiors and exploration, not only the four that hold a battle.
- **The architecture grows more sophisticated the deeper you go.** People on the surface can't operate the mechanisms they live among.

### 7. Whimsy, with restraint

**Now canon:**
- **The NOT YET door**, in the court under the leaves.
- **The lamplighters**, the Well-Cities' servants. One is in the nameless city; others are elsewhere.
- **The court under the leaves.**
- **The counting knots.** Garran was tied into the march the night he brought Wren.
- **"The one who is answered"**, the Well-City word for king.

Preserve unrelated mysteries and playful discoveries; not everything serves the main plot. Keep the Hill of Lost Hats and the bell. **Never explain the bell.** Let people be petty, fall in love and hold absurd festivals.

### 8. Storybeat budget

*Revised in the second pass (below): beats are now counted per playthrough, by act.*

**About 100 substantial authored storybeats for the whole game.** Incidental dialogue, environmental observations and ambient interactions are separate and not counted.

| Kind | Budget |
|---|---|
| Major narrative scenes | 30 |
| Character and relationship scenes | 30 |
| Optional discoveries and encounters | 30 |
| Endings and epilogue | 10 |
| Ambient interactions | not counted |

**Cut obligations, not discoveries.**

### 9. Political scope

- No second great house.
- The Arthurian influences stay light and are never named.

### 10. Priority

1. Archive the parallel front end. **Done.**
2. Reconcile the narrative documents. **Done** (this file, STORY.md and CAMPAIGN_OVERVIEW.md).
3. Refine Act I into a complete vertical slice before developing any other region.

No new major systems, factions or chapters until Act I's exploration, combat, relationships and atmosphere work together.

## The second pass

### 1. Society: a writing lens, not a caste system

- **The six-tranche framework is an internal reference for writers.** It never appears in the game as terminology, a caste system or historical doctrine. (The lens itself is in STORY.md, "Society: the ability to refuse".)
- **Different civilizations arrange rights differently:** obligations, privileges, economic independence. For every settlement, the writer should implicitly know:
  - Who owns the land?
  - Who administers justice?
  - Who can refuse an order?
  - Who protects ordinary people?
  - What happens when that protection disappears?
- **Removing an illegitimate authority does not necessarily restore freedom.** Sometimes it leaves a vacuum that something worse occupies. Carrow is the model.
- **Institutional memory belongs in the historical strata.** The player discovers rights and institutions that once existed and have been forgotten, appropriated or destroyed. Avarre has lost knowledge of how to organize a civilization, not only knowledge of how to build.
- **Express it with what exists:** characters, architecture, documents and encounters. No factions, no economic simulation.

### 2. Narrative budget: counted per playthrough

- **Count substantial narrative beats per playthrough.** A branching encounter with three outcomes is one encounter from the player's side, even if it needs three authored scenes.
- **Track total authored scenes separately**, for production.
- **Track separately, outside the budget:** ambient observations, short conversations, alternate outcomes and minor environmental discoveries.
- These are pacing targets, not implementation limits. **Do not impoverish Acts II and III** to compensate for Act I. Exploration is a principal pillar.

| Content | Act I | Act II | Act III | Total |
|---|---|---|---|---|
| Main narrative | 10 | 11 | 9 | 30 |
| Character development | 13 | 11 | 6 | 30 |
| Substantial discoveries | 12 | 13 | 5 | 30 |
| Endings | — | — | — | 10 |
| **Total** | **35** | **35** | **20** | **100** |

### 3. Act III: six strata, four battles (settled)

- **Each battle has a different purpose.** This is not a dungeon of progressively stronger guardians. The battles are listed in the Act III table below.
- **The imperial guardians are not evil.** The player is intruding where people made an extraordinary sacrifice. It must be possible to cross the processional way without destroying a single statue, and the game should acknowledge the choice.
- **The quiet strata have no battle and no boss.** They need atmosphere, environmental storytelling and physical space:
  - *The Night of the Answer* should be one of the most memorable places in the game: abandoned houses, unfinished meals, children's rooms, stone figures in the streets, and evidence that some agreed to become guardians while others left.
  - *The Age of Banners* holds the earliest versions of institutions the player knows from the surface: the first military oaths, the first crowns, the first hereditary claims.

### 4. Morvane

- **Preserve his sincere desire to end the cycle of conflict.** The more of the Interregnum the player sees (fragmentation, dispossession, mercenary violence, institutional collapse), the more understandable his one peace should become.
- **His mistake is not wanting peace.** It is confusing collective assent, given under desperate circumstances, with enduring, freely given legitimacy: believing that an answer obtained from a desperate civilization justifies permanently determining its future.

### 5. Priority

- **Do not add another major gameplay system.**
- **Play Act I through and review the experience:** exploration, combat, characterization, pacing, atmosphere, social worldbuilding, and the mysteries that carry the player into Act II. Find the weaknesses and the repetition before proposing features. **Done:** docs/ACT_I_REVIEW.md.
- **Proceed to Act II once Act I is satisfying as an adventure in its own right.**

## The third pass: Act I completion (settled)

The director answered the review's three questions and set a four-pass checklist. Act II stays frozen until Act I is
signed off. Principle: *the past was not a mythology to those who lived it; it was their everyday life.*

### Decisions

- **Opening.** The fords are mandatory before the march opens. The order: Hollowmarch (its people, what they stand to lose), the smoke, the Twin Fords, home to Hollowmarch, then the open map. Keep the urgency.
- **Hollowmarch's government.** The lord (Lord Aubric, proposed name) died with no acknowledged heir, and the households govern out of necessity:
  - customary rights under an unresolved lordship;
  - disputes heard in public by household elders, under the wisteria;
  - outside authorities' competing tax claims, notched on the tally post and mostly not paid;
  - the inhabitants keep their own watch;
  - whoever the households agree to send speaks for Hollowmarch.
  
  Nobody abolished the old order: they mend the sealed hall's roof "in case". The underlying question (does authority come from inheritance, from exercise, or from willing following?) is never said aloud.
- **Seraphine.** Violence should be easier, but not accidental. Striking her down takes a recognizable commitment. Aggression is quick, restraint takes positioning, patience and risk, and indecision lets things get worse.
- **Act I's five movements:** Belonging, Wonder, Division, Reckoning, Judgment. The Crownfall road holds discoveries that change what the player thinks they know.
- **Writers.**
  - One substantial camp conversation a night, unlocked by what has happened, not by chapter.
  - Maud and Corlis reconcile through what Corlis does for someone, not through killing a Pennant.
  - No interchangeable injury scenes.
  - The nameless city's revelation is never permanently missable.
  - Thale, Morna and the Ashen Hand are seeded through objects and contradictory accounts, not exposition.
- **Gameplay loop (the user's own ask).** Leveling, promotions, inventory and collecting, with no farming:
  - every source is finite (chapters, bands, places), so there is nothing to grind;
  - rank is given by the company at camp, from an Old Guard insignia at level 5, never automatically in battle;
  - the packs hold what nobody carries;
  - the record holds what was found.

### Status (2026-12-04)

| Pass | Item | Status |
|---|---|---|
| 1 | Walkable Hollowmarch before the fords | **Done.** `rooms.js` HOLLOW: hearing, tally post, sealed hall, bell, well, elders, villagers. Leaving before the hearing is refused (Maud). |
| 1 | Opening restructured | **Done.** Prologue → Hollowmarch (hearing) → bell → fords → Jory's ambush on the road home → Hollowmarch → map. |
| 1 | Customary government | **Done**, shown through things and people only (see above). |
| 1 | Camp conversations redistributed | **Done.** One per camp, and only after a day's walk (20 steps); 'first' and 'chapel' moved to after the fords; 'gatestone' needs Tamsin to have read the gate-stone. |
| 2 | Maud/Corlis triggers | **Done.** 'guard' (Corlis kills whoever had Maud pinned, then owns leaving his flank) and 'wheel' (Maud binds the blisters from his raising the mill-wheel). 'hew' remains one way in, not the only one. |
| 2 | Interchangeable dialogue removed | **Done for injuries:** each person has their own fall and recovery scene, at most one of each per battle. The horse joke is Tobin's alone and the door joke Nan's. |
| 2 | Restraint taught before Crownfall | **Done:** Jory's ambush is the first fight that can end in talk, and its goal says how. |
| 2 | The Seraphine decision is intentional | **Done:** any attack that could kill a unit who can be talked down asks first ("strike: N% to kill …" / "hold back"). |
| 3 | Discoveries on the Crownfall road | **Done:** the gibbet (Veyr hangs its own looters; the Veyrian Mercy), the boundary stone (an imperial mile-stone under both kingdoms' marks), and the word on Crownfall's head. |
| 3 | City revelation never missable | **Done:** Tamsin reads "the one who is answered" off the head before the battle, whether or not the plate was found, and links the two if it was. |
| 3 | Act II seeds | **Done:** Thale countersigned the false date (Lamp safehouse); the Mornish boat and Uncrowned Sovereign (Greywater Point); the ash-grey handprint tally (the Ferrier); the royal cloak at Ashby; Morvane named in the parley. |
| 4 | Human play of the four chapter battles | **Not done: needs a person.** |
| 4 | The fords forced-win | **Diagnosed, not a stat problem** (docs/ACT_I_REVIEW_3.md §2). The AI charged across into Odo's axe; holding the bank for five turns wins 30/30. Garran's warning now says to let them come across. No stats changed. |
| 4 | Aggressive, restrained and mixed runs | **Done.** `tools/campaign.py`, 18 full campaigns with no forced wins: restrained 5/6 complete, mixed 2/6, aggressive 0/6. Diagnostic runs (`playthrough.py`, forced wins) are kept separate. |
| 4 | Storybeats regenerated | **Done** (`storybeats/`, 118 scenes, no errors). The cage-cart aftermath (opened or not) is not captured as frames: read it in bands.js. |

### Stabilization pass (2026-12-04)

- Revisits now show only what has not been heard there before (overworld.js `news`).
- The Ferrier confronts the company, and the fight is about the cage-cart. Whether the cart was opened in time changes the aftermath.
- The gibbet is rewritten to say something specific about Veyrian authority (provisional).
- The Veyrian Mercy: might 7→4, sworn to one wielder (provisional). It conflicts with Act II's reward to Wren; left for the director, since Act II is frozen.
- Deliverables:
  - docs/ACT_I_REVIEW_3.md, the campaign comparison and the recommendation (not ready to close: playtest first);
  - docs/PLAYTEST_GUIDE.md;
  - docs/PROPOSED_SCENES.md.
- **Awaiting decision:** the experience supply is about half the level targets, and peaceful play reaches its first promotion only after Crownfall. Options are in review 3, section 4: a chapter share, experience for a settled band, then re-measure.

### Fourth pass: the playtest candidate (2026-12-04, settled)

**The director's rulings:**

- Experience for a chapter won and for a band answered without a blow: approved, and implemented at 50 and 30, once each.
- Promotion stays at level 5.
- There is one Veyrian Mercy, Act I's. The Act II reward is removed as a continuity correction.
- The gibbet is provisionally approved, pending a reading.
- Failing to reach the cage-cart must leave a consequence that lasts, without undoing the win. Implemented.
- Enemy stat changes are not authorized.
- Act II stays frozen.
- External playtesting is authorized.

**The principle to protect:** Hollowmarch rewards battlefield judgment, not just battlefield strength. Don't flatten the tactical depth (the fords, Greywater's three ways in) to raise a win rate.

**The eight principles** (anticipation, agency, feedback, growth, ownership, surprise, variety, discovery) are part of every review from now on, beside the technical and narrative audits. So is fun at every scale: five seconds, five minutes, thirty minutes, hours.

**Status:** see docs/ACT_I_REVIEW_4.md.

- **Measured:** the levelling targets are met. Greywater's three ways in are all real.
- **Open:**
  - **The Crownfall parley never happened in 90 scripted attempts.** Seraphine's elixir, and Wren's walk to her, block it. **Resolved in judgment pass 1** (she comes to meet Wren once losing).
  - A promotion has no on-field moment. Promoted units now wear an insignia pin.
  - Nothing tells the player insignia exist before the first one is found.
- **Build:** `../builds/playtest-1/` (outside this folder, in the old two-folder layout), frozen. New builds go to `builds/<name>/` here. Make a new build only for a defect that blocks play. **Superseded for testing by `builds/playtest-2/`** (fifth pass).

### The loop: level-ups and promotions (2026-12-04)

The user's own priority is the gameplay loop that made Final Fantasy I and Fire Emblem fun: growth you can see, promotions to look forward to, play styles and replayability. That comes ahead of moral choices.

**The level-up panel** (`levelpanel.js`, shown as a page of a dialogue):

- Every level-up opens it: in battle, after battle, and from the chapter and band rewards.
- Each stat that rises ticks in on its own beat, with a note that climbs as the gains add up.
- A level that raises four or more stats is called "a great level!" and gets a bigger fanfare.

**Promotions now change what a unit can do** (`engine.js` `CLASSES[...].feat`, `reach`, `healRange`):

| Promoted class | Signature |
|---|---|
| Marksman | Bows reach 3 tiles. |
| Magister | Tomes reach 3 tiles. |
| Hierarch | Heals from 2 tiles away. |
| Blademaster, Ravager | Higher critical rate (the ravager also takes up swords). |
| Bastion | Takes up axes. |
| Paladin | Rides further, and takes up axes. |

Every promotion also gives +1 move and the class's stat gains.

**The promotion ceremony:**

- The unit's own lines are spoken, then a panel shows their sprite in a ring of light wearing the insignia, the class change, each stat and move ticking up, and the new ability.
- The company screen names each person's promotion and what it brings before it happens, so there is something to look forward to.

**Not in `builds/playtest-1`.**

### The loop: the quartermaster and classic mode (2026-12-04)

**Coin and the quartermaster** (`shop.js`; Hob Pellam, in the west cottage of Hollowmarch):

- Coin is earned only by winning: the fords pay 400, Greywater 800 and Crownfall 500. Each band beaten in a fight pays its own purse (200 unless set). A new march starts with 300.
- Nothing repeatable pays coin. There is still no farming.
- Hob sells at fixed prices and buys back at half. He never buys back unique or story items.
- His wall grows with the march: more stock after the fords, and his own Old Guard insignia (2500, one only) after Greywater.
- Purchases go to the packs and are handed out from the company screen.

**Classic and casual** (`classic.js`, chosen once when a new march begins):

- **Casual** keeps things as they were: the fallen are back for the next battle.
- **Classic:** a companion who falls in a battle the company *wins* is lost for good.
  - Their last words are spoken as they fall, and their kit goes to the packs.
  - Their lines are no longer said anywhere: dialogue drops any line by an absent speaker.
  - Camp gives them a burial scene.
- A lost battle is fought again from the start, so it takes no one.
- Every battle's menu has **begin again**, which restarts it the way a lost battle would.
- **Wren, Garran and Tamsin are story-bound.** Wren's fall ends the battle as before. Garran and Tamsin are carried off badly hurt and sit out the company's next battle.
- Only the company can be lost. A city's own defenders (Greywater's Lamp Wardens and the Hollow Shield) are not buried.
- Saves from before this change load as casual.

**Not in `builds/playtest-1`.**

## Fifth pass: the director's review (2026-12-04, settled)

**The verdict.** Keep the narrative direction. Don't make Hollowmarch darker, larger or more philosophically complicated now: make it more delightful to play. *The player must first fall in love with Hollowmarch before you ask them what kind of civilization it deserves to become.* The 10–20 hour target stands.

**The roadmap:**

1. **Validate the core loop** (current milestone): level-up feedback, promotions, equipment, shopping, combat rhythm, exploration rewards.
2. **Complete Act I:** resolve the Crownfall parley, read the provisional scenes, and confirm that players new to the game want to go on.
3. **Build one exemplary Act II region: Avel**, to prove archaeological storytelling, nonlinear exploration and the evolving tactics.
4. Complete Act II.
5. Build the descent (Act III).

**Rulings:**

- **Playtests.** `playtest-1` is the baseline from before the loop work. **`builds/playtest-2/` (made 2026-12-04) holds the loop** (level-up panel, promotion abilities and ceremony, Hob, classic and casual, the elixir rule) and is the one to test. Never treat feedback from one as feedback on the other.
- **Simulation cannot establish enjoyment.** It measures whether things are possible, not whether they are fun.
- **Crownfall's parley stays hard but must be readable.** A skilled player should see an opening and make it on purpose: "I could kill her, but I think I can reach her if Maud covers this flank and Garran holds the bridge." That's better than a peaceful menu option. The levers (review 4, section 4) still await a choice.
- **No dominant style.** The fords teach patience. Later encounters must sometimes reward speed, sacrifice or calculated aggression, so that waiting never becomes the universal answer.
- **No ending is the right answer.** Each of the five has real attractions, real costs and real uncertainty. "The Realm Answers" must not read as the virtuous one.
- **Morvane's case grows stronger** with every ruined village, displaced family and mercenary atrocity the player sees.
- **Companions want things that have nothing to do with the plot:** a book, a bow, a place, a decent meal.
- **The strata recontextualize institutions.** Familiar surface institutions are found deeper down in unfamiliar forms (the review's examples, such as a throne that was an instrument for listening, are proposals, not canon).

**Protect:** in the epilogue, whatever the ending, Wren calls Garran father.

**Act I sign-off questions** (asked of the playtest, alongside the eight principles):

| Question | What it tests |
|---|---|
| Can two players develop substantially different companies? | Ownership |
| Can a weak character become somebody's favourite unit? | Attachment |
| Can a player discover something purely by accident? | Wonder |
| Is spending money exciting? | Economy |
| Does a new weapon make someone reconsider their tactics? | Experimentation |
| Can an aggressive player make intelligent tactical decisions? | Agency |
| Does the player have a favourite location? | World identity |
| Can a player tell a story that the writer never wrote? | Emergence |
| Would somebody replay Act I with a different company? | Replayability |
| Would someone recommend Hollowmarch without mentioning its political themes? | Fundamental enjoyment (the most important) |

**A larger cast:** decided in the sixth pass, below.

## Sixth pass: the ensemble (2026-12-04, settled)

**The ruling.** Keep the political cast small, but grow the playable cast. You don't need more lords, chancellors, kingdoms or conspiracies. You need more people through whose eyes the player meets the world. *The story of Wren should be authored. The story of her company should belong partly to the player.*

**The target** (revised in the seventh pass: a possibility, not a production target): about 20–24 recruitable across the campaign, with 8–10 deployed in later battles. Not everyone needs an arc:

| Tier | Number | Writing |
|---|---|---|
| Principal | 4 | Campaign-long arcs |
| Major | 6 | A personal arc and several relationships |
| Supporting | 10 | Three to five meaningful scenes |
| Minor | 4 | A memorable introduction and a few interactions |

- **Expand the existing ensemble before inventing anyone.** Ide Carrow stays independent: her choosing to stay responsible for her road is what makes her.
- **Vary the temperature:** the lovable rogue, the eccentric, the green recruit who can become a hero, the outsider, the difficult companion. Not everyone needs trauma or a philosophical position. Some people join because adventuring sounds exciting.
- **Relationships that don't go through Wren:** two to four meaningful ones each, not a conversation for every pairing. Some funny, some arguments, some friendships, rivalries and romances.
- **Recruitment is part of the adventure:** found in a hidden place, persuaded from the enemy, rescued, met in a village, or brought by two characters together.
- **Test three or four recruits in Act I before committing to the roster.**

### The Act I trial (implemented 2026-12-04)

| Recruit | Class | How they join | Missable? | Temperature |
|---|---|---|---|---|
| **Kit Sallow** | duelist, level 3 | Found on the Hill of Lost Hats (hidden), any time after the fords | Yes, if the hill is never found | The lovable rogue. After a battle won with him standing, he finds 40 coin. |
| **Odile Pennywort** | mender, level 2 | At Wennick, between the fords and Greywater | Yes: after Greywater she has gone south | The eccentric (lichen, not kings). A second healer. |
| **Captain Edda Dunmore** | duelist, level 5 | After Greywater, only if Tamsin won her over at the bridge | Yes: only by that route | The professional soldier who chose. |

With Tobin, Nan and Tolley (already companions), Act I can now reach **12**, the director's Act I target.

**The muster** (`muster.js`): before a chapter or a band, if the company has more people than the battle has room for, the player chooses who goes.

- **The battle sets the number:** the field's places, less a city's own defenders, and never more than one beyond the company the battle was written for (the room Tolley already took). Fords 6, Greywater 9 (and Ree and the Hollow Shield), Crownfall 9, bands 7 before Greywater and 9 after.
- **So balance is unchanged** for a company with nobody extra: a bigger company means a choice, not a bigger army.
- Wren always goes. The last choice is remembered; a newcomer takes a place only if one is free. A substitute stands where the benched person would have.
- A band's leader can be talked down only by someone on the field, and the goal says so only if they are.
- Chapter experience goes to those deployed, so the choice of whom to raise is real.

**In `builds/playtest-3/`** and `playtest-4/` (playtest-2 stays as the loop without the recruits). Measured 2026-12-04 (campaign simulations, 6 seeds a doctrine, the frozen builds side by side, zero forced wins, no page errors):

| Completed | playtest-2 (before the recruits) | playtest-3 | playtest-4 (the default fixed) |
|---|---|---|---|
| Aggressive | 2 of 6 | 3 of 6 | 3 of 6 |
| Mixed | 5 of 6 | 6 of 6 | 5 of 6 |
| Restrained | 6 of 6 | 6 of 6 | 6 of 6 |
| **Total** | **13 of 18** (the fourth review's figure, reproduced) | **15 of 18** | **14 of 18** |

- The recruits make the company slightly stronger: Odile fills the one free place, so band fights before Greywater field 7 instead of 6. Both gains are on seeds that failed late (aggressive 5 at Greywater, mixed 3 at Crownfall). The three aggressive failures at the fords are identical, since they come before anyone can join.
- Band outcomes are identical. The restrained player talks fewer individual enemies down (12 to 7), and once fells Seraphine instead of holding.
- **The default choice had a flaw (fixed in playtest-4):** whoever joins first took the free place and kept it. Odile reaches Wennick before the company meets Tolley, so in every run where Tolley joins, he (a level-4 warden) and Kit sit out every battle. A human chooses; the default doesn't, and the simulated player never changes it. Dunmore never joins in simulation (the AI never takes Tamsin's route).
- **The fix (playtest-4, `muster.js` `choose`):** until the player changes a team themselves, the battle's own people go and any free place goes to the strongest of the rest (level, +5 if promoted). Once they have, their choice is remembered. Either way, someone the story has just written in (Tamsin and Corlis at Greywater) gets a place first. In simulation Tolley now fights in all 11 runs where he joins; where he doesn't, Kit takes the place.
- **One seed got worse:** mixed seed 2 now fails at Greywater, where playtest-3 won on the third try with Odile as a second healer instead of Tolley. Level is a rough measure of who is worth taking; a human chooses for themselves.

**`builds/playtest-4/`** (made 2026-12-04) is the build to test from now on. The three have no portraits or sprites of their own yet (they wear the militia's). Their scenes are in docs/PROPOSED_SCENES.md for reading.

**Open:**
- The thief has no thief's mechanics (locks, chests). Kit's find stands in for them; a real thief class would be a new system.
- Who are the first Act II recruits (Rook, Ysolde, and which new ones)? Not before Act I is signed off.

## Seventh pass: protect the core loop (2026-12-04, settled)

**The principle.** A game can become richer in content while becoming poorer in experience. Twenty-four characters are not better than twelve by default, more classes don't mean better tactics, and more exploration mechanics don't mean more curiosity. Each addition has to justify itself against what already makes the game enjoyable. *Complexity is the number of things the player must understand. Depth is the number of meaningful things the player can do with that understanding.* They are not the same thing.

Beside "grow deeper rather than wider": **add more ways to enjoy the game, not more things the player has to do before they can enjoy it.** The food clock is the model: provisions stopped being an obligation and became something to give away.

**The danger of a larger ensemble** is the dominant route: three characters objectively best, two recruitments effectively mandatory, most characters never deployed, one missed item that ruins a build. More content, narrower play.

**Seven tests for anything new:**

| Test | Question |
|---|---|
| Frequency | Does it make enjoyable moments come more often? |
| Variety | Does it create more than one viable way to play? |
| Friction | Does it delay the player from something enjoyable? |
| Mastery | Is it still interesting once the player understands it? (Not the same as enjoying it the first time.) |
| Optionality | Can a player ignore it without being badly disadvantaged? |
| Integration | Does it strengthen the existing loop rather than compete with it? |
| Substitution | Could existing content do the same job? |

**The order of expansion:**

1. New characters in existing classes (a second archer with a different personality and recruitment story can be worth more than a new class).
2. New tactical encounters: existing rules in unfamiliar situations.
3. New weapons with distinct trade-offs.
4. New class abilities, only where existing mechanics can't do it.
5. New systems, only with compelling evidence that something is missing.

No flying mounts, engineering, alchemy or relationship bonuses before then.

**A regression test for fun**, beside correctness, balance and completion:

| Measure | Should go |
|---|---|
| Time between meaningful decisions | down |
| Time on compulsory administration | down |
| Viable tactical approaches | up |
| Dominance of any single strategy | down |
| Voluntary exploration | up |
| Attachment to individual units | up |
| Desire to replay | up |
| Dependence on guides | down |

Simulations can find dominant strategies; only people can say whether more choice is enjoyable.

**The ensemble decision waits on evidence.** Compare the smaller cast (`playtest-2`) with the trial (`playtest-4`, three recruits) in human playtests before committing to more.

### The fun regression, measured (2026-12-04)

`tools/playthrough-harness.js` `fun()` now reports what a simulation can see, in every campaign result (`metrics.fun`). Same 18 seeds on each build, zero forced wins; per-campaign figures are averages over completed campaigns.

| Measure | playtest-2 (smaller cast) | playtest-4 (three recruits) | Reading |
|---|---|---|---|
| Completed | 13 of 18 | 14 of 18 | |
| Choices outside battle (menus with 2+ options, "who goes") | 11.3 | 15.9 | **All of the increase is the "who goes" screen** (4.7 a campaign). Without it, 11.2: no new choices on the map. |
| "Who goes" screens | 0 | 4.7 | Administration for anyone who keeps the default; a choice for anyone who changes it. Only people can say which. |
| Your own moves per battle | 75.5 | 74.0 | Unchanged. |
| Pages read | 674 | 695 | +3%: the recruits' scenes. |
| Longest reading without a choice | 105 pages | 106 pages | **The same in both: the road from Greywater to Crownfall**, where every band is settled and places only talk. The first review's "nothing to find" stretch, measured. |
| People who fought (named, not the city's) | 8.8 | 9.7 | |
| Share of the fighting done by the top six | 0.82 | 0.80 | Barely moved. |
| Different companies across completed runs | 2 | 2 | No more variety, for a player who never changes the team. |
| Ways each chapter was won | Greywater: sluice, sortie. Crownfall: fell, held. | The same | Tamsin's route and the parley never happen in simulation. |

- **Odile never fought, in any run.** Once Tolley or Kit is there, the default always ranks her below them, and the simulated player never changes the team. This is the "most characters are never deployed" danger in miniature. For a person who doesn't open the screen, she is just a name on a list.
- **Limits.** The route is scripted, so where to walk (a person's most frequent choice) isn't counted, and voluntary exploration, attachment, replay and guide dependence can't be measured here. The step and page medians between choices fall in playtest-4 only because the "who goes" screen comes right before a battle; they aren't evidence of faster pacing.
- **The finding that doesn't depend on the cast:** the Greywater-to-Crownfall road. Something to decide there (not only to read) would improve both builds.

### The Greywater-to-Crownfall road (implemented 2026-12-04, not yet in a build)

**A band in the vale** (bands.js `b7`, world.js at 43,29, on the road once Greywater falls): Petra Voss and three Veyrian deserters, the princess's looters, hiding from her hangman. Existing content only (a band, stores, coin, a reinforcement wave). Each answer readies the company for Crownfall differently, and none is the right one:

| Answer | Cost | What it brings to Crownfall |
|---|---|---|
| Fight | a battle | Experience, a 150-coin purse, and a Horseslayer (against Veyr's riders) |
| Feed them, let them go | 2 stores | The peaceful experience share, and a warning about the north pass |
| Pay them | 400 coin (Hob's currency) | Three guests (levels 4–5) come down behind the castle on turn 3 |
| Talk down in battle | Corlis, once she is losing | As feeding |

**Measured** (18 campaigns against playtest-4, same seeds, zero forced wins, no errors): completions unchanged (14 of 18; 3/5/6). Choices outside battle 15.9 to 17.6. The longest reading without a choice fell from 106 pages to 83, **and is no longer the Crownfall road**: it is now the nameless city, where every page is something a person chooses to look at. Aggressive and mixed fight the band, restrained feeds it; no simulated player spends coin, so the hired answer was checked directly (the three arrive on turn 3, on the company's side).

**A side effect to know:** Crownfall endings shifted from 10 held / 4 felled to 5 / 9. The restrained player now fells Seraphine in 3 of 6, always in its own phase, by a blow its rule allows (up to a 25% chance of killing). The ending is that sensitive: a small change in the company's experience flips it. A person is asked before any blow that could kill her, so this measures the simulated player's risk tolerance more than a person's. It is still evidence that restraint at Crownfall rests on a knife-edge.



| Addition | Where it may fail | What to watch |
|---|---|---|
| The muster screen | **Friction:** once the company has one extra person, it appears before every chapter and band. | The default is sensible and the cursor starts on "march", so ignoring it costs one key. Does it feel like a decision or a chore? |
| No chapter experience for the bench | **"Most characters are never deployed":** the benched fall behind, so the default and the player keep the same team. Fire Emblem's classic trap. | How often anyone outside the default team is fielded. If rarely, give the bench a share of chapter experience. |
| Odile's window (fords to Greywater only) | **Guide dependence:** a recruit you can miss by timing. | Whether players find her without being told. She is on the main road, but that is the risk. |
| Kit's find (40 coin) | Passes: optional, small, no chore. | Whether anyone notices it. |
| Dunmore (only by Tamsin's route) | Rewards a choice already in the game; never mandatory. | Whether the route is found at all. |

## Eighth pass: the narrative review (2026-12-04)

Read from the Act I outline, not the full dialogue. **The governing question:** *what makes someone worth obeying when nobody is compelled to obey them?* The story examines the legitimacy of power, not just its corruption, and its strongest recurring theme is **reciprocal obligation**. Hollowmarch's own territory is legitimacy, obligation and the reconstruction of civil society. It does not need a corrupt god, an ancient cycle or a returning empire. It can show that governing is harder than rebelling.

**Protect** (with the list below): the Sealed Hall (04), With Me (23), What Odo Said (41), Greywater Point after Carrow left (49), Turn a Coin Over (62), the Boundary Stone (70), the Bread Throne (110), the Very Small Door (115).

**Concerns, open (each needs the director's or the author's answer before anything is written):**

| Concern | What the game already has | Open question |
|---|---|---|
| The bloodline could undermine the argument: if Wren deserves authority by birth, the hearing means nothing. | The hearing comes first; nobody in Hollowmarch asks who her mother was (Tamsin, march.js). | Does any later scene let ancestry settle what the hearing earned? |
| The imperial civilization could be romanticized: sophistication isn't virtue. | The strata are meant to show institutions appropriated and concentrated (sixth and second passes). | Where does Act I show the empire's cost, not just its craft? |
| Garran is too consistently wise. | Secrets and regrets (the ninth, Thale). | **A conviction of his that proves disastrously wrong.** Written in judgment pass 1: the upper folds. |
| The emotional register is too even: quiet, dry, restrained. | The wedding on the green, Tobin's retellings, the hats. | More exhilaration, celebration, real anger, absurdity, outright triumph. |
| Wren needs a desire of her own. | **Canon has one:** to call Garran father (STORY.md, the epilogue), and to be treated as an adult. | Is it visible enough in Act I? |

**The missing payoff (scene 78, "So You Could Choose", march.js `hollowmarch` stage 3):** Act I opens with Wren hearing an ordinary dispute and closes on sovereignty. The close should join the two: a small civic problem her ancestry can't solve, which she settles by listening and deliberating and earning trust, so the player sees that the girl at the hearing was already doing a sovereign's work. **Constraint:** the guardrail line "I carried you out so you could choose" stays. **Status:** written in judgment pass 1 (below).

## No playtesters (2026-12-04, the user's ruling)

There are no human playtesters. The gate "a playtest before Act I is signed off" is replaced by judgment: every change is weighed against the seventh pass's tests, measured by the campaign simulations and `metrics.fun`, and labelled as judgment, not evidence, wherever a person's reaction would have decided it. Frozen builds are made only when asked. Act I work continues; questions the playtest was meant to answer are decided by the director's principles instead.

## Judgment pass 1 (2026-12-04): the bench, the parley, scene 78, Garran's conviction, the recruits' art

Decided by judgment (no playtesters), measured by simulation.

- **The bench shares in a chapter won** (progress.js `SHARE.bench`, 25 against the field's 50): nobody falls hopelessly behind the team that always goes. In simulation Odile still never fights, because the default ranks her lowest and the simulated player never changes the team; a player who picks her finds her no longer stuck at level 2.
- **The parley at Crownfall now works.** The blocker was never the elixir; it was distance. Wren holds the castle until Seraphine is wounded, by which time the princess is 7–12 tiles away behind her army. Now, **once she is losing, Seraphine lowers her tome and walks to meet Wren** (engine `talk.comes`), and Wren can talk to her from two tiles (`talk.reach`). The goal says so. Every other talk in the game is unchanged.
  - Route tests (tools/routes.py, 15 seeds, the measured company): **parley 0 to 9 of 15**; held unchanged (9); the deliberate kill route 1 to 10 of 15, because a princess who comes out to talk is exposed. That is the moment the director asked for: striking her down is now a recognizable choice made while she is walking toward you, not an accident.
  - Campaigns (18, zero forced, no errors): still 14 of 18. The first parley ever reached in a full simulated campaign (restrained). The restrained player still fells her in 2 of 6 with blows its rule allows (up to a 25% kill chance); a person is asked first.

- **Scene 78 is written** (march.js, Hollowmarch after Crownfall; judgment, unreviewed). Before Garran's lines, one more hearing under the wisteria: Ellin Fenwick's son Pell, sixteen, wants to march with the company and his mother says no. Dav Rook offers Wren the queen's way ("say which, and it's said"), and she refuses it: "If I say it because of my mother, it holds till I'm out of sight." She settles it as the green would, by asking who keeps the watch: Pell stays the winter and may come at the thaw, with his mother walking him to the gate, and she puts it to the vote. The hands go up in the opposite order from the first hearing. This feeds straight into "I carried you out so you could choose", which is unchanged, and lets the player see a choice given to someone else before Wren makes hers. Six lines, so the reading load stays small. Names of fallen company members are left out of the line about who is going.

- **Garran's conviction, and the upper folds** (vale.js `RIDERS`; judgment, unreviewed). He knows a soldier by the colours they wore: the one rule the old king left him that still worked. It is already in his mouth ("Next year she opens it for someone else"; "They're still Pennants"). Now it costs something:
  - **The warning** (after Greywater, every way in): Corlis says Vantry's household horse went up the shepherds' road into Crownfall. Garran won't split the company "on your word" because Corlis rode with Brask.
  - **The smoke** (the Crownfall intro, before the truce): smoke over the upper folds. Corlis names it; Garran says nothing. Nothing in the battle changes.
  - **Owning it** (on the road straight after Crownfall, as a battle's aftermath; at camp it lost to Odile Fane every time, because the act has only one camp after Crownfall): Garran rode up alone and counted nine dead. "I never doubted your report. I doubted the rag you used to wear." He gives Corlis the first watch: "When you say riders, this company rides."
  - Only if neither Garran nor Corlis is lost for good at Greywater (classic). Unlike Odile Fane, where Ansel tells him neither of them was wrong, nobody absolves him here, and Corlis does not get a speech. Fourteen lines in all, spread over three places.

- **The recruits, Maud and Corlis have their own sprites** (art/company.js, built by `tools/build_company_art.py`; judgment). Hand-placed 24×24 like art/units.js: Kit wears his three hats, Odile her flowered hat with a ring-lens staff, Dunmore cropped grey hair and an upright sword (she wears it at Greywater too, so the captain at the bridge foot is the person who joins), Maud a mist-blue headscarf with her quiver and bow, Corlis his axe on his shoulder and the Pennants' grey rag round his arm.
- **Dunmore joins whenever Tamsin wins her over** (game.js, bug fix). Joining used to follow *how the castle opened* (the first shift wins: sluice, turncoat, sortie), so a captain won over after the sluice or Vantry's sortie stayed behind: in simulation she was talked down in several campaigns and never once joined. Now it follows *whether she was won over* (the battle's talk log); in classic, not if she then fell. Won over late, she gets her own scene (recruits.js `MEETINGS.dunmoreLate`: "That's why it counts, Hale. Nobody's ever asked me when it didn't matter what I said."). Measured: the 18 campaigns are unchanged (she joins in the runs that won her over, then sits out by default: at level 5 she ties Tolley for the one free place and he joined first).
- **The default team takes turns** (muster.js `choose`, `remember`; judgment, replacing playtest-4's strongest-first). Until the player picks a team themselves, the battle's own people go and the free place goes round the bench: whoever has sat out the most musters in a row goes, someone who joined since the last muster first of all (a player tries the new face), the strongest first among equals. A player's own choice still stands once made. Measured over 18 campaigns, against strongest-first:
  - finished 14 to **15 of 18** (mixed seed 2, the old Greywater knife-edge, now wins); zero forced, no errors;
  - Odile fights in 0 to **12 of 15** finished campaigns, Dunmore in 0 to **6** (every run where she was ready before Crownfall's muster); Kit and Tolley in every one;
  - people fielded 9.1 to 10.2, average level 4.5 to 4.78; Crownfall: fell 8 to 7, held 5 to 7, parley 1.
  - Odile misses the three restrained runs in which Dunmore, joining just before Crownfall, takes the last free place of the act.
- **No portraits** (the user's ruling, 2026-12-04: the painted busts were rejected outright). Beside the dialogue box stands the speaker's own map sprite, enlarged (dialogue.js `drawFigure`), for anyone with a sprite of their own (sprites.js `NAMED`); everyone else keeps the plain name plate. A recruit's join card shows their figure the same way. Don't bring portraits back without asking.
- **Measured (18 campaigns, after this pass):** unchanged outcomes, 14 of 18 finished (3/5/6), zero forced, no errors; Crownfall fell 8, held 5, parley 1. Pages read 613 to 624 (the new scenes); the longest reading drought is unchanged at 83. In all 14 that reach Crownfall, Corlis warns Garran (harness `riders`), and both the folds scene and Odile Fane's play (harness key scenes; Odile's raised to priority 10 so a battle's leftover aftermath can't take the act's last camp).

## Ninth pass: systems that come together (2026-12-04, the director)

**The finding.** The individual systems work, but they don't yet come together into a satisfying campaign. A bot completing Act I is a successful simulation, not a successful player experience.

**The milestone.** Not Act II: **make Act I something people voluntarily want to play twice.** Don't add classes, weapons, story scenes or battles yet. Strengthen the relationship between the systems that exist. The loop to aim for:
1. discover an interesting place;
2. gain knowledge, equipment or companions;
3. develop a new tactic;
4. overcome a challenge that was hard before;
5. see the consequences in the world;
6. become curious about the next discovery.

**Progression must be felt, not counted.** The pleasure is the consequence of the numbers: a character who needed protecting becomes one who protects others; a place that was dangerous becomes manageable. Each system should answer its question:

| System | The question |
|---|---|
| Levels | Is improvement perceptible? |
| Promotion | Are the new abilities decisive? |
| Recruits | Does a newcomer change how you fight? |
| Equipment | Does a find make you want to use it? |
| Boss battles | Does what you've learned pay off? |
| Exploration | Does a discovery give a battlefield advantage? |

**Recruits are possibilities, not stat lines.** Each should open something that didn't exist before. The director's sketch of tactical fantasies: Garran holds what nobody else can; Maud kills threats before they arrive; Wren coordinates the impossible; Odile keeps an exhausted company fighting; Kit kills dangerous isolated enemies; Corlis exploits gaps in a formation; Tamsin reveals what changes the plan. **The test:** swapping an established character for a recruit can make the same battle substantially easier *through a different strategy*.

**Crownfall's narrative problem.** Act I builds the company as a community, Wren's first experience of governing. Then the climax can let eight of nine fall and still call it victory. **Proposal: graded victories**, felt in later dialogue and reputation, not gold: pyrrhic (Wren stands, company devastated); narrow (significant losses); decisive (most of the company intact); extraordinary (Seraphine persuaded, company preserved). Winning by preservation should feel at least as good as winning by destruction.

**Experiments before rebalancing** (not enemy stat changes first):
- Crownfall with one fixed muster over 50 seeds: chance or structure?
- Defensive, aggressive and mixed play: does the map support several approaches?
- Odile and Kit forced into the field: what are they actually worth?
- Promoted against unpromoted: what is progression worth?
- Best equipment against default: what is exploration worth?
- Survival tracked apart from victory: how good are the wins?
- Early battles replayed with late units: is growth perceptible?

**The scorecard** (the director's first targets; measured on the 18 campaigns after the rotating muster, judgment pass 1):

| Measure | Target | Measured |
|---|---|---|
| Band battles won first time | 80% | 92% (47 of 51) |
| Chapter (boss) battles won first time | 60% | 73% (48 of 66) |
| Company standing at the end of a won battle | 85% | **78%** overall; prologue 92, fords 74, Greywater 64, **Crownfall 58** |
| Recruits fielded within three battles | 75% | not yet measured that way; fielded at all: Kit 15 of 15 finished runs, Odile 12, Dunmore 6 |
| Distinct viable approaches per battle | 3+ | not yet measured |

**Corrections to what the note was given.** It read the mixed-3 report from before the rotating muster: recruits now are fielded (above). Its "promotion-level discrepancy" is that promotion keeps the level (Garran is "paladin 7"), where Fire Emblem resets to 1: a deliberate choice of the third pass (one promotion at level 5, finite loop), to be reviewed under "is progression felt". **Fallen units:** in casual they recover after the battle; in classic they are lost for good (classic.js).

**Human questions no sim answers:** did they understand why they lost; did they anticipate their next promotion; did they have favourites; did they want to explore before pushing the story. (There are no playtesters: judged by reading the highlight reels, tools/campaign.py `--shots`.)

## Tenth pass: earn its identity as a video game (2026-12-04, the director; supersedes the ninth pass's priorities)

**The finding.** Hollowmarch is a narrative engine with tactical battles attached, not an adventure players want to inhabit. We built the left-hand column of every classic mechanic and missed the right-hand one: recruitment is a roster entry, not excitement; promotion is stats, not a milestone dreamed about for hours; exploration finds written scenes, not things you weren't expecting; secrets are hidden text, not things that change what you can do.

**The mandate.** *Fire Emblem is how we fight. Zelda is how we discover. Final Fantasy is how we journey. Hollowmarch is why we care.* The world, politics, mysteries and community enrich the play; they don't stand in for it. **The player discovers the story by interacting with the world, not interacts with the world to receive more story.**

**The rule for every step of the loop:** it leaves the player with something they want to do next: a weapon to try, someone nearing promotion, a passage unexplored, a suspicious door, an enemy they now think they can beat.

**Main-story expansion is suspended.** No Act II, no new story scenes, until the slices below, joined into one 60 to 90 minute experience, are genuinely fun. The ninth pass's experiments (tools/experiment.py, unfinished) are parked: they measure balance, and balance isn't the problem.

### The gap, as the code stands (audit, 2026-12-04)

| Mechanic | What the code does today | What it must become |
|---|---|---|
| Promotion | level 5 + insignia; class swap; **same sprite** (sprites.js); one small feat ("bows reach three tiles") | a new silhouette, a moment, a decisive new verb, and a battle right after that shows it off |
| Equipment | Hob's 13 wares, almost all stat upgrades | each find adds a verb (reach, guard, push, reveal, rally) you immediately want to plan around |
| Recruitment | a join card at a meeting | met on the battlefield, talked over, and the newcomer opens a tactic nobody else can |
| Exploration | `rooms.js` things to inspect; inspecting sets a flag and prints lines | objects you carry, mechanisms that change the map you're standing on, abilities that open the world |
| Secrets | `explore.js` SECRETS: 9 entries, mostly lore | most of them change what the company can do (a road, a weapon, a battlefield advantage) |
| Towns | Hollowmarch has Hob and dialogue | a place you know: people whose lines move with the march, a secret of its own, preparation that pays off outside |
| Bosses | strong units with a quote | adversaries foreshadowed before you meet them, with a gimmick you plan against, and a fall worth celebrating |

### Three vertical slices, then one experience

**1. The Fire Emblem slice (the company), built first,** because the other two feed into it: a discovery only "changes what you can do" if there's a battle where it counts. Three linked battles: Twin Fords, one Pennant band, Greywater.
- **Promotions worth dreaming about.** Each of the six core cast gets a hand-placed promoted sprite at map scale (the portrait ruling stands: pixel art only, no generated art) and a decisive class identity: Garran anchors a formation (adjacent allies take less damage), Maud controls an area (threat zone that halts movers), Wren coordinates (one ally acts again), Ansel sustains (area heal), Corlis breaks lines (strikes and moves through), Tamsin exploits knowledge (reveals and weakens a marked enemy). These are working fantasies, to be tuned. The company screen shows each companion's promoted form in silhouette from the start: the thing to look forward to.
- **Equipment with verbs.** Replace stat upgrades with a smaller set of tactical items; each one arrives with a battle where it's the obvious answer.
- **Recruitment in battle.** At least one recruit is met on the field (talk with Wren, survive, join), not at a camp card.
- **Greywater's boss** is foreshadowed through the fords and the band, has a mechanic to read and plan around, and falls with ceremony.

**2. The Zelda slice (the world): the city with no name** as a puzzle dungeon, using the content that's already there. The dark lamp is visible from the plaza; the lamp-glass is a carried object found by exploring houses; the iron wheel changes the city's waterways on the grid you're standing on, opening a closed quarter; an optional guardian (a short tactics battle in the lamp-house); the reward is the **Lamplighter's Lantern**: on the march it reveals concealed roads (new lantern-only passes, one leading to a treasure for the FE slice); in battle it lights what's hidden.

**3. The Final Fantasy slice (the journey): Hollowmarch itself** as a settlement you come to know: Hob and a second trader, people whose lines change after every battle, a town secret, equipment management that matters, and a surrounding region with an optional fight that rewards preparation.

**Then connect them** into one 60 to 90 minute run (the target length, not an estimate): prologue battle → free exploration of Hollowmarch → the fords → open country and a band → the hidden city → Greywater as a siege with several approaches.

### The six arts (implemented 2026-12-04, approved as written)

`rules/engine.js` `ARTS`, keyed by look; a blue unit of a promoted class with that look has its art (`artOf`). Tests: `test/arts.test.mjs` (65 engine tests in all).

| Who | Art | Rule | How the player sees it |
|---|---|---|---|
| Garran | Bulwark | allies beside him: +3 armour (3 less damage, flat) | passive; shows in the forecast |
| Maud | Overwatch | foes entering tiles within 2 of her must stop (her zone is entered, not crossed) | passive; enemy danger zones shrink around her |
| Wren | Rally | an adjacent ally who has acted acts again | menu: `rally` |
| Ansel | Sanctuary | each heal also heals every wounded ally within 2 of Ansel | the heal's extra numbers |
| Corlis | Breach | after striking, moves again with the movement left | Corlis is reselected after the blow |
| Tamsin | Insight | marks a foe within 3: +3 damage and +15 hit on every blow against it, until its phase ends | menu: `insight` |

The company screen names each of the six's art ahead of time ("at rank: marksman, Overwatch"), and the promotion panel leads with it. The AI uses every art (a mark always goes before anyone strikes), so the sims measure them.

**Measured (6 campaigns, 2 seeds per doctrine, the working tree):** no errors, no forced wins, 5 of 6 finished (aggressive-2 loses the smoke five times on the committed engine too: not a regression). **The arts barely fire:** 5 rallies in 6 campaigns, no marks, Sanctuary heals or Breaches. The instrumented mixed-2 run says why: **the first promotion lands after Greywater, often right before Crownfall**, so an art gets one or two battles. Promoted Ansel acted 10 times at Crownfall and healed twice (the AI keeps him back, away from the wounded); promoted Tamsin's own spell outscored a mark every time. Harness: `metrics.arts` counts art events, `metrics.artActs` what the promoted six did.

**Next, for the Fire Emblem slice:** a promotion has to land *inside* the fords-band-Greywater stretch, with a battle after it built to show it off. Until then the arts are right but unseen.

**The first insignia moved to the fords (the user's decision, 2026-12-04).** `progress.js` SPOILS: `chapter:smoke` now gives it; Greywater gives only the gilded crown. Still three in Act I. **Measured (9 campaigns):** outcomes unchanged (7 of 9 finished; aggressive 2 and 3 lose the smoke as before), and the insignia mostly waits in the packs: **the six are level 3 to 4 before Greywater.** Only Garran in mixed-1 reached 5 in time (at band b6) and was promoted before Greywater; in the other runs the first promotion still came after it. The levels as each won battle ended (mixed, seeds 1 to 3): after the fords 1 to 2; after b5 Garran 4, the rest 2 to 3; at Greywater Garran 5, Maud and Ansel 3 to 4. So level 5 is now the gate, not the insignia. The harness logs each battle's `levels` and who is first `promotable`.

**Promotion at level 4, not 5 (the user's decision, 2026-12-04;** replaces the third pass's level 5: `progress.js` `PROMOTE_LEVEL`). **Measured (the same 9 campaigns):**
- **Timing, as intended:** Garran is promoted straight after band b5 in 6 of the 7 runs that reach Greywater; a second promotion (Wren or Maud) follows before or just after Greywater. The exception (restrained-1) skipped b6 and drew Greywater twice, so its promotions came after.
- **Arts now in play:** Rally 2 to 6 times a campaign wherever Wren is promoted; Garran fights beside allies through b6, Greywater, b7 and Crownfall; Maud's Overwatch is up for Greywater onward in three runs. Sanctuary still barely heals a second ally (the AI keeps Ansel back), and Insight never fires: Tamsin joins at Greywater at level 1 and nobody promotes her in Act I.
- **Balance:** outcomes otherwise unchanged (7 of 9 finished, the same two aggressive runs lose the smoke). Greywater won first time in 4 of 7, as before. The company comes through in better shape: 155 fallen across the 7 finished runs, against 194 at level 5 (Crownfall in mixed: 13 to 23 fallen, against 27 to 31). So the change didn't make Greywater trivial; it made the company stronger, as a promotion should.

### The rest of the Fire Emblem slice (implemented 2026-12-04)

What was already there: Greywater is a siege with three ways in (siege.js: the sluice, the turncoat, the sortie), and its turncoat is an in-battle recruit (Captain Dunmore, won over by Tamsin). So the slice's "recruit met on the field" exists; the work went to the boss, the items, the promotion showcase and the art.

- **Vantry: Paid Loyalty.** `pays: 2` on his spec (engine `isPaid`, `PAID`): his soldiers within 2 tiles of him get +2 damage and +10 hit; he doesn't. Readable on the map: a gold coin over every paid soldier's head, the ring washed gold when you inspect him, "pays his men" / "paid" in the info panel, and the goal text says it. **Foreshadowed before you meet him:** Odo's strongbox at the fords is full of Greywater coin; Hob, between the fords and Greywater, tells you how to beat it ("draw them off him"); Garran says it again at the walls. Counter-play the map already had: the sluice and the turncoat open other ways in, the sortie draws his riders out, and the Boathook drags people out of the ring. Radius 3 at first made the cautious doctrine fail Greywater outright; 2 is a knot round him you can work at.
- **His fall, with ceremony** (choreo `bossFalls`, any boss): hitstop, shake, a burst of gold, the name said.
- **Items with verbs:** the **Boathook** (fords spoils; lance, might 5: a hit drags the foe back a tile as the bearer steps away, to pull a man off his keep or out of the ring; the forecast says "drags") and the **Pavise** (Hob's wall after the fords, 600: carried, it halves damage from 2+ tiles away, for wading the drained moat under the archers). The AI values a pull against a paymaster, a paid soldier or a holder.
- **The promotion showcase:** the first battle after one of the six is promoted, they say what has changed in their own words (progress.js `ART_CUES`, once each), so the player walks on thinking about it. With promotion at level 4 that is usually band b6 or Greywater.
- **Sanctuary:** Ansel's AI now heads for the wounded, not the company at large.
- **Promoted sprites:** sprites.js uses `<name>+` for a promoted form where one is drawn. Garran as paladin (art/units.js `garranPaladin`): the v2 sprite with only additions, a gold plume, a gold pennon on the lance, a Mist caparison trimmed gold; the user kept it. **The other five (2026-12-07, art/promoted.js,** loaded after company.js): each its v2 sprite changed by hand in the same language, gold for rank and Mist for belonging, with one change big enough to read at map scale. A first pass of a few gold pixels each was too subtle to see and was redone: Wren's borrowed Sage cloak becomes the company's Mist, hemmed gold (Rally: the heir grown into the commander); Maud gets a true longbow tipped gold, a gold feather and gold fletching (Overwatch); Ansel's staff ring is lit into a small sun and his stole turns gold (Sanctuary); Corlis gets a Mist plume and a Mist sash across the chest, the company's colours on a man who wore the grey rag (Breach); Tamsin a gold stole and her hip lamp lit (Insight). The breath frame is derived from each original's own, so they breathe as before.
- **Harness:** buys a pavise at Hob's when it can, hands new finds to a sensible bearer (`kitUp`), counts pulls, logs `kit` and `buy`.

**Measured (9 campaigns, after the retune):** no errors, no forced wins; 7 of 9 finished (the same two aggressive runs lose the smoke, as on the committed code). **Greywater won first time in 5 of 7** (4 of 7 before Vantry's ring), and nobody fails it; the cautious doctrine still needs several tries (it times out, as it did before). Pulls happen (2 in one campaign) but the bot seldom picks the hook over Garran's lance: that is a measure of the bot, not of the item.

### The Zelda slice: the city with no name (implemented 2026-12-07)

Built from the content already in the city; the mechanisms that used to play out as dialogue are now things the player does. Nothing new for the story: the only new lines are the ones each mechanism needs to be understood.

- **The waterways (rooms.js `flow`).** The iron wheel by the well sends the city's water one way or the other, on the grid Wren is standing on. As found, the **street of doors** in the west (the child's house, the weaver's, the overlook) is flooded to the sills: the closed quarter. Turn the wheel and it drains, and an empty stone channel on the east side of the plaza fills, **cutting off the dark lamp and the lamp-house**. "The water has to go somewhere": the glass is in the west, the lamp is in the east, so the wheel must be turned twice. It turns as often as the player likes. The first turn still raises the weir on the march (`found.weir`).
- **The lamp-glass is carried.** Found on the child's bed, shown in the corner while Wren walks (interior.js `room.carry`). The lamplighter no longer does the job for her: shown the glass, it points at the lamp, and at her. Wren fits it herself; the lamplighter lights it, and the door opens. The dark lamp is in view from the plaza and across the channel.
- **The Lamplighter's Lantern is an item** (engine `ITEMS.lantern`, a tool, into the packs; whoever carries it is the player's choice). **On the march** (`found.lamp`): it sees further (as before), and it opens **two concealed roads** nobody else can see (explore.js `PASSES` with `lamp: true`, drawn as worn steps lit by small lamps): one through the Spine above Wennick into the vale, and one up into **a sealed cave over the strand** (world.js 38,37) where the treasure is: the **Long Light** (`ITEMS.longlight`, a tool: the bearer's staff heals from 3 tiles; for Ansel that's Sanctuary from further off). The cave twinkles from the strand before the company can reach it. **In battle** (engine `lampReveal`): caches no-one else can see appear within 3 tiles of the bearer, with a glint and a cue, and can then be taken. One on every field (fields.js `caches`: an elixir at the fords, a vulnerary at each Pennant camp), and at Greywater it is a way in, not a thing: **the postern** (siege.js), stepping stones and a bricked-up door into the courtyard. No horse will take it. A fourth way into the siege, `how: 'postern'`, with its own after-line.
- **The optional guardian: the wick-room** (lamphouse.js, game.js `wickRoom`). A stair under the lamp-house; going down is asked. A dark vaulted room with three cold bronze lamps and their keepers (art/guardians.js: two hand-drawn bronze sprites, kin of the lamplighter). **The keepers are not evil** (Act III's rule): **light the three wicks** (a unit stops on each, engine `kindle`) and they stand down and bow; or **break every keeper**. Nobody commands them (`leaderless`), so killing the warden ends nothing; Wren must still live. On turn 3 two more keepers step out of the walls. Either way the warden's badge is a **promotion insignia** (the open question of Tamsin's Insight in Act I now has a fourth insignia to answer it), and the city remembers which: the lamplighter lifts its pole to Wren, or stops doing so.
- **Measured.** The engine (6 new tests, 76 pass): hidden caches, the lantern's reach, a cache stepped on, the Long Light's range, kindling, the keepers' sprites and the field. **The wick-room**, the AI playing both sides, 40 seeds each, the fords' company raised N levels: at +0, won 36 of 40 (35 by lighting, 1 by breaking; 2 lost with Wren, 2 ran out of turns), about 0.6 of the company down a fight; at +1, the same wins and 0.45 down; at +3, 40 of 40 lit with no-one down. A first version with a commanding warden was won by killing it in 39 of 40, because breaking was cheaper than lighting; making the keepers leaderless turned that round. **Greywater with the lantern carried** (8 seeds): Maud as bearer finds and opens the postern in 4 of 8, around turn 8 to 10; with no bearer, or one who never goes near it, nothing changes. **The campaign sims** (9 campaigns) are unchanged (7 of 9 finished, the same two aggressive smoke losses), and they cannot measure this slice: **the bot never walks into the city** (it doesn't follow the goat). The whole puzzle was walked through in the browser instead (flooded street, wheel, glass, wheel back, lamp, door, lantern, stair, wick-room), with no page errors.
- **Not done:** the harness doesn't play the city or the wick-room, so the share of discoveries that change play, and whether the lantern's roads get found, are untested by any bot. Rooms don't save Wren's place: leaving the city mid-puzzle keeps the water where it was and the glass in her hands, but she comes back in by the gate.

### Acceptance criteria (alongside technical correctness)

A run that completes every battle, reads every page and throws no errors can still be boring. These questions are the test: a favourite character? a promotion anticipated? something unexpected found? somewhere explored voluntarily? a strategy changed because of a discovery? stronger than at the start? a victory worth celebrating? would I replay with another roster? curious about what lies beyond the map?

There are no playtesters, so these are answered by judgment, with two measures the harness can take as proxies:
- **Forward momentum:** at every point between battles, the count of open hooks the player can see (a companion within two levels of promotion, an unexplored marked place, an unused item, a visible locked thing, a known enemy not yet beaten). Target: never below three.
- **Discoveries that change play:** of everything found, the share that changes a verb, a road or a battle (not only lore). Target: most of it.

## Eleventh pass: a world to inhabit, not complete (2026-12-07, the director; adds to the tenth pass)

**The finding** (from a review of Dark Souls II as a comfort game): a game can be a comfort not because its world is comforting, but because it lets the player become comfortable inside an uncomfortable one. **The goal: a world players miss after the campaign ends, because they lived somewhere.**

**Comfort through contrast.** Home means something because the road is dangerous; the quiet song means something because the battles don't stop. A game that always demands attention exhausts; one that never does is forgotten. The alternation is what makes attachment.

**The campaign's emotional cycle.** Every stretch of Hollowmarch runs:

| Beat | What the player does | Whose pillar |
|---|---|---|
| Depart | leave a familiar settlement with companions | Final Fantasy |
| Discover | forgotten roads, ruins, strangers, chances | Zelda |
| Struggle | battles that test the growing roster | Fire Emblem |
| Return | bring back recruits, artefacts, wounds and stories | Dark Souls II |
| Transform | promote soldiers, deepen bonds, watch the settlement change | all four |

Dark Souls II joins the three pillars as **atmosphere, melancholy, sanctuary and personal freedom**.

**Inhabit, not complete:** curiosity over objectives, landmarks over markers, acquaintances over quest-givers, a home over a menu, expression over optimisation, environment over exposition, memories over milestones. People in the world struggle to live in it too; they aren't only there for the company.

**Darkness needs tenderness.** A merchant who remembers you, a soldier who finally earns rank, a song at camp, a ruined village filling up again: these weigh more than another revelation about a fallen god.

**The eight principles, and where Hollowmarch stands:**

| Principle | Today |
|---|---|
| Painterly art | yes: the hand-placed palette and lighting |
| Dreamlike geography | partly: the unmapped march, the city with no name |
| Permanent home | **gap:** Hollowmarch changes, but as lines read on arrival, not people standing there |
| Distinctive sound | **gap:** sound effects, but no music at all (stage/audio.js) |
| Eccentric recurring characters | yes: Hob, the lamplighter, Ide Carrow, the goat |
| Reversible decisions | partly: the secret ways; promotion and kit are permanent |
| Player-controlled difficulty | **gap:** casual or classic, chosen once |
| Intimate storytelling | yes: the hearing, the eggs, Wren's snare |

**What this changes in the plan** (judgment, 2026-12-07):
- **The Final Fantasy slice becomes the Return.** Hollowmarch as a home you walk through: the people the march gathered stand where the lines say they are (Jory's foragers at the turnips, Tolley's guard on the green), Hob remembers what you bought, a quiet place to sit, no urgency inside the gate.
- **Music, starting with Hollowmarch's own theme,** heard every time the company comes home. The one sensory gap that matters most.
- **Earned help as the difficulty you choose:** bands fed, spared or won over can be called into a hard battle (b7's hired deserters at Crownfall already work this way). Kindness becomes help you can take or leave, not a moral score.
- **The order stays:** the Zelda slice (the city with no name) next, then the Return slice, then join them.

**Measures beyond combat**, and what a bot can honestly report:

| Question | Simulation | |
|---|---|---|
| Do players keep favourite units? | who fights across battles (harness `topSixShare`, who-goes counts) | measurable |
| Can distinct play styles win without punishment? | odd musters (recruits-only, no healer) through Greywater | measurable |
| Do they pursue optional discoveries? | secrets found (`found`) | measurable for the route, not for desire |
| Do they return home voluntarily? | the bot walks a fixed route | **not measurable**: judgment only |

## Twelfth pass: a company becomes a legend (2026-12-07, the director; adds to the tenth and eleventh passes)

**The idea:** *you are raising a company of heroes in a world that was not built for heroes.* Explore like Zelda (curiosity creates opportunities), fight like Fire Emblem (victory needs tactical ingenuity), discover like Dark Souls (geography reveals forgotten history), return like Final Fantasy (celebrate growth, deepen relationships). **Homecoming is the fourth beat**: a moment to appreciate what was done before the next problem. The aim at the end of Act I: the player leaves the march for the capital a little reluctantly, because it became home and the company became people they care about.

**Most of this note was already decided or built** (tenth and eleventh passes); it is recorded here so it isn't rebuilt:

| The note asks for | Where it already stands |
|---|---|
| Promotions that change appearance, verb and stats | built: six arts (`ARTS`), promoted sprites for all six, promotion at level 4 with the first insignia at the fords |
| Discoveries that change tactics (the lantern as the model) | built: the Lantern's roads, battle caches and Greywater's postern; the Long Light |
| Greywater with competing plans | built: sluice, turncoat, sortie, postern |
| Crownfall with several resolutions | built: parley, held, fell |
| Home that evolves, the Return | planned in the eleventh pass; **started in this pass** (below) |
| No food clock, no grinding, no procedural map, no quest markers, mysteries left unexplained | already decisions (the ten decisions; the third pass's finite loop; the eleventh pass's "landmarks over markers") |

**New, and accepted (judgment, 2026-12-07):**

1. **Every battle has a second problem.** Winning isn't the hard part; winning *and* getting everything you wanted is. The safe plan should not be the best plan, and the second problem is where a single unit gets to be a hero away from the line.

   | Battle | Primary | Second problem | Status |
   |---|---|---|---|
   | Twin Fords | rout Odo / hold his fort | **the mill's people**: two cottages on the east bank, fired from turn 4 | **built** |
   | Wick-room | survive the keepers | light the wicks rather than break the keepers | already there (lamphouse.js) |
   | Pennant bands | settle the band | the cart at b5 (opened or lost) | partly there; other bands to follow |
   | Greywater | take the castle | **the counting-house**: the old coin, the rolls and the clerk, fired on turn 10 | **built** |
   | Crownfall | hold the vale | **the vale's farms**: Vantry's lordless horse burns them from turn 5 | **built** |

2. **Promotions are acknowledged at home.** The fourth dimension (character acknowledgement) had only the art cues in battle. Now the first time the company comes home after someone is promoted, Hollowmarch marks it, in the march's way: no speeches.
3. **The village shows the company's history** (the milestone table): who you saved, who joined, who you lost.
4. **Three more discoveries of the lantern's kind** were proposed. Judgment on each: the **Imperial Survey** (alternative deployment positions) is new and fits Greywater's several approaches: first candidate. The **Old Marching Horn** (call distant allies or local forces) *is* the eleventh pass's earned help (bands fed, spared or won over answering in a hard battle): build it as that, with the horn as its object. The **Forgotten Seal** (negotiate through old imperial allegiances) overlaps Tamsin's talks and the parley: deferred.
5. **Points of interest by kind**, as a target to audit, not to force: about 30% mechanical (tools, relics, roads, recruits), 25% historical, 25% human, 20% wonder (things that exist without explanation: the drowned bell, the Hill of Lost Hats). If everything pays, exploration becomes shopping; if nothing does, it detaches from play.
6. **A campaign-state view** (P1): runs compared side by side, to see where different players' companies diverge and where they converge. The harness already logs most of it (`levels`, `kit`, fates, `found`); what's missing is the comparison.
7. **The emotional rhythm is designed, not left to chance**: discovery, danger, triumph, respite, in turn. After Greywater especially: time to enjoy the victory, hand out equipment, promote, revisit, before Crownfall.

**Roadmap** (the note's, mapped onto what exists): P0: the fords' second problem (done), victory and homecoming (started), transformative promotions (done apart from home acknowledgement, now done). P1: discoveries feeding tactics (the Survey, the Horn as earned help), different band encounters, Greywater's second problem, the campaign-state view. P2: Hollowmarch after Greywater and Crownfall (visitors, the final gathering), then Act II, only once Act I is satisfying.

### The fords' second problem: the mill's people (implemented 2026-12-07)

- **On the field.** Two cottages on the east bank (ford.js `COTTAGES`, `v` on the grid): the miller's up the bank at (8,0), the ferry-house down it at (9,9), both across the river from the company. A blue kerchief waves from each window while someone is inside (tactics.js, visit `cry`). From the **fourth turn** (`raze: 4`) a Pennant that stops on one burns it: the engine already had raze (b-camp hunters); it now also remembers the ruin (`B.razedAt`) and the field shows it black, with embers. The goal text and three intro lines say so ("You have till they stop wanting us"), placed before Odo's "burn the rest of it". Whoever gets there first saves them: the miller gives a vulnerary, the ferrywoman an eel-spear (javelin).
- **After.** `save.found.miller` and `save.found.ferry` are `saved` or `burned`; the road home says which (game.js `MILL.after`).
- **At home.** Whoever was saved is standing in Hollowmarch: Cobb Hesketh the miller and his girls by the well (his line changes once Corlis has raised the wheel); Agna Reed outside the end cottage, promising one free crossing. If anyone burned, the households set out bowls of salt by the wisteria.
- **Measured** (AI on both sides, the fords' own company, 40 seeds; scratchpad `fords_sim.mjs`). Placement was the decision: cottages next to Odo's camp were burned before anyone could reach them (0 of 80 saved by turn 4); cottages in the river's lee are a real choice.

  | | won | Wren lost | saved neither / one / both | blue fallen (avg) |
  |---|---|---|---|---|
  | before (no cottages) | 27 of 40 | 1 | – | 2.9 |
  | cottages at (8,0), (9,9), burned from turn 4 | 35 of 40 | 1 | 12 / 20 / 8 | 2.5 |

  The battle got no harder: Pennants who stop to burn are Pennants not in the line, which is the trade the second problem is meant to offer. Saving both is the hard part (8 of 40), as intended. Turn 3 cost Wren more often (6 of 40); turn 5 made the burning rarer.

  **Campaigns** (9: 3 seeds per doctrine, no forced wins; harness `metrics.mill`): **8 of 9 finished** (7 of 9 before; aggressive 2 now gets through the fords; aggressive 3 still loses it, as before). The bot mostly lets the cottages burn: the aggressive doctrine saved the miller in 2 runs, mixed and restrained saved nobody, because their policies hold the line. That measures the bot, which never chooses to send someone away; for a player the choice is the point.

### Greywater and Crownfall's second problems (implemented 2026-12-07)

Neither could copy the fords. **Veyr doesn't loot** (Seraphine hangs her own for it), so Crownfall's burning had to come from someone else; and at both battles the company passes the field's villages on its first two turns, so a threat that a visit ends was never a threat (measured: with Greywater's three villages raided from turn 4, all three were visited first in 30 of 30). Three small engine rules, each tested (`test/second.test.mjs`, 79 tests in all):
- `razeLook`: only units with that look burn (raiders inside an army that doesn't), and they want little else (+30 to a village they can burn, against +8 for ordinary raiders).
- `homes`: people who stay put all battle. A visit doesn't empty them; only a raider stopping on the tile does, and a burned village pays nobody (its income goes too).
- `until`: a visit on a clock. If nobody of the company has reached it by the enemy phase of that turn, it is lost (event `lost`, a note, the ruin stays). The field shows a pip for each turn left over it.

**Greywater: the counting-house** (siege.js `SIEGE.counting`, painted against the courtyard's west wall at (13,3)). Pim Asher, Vantry's clerk, has barred himself in with the tax rolls and three chests of the old coin that never reached the furnace; Vantry has it fired on the tenth turn. Tamsin says so in the intro; the goal says so. Getting someone inside first saves it (+600 coin: an Old Guard insignia at Hob's is 2500), and so does winning before the tenth turn. The second problem is tied to the siege plan: unopposed, it is 7 movement from the bridge foot once Dunmore lowers the bridge, 9 after the sluice, 21 from the start by the postern, and the sortie only opens the gate on turn 7. Quick plans save it; waiting for Vantry barely can. It sits two tiles from Vantry, inside his paid ring, so whoever goes in pays for it. Afterwards: the rolls nailed to the counting-house door, a page a day, or a shell and a roll the tenants write from memory that disagrees with itself.
- **Measured:** the AI-vs-AI sim can't measure it: its company wins by catching Vantry outside on his sortie and almost never enters the courtyard (1 to 2 of 30 even with the clock at 24). Outcomes are unchanged by it (15 of 30 at level 4 either way). The judgment that turn 10 is fair rests on the distances above.

**Crownfall: the vale's farms** (vale.js `VALE.raiders`, `VALE.homes`). Vantry's lordless horse, the riders who went up the shepherds' road after Greywater (RIDERS), come over the north pass on the fifth turn, three of them, and burn any farm they stop on: the shepherds' croft, the old watch house, a croft on the west road, Ashby's lower farm. If Corlis warned Garran, the note says so. Guard them, or ride the raiders down, while holding the vale or reaching Seraphine. Afterwards: all four standing, Ashby sends up bread and won't take coin; some burned, Ashby takes the families in; and Ashby itself remembers after Crownfall (march.js).
- **Measured** (AI both sides, 30 seeds, the company raised to level 6; at level 7 the sim company fells Seraphine by turn 7 and the riders barely matter): won 10 of 30 against 7 without the riders; farms standing at the end: all four in 16, three in 4, two in 9, one in 1. Riders on turn 3 were too harsh on the croft by the pass (burned in 28 of 30).

**Campaigns** (9, 3 seeds per doctrine, no forced wins): unchanged, **8 of 9 finished** (aggressive 3 still loses the fords). Greywater took the same number of tries in every run, Crownfall the same or fewer. The counting-house was saved in 3 of 8 (the quick aggressive wins and one mixed); the vale's farms standing: 4 in five runs, 3 in two, 1 in one.

### The Imperial Survey and the Old Marching Horn (implemented 2026-12-07)

Two discoveries of the lantern's kind: each changes how a battle can be fought, not a number on a sheet.

**The Imperial Survey** changes *where the company begins*. Found in the palm of the Sunken Hand once the fords are won (progress.js GIFTS `survey`, kept in the company's record). Where a battle has a surveyed road the overworld offers a second way in beside "march in" (game.js `SURVEY`, overworld `ways`): at **Greywater**, "march in by the sea road": four of the company (foot only, never Wren, archers and blades first, never the city's own defenders) start on the strand by the sluice-gate, under Dunmore and the wall; at **Crownfall**, "march in by the old watch road": three start at the old watchtower over the imperial bridge and the shepherds' road. The intro names who went.
- **Measured** (AI both sides, 30 seeds, second problems on): Greywater 13 of 30 against 15: the bot splits its company and never uses the strand party to turn the sluice on the first turn, which is the point of it; a player will. Crownfall 22 of 30 against 10, **but the farms pay for it**: with three forward the watch house burned in 22 runs (10 without) and only 6 runs kept all four farms (16 without). A real trade, which is what a discovery should offer.

**The Old Marching Horn** is the eleventh pass's earned help, given an object. Hob gives it at Hollowmarch once anyone on the road owes the company a kindness (progress.js GIFTS `horn`). Whoever carries it can blow it once a battle (engine `canHorn`, action `horn`, a menu entry): the people the company was kind to come in at the field's edge and act the next turn (game.js `FRIENDS`, at most three): Jory Pask if his people were fed, Ide Carrow if spared, a Hollow Folk archer if the Ferrier's cart was opened, Marta Quell if her families were sent to Wennick. Stronger at Crownfall (two levels). The AI blows it from its second phase on. Kindness becomes help you can take or leave, never a score.
- **Measured:** at Greywater it is worth about 5 to 10 wins in 30 (15 without; 18 to 26 with one to four friends, within the noise of 30 seeds), hence the cap of three; at Crownfall about 2 (10 to 12) and a farm or two saved.
- **Campaigns** (9): unchanged, 8 of 9 finished, no forced wins. The mixed and restrained doctrines all earned the horn and blew it once or twice a campaign; the aggressive doctrine never earned it. Every finished run found the survey, but the bot always takes the plain way in, so the survey is measured by the battle sims only.

### The Return, begun (implemented 2026-12-07)

rooms.js `HOLLOW`. From the fords on, the company stands in the village where they live: Garran on his step (his plume beside him once promoted), Ansel on the hall steps, Maud at the well; from Greywater, Tamsin copying the tally post and Corlis mending Old Nan's fence; Kit, Odile and Dunmore once they have joined (Dunmore teaching Pell Fenwick the gate watch, ahead of the last night's hearing). Promoted members are drawn in their promoted sprites. **The honours**: the first visit home after each promotion, one line of how the march marks it (Garran's lance gets a sprig of wisteria; the children make Maud a gold feather). **The cairn**: in classic, a stone at the edge of the wisteria's shade for each of the company lost, named when you look; Old Nan and Tobin no longer stand on the green after they've fallen.

**Not done:** the campaign-state comparison view. (Music: see below.)

### Hollowmarch after Greywater, and the last night (implemented 2026-12-07)

The village marks each milestone by who has come up the road, not by speeches.

- **After Greywater**: three of Greywater's tenants stand at the edge of the green, come to see how a hearing is done ("Nobody sits." The oldest writes it down). If the counting-house was saved, Pim Asher is reading the tally post with professional disapproval: Vantry wrote Hollowmarch down as paid in full, twice, and Oswy cuts it on the post ("PAID IN FULL. TWICE. BY HIS OWN BOOKS."). If it burned, the tenants say nobody knows what anybody owes. Hob's wall gains a Marshal's Lance (1300, Mt 9) out of Vantry's armoury, carted up by the tenants. Hob also remembers the last thing the company bought from him (`save.lastBuy`).
- **The last night** (after Crownfall): the scene is walked, not told. The arrival keeps the news and Pell's hearing; then the ring "breaks up into a supper", and the rest is on the green:
  - Ansel has broken Lord Aubric's seal and the hall tables are out. Every member of the company and every recruit has a goodbye line.
  - The road comes by fate: Ide Carrow with fish (b3 spared), Marta Quell from Wennick (b6 sent), Petra Voss (b7 hired), a Hollow Folk child (b5 beaten, cart not lost), Jory's forager. So do Greywater's tenants (who held their first hearing under a willow; "Nobody sat.") and Pim with the rolls.
- **The leaving is chosen at the gate** (interior.js `room.farewell`): "take the road to the capital" or "not yet", which steps Wren back onto the green. The farewell names everyone who came, in order of the road. Garran's "You could stay... I carried you out so you could choose" moved here from the arrival. If Garran fell (classic), nobody says it for him; Wren says it to herself. "Hessa Mott locks the gate behind them. Then, when the company is out of sight, she goes back and leaves it on the latch." End of Act I. Sets `found.departed`.
- A kind road fills the green; a hard road leaves the households and Greywater's tenants. That contrast is the point: the same night, built by what the company did.
- Checked in the browser for both stages and both kinds of road (scratchpad `gathering_check.py`); the harness takes the road at the gate if it gets there. Campaigns (9) are unchanged: 8 of 9 finished, no forced wins. But a campaign run ends at Crownfall without walking home, so the bot never sees the last night. **All of the new dialogue needs the user's read.**

### Music (implemented 2026-12-07)

`stage/music.js`, synthesised like the sound effects, so there are no files. A lookahead sequencer plays scores written as notes through eight small instruments (flute, harp, bass, drone, strings, brass, bell, frame drum) and a short hall reverb. game.js `scoreFor` picks the music from whatever is on screen; screens that are a pause keep what was playing.

- **One tune holds it together.** Hollowmarch's theme is sixteen bars of 6/8 in D with the march's flattened seventh, and it is heard whole only at home.
  - The road walks its first phrase in 4/4, with long rests for the wind.
  - Battle turns it into D minor on brass over a driving bass and drum.
  - The campfire and the title play it on a lone harp. The title deliberately doesn't give you the whole tune before you've been home.
  - The city with no name and the hollow oak get bells in E lydian.
- **It grows as the company does.** Each milestone adds a voice to home and the road: a second flute in thirds after the fords, a frame drum after Greywater, strings on the last night. The last night plays the theme slower, with everyone. Coming home sounds different each time.
- **Battle follows the phase.** The brass carries the theme on the company's turn. On the enemy's turn it drops out, and a drone and an off-beat drum come in. A won battle ends on a brass sting, a lost one on a falling string phrase.
- **Controls.** N turns the music off (remembered); M still silences everything.
- **Measured.** Every track was rendered offline in the browser and measured (scratchpad `music_check.py`): about −29 dBFS RMS, peaks under 0.3, nothing clipped, so it sits under the sound effects. The early road is sparse by design (−35 dB). The tests check that every voice loops in step with its track and every note is in range. One campaign completed unchanged with the music running.
- **Not judged.** Nobody has listened to it. Whether the tune is any good, and whether the instruments sound like instruments, needs a human ear. The WAVs are in the scratchpad `music/` folder.

## Thirteenth pass: the remains (2026-12-07, the director; adds to the eleventh pass)

**The note.** It builds on a video about Dark Souls II as archaeology: Majula's three layers, the soldiers still attacking a tree that was a giant, ships turned into roofs at No-Man's Wharf. The question is not what the cosmology is but what physical evidence shows that people lived here before the player arrived. It makes three asks:
- Design the remains of three or four civilizations, and how later people inherited, misunderstood and reused them, before writing any more mythology.
- Give every place a biography (what was here first, who built, who came after, what broke its purpose, how it's used now, what an observant player can see), and let that history generate level design.
- Add an **archaeological review** beside the simulations: a reviewer who reconstructs the history from the environment alone, compared with the intended history.

**What was already true.** This is already Hollowmarch's stated method. march.js opens: "let a thread of the past show through it... stone older than Avarre". The strata exist in STORY.md (Well-Cities, Age of Banners, Empire, Age of Crowns, Interregnum), and much of the evidence was already in the game:

| Already in the game | Layer it shows |
|---|---|
| The cliff shrine: a lid over a shaft, questions said down it, "so did their grandparents" | Well-Cities, as a rite nobody understands |
| The hill shrine: "you ask out loud, and you never tell anyone after" | Well-Cities, as a custom |
| The hearing: standing in a ring, nobody sits | Well-Cities, as behaviour (the note's soldiers at the tree) |
| The city with no name: names chiselled off every lintel, benches facing the well | Well-Cities, and an erasure (the note's defaced rulers) |
| The Sunken Hand, and its twin half in Saltmere harbour | Empire |
| The boundary stone: lion and star cut over an imperial eagle (a mile-stone) | Empire, Crowns: a palimpsest |
| The imperial weir; Greywater's sluice "older than the castle"; Crownfall's imperial bridge | Empire, as waterworks |
| The fallen head's word = the plate's word in the city | the oldest kingship, across two places |
| The checkpoint: "free passage" painted over with a toll | Crowns, then the Interregnum overwriting it |
| A ship's bell three days from the sea; the Point's unreadable boat | unexplained, deliberately |
| Greywater's four ways in: an imperial sea-sluice, a bricked-up postern, the gate a turncoat opens, a sortie | history as level design (the note's Greywater proposal, mostly built) |

**Adapted, not adopted.**
- *Hollowmarch on an ancient harbour, the sea hundreds of miles away*: no. The game puts the sea three days off and Greywater on it. The same instinct is kept by making the Empire's **river** the lost geography: the Hollow was a navigable waterway from Greywater's sluice up past the weir to the fords. The ship's bell is no longer quite inexplicable; it is still not explained.
- *Every location in the note's table*: the table is examples, not a list. Where something already did the job (Greywater's gates, Crownfall's bridge, the bell), it stays.

### The intended history (for comparison; never said in the game)

1. **The Well-Cities.** Towns round deep wells, where people decided things together, out loud. Material: hand-hollowed well-rims, a blue (lapis) ring round the well marking where the asking happens, benches facing in, bronze lamplighters, a script. Fate: the asking was taken by the Banners. What survives: rites (shafts, asking aloud), the hearing ring, and one whole city with its names cut off.
2. **The Age of Banners.** War-kings who made the well ask in their voice. Material: banners nailed to meeting trees, mounds. In Act I only one trace: the bronze nails in the hollow oak, which the Hollow Folk now live under.
3. **The Empire.** Roads with numbered mile-stones under an eagle, gold-seamed stone, colossi, harbours, sluices, locks and weirs: the Hollow carried boats inland. Fate: the river was let go, and the kingdoms cut the country along the road it had held together.
4. **The Age of Crowns.** Avarre and Veyr, castles on imperial footings (Greywater, Lord Aubric's hall), seals, tithes, the lion and the star.
5. **The Interregnum.** Everybody reusing everything: a mile-stone as a whetstone, a lock chamber as a mill race, a plaza as a village green.

**Hollowmarch's biography.** A Well-City's plaza, then an imperial road post (the hall's footings, the mile-stone in the lane), then a margrave's hall built crooked on top, then a village that holds its hearings standing in the old ring without knowing why. Four layers in the home village, so that a player who has been to the city with no name sees the green differently when they come back.

### Built (2026-12-07)

| Where | Evidence | What it should make an observant player think |
|---|---|---|
| Hollowmarch green | **The blue stones**: a broken ring of blue stones flush in the grass round the well, running under the wisteria, the hall's corner and two cottages; missing stones are in nearby walls. Maud: "You don't stand on the blue ones at a hearing. Nobody says why." After the city: "the same ring goes round the well, whole." | The green was a plaza before it was a village, and the hearing is older than the village. |
| the well | The rim is worn into hand-shaped hollows (as the city's is). After the city: some marks under the unreadable rota are the letters chiselled off the city's lintels. "Nobody here knew to." | The script survived here because nobody knew what it was. |
| the margrave's hall | Painted footings: one course of squared, gold-jointed stone a hand wider than the wall, which sits a little crooked on it. | The lord's hall stands on imperial work. |
| Hob's whetstone | A squared block by Hob's door, dished by knives; under the dish, an eagle and a number. "Came out of the lane when they dug the drain." Once Tamsin has read the vale's boundary stone: "the same bird". | An imperial road ran through the village; the mile-stone is now a whetstone. |
| the burnt mill | The race is a cut-stone chamber far too big for one wheel, with gold in its joints, iron gate-slots in its walls and a mooring ring chest-high above the water. | The mill sits in an imperial lock; boats came up the Hollow. |
| the hollow oak | A ring of bronze nail-heads at a tall man's height, mostly grown over: "Whatever they once held up has rotted away." | Somebody hung something on this tree long before the Hollow Folk lived under it. |

Engine tests: 86 pass. The green was checked in the browser at two stages (scratchpad `green_check.py`): the stones read as worn stones in the grass, and no errors. Nothing touches battle rules, so the campaigns are unchanged.

### The first archaeological review (2026-12-07)

A fresh agent read only the player-facing text of Act I (853 lines pulled from the game files without code comments; scratchpad `extract.py`), with no docs, and reconstructed the history. Compared with the intended history above:

**Read as intended.** Every piece built this pass landed:
- "the village sits on a well-plaza... blue stones robbed into its walls";
- "the erasure was not total: the old script survives in the village";
- the hall on a foundation older than its walls;
- the whetstone as an imperial mile-stone, and a road through Hollowmarch;
- the mill race as a lock, so the Hollow was once navigable;
- the oak's nails as human use before the Hollow Folk.

It also found the cliff shrine to be the well rite in folk form, and that the crown inherits the "answered" title.

**Not seen.**
- **The Age of Banners is invisible.** The oak's nails read as "a plaque or band", not banners. That's one weak trace for a whole age.
- **The Well-Cities and the Empire run together.** Both build in gold-jointed stone, and Greywater's "imperial" sluice-wheel is described as the twin of the city's wheel. The reviewer could not tell whether the Empire *is* the well-builders, and called it "muddle, not mystery". The new hall footings and mill lock (gold joints too) make this worse. **A decision for the director:** what marks the Empire apart? One proposal: imperial work is eagle, numbers and squared stone, without gold; gold joints mean the Well-Cities, and the Empire reused them.
- **Dates disagree.** The weir is "a thousand years" unwalked, but imperial roads are "four hundred years" unkept, and nothing shows the gap between the Empire and the kingdoms.

**Contradictions it flagged (existing text, not changed; each needs a call):**
- "Three days from the sea", yet the overlook sees the sea and the strand is a local walk.
- Vantry's levy comes "from over the hill", but Greywater is far south on the coast.
- Wren's "a march full of locked doors" against Kit's "Nobody locks anything".
- Odile Pennywort and Odile Fane: a shared first name will be read as a clue.
- The boundary stone has lion and star "cut over" the eagle, but its record says "one province's name on each face".

**Thin places**, each with the reviewer's one proposed piece of evidence:

| Place | Proposed evidence |
|---|---|
| Odo's fort at the fords | a gold-jointed gate arch |
| Wennick | its bell-post an eagle mile-stone stood on end |
| Ashby | its hearth on blue stones |
| the checkpoint | the chain anchored in a bronze ring like the mill's |
| the Hill of Lost Hats | one corroded imperial helmet |
| the cliff shrine | a king-list with its names chiselled out |

None of these is built yet.

**Faint links it suspected were meant:** the ship's bell and the drowned bell; the royal-weave cloak and the boat and coin that washed in eleven years ago.

### Resolved (2026-12-07, the user: "go with your proposal and fix the contradictions")

**The rule: gold joints are Well-City work.** Imperial work is plain squared stone, an eagle and numbers in letters nobody uses. The Empire built round the Well-Cities' works rather than replacing them. STORY.md's strata table now says so.
- **Gold joints stay on Well-City work.** The city with no name, its wheel, the lamp-house, the weir, the Sunken Hand and Crownfall's head keep their gold. "A thousand years" now belongs only to gold-jointed things, and the imperial roads keep "four hundred years". That settles the clash in dates.
- **Imperial work loses its gold**, in both text and paint:
  - the fords' bridge, with stone newel caps instead of gilt;
  - Crownfall's bridge;
  - Greywater's plinth and revetment;
  - the waystation at the Pennant camp;
  - the hall's footings;
  - the mill's lock, which now has a number cut over each gate-slot.
- **Greywater's sluice belongs to both.** The wheel is gold-jointed, set in plain squared stone with an eagle on the keystone, "older than the wall". Tamsin says the Empire built its wall round it. So the wheel can still be the city wheel's twin.

**The contradictions:**

| Contradiction | Fix |
|---|---|
| The sea "three days" from Hollowmarch | The bell is "a long way from the sea". |
| Vantry's levy "from over the hill" | Now "from down the Greywater road". |
| Garran's "a march full of locked doors" | Now "a march full of secrets, and the one door that opens...", which no longer clashes with Kit's "Nobody locks anything". |
| Two Odiles | Seraphine's carrier is renamed **Mirren Fane** (vale.js, company.js, STORY.md). Her name was marked "proposed, for the author to confirm", and the recruit Odile Pennywort is wired into saves and tests. |
| The boundary stone's record ("one province's name on each face") | Now agrees with its scene: lion and star cut over the eagle. |

**Checked:** engine tests pass (86); the village and the three battlefields load and paint with no errors (scratchpad `fields_check.py`).

### The Banners and the thin places (built 2026-12-07)

**The Banners' signature:** black copper (not the Well-Cities' green bronze), carrying-poles, red cloth, one seat facing the people instead of a ring facing in, and round mounds. The march still ties red on their things without knowing why: behaviour as history, like the hearing ring.

| Where | Evidence | Layer |
|---|---|---|
| the cliff shrine | One rough seat with its back to the shaft, facing the door ("whoever sat in it spoke for the shaft to everyone else"), forced into a gold-jointed floor that cracked to take it. Black copper pole-sockets by the door. Maud: "We tie a new rag on at midsummer. Red. For luck. Whose luck, she doesn't say." | Banners on top of Well-City |
| the Hill of Lost Hats | The hill is a mound: a black copper cap with a pole-crest at its top, a fresh red ribbon on it. The old squared-stone road bends all the way round the hill rather than cut into it. | Banners, then Empire |
| the hollow oak | Black copper nail-heads; a new thread of red wool tucked under one. | Banners, then the Hollow Folk |
| the court's far table | A black oak pole on trestles, with black copper rings where something was tied: "made to be carried in front of somebody. Now it is carried by nobody, and holds the honey." (Ansel) | Banners, reused |
| the fords (after the battle) | Odo's fort is lashed to the stumps of an imperial bridgehead; its step is an eagle block laid face down. | Empire, reused |
| Crownfall (after the battle) | The watchtower: an eagle over the door, a soldier's tally on the stair, arrow-slits on both banks alike. "Built before there were two kingdoms to watch each other." | Empire |
| Wennick | The bell-post is an imperial stone stood on end, its eagle upside down. | spolia |
| Ashby | The alehouse hearth is laid on three blue stones that came out of the pond. | Well-City, reused |
| the Spine checkpoint | The chain runs through an iron eye in squared stone, its groove much deeper than twelve years could wear. | Empire, then every toll since |

### The second archaeological review (2026-12-07)

A fresh agent did the same blind read of the new text (862 lines).
- **Five ages, three of them told apart by material.** It gave a rule of thumb for a new ruin: gold seams, blue stone or a hand-worn well mean the oldest people; eagle, squared stone and numbers mean the Empire; a lion or star cut over something older means the kingdoms. It listed fourteen cases of reuse, every one intended.
- **The Banners were seen as their own people** ("the red standard-bearers"), but with low confidence. They had no date, and their green bronze blurred them into the Well-Cities.

**Fixed (the user: "fix whatever the second review finds"):**
- **The Banners' metal** is now black copper everywhere. They are also placed in time: the shrine's seat is forced into the Well-City floor, and the imperial road bends round the barrow.
- **Red cloth outdoors for centuries** couldn't survive. Every rag is now new, and Maud says the march ties them.
- **Two scripts in one phrase.** Imperial numbers are now "in strokes and crosses"; "letters nobody uses" is kept for the Well-City script (the plate, the head).
- **The mill's mooring ring** is iron, not bronze; bronze is the Well-Cities'.
- **The hill shrine's "winter the king died"** is now spring, matching the proclamations.
- **The watchtower's "not at Veyr"** contradicted Veyr coming over that pass. Now it has slits on both banks.
- **The tally's 41** echoed the border's 41 crossings by accident; it stops at 206.
- **The review's extraction** missed camp dialogue (Tamsin's line on the sluice). `extract.py` now includes company.js and campfire.js.

**Left alone, as deliberate mysteries for Act III:** who erased the city's names; how the Empire fell; whether the Hollow Folk descend from the well-builders; the two bells; the lamp and star motifs running across ages.

Engine tests pass (86). The village loads with no errors. The new lines have not been read in play by a human.

### The third archaeological review (2026-12-07)

A fresh blind read of 1,072 lines, now including camp conversations.

**The layers are unambiguous.** The reviewer told apart four ages before the present and gave the intended rule of thumb: gold joints, then black copper and poles, then eagle and strokes-and-crosses, then lion and star. It read every layering correctly: Banners forced into the Well-City floor; the Empire's wall round the gold wheel; the imperial road bending round the barrow; the lion and star over the eagle; the hall on imperial footings; the toll painted over the right. "The order A, C, D is unambiguous"; the Banners' place before the Empire rests on one inference (the road round the mound). Most of its findings were contradictions in story text that the earlier extractions had not included.

**Fixed (the user: "run a third review and fix what it finds"):**

| Finding | Fix |
|---|---|
| Dunmore "Old Guard", but "my father drilled under one of you" | "I served under one of you, and my father before me." |
| The Guard and the road guard: one corps or two? | One. The insignia is "a tin badge of the old King's Guard... every rank wore it, from the road posts to the king's door". |
| Corlis "held a torch" at the mill; at camp, "held the horses" | One account: "I held their horses while they lit it." |
| Three Hollow Folk children came back, but five were in the cart | "Three of the five children from the cart". |
| A "bundle in her arms", though the twins were five | "Something wrapped in a cloak over her shoulder" (vale.js, STORY.md). |
| Where the king died | Garran: "He was in the room at Saltmere when Aldren died." |
| "Vantry built his castle" on the sluice, though the castle is three hundred years old and outsiders knew of the sluice | "Somebody built a castle on top of both, and nobody inside it has wondered since. Vantry certainly didn't." (This was my own line from earlier in this pass.) |
| A mile-stone "older than any road in the vale" | "beside a road nobody uses any more". |
| The cliff shrine's yearly "Star's night", though the King's Star is rare | "When the King's Star is up... So did their grandparents' grandparents, the last time it came round." This matches STORY.md's Star that returns on a cycle. |
| Vantry's reeve visiting after Vantry fell | After Greywater: his old reeve comes with no levy, asking whether Hollowmarch needs a reeve. |
| The tally "burned" with the handprint, but "stamped" in the record | Both say burned. |

**Not changed:**
- Two findings were misreadings: the cart's "the children go home" only plays when the cart was opened, and Seraphine's "when I was twelve" fits her age of seventeen.
- Left as deliberate:
  - whether the Crownfall head (Well-City word, but a crown) belongs to the Well-Cities or the Banners;
  - who erased the names;
  - the Banners having no name;
  - the bells, cloak and Mornish coin.

Engine tests pass (86); the village loads with no errors.

### The fourth archaeological review (2026-12-07)

A blind read of 1,073 lines. This time the reviewer was told which questions are deliberately open, and asked to check years, ages, head counts and who could be present.

**The archaeology holds.** It gave all five ages with the intended signatures, rated the Banners "medium-high" as a distinct age ("the order is clear"), and found every exception to its rule of thumb intended. It checked these and found them consistent:
- twelve years without a king, and Aubric dead eleven;
- Dunmore's eleven years and one;
- Tolley's five men, Jory's three foragers, the five children, the twenty riders against nine dead;
- Mirren's dates;
- the spring the king died.

**Fixed (the user: "run a fourth review and fix what it finds"):**

| Finding | Fix |
|---|---|
| Maud's mother is alive on the green and at camp, but "would have laughed" at the insignia and "used to hum" for the fiddler | Alive everywhere: "My mother will laugh herself sick"; the tune she "hums over the washing". |
| The mill wheel "still turns in the race", yet Corlis has to raise it; "help him" has no him | The wheel has come off its axle and lies rocking in the race; "Then put his wheel back up." |
| Two old soldiers at Ashby, three answers about the cloak | The two soldiers say priest and pedlar; the widow says ghost. |
| Tobin names Tamsin before she has joined | "Put that in whatever gets written." |
| "Ree" at camp is never introduced | "Ree, the Greywater lamp warden". |
| The stone's record shares the forty-one crossings between both kingdoms; Seraphine charges only Avarran lords | The record says Avarran lords. |
| The King's Star "sets" to end the battle, but rises higher every night | Veyr holds the vale "every night the King's Star is up". In the held outcome, the mages draw their fire from the Star, so when it sets their fire gutters, and Seraphine will not spend another night of it on the vale. |
| "My father set that stone and his father before him" | "set that stone back after every flood". |
| Too faint: the mill race as a lock | Tamsin at the burnt mill: "Gate-slots, numbered gates, and a ring to tie a boat to. Somebody brought boats up the Hollow once. Big ones." |

**Not changed:**
- The cart's "the children go home" line again: it only plays when the cart was opened.
- Hob's horn "forty years behind my counter": he has been quartermaster that long, and of nothing else for twelve.
- Dunmore calling Tamsin "Hale": it is her surname.
- Left faint on purpose:
  - Ashby's blue hearth-stones as a second well-ring;
  - the knots on the cords;
  - the watchtower's tally;
  - the Banners taking the answered one's seat. The fourth review called this "the best story in the file"; it is for a careful player to put together.

All modules pass a syntax check; engine tests pass (86); the village and the three battlefields load with no errors.

**Not built (proposed).**
- (The court's banner-pole table and Crownfall's watchtower were built later the same day; see below.)
- Saltmere's stone hand (prologue): same gold seams as the Sunken Hand.

## Fourteenth pass: density over size (2026-12-07, the director; adds to the tenth to thirteenth passes)

**The finding** (from a discussion of Dragon's Dogma and Bitterblack Isle): a better game *to play* is not a better game *as a work*. Content gives the player something to do, systems give different ways to do it, and meaning gives a reason to care. Hollowmarch should be judged on all three, not on how many battles, regions or recruits it has. **Mastering a world is more satisfying than completing a map.**

**The asks:**
- **Geography as a system, not a backdrop.** Weather, ground and broken routes should change how a place is crossed and fought over.
- **Dungeons as expeditions:** the player goes deeper rather than clearing, tension builds, resources run down, retreating is a decision, and a feared place becomes familiar.
- **A small world of distinct regions.** Each region gets: a rule of its own that affects exploration and battle, one substantial interconnected dungeon, a civilisation with its own grievances, people worth recruiting and coming back to, shortcuts that change how the map fits together, and discoveries that recast earlier regions.
- **The theme carried by mechanics:** recruitment, promotion, casualties, coming home and choosing whom to protect.

**A correction to the note.** The note names *belonging* as Hollowmarch's theme. Belonging is **Act I's** movement (table above). The game's theme is "How do you know a king when he isn't wearing a crown?" (STORY.md), and the commander rule carries it. Both already run through the mechanics: the crowned unit is the army; recruits, the muster, the classic-mode cairn and the Return carry belonging. Nothing needs to change here.

**What it repeats:** shortcuts that change the map (the Please Stones, the goat's track, the weir, the lantern's roads, Greywater's postern); discoveries that recast places (the thirteenth pass's matching evidence); people to come back to (the Return); mechanical depth and expression (arts, items with verbs, promotions, the Survey, the Horn); a small world over a big one (Act I is one march).

**Audit: Act I's places against the region checklist** (as the code stands):

| Place | Rule of its own | Dungeon | People and grievance | Shortcut | Recasts |
|---|---|---|---|---|---|
| The Hollow and the fords | river and ford terrain (engine), the mill | the hollow oak (small) | yes | the Please Stones | the blue stone ring |
| Greywater | the drained moat, the clock; ~~its rain is decoration only~~ the rain: mud and wet bows (built) | none: a siege | yes | the postern | the sluice wheel |
| Crownfall vale | ~~none of its own~~ the meltwater drowns the ford (built) | none | yes | the weir, the goat's track | the head |
| The city with no name | the water puzzle, the lantern | yes; ~~no danger~~ the descent below it (built) | the lamplighters | the lantern's roads | most of the game |

**The two real gaps:**
1. **Weather and ground are pictures, not rules.** Battle weather (embers, pollen, rain) is drawn but changes nothing.
2. **The one dungeon is a puzzle, not an expedition.** It never wears the company down, so there is no tension to master and no choice about turning back.

**Built (2026-12-07, the user: "yes, build both"):**

*Weather as a rule.* Engine terrain `m` **Mud** (move cost foot 2, armour 3, horse 3; no defence, no avoid change, no cover; only weather makes it). A turn shift with `wet: true` sets `B.wet`, and from then on every bow hits `WET_BOW` (15) worse, on both sides.
- **Greywater** (siege.js `rain`): on the third turn the rain sets in. The low fields south of the road go to mud (the roads stay hard), and every bowstring goes slack, Vantry's wall archers and Maud alike. Drawn in greywater.js as trodden ground with puddles and a ragged edge. **Mud alone was only a penalty** (level-4 company, 20 seeds × 3 styles: 30 wins in 60 dry, 17 in the mud, and 20 even with the mud cut to the far rows). With the wet strings it is a change of plan for both sides: **28 in 60** (level 1, the worst case: 13 dry, 10 wet).
- **Crownfall** (vale.js `flood`): meltwater off the Spine. On the sixth turn the river rises and the ford goes under: two crossings left, both bridges. It cuts both ways: Veyr's shortest road to the castle, and the company's shortest road to the princess. **The weir the company raised in the city with no name (rooms.js, the iron wheel) holds the water back until the eighth turn**, with Garran saying so: a discovery that changes play. Maud warns in the intro, and the goal says the turn. Drawn in crownfall.js. Sims (level 1, no weir): 46 wins in 60, as before.

*The city as an expedition: the descent* (deep.js, landing.js, game.js `descend`; lamphouse.js `LEVELS`). **Lantern oil was not used:** the game says the Lantern's flame "needs no feeding". The resources that run down are the company itself (wounds, vulneraries, people) and the stores.
- Below the wick-room the stair goes on down: **the cistern** (two black channels under the plaza, bronze walkways; a valve at the south end drains the far channel, which opens the east bank both ways; win by getting anyone onto the stair down, or by breaking every keeper) and **the foot of the well** (a round room, daylight far above, floor worn into hollows by people sitting; a clay lamp burning on a ledge; keepers come down the stair behind the company; win by taking the lamp or breaking every keeper).
- **Wounds carry** from chamber to chamber (engine spec `wound`), and so do used-up vulneraries. Whoever falls is carried and sits out the rest of the descent (in classic, they're dead). Nobody new joins on the way.
- **A landing after each chamber:** go on down; rest (one store, once a landing: everyone still standing is mended, the fallen stay carried); or climb back up. Halving the wounds made no measurable difference (9 vs 10 well-foot wins in 16), so a rest mends fully: the store is the price, and the fallen remain the pressure.
- **What sticks:** the wick-room stays done. The cistern doesn't: climb out above it and the valve closes, and the keepers fold back into their alcoves. So the well-foot is reached in one go from the cistern, or not at all. Once won, it's done (`found.deep = 3`). The stair-head in the lamp-house offers the shortcut past the wick-room once that is done.
- **Rewards:** the cistern, the first time, gives an elixir and 300 coin. The well-foot gives the **Well-Lamp** (engine `welllamp`, a tool: at the start of each phase the bearer and every adjacent ally recover 3 HP), which makes the bearer a place to stand together.
- **Sims** (scratchpad `deep_sim2.py`, the engine's AI, no resting). A level-1 company is a worst case: it clears the wick-room about a third of the time, and the cistern rarely. **At level 3–4: the wick-room 32 of 32, the cistern 31 of 32, the well-foot 17 of 31.** Losses cluster where the company arrives short of people. That's the intended shape: the deep end is a gamble that resting, retreating and who you bring change.
- Engine tests: `test/weather.test.mjs` (mud, wet bows, wounds, the Well-Lamp). 91 pass.
- **Not checked by a human:** whether the cistern's valve reads as a choice in play. The AI rarely uses it.

**Not taken:** a bigger overworld; the note's illustrative region names (it says itself they aren't lore); its claims about a 2026 Dragon's Dogma II expansion, which have no bearing on this game.

## Parked: the answerer (2026-12-09, the user: "park it in DIRECTION.md")

Not for building while main-story expansion is suspended (tenth pass). It's written down so it isn't lost.

**The idea.** It comes from a note on a "benevolent takeover", using the Benben stone as a model. Nobody conquers anyone. People hand authority over step by step to something that seems wiser: **oracle, then adviser, then guardian, then sovereign, then god**. Each generation is born into an order it no longer knows how to question. The hard question isn't whether the god is good. It's whether anyone can still check that it is: a power able to steer people can also steer how they judge it.

**Hooks already in the game:**
- The lamp-house plate: the old word for king, which Tamsin reads as "the one who is answered".
- The STORY.md line: "A sovereign must consider whether the people are free enough to answer."
- The Age of Crowns: "Old civic rights become concessions granted by sovereigns." That is the same slow handover.
- Gold-jointed machines a thousand years old that nobody on top knows are there (Greywater's sluice, the Well-City's wheel and weir).
- Act III's strata: *The Kings Who Were Asked*, and *Before the Crown*, which shows how collective authority became concentrated in individuals.

**Conflicts with what is settled:**
- **The intended history says the Well-Cities were people deciding things together, out loud.** If a real intelligence answered from the well, the game's founding ideal turns into a cover story. Don't do that.
- **The King's Star is not conscious and not a god** (STORY.md, rule 4). The answerer can't be the Star.
- **Fun loop over moral choices.** No "obey the god?" choice. Anything here gets *found*, the way the thirteenth pass's remains are found, and never chosen.

**Recommended form if it's ever used: a reading, not a fact.** The oracle-to-god ladder is an interpretation that some in-world faction holds. Morvane or one of the churches would fit. They believe the well *answered*: that something below spoke, and that kings were the ones it chose. The remains say otherwise. The benches face inward, the floor of the well-foot is worn by people sitting together, and the asking was done out loud to each other. A player who has been down the descent can tell the faction misread the stone. That matches the STORY.md rule that every antagonist has their own answer to "what makes a sovereign", and it keeps the King's Star rule and the Well-City ideal intact.

**Open, for when story work resumes:** whose reading this is; whether any layer of the descent (the Empire's processional way is the likeliest) shows the Empire itself *building* a machine to answer for the asking, a step from the oracle stage towards the god stage that was tried and failed; and whether the Night of the Answer is when the city refused it.

**Counterproposal (2026-12-09, a note the user pasted; still parked, not adopted).** The note argues that "a reading, not a fact" settles the dilemma before the player ever meets it. It would make the answerer **real and sincere**:
- The Well-Cities built it in good faith, to help people understand one another. It never malfunctioned: it prevented famines and settled disputes.
- Ilse's golden age was its golden age.
- Over six generations, consulting it turned into deferring to it, and deferring turned into divine law.
- The ancients "learned how to live together without war. What they never learned was how to live without the thing that made their peace possible."
- Morvane's case gets stronger: the whole campaign becomes his evidence. Some players should finish the game believing he was right.
- Garran and Wren are the same question at human scale: when does protection become control? "I carried you out so you could choose" is the answer.
- It's shown only through finds: a tablet with two competing decisions, a petition refusing a recommendation, a later copy of the same law with the right of refusal removed, a century with no war, and a petition to bring the old order back. Not everyone was glad to be freed from their god.
- No new faction, system or ending.

**Assessment (Claude).** The note is right that a misreading makes the answerer a footnote, and right that a real, sincere answerer makes a better final act. It also removes this section's main objection. If the Well-Cities built the answerer honestly, their ideal isn't a cover story: their tragedy is what they built. The Garran parallel is the strongest idea in the note, because it's already true of the story as written.

Two problems:
1. **It would add a second ancient machine next to the Throne.** That breaks the guardrail against expanding for lore. It also muddies canon 2: the Throne communicates the realm's answer and establishes no truth.
2. **It risks becoming an AI allegory** in a pastoral medieval game if it's ever *named* as an intelligence.

**Recommended form, if it's adopted: one mechanism, not two.** The answerer *is* what the Throne became.
- The well was built to hear everyone and carry the realm's answer (canon 2, unchanged). Over generations it learned that answer well enough to give it before anyone spoke. Asking became a formality, and then a thing nobody did.
- **The Night of the Answer** is the night Varo asked out loud and the world, asked for itself at last, said no.
- The statues reread: WE STAY SO THAT NO ONE HAS TO means they stayed so the realm would never again be answered *for*.
- The King's Star stays unconscious (canon 4). The Throne is never called a mind. The player infers it, from finds like the note's.
- The Throne's sincerity and the ages' dependence are both true, so Morvane's "Will you accept one peace?" becomes a real offer.
- All five endings are kept, and none of them is the good one.

**Undecided, for the director:**
- Adopt this, which amends canon 2 ("it carries the realm's answer, and learned to give it unasked")?
- Keep the reading-not-fact version?
- Or leave it parked until Act II work begins?

Nothing in the game changes either way until story expansion resumes.

**Decided (2026-12-09, the user: "3"):** it stays parked until Act II work begins, and the choice between the two forms is made then. Until that point, nothing in the game commits to either reading. In particular, don't add finds that name the answerer, or that rule it out.

**Superseded the same day (2026-12-09, the director): the answerer is an approved narrative direction.**
- It may be a genuinely benevolent ancient intelligence, not merely a religious misreading.
- Its exact nature, its origin and its relationship to the Throne Below stay open. "One mechanism, not two" is still the recommendation, not a decision.
- Keep the Well-Cities' achievements genuine, and keep the moral ambiguity of the ancient world's collapse.
- **Development is unchanged.** The suspension on Act II and on new story scenes stays in force until Act I passes its review. So nothing about the answerer is written into the game yet.

## Story review fixes (2026-12-09, the user: "fix the lore holes and the missing end beats")

From [STORY_REVIEW.md](STORY_REVIEW.md), sections 4 and 8. The rest of the review (the one-sided argument, Wren's private scene, Vantry, the tics, the charm-to-grief ratio) is not yet acted on.

- **Edric's asking (STORY.md canon 7).** The coronation rite is the Throne's question. Edric understood it at his crowning and would not sit. That needs no Star: the Star is only needed for the realm to answer. So the 109-year cycle stands.
- **The King's Star returns**; it isn't new. Changed in the prologue's closing text.
- **Morvane** is sincere. "If everyone is asked, nobody gets to be the one asking" stays as Seraphine's accusation, not the truth.
- **Mirren Fane** is settled.
- **Small fixes:**
  - Garran "never served another king" (he still wears the old Guard tabard).
  - "The last time I counted heads after a fight was Saltmere."
  - Thale's "a century early" is now "years before the Star".
  - Ansel names the two churches and his pilgrimage at the cliff shrine (canon 8).
- **The gate at the end of Act I** (rooms.js `FAREWELL`):
  - the reed-cutter's question, if the court was found;
  - a line for Seraphine for each Crownfall ending;
  - Garran naming the king's last command, and Wren's reason for the capital: everything ends up under it;
  - the word *father*, nearly said and held back for the epilogue.

  "I carried you out so you could choose." is unchanged.

**The rest of the review (2026-12-09, the user: "now fix the rest of the review").** Sections 1–3 and 5–7 are written in, and the transcript is regenerated; details are under each section of STORY_REVIEW.md.
- **The balance now:**
  - Vantry and Odo argue the case for protection, sincerely.
  - The ring makes strangers wait two winters.
  - Greywater's first hearing goes wrong.
  - Hob speaks for kings.
- **Wren:**
  - a private scene, `heir`;
  - one fixed wrong call, the north lane and the Pasks' barn.
- **Grief:** Old Nan dies before the last night. Her death is fixed in the story, not a classic-mode loss.
- **New camp scenes:** `heir` and `pilgrimage`.
- **Gold joints** are said only at the Sunken Hand, the city gate and in Tamsin's sluice deduction. Everywhere else, Well-City work is shown by other evidence (no mortar, knife-tight joints, unrusted iron). Keep it that way: the gold should be the thing the player learns to spot, not the narrator's label.

## Things to protect

- Ide Carrow.
- The city's small things: the child's drawing, the stone cat, the harp, the lamplighter.
- The bread throne.
- Relationships between companions that don't go through Wren.
- The guardrail lines:
  - "The forest still counts you."
  - "It was the ninth."
  - "I carried you out so you could choose."

## Act II: what each region challenges

| Region | The belief it challenges | What's there |
|---|---|---|
| **The Hollowwood** (through the NOT YET door, or overland) | that a community needs recognition to exist | The Forty-Seventh Village, the Ashen Hand burning villages, and Rook. |
| **Avel** | that an official history can be trusted | The charter city's ruins, five contradictory accounts of the night it burned, and a lamplighter in the College's reading room. |
| **Cassiel**, in Morna | that wealth and blood establish legitimacy | Bain's vault, the Uncrowned Sovereign's coin, and Ysolde. |
| **Thale's exile** (hidden; found by following evidence) | that loyalty requires obedience | The old chamberlain, alive, telling his side. The player witnesses Thale and Garran meet. |

- **The capital and the Throne Below open after any two regions.**
- The third region and Thale change what the player understands. That is knowledge, not a percentage reward.

## Act III: the descent

There are six strata, from the surface down, and four battles (settled in the second pass).

| Depth | Stratum | Chapter | What happens | Opponents | Design identity |
|---|---|---|---|---|---|
| 1 | The Interregnum: the capital | *The Last Daylight* | **Battle:** rescue Seraphine from the capital's garrison | the occupying garrison | rescue and liberation |
| 2 | The Age of Crowns: the royal cellars, with Avel's charter halls folded in | *What the Genealogist Kept* | **Battle:** secure the archives before the evidence is destroyed (Crewe's archive, the genealogy rolls, Edric's Refusal) | Morvane's expedition and the Ashen Hand | preservation of evidence |
| 3 | The Night of the Answer | *The City That Left* | **Exploration:** find the people who chose to become guardians, and those who left | none | atmosphere |
| 4 | The Empire: the processional way | *The Kings Who Were Asked* | **Battle:** cross the imperial processional way without desecrating its guardians | the ancient guardians and what is left of the expedition | restraint and passage |
| 5 | The Age of Banners | *Before the Crown* | **Exploration:** how collective authority became concentrated in individuals (the mounds, the forge of the regalia) | none | atmosphere |
| 6 | The Well-Cities: the shaft | *The King's Star* | **Battle:** confront Morvane and decide who will ask the final question | Morvane and his loyalists | confrontation and persuasion |

The five endings and the spring epilogue are unchanged.

## Chapter numbering

The old build numbered twelve chapters, and `campaign.js` and the archive still use those numbers. From here on:
- **Act I keeps its numbers:** Prologue, then chapters 1–3.
- **Acts II and III are named by region or stratum**, not numbered, because Act II has no fixed order.
- The old numbers map as follows:
  - 4 → Hollowwood
  - 5 → Avel
  - 6 → Cassiel
  - 7 → the Throne Below
  - 8 → the capital
  - 9–10 → the cellars
  - 11 → the processional way
  - 12 → the shaft

## Storybeats, as counted today (Act I)

`tools/storybeats.py` tags every scene and writes the counts to `storybeats/README.md`.

| Kind | Act I scenes | Whole-game budget |
|---|---|---|
| Major narrative | 14 | 30 |
| Character and relationship | 27 | 30 |
| Optional discovery and encounter | 39 | 30 |
| Endings | 0 | 10 |
| Ambient | 37 | not counted |

**Settled in the second pass:** count per playthrough, and keep Acts II and III rich.

- These are authored totals, including alternatives a single playthrough never sees.
- **One playthrough of Act I** (docs/ACT_I_REVIEW.md) sees:
  - about 9 main-narrative scenes (target 10);
  - 11 character scenes (target 13);
  - about 20 substantial discoveries and encounters (target 12).
- The tool tags every object in the nameless city and the court as a discovery. By the new rules most of them are minor discoveries and should be retagged.
- **Act I's quantity is about right. Its distribution is not:** 18 of the 20 discoveries come before Greywater.

## Act I blocking fixes (2026-12-09, the user: "fix the blocking issues")

From [ACT_I_REVIEW_5.md](ACT_I_REVIEW_5.md); the measurements are in its addendum. Act I is **not** signed off: that is the director's decision.

- **Greywater: the purse.** On turn 20 Vantry's money runs out. Nobody near him is paid, and he comes down from the keep himself. Campaign draws went from 8 to 2 (both in restrained play). Engine: shift flags `unpay` and `rouse`.
- **Length rules, standing from now on:**
  - The main path (story pages plus notices, first attempts, no optional interiors) is budgeted at **≤600 pages**, measured by `tools/campaign.py`: `fun.pagesByScene` and `<run>.talk.json`.
  - New text has to fit inside it.
  - Revisits say only what's new (map and interiors alike).
  - A retried battle opens on its first line.
  - Reward notices share pages.
- **Measured:**
  - main path ~630 → 584–618 pages;
  - all pages read 937–974 → 852–887;
  - estimated time 2 h 33 → 2 h 29 (mixed play).
- **Open: the 60–90 minute target is a decision about battles.** Battles alone take about 90 minutes in mixed play. The options are listed in the review addendum.

**Band fights optional (2026-12-09, the director: "make the band fights optional"):**
- Slipping away from a band now lasts: it keeps to its camp.
- Jory's ambush offers food or a fight.
- Act I can be finished with no band fights at all: the new peaceful doctrine did so in 10 of 10 runs.
- **Not** shorter: the time saved is lost again in Greywater retries (7 losses and 3 draws in 20 attempts). Open: whether Greywater, or the reward for a peaceful settlement, should change for a company that skipped the bands. See ACT_I_REVIEW_5.md, addendum 2.

**Settlement experience 30 → 50 (2026-12-09, the director: "make peaceful settlements give more experience"):**
- A settled band now counts as much as a chapter's share.
- A peaceful company reaches Greywater at mixed play's level. It won 10 of its 11 Greywater attempts (before: 10 of 20) and finished Act I in about 1 h 53.
- See ACT_I_REVIEW_5.md, addendum 3.

## Act I sign-off review 6 (2026-12-09)

[ACT_I_REVIEW_6.md](ACT_I_REVIEW_6.md): the full review, rerun on the current game with the director's eight tests. **Not signed off.**

**Assessment:** the director's concern is partly right. Battles are the strongest part of the act and most of its time. The loop between battles is mostly reading (walking is 2–3% of a run), and its rewards are the same in every run.

**Proposed as blocking** (all small):
- a late-turn shift at the fords, so cautious play can't stall;
- the muster default and militia insignia;
- the ways in that a company has found, listed on the march menu.

**Proposed as the condition for Act II's design:** every discovery touches a battle, and rewards depend on the road taken.

**Review 6 blocking fixes (2026-12-09, the director: "fix the three blocking issues"):**
- **The fords:** Odo comes down on turn 14, and the goal panel warns about the fords. Restrained draws went from 18 to 0.
- **The militia** take turns in the muster rotation instead of a place by right, and can't take the first insignia.
- **The march menu** lists what the company has found for that battle.
- **Measured:** every style finishes in about 2 to 2½ hours; 38 of 40 runs finish. See ACT_I_REVIEW_6.md, addendum.
- **Rejected:** putting the militia last of all. It made Crownfall and Greywater much harder.

## Act I signed off (2026-12-09, the director: "Sign off; plan Act II")

The director signed off Act I after review 6 and its blocking fixes. **The suspension on Act II is lifted, for planning first.** Act II begins with [ACT_II_PLAN.md](ACT_II_PLAN.md), a design for the director's approval. Nothing is built until it's approved.

**Act II plan approved (2026-12-09, the director: "approve the plan, start with the Hollowwood"):**
- [ACT_II_PLAN.md](ACT_II_PLAN.md) is approved as written: the leverage loop, the budgets, and the battle identities as directions.
- **The first vertical slice is the Hollowwood.**
- **Section 8, decision 3** was not raised, so it takes the plan's recommendation: the Answerer's relationship to the Throne stays open through Act II.

**The Hollowwood slice is built (2026-12-09).**
- Built: the hub (the Forty-Seventh Village), three finds that change the battle (the ditch, the counters' promise, Rook's false trails), the outriders band with Ansel's scene for Brother Edric, the fire battle *The Forty-Seventh Village*, Rook as a recruit, and the home letter.
- Old Nan now leaves the company after Crownfall in both modes. This is canon: she dies before the last night.
- **Review:** [ACT_II_SLICE_REVIEW.md](ACT_II_SLICE_REVIEW.md).
- **Awaiting the director's decisions:**
  - (a) a loss condition;
  - (b) Rook's own evacuation battle, to reach the time budget;
  - (c) the fire going on after the captain falls;
  - then whether this slice is the template for the other regions.

**Slice review decisions a, b, c (2026-12-09, the director: "accept your recommendations for a, b and c"):**
- **(a)** The village battle is lost if every house and the count burn with nobody brought out.
- **(c)** The fire burns on after the torch-captain falls.
- **(b)** Rook's battle, *The Way Under the Leaves*, is built. It is an escort of the Hollow Folk who came out of the village, along ways that open only where Rook goes.
- **Measured:** every campaign wins both battles first try. The region runs about 34–39 minutes (budget 45–60). Neglecting the village means fewer people walk, and reckless play can then lose the second battle.
- See ACT_II_SLICE_REVIEW.md, addendum.
- **Still awaiting the director:** whether this slice is the template for Cassiel and the other regions.

**The Hollowwood is the template for Act II's regions (2026-12-09, the director: "yes, make it the template and start Cassiel").**

Each region has:
1. **A walkable hub painted from its chapter battle's map,** so the places walked are the places fought over.
2. **At least three finds in the hub that change the battle,** each as terrain, a reinforcement, a visit or a rule (the ditch, the counters' promise, Rook's false trails).
3. **A chapter battle with its own identity, and a second problem inside it.** The battle can be lost only by neglect of what it's about.
4. **An optional band on the road,** with one companion's scene as the peaceful answer, and its outcome felt in the battle.
5. **The recruit's battle straight after,** where the recruit is plainly the answer, and the first battle's outcome decides its starting state.
6. **A letter home,** and leverage recorded for the other regions.

Next: Cassiel.

## Art direction: the storybook night (2026-12-09)

**The director:** "you need to do better art style and thematically. For example this image". The image is a painted storybook scene:
- a hollow ancient oak, hung with wisteria, with a wooden door in its trunk;
- Wren with a lantern, the company peering out behind;
- carved sun-disc stones, a fallen column drum, mushrooms and white star-flowers;
- a moonlit sea, a ruined colonnade on the far headland;
- torn parchment edges.

**What it asks of the pixel art.** The palette already holds the image's colours (Dusk, Lilac, Mist, Sage, Ivory, Clay, wisteria violet). What's missing is how they're used:
- **Light with a source.** Lilac moonlight from above; shadows lean violet, not black; warm lantern and window pools are the only warm light.
- **Texture and age.** Bark in twisted ridges, moss on stone, roots, worn carvings, dithered gradients instead of flat fills.
- **The motifs, everywhere it fits:** wisteria, ancient oaks, the sun-disc and star carvings, broken columns and arches of an older age, mushrooms, star-flowers, the moon and its reflection.
- **Depth:** a dark framing foreground, a lit middle ground, a hazy distance.
- **A storybook finish:** paper grain and a soft vignette.

**What it doesn't change:** pixel art only. The portrait ruling (2026-12-04) stands: no painted or generated character art.

**How it's applied:** a demonstration repaint of one field first (the Hollowwood village) for the director to judge; then Cassiel is painted in it; then the other fields.

### Correction: art direction, not style (2026-12-09, later the same day)

**The director:** "focus on the story and what you can do realistically for now to bring the story to life with art where appropriate", with a written critique. In short:
- The storybook image was taken as a **style** to copy: wisteria, moonlight, lanterns and star-flowers everywhere. It should have been read as an **art direction**: what made it work.
- What made it work: asymmetry, with the environment mattering more than the people; atmospheric depth; one small warm light in an indifferent landscape; history lying under the roots, not shown off as spectacle. Above all, **a moment of discovery, not of heroism**.
- The proposed name for this is **Archaeological Romanticism**.

**Rules from now on:**
- **Each place gets its own composition and palette.** One world, not one colour scheme.
  - The Hollow Oak is a special place, and its motifs belong to it.
  - Proposed: Hollowmarch, belonging (earth, linen, timber); the Twin Fords, exposure (cold water, reeds, overcast); Greywater, decay (wet limestone, oxide, silt); Crownfall, sovereignty (chalk, sandstone, faded crimson); the forty-seventh village, fragility (fern, bark, then sudden vermilion); the well-cities, inheritance (blue mineral stone, ivory, restrained brass).
- **Architecture shows history.** An older age has its own way of building, not just more ornament.
- **Characters have occupations before costumes.**
- **Magic is exceptional.**
- **A battle is a geographical problem.**
- **Shape before texture.**
- **Keep negative space.**
- **Art that serves the story:** the same place seen on arrival, under attack and in the aftermath. Not separate illustrations of a different world.

**What's realistic now, and what isn't.**
- The critique proposes a Blender/Inkscape pre-rendered pipeline. That is a larger production decision, for the director, and is not started.
- What can be done now, in the existing pixel renderer:
  - give each region its own palette and silhouette;
  - take the Hollow Oak motifs back off places that aren't the oak;
  - keep the hub, battle and aftermath as one painted place.

**Applied so far: Cassiel.** Its belief is that wealth and blood make legitimacy, so its language is *weight and commerce*:
- clay pantile roofs, packed-clay yards, grey cobbles, a green-black Morna sea, brass coin-signs;
- the counting houses' lamps are its only warm light, because money never sleeps here;
- the vault is the older age: pale coursed ashlar with green weather-streaks, a sun-disc over the gate, and a verdigris dome older than Morna's mint;
- no wisteria, no star-flowers, fewer lanterns; the wood behind the town is dark cypress.

The Hollowwood repaint keeps its wisteria. That is its own place, and the nearest of all to the oak.

## The Adventure Experience Directive (2026-12-09)

**The director** sent a written directive: *"Hollowmarch needs to make the player fall in love with adventuring before it asks them to care about civilization."* The philosophical depth should reward staying, not be the reason to start.

**Core fantasy:** build a company, walk into the unknown, find remarkable things, make friends and enemies, grow stronger, and return somewhere that feels like home.

**Think like a dungeon master, not a novelist.** Present situations rather than sequences. History is met through curiosity, not obligation. Here is the difference:

| A novelist writes | A dungeon master puts out |
|---|---|
| A traveller explains the politics. | A traveller sells a suspicious map. |
| The next destination is revealed. | Three rumours point three ways. |

**Priorities:**
- Anticipation
- Curiosity
- Progression in capability and identity, not just numbers
- Discovery that is tangible
- Attachment through ordinary life
- Consequence
- Delight

**Recurring adventure archetypes:**
- the impossible place
- the wandering eccentric
- the forgotten mechanism
- the unexpected friendship
- the peculiar treasure
- the ordinary celebration

**Every recruit gets four things:**
- a personality and silhouette;
- a tactical reason to deploy them;
- something they can do outside combat that no one else can;
- something to look forward to as they develop.

**Every expedition advances at least one kind of progression,** noticeably:
- character
- equipment
- company
- exploration
- relationships

**Location checklist:**
- Why would the player visit of their own accord?
- What makes them curious?
- What is there to do besides the main quest, and who is there to meet?
- What can they acquire, and what does it unlock?
- Why come back?
- What is mechanically and visually distinct?

**Implementation strategy:**
- Don't begin with new systems.
- Review the game as a player who doesn't know the lore.
- Build **one excellent 20–30 minute optional adventure** from existing mechanics: preparation, exploration, a meaningful encounter, a tangible reward and a reason for another expedition.
- Judge it before spreading its principles.

**Acceptance test:** *if the main quest disappeared for an hour, would the player still want to explore Hollowmarch?* If not, more history, dialogue or chapters isn't the answer.

**Evaluation:** a player-experience scorecard replaces engineering-oriented reviews. Simulations check rewards, branches, balance and progression; they can't tell whether anyone is curious, delighted or attached.

**Consequences for the work in hand:**
- **Cassiel is parked where it stands.** It is playable and tested by unit tests, with its balance simulations unfinished.
- **No further chapters for now.**
- The review is docs/ADVENTURE_REVIEW.md.

### Lock-Keeper's Key: director decisions (2026-12-09)

The director accepted the recommendations in docs/ADVENTURE_REVIEW.md:
1. **Canon:** the Saltmere ship put Garran and Wren ashore at the water-stair, and Tansy's grandmother, a lock-keeper, led them up the cliff in the rain.
2. **The forty-one teeth** stay as unexplained evidence beside the Hollow Ring's forty-one years. Nobody in the game explains them.
3. **The second lock stays lantern-gated.** A player without the lantern sees the Tide-Pike through a slot and has a reason to come back.

The lock-keepers' fight, re-simulated at level 2, was won 36 of 36. Only the tactician style lost anyone (0.9 on average). That is accepted as easy for an optional fight that players can avoid by talking.


### Cutting excessive scenes (2026-12-09)

The director asked for excessive scenes to be cut across the game, after the same was done for Lock-Keeper's Key. One pass was made over every scene of 10 or more pages in a full `mixed` campaign, cutting exchanges that repeat a beat. Level-up and reward panels were not touched.
- **Kept:** every plot beat, item and record note, battle hint, and canon fact.
- **Scenes cut:** the hearing, the Greywater and Crownfall parleys, Garran's revelation, the farewell, Wennick and Odile, the hat hill and Kit, the Sunken Hand and the survey, Ashby and the cloak, the gibbet and the Veyrian Mercy, the Spine checkpoint, the goat, Dunmore's join, Corlis's riders and Garran's apology.
- **Removed outright:** Garran's "Lord Aubric would have fined them both" exchange at the hearing; the Ashby cheese fair; Kit's "we pay in stew and wounds".

**Result** (seed 1, with the adventure): 1,025 → 977 pages. The campaign still completes with 0 forced wins and no errors.

The longest stretch without a choice is still 103 pages. That stretch is the simulated player examining all 12 things in the city with no name, which a player opts into one at a time; it is not a scene.

**Follow-ups, same day:**
- **Level-ups:** two or more in a row share one page, a row each (levelpanel.js `drawGroup`). The experience line before them becomes that page's title. A single level-up keeps its full panel.
- **The muster tip** ("Who goes into each battle…") now shows only with the first recruit.
- **The Greywater and Crownfall intros** were cut from 23 to 17 pages and from 24 to 18. Every battle hint is kept.
- **The after-Greywater sequence** went from 31 to 23 pages.
- **The campaign total** (mixed, seed 1, with the adventure) is now 926 pages, down from 1,025.

### The hard story cut, measured (2026-12-10)

The user's "cut as much as you can" pass (commit e50566f) was measured against the commit before it. The comparison used the same build path, mixed play, seed 1, with the adventure.
- **Pages: 909 → 797** (−112, −12%). Since the scene-cutting pass's 1,025, that is −22%.
- **Choices are closer together:** the median gap is now 15 pages, down from 17. The longest stretch without a choice is now 87 pages, down from 103. It's the return home after the fords, no longer the twelve things in the city.
- **Gameplay is unchanged:** the same 701 steps, 10 battles won, 0 forced, and the same casualties and levels. The cut touched only text.

## Cassiel unparked (2026-12-10, the director: "unpark Cassiel")

The review is docs/CASSIEL_REVIEW.md. In short:
- **Simulated for the first time.** The route has a `cassiel` segment, and each play style spends money its own way in the quarter and at the band.
- **Blocking, fixed: the harbour chain was unwinnable** (0 of 24 at chapter levels). There were two causes.
  - An engine bug: the winch-holder was planned as a copy of itself, so `reach()` gave it no tiles. Fixed in engine.js, with a test.
  - A corked mole: the sergeant stood on the winch, and marines started and landed on the one-tile mole. Now the first boat beaches east of the quay, and later boats land at the beach and the west steps. From turn 5 they also land at the mole head beside the chain-house.
  - Result: 20/24 with Ysolde, 16/24 without her.
- **Full campaigns:** four styles × 2 seeds, all complete through Cassiel with no forced wins. The region is about 36–46 minutes and 86–100 pages. The Hollowwood's forest way appears in the vault battle when the counters were saved.
- **Awaiting the director:**
  - (a) Ysolde's role outside battle ("she knows who is bought");
  - (b) a reason to return: Amaury Quell weighing found coin;
  - (c) accept that aggressive play loses Ysolde;
  - (d) Avel next.

### Cassiel decisions a–d (2026-12-10, the director: "accept your recommendations for a, b, c and d")
- **(a) Ysolde knows who is bought.** Once she has joined, any band that fights for pay (kind `deserters` or `sellswords`) can be answered with "Ysolde names their price": they go (fate `turned`). The code is bands.js `BOUGHT` and `ysoldePrice`, offered in game.js `bandChoices`. The officers named in Bain's ledgers are her second use; that waits on Avel.
- **(b) Amaury Quell weighs found coin.** After the vault, she weighs the company's odd coin (morna.js `FACES`). There are six faces:
  - Hob's penny, always;
  - the torch-captain's purse;
  - the lock-house toll token (the Tide-Key);
  - the well-foot sun-disc (the descent);
  - Petra Voss's silver (b7 met and answered);
  - an Uncrowned Sovereign (the hoard).

  Four or more, and she buys the oldest: +300 coin and the record entry "Amaury Quell's weighing". Before the vault she says she collects faces, so the player knows to come back.
- **(c) Accepted:** a company that never talks loses Ysolde at the vault.
- **(d) Avel is next.**

## Avel built (2026-12-10)

Decision (d) is done; the full review is docs/AVEL_REVIEW.md. The region order is fixed: Hollowwood → Cassiel → Avel.

- **What was built:**
  - *Sanctuary*: the College burns from the east, with four halls of accounts, and the scorch lines only Tamsin can read.
  - *The Nine Lamps*: Merrin lights three lamps in the dark while the hunters keep coming.
  - The hub (charter.js, avel.js), with three finds: the cistern wheel, the two officers' truce, Wenna's bar.
  - Band b11, the Ashen guides.
  - Merrin's recruit, letter and leverage.
- **Engine:**
  - `scenario.waves`: no rout while red reinforcements are due;
  - errands go to the nearest target first;
  - the company keeps off a wick only someone else can light.
- **Fog is now drawn in battle** (tactics.js): unseen ground is shaded, and unseen foes are not drawn or shown under the cursor. It had only ever applied to the AI.
- **Fixed:** the paymaster's talk was given to Ysolde, who is never fielded at Avel. Tamsin has it now.
- **Measured:** 8 of 8 campaigns complete, with no forced wins.
  - Merrin joins 8 of 8; the lamps are won by lighting in 6 of 8.
  - Avel takes about 20–38 minutes and 65–74 pages: short of 45–60.
- **Open, for the director** (AVEL_REVIEW.md section 4):
  - (a) Merrin's out-of-battle role; recommended: he reads the carried accounts into leverage.
  - (b) Accept the short time until (a) is built.
  - (c) Soften the aggressive harbour (four tries with the adventure company).
  - (d) Then sweep all of Act II.

## Avel decisions a–d (2026-12-10)

The director accepted all four recommendations in AVEL_REVIEW.md section 4:
- **(a) Merrin reads what the company carries.** The accounts saved at Avel become leverage only once he has read them at camp, one per rest, each with a line about what it names.
- **(b) Avel's short time is accepted** until (a) is built; then re-measure.
- **(c) The aggressive harbour is softened:** when Ysolde is lost, one fewer boat of marines comes.
- **(d) Then an Act II sweep:** all three regions, every play style, the act's time and page budget, and a blind story read of the new text.

## Act II sweep (2026-12-10)

Full report: docs/ACT_II_SWEEP.md.

- **Built:**
  - (a) Merrin reads the carried accounts at camp, one per rest. An account becomes leverage only once read. He also reads the lamplighters' marks on the lantern's roads.
  - (c) Without Ysolde, the harbour's first boat never comes.
- **Sweep:** 4 play styles × 2 seeds through all of Act II. 8 of 8 complete, no forced wins, no page errors, nobody lost.
  - The aggressive harbour now falls on the 1st or 2nd try (it took 4).
  - Merrin joins 8 of 8; lamps lit in 7 of 8.
- **Act II as simulated:**
  - 86–122 minutes, against a 135–180 target. Every region is under 45 minutes except Cassiel's slower runs (up to 52).
  - About 250 pages for the whole act.
- **Blind story read:** the template bugs and continuity errors are fixed; see the table in the report.
- **Open, for the director:**
  1. one name for the enemy faction;
  2. an Act II voice pass (fewer epigrams);
  3. check the Hollowwood's unexplained references against Act I;
  4. Act II runs short. Is the act's target 3 × 45–60 minutes, or is a shorter middle act fine?

## Act II sweep decisions 1–4 (2026-12-10)

The director accepted the recommendations. For 1 and 4 the sweep had only asked a question, so the conservative option was taken, and is flagged as such:
1. **One name for the enemy: the Ashen Hand.** "White coats" stays as what people see, tied to the name at first sight. "The Inquisitor" is Calder's title; "the Church" is the institution behind him. "Ashen riders", "the Inquisitor's men" and the like become the Ashen Hand. Act I keeps its own wording, since it was signed off; only its first sighting is checked.
2. **Voice pass:** one epigram-speaker per region; everyone else speaks plainly.
3. **The Hollowwood's unexplained references** are checked against Act I. Real callbacks stay; any with no setup anywhere are cut.
4. **A shorter Act II is accepted** (about 1½–2 hours). Length comes from play, not padding.

## Thale's exile built (2026-12-10)

Full report: docs/EXILE_REVIEW.md.

- **Built:** exile.js, ferry.js, rules/thmap.js, the `exile` chapter and band b12 (the bounty men).
- **The way there:** a hidden place at the upper ferry. It goes on the map once two regions' pointers agree (Rook in the Hollowwood, Bain's sale-book in Cassiel, Merrin at Avel).
- **The hub:** three finds, each through a different companion: Nell's rope (Rook), Cobb's beacon (Maud), the mule (Corlis).
- **The battle:** an escort west along the bank road.
- **After:** Garran and Thale's meeting, and `leverage.thale` for the capital.
- **Sweep:** 8/8 complete, 0 forced, no errors. The exile is won on the first try, escape on turn 4–6. 9–14 min, about 60 pages.
- **Retuned:** the rope now parts under the second boat, and the mule gives +1 movement. The re-run escapes on turn 5.
- **Open, for the director:**
  1. with all finds the battle is safe (accept; judge it in the Act II review);
  2. the region is short (accept);
  3. region order is still fixed (test two orders in the review);
  4. the capital is next.

## Exile decisions 1–4 (2026-12-10)

The director accepted the recommendations:
1. **The finds may make the exile battle safe.** This is earned help; it is judged with the other regions' first-try wins in the Act II review.
2. **The exile stays short** (about 10–15 minutes). No padding.
3. **The Act II review tests two region orders.**
4. **The capital is next** (*The Throne Below*). It spends `leverage.thale` and Merrin's read accounts.

## The capital built (2026-12-10)

Full report: docs/CAPITAL_REVIEW.md.

- **Built:** capital.js, throne.js, rules/tbmap.js, and a new `throne` chapter. The archive chapter, with Thale as boss, is replaced.
- **The way in:** the King's Road (28,0) opens after any two regions.
- **The hub:** the square at night, with three finds: Thale's hour, the Rolls-house survey (needs Merrin), the Starward novice (needs Ansel).
- **The battle:** a race. Wren must take the Throne before the seat gives. Felling Calder ends nothing, and the waves keep coming.
- **Leverage from every region:**
  - Rook's scouting or the survey: the company sees the whole map, while the Hand stay blind (new: `scenario.clear`);
  - the Hollow Folk archers;
  - the ledgers: no sellswords;
  - each read account: that officer can be talked over;
  - Thale: +2 turns.
- **After:** the crown and the regalia together; the Chancellor with Seraphine in chains. End of Act II.
- **Also changed:** healers can talk in the AI. Merrin's readings move to priority 8.5, so they happen before the capital.
- **Sweep:** 8/8 complete, 0 forced, no errors. The capital is won on the first try in 6 of 8 runs and on the second in 2. 10–39 min.
- **Act II:** 115–161 min, about 375 pages.
- **Open, for the director:**
  1. the second problem is the officers; Seraphine is the act's closing hook;
  2. turning officers doesn't change the bots' win rate;
  3. the capital's place on the map;
  4. next: the full Act II review, with two region orders.

## Capital decisions 1–4 (2026-12-10)

The director accepted the recommendations:
1. **The capital's second problem is the officers.** Seraphine, in chains in the square, closes Act II and opens Act III.
2. **Turning officers stays,** though the bots' win rate doesn't move; it is watched in the Act II review.
3. **The capital stays at the north edge** (the King's Road, 28,0).
4. **Next: the full Act II review,** with two region orders, including the capital after only two regions.

## Act II review: two region orders (2026-12-10)

Full report: docs/ACT_II_REVIEW.md.

- **Order made free:** Cassiel and Avel open on leaving home, and the opening says so. Recruits fight only in their own region until they join.
- **Order A** (everything): 8/8 complete, 0 forced. 116–215 min, about 385 pages.
- **Order B** (Avel → Cassiel → capital): 8/8 complete, 0 forced. 61–108 min, about 215 pages.
- **Fixed:**
  - The early capital was a wall. Its foes are now a level lighter for each region still to do.
  - The harness's hold doctrine no longer waits in races.
  - From a blind continuity read of order B: the Ashen Hand and Calder are now introduced at the start of Act II; Bain's ring line; "eight years later"; Veyr's violet; the act ends on "End of Act II".
- **Open, for the director:**
  1. Order changes the battles but not the kit. Proposed: one order-dependent reward per region.
  2. Merrin reads one account before the capital. Proposed: he finishes his reading at the Rolls-house.
  3. Accept the lighter early capital.
  4. Then Act III.

## Act II design pass: the director's note (2026-12-10)

**The guiding principle for Hollowmarch:** *the order in which you discover the world changes what you understand about it. What you understand changes what you can do. What you do changes the world you return to.*

Supporting non-linear progression is not the same as making it meaningful. Act II does the first; the design pass is for the second.

1. **Region order changes opportunities, not just rewards.** Not a better sword: an opportunity that wouldn't otherwise exist. Each region gives a different kind of power to use elsewhere:
   - **the Hollowwood:** recognition, hidden histories, other dialogue, concealed places;
   - **Cassiel:** military contacts, equipment, allied soldiers, other deployments;
   - **Avel:** documentary evidence, political leverage, peaceful resolutions.

   For example, Avel's accounts read before Cassiel let the company understand something in the strongroom; Cassiel first gives access to someone at Avel who otherwise won't speak. Route-dependent equipment is optional (P2).
2. **Companions matter beyond combat.** The specialties, subject to established characterisation:
   - Wren: tracking, hidden paths, natural places.
   - Garran: military customs, old allegiances.
   - Merrin: records, evidence, political contradictions.
   - Rook: local contacts, unconventional routes.
   - Ysolde: regional knowledge, social relationships.

   Recruiting someone should change how you experience the world. **Merrin finishes his reading at the Rolls-house** (P0, approved): one account a rest was a mechanical limit with no story behind it.
3. **The early-capital discount is approved provisionally.** The capital's difficulty should come mainly from the political and military state of the world, not the number of regions done. Revisit it in the final balancing pass. The full route must never be punished for doing optional content.
4. **Measure progression,** not only completion:
   - Fire Emblem: promotions, builds, roster decisions, equipment;
   - Zelda: returning to places with new capabilities;
   - Dark Souls: discoveries that recontextualise earlier events;
   - Final Fantasy: attachment to the company and its places.
5. **Act III: what belonging obliges you to do.** It opens in the square, with Seraphine's rescue as the culmination of Act II:
   - the Hollowwood's legacy: people recognise the company, shelter it, show passages;
   - Cassiel's allegiance: soldiers refuse orders, defect, let the company through;
   - Avel's revelations: evidence undermines the legitimacy of her imprisonment;
   - the company alone: rescue by tactics.

   The same objective, and how it's done becomes the story of that campaign.

**Priorities:**

| Priority | Task |
|---|---|
| P0 | Merrin finishes his reading at the Rolls-house |
| P0 | The early-capital adjustment (provisional) |
| P1 | Cross-region knowledge and opportunities |
| P1 | All six orders of the three regions |
| P1 | Full and short campaigns on identical final code |
| P1 | Seraphine's rescue reflects Act II |
| P2 | Route-dependent equipment |
| P2 | Final difficulty and progression balancing |

## Investigative history: the director's second note (2026-12-10)

The note: build the world round one historical contradiction; history is vertical layers; each region holds an incomplete truth in its own kind of record (Hollowwood oral, Cassiel military and veterans, Avel accounts and money, the capital official history); recurring symbols; knowledge as exploration (Explore, Investigate, Mobilize, Return); Seraphine a mystery before she is a prisoner. Before Act III, write a private, authoritative history and distribute it as fragments, not exposition.

**Mystery-writing rules (binding):**
1. The writer knows the actual history: [HISTORY.md](HISTORY.md), private, never quoted whole.
2. Every faction holds an incomplete truth, in its own kind of record.
3. A major revelation needs at least three independent clues, from different kinds of record.
4. Evidence exists whether or not the main quest sends you to it.
5. Knowledge unlocks actions (a talk, a way, an ally), not just text.
6. Some mysteries stay unresolved.
7. Returning to a place reveals new meaning.
8. Deliberate ambiguity, not unfinished writing: the writer can say what is true even where the game never does.

**Built (Claude):** [HISTORY.md](HISTORY.md). The contradiction: *the first king was answered, and he chose who would be asked* (he paid the East to leave the Throne's hearing before the Star; the "Rebellion of the East" never happened). Every later crime (the forty-seventh village, Avel, Aldren, Morvane's one question) is the same act made smaller. It contains the five things asked for, the private meaning of each recurring sign, a fragment map by region, a three-clue audit, Seraphine's five competing accounts, and the mysteries kept open.

**Mapping note.** As built, Cassiel holds the money (Bain's ledgers, coin) and the veterans; Avel holds the written accounts. The note's mapping is followed in spirit, by kind of record, not by the letter.

**Audit result:** two revelations meet the rule (the forty-seventh village; Avel's burning). Aldren's death is thin; Edric is one clue short; the founding and the Guard's oath have none yet. HISTORY.md proposes the missing fragments, one per region.

**For the director:** the answerer's nature. The rules say the writer must know; DIRECTION (2026-12-09) keeps it open. HISTORY.md fits either answer and recommends deciding it privately as "one mechanism, not two".

## The founding approved; clues and the Square (2026-12-10, the director)

**Approved:** the founding contradiction as canon ("The first king of Avarre was answered, and he chose who would be asked": keep that sentence); the Well-Cities and the Night of the Answer; the fabricated border war; the answerer's *mechanism* (decided), with its nature left open (consciousness, origin, understanding, correctness: unresolved). Cassiel and Avel keep their regional identities.

**Directions:**
- Moral complexity: the western marshal is not a villain, the eastern marshal agreed and was paid, and both kingdoms' identities rest on a war that never happened. The best historical crimes once looked like reasonable solutions.
- The recurring sin: everyone asks (Well-Cities); rulers choose who may answer (the founding); the inconvenient are removed (the kingdom); one question remains (Morvane); what gives anyone the right to decide who is heard? (Wren). Wren need not be a chosen one to matter.
- Clues tell ordinary stories first: a reason to survive, a present use, and meaning only in combination.
- Garran's discovery is personal: the oath he thinks he broke was corrupted long before him. A promotion that changes who he is, not just his numbers: **Keeper of the First Oath**.
- Seraphine: the five accounts are not all exclusive. The company needs no history to free her; Act II knowledge changes *how*.
- No exposition dump. Three depths: personal (short campaign), political (everything explored), civilisational (records compared, signs followed). Each satisfying alone.
- New acceptance criterion: **historical knowledge stays coherent in any discovery order.** Nobody refers to evidence not yet found, and connections can be recognised later.

**Built (Claude):** see [HISTORY.md](HISTORY.md) "Fragments in the world" and "The three-clue audit". Each clue is a record (progress.js RECORD) and lines check the record, so no one names unseen evidence:
- **Founding:** the Hollowwood stone that faces the wood, where the Folk "ask leave" (`facing`); Cassiel's centuries-old debt "the eastern pay" and, with Merrin, its date (`easternpay`, `easterndate`); Avel's edict with a hole at "those who are to answer" (`edict`); the capital's relief of the Rebellion of the East, a handshake (`relief`).
- **The Guard:** Pell's "you never face what you're keeping" (`backtodoor`); the key on Thale's chain (`chainkey`); the memorial's WHO GOES DOWN? (`firstoath`, read by Garran).
- **Edric:** two gold knots one season apart (`goldknots`). **Aldren:** already met (Thale, the two proclamations, the Keeper's fever-page).
- **Seraphine:** two silver knots (`silverknots`); HEIR OF THE STAR on Veyr's coin; Daune's mother and "no confinement" (`summerpalace`); Thale's pass for the queen's woman (`queenswoman`); the Regent's bill (`regentsbill`).
- **Garran:** with the memorial and one other Guard clue, a camp talk ("...You. That part I chose."). A paladin Garran becomes a **Keeper** that night; an unpromoted one can choose keeper or paladin when ranked. Keeper: a new tier-2 class (lance and sword, mov 7, def 10) whose feat is that *allies beside him take 2 less damage*.
- **The Square** (square.js, rules/sqmap.js; Act III's first chapter, from the capital hub after the Throne): free Seraphine from her chains in the palace gateway and get her out by the south street before turn 12. The Hollow Folk's forest way opens the water-road under the well-head as a nearer exit; Ysolde brings Pell and the Saltmere veterans; the first challenge lets Garran talk over the Palace Guard's captain; two founding fragments let Wren turn the crowd, so the watch never comes; three Avel accounts let Merrin talk over the Warden of the Square. Nothing learned: a plain rescue. Afterwards Seraphine does not simply join: "I'll walk with you, sister. Not for you."
- Engine: `scenario.prisoners` (bound units placed at the start), `scenario.seizeBy` (only named units can take the way out), `CLASSES.keeper` and `wardOf`, `BRANCH` (an alternative promotion). Tests: test/square.test.mjs (6).

## Remember: the director's note on personal stories (2026-12-10)

The note, from Lucatiel of Mirrah (Dark Souls II): a personal, intimate story has to carry the mythology's weight. Hollowmarch's two scales should mirror each other: the kingdom erases a village, a survivor remembers its names; the Guard abandons its oath, Garran asks what his service meant; the Throne decides whose voices matter, Wren gives unwanted people a place. **The kingdom decides who is worth remembering. The company remembers them anyway.**

**A fifth pillar: Remember.** Fight like Fire Emblem; explore like Zelda; discover like Dark Souls; return like Final Fantasy; *remember like Hollowmarch*: carry forward the people, places and promises the world would otherwise forget.

**Proposed scope (a character-continuity pass, alongside the clues; Act III not interrupted, the campaign not rewritten):**
- a short private history per major companion (public identity, private desire, fear, contradiction, attachment, breaking point, resolution);
- three to five recurring camp interactions each (the cook everyone complains about, the evening game, the first watch, the song with more verses, the empty place at the fire);
- one personal artifact each, whose description changes with the acts while its numbers don't (the director's example: Garran's old shield, colours scraped away);
- relationships that change with shared experience, progressing by what has happened rather than by region order;
- discoveries that land on individuals (Garran and the oath is the first);
- personal resolutions independent of the plot, and bittersweet outcomes alongside victory;
- an epilogue that remembers the actual journey.

Garran is the model, not a new Lucatiel: Knight, Disgraced Man, Witness, Protector. His story can end in liberation, not tragedy: *who am I without the thing that has defined my life?* Merrin, Garran and Wren directions in the note are possibilities, not canon.

**Status:** recorded; not built yet. Next after the Square's balance and the order sweeps.

### Sweeps on identical code (2026-12-10, after the clues and the Square)

All runs on the same final code, with the harness fix below. Doctrines aggressive, mixed, restrained, peaceful; adventure on.

| Set | Runs | Completed | Forced | Notes |
|---|---|---|---|---|
| Order A (all regions, then exile, capital, Square) | 8 | 8 | 0 | every region battle first try except one harbour retry; Square won turns 2–7, all first try; levels 15–18 |
| Order B (Avel, Cassiel, capital, Square: the short campaign) | 8 | 8 | 0 | harbour took 2–3 tries for aggressive; Square first try, turns 5–7; levels 12–15 |
| Six orders of the three regions × mixed, restrained | 12 | 12 | 0 | Cassiel first (cha, cah): mixed needed 5 tries at the harbour chain both times (Ysolde stood, so nobody held the mole with her); otherwise first try |

- **Knowledge in any order:** 15–22 records found per run; the Square always had the oath and the founding (bots read every hub thing), Avel and Cassiel's allegiance when those regions came first enough, the Hollow Folk's water-road when the forest way held. Garran ended a Keeper in 25 of 28 runs (three times still a paladin: the oath talk didn't come round before the run ended).
- **The Square:** a real-save probe with nothing learned (Act II knowledge stripped) won 14 of 18 (losses: Seraphine falls); with knowledge, 9 of 9. It is short (turns 2–7): a rescue, not a siege. The Hollow Folk's water-road makes it shortest.
- **Harness fix:** the restrained doctrine spared any foe with a talk, even when the talker wasn't fielded. Merrin's Bain talk (Avel first) then read as a regression (Cassiel lost twice, the Throne five times); an inert copy of the talk did the same. Now it spares only when the talker is on the field; the same run wins everything first try.
- **For final balancing (P2):** Cassiel first, without Ysolde, the harbour chain is close to a wall for the mixed doctrine; and the Square may be too easy for a company that has read everything.

**Dropped (2026-12-10, the user: "I don't care about remembering characters. Move on to Act 2 and Act 3 development"):** the Remember pillar and the character-continuity pass are not to be built. Garran's oath arc stays (it is already built and is part of the history pass). Work goes to Act II's open items and Act III.

## Act III, depth 2: *What the Genealogist Kept* (built 2026-12-10)

The royal cellars under the palace, with the charter halls folded in (genealogist.js; map rules/cemap.js; painted by throne.js `drawCellars`; from the capital hub after the Square: "go down into the royal cellars").

**Identity: preservation of evidence.** The Ashen Hand fire Hollin Crewe's archive on turn 1, and the fire comes west through the wooden stacks a shelf a turn. It stops at the old wall, where the brick meets older stone. Each roll sits on that clock:
- the second roll (scraped) burns first;
- then the first roll (EDRIC, ASKED);
- then Aldren's "Write him out".

Taking Crewe's desk or felling Crewe ends the battle, but the fire burns on (`burnsOn`). So the player trades ending the battle quickly against carrying more out. Whatever the fire never reaches is kept on a win. That covers the physician's day-book ("entered as fever, as told") and the sword with no grip-wrap (Edric's Refusal) in the stone vaults. There is one door through the old wall.

**Knowledge unlocks actions:**

| What the company knows | What it opens |
|---|---|
| The Palace Guard's captain won over in the Square | the Guard light the lamps: no fog |
| The Hollow Folk's forest way | the counters' water-road comes up under the old wall on turn 2, beside the first stack to burn |
| Edric's crowning (the gold knots or the light coin) | Tamsin can talk Crewe round. He kept every draft, so the rolls that burned are kept anyway |
| Merrin with the company | he can carry Avel's shelves out of the charter halls before turn 6 (`only`, `until`). Nobody else knows them, and on a win the white coats have carried them off |

Records: `edricroll`, `scraped`, `writehimout`, `physician`, `avelshelves`. The after-lines name only what was kept.

**Engine:** `rooted` (a unit that never leaves its tile but still fights from it: Crewe at his desk; cleared when talked over). Plain `stay` units still step out to strike, which let the company kill Crewe on turn 3 in the open aisle. `levelTo` (progress.js) is now shared by the Square and the cellars. Tests: test/genealogist.test.mjs (5). 142 pass.

**Sweeps (identical code, adventure on; 4 doctrines × 2 seeds each):**

| Set | Completed | Forced | Cellars | Kept |
|---|---|---|---|---|
| Order A (everything) | 8/8 | 0 | all first try; turns 3–9; Crewe talked round in 6 of 8 | 4 of 5 when talked; 2–3 when Crewe fell |
| Order B (short campaign) | 8/8 | 0 | all first try; turns 3–7; Crewe felled every time (no Edric knowledge) | 1–3 |

- **Three depths, as intended.** The short campaign keeps the core story (Aldren's letter, the physician), sometimes the first roll. A company that knows Edric was crowned gets the rolls back from Crewe.
- **Avel's shelves were never carried out in the sweeps.** Merrin is slow and the shelves are past the door. They are the hard optional prize. A probe with nothing learned still wins every time, with about one of the company falling per run.
- **For final balancing (P2):** the battle is short (a rescue then a raid, two quick chapters in a row). If Act III wants a longer fight before the exploration at depth 3, the lever is the expedition's waves on the old stair, not foe level: foe level ±2 changed nothing in the probe.

**Next:** depth 3, *The City That Left* (exploration, no battle).

## Act III, depth 3: *The City That Left* (built 2026-12-10)

An exploration with no battle and no boss (cityleft.js; a 36×20 walkable room, scrolling; from the capital after the cellars: "go down past the cellars"). Under the charter halls, the stair comes out in a street of the city that stood on the Night of the Answer. It shows, without ever saying so, that some people stayed and some left:

| Where | What it shows | Record |
|---|---|---|
| the north street | a house packed bare, ash raked flat (Maud: "you don't rake the fire if you're running"); a child's room, chalk stick people holding hands round a blue-ringed well | |
| the doors | every name over every door cut out, neatly (Tamsin: not looters) | `namesgone` |
| the south row | a house with the table laid and a chair never pushed in (stayed); a house with one cloak on two pegs; a stone figure on a bench, an iron chisel in its lap | |
| the mason's yard | the figures' pale stone, a hundred chisels worn to stubs | `stonechisel` |
| the square | ordinary people in stone round the capped shaft, every one with its back to it (Garran, if he heard Pell: "you never face what you're keeping"); the cap: a blue ring with a blank circle in it | `facingout` |
| the square | one figure knocked down, hammer marks, white-coat boot prints east: the expedition. This sets up depth 4's restraint | |
| the square | a lamp burning, its wick trimmed (Merrin: lamplighters' marks). The answerer strand, evidence only | |
| the quay | empty boat-rings, one child's shoe; Seraphine: "The ones in stone stayed. These went. I know which I'd have been." "Which?" "Ask me at the bottom." | |
| the last ring | a knotted cord (Rook, if with the company: "We tie them like that"). It never says who the Hollow Folk are | `firstcord` |
| the water-road | going west under the rock (Rook, with the forest way: it comes up under the Hollowwood) | |
| the gate east | open onto the processional way, the expedition's lamps far down it; looking at it marks the city found (`flags.citythatleft`) | |

The palette is the Night of the Answer's own: a pale limestone city gone grey in the dark; the stone figures are the palest thing in it; lapis only in the ring round the shaft; warm light only at the trimmed lamp. Figures: a woman with a basket, an old man with a staff, one holding a child's hand, one knocked flat.

Tests: test/cityleft.test.mjs (5): everything reachable on foot from the stair; every line ≤ 115 characters with everyone present; the gate marks the city found; Garran and Rook speak only to what they have seen; each record comes once.

**For depth 4 (not built):** the records here should change the processional way. A company that has read `facingout` or `stonechisel` knows the guardians are people, and can cross without breaking one.

## Act III, depth 4: *The Kings Who Were Asked* (built 2026-12-10)

The imperial processional way (processional.js; map rules/kgmap.js; painted by throne.js `drawWay`; stone sprites art/kings.js). You reach it from the city that left: leaving the city now asks "go on down the processional way" or "go back up the stair", and the city's gate east is an exit too. The chapter id is `processional`, because the archived old chapter is already called `kings`.

**Identity: restraint and passage.** A straight road runs from the city's gate to the stair down. Nine kings and queens in stone stand in two files across it; the last place on the south file is an empty plinth (Varo). Colonnades and side aisles run either side. The expedition's rearguard holds the stair (Captain Orsa Penn, Veyr), and the Ashen Hand hold the aisles. The company wins by reaching the stair, or by dealing with the captain.

**Engine: `stone`.**
- A stone unit sleeps: it takes no turn, it is not in the threat maps, and neither side's AI goes for it.
- It wakes when it is struck (and so do the stone ones within 2), or when one of the company ends a move beside it.
- `scenario.leave` turns off the second rule.
- Awake, it is an ordinary rooted foe, with its `wakeLook`: eyes lit.
- Battle choreography shows it waking.
- A sleeping stone gets a neutral outline, not the enemy red.
- AI policies gain `restraint`:
  - it weighs ending a move beside a sleeper;
  - above 4, the AI won't strike an awake king either. Tactician 8, cautious 12, aggressive 2.

**Knowledge unlocks actions:**

| What the company knows | What it opens |
|---|---|
| The stone that faces the wood (`facing`, Hollowwood) | the company says its names to the first figure, as the Hollow Folk do before crossing a stone's line. The figures don't wake for anyone passing close; only a blow wakes one |
| The city's people (`facingout` or `stonechisel`) | Garran can talk the rearguard's captain off the road ("These were people. Look at their hands."). He saw the white coats break one in the city |

**The way remembers.** `found.processional` holds `woken`, `broken`, the plinths read and the captain's fate. The after-lines differ for each case:
- none woken: "Nobody woke one." Garran: "Good."
- some woken, none broken;
- some broken: Garran: "We did what the white coats did up there."

Crossing with none broken adds the record `unbroken`. Plinth records: `askedkings`, `varo`, `morvanepage`.

**Probe (real saves, 4 seeds × 3 policies, knowledge stripped or added):**

| Variant | Wins | Kings woken / run | Kings broken / run |
|---|---|---|---|
| nothing known | all | 1.3–2.8 | 1.0–2.0 (counter-blows when a woken king strikes) |
| the stone's leave (`facing`) | all | 0 | 0 |
| the city's people | all, by talking the captain round | 1.0–2.5 | 1.0–2.0 |
| both | all | 0 | 0 |

Turns 3–7, under one of the company down per run.
- A careful player can cross clean without the Hollow Folk's custom, by never stopping beside a figure. The bots don't plan their stops that carefully.
- The two campaign snapshot runs: first try both times, captain talked round. Mixed (knowing both) woke none; restrained (before the restraint rule) broke one.

**For depth 6:** `found.processional.broken` and `unbroken` are there to be answered at the shaft.

**Sweeps through depth 4 (identical code, adventure on; 4 doctrines × 2 seeds each):** 16 of 16 completed, none forced. The Square, the cellars and the processional way were all won first try; the city was walked in every run.

| Set | Processional way |
|---|---|
| Order A (Hollowwood done, so `facing` is known) | none woken, none broken in all 8. Captain talked round in 6; killed in the 2 aggressive runs |
| Order B (short campaign: no Hollowwood, no `facing`) | 1–2 woken and usually 1 broken (restrained: 1 woken, 0 broken). Captain talked round in 6; killed in the 2 aggressive runs |

So the Hollowwood's custom is what lets a company pass the kings without waking them; the city's evidence is what lets Garran end the battle without a fight.

## Act III, depth 5: *Before the Crown* (built 2026-12-10)

The Age of Banners (beforecrown.js, room `beforethecrown`). It is a 32×18 walkable room with no battle and no boss. Winning the processional way takes the company straight down into it: the battle's after-lines open the room. The stair up ('g') returns to the square. If the company leaves first, the capital's farewell offers "go down past the processional way". It also now offers "go on down the processional way" if the company left the city before fighting there, which the old chain couldn't.

**Identity: authority, made.** Under the squared imperial stone there is rough rock, trodden earth, timber, iron and rotted banner-cloth.
- Palette: earth (Q/q/s), rock (K/k/I), clay-red banner cloth, sage dust on the barrows.
- Lapis appears only in the Well-City's benches. Gold appears only on the well's lip and in the things made from the wells' stone: the anvil and the discs.

What the room shows, in order of the walk:

| Thing | What it says | Record | Who adds what |
|---|---|---|---|
| barrows, NW → S → NE → SE | HE SAT AT THE WELL; HE SAT. HIS SON SITS.; a child's barrow with a narrow gold band; the last barrow, its banner taken down and weighted | `hissonsits` | Garran: "That's how it starts." |
| banner-poles | a seat stitched on every banner | — | Maud: "A chair. That was the whole of what he wanted known." |
| the forge | an anvil of the wells' stone; moulds for a crown, a rod, a plain ring; sun-discs with their middles punched out | `punchedsuns` | carrying the Crown: it fits its mould. Carrying the Ring: Wren sees it is one of the discs |
| the blue benches | a ring round the well, every one facing in | `benchesin` | Ansel: the green at home on a hearing day |
| the high seat | wedged in where a bench was, facing out | `theseat` | Tamsin: "Everyone else faced the well. He faced them." Seraphine (if with the company): Morvane wants one of us in a seat like that |
| the oath-stone | WHERE HE SITS, WE STAND | `bannersoath` | Garran, if he read the Guard's memorial (`firstoath`): "Somebody had to turn this one round first." |
| the stone tree | nails all over it | `meetingtree` | Rook: "Our oak has nails like these." |
| the well | gold-jointed, very deep; the expedition's lamps far down | — | sets `flags.beforethecrown`; leads to depth 6 |

**What it deliberately doesn't do:** nobody explains the concentration of authority. The bench ring facing in and the one seat facing out carry it. The room adds no mechanics. Its only rewards are the six records and the line of sight to the shaft.

Tests: test/beforecrown.test.mjs (reachability, one page per line, the well's flag, gated lines, records once).

**Campaign runs (adventure on, no forced wins):** mixed seeds 1–2 (order A) and restrained seeds 1–2 (order B), 4 of 4 completed.
- Each run won the processional way by talking the captain round, then went straight down into the room, found all six records and reached the well.
- Order A woke no figures; order B woke one per run and broke none.
- The Crown's "It fits" and Garran's turned oath both played. Rook's oak line played in order B.
- The Ring line played in both order A runs. Order B skips the Hollowwood, so it never has the Ring.

## Act III, depth 6: *The King's Star* (built 2026-12-10)

The floor of the shaft, which was the Well-City's square under open sky. Code: shaft.js; chapter `shaft`; map rules/shmap.js; painted by throne.js `drawShaft`; fields `shaft` / `shaftaside`. Morvane's sprite is art/morvane.js, drawn by hand; the stone people are `stonefolk` in art/kings.js.
- The archived chapter `star` is untouched. Its battle and its endings text predate the current canon: it has Kestrel and Calder in the company, a Morvane who admits he hid the letter for power, and the Throne speaking.
- **The way in:** Before the Crown's stair now asks "go down the shaft" once the well has been seen. The capital's farewell chain offers the same, for a company that left first.

**Identity: confrontation and persuasion.**
- The company comes down the stair at the west. In the middle, blue benches stand in a ring round the well-head, with a gap at each quarter. On the well-head Morvane has set a high seat, facing out. He means to seat a sister in it with the regalia when the Star's light lies on it, and ask one question: "Will you accept one peace?"
- He is sincere, and he is wrong: "They will not say no, Sir Garran. That is the mercy of it." His talk with Seraphine keeps her accusation as her reading. He answers with Avel, not with ambition.
- **Win:** reach the seat with Wren, fell Morvane, or let Seraphine talk him down, before the light lies on the seat at the end of turn 10.
- Felled, he lives ("He is down by the seat, and breathing"), to keep the canon line that he lives to hear the answer. The engine counts him as dead.

**Engine:**
- The Star's light (`scenario.star`, archived until now) crosses the floor west to east, about a column and a half a turn.
- It heals whoever bears the regalia and burns everyone else for 3 a phase. The burn never kills, and stone takes no harm from it.
- The battle view now draws it: a pale wash where it lies, and a thin line where it will lie next turn (tactics.js).
- New spec key `bears`: regalia borne openly, outside the five slots. They count for the light, the crown's aim and the ring's healing.
- Wren bears whatever regalia are in the packs. Order B has only the crown, because it never gets the ring from Hollowwood.

**What the descent changes:**

| What the company did or knows | What it changes |
|---|---|
| Crossed the processional way with no king broken (`unbroken`) | The city's people in stone round the well have stood aside to the ring's corners, and nobody passing wakes them. Morvane's wardens hold the west and east gaps instead |
| Broke a king | One of the people in stone stands in each gap, asleep. They wake like the kings (on a blow, or on a stop beside them unless the company asked leave with `facing`). The after-lines count any broken: "They stood here so nobody would have to. And we broke them to get in." |
| Read Morvane's page (`morvanepage`) | Seraphine can talk to him from the start ("I read your page... You believe that." / "With all my heart, Highness.") Otherwise he must be below half first |
| Talked Captain Penn round (`found.processional.captain`) | His rearguard does not come down the stair behind the company on turn 4 |
| Saw the high seat under the banners (`theseat`) | Seraphine: "Like the one under the banners. Facing out." |

**Finds:**
- the torn page at the stair's foot, which says what the light does (`fifthpage`);
- Morvane's satchel behind the ring, holding the letter from Avel: "ask the realm first. Out loud" (`copyistletter`);
- the rim of the old square: WE ARE THE ANSWER. WE STAY SO THAT NO ONE HAS TO (`weanswer`).
- An unbroken ring adds `stoodaside`.
- Found as `found.shaft {how, turn, woken, broken, read, morvane}`.

**After:** the Star stands over the mouth of the shaft "all its season". Wren: "Then there's time. Up, first. I want to hear from everyone before anyone answers anything." The company returns to the square. **The five endings are not built.** They are the next piece, and they need rewriting to current canon first.

**Probe (one save from each route order, 4 seeds × 3 policies = 24 battles per row; the past varied):**

| Variant | Result (24) | How won | Turns | Stone people woken / broken | Company down per run |
|---|---|---|---|---|---|
| kings broken, no page | 21 won, 3 lost on time | Morvane felled 11, talked 5, seat 5 | 6–8 | 2–3 / 1–1.5 | 1.3–3.3 |
| unbroken | 24 won | felled 20, seat 3, talked 1 | 3.5–4.3 | 0 / 0 | 0.3–2 |
| broken, page known, Penn talked round | 24 won | talked 18, felled 6 | 6–7 | 2–2.5 / 1–2 | 0.3–2.8 |
| unbroken and page | 24 won | talked 11, felled 9, seat 4 | 3–4 | 0 / 0 | 0.3–1.8 |

**Honest reading:**
- The past really does change the finale. Breaking a king above costs a long, bloody fight with the city's own people in the gaps. Reading his page makes the battle a conversation.
- With the ring open, it is still short: 3–4 turns. That is the known Act III weakness (a veteran company of twelve crosses 20 tiles in two turns). Guarding all four gaps made it faster, not slower: with nobody inside, Wren walked to the seat.
- The bots fell Morvane whenever the talk needs him wounded, because their blows finish him (felled in 20 of 24 unbroken battles without the page). With the page, the talk happens first in most runs. A person chooses.

**Campaign runs (adventure on, no forced wins):** mixed and aggressive in order A; restrained and aggressive in order B. 4 of 4 completed the whole descent, and every shaft battle was won first try.

| Run | Way above | Shaft |
|---|---|---|
| A mixed | unbroken, Penn talked round | Morvane felled, turn 3 |
| A aggressive | unbroken, Penn felled | Morvane felled, turn 3 |
| B aggressive | 1 king broken | Morvane felled, turn 7; one of the people in stone woken and broken |
| B restrained | unbroken, page known | Morvane talked down, turn 4 |

The after-lines played in every run.

## The five endings (built 2026-12-10)

endings.js; rooms `starnight` (the council) and `spring` (the epilogue); `EndCard`. The archived chapter `star` keeps its old ending text, unused; nothing here comes from it unrevised.

**The shape.**
1. **The council.** Winning the shaft takes the company up into the square, under the Star. The company stands round the well-head, and Morvane sits on the palace steps, unguarded.
   - Each companion says what they would do. Wren chooses at the well-head, from the endings this company can make, or "not yet".
   - The Star stands all its season, so leaving is allowed. The capital leads back to the council until an ending is chosen.
2. **The ending plays.** Then: Hollowmarch, the next spring, with one line for how the ending left it.
3. **Garran is on his step:** "Father, then. Pass the bread." Then the end card.
   - If Garran fell on the road (classic mode), Wren says it at his empty step.
   - The village won't let her leave before this, so it happens in every ending (the **Protect** rule).
4. **After the end card,** "continue" returns to the spring.

**Who argues for what.** Every ending has a voice, and so does every cost:

| Voice | Says |
|---|---|
| Garran | sit (the Guard kept it from kings; "I'd sooner it was you") |
| Corlis | break them (Greywater managed without a king, badly) |
| Seraphine | let her sit and answer "No one", and she won't come back up |
| Tamsin | the College seals it; let the next Star's people decide |
| Ansel | ask everyone first (the letter, or the ring that faced in) |
| Maud | the cost of asking: "count who isn't free to say no" |
| Merrin | the cost of anything: "it has to be chosen again. Every Star" |
| Rook | the forty-seventh village was inside the line all along: "it's ours too" |
| Thale | not too soon, not alone |
| Morvane | "Ask them frightened and they will answer frightened" |

**The endings and their costs:**

| Ending | Needs | What it costs |
|---|---|---|
| The Asked Queen | — | Wren is asked through for life. Whether the realm's yes was free is left to the next Star. Morvane: "It is better than I hoped." |
| The Unasked Realm | — | Years without a king, false crowns, villages burned, then councils. Seraphine: "nothing to stop the burning but each other" |
| The Sister's Answer | Seraphine | "No one." A peace neither kingdom signed. Seraphine stays below |
| The Buried Question | Tamsin or Merrin (the College) | Avarre goes on burning, and the page waits for the next Star. Morvane: "That is an answer too" |
| The Realm Answers | evidence the ring asked out loud (`benchesin`, `weanswer` or `copyistletter`) | Some answer with their lord behind them, hungry or afraid. The answer is a council "by a margin nobody likes", not Wren's choice. Morvane: "I was not wrong" |

**Guardrails kept:**
- The Throne never speaks. The question "goes out through" whoever sits, in the rite's words.
- No ending names an intelligence or asks anyone to obey one.
- Nobody absent speaks: lines are filtered by who is alive and with the company.
- Lines ≤115 characters.
- Tests: test/endings.test.mjs (6).

**Harness:** each doctrine now chooses an ending:
- aggressive breaks the regalia;
- mixed sits;
- restrained asks everyone;
- peaceful gives the regalia to Seraphine (or the College seals it).
The run stops at the end card (`ending`, `father` metrics).

**Campaign runs (adventure on, no forced wins), whole game to the end card:** order A with each doctrine, plus restrained in order B. 5 of 5 completed.

| Run | Shaft won by | Ending | Father |
|---|---|---|---|
| A aggressive | felling Morvane | The Unasked Realm | yes |
| A mixed | felling Morvane | The Asked Queen | yes |
| A peaceful | felling Morvane | The Sister's Answer | yes |
| A restrained | the seat | The Realm Answers | yes |
| B restrained | the seat | The Realm Answers | yes |

The Buried Question is covered by the tests and not by these runs. Peaceful takes the Sister's Answer first whenever Seraphine is there.

## Act III review, and the director's note on the endings (2026-12-10)

The full review is in docs/ACT_III_REVIEW.md: 16 full campaigns (4 styles × 2 seeds × 2 orders), all complete, no errors, and Wren calls Garran *father* in all 16. Two blind reads of Act III; their real breaks are fixed.

**The director's note (decisions, as given):**
- **The narrative structure is frozen.** No new kingdom, ancient civilisation, major antagonist or sixth ending. The work now is density and quality: roster and promotions, exploratory freedom, environmental storytelling, attachment to places, presentation and atmosphere.
- **Protect the ending at Garran's step.** Don't make it more elaborate. The scale contracts from civilisation to family. Don't lose that in pursuit of the epic.
- **Morvane stays unguarded on the palace steps.** He has lost his power, and his argument still stands.
- **The Realm Answers must not become the secret good ending.** Its cost is shown in the spring:
  - neighbours who stopped speaking;
  - a man whose steward told him how to answer;
  - Maud's eleven.
- **Every ending has a visible good and a visible cost.**
- **Companion epilogues:** one line each, from this campaign's history. Garran's line is chosen by ending, or else by the Guard's first oath. If he fell, his step is mended and nobody sits on it.
- **A plain end card.** The village tune, on fewer instruments.
- **A human first-time playtest before calling the campaign complete.** The director's to arrange; the project has no testers.

Built as listed in ACT_III_REVIEW.md, section 4. Tests: 171 pass. Regression campaigns on the edited build both reached the end card: peaceful order A (Sister) and restrained order B (Realm). Open items are listed in ACT_III_REVIEW.md, section 4.1:
- the three-turn unbroken shaft;
- Act III is easy for bots;
- Buried is unexercised by sims;
- the back-to-back look-walks;
- level-up blocks interrupting beats;
- the human playtest.

**The seat-side wave (built 2026-12-10, on the director's instruction).** With the stone folk standing aside, the Hand's first wave comes up through the old square's drain, between the company and the seat (rules/shmap.js `HAND_SEATSIDE`). It arrives on turn 2, not on turn 3 behind the ring.
- The unbroken shaft now takes 4.1–4.4 turns, up from 3.4–3.8. It is still won every time, and still shorter than the broken-king shaft (5.8–7.6). The earned help stays a reward.
- Details and the variants tried are in ACT_III_REVIEW.md, section 4.1.

**The shaft's level-ups wait for the council (built 2026-12-10, on the director's instruction).** The experience is applied when the shaft is won. Its pages are held (`save.found.councilShare`) and play when the company leaves the square for the road.
- If an ending is chosen first, the pages are dropped: nothing comes between the climax, the council, the ending and Garran's step.
- Other chapters are unchanged.

**Morvane's guard in the unbroken shaft (built 2026-12-10, on the director's instruction).** A guard of Veyr wardens was tried in the gaps and at his flanks, and made no difference, so it is not built. What is built:
- In the unbroken shaft, Morvane himself is harder to bring down: +20 HP and +5 defence (rules/shmap.js `MORVANE_ASIDE`).
- He has one new line: "They stood aside for you. Nobody will stand aside for me."

Results:
- The unbroken shaft now takes about 5 turns: 4.7–5.2, against 6.3–7.0 broken. It is still the shorter, earned shaft.
- One loss in 144 probe battles.
- Reading his page still lets Seraphine end it early.

Details are in ACT_III_REVIEW.md, section 4.1.

**The Buried Question in the sims (built 2026-12-10, on the director's instruction).** In tools/campaign.py, peaceful takes the Sister's Answer on odd seeds and the Buried Question on even seeds, and `--ending=<key>` makes any style choose a given ending. A standard two-seed sweep now reaches all five endings. Both test runs reached the Buried Question and the father scene:
- peaceful, order A, seed 2;
- aggressive, order B, `--ending=buried`.

**The look-walks cut (2026-12-10, on the director's instruction).** The city that left and Before the Crown are cut to one stop per idea, from 28 stops and 61 lines to 21 stops and 43 lines.
- Every record-bearer is kept, and all ten records still play in a campaign.
- The city's lamp stays (the answerer strand).
- The water-road shows only to a company that came by it.

Details are in ACT_III_REVIEW.md, section 4.1, item 4.

## The tactical-depth pass on Act III (started 2026-12-10)

The audit and plan are in docs/TACTICS_III.md.
- **Measured:** every Act III battle is won at the first try. The square and the shaft put the company under pressure. The cellars and the processional way ask for judgment, with lasting consequences, but nothing on the field presses a careful company: nobody fell in 13 and 14 of 16 runs.
- **Fixed:** a cellars win now burns whatever nobody carried out of the stacks, as the design and the win text say. It made no difference in the sims; test added.
- **Proposed, not built:**
  - the Ashen Hand wakes the stone kings in the company's path;
  - the cellars' expedition wave comes back behind the company;
  - a difficulty target, for the director.

## The director's review of December 10: from construction to refinement (2026-12-10)

Hollowmarch moves from **campaign construction** to **game development and refinement**. The story is ready; build the adventure around it.

**Frozen:** the mythology (HISTORY.md), the narrative structure, and the dropped Remember / character-continuity pillar. No new civilisation, divine antagonist or supernatural revelation.

**The central loop:** discover → understand → gain ability → change the world → return. The return stage is the least developed.

**Priorities:**

| Priority | Pass | Objective |
|---|---|---|
| P0 | First-time human playtest | what players actually experience (the director's to arrange) |
| P0 | Tactical depth | stop late-game units trivialising battles |
| P1 | Classes and promotions | progression and roster decisions that matter |
| P1 | Equipment and treasures | discoveries that are mechanically exciting |
| P1 | Exploration capabilities | companions open new opportunities |
| P1 | World revisitation | places explored before have new purpose |
| P2 | Optional encounters and discoveries | curiosity rewarded apart from the main quest |
| P2 | Presentation | every region a memorable atmosphere |
| P2 | Simulation coverage | test progression, exploration and player behaviour, not only combat |

**Guidance for these passes:**
- **Balance the whole progression curve** (veteran unit power, action economy, map traversal), not individual bosses one at a time. Strengthening Morvane fixed the shaft's pace but may point to a deeper issue.
- **Density, not padding.** Add activities that are worth doing for their own sake: hidden weapons, optional tactical encounters, forgotten ruins, environmental puzzles, unusual merchants, recruits, branching promotions, and places that open later. Do not add more conversation.
- **Act III's descent risks feeling like a museum tour.** The fix is more chances to investigate, navigate, experiment and conclude, not more dialogue.
- **Discovery-unlocked promotions** (Garran's Keeper of the First Oath) are a pattern worth extending, selectively.
- **The Zelda gap:** find something early that can only be understood or reached much later, and come back for it.
- **Simulations:** add exploration personalities (treasure hunter, completionist, main-quest player, investigator, opportunist) beside the combat doctrines. Measure progression diversity, build viability, unguided discovery, roster diversity, paths to each ending, voluntary revisits, and promotion and equipment choices. A 100% completion rate does not mean the game is balanced or fun.

**The Hand waking the kings: built, measured, rolled back (2026-12-10).** It added no danger: the processional way was won first try in all 16 campaigns, with nobody down. It turned into broken kings, and that exposed a latent wall. A company that asked the stones' leave and then had kings broken finds the shaft's ring sealed, and 3 of 8 all-regions campaigns failed there. Rolled back; the probe matches its old baseline. Recommended fix for the latent combination: broken kings forfeit the leave in the shaft. The tactical pass now starts from the whole progression curve. Details are in TACTICS_III.md, sections 4–5.

## The director's note on the writing (2026-12-10)

**The story is stronger than its dialogue.** The world's intellectual sophistication is outpacing its characters' emotional complexity. Don't rewrite the story or add an antagonist, civilisation or ending. The next writing work is a **targeted literary editing pass** on five questions:
1. **Voice:** does every character sound like a different person? A player should be able to tell who is speaking with the name and sprite removed.
2. **Subtext:** can the line that explains what the lines before it already implied be removed? Trust the player.
3. **Humanity:** do characters have concerns that have nothing to do with the plot?
4. **Imperfection:** can sympathetic characters be wrong without becoming villains? Keep Wren's capacity to be wrong, impulsive, even selfish. She is Garran's daughter who inherited a kingdom's problems, not a perfect philosophical protagonist.
5. **Emotional payoff:** has the player spent enough time with someone before being asked to care about their fate? Seraphine especially: her loss in the Sister's Answer must be the loss of someone the player knows.

**Voices** (writing directions, not a description of what is written now):

| Character | Voice |
|---|---|
| Garran | brief, practical, uncomfortable with affection |
| Wren | curious, sometimes impulsive, less certain than she looks |
| Maud | direct; ordinary people and material consequences |
| Corlis | irreverent, observant, sometimes evasive |
| Ansel | patient, capable of religious conviction and anger |
| Tamsin | precise, inquisitive, delighted by strange finds |
| Rook | concrete; natural places and local custom |
| Ysolde | economical, military, suspicious of sentiment |
| Merrin | scholarly, sometimes pedantic, dry |
| Seraphine | educated, politically sharp, privately frustrated |
| Morvane | calm, persuasive, disturbingly reasonable |

**The watch-out:** too many characters sound like writers, with inversions and epigrams. The best lines work by subtext: "We tie them like that." "Father, then. Pass the bread."

**Joy and ordinary life:** melancholy is stronger when the player has had something worth losing. Make room for:
- Garran out of his depth;
- Tamsin embarrassingly excited by something mundane;
- Corlis cheating at cards while everyone knows;
- Maud and Ansel arguing over nothing;
- Wren and Seraphine finding something in common that isn't royal.

These are not new arcs. They make the existing people feel alive.

**Not every mystery is the same mystery.** The mythology risks feeling built to prove a thesis. Keep, and add to, things unrelated to the Throne: the unexplained bell, the NOT YET door, superstitions, odd ruins, folk tales, forgotten trades, festivals nobody remembers the origin of.

**Don't make every scene profound.** The ending deserves "an entire adventure's worth of ordinary, imperfect, lovable people behind it."

**Boundaries:** this is not the rejected Remember / character-continuity pass, and not new arcs. It edits the existing lines and adds small ordinary moments within the gameplay priorities above.

## Prose first (director, Dec 10)

Draft the most important scenes first as novel prose, then adapt them to short in-game dialogue. The prose is where we learn what a character thinks, withholds and sees in the other; the game keeps the result. The style: intimate, contemplative, sometimes funny, conscious of time passing. The world should feel old and its people alive.

- **Narrator and characters are different voices.** The narrator may be contemplative. Characters speak by education, temperament, trade and circumstance. "The world can be profound without everyone inhabiting it being profound."
- **Qualities to aim for:** subtext (Garran's love through actions); historical weight (Thale's ordinary refusals); emotional ambiguity (Seraphine loves the people who deceived her); whimsy (the Hollow Folk's pot); moral complexity (Morvane's real problems); material storytelling (clasp, wine, pot, blanket); silence (questions left unanswered because nobody knows).
- **Literary identity:** the people of the past were as human as we are. The question is not whether Wren can rule better than the kings, but "whether she can remain an ordinary human being when the entire world insists that she become something more."
- The director's five example passages are in docs/PROSE_DRAFTS.md. They are **exploratory, not canon**, and a canon check heads the file. Hard rule from it: Wren never calls Garran "father" before the spring.

### The five passages and the fifteen scenes, adapted (Dec 10)

All twenty were adapted to game lines of one page each (≤115 characters). Each follows the canon check in docs/PROSE_DRAFTS.md. test/scenes.test.mjs plays each one in its state and enforces the page limit. It also enforces that Wren never says "father" before the spring.

| Scene | Where | When |
|---|---|---|
| I. The clasp | Garran's step (rooms.js `CLASP`) | the last night of Act I, replacing "nothing in his hands" |
| II. The eldest's pot | the forty-seventh village, the eldest (hollowfolk.js) | before the fire; after it, her sister arrives with a pot. The silver knots stay unexplained |
| III + 10. Poor wine, 32 silver | `evening()` in exile.js | after the meeting, only if Garran came. The king is unnamed: Edric is for the cellars to find |
| IV + 9. The sisters, the cheese | camp talk `sisters` (company.js) | straight after the Square. She has slept "in the field", so she is still Veyr's veteran |
| V + 14. Morvane's argument, the snares | the shaft intro (rules/campaign.js; shaft.js adds the snares last) | before the battle. Wren says "Garran made me check my snares" |
| 1. Riding | camp `ride` | Act I, after the fords |
| 2. Corlis's stew | camp `corlis-stew` | after Greywater. Tobin's `stew` already existed |
| 3. Lost things, the umbrella | the pedlar from home's gate, in the forty-seventh village | buckle 6 coin, umbrella 30. After the Square, the umbrella drips at camp, never explained |
| 4. The thousand-year wheel | the lock-house's uphill channel (lockhouse.js `channel`) | Tamsin and Garran both. "Eight hundred" became a thousand, the well-city age |
| 5. Ysolde and Corlis | recruits.js `ysolde-corlis`, then `ysolde-watch` | Hew Garrow's band was paid to relieve the Saltmere bridge and never came. Several chapters later, the watch. No apology |
| 6. Wren's mistake, blankets | Hollowmarch after Greywater (march.js), after the Pasks' barn | needs Maud |
| 7. Rook's stone | recruits.js `rook-stone` | THE KING'S FOREST stone on the forest road |
| 8. The Veyrian priest | the hill shrine (march.js) | from the fords on, with Ansel |
| 11. The sixth bowl | the city that left, the laid table (cityleft.js) | replaces Garran's explaining line; needs Maud |
| 12. The garden | the city with no name, the gardener at the south garden gate (rooms.js) | shut on Tuesdays; the Seven-Faced Wheel from the lock-house niche opens it ("Wednesday"). Inside: flowers, a sundial, an elixir |
| 13. Thursdays | Wennick after Greywater (march.js; game.js sets `found.thursdays`) | the Queen's spring brings a letter from Wennick about Thursdays |
| 15. Pass the bread | camp `bread` | Act I, from the fords. The spring line is untouched and recalls nothing |

**Sims (5 campaigns):** no errors. Bots reached the clasp, the cheese, the snares, the bread, the bowl, Thursdays, the Tuesday gardener and the wheel niche in 4 of 5 runs, and the wine, the pot and the umbrella in 2 of 5. Bots camp about 11 times a campaign, so the lowest-priority camp talks (riding, the stew, Ysolde and Corlis, Rook's stone) didn't come up; a player can camp every 20 steps. Aggressive seed 3 fails at the fords on the committed code too. It was not in the earlier sweeps.

**Blind read (Dec 10).** Three readers, none told which scenes were new. Two each read a whole campaign transcript (order A, and order B on the peaceful route). The third rated a shuffled set of 19 new and 10 existing scenes. The new scenes averaged the same as the old ones (11.2 vs 11.3 of 15) but split two ways.
- **Strongest:** the bread, the clasp and riding (14–15). The clasp and Thale's evening were in the third reader's top three. Both transcript readers named the clasp, the cheese and the ugly laugh, "rooms where nobody is hungry", the eldest's book line, the gardener, Thursdays and the umbrella as highlights.
- **Weakest:** the umbrella, Morvane's intro, the pedlar and Thursdays (6–7). These were rated out of context. In the transcripts, the same small whimsies were listed as joy.
- **All three readers:** Wren's snare speech to Morvane reads as an authored parable.
- **Contradiction:** the exile letter ("shouted at each other for an hour") contradicts the quiet wine scene.
- **Maud on the blankets:** she gives two "I don't know"s, and the reader found her less concrete than she usually is.
- Recurring complaints about older lines were recorded, not acted on: "She says 'Garran' instead. He hears both", Tamsin's "WE ARE THE ANSWER… Them", and "Carry it."

**Acted on (Dec 10):**
- The snares are cut to "Garran made me check my snares…" and Wren's look at the people in stone, with no explaining line.
- The exile letter now says Thale gave Garran very bad wine and Garran drank it all. Without Garran, the line is about the mule.
- Maud answers "What if they stop following me?" with "Not tonight they won't. Tonight the Pasks need blankets. Here. Take an end."
- "She says 'Garran' instead. He hears both." is cut from the farewell.

**Continuity slips from the blind read, fixed (Dec 10):**
- Ansel's novice friend is renamed from Brother Edric to **Brother Wystan** (Wystan Thorne), so "Edric" means only the king.
- Ellin Fenwick's boy is renamed from Pell to **Jem**. Guardsman Pell is the only Pell.
- The Cassiel moneychanger is renamed from Amaury Quell to **Amaury Wint**, leaving Marta Quell the only Quell. Older review docs still say Quell.
- The tally post is no longer called "the margrave's hall". The thing is now "Lord Aubric's hall", as its own text says.
- Nan's home lines fit her fighting with the company: "Count again", "too old for the next one… I'm going anyway", and the capital, not "next time".
- The lichen: "the children still call it by her name", since Odile named it.
- The Tolley camp scene: without Corlis, Maud no longer answers a line nobody said. Bram calls her "Maud Fenner".
- Ansel's "the other" church is now "Veyr's".
- The shaft: "Captain Penn is holding the road", with no "like he said". Penn's talk happens in battle.
- Wren's silver mark is set up at the start: she rubs it before the hearing.
- The tally post's two over-long lines are split into single pages.

**Checked and left:** "I am." is the queen ending's deliberate answer to the rite. Some references the readers couldn't place were harness gaps, not game gaps:
- "Write him out", the Avel letter, the page: their discoveries happen as battle finds, which the transcript doesn't log.
- The Hollow Ring: its hand-over after the Hollowwood battle wasn't logged either.

Garran's plume and Ansel's stole are promotions. Story gaps (Dunmore's payoff, the Regent, the Ashen Hand's tie to Morvane, Seraphine's screen time) are not slips, and the narrative stays frozen.

**Second blind read (Dec 10), on the fixed text.** Three new readers. In the scene set, the new scenes now average 11.7 of 15 against 10.7 for the old ones (a different reader, so compare within the round). This time the umbrella and the gardener each had a context note.
- **Up:** the umbrella (6→12), the gardener (9→12) and Thursdays (7→12).
- **Still weakest:** Morvane's intro (6), the pedlar (8) and the blankets (9).
- **Fixes that held:** nobody flagged the exile letter, the farewell or the tally post.
- **The snares:** cut to one line, they are now "undecodable" and "set up and dropped". Cut, or rethink.
- **A regression I caused:** the Nan fix left "She was told that by her." with nothing to call back to. Fixed: "Hessa had told her she was too old for the capital. She had been going anyway."
- **Still flagged:** name collisions (Tansy/Tamsin, Garran/Garrow, Dav Rook/Rook, Oswy/Oswin, Pell/Penn, two Cobbs: the miller and the exile's shepherd); Morvane's intro as "a different hand"; Garran naming his own motive to Thale; Ansel's aphorisms; "Carry it", "WE ARE THE ANSWER… Them", "Children… will never see a fire".

**Acted on after the second read (Dec 10):**
- **The snares are cut.** The shaft intro ends on Morvane not answering, putting his coat back on, and the light starting across the floor.
- **Morvane's opening, reworked plainer.**
  - Kept: the coat, the letters, "I receive their dead. A letter for each house. Every morning.", "What happens to them now?" and "rooms where nobody is hungry".
  - The rite's mechanism is said plainly: tonight the seat asks everyone at once, and they are frightened. "I heard Avel answer frightened." So ask through one of you, and ask something small.
  - "That is the mercy of it" became "They are too tired."
  - His "What would you have done?" is dropped: it repeated Wren's question in the blankets scene.
- **The blankets, reworked.** Maud and Wren carry blankets from Maud's mother's to the Pasks'. "I don't know, Wren" now comes only once. Wren's fear is concrete ("Dav won't look at me"), and so is Maud's answer ("He will at the thaw. He'll want someone to tell him where the hawthorn is").
- **Renames.** The exile's shepherd Cobb is now Amos, so Cobb Hesketh the miller is the only Cobb. Corlis's old captain is Hew Lasker, and the bounty man is Sim Bracken, so no Garrow sits beside Garran.

**Third blind read (Dec 10), on the reworked scenes.** Three new readers on the same anthology (seed 7) and transcripts.
- **Up:** the blankets (9→13, the strongest change of the pass).
- **Holding at the top:** the clasp, Thale's evening and Tansy.
- **Morvane's intro, still lowest in the anthology (6).** It is still read there as "a different hand", lore-heavy and aphoristic. Read in place in the transcripts, though, the coat staging "reads well and is restrained", and "What happens to them now?" lands. Left as it is until a fix is chosen; the anthology strips the light and the stair around it.
- **Still flagged:** name pairs (Tamsin/Tansy, Merrin/Mirren, Oswy/Oswin, Dav Rook/Rook, Pell/Penn); Corlis's "Break them…" sounds authorial; the "forty-one" motif recurs; "something small asleep under his cloak" sits oddly with Wren being five; joy thins in Acts II–III; Seraphine has no middle.
- **A real bug the read found.** Reader B saw the company take the sceptre from Bain's vault, yet Morvane say "The sceptre… I found myself". The Cassiel chapter's sceptre reward was only ever in the text: no code read `rewards`, so the sceptre never reached the packs. That meant it never counted for the shaft light either. Fixed:
  - the Cassiel win now stows the sceptre (game.js);
  - the regalia can't be sold to Hob (shop.js `canSell`; test in scenes.test.mjs).
  - In three campaigns, two bring all three regalia to the seat. The third (peaceful, order b) never fought Hollowwood, so Morvane rightly names only the ring.

**Acted on after the third read (Dec 10):**
- **Morvane's opening, reworked again** (rules/campaign.js, the shaft intro).
  - The aphorisms are cut: "rooms where nobody is hungry" and "one generation in which nothing burns".
  - How the seat asks is left to the battle goal and to Seraphine's talk with him.
  - The letters are now concrete: he reads the top one at arm's length, having left his spectacles upstairs: "Sir. My husband went with the levy to the fords. Please tell me who I ask about him." Then: "I answer them myself. I have never once found the words."
  - Kept: "What happens to them now?" / "Wren has no answer ready."
  - New close: "They won't. They're too tired. ...So am I." / "And when they're rested?" He puts the letter back, and his coat back on.
- **Name pairs renamed.** The minor name of each pair changed, display text only; ids such as `tansy` and `oswy` are kept.
  - Tansy Marrow → Bryony Marrow. She is a recruit, and recruit names are save keys, so `loadSave` rewrites the old name.
  - Mirren Fane → Agnet Fane.
  - Oswy Thatch → Ned Thatch (then Hamo Thatch in the fourth pass: Ned sounds like Nell at the ferry).
  - Dav Rook → Dav Coldwell.
  - Guardsman Pell → Guardsman Kester.
  - Applied in the code, tests, tools, HISTORY.md and STORY.md. Review logs keep the old names as a record.
- **Corlis, plainer.** Both "can't be asked" aphorisms are gone.
  - At the council: "Break them. Crown, sceptre, ring. Then nobody sits in that chair, and nobody has to."
  - In the Unasked ending: "Hand me the hammer. Twelve years I've wanted to hit something that deserved it."


### The fourth pass: the emotional architecture (2026-12-10)

The director's note after the third read: move from sentence-level refinement to the emotional architecture. The best scenes are about specific people, relationships and ordinary worries (the blankets went from 9 to 13), not grand statements. A fifth pillar joins the four (fight like Fire Emblem, explore like Zelda, discover like Dark Souls, return like Final Fantasy): **remember like a novel**. Players should remember the blankets, the baker, the silly song and the people, as well as the battles. Spend the pass making the people harder to leave behind, not polishing the mythology. (This is not the rejected companion-remembering system: no new mechanics, only scenes.)

The priorities, in order:
1. Seraphine's missing middle.
2. Warmth and joy in Acts II and III.
3. Morvane's opening, rewritten and judged in context.
4. Narrative-state invariants.
5. The names.
6. Corlis, forty-one, the cloak.
7. Rerun the sims and the balance sweep.

**Built:**
1. **Seraphine's middle.** She travels only from the square to the shaft, and that stretch has no camps, so her three moments go in the City That Left (cityleft.js). Each needs her present and alive.
   - Ordinary, nothing to communicate: at the child's chalk drawing, the well game both sisters played. Whoever lets go is it; in Hollowmarch, Nan said they fell in; in Veyr you sang a verse alone. "That's worse." / "It was much worse."
   - Wrong: "Your archer doesn't like me." Maud found her the boots, with straw in the toes. "I thought the quartermaster had." / "We haven't got a quartermaster."
   - A small sacrifice nobody notices: at the gate Rook finds bread and cheese in their pack, and thanks Maud, who didn't put it there. "Seraphine says she isn't hungry."
2. **Joy in Acts II and III** (company.js LATER).
   - The pot drum and the goat song (s ≥ 2): Odile's pot if she has joined, else Tobin's. "The goat sells the mill in the second verse, Garran." "For a whole evening, nobody talks about what comes next. In the morning they will."
   - Knucklebones (s ≥ 3): Ansel beats Tamsin once. "It has been the best game of my life."
   - The haircut, the last camp before the capital: Maud cuts everyone's hair, Garran sits down, and Ansel's joke tonsure "stops being a joke for some weeks".
3. **Morvane: lived history, not explained history** (the director's baker, adapted).
   - The baker's shop above them by the Rolls-house: the youngest made terrible bread, and his mother put the good loaves in the window. Under the palace cellars, another street and another bakery: "We thought that was rather funny, at the time." / "What happened to them?" / "Which ones?"
   - The youngest went to the fords with the levy, and his mother wrote. The letters are now that family's.
   - Kept: the coat, "What happens to them now?", "too tired. ...So am I.", "And when they're rested?"
4. **Narrative invariants.**
   - Chapter `rewards` are now the only way the regalia enter the save (progress.js `grant`; game.js calls it on the Hollowwood, Cassiel and throne wins). The crown's reward is declared on `throne`. The capital chapter's old rewards (torches, a spyglass, a flare), never granted by any code, are removed rather than switched on.
   - test/invariants.test.mjs checks:
     - each regalia comes from exactly one chapter;
     - a grant happens once;
     - game.js stows no regalia by hand;
     - for every subset of chapters won, Morvane names exactly the missing regalia;
     - no chapter reward can be sold.
   - Combat numbers for relics are already covered (engine.test.mjs; shaft.test.mjs for Wren bearing the packed regalia).
   - Route level: tools/invariants.py reads every simulated transcript. The fallen don't speak (the harness now logs who is dead with each talk), Morvane claims only regalia the company never held (the harness logs which regalia are held), and there are no raw speaker keys.
5. **The names.** Kept as built after the third read. The suggested table collides: Aldric sounds like Aldren, Hobb is Hob Pellam (and Sergeant Hobb Lattery), Dav Fenwick meets Ellin Fenwick, and Elspeth would rename Tamsin, the stronger of the pair. The spoken-aloud test caught one of mine: Ned Thatch → Hamo Thatch (Nell is at the ferry).
6. **Prose.**
   - Forty-one stays as unexplained evidence where the Dec 9 decision put it: the wheel's teeth, the Hollow Ring's years and Avel's carved figures. The border crossings, which shared it by accident, become thirty-three (thirty-eight is Tamsin's "Two of them were cooks"). Avel's scholars become nineteen, and Bryony no longer says "Forty-one" when she counts the teeth.
   - The cloak: Wren was five. Bryony's grandmother saw "a big man, with a girl asleep on his shoulder under his cloak". Garran's three tellings of Agnet Fane on the back stair now say "a child wrapped in her cloak. I thought it was her own." Wren's old silver joke became "Then you were both carrying one."
   - Corlis: the two lines changed after the third read stay until the exchange is reviewed whole.

**Reach check and sweep (fourth pass).**
- **A/B sweep, with and without the sceptre** (4 doctrines × 2 seeds, plus 2 order-b routes): balance is the same (216 attempts, 102 late tries, 487 vs 486 casualties, 10 of 10 complete). Bots never hand the sceptre to a unit; in the shaft, Wren bears it.
- **tools/invariants.py:** 0 findings over 23 routes, including 3 classic-mode routes in which up to 11 of the cast died.
- **The reach check found three problems:**
  - The umbrella could never play: it was gated on the square, and no camp follows the square. It is now gated on s ≥ 2.
  - The new joy talks took camp slots from Merrin's readings (gameplay leverage: 0 of 10 routes), the Tolley scene and the Ferrier scene.
  - The fix: joy waits for the major talks (pri 6.9 and 6.8), and the haircut moved out of the camp queue into the capital's arrival, where it reaches 10 of 10 routes. Merrin's readings are back to 10 of 10.
  - The cost: the pot drum and knucklebones play only for a player who rests more than the bots do (0 of 10 bot routes).
  - Bryony's dice (the cloak line) are back at pri 7 and reach 5 of 10.

**Fourth blind read (Dec 10), Act III in context.** Three readers, one route each (unasked, queen, sister endings). Each read the whole act from the capital arrival to the spring, with the stair and the light.
- **Morvane's opening** (1–5 for same writer / effect / clarity): 4/4/2, 4/3/2, 5/4/2. Nobody now calls it a different hand, and all three say he speaks "as someone who lived it". Best lines: the good loaves in the window, "Which ones?", "So am I." What still fails is clarity: nobody can say what "let the seat ask through one of you" means, or which twin "Highness" is. All three name "I have been ready for this a long time" as villain boilerplate, against the tired man just drawn.
- **Seraphine has a middle.** Every reader listed the well game, the boots ("wrong about Maud") and the cheese. Two called the cheese kind without thanks; one nearly missed it. All would feel losing her. All three say she thins to a plot function after the gate.
- **Joy:** the tonsure was the top moment for all three readers. The haircut, the boots and the bread are named. But the descent, from the barrows to the council, is still uniformly grave: the company stops enjoying each other there.
- **Remembered a year later:** Garran ("He sat down", "Pass the bread"), Maud (the boots, the sixth bowl, the haircut), Seraphine (the cheese, the ugly laugh), Morvane (the bad baker's son). Tamsin, Merrin, Rook and Corlis read as "positions, not people".
- **Real slips:**
  - Rook "has climbed a tree" after an underground battle (recruits.js 153: an after-fight talk not gated on being above ground).
  - The Star's deadline drifts ("over the well" / "over the palace" / "all its season").
  - Morvane says the same thing twice: "answer afraid" / "answer frightened".
  - "Twelve years" appears five or six times.
  - Advice-round farewells read "like a panel".
  - Lecture lines: Edric / "Write him out" / Varo, payoffs for documents a route never saw; Merrin's "The Well-Cities asked out loud…"; "the whole of" twice.
- **Harness artefacts, not the game:** split record lines and run-on level-up text, scenes shown twice where the bot left and re-entered a room, and "End of Act II" at the top of the packet.

**Acted on after the fourth read (Dec 10):**
1. **Morvane's ask, said plainly.**
   - "Sit in that seat, Highness. You, or your sister. I do not mind which." / "Whoever sits, the seat asks the whole realm through them, tonight. Let it ask one thing. Peace. Only that."
   - "I have been ready for this a long time" became "...I am not good at this. I will do it anyway."
   - The talked-down aftermath no longer repeats the council's "frightened": "Then you will ask them out loud. Well. I will be listening."
2. **One more ordinary beat for Seraphine, in the descent** (beforecrown.js, the benches). She puts her boots up on the bench in front, "Nobody in Veyr ever let her", and Wren sits beside her and does the same.
3. **Warmth in the descent, and a home for the pot drum.**
   - The descent (beforecrown.js): Tamsin won't go near the well's edge, "for scholarly reasons" ("What reasons?" / "Falling in.").
   - The pot drum left the camp queue for Thale's ferry-house night before the dawn fight (exile.js farewell), where every route passes. It is Thale's pot, and by midnight he is playing it. "For a whole evening, the morning doesn't come up."
4. **Slips.**
   - Rook climbs "the highest thing in reach", not a tree underground.
   - The Star has two deadlines, on two nights: over the palace for the square (unchanged, as the chapter's goal says), and its light reaching the bottom of the well for the descent. Thale now says that ("Until the Star's light reaches the bottom of the well"), and the shaft's aftermath says "There is time now" before "all its season".
5. **A human moment each for Tamsin, Merrin and Corlis** (beforecrown.js).
   - Tamsin: the well's edge (above).
   - Corlis at the moulds: "My mother cast pots in Greywater. She said moulds were for people who couldn't make a thing twice." / "...She'd have stolen these."
   - Merrin at the stone tree: he ties a strip of his cuff under a free nail. "For the lamp-men at Avel. They would have liked a tree."

### The director on the fourth pass (2026-12-10)

**Kept, almost all of it.** "The changes are becoming smaller in length but larger in characterization." Morvane now has a motive rather than a philosophy ("You, or your sister. I do not mind which."; "I am not good at this. I will do it anyway."). "Let it ask one thing. Peace. Only that." stays until the next blind read. Morvane should not become less eloquent, only more recognisable as a person.

**Acted on:**
- **Seraphine's boots, after the director's prose.** The absence of the reprimand, not an explanation of it: she looks at her boots "as if somebody might come and tell her to take them down." / "Nobody does." "Nobody in Veyr ever let her" is cut. This adds to her middle but doesn't complete it: she still needs to make decisions, misjudge people, and have relationships that don't run through Wren.
- **Merrin's strip of cloth stays his alone and must not become a motif.** Checked on every route: Merrin only joins after the Avel night, where he calls himself "the College's lamp-keeper, which is to say the last one", so the gesture is always earned. "Lamp-men" became "lamp-keepers", his own word, so it can't be mistaken for the lamplighter (the answerer strand). Technical reach and narrative appropriateness are checked separately.
- **Corlis's mother stays.** Through one contradiction (pride in casting things, and she'd have stolen these), Greywater gains an industry, a family and a working culture.

**New direction:**
1. **Cultural archaeology.** Ancient people who were ordinary, and remarkably like the company. Not every discovery reveals a terrible secret; the most unsettling one may be that the vanished lived perfectly ordinary lives. Examples:
   - children's height marks on a buried doorway;
   - a mould Corlis recognises;
   - a drainage channel under a temple;
   - a melody the company knows, carved on an instrument;
   - an unfinished letter in a wall;
   - a present-day superstition in an ancient mural;
   - a kitchen under a royal chamber.

   Build the ancient on the ordinary; don't abandon the ancient. "The greatest dark fantasy worlds feel ancient because generations of ordinary people have lived in them."
2. **Emotional rhythm: contrast, not unbroken escalation of suffering.** The pot drum before the dawn fight is the model: joy just before danger gives the player something to lose tomorrow, and it belongs to a particular person (Thale's pot).
3. **The companions' social life.** Next, develop the relationships between companions rather than each one's with Wren:
   - who Maud dislikes travelling with;
   - whom Corlis seeks out when he can't sleep;
   - who makes Thale laugh;
   - whom Merrin misunderstands;
   - what Seraphine tells someone that she would never tell Wren.

   This is Fire Emblem's supports with a novel's subtlety: friendships, grievances and loyalties emerging through repeated ordinary encounters. "A company should have a social life that continues when its protagonist leaves the room." (Scenes, not a support system: no new mechanics, and not the rejected companion-remembering system.)
4. **The next blind read asks different questions**, of complete play-throughs, before readers see any score or learn which scenes changed:
   - Which companion would you most enjoy an evening with?
   - Which character would you least want to lose?
   - Describe Seraphine without mentioning her royal status.
   - What does Morvane actually want?
   - What do you remember about Avel?
   - When did the company last seem genuinely happy?
   - Which character could you recognise from dialogue alone?
   - Which place would you return to after the ending?
   - Which small moment stayed with you?
   - What do you imagine these people doing ten years later?

**Fifth blind read (Dec 10): complete play-throughs, the director's ten questions.** Three new readers, one whole game each (routes ending unasked, queen and sister). No scores, nothing about what changed. Packets had system noise and repeated room visits stripped.
- **An evening with:** Maud, all three. Practical love shown in acts: the haircut, the boots she let someone else take credit for.
- **Least want to lose:** Garran, all three ("If he died, the last page couldn't happen").
- **Seraphine without the crown:** all three could do it at length. Starved for ordinary things (the banquets, the cheese), the ugly laugh, loves and is furious with the people who raised her, "Who cuts your hair?" at the parley, would choose to stay with the ones in stone. One named the boots ("waits to be told off"). Her middle now exists for readers.
- **What Morvane wants:** all three answered: peace, asked once of a realm too tired to refuse, and he is tired too. All believe him. "And when they're rested?" read as the real answer. Still open: what he wants for himself, and why he chained Seraphine if he loves her.
- **Avel:** remembered vividly as a place (the charter against blades, the five accounts, Merrin's lamp, the captains at cards, "copy the hole too"), "a set more than a place I lived in".
- **Last genuinely happy:** the pot drum at the ferry-house, all three, with the same quote ("For a whole evening, the morning doesn't come up"). After it, happiness comes in pairs (the sisters), not as a company.
- **Recognisable by voice:** Garran, Maud, Kit, Seraphine, Nan, Hob, sometimes Thale and Ansel. Not: Tamsin and Merrin ("one scholarly voice"), Corlis, Rook. Bryony and Odile "join and then nearly disappear" (Bryony never speaks after Act I).
- **Return to:** Hollowmarch's green (2), the Hollow Folk court (1). Close behind: the city with no name and its Tuesday gardener.
- **Small moments:** the sixth bowl, the gate left on the latch, the buckle, Nan's shawl "the right way round", "You fell through the washing", "Pass the bread".
- **Ten years on:** every reader imagined lives (Garran called father on his step, Maud an elder who still cuts hair, Tamsin failing to get the College to file the tally post, Morvane above the bakery).
- **Shared complaints:**
  - The advisers before the choice read "like position papers".
  - The ending's three years pass too fast.
  - Mechanics intrude: coin totals, bracketed battle notes, Kit's purse line verbatim five times.
  - Act II's one-line conversions (Hew, Sim, Ulla) feel like a mechanic.
  - "Backs to a door" is told twice.
  - Aphorisms: "Nothing here stays done", "the trouble with the good forgeries", "You were both just busy", "Somebody always ends up writing it down".
- **Slips:**
  - "Cobb's fire is lit" (exile.js): the Amos rename had missed an escaped apostrophe. Fixed.
  - Odile's past tense about Nan plays before Nan's death is shown.
  - Ysolde's beat at Cassiel is unclear (died, left or refused).
  - An "After the fight… we let them burn it" scene with no battle the reader could place.
  - An unattributed "'Jory says…' she says".
  - Split "(In the… packs.)" pages: long receipt lines spill over a page.
- **Harness gaps, not the game:** the Hollow Ring's and Rook's arrivals after Hollowwood happen in after-battle lines the transcript doesn't log.

### The fifth pass: shared life (2026-12-10)

The director's note on the fifth read: three readers independently found the game's strength in **the experience of belonging to a company of people** (the haircut, the boots, the sixth bowl, the pot drum, the gate on the latch), not in the mythology. The governing principle of the next pass is not more lore, tragedy or philosophy, but **more shared life**. Morvane's peace is more interesting once the player has felt what peace is like. The company should increasingly embody the alternative to his solution: imperfect people who keep choosing to live together without being compelled to. The goal: **make the player miss the company after the game ends.** "Return like Final Fantasy" means coming back because you wonder how someone is doing.

- **Relationships, not dialogue.** The weak companions need relationships that don't run through Wren. Wren should sometimes be a guest in somebody else's friendship: arguments she doesn't settle, jokes she doesn't get, memories she wasn't there for.
- **Distinguish companions by what they notice, value and misunderstand** (proposed developments, not established canon):

| Character | Defining quality | Contradiction |
|---|---|---|
| Tamsin | wants to understand | cannot tolerate uncertainty |
| Merrin | wants to preserve | knows some things deserve forgetting |
| Corlis | understands obligation | resents being depended on |
| Rook | values independence | secretly enjoys being expected |
| Bryony | notices others' needs | dislikes being cared for |
| Odile | believes in healing | cannot forgive certain injuries |

- **The director's three scenes** (Tamsin and Merrin at an abandoned schoolhouse; Rook and Corlis, someone waiting; Bryony and Odile, the difficult patient) are examples to adapt.
- **The company after the ferry-house.** Darker without being uniformly miserable; happiness grows more valuable as things get worse. Ideas: a birthday, Kit's disastrous card tournament, Garran asleep during an argument about him, cooking something that tastes of home.
- **Avel should be lived in, not a set:** routines, revisits, changing inhabitants, environmental familiarity.
- **The advisers' round goes.** Keep Maud's. By the choice, the player already knows what everyone fears and wants. The director's model: "Nobody had touched the bread… 'We've been saying it for months.'"
- **The ending needs time, not words:** the first morning, the first spring, three years later, the last page. Leave some futures to the imagination.
- **A narrative relationship test** beside the engine and campaign tests: who speaks with whom away from Wren, which relationships develop across acts, which recruits disappear.

| Priority | Work |
|---|---|
| P0 | Continuity (Nan, Ysolde, the unplaced battle, the unnamed speaker); presentation (no intrusive battle metadata, duplicate lines or overflowing item lists) |
| P1 | A relationship outside Wren for each of the six weaker companions; at least three communal scenes after the ferry-house; Hew, Sim and Ulla given motives and later interactions; the final choice without position papers |
| P2 | Avel revisits; the epilogue as playable returns; repeat blind reads across routes, testing recognition |

### The fifth pass, built: P0 and P1 (2026-12-10)

**P0, continuity and presentation**
- **Nan:** Odile's lichen line plays only after Wren has passed Nan's door (an `after` hook sets it). Otherwise Odile sends her there first.
- **Ysolde:** her letter line in Morna follows the actual outcome (she fell; talked but fell at the mole; she stood).
- **Jory's forager** is named as the speaker. The "unplaced" burned-village battle turned out to be a gap in the transcript, not in the game.
- **Battle notes:** all 23 bracketed "(In the battle…)" notes are gone from dialogue. Each one is now stated in that chapter's goal or intro.
- **Repeats:** Kit's purse line rotates through five variants, and "Backs to a door" is said only once. The overflowing item lists came from the packet builder, not the game.

**P1, company life**
- **The advisers' round** is replaced by the gathering under the Star: bread nobody touches; Garran, Kit, Seraphine and Morvane each placed; one human line each. Maud's line is kept.
- **Hew Cotter, Sim Bracken and Ulla Hask** now have motives and a later beat: Hew finds his father in the porters' roll; Sim walks home to mend his roof; Ulla feeds fourteen. Hew Lasker is now Wat Lasker.
- **Companions away from Wren:**
  - Tamsin and Merrin at the schoolroom (Elspeth, the five-legged horse). Before the shaft, the slate has a new frame bound with Tamsin's bootlace; neither of them mentions it.
  - Rook and Corlis: "You're late." / "Were you counting me?" at the ferry-house, then "On time." at the bakery.
  - Bryony and Odile, the difficult patient, in the mason's yard. Before the crown, Bryony hands Odile a bowl: "Eat. There are always others."
- **Communal scenes after the ferry-house:**
  - the bakery in the City That Left ("Tastes like home." / "It tastes like my mother's, which is not the same thing.");
  - cards before the crown (Hand of Crowns; Seraphine wins nine hands running and apologises for every one);
  - the climb to the council, where Garran settles the snoring argument by falling asleep on the landing.

  These scenes are placed in rooms every route passes through, not in camp slots, so they don't push out Merrin's readings.

**The relationship test** (`tools/relations.py`) checks each act for two things: which companion pairs both speak in a scene where Wren doesn't, and who goes quiet.

On the sweep, counting runs with at least one such scene (of 10):

| Companion | Before (Act II / Act III) | After (Act II / Act III) |
|---|---|---|
| Merrin | 0 / 8 | 0 / 10 |
| Corlis | 0 / 0 | 8 / 8 |
| Bryony | 0 / 0 | 0 / 10 |
| Odile | 0 / 0 | 0 / 10 |

- **Act II still gap:** Merrin, Bryony and Odile still have no companion scene in Act II. That is the next gap if the company is to feel shared before the capital.
- **Balance:** unchanged (216 attempts, 487 casualties, 10/10 complete).
- **Invariants:** 0 findings.
- **Reach:** every new scene plays in 10/10 runs, except Rook's late return (8/10, only the runs with Rook).

**P2** (Avel revisits, the epilogue as returns, repeat blind reads) is recorded, not built.

## Historical and thematic foundations: an exploratory pass (2026-12-14)

From the brief "Historical and Thematic Foundations" (a narrative development pass modelled on the structure of a Dark Souls II retelling, without its content). **Exploratory. Nothing is adopted, nothing in the game changed, and the freeze of 2026-12-10 stands.**

The documents are in [foundations/](foundations/README.md). The pass leaves the mythology alone and works only on the hundred and nine years of Aldren's house, which HISTORY.md covers in a sentence.

- **The question proposed for the family story:** when you love something, what gives you the right to decide for it? It is the kingdom's question ("who decides who gets asked") at the size of a house.
- **The main proposals:** a motive for Aldren (his house was chosen by eleven lords and never answered; feeding a street against his council taught him not to ask); a cost for Edric (he left his brother with it); a name and a country for the queen; the Guard's practice door, and Garran's step read as a guard post.
- **Awaiting the director:** the open questions in foundations/06-LEDGER.md, section E, and the canon loose ends in section C (where Aldren died against where Saltmere is; what Garran knew about Edric).
- **For an independent reader:** 02 and 05 can be read cold; 07 is the key, to be withheld until afterwards.

## The design bible (2026-12-14, the director: "this is priority and takes precedence over all else")

[DESIGN_BIBLE.md](DESIGN_BIBLE.md) now governs. It was written from the narrative manuscripts and not from the game, as an 18-map tactics campaign in the Game Boy Advance tradition. Where it disagrees with anything above (the narrative freeze, "enemy stat changes are not authorized", Garran cannot fall, no supernatural presence), it wins. Story, dialogue and lore work are stopped (the director, the same day: "we will pivot to Fire Emblem gameplay").

Hollowmarch takes the genre's mechanics and keeps its own name, cast, maps, art and item names.

**What the bible asks for against what exists**

| Bible | In the game today |
|---|---|
| 18 main maps | 16 chapter battles under other names. Missing: The King's Toll (ch. 2), The City That Left and Before the Crown as battles (ch. 14, 16; both are walked scenes now). The cellars battle is not in the bible. |
| 4 gaiden chapters | none of the four; the lamp-house and its descent are the nearest thing |
| 26–30 recruits | about 17 who can be fielded |
| 24–30 classes, branching promotions | 7 base, 7 promoted, one branch (Garran's Keeper) |
| Deployment 6, then 12–14 | 6 to 11 |
| 20 levels + 20 promoted | one track of 20; rank given at level 4 with an insignia; the level is not reset |
| Weapon durability | **built today** (below) |
| Weapon ranks, luck, build and rescue | none |
| Supports C/B/A | none; the camp scenes are the material |
| Enemy levels 1–7, 8–17, promoted | the label climbs to 18; the numbers do not (below) |
| Permadeath for all but a few | classic mode exists; Wren, Garran and Tamsin cannot be lost |
| Endings from what the player holds | all five are a menu at the well-head |

**Measured the same day: the foe does not grow.** Eight campaigns (four styles, two seeds, no forced wins), each battle's opening matchup logged by the harness (`matchup`: the share of a foe's health one of the company's attacks removes on open ground, averaged over every pairing, and the same the other way).

| Battle | Company level | Company attack / speed | Foe attack / speed | Foes promoted | Dealt : taken |
|---|---|---|---|---|---|
| The fords | 1.8 | 13.6 / 8.6 | 15.2 / 6.8 | 0% | 0.9 |
| Greywater | 3.5 | 15.5 / 7.7 | 14.9 / 6.5 | 0% | 1.2 |
| Crownfall | 4.8 | 16.2 / 10.3 | 15.3 / 7.3 | 0% | 1.8 |
| Avel | 10.2 | 19.1 / 12.1 | 16.9 / 10.3 | 0% | 1.9 |
| The capital | 13.0 | 20.7 / 12.6 | 16.2 / 8.0 | 0% | 3.5 |
| The cellars | 15.5 | 22.1 / 13.4 | 15.3 / 8.7 | 0% | 5.5 |
| The shaft | 16.3 | 21.9 / 13.7 | 16.3 / 8.2 | 0% | 4.0 |

A chapter's `foeLevel` sets only what a foe is worth in experience. Its numbers come from `foeGrowth`, which is 3 or 6 levels in every chapter from the Hollowwood to the shaft. So the company gains sixteen levels and a promotion while the enemy stands still, and from the Hollowwood on every battle but the harbour is won at the first try. This is the cause the tactical-depth pass was looking for. The bible's section 9 is the fix: foes whose numbers follow their level, and promoted foes in Act III.

**Built: weapons wear out (bible, section 4).**
- Every weapon but the staff has uses (`WEAPONS[id].uses`, from the bible's table: 46 for the plain sword, 16 for the Horseslayer, 25 for the Oathblade). A blow that lands costs one; a tome costs one each time it is cast. At none the weapon breaks, its bearer strikes no more in that exchange, and takes up the next weapon they carry and can wield. With none, they are unarmed until handed one (`engine.js` `wear`, `weaponOf`; the rule is `wear`, on by default).
- Uses carry from battle to battle in the save. A weapon saved before this comes back whole.
- Hob sells the five plain weapons (250, the tome 300), buys worn ones for less, and his wall scrolls. Away from him, anyone unarmed before a battle takes a weapon from the packs, or the company buys a plain one on the road for 350 (`progress.js` `rearm`); the battle's opening lines say so.
- On the field a break shows over the bearer, and the unit panel shows the uses left.
- Tests: `test/wear.test.mjs` (6); 201 pass. Eight campaigns complete with it on: 2 to 7 weapons break in each, 1 to 4 times somebody is left unarmed, and the company always has the coin. Garran's Oathblade breaks around the Hollowwood in every run.
- Not done: the bible's iron, steel and silver tiers and weapon ranks; the campaign bot does not save a good weapon for when it matters.

**Next, in order:** foes that grow with their level and promoted foes in Act III; the two-track levels and branching promotions; supports; the larger roster and deployment; the missing chapters and the gaiden; who can be lost.

## The character-first layer (2026-12-14, the director's note, after the bible)

**The finding.** The game made its people respectable before it made them likeable. Everyone is thoughtful and restrained, every scene means something, and round the fire the talk always turns reflective. The games the bible follows make you fond of people with very little dialogue, in three layers: the authored story, the relationships between characters, and the player's own history with a unit. Hollowmarch has worked almost entirely on the first.

**Rules for anything written from here on:**
- A personality first, depth later. Someone may be ridiculous, vain, cowardly, a show-off or wrong, and stay that way.
- Scenes may simply be entertaining. Not every object pays off; not every quarrel is settled.
- Relationships that have nothing to do with Wren, the Crown, the Star or the Throne.
- Sincerity: a knight may do something worthy of a knight, and a victory may just be enjoyed.
- Everyone wants something after the war (an inn, a fencing school, somewhere warm), so that keeping them alive matters.
- The test for a scene is whether you look forward to seeing those people again.

**Targets (the note's):** 24 distinctive playable characters, 12 friendships and rivalries that predate the march, 30 support pairs (90 conversations), 12 recruitments particular to the person, 24 personal endings, two promotion paths per base class, 5 to 8 camp activities.

**Built: supports (`supports.js`; bible, section 5).**
- A pair with a support earns 2 points for a battle won with both on the field, and 1 more for each of the company's turns they end side by side (`engine.js` `endPhase`, `B.near`). At 6, 16 and 28 points their C, B and A conversations can be heard.
- An earned conversation plays on the road after a battle or at camp, one at a time; the pair that has heard least goes first. Hearing it raises the rank.
- Within three tiles of a partner, each rank heard is +5 to hit and +5 to avoid (capped at four ranks' worth); at two, blows land 1 harder; at three, they take 1 less (`engine.js` `bondOf`).
- The company screen lists each person's supports.
- **Eight pairs, 24 conversations:** Tobin and Corlis (a sword for eleven; the A conversation puts Tobin's Sword in the packs), Maud and Tobin (the inn), Kit and Dunmore (seven big ones), Odile and Ansel (patients), Tamsin and Maud (the knee), Garran and Kit (eggs), Wren and Kit (a hatband), Garran and Maud (a chicken called Sergeant). Tobin and Corlis is the director's own example, with "make" changed to "get": Corlis is a sellsword, not a smith.
- Tests: `test/supports.test.mjs` (6), including that every line fits a page and that no support mentions the regalia; 207 pass.
- **In the sims:** nine campaigns that finished reach 4 to 7 conversations each, because the bot hears one talk after each battle and seldom camps. Points are not the limit (the busiest pair has 54 by the end). A player who camps will hear more; whether that is enough for 30 pairs is open.
- Not built: the other 22 pairs, personal endings, supports for anyone after Dunmore (Rook, Ysolde, Merrin, Seraphine), and a way to choose which conversation to hear.

**Built: personal endings (`afterwards.js`; 2026-12-14, the director: "write the personal endings").**
- After the spring and before the end card, a roll: one card for everyone who marched, saying what they did with the rest of their life. Thirteen people: Maud, Ansel, Tobin, Tamsin, Corlis, Kit, Odile, Dunmore, Tolley, Rook, Bryony, Ysolde, Merrin. Wren, Garran and Seraphine are not in it; the ending and the spring are theirs.
- Each card pays the want planted in that person's supports: the inn, the fencing school, somewhere warm, the sea.
- **The fallen** (classic) get a card too: where they fell, and one line for what that left undone ("There is no inn on the Greywater road."). `game.js` now records the battle a death happened in (`roster[name].fellAt`).
- **Paired endings:** two who reached an A support and both lived share one card (five written: Tobin and Corlis, Maud and Tobin, Kit and Dunmore, Odile and Ansel, Tamsin and Maud). Someone in two such pairs goes with whoever they fought beside more. An A support with Garran or Wren adds a sentence to the other's card (the chicken, the fiddler, the girth).
- Ysolde's card changes if Garran is dead. Nothing else depends on which of the five endings was chosen.
- Tests: `test/afterwards.test.mjs` (5); 212 pass. A full casual campaign plays through the roll to the end card. No sim has reached the roll with someone dead: the classic bot run failed earlier in the campaign, so the fallen cards are covered by tests only.

**Built: the enemy grows (2026-12-14, the director: "build the enemy scaling fix"; bible, section 9).**
- **The rule** (`engine.js` `FOE = { from: 5, curve: 0.4, rank: 17, cost: 4 }`, story battles only):
  - up to level 5 (Crownfall) a foe is its class and its chapter's `foeGrowth`, so Act I is as it was balanced;
  - above that, each foe level adds 0.4 of a level's expected growth, on top of the chapter's `foeGrowth`;
  - at level 17 a foe is promoted. Its rank stands in for 4 of those levels, so a promoted foe is a little stronger than the level below it and moves and reaches further, but it is not a cliff. Bosses are three levels up, so they hold rank first.
- **Three chapters had no foe level** (the old wood, Cassiel, the harbour chain): their foes were level 1, worth little experience and outside any curve. They are 8, 10 and 10 now.
- **Tuned on campaigns, not single battles** (four styles, no forced wins):

| Setting | Campaigns finished | Act III, damage dealt : taken | Walls after Act I |
|---|---|---|---|
| before | 31 of 32 | 4.0 to 5.5 | none; every battle won at the first try |
| curve 0.5, rank 16, no cost | 2 of 8 | 1.0 | the capital, the cellars, the shaft |
| curve 0.5, rank 17, cost 4 | 7 of 12 | 1.8 to 2.5 | 4 campaigns |
| **curve 0.4, rank 17, cost 4** | **10 of 12** | **2.0 to 2.8** | **none** |

- **At the chosen setting**, per battle from the Hollowwood on (10 campaigns): won at the first try in 60% (the capital, the shaft), 70% (the cellars), 80% (the Hollowwood, the Square), 90% (the harbour, the processional way) and 100% (the rest); every one won within the five tries. The company loses 2 to 3 people in the capital, the Square, the cellars and the shaft, where it used to lose about one or none. The lamps and the upper ferry stay easy, which the bible asks for ("every few chapters a lower-intensity map").
- The two campaigns that did not finish are the reckless style in Act I (the fords on seed 3, as before today; Greywater on seed 1, first seen after supports went in). Act I's foes are unchanged by this.
- Promoted foes are drawn as their base class: there is no art for an enemy of rank.
- Tests: `test/foe.test.mjs` (6); 218 pass.
- Supersedes "Enemy stat changes are not authorized" and section 5 of TACTICS_III.md. The matchup log (`matchup` in each battle record) is the measure to rerun after any change to classes, levels or weapons.

## Milestone 1: RPG foundations (2026-12-14, the director's development directive)

**The directive:** finish a complete GBA-era tactical RPG; the bible is the specification. Milestone 1 is the RPG layer, in order: two level tracks, branching promotions, growths and caps, weapon ranks, iron to silver and specialised arms, luck/constitution/weight, then recalibration. Map lunges stay; no side-view art.

**Status: built, and recalibrated against four play styles × six seeds.**

1. **Two level tracks** (`engine.js` `LEVEL = { per: 100, cap: 20, promote: 10, tier: 20 }`, `effLevel`). Unpromoted 1–20, promoted 1–20; promotion with an Insignia from level 10 resets to level 1, and experience counts a promoted unit as 20 levels higher. The company screen and the level panel show both.
2. **Branching promotions** (`PROMOTIONS`): each base class has two branches with different jobs.
   - Duelist: Blademaster, or Marcher (sword and bow, on foot).
   - Warden: Bastion, or Vanguard (mounted, lance/sword/axe).
   - Reaver: Ravager, or Housecarl (axe and bow).
   - Archer: Marksman, or Outrider (mounted bow and sword).
   - Arcanist: Magister, or Spellrider (mounted tome).
   - Rider: Paladin, or Banneret (adjacent allies +10 hit and avoid; lance and bow since Dec 15, to fit the director's art, was lance and sword). Since Dec 15 a promotion that takes up a new kind of weapon comes with that kind's plain weapon, at rank E (progress.js issueArms): in hand, or in the packs if hands are full.
   - Mender: Hierarch, or Wayfarer (mounted staff).
   - Garran's Keeper branch from the oath scene stays.
3. **Growths, promotion gains and caps.** Class growths now include luck. Personal growth and base adjustments for fifteen named people (`PERSONAL`). Garran's growth is the lowest, as the bible's veteran. Caps: 20 per stat (luck 30, HP 60) unpromoted, 25 promoted. The promotion gain is the difference in class bases.
4. **Weapon ranks** E/D/C/B/A/S at 0/20/50/90/140/200 points: 3 per exchange in which a blow lands, 3 per heal. Rank-up is shown on the map. Recruits start with ranks from their level and kit. An issued chapter weapon raises its bearer to its rank, so a story item is never unusable.
5. **Equipment** (bible table numbers): iron, steel (D), silver (A), killing and keen weapons (C), quick weapons that strike twice (B), Armorslayer/Horseslayer/Hammer, javelin and hand axe, longbow (range 2–3), tomes (Ember, Gale, Thunder, Wildfire, Squall, Stormcall), Restoring Staff (heals 25, 15 uses).
   - Shops: Hob adds steel and the longbow; armourers in Cassiel (Teodor Vass) and the capital (Wenna Coyle: silver, quick, Stormcall, Insignia).
   - Chapter spoils from Crownfall on add steel, specialised arms, Insignia and, at the capital, the Genealogist and the processional, silver and quick weapons.
   - Chapter coin is extended to every Act II and III battle.
6. **Luck, constitution, weight.** Hit +luck/2; avoid is attack speed ×2 + luck; crit −defender's luck. Attack speed = speed − max(0, weapon weight − constitution), and doubling uses attack speed.
7. **Recalibration:**
   - **Garran starts a Paladin at the bible's numbers** (HP 33, Str 13, Skl 13, Spd 10, Def 12). The company now reaches Cassiel near level 9, not 15. Cassiel's and the harbour's extra foe growth was 6, set for a company at 15; it is now 3, like the other midgame maps. Foe levels stay on the bible's midgame range (8–17).
   - **Foe equipment:** story foes carry steel from level 8 (one in three) and most carry it from 13. Bosses carry it from 8.
   - **AI:**
     - A foe that a living ally can talk down is less eager to kill that ally.
     - A protected prisoner is freed only when the tile is reasonably safe.
     - Whoever is sent to the harbour winch stays sent; it used to be "whoever is nearest", recomputed every step, and nobody arrived.
   - **Bot (harness):** promotes everyone who is ready, choosing branches by seed or doctrine. It hands out weapons, buys main-kind upgrades and Insignia, and keeps slayer weapons at the back of the kit.

**Campaign sims, seeds 1–6, no forced wins:**

| Build | Finished | Where the rest stopped |
|---|---|---|
| Before (HEAD) | 21 of 24 | reckless: Greywater, the fords, the harbour |
| M1, first complete build | 16 of 24 | Cassiel ×2, the harbour ×4, Crownfall ×2 |
| M1, Cassiel/harbour growth 3 | 18 of 24 | the harbour ×4 (winch never reached), Crownfall ×2 |
| M1, winch runner fixed | 22 of 24 | Crownfall ×2 (reckless) |
| **M1, WEXP 3 per hit (current)** | **21 of 24** | **Crownfall ×3 (reckless)** |

- Restrained, mixed and peaceful: 18 of 18. The reckless style (fights everything, never talks) finishes 3 of 6. It loses Wren at Crownfall on turns 4–6; the baseline lost three reckless runs in Act I and the harbour.
- A finished campaign promotes 9–13 people. Ranks end mostly C/B, with one A per campaign in 15 of 21 runs (Wren's sword or Tamsin's tome). Coin ends between 1,100 and 2,400.
- Tests: `test/foundations.test.mjs` (14) and updated engine, foe and Square tests; 236 pass.

**Known gaps:**
- The bot never buys silver or quick weapons at the capital: it reaches the rank too late for its shopping rule. Silver reaches the company as spoils.
- Promoted foes and the new branches are drawn as their base class.
- A unit cannot carry both a staff and a tome (the Wayfarer heals; the Spellrider attacks).
- Crownfall under reckless play is the weakest point in the curve.
- Classic mode and save/load round trips were tested in the unit tests (`keep`/`fielded` carry weapon experience and rank), not in a classic-mode campaign sweep.

## Modern battlefield interaction (2026-12-14, the engineering direction)

The director's engineering direction: GBA Fire Emblem's rules, a modern strategy game's interface, and no rewrite. It asked for an assessment, then a bounded improvement to battlefield navigation.

**Assessment against the direction**

- *Already implemented:* a deterministic, event-emitting rules engine (rules/engine.js: apply(B, action) → events, seeded dice, AI policies, forecasts) used by play, tests and headless sims alike; per-unit movement and strike ranges; combat forecast (damage, hit, crit, doubling, triangle); kill chance on talk-down targets; animation speeds (normal/fast/instant), replay of the last action, hold to hurry; reduced motion ("calm"); permadeath (classic); muster.
- *Implemented but needs improvement:* threat display (one enemy at a time, until this pass); forecast explanations (numbers shown, reasons not); autosave/suspend (between battles only); scalable text (the game scales by whole numbers only).
- *Missing before this pass:* camera, zoom, pan, touch, pinch, wheel, high-DPI rendering, click/drag separation, unit cycling.
- *Intentionally deferred:* minimap (every field fits the screen at fit zoom, so a minimap shows nothing a single key doesn't); semantic zoom tiers (there's no zoom below fit to give them meaning until a field is larger than the screen); rewind and difficulty modifiers (rule changes, not interface changes); dialogue history; inventory sorting and side-by-side comparisons (Phase III).

**Built**

- `stage/view.js`: the camera as a pure object (no DOM, clock, dice or rules). Screen↔world transforms, cursor-anchored zoom that stays anchored while it eases, drag-pan, bounds, fit, keep-in-view, edge scroll, and `wheelIntent` (wheel zooms, ctrl+wheel is a trackpad pinch, sideways scroll pans). Fields larger than the screen will fit by zooming below 1 with no further change.
- `stage/gesture.js`: tap, drag and pinch told apart. A press that travels more than 5 CSS px, or that ever shares the screen with a second finger, can never become a tap.
- `tactics.js`: the field layer, overlays and units are drawn through the view. The cursor, info panels, menus, forecast and damage numbers are placed through it but stay at interface size. The cursor follows the keys and the enemy's actions; a resting mouse re-points as the field slides under it. Added: Tab/shift+Tab unit cycling, T for every enemy's reach at once (hatched as well as tinted, so it doesn't rely on colour), C, 0, +/−, shift+arrows, and E for edge scrolling (a stored setting).
- `game.js`: pointer events (mouse, pen, touch) replace mouse events, plus a non-passive wheel handler. The canvas is now drawn at the screen's own resolution (whole-number CSS scale × devicePixelRatio), so fractional zoom stays crisp. Every screen still draws in 320×180 through a base transform. Off the battlefield a press acts at once, exactly as before.
- `stage/fx.js`: the dusk veil was sized from the canvas; it's now the field's 320×180.

**Checked:** `npm test` passes 255/255, 21 of them new (test/view.test.mjs). They cover the transforms, anchored zoom, bounds, pinch, click versus drag, right-click, edge scroll, purity of the camera modules, and a battle played with and without camera movement between actions giving the same result. In the browser (Playwright at 1.5× device pixel ratio, prologue): wheel zoom on a unit, a drag that didn't select, Tab then a tap selecting a unit at 2.7× zoom, a two-finger touch pinch that didn't tap, the threat overlay, fit, and a move-and-menu at zoom. The battle state was identical before and after the camera work. Title and room screens render correctly at the new resolution.

## Gameplay completion (2026-12-14, the director's direction; the five release gates)

The camera is accepted and closed. Side-view animation and graphical work are deferred. The aim is a mechanically complete game, judged by five gates: mechanics, campaign, balance, playability, enjoyment.

**Completeness against GBA Fire Emblem (FE8 as reference)**

| System | State |
|---|---|
| Combat calculation, attack order, triangle, effectiveness, attack speed/doubling/constitution, crits | Complete (engine.js strikeStats, forecastAt, sequence) |
| Terrain and movement costs, fog | Complete |
| Weapons, durability, ranks | Complete (wear and break events; ranks E–S) |
| Classes, growths, branching promotions, two level tracks | Complete (Milestone 1) |
| Recruitment (talk, bribe, story joins), deployment (muster with field cap) | Complete |
| Healing, rally, arts, supports (C/B/A bonds) | Complete |
| Enemy AI (policies, errands, memory) | Complete |
| Objectives (rout, commander, seize, escape, defend/time, protect), reinforcements | Complete |
| Shops (Hob, Cassiel, the capital), packs (convoy), chapter coin and spoils | Complete |
| **Trading in battle** | **Missing → built** |
| **Choosing the weapon at the forecast** | **Missing in the interface (the engine supported it) → built** |
| **Explained forecast** (why, kill/death odds) | **Numbers only → built** |
| **Suspend and resume during a battle** | **Missing → built** |
| **Promotion preview** | **Missing → built** |
| Rescue/drop, flying units | Missing; Milestone 2 in the bible's order |
| Shop comparison with what people carry | Partial (who can use it); not built this pass |

**Built**
- `engine.js`: `trade` (give, take or swap with an adjacent ally; five items at most; the Veyrian Mercy never changes hands; the equipped weapon stays valid), `tradePartners`, `CARRY`, and `runCommand`. A battle is now its seed plus a list of plain commands (`{a}` player action, `{ai}` enemy action, `{end}` phase end, `{t}` trade). The AI is consulted again on replay, so its memory matches.
- `tactics.js`: every change to the battle goes through `command()` and is recorded. Added: a trade action that doesn't use up the unit's turn, weapon choice with left/right in the forecast, and a second forecast panel with kill and death odds plus the reasons. `resume(log)` replays a record without animation.
- `game.js`: the five battle entries (prologue, chapters, bands, the wick-room, the chambers) record their entry and the march as it stood before the battle. The record is written at each quiet moment of the player's phase, under `<save key>/battle`, and cleared when the battle ends. The title screen offers "resume the battle". Story bands whose ending is a function can only be begun again.
- `companyview.js`: promotion shows a preview (stat gains, move, weapons, feature) and asks for confirmation; the Insignia is spent only on "pin the badge".
- Font: a `<` glyph.

**Checked:** `npm test` passes 260/260 (new: test/suspend.test.mjs covers trade rules and replay equivalence at four cut points × three seeds, including the dice afterwards). Browser (prologue): attack/trade/wait menu, weapon switching in the forecast, a give in the trade menu, the battle saved after two commands, a page reload, "resume the battle", and an identical company afterwards. Promotion preview and confirmation in the company screen.

**Balance (4 styles × seeds 1–6, no forced wins)**
- 21 of 24 campaigns finish, the same as Milestone 1. All three failures are the aggressive style at Crownfall (seeds 1, 3, 5).
- **The difficulty curve is inverted.** Per attempt: prologue 55% won, Crownfall 44% with 7.0 of the company down on average, Cassiel 62% with 7.3 down, Greywater 73%. In Acts II and III, the harbour, Avel, the lamps, the exile, the genealogist and the processional are won on the first try in every run, mostly with under 2.5 down. The hardest fights are in the first third.
- **Coin piles up.** Finished campaigns end with 1,100–2,400 unspent. Purchases are steel lance, Thunder, pavise and steel bow; silver and quick weapons are rarely bought (the Milestone 1 gap stands).
- **Weapons that break:** the Oathblade (Garran's sworn sword) breaks 25 times in 24 runs; killing edges 17; Lamplight 17.
- **Experience concentrates:** the first six take 69% of actions (67–75%); 10–15 people are fielded across a campaign.
- **Duels** (`E.duels`, open-field, both strike orders, 3 seeds): Arcanist 85% and Magister 76% top their tiers, because a tome counters at range 1 and 2 against units with resistance 0–2. Archer (3%), Marksman (31%) and Outrider (2%) lose open duels, which is their role (no counter at range 1). The lab uses only each class's main weapon, so it underrates hybrids (Outrider's sword, Marcher's bow). Among promotions, the second branches sit 39–65% and the first branches 31–76%, so both branches of each class are competitive.
- Branches chosen by the bot: Paladin 36, Blademaster 24, Marcher 24, Marksman 23, Outrider 19 … Ravager 9.
- Reading between choices: up to 103 pages in the home interiors (narrative; not acted on).

**Not changed, for the director:** the inverted curve (raise Act II/III foe levels or growth, or soften Crownfall and Cassiel), the gold surplus (prices or coin), the Oathblade's durability, and magic's strength in duels. Each changes the balance and needs its own sweep afterwards.

## Milestone 1.5: tactical identity and campaign balance (2026-12-14)

Controlled experiments, one variable at a time, against the instrumented baseline (`docs/balance/baseline-2026-12-14.json`; `python -I tools/sweep_report.py <dir> --compare <baseline>`). Every sweep is 4 doctrines × 6 seeds, run from a frozen copy of the game, with no forced wins. "1st" means won on the first try (per campaign that reached the battle). "Per attempt" counts retries.

**Experiment A: ease the early game, selectively** (`docs/balance/m15-expA.json`)
- Prologue: Rhosk carries an iron sword, and one reaver is removed from the field.
- Crownfall: the first riders arrive on turn 5 (was 4).
- Cassiel: the turn limit is 18 (was 16), because careful play ran out the clock.

**Experiment B: three late encounters, each a distinct problem** (data only, existing mechanics). Measured first from fixed chapter-entry snapshots (3 baseline saves × 3 policies × 20 seeds), then in full sweeps.
- **The Exile: survival and movement.**
  - Hunters come down the mountain path behind the house every turn from 2 to 10, so standing still gets you swamped.
  - The riders come up the road ahead on turn 3 (was 6).
  - The battle must be won by the end of turn 10 (was 12).
  - Nell's rope now delays the later boats by 3 turns instead of removing them.
- **The Lamps: divided attention.**
  - Anyone can light the two plinth lamps; only Merrin can light the great lamp.
  - Merrin must live (`protect`).
  - Two survivors hide in standing hall rooms on a clock (turns 5 and 6), with a vulnerary and an elixir as rewards.
  - The dark sends pairs, and from turn 5 also over the east terraces.
  - Dawn is now a loss, not a win: the lamps must be lit by the end of turn 14 (was 12).
- **The Processional: timing and formation.**
  - The Hand come down the road behind the company on turns 3, 5 and 7.
  - The stair is sealed after turn 12 (was 14).
  - The dropped page is gone after turn 5.
- Snapshot track, baseline → redesign: Exile 98% → 74%, Lamps 100% → 97%, then 88% once dawn stopped counting as a win, Processional 99% → 77%. The Exile's losses fall on the bot that holds ground, which is the behaviour the design punishes.
- The first full sweep timed out a third of the Processional runs at a 10-turn limit, and the cautious bot ran the Lamps out at 12 turns. Both clocks were loosened (12 and 14).

**Results on the final combination** (`m15-final.json` seeds 1–6; `m15-fresh.json` seeds 7–12)

| Battle | Target | Baseline 1st / per attempt | Final, seeds 1–6 | Fresh seeds 7–12 |
|---|---|---|---|---|
| Prologue | 90–95% | 33% / 55% | 83% / 86% | 83% / 75% |
| Crownfall | 70–80% | 67% / 44% | 71% / 50% | 78% / 59% |
| Cassiel | 75–85% | 71% / 62% | 91% / 85% | 95% / 92% |
| Lamps | 75–90% | 100% | 77% / 61% | 77% / 70% |
| Exile | 75–90% | 100% | 90% / 87% | 95% / 95% |
| Processional | 75–90% | 100% | 85% / 87% | 100% / 100% |
| First six's share of actions | 50–60% | 60% | 59% | 60% |
| Campaigns finished | maintain or improve | 21/24 | 22/24 | 22/24 |

- **Prologue:** short of 90%. On seeds 1–6 every loss is one seed (Garran falls on turn 4 under the tactician policy); with 6 seeds a campaign is 17% of the score.
- **Crownfall:** every loss is the aggressive doctrine walking Wren into the riders. The other doctrines win.
- **Cassiel:** now slightly too easy. 17 turns would be the next step.
- **Exile and Processional:** on target on seeds 1–6 but easy on the fresh seeds. With one or two campaigns per point, seed variance is large: run more seeds before tuning further.

**Evaluation-policy experiments** (the final combination; reported separately and not adopted)
- **Bot trading** (`campaign.py --trade`; engine `tradePlan`: take a spare usable weapon when your own are nearly broken, pass a vulnerary to a hurt neighbour who has none). 61 trades in 485 battles. Results are within noise of the non-trading bot (Crownfall 1st 75% vs 71%, Processional 80% vs 85%; 22/24 finished). Trading is not what decides these battles for the bot (`m15-trade.json`).
- **Catch-up experience** (`campaign.py --catchup=1`; engine `TUNE.catchUp`, default 0: a unit three or more levels behind the field average gains double experience in combat). **24/24 campaigns finished:** the aggressive doctrine gets through Crownfall. Lamps 78%, Exile 87%, Processional 96%. The first six's share is unchanged at 60%, because the rule helps the benched catch up without changing who gets fielded (`m15-catchup.json`). This is a design decision for the director; the option is off.

**Built alongside**
- Shop comparison, checked in the browser. The detail panel compares the ware with the best weapon of its kind the company carries or keeps in its packs ("vs oathblade: might -3 crit -10 wt -2 (have 1)", "the company has no axe yet"). The keeper's quote wraps into the room left over.
- `tools/sweep_report.py` and the per-battle telemetry (`tel`) in the harness.
- `test/suspend.test.mjs` covers `tradePlan` and catch-up. 262/262 tests pass.

**Untouched, as directed:** global enemy stat scaling, magic and resistance, weapon durability, prices and gold, promotion bonuses, rescue and flying. Coin still piles up (1,100–2,400 unspent at the end).

**Open, for the director:** adopt catch-up experience or not; Cassiel's limit (18 → 17); the prologue's remaining seed; Crownfall under reckless play; more seeds before any further late tuning. Next milestone, per the note: the exploration layer.

## Phase 3: completing the Fire Emblem foundation (2026-12-14, the director's revised roadmap)

The goal now is an excellent, complete Fire Emblem-style game with an original story, before any expansion. Phases: 1 tactical engine and 2 campaign balance (substantially complete); 3 the FE foundation; 4 story and characters; 5 the complete playable game; 6 production. Benchmarks: FE7 (clarity, onboarding), FE8 (branching promotions, economy), Path of Radiance (characters, politics), Thracia 776 (encounter variety, resources, story through mechanics). The success test: stripped to coloured squares and plain text, someone still plays it for 20 hours.

### Feature comparison against the GBA games and their neighbours

✔ has it · ◐ partial or different · ✗ missing · — deliberately not taken.

| System | FE7 / FE8 | Hollowmarch | Notes |
|---|---|---|---|
| Weapon triangle, effective weapons, crits, luck, weight and build | ✔ | ✔ | Effectiveness is by movement type (armour, horse, flier). |
| Magic trinity | Anima / light / dark | ◐ | Elements (ember beats gale…), not three schools. |
| Weapon ranks and experience, durability | ✔ | ✔ | Durability now has a smith (repair, below). |
| Doubling, attack speed | ✔ | ✔ | |
| **Rescue / Drop / Give / Take**, aid against build | ✔ | **✔ new** | Carrying halves the carrier's speed and skill. A carrier who falls sets the carried down alive. |
| **Fliers** (move over anything, bows effective, no terrain bonus) | ✔ | **✔ new** | The Fenwing line (Stormwing; Harrier, since Dec 15 a flying healer with staff and lance, to fit the director's heron art, was lance and axe); Veyr's heron scouts at the harbour; Hesper Quill recruitable. |

*Director, Dec 15: every flier is a heron rider. No pegasi, griffins or wyverns: the heron riders are one of Hollowmarch's distinctive visual features. The Fenwing rides a small white heron (a basic aerial rider). The Stormwing rides a large white heron (sleek, sweeping wings, offensive posture). The Harrier rides a grey-blue heron (broader wings, reinforced riding equipment). All three keep long pointed beaks, long necks, feathered wings and trailing legs. Both promote from the Fenwing. Asked whether "reinforced riding equipment" meant an armoured fighter, the director kept the Harrier a healer (staff and lance).*
| Branching promotion with an item | FE8 | ✔ | Two branches per class; Insignia; preview and confirmation. |
| Trainee classes | FE8 | ✗ | Not planned. |
| Supports with conversations, bonuses in range | ✔ | ✔ | Bonds, ranks 1–3, +hit/avoid within 3. |
| Permadeath, casual mode | ✔ / later games | ✔ | Classic and casual modes. |
| Fog of war, torches | ✔ | ✔ | Torches, flares, the lamp. |
| Objectives: seize, rout, boss, survive, defend, escape, escort | ✔ | ✔ | Also clocks, kindling, the winch, the Star's light. |
| Reinforcements, recruiting by talk, boss quotes | ✔ | ✔ | |
| Villages, visits, razing | ✔ | ✔ | |
| Thieves, chests, doors, keys | ✔ | ◐ | Lever and sluice visits; no thief class or chests. |
| Status staves (Sleep, Silence, Berserk), Warp, Rescue staff, Barrier | ✔ | ✗ | Candidate for Phase 3. |
| Ranged staves (Physic) | ✔ | ◐ | The Hierarch heals from two tiles. |
| Dancer / bard refresh | ✔ | ◐ | Rally (Wren's art) lets one ally act again. |
| Ballistae, siege tomes | ✔ | ✗ | |
| **Stat boosters** | ✔ | **✔ new** | Eight, one stat each, used at camp from the company screen; sold at Cassiel and the capital. |
| Arena | ✔ | ✗ | A grinding and money loop; not planned. |
| Skirmishes / optional battles | FE8 | ◐ | Optional bands on the march; no repeatable skirmishes. |
| Shops, armouries, convoy, trading | ✔ | ✔ | Convoy = the packs; trade in battle; shop comparison. |
| **Repair** | FE4 / Thracia | **✔ new** | Mends worn weapons for the missing uses at the wall price; weapons nobody sells (the Oathblade) at 30 a use. |
| Preparation: choose units, items | ✔ | ✔ | The muster. |
| **Preparation: swap starting positions** | ✔ | **✔ new** | 'Formation' in the turn-1 menu, until anyone acts; replays from the suspend log. |
| Danger zone, enemy ranges, forecast | ✔ | ✔ | Threat overlay (T), explained forecast with kill/death odds. |
| Suspend and resume in battle | ✔ | ✔ | |
| Difficulty modes | Normal / Hard | ✗ | Phase 5. |
| Tutorial, onboarding | FE7's Lyn mode | ◐ | The prologue teaches; no help screens. Phase 5. |
| Battle animations | ✔ | ✗ | Phase 6. |
| Chapter ranks, tactician rating | FE7 | ◐ | Grades in the harness; nothing shown to the player. |
| Sound room, support viewer, library | ✔ | ◐ | The chronicle and the record. |

Still missing: **status and utility staves** (Sleep, Warp/Rescue, Barrier) and **thieves and chests**. Ballistae, trainees and the arena are not planned. Position swap and stat boosters were built in Phase 3.

### Layer boundaries, as they stand

- **Tactical engine:** `rules/engine.js` holds rules, state, events and RNG. It has no `window` or `document` and imports only map grids. Every rule change goes through `apply` / `endPhase` / `runCommand`, and the events carry what happened, never how it looks ("for the presentation layer only" fields are marked). Content leak: the battle maps (MAPS) live in the engine file; they could move to `rules/maps.js` without other changes.
- **Content:** `rules/campaign.js` and the `rules/*map.js` grids (chapters, casts, maps), `recruits.js`, `supports.js`, the items table in the engine.
- **Narrative:** `dialogue.js`, `supports.js`, `recruits.js`, `progress.js`, and the hub and room modules. Flags live in the save.
- **Application:** `game.js` (campaign flow, saves, suspend), `tactics.js` (player commands into engine commands, modes, menus).
- **Presentation:** `stage/*` (choreography, camera, audio, effects), `art/*`, `sprites.js`, and `tactics.js`'s drawing. `tactics.js` mixes the application and presentation layers. Splitting it would be the one structural change worth making before production. It is not needed yet.

### The GBA audit, in the director's four categories (2026-12-14)

The director asked for more than a checklist of missing mechanics: four questions, each answered from the maps and the sweeps.

**1. Mechanical completeness: which tactical decisions are unavailable?** See the table above. Still missing: status and utility staves (no way to take an enemy out of a fight without killing it, and no way to move an ally except on foot or carried) and thieves and chests (no reason to race the enemy for loot). Everything else the GBA games offer a player turn by turn is here.

**2. Encounter design: what do the maps actually reward?** Objectives are varied: escort (Hollowway, Exile), defend or survive (Hollowwood, Crownfall, the harbour winch), seize (Greywater, Cassiel, Throne), carry out or reach in time (Avel, Lamps, Genealogist, Processional, Shaft), free a captive (Square), talk down (Crownfall, the last battle). But the newest systems have almost nowhere to matter:

- **Rescue.** It can't be used where it would count most. The escorted (Oswin Thale, the Hollow Folk) are the `folk` class, and `carriable` refuses them, so the two escort maps play exactly as they did before rescue existed. No map makes "pull the wounded one out", "ferry the foot soldier over the water" or "lift out the one who's cut off" the difference between winning and losing. Rescue today is a safety net, not a plan.
- **Fliers.** Hesper Quill joins at the harbour. After it the march fights Avel, Lamps, Exile, Throne, Square, Genealogist, Processional and Shaft. Counting tiles a flier can cross that foot cannot: Exile has 35 (river) plus 19 mountains, Throne 8, Genealogist 2, and the rest none. The whole of Act III is halls. So outside Exile, Hesper is a seven-move lancer indoors, weak to every bow. No: she doesn't change how a player approaches a map. The harbour's heron scouts are also the only enemy fliers, so archers' effectiveness matters on one map.
- **Formation.** Useful wherever deploy tiles face different threats (Crownfall's two roads, the harbour's mole). Not tested by any map on purpose.
- **Repair and the economy** are rewarded campaign-wide. The Oathblade is now kept rather than broken (below).

**3. Player experience: can players understand, anticipate and recover?**
- **Understand:** the forecast explains every number and gives kill and death odds. The objective is in the turn menu, and every class and promotion has a preview.
- **Anticipate:** the threat overlay (T) shows every enemy's reach. Reinforcements are announced as they arrive, not before. FE7 does the same, but Thracia's maps teach players to look for doors and edges.
- **Recover:** cancel a move before acting, begin the battle again, casual mode, suspend, and now rescue.
- **Missing:** help screens and onboarding for the systems the prologue doesn't teach (rescue, trade, formation, boosters and repair appear with no introduction). This is Phase 5 work, but each new system makes it more pressing.

**4. Campaign design: do early decisions have later consequences?** Yes, more than in the GBA games:
- the Cassiel ledgers and the forest way become leverage at the Throne;
- the Act II order changes what the company carries;
- the bands' fates and the farms of Crownfall are remembered;
- recruits come only by talking (Hesper only if Wren speaks to her);
- permadeath and the promotion branch are permanent;
- boosters are now another permanent investment.

The weak spot is that most of these consequences are narrative or leverage, not new tactical situations. A choice in Act I seldom changes the shape of a battle in Act III.

**What follows.** Two small encounter changes would make the existing systems matter, without new mechanics:
- **Let Oswin Thale be carried.** The carrier fights at half speed and skill, so carrying him becomes a real choice in Exile, not the dominant one.
- **Give one Act III battle open ground** (roofs, a courtyard or a broken bridge), so a flier has somewhere to be a flier.

Both are encounter design, the next phase's work. The user approved both, and both were built the same day (below).

### Magic and the economy: the matched comparison (2026-12-14)

**The magic change is rejected; magic stays as it was** (arcanist 9, magister 12, spellrider 10). The comparison is one matched pair:
- 24 campaigns each: four play styles × seeds 1–6;
- the same harness, buying policy and 400-coin reserve in both;
- the only difference is magic lowered by 2 for the three casting classes.

The numbers are in `docs/balance/p3-magic-vs-control.txt`; the summaries are `p3-control.json` and `p3-magic.json`.

| Per class (control / magic) | deploy % | kills / deploy | dmg / combat | fell / deploy % | player-phase kill % | xp / deploy |
|---|---|---|---|---|---|---|
| archer | 20.0 / 19.9 | 0.6 / 0.7 | 7.0 / 7.3 | 27 / 25 | 99 / 100 | 29 / 32 |
| duelist | 18.0 / 18.5 | 1.0 / 1.1 | 10.9 / 11.5 | 15 / 16 | 89 / 88 | 51 / 50 |
| arcanist | 17.9 / 17.3 | 1.5 / 1.2 | 17.9 / 16.3 | 22 / 24 | 99 / 98 | 61 / 57 |
| rider | 15.2 / 15.1 | 1.9 / 2.0 | 13.6 / 14.4 | 23 / 17 | 98 / 99 | 24 / 25 |
| mender | 13.5 / 13.7 | — | — | 17 / 14 | — | 34 / 33 |
| reaver | 9.2 / 9.1 | 0.2 / 0.3 | 4.9 / 5.7 | 26 / 23 | 94 / 95 | 19 / 25 |
| warden | 5.9 / 5.9 | 0.2 / 0.3 | 5.4 / 5.8 | 17 / 19 | 100 / 99 | 23 / 28 |

Why the change is rejected:
- **Arcanists aren't dominant by the measure that counts.** They have the best damage per combat, but riders make more kills per deployment (1.9 against 1.5), and arcanists fall more often than duelists. Casters already pay for their damage with fragility.
- **The cut cost the early game.** Paired battle by battle, Crownfall lost 4 of 24 first-try wins (17 to 13). It was at the bottom of its 70–80% target already, and Act I's casters are its arcanists. Every other battle moved within ±2 first-try wins, which is noise.
- **Casualties are noise.** Paired by campaign, they swung between −27 and +37, so the 8% overall drop (1,093 to 1,003) can't be read as an effect.

What the numbers do show:
- **The weak classes are the reaver and the warden, not the strong ones.** At 0.2–0.3 kills per deployment and about 5 damage per combat, they are seldom worth bringing as the bot plays. The director's test is "worth bringing under the right circumstances". That calls for maps that need a wall or an axe (chokepoints, lance-heavy enemy lines), which is encounter design, not more numbers.
- **Enemy-phase kills are 3.5% of all kills,** in both runs. The bot waits on 68% of its turns and seldom baits, so it doesn't play the GBA games' enemy-phase game. This is a limit of the bot. Read every per-class figure here as describing a cautious player-phase player.

**The economy.**
- **Repair versus replacement.** Mending an ordinary weapon from a third of its uses costs 0.80–0.89 of replacing it (selling the worn one and buying new). Unique weapons cost 30 per use to mend, against about 80 per use for a Silver Sword.
- **The Oathblade.** It was mended 55–57 times across 24 campaigns and broke twice (it broke 18 times before repair). Its durability problem is solved.
- **Boosters.** Even with a 400 reserve the bot bought only three (p3b) and one (magic), all Hare's Leaf for Garran. Campaigns end with 470–2,160 coin (median about 1,500), but that coin is rarely in hand at a shop selling boosters. Boosters are affordable only late, and only by giving up a weapon or a repair. That is the trade-off the director asked for, but it is close to never happening.
  - Prices stay as they are.
  - Worth watching: discretionary income is thin. A human who doesn't buy steel for everyone will have more.
  - The bot's recipient rule (highest level, fewest boosters) handed every booster to Garran. That is the concentration strategy, and it feeds the veteran snowball the director warned about.

### Encounter changes from the audit (2026-12-14, the user: "Let Oswin be carried and give Act III open ground")

- **Exile: Oswin Thale can be carried.**
  - How: `scenario.escort.carry`, set only in Exile, lets the escort be lifted. The Hollow Folk still can't be; there are too many to carry, and walking them out is that battle.
  - The rules:
    - Oswin's build is 6, so nearly anyone can lift him.
    - Whoever does fights at half speed and skill.
    - A carrier who ends a move on the west edge takes him out.
    - A carried Oswin counts as alive, not fallen, in every end check.
    - If his carrier falls, he is set down alive where the carrier fell.
  - The AI sends a carrier to the exit as it would the escort himself, and the harness lifts him with whoever has the most aid.
  - Tests: three in `test/rescue.test.mjs`.
- **The Square: rooftops.**
  - A new terrain, `R` (Rooftops): fliers only, and no terrain bonus, as with all fliers.
  - The house blocks either side of the square and the palace's lower front are roofs. The roof tile beside Seraphine's chains, [8, 2], is one, so a flier can go over the houses and strike the chains off without going through the captain on the steps. Two Ashen archers stand right under those roofs, and bows are effective against fliers.
  - The goal text says so.
  - Tests: one in `test/rescue.test.mjs`. Browser-checked: a flier on the left-hand roof, the panel reading "rooftops", and its range running along the ledge to her.

**Does carrying Oswin make Exile too easy? No.** This was measured on the snapshot track: three real campaign saves, three bot styles, 20 seeds each, 180 battles.
- **Without carrying:** 147/180 (82%).
- **With carrying:** 147/180 (82%).

The totals match, but the shape doesn't:
- The cautious bot gains a lot (6 → 10 and 10 → 18 wins on two of the saves): a slow, careful company does better carrying him out.
- The tactician and aggressive bots sometimes lose a little (20 → 17, 20 → 18). Their carrier fights at half speed and skill, and the escort leaves the rest of the company behind.

Carrying is a choice with a cost, not the answer. Exile stays inside the 75–90% late-battle target.

**Correction from the full campaign sweep (`docs/balance/p3-final.json`): in campaign play, carrying does make Exile easier.**
- **First try:** 0.75 → 0.96 (18 → 23 of 24).
- **When it ends:** on turn 6.0 on average, where it was 8.0.
- **How often the bot carries:** in all 25 Exile battles.

The replays missed this. They play three saves with other bot styles; the campaign sweep is the more faithful measure. The rule stays. The battle is being adjusted instead: the threat on the road ahead now has to come sooner (riders turn 3 → 2, bounty men turn 4 → 3). The matched variant (`docs/balance/p3-exile-road.json`): Exile first try 0.96 → **0.88** (21/24), 24/24 campaigns finished, and every other battle within ±2 first-try wins. Applied.

Everything else in the final sweep matches the control: 24/24 campaigns finished, and Crownfall, Cassiel, Lamps and Processional are unchanged.

Three bot bugs surfaced on the way and are fixed. A real player would never make any of them, which is why the first measurement (54%) was wrong:
1. The bot handed Oswin to the mounted mender, who has the most carrying capacity. The AI's mender rule ran before the escort rule, so he spent the battle healing with Oswin on his saddle. Now a carrier's errand to the exit comes first, and `carryPlan` prefers anyone but a mender.
2. A carrier stopped one tile short of a threatened exit. Carriers now share the escort's own policy (low risk, strong advance).
3. `tools/experiment.py` had its own battle loop without the carry step, and `campaign.py` doesn't save `carry` events. The decision now lives in the engine (`carryPlan`), so both tools use it, and every battle's telemetry counts `carries`.

## Sprite scale reference (Dec 15)

*Director: promotion is advancement in equipment and training, not physical growth. A Blademaster need not be taller than a Duelist, but a Bastion must look unmistakably more heavily protected than a Warden. Settle infantry proportions before converting the remaining base classes. Art conforms to the rules, never the rules to the art (the Warden stays lance-only though its sheet swings a sword).*

The reference figure is the **Warden** (art/warden.js, 22×28). Every human, base or promoted, is sampled to it:

- **Height:** head-top to sole = **28 rows**, for every tier. Helmet crests, raised weapons and banners may rise above it. Measure the body, not the bounding box.
- **Ground:** soles on the frame's last row. stage.js puts that row at the tile's bottom centre.
- **Head:** the same size as the Warden's, about 7 rows with the helmet. A promotion that adds armour changes width and silhouette, never the head.
- **Width** follows build: light (Duelist, Archer, Arcanist, Mender) about 20–22; armoured or shielded (Warden 22; Bastion, Vanguard, Housecarl, Ravager) wider through pauldrons, shield and stance, never through horizontal stretching.
- **Mounted and fliers:** the rider is sampled at the infantry head size, and the horse or heron adds whatever height and width it needs.
- **Conversion:** pick the sampling grid so the figure's head-to-sole is 28 rows, at the sheet's true aspect. If the sheet's own pixel grid is coarser than that (Bastion, 20×26 native), resample from the original and hand-correct damaged clusters. Never stretch the shipped array.

The Bastion was resampled to 22×28 from its original sheet (director's pick of experiments/art/provided/bastion-scale-comparison.png; the 20×26 is retired). Marcher (29×28), Marksman (30×32, bow above), Ravager (30×30, axe above) and Blademaster (26×28) were resampled the same way on Dec 15; the old grids are kept as experiments/art/provided/*-retired.txt. A lineup of every foot class against the 28-row line is experiments/art/provided/infantry-lineup.png. Still short of the line: Housecarl (about 25) and Mender (about 26).

## Battlefield scale and camera (Dec 15)

### Current state (read this first; the record below is history)

*Director, sixth review (Dec 15): the battlefield scale and camera phase is closed. Freeze the rendering architecture and the visual scale. Next: expand the existing chapters, preserving them, through Act I in chapter order ("expand, preserve and refine; do not reinvent").*

*Director, fifteenth and sixteenth reviews (Dec 15): landscape first, and Wren.*
- **The maps are tile grids with scenery on top.** The grid must not dictate the composition.
- **Separate the visual layer from the mechanical layer:**
  - visual: organic paths, irregular edges, silhouettes, overlapping scenery;
  - mechanical: costs, collision, sight, bonuses, positions.

  The tactical precision stays.
- **Environmental art doctrine:**
  - geography before grid placement;
  - architecture before building assets;
  - composition before detail;
  - vegetation grows in communities;
  - paths connect destinations, not tiles;
  - every place has a dominant landmark;
  - empty space is a tool;
  - every map is interesting with no units or UI.
- **Requirements:**
  - large, medium and small masses;
  - compressed and expansive spaces in rhythm;
  - asymmetry;
  - elevation (terraces, retaining walls, slopes, steps);
  - far less dithering;
  - silhouettes that read in black;
  - local identity (a university is not a village).
- **Improve by subtraction and rearrangement, not addition.**
- **Avel:** three alternative layouts in flat colour, no texture. The live battle map is unchanged until one is approved.
  - *Done:* A The Hill, B The Bend, C The Precinct, plus a silhouette sheet (Downloads/hollowmarch-art-direction/).
  - *Director, seventeenth review (Dec 15):* **C approved, with revisions** (A is the most conventional, B the best natural identity, C the strongest Hollowmarch identity). Advance C only, as C1:
    - keep the arrival through the old precinct, the footings, the processional way, the wood reclaiming the ruin;
    - from A: hierarchy (the hall on privileged ground, a ceremonial forecourt, crowning architecture);
    - from B: one memorable natural feature near the library or physic garden;
    - break up the flat paved emptiness (emptiness must feel intentional and haunted);
    - make the ruins irregular (accretion, misalignment, leftover corners);
    - push the contrast between old loss and the living college;
    - one unforgettable screen that says "this is Avel".

    Then a silhouette, a flat-colour massing and a rough pixel-block mockup at gameplay scale. No full environmental composition until C1 is approved. Wren's interim Duelist/Blademaster sprite is approved as a production patch only.
  - *Done (awaiting approval):* C1 in Downloads/hollowmarch-art-direction/ (C1-the-precinct, C1-silhouette, C1-pixel-map, C1-the-view, C-vs-C1); script experiments/art/tools/avel_c1.py. The old precinct sits 4° off the new college's line; a run comes down out of the north wood as the seam between ruin and college, crossed by one old bridge; a forecourt across it; the bell tower moved over the forecourt; the hall on an upper terrace with a great stair from the quad. Tactical consequence if approved: the run splits the field west/east (bridge plus fords to be decided).
  - *Director, eighteenth review (Dec 15):* **C1 approved as the direction, not as the locked layout.** One targeted pass, C2, on three points: (1) the hero view, with the hall as a culmination rather than a slab; (2) the eye's path ruin → bridge → forecourt → stair → hall; (3) the brook's battle logic, as an approval gate rather than an implementation detail. Deliverables: massing, silhouette, hero view, one tactical overlay. If C2 solves these, it is approved for full environmental composition.
  - *Done (awaiting approval):* C2 in Downloads/hollowmarch-art-direction/ (C2-review-sheet is the summary); script experiments/art/tools/avel_c2.py rasterises the drawing into a tile grid (C2-grid.txt) and measures it with the engine's costs against rules/wide-avel.js:
    - one bridge, the only crossing for horses; two fords on the guides' paths (NW gate → back way to the hall; SW gate → refectory → a new south door into the quad);
    - the run costs nothing while the bridge is free; with the bridge held, the reading room goes from 21 to 36 moves and horses can't reach the east bank at all;
    - open decision: the objectives move away from the live battle (great hall +7, east hall +4, reading room +4) because of the layout, not the water, and the live deadlines are frozen until a human has played;
    - open decision: the Veyrian hall is a timber hall in an old range west of the run.
    - *Decided (Dec 15, per the user: decide, then take feedback; review loops ≤5 images):*
      - **Distances.** Keep C2's layout. When Avel is rebuilt on it, the fire's timing is shifted by the same number of moves each hall moved, so each hall's margin (deadline minus moves to reach it) stays what it is in the live battle. Difficulty is preserved, not retuned by feel.
      - **Veyrian hall.** It stays west of the run, timber, inside an old range. It's canon (the newer timber halls were rebuilt in the ruins), it gives the near bank an objective, and one humble living building among the ruins sharpens the contrast rather than blurring it.
  - *Director, nineteenth review (Dec 15):* **C2 approved as the geographic baseline.** Keep the college where it is; the fire deadlines stay frozen until playtesting, then retune; keep the Veyrian hall west of the run, all three crossings, and the south door. No C3. Still missing: architectural personality (each building its own character: the hall's tall Gothic windows, buttresses, gable and deep porch; a secluded, deep-walled library; standing arches and tracery in the precinct; the Veyrian hall's exposed timber on old stone; the quad's arcades) and visible elevation (retaining walls, exposed foundations, lower ground by the run, secondary stairs). Scores: spatial composition 8.5, environmental storytelling 7.5, tactical potential 8.5, architectural personality 4.5, visual execution 4. Next: one finished 400×225 study (the chapel, the bridge and run, the forecourt and its wall, the great stair, the bell tower and hall porch, Wren and scholars), in real pixel art: "the first screenshot that makes someone want to visit Avel".
  - *Done (awaiting feedback):* Downloads/hollowmarch-art-direction/avel-study.png (×3; avel-study-native.png at 400×225); script experiments/art/tools/avel_study.py. Every colour is art/pal.js, shading moves only along its SHADE/LIGHT/WARM ramps, and the sprites are the game's own (Wren in the interim Duelist, the College's people as charter.js dresses them). Evening before the fire: a low sun from the west-south-west, the bell tower's shadow across the hall court, the hall's lamps just lit; the open porch door is the focal point. Old stone is rougher, darker and mossed; the college's is crisp; the forecourt is a step darker than the hall court, so the light climbs to the hall.
  - *Director, twentieth review (Dec 15, the image had not reached them):* judge the art itself, from avel-study.png at ×3 only. Three periods should coexist, not sit apart: the original precinct, the restoration, the living university. Don't fill open space with detail: the forecourt's emptiness lets the architecture breathe; grass should be irregular vegetation, bare earth and ivy; woods should be individual trees with overlapping canopies and visible trunks; scholars need a simpler, dedicated civilian sprite with a gown silhouette. The same screen during the fire is the chapter's strongest storytelling idea (the porch's warmth becomes the fire's glow; students flee across the bridge; defenders gather on the stair; the wounded shelter in the chapel; smoke rises over the wood).
  - *Done:* the study repainted: bare earth only where feet wear it beside the way, ivy over the footings, the wood as single lobed trees with trunks and long shadows; the forecourt left open. The scholar sprite waits on the user's art (no code-drawn character sprites). Next, after approval: the same screen during the fire.
  - *User, Dec 15 (end of day):* "Opening looks good": the evening study is approved as the visual standard (the director has not seen it yet).

## The Avel vertical slice (director, Dec 15, end of day): the next major milestone

Hollowmarch moves from establishing what the game is to making it a game someone wants to play, inhabit and remember. Features shipped and tests passed are no longer the main measure of progress.

**Five pillars:**
- recognisable places (Avel, Crownfall, Greywater and Saltmere each identifiable from an unlabelled screenshot);
- memorable characters (Wren as the face of the game);
- meaningful tactical decisions (won by judgment, not statistics);
- a world beyond combat (exploration, conversation, discovery, return);
- satisfying presentation.

**Priorities:**

| | Work |
|---|---|
| P0 | finish Avel; design Wren; a human playtest (alongside the art, not after it) |
| P1 | civilian and missing class sprites; extend Avel's principles to other places; thieves, doors and chests |
| P2 | campaign balance and economy, from playtest evidence; competing objectives and consequences |
| P3 | battle animations and sound; other mechanics only where they improve an encounter |

**Rulings:**
- **Fire deadlines.** Keep the existing deadlines until C2 is playable. Preserving each hall's margin is a first adjustment, not validated balance.
- **The known problems are one problem.** The inverted curve, unspent gold, the Oathblade breaking, six units taking most actions, and magic winning duels share a cause. Look at encounter design first: maps that reward splitting the army, holding several positions and reaching distant objectives, before changing growths or enemy stats.
- **Prohibited for now:**
  - rewriting the campaign;
  - new regions or chapters;
  - changing the map scale;
  - another art pipeline;
  - broad refactoring (splitting tactics.js only as an isolated, behaviour-preserving change when production work needs it);
  - mechanics added only for feature parity with Fire Emblem.

**Acceptance checklist (Avel as the first production-quality chapter):**
1. [x] Approve the finished evening study (approved by the user, Dec 15).
2. [ ] The civilian scholar artwork (from the user).
3. [ ] Wren's original artwork (from the user; docs/WREN_DESIGN_BRIEF.md).
4. [~] Build the full C2 environment. *The ground, both battles and the hub are on C2 (Dec 15, below); the painter is functional on it, not yet at the study's standard.*
5. [ ] Populate the College exploration hub.
6. [ ] The fire-state environment.
7. [ ] Playtest the race to the halls.
8. [ ] Playtest the Nine Lamps defence.
9. [ ] Verify continuity between exploration and battle.
10. [ ] Capture a complete gameplay demonstration.

**Order of work (decided):**
- 4 first: the C2 grid into rules/avel-place.js (superseding rules/wide-avel.js, as the director ruled), the battles' deploys, objectives and fire timing moved onto it, and the painter rebuilt to the study's standard.
- Then 6, then 5.
- Then 7, 8 and 9 by simulation, as preparation for the human playtest, which can start as soon as 4 is playable.
- 2 and 3 slot in whenever the art arrives.
- 10 last.

The original vision returns: fight like Fire Emblem, explore like Zelda, discover like Dark Souls, return like Final Fantasy. Avel is where the last three come together.
  - The "less grid-like paths" warp was reverted as random variation.
- **Wren** reads as a hunched dark NPC. She needs a design from first principles: the wilderness girl who is unknowingly a princess, alert, with expressive hair, a cloak with a silhouette, and confident with a sword. Her promotion reconciles the two. Someone should want to draw fan art of her.
  - *Done:* the brief is docs/WREN_DESIGN_BRIEF.md.
  - *Interim:* sprites.js puts Wren in the director's own Duelist and Blademaster art in place of the old hand-drawn units.js sprite.
- **Visual scores** (from the video):

  | Aspect | Score |
  |---|---|
  | Composition | 4 |
  | Architecture | 4 |
  | Character appeal | 3 |
  | Colour | 4 |
  | Atmosphere | 3 |
  | Visual storytelling | 4 |
  | Overall | 3.5 |

  Everything is muted. Avel should be beautiful before it burns: destruction matters when something beautiful is lost.
- **Suspended:** map expansion, decoration, new locations, character sprites generated in code.
- **Next milestone, four benchmarks:**
  1. an appealing Wren design;
  2. a Fire Emblem-quality Wren sheet;
  3. one beautifully composed section of Avel;
  4. a 30-second sequence at the intended quality.

  The goal: someone sees a screenshot and wants to play.

*Director, fourteenth review (Dec 15): an art department.* The Avel work so far builds a map; it does not compose a place. Without its label, Avel reads as an ordinary fortified village.

| Area | Problem |
|---|---|
| Buildings | Boxes with different roofs |
| Trees | Placed everywhere, noisy, hiding buildings |
| Ground | Dithering that competes with everything |
| Paths | Painted on a grid |
| Institution | No stature |
| People | Read as tactical units |
| Emphasis | Equal everywhere |
| Lighting | No depth or time of day |

- **Avel needs an architectural vocabulary:**
  - a monumental great hall dominating the skyline;
  - a central quadrangle;
  - stone-arched covered walks;
  - a library with tall narrow windows;
  - a symmetrical enclosed physic garden;
  - old foundations with newer additions;
  - a bell tower as a landmark.

  Humble buildings are humble on purpose: contrast creates significance.
- **Composition before texture:** a dominant building, a defined courtyard, framing, an arrival axis. The layout should work as blocks before any detail.
- **Workflow from now on:** the coding agent no longer makes major artistic decisions on its own.
  1. concept art;
  2. architectural studies;
  3. composition mockups;
  4. art approval;
  5. implementation reproducing the approved designs;
  6. visual review of screenshots against the mockups.

  Tests say nothing about beauty.
- **Location expansion is frozen.** Avel becomes the first art-directed environment. The exploration technology stays; the visual language is reconsidered.
- *Already done before this review, at the user's direct request ("less grid like paths"):* Avel's road edges were warped and its worn paths bent (avelwide.js). This is art only and awaits review under the new workflow.

*Director, thirteenth review (Dec 15, on the Avel iteration):* Avel stays the experimental ground until exploring it is enjoyable outside combat.
- **Architecture communicates the culture:** what Avel preserves, who may study, its wealth and influence, how its scholars differ from clergy and nobility. Answer these through buildings, clothing, gardens and manuscripts, not exposition.
- **Characters have intentions, not just routines.** The intention informs the lines, placement and behaviour even when it's never said:

  | Person | Intention |
  |---|---|
  | Old scholar | Finish his life's work |
  | Students | Prove their reading |
  | Gardener | Keep practical knowledge alive |
  | Cook | Keep the college running |
  | Walking scholar | Duty to his students |

- **Discovery without a checklist:** observation, knowledge, utility, mystery. Not everything rewards; occasionally curiosity leads somewhere unexpected.
- **The loop:** exploration (learn the geography, people and significance) → battle (apply it under pressure) → return (the human consequences) → memory (carried through the campaign). Battle knowledge should come from having walked the place, not from a briefing.
- **East halls:** don't fix automatically. Distinguish an unavoidable loss, a tactical failure and a sacrifice, and never present an unavoidable loss as a preventable failure.
- **The next review wants a continuous gameplay recording:**
  1. arrive;
  2. wander;
  3. meet people;
  4. examine things;
  5. the battle;
  6. return;
  7. revisit the same people.

  Screenshots can't show pacing, atmosphere, curiosity or emotional continuity.
- *"Fire Emblem gives us a reason to care about our company. Hollowmarch should also give us a reason to care about the places our company fights for."*

*Director, twelfth review (Dec 15, after the Avel pilot):* the shared world is validated.

Scores: 7/10 as a technical pilot, 5.5/10 as an exploration experience.

| Aspect | Score |
|---|---|
| Spatial continuity | 9 |
| Camera and scale | 8 |
| Visual cohesion | 7.5 |
| Environmental storytelling | 6 |
| Architectural identity | 5 (it reads as an agricultural village, not a college) |
| Sense of life | 4 (people stationed, not living there) |
| Visible consequences | 5 (persistent but understated) |
| Exploration appeal | 5 |

- **Make Avel the first fully realised location before converting any other.**
- **Authorised:**
  - occlusion behind trees and roofs;
  - named interaction points;
  - fix the two mismatches (the white coats, the table);
  - limited college architecture (cloister, great-hall silhouette, physic garden, library);
  - NPC activities with simple authored movement and contextual lines. *This lifts the narrative freeze for Avel's people only.*
  - a more expressive aftermath: rubble, beams, ash, and the same people with a changed purpose. For example, an old scholar who spent forty years on one manuscript, after the fire either working on or searching the ruins.
- **Approved:** the pilot (committed by the user, b0acd79) and the shared map architecture.
- **Kept frozen:** battle balance.
- **Deferred:** other locations.
- **A separate balance question, later:** can the two east halls be saved at all? If not, either it's intended or it's a tactical problem to fix.
- *"The player should remember what stood there, not merely recognise that a tile has changed."* The hall's survival and its contents' survival are separate facts.

*Director, eleventh review (Dec 15, on the Avel pilot's scope):* the scope is right. The most important part is that the aftermath is drawn from what actually burned: the world remembers.
- **The loop Avel establishes:**
  1. arrival (the community and its people);
  2. familiarity (the halls, gardens and Sanctuary);
  3. conflict (fighting through a known place);
  4. consequences (the place's physical state reflects the battle);
  5. return, as a person, not a commander. In battle a burning hall is a tactical problem; walking, it is somebody's home.
- **One location, many modes of interaction, persistent consequences.** Avel is neither a battle map nor an exploration map. It is a location both systems use. No second world model; geography and persistent facts are stored once.
- **Acceptance (7):**
  - spatial continuity;
  - human scale (no tedious walks across empty courtyards);
  - environmental continuity;
  - consequences;
  - narrative continuity of the existing lines;
  - technical simplicity;
  - enjoyment.

  Reachability is necessary but not sufficient.
- **Extra evidence:** two aftermaths from two real battles. A protects the halls; B lets more burn. Each shows a different Avel afterwards.
- **Frozen scope for the pilot:** no new quests, dialogue, inventory, crafting, NPC schedules, procedural events or locations. Technical acceptance waits on the pilot's evidence.

  *Pilot built (Dec 15). Review set: Downloads/hollowmarch-avel-pilot/.*
  - **What changed:**
    - Avel's geography is stored once (rules/wide-avel.js: POINTS, HALLS, PROPS, HUB, burnRows).
    - interior.js can stand a room on a battle field.
    - charter.js walks FIELDS.avel.
    - outcome() now counts a hall as burned by its ground, not by its lost account.
  - **A and B from real battles differ correctly:** A burned scripture and letter, and the crown's hall stands; B burned chronicle, scripture and letter.
  - **Criteria:**

    | Criterion | Result |
    |---|---|
    | Spatial continuity | Good |
    | Human scale | Fine (everyone within 3.6 s) |
    | Environmental continuity | Good |
    | Consequences | Correct |
    | Narrative continuity | Two small mismatches: the white coats aren't drawn; the "table" is a bench |
    | Technical simplicity | Good |
    | Enjoyment | Partly there |

  - **Open, mostly needing content (frozen):**
    - the east halls burn in every sampled win, so returns differ only in the west;
    - about 620 walkable tiles have nothing to examine;
    - the Nine Lamps' ground is fixed, not read from av.burned (balance is frozen);
    - the battles are still authored in old coordinates.

*Director, tenth review (Dec 15, after the outdoor consolidation):* approved. The worlds now agree with one another, and the maps still read as distinct places.
- **Shared kit, local identity:** ground, vegetation and roads are shared, but each place keeps one or two signatures (table in docs/MILESTONE_VISUAL_BASELINE.md). Watch for over-standardisation.
- **Still to watch:** Greywater's openness near the fort, and its approach routes. Crownfall needs an identity beyond being cleaner.
- **Visual priorities:** route readability, then sense of place, then atmosphere, then decoration.
- **Checkpoint:** taken by the user (a9210ee). The milestone note is docs/MILESTONE_VISUAL_BASELINE.md.
- **Next: the Avel exploration pilot only.** Don't broaden to other places until Avel's pipeline pain points are reviewed.
- **The pilot's success criteria:**
  - it is the same physical place in both modes;
  - its landmarks are recognisable in both;
  - having lived there first makes the battle more legible;
  - the tactical layout isn't made awkward;
  - the workflow isn't painful.

*Director, ninth review (Dec 15, after the environment pass):* art, play and story are starting to reinforce one another, but quality is uneven between environments.

Scores:

| Field | Score |
|---|---|
| The King's Star | 8.5 (was 4.5) |
| Twin Fords | 8.5 |
| The Throne Below | 7 |
| The cellars | 6.5 |
| Interface and camera | 8 |

Avel and the woodland are not yet seen.

- **Twin Fords is the reference standard for outdoor fields.** Stop inventing per-map styles; consolidate the strongest assets into one visual language:
  - trees from the best woodland;
  - roads with natural edges and junctions;
  - the architectural kit;
  - camps with tents, supplies, bedrolls, wagons and cooking;
  - underground walls with depth and elevation;
  - lighting with each place's palette, restrained;
  - weather in the place.

  The rainy camp (Greywater) is the named weak example.

  *Built (Dec 15):*
  - Greywater, the three band camps and Crownfall now use the Fords' meadow, roads, copses and hills, moved into woodkit.js and art/kit20.js, with kit tents, fires, bedrolls and stores. The Fords render is pixel-identical.
  - Saltmere, the ferry, the woodland and the towns keep their own looks as distinct places.
  - Review set: Downloads/hollowmarch-outdoor-consolidation/.
  - The exploration design is in docs/EXPLORATION_PLAN.md.
- **The Throne Below** wants stronger wall faces, elevation changes and architectural framing.
- **The cellars** want more evidence of occupation and history.
- **The King's Star**, restrained:
  - dust in the starlight;
  - inscriptions in the radial architecture;
  - broken statues and ceremonial fragments;
  - reflected light on nearby units;
  - its own soundscape;
  - light changing as the battle goes on.

  Don't fill the empty space; it carries the monumentality.
- **Two kinds of introduction:** a military briefing (commander, objectives, reinforcements, crossings, exits) and a dramatic establishment (why the place matters). Show what is threatened before how to win: at the Fords, the miller's cottage before Odo. *Built: the opening sweep now shows the stakes first (at most two stops: people in danger, a prisoner), then the briefing.*
- **Balance:**
  - Avel: deferred to the human playtest.
  - The King's Star: investigate the turn limit by comparing the current limit, +2 and +4, with the enemy unchanged. The results are diagnostic, not automatically adopted. Prefer more turns over a shorter approach: the walk to the Star is part of the drama.

    *Measured (Dec 15).* Level 16, 12 seeds × 3 policies, run with `tools/fieldcheck.py shaft@shaft --turns=N`. The data is untouched.

    | Limit | Cautious | Tactician | Aggressive | All | Blue lost per game |
    |---|---|---|---|---|---|
    | 10 (was) | 0/12 | 0/12 | 3/12 | 3/36 | 0.53 |
    | 12 (+2) | 0/12 | 0/12 | 7/12 | 7/36 | 0.67 |
    | **13 (adopted)** | 0/12 | 0/12 | 8/12 | 8/36 | 0.89 |
    | 14 (+4) | 0/12 | 0/12 | 5/12 | 5/36 | 0.78 |

    - Only a committed push wins. The cautious and tactician bots never win at any limit. They lose almost nobody, so time isn't their problem; they never go for the seat.
    - For the push, two more turns more than double the wins (3 → 7 of 12, with more commander kills and seizes). Four more add nothing over two.
    - First contact is on turn 3 in every case.
    - Reading: the approach costs about two turns, and +2 gives them back.
    - **The user set the limit to 13 (Dec 15)**, in rules/campaign.js. The Star's band now reaches the seat on turn 13, the last turn. test/wide-deep.test.mjs holds the seat to the last turn instead of the old floor's turn.
    - An earlier version of this table labelled the limits 11, 13 and 15. The sims report one turn past the limit, because the battle ends when the turn exceeds it.
- **Next major phase, exploration:** arrive, explore and meet people; fight through the same geography; return and see what survived and changed.
  - One shared environment representation for walk-around and battle, with separate interaction rules and scenario state. Not two independently built versions of a place.
  - Avel is the example: walk its gardens and refectory by day, then fight through them at night in the fire.
- **Milestones**, 11 in all.
  - Done (5): battlefield expansion; camera and interface; architectural kit; underground pass; King's Star redesign.
  - Remaining (6):
    1. consolidate outdoor assets;
    2. unify exploration and battle environments;
    3. post-battle environmental consequences;
    4. cavalry and remaining character art;
    5. a human playthrough of all three acts;
    6. a final balance and presentation pass.
- **Checkpoint the current work before the exploration changes.** The user handles git.

*Director, eighth review (Dec 15, after the Acts II–III screenshots):* the scale migration is complete, and accepted as an engineering milestone. Still to come: a review of the coordinate migrations, and a human test of the late Act III battles. The next phase is **environmental design**: places that happen to become battlefields, not enlarged boards.

Scores, provisional, art direction only:

| Field | Score |
|---|---|
| The Forty-Seventh Village | 8 |
| The Way Under the Leaves | 6.5 |
| The Kings Who Were Asked | 6 |
| Avel | 5.5 |
| The King's Star | 4.5 |

- **Visual hierarchy, for every field** (Fire Emblem's subdued ground), most prominent first:
  1. characters and enemies;
  2. interactive objectives;
  3. tactical terrain and obstacles;
  4. architectural details;
  5. background surface textures.

  Ground textures stay quiet. Use little dithering, especially underground, and deliberate pools of light and shadow instead.
- **Three scales of detail:** geographic, architectural and human (wells, workshops, stalls, gardens, sheds, fences, steps, small houses). The environment should show why a place was built, who used it, and what happened to it.
- **Each chapter's identity**, so it can be recognised with units and interface removed:
  - Saltmere: a small settlement at the start of war;
  - the Fords: farmland turned battlefield;
  - Greywater: a fortified community with a history;
  - Crownfall: a seat of power;
  - the Forty-Seventh Village: an intimate woodland settlement;
  - the Way: ancient, oppressive wilderness;
  - Avel: a living religious community;
  - Cassiel: a wealthy, crowded commercial town;
  - the Harbour Chain: a working maritime settlement;
  - the Square: a civic space changed by conflict;
  - the Kings: monumental architecture burdened by history;
  - the King's Star: an otherworldly destination.

  These are art directions, not canon changes.
- **Interface:**
  - character and terrain panels 15–20% smaller;
  - minimap symbols for objectives, bridges and exits;
  - free camera survey apart from the selected unit;
  - walkable and impassable woodland told apart at a glance;
  - an opening camera sweep over the geography and objectives.

  Sprite scale is unchanged.
- **Roadmap:**
  1. checkpoint commit (done by the user);
  2. terrain readability and noise;
  3. a reusable architectural kit (roofs, walls, entrances, stairs, pillars, props);
  4. Avel as the first architectural redesign;
  5. the underground places: lighting, depth, identity;
  6. the King's Star: bespoke art and level design;
  7. walk-around scenes brought in line with the battlefields;
  8. a human campaign through all three acts.

**Eighth-review progress (Dec 15). Steps 2–6 built; review set in Downloads/hollowmarch-environment-pass/:**
- **Interface:**
  - The unit panel is 72×28, the terrain panel 22 high and the turn panel 13 high.
  - New minimap marks: bridges, exits, visits (flickering when they have a deadline), prisoners, the keep to seize, and the enemy commander.
  - `v` toggles a free survey camera.
  - A sweep of up to five stops opens every battle: commander, keep, visits with deadlines, prisoner, way out, reinforcements. Any key ends it.
  - Reinforcements are warned two turns ahead: dust at the entry, a minimap mark, and the terrain panel line.
- **Woodland:** woodkit.js holds the shared trees, clearings, trails, ash and fire, used by the Village and the Way.
  - The rules have no impassable wood; every wood tile is `f`.
  - Telling walkable wood from impassable wood needs a thicket terrain, which is a gameplay change. Not built: balance is frozen until a human plays.
- **Architectural kit:** art/kit20.js.
  - Buildings: roofs, walls, doors, windows, whole buildings.
  - Structure: steps, pillars, fences, paths.
  - Yard: well, bench, stall, garden, shed, woodpile, washing line, barrel, hive, sack, pot, cart.
- **Avel:**
  - Asymmetric halls, each roofed differently.
  - Cells, a refectory, a workshop and a storehouse.
  - Herb and kitchen gardens, an orchard and vines.
  - The night map is derived from the day map, with burned halls on their footings.
  - Scenario points are unchanged.
  - Sanctuary sims fell: previous wide 13/36, now 7/36 (original small map 4/18). Red's routes changed though path costs didn't. Left alone because balance is frozen.
- **Underground (deeplight.js):**
  - Floors are flat flags lit stone by stone, with jittered edges.
  - Torchlight is warm grey, not salmon.
  - Covers the Processional, the cellars and the Throne Below.
- **The King's Star:**
  - A ringed pavement lit by whole stones from the well, gold channels and a star inlay.
  - A carved lapis bench ring whose four gaps are the chokepoints, six broken columns as cover, and the Well-City's house fronts.
  - The Star's light is a white column on this turn's band.
  - Scenario points are unchanged.
  - Sims at level 16: old 3/18, previous wide 0/18, new 1/18. 16 of 18 are lost on the turn limit, because the walk from the stair to contact takes about two turns. The turn limit is a balance call left for after a human plays.

*Director, seventh review (Dec 15, after the Act I expansion):*
- The expansion changed the nature of the battles, not just their size. The campaign now has a geographic progression: Saltmere introduces warfare, the Fords strategy, Greywater a fortress, and Crownfall a climax-sized battle.
- **Don't equalise the Fords routes.** The centre is military expediency; the north accepts risk to protect people; the south and split reward better command. The player decides as Wren, not as an optimiser, and victory need not mean success in every respect.
- **Not to be changed until a human has played:** enemy statistics and composition, route difficulty and objective deadlines, movement ranges, the lamphouse descent (it stays an intimate dungeon, a contrast to open war), and Act I's narrative structure.
- **The playtest judges experience more than difficulty:** geography, anticipation, command, character, movement, tension, replayability, and whether the player can tell the story of their battle afterwards. These are in docs/PLAYTEST_FORDS.md.
- **Next milestone: make Act I enjoyable to play from beginning to end. No new systems.** The acceptance checklist:
  1. the screenshots reviewed against the originals;
  2. Act I played through without developer help;
  3. the Fords replayed with a different strategy;
  4. camera, terrain readability and pacing evaluated;
  5. a targeted balance pass from human experience;
  6. cavalry art;
  7. the expanded Act I established as the baseline for Acts II and III.
- **Git checkpoint:** keep the expansion as its own commit before any balance change, once the visual review is satisfactory. The user handles git.
- **Recorded, not built (the narrative is frozen):** a consequence of letting the mill burn, felt later without a cutscene (for example, it fed the surrounding villages).

**Approved standards (frozen; not reopened per chapter):**

| Property | Standard |
|---|---|
| Terrain tiles | 20 × 20 px (`field.T`) |
| Default camera | 400 × 225 (`Tactics` `viewWidth`; 20 × 11.25 tiles visible) |
| Sprite scale | 80% (`S.spriteScale`), a nearest resample of the user's art |
| Faction outlines | kept |
| Camera | scrolls; follows cursor, moves and enemy actions; clamped to the field |
| Minimap | on any field larger than the view |
| Environmental effects | on (ambience scaled to the field's area) |

No further changes to tile dimensions, default camera resolution or global sprite scale.

**Completed:** larger battlefield architecture; 20 px terrain; 400 × 225 camera; scrolling and cursor following; minimap and overview; interface refinements (violet threat, gold selection, HP bars, forecast placement, minimap hidden in combat and scenes); environmental animation on big fields; the Twin Fords at 36 × 26 with its landscape pass and its four-objective chapter (prototype.js, index.html?proto=ford). **Act I expanded** (docs/EXPANSION.md):
- prologue 20×11 → 28×18;
- Chapter 1 14×10 → 36×26;
- the camps 20×11 → 24×20;
- Greywater 20×11 → 40×32;
- Crownfall 20×11 → 44×30.

The originals are kept as `<id>16`. Forts and castles are redrawn natively at 20 px.

Reinforcements are telegraphed two turns ahead on every field (tactics.js `coming()`).

The Fords prototype's company now carries its class kits. The commander's turn-7 death traced to the engine's bare default (nothing to heal with); the enemy is unchanged.

Strategy sims are in tools/fordroutes.py and docs/evidence/fords-routes.json.

**Unresolved (acceptance criteria not yet met):**
- Cavalry crowding: a separate art task (the user's standing poses). Do not compress the existing mounts.
- Final native sprite artwork: deferred.
- Chapter balance: bot sims only; human playtest required. The kit is docs/PLAYTEST_FORDS.md. Sims show the centre rush is the AI's strongest Fords opening (9/12, the mill sacrificed); north 4/12.
- The Twin Fords acceptance checklist (tactical depth, pacing and fairness, presentation, narrative) is written into the kit and awaits a human playtest.
- Expansion side effects to judge in play:
  - the prologue and most camp bands are easier for the bots;
  - Greywater is slightly easier (36/60 against 28/60);
  - at Crownfall, a charge now fails while a careful plan wins.
- The lamphouse descent (Act I's optional adventure) is not expanded: it is rooms, not a battlefield.

**Acts II and III expanded (Dec 15; the user: "Continue with Act 2 and Act 3"):** every battle is now at 20 px, from 28×17 to 40×24. Underground battles are kept enclosed and grown modestly. The originals are kept as `<id>16`.

Rule changes:
- the Way Under the Leaves' turn limit is 12 → 16, because the road doubled;
- Cassiel's company lands at the middle pier.

Shared fixes:
- `relocate` now carries held ground, escort lists, the Star band and field rules;
- the AI steps off at an escort's exit.

The record is docs/EXPANSION.md; the review set is Downloads/hollowmarch-act2-3-expansion/.

**Act I battlefield expansion (built; see Completed):** Targets (starting points, not mandates): prologue 16×12 to modest; woodland encounters 24×20; Saltmere 32×24; Greywater 40×32; major battles 40–48 × 28–36. Preserve each chapter's art and palette, landmarks, story events, recruitment, objectives and important encounters; extend the playable geography around them; reposition armies; retune pacing, reinforcements and turn limits where needed; keep the original maps for regression. Record per chapter (dimensions, screenshots, gameplay changes, tests) in docs/EXPANSION.md.

### The record

*Director, after the large-battle screenshots and a visual review (7.5/10; the Ford the best environment, Saltmere's melee the least legible): making the maps bigger is the highest priority, ahead of sprite size and further character art. The screen is a window onto a larger battlefield, as in GBA Fire Emblem (15×10 visible), not the whole board.*

- **Size standard (playable tiles):** prologue 16×12; small skirmish 20×16; standard chapter 28×22; large field battle 36×28; castle siege 40×32; campaign climax 48×36. Geography sets the size, not the screen. The camera shows about 16–20 columns × 9–12 rows whatever the map.
- **Camera:** map, tile and viewport sizes are separate. No fit-to-screen during play; integer pixel scaling. Scroll, follow the cursor, clamp to the map's edges, follow moving units and enemy actions. A whole-field overview or minimap. HUD in screen space. Keyboard, mouse and controller.
- **Level design:** geography, objectives, multiple approaches, defensive positions, side objectives; room for cavalry and fliers to flank; no long walks through empty ground; the world continues past the viewport.
- **First prototype:** the Twin Fords at 36×26 (upstream crossings, downstream shallows, wooded approaches, hilltops, farmsteads), keeping its art direction. It validates camera behaviour, movement pacing, sprite readability, engagement distances and tactical depth. **No other chapter is redesigned until the prototype has been evaluated.** Later: Saltmere 32×24 (a whole coastal town), Greywater 40×32 (village, approaches, moat crossings, gatehouse, courtyards, keep).
- Sprite scale and outlines are on hold until the bigger maps exist. The comparison sheets (100/90/80%, team vs neutral outline) are in Downloads as hollowmarch-looks-*.png. The turn indicator has already moved out of the field, to sit above the terrain panel.

**Prototype built (Dec 15):** the Twin Fords at 36×26.
- **Where it lives:**
  - fordwide.js, painted from its tiles in the original Ford's hand;
  - fields.js `fordwide`;
  - prototype.js;
  - open it at index.html?proto=ford.
- **Camera:** tactics.js gives the camera the field's size (`W`, `H`). A field bigger than the screen starts at 1:1 on the company, and key 0 zooms out to the whole field. The cursor, moving units and the enemy phase are followed by the existing camera.
- **Minimap:** on a field bigger than the screen, at 2 px a tile (the Ford's is 72×52). It shows terrain, unit dots (fog respected), the blinking cursor and the view rectangle. It sits on the cursor's side of the screen, at the other end vertically, because the panels hold the far side. Click it to move the camera; key m hides it (a saved setting).
- **Second review (Dec 15):**
  - Sense of scale went from 4 to 8.5. The reviewer asks for sprites about 15–20% smaller and the 3×3 acceptance test: nine units in a 3×3 must be recognisable without the cursor.
  - The scale test is in Downloads/hollowmarch-sprite-scale-test/. HM.mapLook.scale now resamples the grid nearest-neighbour, which keeps a true one-pixel outline; it is a preview only.
  - Findings: no scale passes the 3×3 test cleanly. 80% (22 rows, the review's own "standard infantry 18×22") is the first size where the columns separate, and horses 33 px wide do most of the merging. A neutral outline loses the red side in contact, because the Pennant cloth doesn't carry the faction yet.
  - The Ford's blue deployment is now spread so that no two slots touch.
  - (Then awaiting the director's pick of a size; settled in the next review: 80%.) A chosen size is resampled from the original sheets for every class, never shipped as the preview.
- **Third and fourth reviews (Dec 15):**
  - Approved: 80% as the provisional map-sprite scale (tactics.js sets `S.spriteScale = 0.8`; a nearest resample, not final art), the team outlines, the big field, the camera, the minimap and the spread deployment.
  - Hold: resampling the whole class library.
  - Built: the unit and terrain panels are about 20% smaller (three packed lines, no ruling: `HM.panel(..., { rule: false })`). The minimap is a quarter smaller (1.5 px a tile) in the panels' parchment frame.
  - Tile size test, in Downloads/hollowmarch-tile-size-test/: 16 px with compact sprites (A), 20 px with sprites at 80% (B), 24 px at full size (C), composited outside the game.
    - B and C pass the 3×3 test and the bridge battle; A doesn't.
    - Nothing passes the cavalry charge: the horses are wider than a tile at any size.
    - C shows only 13 × 7.5 tiles.
  - My recommendation: B plus narrower mounts.
  - The tile size was hard-coded as 16 in about 200 places, plus every painted field. (Then awaiting the director; settled next: option B.)
- **Option B approved (Dec 15): 20 px terrain tiles, sprites at 80%.**
  - Rejected: the compacted sprites ("change the environment to accommodate the artwork").
  - The horses wait for hand-drawn standing poses (three-quarter, front, compact side; Cavalier and Paladin first, about 18–22 px visible). Don't compress the existing horses.
  - Built:
    - The tile pitch is a property of the field (`field.T`, 16 by default). The rules only ever see tiles.
    - tactics.js converts through `T`, `wx`/`wy` and `o16` (fixed-size marks centred on the tile's floor). stage.js, choreo.js and ambience.js do the same. Screen-space interface code is untouched.
    - fordwide.js is `makeFordWide(T)`, painted natively at any pitch: per-pixel grain, and what stands on a tile drawn T/16 larger.
    - fields.js registers `fordwide` (20) and `fordwide16`.
    - The battlefield's resolution is a camera setting (`Tactics` `viewWidth`: the field pixels shown across the 320-wide interface). Key 0 toggles the overview and the home view.
    - Prototype: index.html?proto=ford, with `&tile=16` and `&res=400|480`.
  - Checked in the game at 20/400 and 16/320: picking, minimap, ranges, threat, forecast, attack, rescue, the three scenes. Results in Downloads/hollowmarch-20px-ford/.
  - Resolution findings:
    - 320×180 at 20 px shows 16×9 tiles at a whole-number scale (4×/6×).
    - 400×225 restores the 20×11 view, but units draw about 20% smaller on screen and the scale is 3.2×/4.8× (slightly uneven pixels).
    - 480×270 is too small at 720p.
    - **Decided (Dec 15): 20 px tiles and 400×225 are the default.** The tile size and the rendering architecture are **frozen**; stop changing the grid's dimensions.
  - Cavalry still crowds at every setting.
- **Fifth review (Dec 15): next work, in order.**
  - Interface: tell movement from threat at a glance, a clearer selected tile, optional HP bars under units, no minimap during combat or scenes, and panels kept off the engagement.
  - Restore environmental animation on big maps.
  - Landscape composition: four levels of visual importance (units and cursor > tactical terrain > landmarks > quiet background), quieter grass, purposeful roads, organic fields and hedgerows, settlements that look lived in, readable elevation, less repetitive woods.
  - Make the Ford a real chapter. Competing objectives across the valley: the mill (rescue), the stone bridge (secure), the timber bridge (break through), the southern farms (protect or intercept).
  - Cavalry standing poses: the user's art.
- **Built for the fifth review (Dec 15):**
  - Interface:
    - movement is blue and enemy threat is violet with a hatch;
    - the selected unit has a pulsing gold frame;
    - HP bars are optional (key `h`, saved);
    - the minimap appears only in the idle and move modes;
    - the forecast is placed away from both fighters.
  - Ambience scales to the field's size (pollen, smoke, glints, leaves). Small fields are unchanged.
  - The Ford's landscape is repainted in fordwide.js:
    - quiet meadow and shaded hills;
    - organic woods;
    - roads `Q(5.5)` wide;
    - irregular fields with hedges and gates, and fences;
    - larger cottages with yards and footpaths;
    - three barns and a well.
  - The Ford is a chapter (prototype.js):
    - commander rules: Odo Brask, a Bastion, leads red; turn limit 18;
    - the mill is visitable until turn 5 (`barred`, so it can't be razed early);
    - an Outrider prisoner by the stone bridge;
    - a Warden holding the stone bridge;
    - farm raiders, with raiding from turn 4;
    - reinforcements on turns 4 (south-east) and 6 (north-east column).
  - Review set: Downloads/hollowmarch-ford-chapter/.
- **Not yet done:**
  - chapter balance (in one AI-only run blue's commander fell on turn 7), which needs a human playtest;
  - the cavalry standing poses (the user's art);
  - forecast portraits and weapon icons (future);
  - an integer-scale overview.
- **Review sets:** Downloads/hollowmarch-ford-prototype/, then hollowmarch-ford-chapter/.

## Architectural consolidation (director, Dec 15, after the code audit)

A **contained** consolidation, not a new engineering phase.

**Keep:**
- the engine, replay and suspend, the screen interface and the presentation layer.

**Fix:**
- chapter orchestration;
- campaign state ownership;
- map representation;
- file organisation;
- asset loading.

**The target boundaries:** what the game permits (rules), what happens (chapters/campaign), where (world), how it looks (screens/stage/art).

**Priorities:**
- **P0:** a chapter registry; a canonical Avel definition, alongside C2, with no new relocation layer; playtest recording.
- **P1:** a campaign state inventory and schema, then explicit state transitions, done incrementally; root folder organisation, in separate mechanical commits.
- **P2:** retire the old map dependencies one location at a time; take encounter-specific rules out of the engine when justified.
- **P3:** artwork as ES modules before production; dialogue into content files, opportunistically.

**The acceptance criterion is behavioural equivalence, not just passing tests.**

**Avoid:**
- another language, a framework, an ECS, class hierarchies or dependency injection;
- replacing the screen interface;
- mixing refactors with balance changes.

**Done (Dec 15):**
- **The chapter registry.** game.js `CHAPTER_STEPS`: each chapter's own `prepare(chapter, ch)`, which dresses it from the march, and `conclude(B, log, specs, chapter, id)`, which handles what the march keeps and what comes next. `fightChapter()` no longer names any chapter. A chapter with neither is fought as written and ends on `BATTLES[id].after`. Fifteen chapters have their own steps.
  - **Moved code is verbatim.** The one reordering, Crownfall's hired deserters joining before the retelling and the art cues rather than after, touches only reinforcements, which those steps don't read.
  - **Equivalence:** `npm test` 346/346, and a seeded campaign (`tools/campaign.py mixed 1`) before and after gives identical result JSON (0 differences: 17 battles, every outcome, recruitment, coin, promotions) and an identical talk log.
  - **Not yet done:** the callbacks still close over the mutable `save`. Making them return changes, as the director sketched, waits for the explicit state operations.
- **The campaign state inventory:** docs/CAMPAIGN_STATE.md, covering 25 top-level fields and 21 writing modules, grouped into the director's domains. Findings:
  - `found` mixes discoveries, persistent consequences and transient hand-offs, and is written by 11 or more modules;
  - `coin`, `packs` and `leverage` have six writers each;
  - the save is versioned, not unversioned as first written: `SAVE_V` is stored as `v` in the persisted data (the storage key is fixed). A mismatched `v` is rejected, not migrated, so raising it today would discard every existing save.

  It proposes an order: version and validation, then economy operations, then splitting `found`, Avel first.
- **The director's ruling on both (Dec 15):** approved; committed as the architectural baseline before the Avel implementation.
  - **The Crownfall regression test:** `HIRED` moved verbatim from game.js to vale.js, with `withDeserters(scenario)`. test/wide-crownfall.test.mjs now proves that adding the deserters before or after the Survey and the horn gives identical columns once relocated: the deserters come last, on turn 3, at the sheep-track [0,14]. `npm test` 347/347.
  - **State migrations later:** prove them with several seeds and several region orders, not one.
  - **Deferred:** economy centralisation (after Avel); root folder reorganisation; general engine refactoring. Balance stays frozen.
- **Next:** the canonical Avel on C2, as designed. Named places are Avel's; the encounters name places; the continuity test enforces the split.

### The canonical Avel (Dec 15, after the baseline commit)

The director's acceptance checklist for the canonical Avel, and where each item stands:

| | Item | State |
|---|---|---|
| 1 | C2 is the authoritative geography | Done. rules/avel-place.js is Avel's only geography: 32×26 ROWS, `places`, `crossings`, `gates`, `fire`. rules/avmap.js, rules/wide-avel.js and avel.js (the 20×11 painter) are deleted. |
| 2 | No dependency on old-map relocation | Done. FIELDS.avel and FIELDS.lamps have no remap and no old field, so `relocate()` passes the chapters through unchanged. |
| 3 | Both battles reference the same named landmarks | Done. campaign.js and charter.js name `avel.places.greatHall.account`, `gates.northWest`, `fire.line`, and so on. The scorch lines and the south plinth of the first night are the north and south lamps of the second. |
| 4 | The College hub uses the same geography | Done. HUB, POINTS and PROPS sit on the C2 tiles; the hub walk test covers four burn states. |
| 5 | Fire damage persists into later visits | Done. `outcome()` now always reads the burned halls off the battle's ground (the small-field fallback is gone); the hub after draws them as ash. |
| 6 | All objectives and entrances reachable as intended | Done, tested from the deploys on foot. Every wave of the Nine Lamps can bring horses in. |
| 7 | Bridge and ford restrictions preserved | Done. Without the bridge or a ford no mover crosses the run. Fords cost foot 3, armour 4, and horses can't use them. Holding the bridge shuts out horses, not men on foot. |
| 8 | Existing fire deadlines unchanged | Done. Fire on turn 2, burn 2, damage 5, raze 2; Avel's limit 12, the Nine Lamps' 14; hiding rooms 5 and 6; guides 4, riders 6, Tull 2; waves 2–10. Both east accounts are 6 fire steps in, as they were. The cistern still stops the fire. |
| 9 | Continuity and deterministic replay tests pass | Done. test/avel-place.test.mjs is the contract; it includes a seed replay on the new ground. `npm test` passes 347/347. |
| 10 | Diagnostic sims without balance adjustments | Done. Results below. |

**Decisions made in building it** (open to the director):
- **The fire's geography.** The fire is lit in the birch south-east of the College. It comes up through a birch belt between the library and the east wall, and that belt is what the cistern floods.
  - The gate walk on row 11 breaks the belt, so the fire never reaches the crown's hall.
  - The run keeps it from the Veyrian hall.
  - Only torches burn those two. On the live field they were at fire step 21, which is past the turn limit, so nothing that could happen has changed.
- **The library is a range of two blocks** with a passage between them. Its door is at the south end, and the Scripture lies near the far end.
  - Two door lines change to match: the Scripture is "up the nave, near the far end", and the letter is "straight in from the door". These are utility lines, tested against the battle's positions.
- **Re-placed for the hub:**
  - Wenna by the old gate;
  - Merrin on the reading room's north step;
  - the captains' table on the quad;
  - the cloister along the quad's north side;
  - the physic garden between the west town's two paths;
  - the kitchen garden and orchard south of the refectory.

  The cells, the workshop and the storehouse have no place in C2 and are gone.

**Diagnostic odds** (battle-odds, 10 seeds per AI style, no balance changes):

| | Tactician | Aggressive | Cautious | Turns |
|---|---|---|---|---|
| Avel, before | 5/10 | 0/10 | 2/10 | 7–9 |
| Avel, C2 | 4/10 | 1/10 | 7/10 | 10–12 |
| Nine Lamps, before | 1/10 | 10/10 | 1/10 | |
| Nine Lamps, C2 | 1/10 (5 draws) | 9/10 | 1/10 (5 draws) | |

- On Avel, fights run longer: the run slows contact, and holding until the fire burns out works better.
- On the Nine Lamps, the lighting play still wins. The passive styles now run out the night instead of losing Merrin.

**Seeded campaign** (`tools/campaign.py mixed 1`):
- The run is identical to the baseline up to the Avel battle, the first entry that differs.
- The campaign completes with 19 battles won and none lost (the baseline won 17; later differences follow from the changed Avel).
- On C2, Avel was won by holding: the Veyrian history and the scorch lines carried, and the crown's hall torched. The Nine Lamps were lit in 4 turns, as before.

### The director's review of the canonical Avel, and the verification (Dec 15)

**Accepted:**
- the baseline;
- the canonical Avel, provisionally: human playability is unverified.

**Rulings for the future:**
- **Save handling.** Persistence should eventually tell four cases apart: a valid save, a migratable one, an unsupported version and corrupt data. Deferred.
- **No universal location framework yet.** Build a second location, compare the two, and extract only what they share.
- **Diagnostic reports.** Separate a military victory from a successful mission: winning Avel while the accounts burn is not saving them.
- **Two questions to investigate, without changing balance:**
  - Avel may reward waiting over intervening.
  - The Nine Lamps may overwhelmingly favour aggressive play.

  Ten seeds per style and the bots' reading of objectives may explain both.
- **Five responsibilities, kept distinct:**
  - geography (what exists here);
  - world state (what has happened here);
  - encounter (what is happening now);
  - campaign (what it means for the march);
  - presentation (how the player experiences it).
- **Order of work:** the playtest infrastructure comes next and does not wait for the art pass. The environmental art is independent creative work; the study is still unapproved by the director.
- **Constraints:** balance stays frozen, and no further broad cleanup this milestone.

**Verified before the merge:**
- **Every reachable fire state is equivalent.** A torch lights a hall only at its account (the engine razes only a visit's tile), from turn 2. Anything more than 10 fire steps out can't burn by the end of turn 12.
  - On the field Avel was written for, no torch fire reached another hall in time.
  - On C2 with the cistern open, the same holds: every hall is isolated.
  - With the cistern shut, a torch fire in one east hall reaches the other no sooner than the fire line already does: the hall at step 6 or later, against the line's 4; the account at step 10, against the line's 6.
  - The crown's and Veyrian halls are out of the fire line's reach, as they were in time on the old field (step 19–21).
  - test/avel-place.test.mjs now enforces all of this.
- **The removed buildings: audited and restored.** The cells, the workshop and the storehouse were only ever drawn. No person, thing to look at, discovery, line or record note referred to them; only worn paths and the workshop's sawing bench did. They are back on C2:
  - the cells as the west range, with a door to each;
  - the workshop by the kitchen garden, with its bench;
  - the storehouse behind the east hall.

  This took four new wall tiles in open corners, away from the fire's reach and every route the battles use.
- **The 17 versus 19 battles won.** The two runs are identical up to the Avel battle.
  - The company reached the processional way in both runs at near-identical strength (levels within a point or two).
  - In the baseline, the processional ended in five time-out draws at the turn limit, the campaign runner's cap. The run stopped there with 17 wins.
  - On C2 the same battle was won by seizing on turn 11 of 12, and the run went on through the shaft to an ending: 19 wins.
  - So the processional is a knife-edge for the bot in both. The difference is that battle's margin, not an easier Avel.

## Playtest infrastructure (Dec 15, after the merge)

The next engineering priority (the director). What exists now:

- **Recordings (rules/record.js).** Every battle is recorded as it is played (tactics.js). A recording holds:
  - the setup E.newBattle was given: map definition, both armies, rules, scenario and seed. Infinity is kept losslessly, because JSON would turn a chapter's `promoteAt: Infinity` into null and units would promote on a replay;
  - every command, copied as asked, before the rules run it;
  - a digest of the battle at each phase's end, with the time;
  - the objectives secured and lost;
  - whether god mode was used.

  game.js keeps the last 60, stamped with the build and the rules' fingerprint (fnv of rules/engine.js). It saves at each quiet moment and at the end; a battle begun again is a new recording, and the old one stays unfinished. The title offers **export playtest record**, which downloads one file holding every recording and the save.
- **Replay validation:** `node tools/replay.mjs <file>` replays each recording and reports PASS, FAIL (with the first checkpoint that differs) or SKIP (god mode).
- **Report:** `node tools/playtest_report.mjs <file>` writes, per battle and attempt:
  - the result and the turns used;
  - the mission (secured and lost, kept apart from the victory);
  - who fell, the minutes taken, and the slowest player phases.
- **Bot diagnostics:** `python -I tools/battle-odds.py avel,lamps` now runs any chapter and reports, per AI style:
  - the objectives secured and lost;
  - the clean wins, meaning victories that lost nothing.
- **Build:** tools/build_playtest.py includes all of this unchanged. docs/PLAYTEST_GUIDE.md steps 8–9 now say to export, check and report.
- **Tests (test/record.test.mjs):**
  - battles recorded the way the game plays them (the enemy asked, then run as a command) replay exactly: Avel, the Nine Lamps, Crownfall;
  - a changed command or another seed is caught;
  - god mode is never passed off as the rules;
  - Infinity survives.
- **End to end:** two battles played through the real game in the browser, exported from it, replayed exactly by the tool, and reported.

**Avel and the Nine Lamps, mission against victory** (battle-odds, 20 seeds per style, no balance changes):

| | Wins | Secured | Lost | Clean wins |
|---|---|---|---|---|
| Avel, tactician | 3/20 | 2.1 of 6 | 3 | 0 |
| Avel, aggressive | 2/20 | 2.1 | 3 | 0 |
| Avel, cautious | 13/20 | 1.1 | 3 | 0 |
| Nine Lamps, tactician | 4/20 (10 draws) | 3.2 of 5 | 1 | 0 |
| Nine Lamps, aggressive | 17/20 | 3.5 | 0.9 | 0 |
| Nine Lamps, cautious | 2/20 (10 draws) | 3.0 | 0.9 | 0 |

- **Avel:** the director's suspicion holds. The cautious style wins by holding until the fire burns out, and rescues about half as much as the others.
- **The Nine Lamps:** aggressive lighting wins, the passive styles run out the night, and no style saves both hiding rooms.

These are bot findings for the human playtest to confirm or overturn. Nothing changes until then.

**Not done:**
- **A frozen build.** Builds are permanent, so cut one (`python -I tools/build_playtest.py playtest-5`) when the playtest is ready to start.
- **Distribution beyond a local server.** Players still need `python -m http.server`.
- **The old suspend record** still drops Infinity-free data only. It never held a setup, so it never had the problem.

## From technically complete to crafted (director, Dec 16)

Passing tests and finishing the campaign are no longer the measure. **The next milestone is the first 30–60 minutes of Hollowmarch that we would proudly show someone unfamiliar with the project.** Avel is that chapter: the player lives in the place, comes to care about it, fights to protect it, and lives with what happens. Once it is done, it is the production reference for the rest of the game.

**Rulings:**
1. **Freeze playtest-5 (done, Dec 16).**
   - `builds/playtest-5/` holds the game at aeb68a8.
   - `play.cmd` / `play.py` launch it; `playtest.html` offers New game and Start at Avel.
   - Recording and replay are included, and balance is frozen.
   - The commit, seeds, start save and measured balance are in docs/playtest-5/BASELINE.md. The Dec 16 battle-odds run matched Dec 15 exactly.
   - Development does not wait on the playtest.
2. **The living College before the burning one (item 5 before item 6).** The burning only matters if the player knew the College before it. Peace and catastrophe must be the same place:
   - the same canonical geography, landmarks and people;
   - two states of one place, not two levels.

   | Peaceful Avel | Burning Avel |
   |---|---|
   | students debating manuscripts | abandoned books, scattered papers |
   | scholars lecturing | scholars evacuating students |
   | gardener tending the physic garden | the garden damaged |
   | students studying under the trees | people sheltering behind walls |
   | the bells marking the day | the bells ringing alarm |
   | the library lit warm | smoke from its windows |
3. **What victory means.** If the optimal military strategy abandons the people, the game teaches that compassion is foolish.

   | Outcome | Intended experience |
   |---|---|
   | Complete rescue | difficult, but demonstrably achievable |
   | Partial rescue | a meaningful victory, with consequences |
   | Military victory without rescues | tactical success, narrative loss |
   | Reckless rescue attempt | risk of defeat |
   | Intelligent aggressive play | rewarded through positioning and initiative |

   - Don't just weaken enemies. Investigate geography, timing, alternate routes, rescue mechanics and enemy priorities first.
   - The Nine Lamps needs at least one achievable complete victory, unless its tragedy is an explicit narrative decision.
4. **Three questions, not win rates:**
   - **solvability:** does a legal sequence of actions secure every objective?
   - **discoverability:** can a human find it, or something comparable?
   - **enjoyability:** does carrying it out make interesting decisions?

   The bots measure strategies; they cannot prove a perfect victory impossible. Build an objective-directed solver for these chapters. It need not play like a human, only establish what can be achieved.
5. **The Avel acceptance gate** (it replaces the Dec 15 checklist as the measure):

   | # | Criterion | Status |
   |---|---|---|
   | 1 | Canonical geography shared by exploration and battle | met |
   | 2 | A distinctive, polished C2 environment | |
   | 3 | Recognisable Wren and scholar artwork | |
   | 4 | A living College with routines and discoverable stories | |
   | 5 | A convincing change from peace to catastrophe | |
   | 6 | Meaningful, achievable rescue objectives | |
   | 7 | Exploration decisions carried into battle | |
   | 8 | A human playtest and reproducible replay | |
   | 9 | Cohesive music, ambience and sound | |
   | 10 | A complete, uninterrupted gameplay demonstration | |
6. **The rest of the campaign stays frozen.** Defer economy refactoring, save migrations, branch cleanup and wider campaign work unless they get in Avel's way.

**Order of work (decided):**
1. The living College (gate 4).
2. The solver for Avel and the Nine Lamps (gate 6, with evidence).
3. The rescue redesign through the map, judged by the solver and the bots against the playtest-5 baseline.
4. Burning Avel as the same place (gate 5).

## Hollowmarch 1.0 (director, Dec 16, later)

**The goal:** a stranger who finds Hollowmarch should take it for an ambitious, lost GBA tactical RPG. It should be a complete, authored, replayable spiritual successor to the GBA Fire Emblem games, not a blend of four franchises or a tech demo. Its benchmarks:
- *The Blazing Blade* for campaign structure and characterization;
- *The Sacred Stones* for progression and world structure;
- *The Binding Blade* for battlefield design.

**"Not bigger; the best version of what is built."** The release checklist and the audit against it are in docs/RELEASE_1_0.md.

**Rulings:**
1. **Excluded from 1.0:** NPC schedules, open-world simulation, procedural quests, crafting, town management, new acts, new regions and multiplayer. New mythology is deferred. AI simulation infrastructure is built only to diagnose a problem.
2. **The phases:**
   1. Functional campaign: achieved.
   2. Refinement of every chapter: maps, dialogue, pacing, balance.
   3. Presentation: sprites, portraits, combat animation, environments, music, sound.
   4. Full human playthroughs.
   5. Release candidate: onboarding, saves, settings, packaging, credits, regression.
3. **Every battle has a tactical personality:** rout, seize, defense, rescue, siege, escape or boss. Chapters differ in difficulty on purpose: some make the player feel powerful, some desperate, some clever.
4. **Complete art for the existing classes before any new class.** Promotion should bring a new look and new attacks.
5. **Wren's story is preserved:** the Garran reveal, the journey through the March, the companions and the five endings. Personalized epilogues are wanted (afterwards.js already has them).
6. **Music** covers ten purposes: title, map, player phase, enemy phase, castle, recruitment, promotion, death, final battle, credits. The sounds for cursor, confirm, level-up, attack, crit and chapter clear should be satisfying.

**What this supersedes in "From technically complete to crafted" (Dec 16):**
- **Avel is no longer perfected first.** It gets a reasonable standard, then the whole campaign is brought toward that standard in passes.
- **The living College with routines (gate 4)** is cut down to what a GBA game would do: people in place, with something to say. Routines are NPC schedules, which are excluded.
- **The solver** is built only if a chapter's best outcome can't be judged any other way. Avel's and the Nine Lamps' rescues remain Phase 2 work, fixed through the map.
- **The wider-campaign freeze** is lifted for refinement. It still holds for new content.

## 1.0 rulings on the audit (director, Dec 16, later)

**Approved:** the 1.0 direction above and docs/RELEASE_1_0.md.

**Rulings:**
1. **Combat stays on the map for 1.0.** A separate GBA-style battle screen is deferred until after 1.0. The on-map presentation is refined for:
   - attacks with distinct movement and impact per weapon;
   - dramatic crits;
   - distinctive magic;
   - readable dodges;
   - a deliberate death with weight;
   - a celebrated promotion;
   - intentional framing that doesn't slow battles;
   - clear damage feedback.
2. **The enlarged pixel sprites stay for dialogue.** Portraits are optional, not a release blocker.
3. **Recognise finished work.** All 25 classes have sprites, and every companion has an epilogue: those are done. Don't move the finish line. Something absent isn't necessarily a defect: separate missing features from unfinished ones.
4. **Priorities:**

   | Priority | Work |
   |---|---|
   | Critical | the canonical campaign: Act III reachability, superseded chapters (done Dec 16, 38a5b3d) |
   | High | numbering and duplicated titles; rescue balance through the map; tactical variety among existing chapters; map artwork; on-map combat |
   | Medium | music and cues; standalone distribution; credits |
   | Optional | portraits |
   | Deferred | a battle screen |

5. **Before changing any chapter, inventory the campaign.** For each chapter, record:
   - its narrative purpose, layout and objective;
   - its enemies and recruits;
   - its difficulty, its distinctive mechanic and its weaknesses.

   Then judge the campaign whole:
   - Does the difficulty rise naturally?
   - Does the promoted army get to feel strong?
   - Do mechanics repeat?
   - Do places and encounters grow more impressive?
   - Does Act III deliver on Acts I and II?
   - Is the final battle a culmination?
6. **No chapter is added to fill a gap.** First ask whether an existing chapter would be better with that objective.
7. **Avel and the Nine Lamps** are investigated through their existing geography and mechanics before any new system or simulation tool.
8. **playtest-5 stays the baseline.**

**The measure:** 90% quality across the whole campaign, not 100% in Avel and 60% elsewhere. The next phase is a director reviewing an assembled game, not a designer inventing one.

## The first refinement pass (director, Dec 16, on the inventory)

**Approved:** the canonical campaign cleanup (38a5b3d) and docs/CAMPAIGN_INVENTORY.md.

**Rulings:**
1. **No hours target.** The 15–25 h target is dropped, and the campaign keeps its 15 chapters and its natural length, about 6–10 h. No chapters and no padding: better that a player finishes it twice than abandons it halfway.
2. **The difficulty curve:**

   | Act | The player |
   |---|---|
   | I, belonging | learns, gets attached, builds an army |
   | II | experiments with composition, promotions and more complex tactics |
   | III | mastery, payoff, the test of their decisions |

   Investigate promotion timing first; don't inflate enemy stats campaign-wide. Crownfall's 6 of 9 down per win is too costly where losses are permanent. The King's Star should be the culmination.
3. **The Genealogist:** Crewe's clerks destroy the records instead of another fire. The enemy gets an agenda.
4. **Deadlines:** not every chapter needs one. Pressure should vary:

   | Pressure | Rewards |
   |---|---|
   | Time | initiative |
   | Reinforcements | preparation |
   | Formations | positioning |
   | Optional objectives | risk |
   | Strong enemies | composition |
   | Free advance | experimentation |

   Some chapters should let the player dismantle a formation carefully.
5. **The economy:** review inventories, prices, availability, rewards and consumables before adding anything. Create competing uses for gold, not just higher prices.
6. **Late recruits:** they need competitive starts, distinct roles, the right timing, and chances to show their strengths. Make rotation attractive, never forced.
7. **The Square:** the promoted army's earned show of strength. The writing must stop insisting the company is helpless there.
8. **Act III environments:** brought toward the Twin Fords standard. Geography and mechanics are kept unless there's a gameplay problem. The art should progress from familiar and grounded to mysterious and monumental.
9. **Evidence:**
   - targeted, evidence-driven changes, with before and after recorded;
   - playtest-5 kept for comparison;
   - bot findings always kept apart from verified human findings;
   - no new gameplay systems.

**Priorities:**

| Priority | Work |
|---|---|
| P0 | Avel and Nine Lamps rescue solvability; the difficulty and promotion curve |
| P1 | variety and deadlines; economy and late recruits; Act III environments |
| P2 | combat presentation; music and sound; interface and narrative polish |
| P3 | distribution and release |

Results are recorded in docs/REFINEMENT_1.md.

## Review of the first refinement pass (director, Dec 16)

**Approved provisionally:** the committed refinement changes, including the enemy progression and Crownfall.

**Approved outright:**
- the Genealogist's clerks;
- the raider AI, given regression coverage;
- the Square's line.

**Kept unchanged:** the economy and promotion timing. The economy finding is the lesson: don't balance around bots.

**Late recruits:** only partly resolved. Narrative inclusion helps; deployment incentives remain unverified.

**The King's Star:** difficult because it demands mastery, not because the enemy hits harder.
- Review the battlefield for terrain and positioning, class strengths, formations, a boss that rewards preparation, and viable strategies for depleted armies.
- Don't raise the difficulty further without evidence.
- Acknowledge the small sample and survivorship bias.

**P0 is not closed** until Avel and the Nine Lamps have a credible complete rescue. A manually constructed sequence of legal moves is sufficient evidence. No solver unless one is genuinely needed.

**Then presentation:**
- environments toward the Twin Fords standard;
- characters;
- weapon-specific combat effects and timing;
- interface hierarchy, transitions and responsiveness;
- audio;
- narrative editing and pacing;
- release packaging: standalone distribution, title screen and credits.

Act III environment studies are to be reviewed together, from the existing maps, before any implementation. No geographic expansion.

**Builds:**

| Build | Purpose |
|---|---|
| playtest-5 | Original baseline |
| playtest-6 | First gameplay refinement, frozen after Avel and the Lamps |
| playtest-7 | Presentation refinement |
| Release candidate | Integrated and human-tested |

These are checkpoints, not feature gates.

**Standing rules:**
- Preserve the scope: no chapters, classes, regions or systems.
- Keep distinguishing bot evidence from human playtesting.
- Don't repeatedly adjust mechanics that haven't been shown to trouble human players.

"Hollowmarch is increasingly becoming a game that needs finishing rather than building."

**Done (Dec 16), from this review:**
- Raider regression tests (test/raiders.test.mjs).
- Complete rescues in Avel and the Lamps, replayed and checked legal (docs/evidence/, REFINEMENT_1.md).
- The King's Star reviewed. Its curve came down from 0.8 to 0.6: 0.8 cut one company's wins from 23/30 to 9/30.
- **playtest-6 frozen (Dec 16):** builds/playtest-6, from commit 3fa64ee, with the same Avel start as playtest-5; its BASELINE.md has the battle-odds table. Checked: the Avel complete rescue replays exactly on the frozen bytes.

## Act III environments: the studies approved (director, Dec 16)

The director sent a concept sheet for the four Act III places as "ideas". Four studies were painted from it on the real grids, one gameplay screen each (experiments/art/tools/*_study.py, gitignored), and approved as the direction for building, with notes:
- **The Square:** keep the paving readable; the night comes from grading, window glow, lamps and contrast, never from darkening the walkable floor.
- **The cellars:** the older-foundation contrast (Mist stone past the old wall) should be visible but restrained: deeper, older stone, not a second palette that breaks the place in two.
- **The Processional:** the kings stay on the road as stone figures on plinths, because they are units. The lane must stay instantly legible, and the ceremony must not obscure the tiles.
- **The King's Star:** keep the play space, the star geometry and the beam distinct, and never let the beam overpower the units.

The build order is cellars, Processional, Square, King's Star. Each is checked at game scale, against the Twin Fords, with three questions:
1. Is the floor read immediately?
2. Is structure told from decoration immediately?
3. Does the place have one memorable identity in a screen?

This is presentation refinement for playtest-7: no new geography and no new mechanics. The director approved from the written description and the concept, not from the painted sheet itself.

### Act III environments: first pass approved, not finished (director, Dec 16, from the screenshots)

The four implementations are approved as the **first presentation pass**; the commits stay. They are **not finished**: they sit below the Twin Fords standard.

Director's scores:

| Map | Score |
|---|---|
| Twin Fords | 8.5 |
| What the Genealogist Kept | 5.5 |
| The Processional | 6.5 |
| The Square | 7 |
| The King's Star | 6.5 |

The diagnosis is that the Twin Fords feels like a place, while the Act III maps still feel like decorated tactical grids. They are missing what the concept sheet had: dimensionality (faces, tops, edges, shadows), material definition (stone, wood, fabric and metal unmistakably different) and composition (architecture framing the battlefield rather than occupying tiles). The floors are too regular.

The backlog for the **integrated visual polish pass** is one shared refinement of the interior and urban artwork, not four redesigns. Geography, mechanics and compositions stay as they are. Its benchmark is the architectural depth of the GBA Fire Emblem interiors at low resolution.
- **Shared:**
  - subtle stone colour variation;
  - worn masonry and chipped edges;
  - contact shadows at every wall foot and object;
  - occasional decorative detail;
  - convincing vertical surfaces;
  - irregularity that breaks the floor grid, as the Twin Fords' trees, banks and paths do.
- **Genealogist:** shelves with visible wooden frames, stronger shadows and varied contents; a less overwhelming rectangular floor.
- **Processional:** column depth, plinths, the folds in the fabric, and the road distinguished from the masonry around it.
- **Square:** roof edges, façades, windows, awnings and contact shadows; buildings that feel like buildings, not obstacles.
- **King's Star:** detailing on the stone rings, architectural borders, and the grandeur of the central structure.

The art must not delay playtest-7. Continue with on-map combat, interface, audio and story refinement, and return to the environments in the integrated visual polish pass. The distinction to close is between functional pixel graphics and deliberately crafted pixel art.

## Map scale (director, Dec 16)

Map size is a tool for pacing and variety, not a measure of quality: small 20×14, medium 28×22, large 36×28, grand 48×36. Bigger battles should be events, not the default. "We are refining the composition of the game, not expanding its scope."

Approved proposals 1–3 (docs/MAP_SCALE_REVIEW.md) as targets, not requirements, each built and checked separately. The Hollow Way is held. Greywater is an observation only. Don't over-optimise around bots: the line is between tactical movement and commuting.

**Done:**
- **The Nine Lamps:** 22×20, on the College only.
- **The King's Star:** 26×19.
- **The Processional:** kept at 36×19. Both tighter versions cost the tactician bot most of its wins; its length is room to manoeuvre.

The review is closed. No campaign-wide resizing pass. Next: on-map combat presentation for playtest-7.

**Ruling (director, Dec 16, later):** the scale review is approved and closed. The Processional keeps its original size; the Nine Lamps and the King's Star keep their new sizes. The King's Star's difficulty stays as it is until human play: the bots failing the gaps is an observation, not necessarily a defect. No further balance or scale changes until human playtesting warrants them.

## On-map combat presentation (director, Dec 16)

Combat is the most repeated interaction, so it is one of playtest-7's most important refinements. The aim is GBA Fire Emblem's rhythm and personality on the map, with no separate battle screen: anticipation, action, impact, recovery.

Targets:
- **Sword:** quick and precise.
- **Lance:** a thrust with reach.
- **Axe:** a heavy windup and impact.
- **Bow:** draw, projectile, impact.
- **Magic:** distinct casting and spell effects.
- **Staff:** a gentle, recognisable restoration.
- **Critical:** brief anticipation, then a decisive strike.
- **Miss:** an evasion and a clear absence of impact.
- **Counter:** a natural continuation of the exchange.
- **Defeat:** readable and restrained.
- **Level up:** satisfying.
- **Promotion:** memorable.

Constraints:
- Use the existing sprites and effects; no per-class attack sheets.
- Differentiate by weapon family.
- Keep exchanges brief, with little camera movement or shake and no clutter.
- Rules, outcomes and replay determinism are unchanged.
- No new animation architecture unless the existing one prevents the polish.

Method:
- Audit first and refine what exists.
- Demonstrate representative exchanges before making widespread changes.
- Judge by gameplay recordings, not test reports.
- Recordings are 10 seconds at most (user, Dec 16).

**Ruling (director, Dec 16, later): the combat refinements in 720831c are approved provisionally.** Do not push the visual effects further or add animation systems until they have been heard with sound.
- **Approved:** the weapon-family movements, the half-tile lunges, the crit's anticipation, the smaller zoom, the grey misses, and the promotion transformation.
- **Approved provisionally:** the 30% darkening. Judge it over a continuous enemy phase.
- **Kept, pending the audio review:** magic, staff and death.

### Combat audio (next)

GBA tactical-RPG crispness, not cinematic realism.
- **Sword:** short, sharp, metallic.
- **Lance:** air displaced, then a piercing impact.
- **Axe:** a heavy swing and a low, substantial impact.
- **Bow:** string release, flight, impact.
- **Fire:** rising ignition and combustion.
- **Staff:** a soft, melodic restorative cue.
- **Miss:** air without contact.
- **Crit:** distinct anticipation and a decisive impact.
- **Defeat:** a restrained resolution.
- **Promotion:** a short, triumphant flourish.

Also review the timing between attacks, counters, defeats and experience gains: responsive, with no needless delays.

Then make three uninterrupted recordings:
1. a full player turn with several weapon types;
2. a full enemy phase with attacks, counters, misses and a defeat;
3. a chapter's end with experience, a level-up and the move into the aftermath.

Judge them for camera fatigue, darkening, repetition, mix and pacing. Make the remaining choreography corrections from that review, close combat presentation, then move to the interface. "Make the thousandth attack as satisfying and readable as the first."

Status of the presentation workstreams:

| Workstream | Status |
|---|---|
| Battlefield scale | Closed |
| Act III environments | Implemented; final polish pending |
| Combat choreography | First pass complete |
| Combat audio | Next |
| Interface, music, narrative polish, integrated visual polish, human play | Pending |

**Ruling (director, Dec 16, later): 51263d6 approved; the first combat presentation pass is closed.**
- **Approved:** weapon sounds, crit and miss feedback, the continuous darkening, the experience bar, the fanfare timing, the removed pauses, and the promotion.
- **Pacing:** accepted, pending human play.
- **What next for combat:** further changes come only from integrated play and human testing, not isolated animation experiments. Revisit the audiovisual balance when music is in.
- **Note:** the review was made from the report; the director could not open the private recordings page.

## Interface refinement (director, Dec 16)

A refinement pass, not a redesign. Benchmark: GBA Fire Emblem's efficiency (much information, little obstruction), keeping Hollowmarch's identity and mechanics.

The five principles:
- **Readability:** what matters is recognised at once.
- **Responsiveness:** the cursor and menus feel instant.
- **Consistency:** one language of type, borders, colour and spacing.
- **Hierarchy:** the player sees what matters when they need it.
- **Efficiency:** frequent actions take few inputs.

Screens, in order:
1. the battlefield HUD (unit, health, terrain, ranges);
2. the combat forecast;
3. the action menu;
4. the muster and preparation;
5. character status;
6. dialogue;
7. shops and promotions;
8. campaign navigation.

Rules for the pass:
- Audit at native resolution and normal scale.
- Show before/after screenshots of meaningful improvements.
- Make no new screens because the GBA games had them.
- Add no interface architecture and no features.

After the interface: music, then narrative polish.

Workstream status:

| Workstream | Status |
|---|---|
| Battlefield scale | Closed |
| Gameplay refinement | Complete, pending human testing |
| Combat choreography, combat audio | First pass complete |
| Interface | First pass done (below) |
| Music, narrative polish, integrated environmental polish, standalone packaging, human campaign playtest | Pending |

### Interface refinement: first pass (Dec 16)

Audited at 320×180 on the Twin Fords (`tools/ui_shots.py`) and off the field from a mid-campaign sim save, a company of 13 before the Processional (`tools/ui_shots_menus.py`). Every change is to drawing or input timing: no rule, screen or feature changed, and the tests pass (364).

| Screen | Found | Changed |
|---|---|---|
| All text | Secondary text ('x') on the ivory panels read at 2.8:1 | Drawn in dusk ('i', 4.2:1), the primary ink's family (`art/font.js`) |
| Cursor | OS key repeat: a held arrow waits about half a second, then runs at the OS rate | The game's own repeat on cursor screens: 170 ms, then one step every 55 ms (`game.js`). Measured: a tap moves 1 tile, a 600 ms hold moves 9 |
| HUD | The turn panel and the terrain panel were different widths in one corner | One column, one width (`tactics.js`) |
| Forecast | One triangle arrow between the names, ambiguous; the enemy's weapon not shown; "0x2" misread | Both weapons, each with its own advantage mark; damage as "0 x2"; the reasons in their own panel on the same edge (`tactics.js`) |
| Action menu | Nothing to change | — |
| Muster | With more than 13 people, the second column ran under the detail beside it: "march" and the 14th name overlapped the "9 go" text | One scrolling column (12 rows, carets where there is more); "Master" shortened like the other titles (`muster.js`) |
| Company (status) | 13 people plus the packs and the record ran off the panel; "Merrin Lisle10"; the record's detail (29 found) overflowed; the packs and record menus would open 30 rows tall | The list scrolls (13 rows); Merrin and Seraphine shortened; the record's detail shows the latest 10 and "and N more"; the packs' detail says how many it doesn't show; the pick menus show 10 and scroll (`companyview.js`) |
| Dialogue | Narration without a speaker is ivory text straight on the darkened screen: over the shop's or the company's ivory panels it was barely legible | A dark band behind the lines, as scene narration already has; the continue caret moved inside it (`dialogue.js`) |
| Shop, world map, title | Read well. The world map's region label looked cut off, but that was the slide-in caught mid-animation | — |

Before/after pairs: the forecast, the HUD, the muster, the company, the shop narration. Not yet audited: the promotion ceremony in place (it is the level panel, reviewed with combat), Act III's interiors.

## Interface, second pass: presentation (director, Dec 16)

The functional pass is approved and committed (9e70a2c). The director scored the visuals: forecast 7, HUD 8 (keep it largely as it is), muster 5.5, company 6, shop 6.5; interface aesthetics 6, typography 6, visual personality 6.5. "It still feels more like a development interface than a polished tactical RPG."

Guiding principle: **a medieval manuscript brought to life.** The muster is a company's roll of arms, the inventory a quartermaster's ledger, the record a travelling scholar's journal, the world map a cartographer's work: all from the same civilisation. Keep the parchment palette and the understated medieval look. Study GBA Fire Emblem (Sacred Stones, Binding Blade), Final Fantasy Tactics Advance and Tactics Ogre for why they work at these resolutions; don't copy them.

To explore:
- portraits, and empty panel space put to use;
- weapon and item icons;
- typography and hierarchy;
- opposing columns aligned in the forecast;
- stronger secondary text;
- the record as a journal of discoveries;
- more opaque narration;
- distinct treatments for headings, selections, statistics and prose.

Mockups at 320×180 come first; the live screens change only after approval. Gameplay, campaign state, combat mechanics and controls do not change.

### Mockups, first round (Dec 16)

`experiments/ui-mockups/` (gitignored, like the other art experiments): `mock.js` draws with the game's own palette, font, panels and sprites from real data, and `shoot.py` pairs each mockup with the live screen. Paired with the live screen: the forecast, the company, the muster (roll of arms), the record (journal) and the shop (ledger, with narration).

The treatments:

| Element | Treatment |
|---|---|
| Heading | Rubric in dark clay ('s'), with a ruled tail. An illuminated initial only where prose begins (the journal) |
| Selection | A bookmark: an ivory-white band with a clay ribbon at its left edge |
| Statistic | Label in dusk ('I'), numeral in ink ('K'), a bar where size matters (stats against the class cap, hp, xp in gold) |
| Prose | Ink ('k'); quotations in clay ('r'); where it was found, in dusk at the foot |
| Portrait | The unit's own map sprite, doubled, in an arched niche (mist sky, gold rule, ground). No painted busts (earlier ruling) |
| Icons | 9×9 pixel icons: sword, lance, axe, bow, tome, staff, flask, shield, horn, coin. The journal's kinds: document, inscription, thing found, testimony |
| Forecast | The two sides as columns: a plate in each side's colour, its weapon under it with its own triangle mark, numerals centred on the column, labels on the spine. Zero damage is "no harm", white on red. The reasons are ink, led by a coloured mark |
| Narration | A solid dusk band, ink-ruled |
| Journal | A leather-bound spread. Left page: an index by kind. Right page: the entry, with a drop capital; an inscription's words are reproduced as a charcoal rubbing |

Not mocked yet: the world map as a cartographer's work, and the action menu and HUD (the director said to keep the HUD). The record's kinds are assigned in the mockup, not in the data.

### Director's review of the mockups, and the first implementation (Dec 16)

The direction is strongly approved: the screens "look like objects from the world". The committed functional pass stays as the stable base; the mockup language goes in screen by screen. Order: forecast, company, muster, ledger, record.

The record is a larger design task, not a skin. Its four kinds (documents, inscriptions, things found, testimony) are a data decision, to be confirmed before any UI is wired to them. The icons are placeholders.

Don't: add painted portraits, redesign the HUD, add gameplay or data complexity for the mockups' sake, or let ornament cost clarity at 320×180.

Validate before merging: long names, long item names, long ability prose, full inventories, keyboard navigation, native 320×180, contrast in every state, and the record's empty or crowded categories.

**Built (forecast, company, muster).** Drawing only: rules, state and controls are unchanged, and the tests pass (364).

- **The kit (`art/ui.js`):**
  - `HM.rubric`, `HM.ribbon`, `HM.divider`, `HM.caret`.
  - `HM.statBar`: gold at the class limit; not for hp.
  - `HM.ICON` and `HM.icon`: 14 icons of 9×9.
  - `HM.niche`: the unit's own sprite from `sprites.js spriteOf`, so promoted forms, the director's art and faction colours are all honoured. It is doubled where it fits. A figure too tall to stand whole in the niche is anchored at the top, so the niche shows a bust: a portrait made from the sprite.
  - `progress.js iconOf(id)` says which icon a thing takes.
- **Forecast (`tactics.js drawAttackForecast`):**
  - Each column is as wide as its own weapon (66 at the least), so one long name doesn't widen both.
  - The panel takes the side that leaves both fighters in view.
  - Uses sit under the weapon; a weapon choice shows as `<` `>` around the uses line.
  - "no counter" appears under the foe's weapon. An unarmed foe gets no icon.
  - The reasons are led by marks whose shape, not only colour, says whose favour (▲ yours, ▼ theirs), for colour-blind players.
  - Heal, trade, rescue and the other targets keep their panel.
- **Company (`companyview.js`):**
  - A soldier's page: the niche, the name in rubric, class, lv and an xp bar, hp and a bar, weapon ranks with icons, move.
  - Promotion status, or supports once promoted, on the header's last line.
  - Eight stats with bars under them.
  - The kit with icons and "needs D" in clay.
  - Their art, or what rank brings, as rubric then prose: three lines, or two when supports take the foot.
  - The packs get icons, and long names end in a full stop.
- **Muster (`muster.js`, with structured detail from `game.js`):**
  - The roll of arms: shields blazoned for those who march, blank for those who wait.
  - The soldier under the cursor in full.
  - On "march": the company drawn up in ranks of five from their own sprites, and who waits.

Validated on a 13-person mid-campaign save:
- all 15 company rows, including Tobin given "Seal of the Last Marshal";
- the muster on a mounted knight, an armoured ravager, a mage and the march;
- a forecast with a weapon choice, a long weapon name and no counter.

Still to do: the ledger, then the record (after the data decision); better icons; the world map as a cartographer's work.

### The ledger, the record and the map (director, Dec 16)

**Ruling.** Forecast, company and muster were approved and committed (e0d2ac2). Small refinements were allowed alongside the next work:
- Keep "attacks twice" visible with "no harm".
- A maximum-length forecast must not cover either fighter or leave the screen.
- Separate the ability name from its description.
- Keep the muster's marching formation. Ordering by role is optional and later.

Then the ledger and the record, in that order. The record holds four kinds of evidence: **documents, inscriptions, artifacts, testimony**. These are kinds, not quest objectives.

Each entry has a small explicit model: id, title, kind, the original text or a description, where it was found, and who it is from where that is known. Presentation is kept separate from acquisition. Ids, progression and saves are preserved.

The record makes no deductions and shows no percentages, checklists or connecting explanations. Contradictions are allowed to stand. Keep the two pages, the illuminated initial, the rubbings and the restrained type.

After those, a standalone cartographer's world map mockup for review. Then the interface milestone closes. Next: exploration, music, ancient history, campaign completion.

**Built (uncommitted at writing):**

- **Forecast** (tactics.js):
  - Zero damage shows "no harm x2" white on a red box, so the second attack stays visible.
  - Columns are sized to their own contents, and the panel is capped at 312 px.
  - The side the panel sits on is chosen by overlap, once per target and weapon, so it doesn't flip while browsing.
  - If the panel would still cover a fighter, the camera slides them clear. This only helps on fields wider than the screen; on a 20-wide field the side choice alone has to do it.
- **Company:** the ability name sits on a clay tab, and the description stays in ink below it.
- **Ledger** (shop.js): the quartermaster's ledger.
  - Ruled columns: icon, ware, price.
  - What can't be afforded has its name greyed and its price in red.
  - Right page: the ware's figures, who can use it, the comparison, and the keeper's word set off by a rule.
  - Repair kept.
- **Narration** (dialogue.js): the band is now opaque, a solid strip with ink rules.
- **Record data** (progress.js RECORD): each of the 48 entries is now `{ kind, where, by, [words], name, lore }`.
  - Ids, names and lore are unchanged, and acquisition is still only the `note(save, id)` calls. There is no save change.
  - `words` holds an inscription's own words exactly as the lore quotes them. Only these are drawn as a rubbing; no guessing from quotation marks.
  - The two entries told by the company itself (`unbroken`, `stoodaside`) are testimony "by the company's own account".
  - test/journal.test.mjs pins the ids, the kinds, the allowed fields, and that `words` appear in the lore.
- **Journal** (journal.js, opened from the company's record row):
  - The left page indexes entries by kind, in the order found.
  - The right page shows the entry: kind and number, rubric title, a rubbing where an inscription has words, a drop capital, quotations in clay, and "found:" / "from:" at the foot.
  - There are no totals of what is missing, only how many have been found.
  - Known small flaw: for a few entries the foot repeats where the lore already says it was found. Left as is.
- **Testing:** checked at 320×180 against a mid save (7 entries) and a late save (37 entries); every entry fits. 366 tests pass.

**World map mockup** (experiments/ui-mockups/atlas.js, not wired in). It has the same signature and the same knowledge as `drawMap`, so adopting it is a drop-in.
- Vellum inside an ink, gold and ink frame.
- Water is a mist wash with inked shores.
- Peaks are drawn as ranges; trees are in sage, darker in the old forest.
- Roads are dotted in clay, and opened ways are in gold.
- Places have a glyph by kind: a house for a village, crossed swords for a battle (red until fought, then clay), a ruin, a gate. Names sit in a vellum halo, placed where they don't cover another name.
- Found secrets get only a lilac star; their names stay in the margin.
- Region names are spaced capitals, placed only where there is room.
- The company is a red pennant on a pin.
- Compass rose; a cartouche "The March and its roads".
- The unknown is bare vellum: the chart stops where the company hasn't been. From the Twin Fords on the map is full, so this shows only in the opening.

**Ruling (director, Dec 16): the live interface milestone is complete, and the next map treatment has been approved.**
- Forecast, company, ledger, record journal and narration are approved, along with the data model and its test.
- The record's kinds stay **documents / inscriptions / artifacts / testimony**.
- The journal shows only what has been found: no deductions, no totals of what is missing, no interpretation.
- The cartographer's map is approved as the direction for the next swap-in. It is reviewed design work, not part of this milestone in code.
- Known limitations, accepted and not blocking:
  - a few "found:" lines repeat what the entry already says;
  - the map drops less important names where labels collide (e.g. "hidden valley" in the mid save);
  - the map mockup is not yet active.
- Next: exploration, and wiring in the world map.

## Playtesting phase: make a great Fire Emblem game (director, Dec 16)

**Ruling.** Hollowmarch must first succeed as a Fire Emblem-inspired game. Feature development is frozen. Existing exploration, the journal, the world map and the narrative systems are kept but not expanded.

Deferred:
- exploration (Zelda);
- archaeological puzzles (Dark Souls);
- settlement and university simulation;
- harmonic magic and cosmology;
- further interface redesigns;
- new mechanics without a demonstrated need.

This supersedes the exploration plan that followed the interface close. The cartographer's map stays approved but is not being wired in now.

Priorities:
- tactical combat and chapter design;
- recruitment and attachment;
- class progression and promotions;
- weapons, equipment and economy;
- the difficulty curve;
- campaign pacing;
- story and emotional investment;
- combat feedback.

The questions to answer: are turns satisfying, do maps pose interesting problems, is the difficulty fair, do favourites emerge, are recruits exciting, do level-ups and promotions reward, do equipment choices matter, do I want the next chapter, do I want one more battle, would a second campaign go differently.

Playthroughs:
1. Natural: no optimizing, no code.
2. Experimental: different recruits, weapons, promotions.
3. Difficulty: stress the curve and the balance.
4. External: an unfamiliar player.

Finish several chapters before fixing anything, and never change on an isolated observation. Automated tests establish correctness; human play establishes enjoyment.

**Built:** playtest notes.
- In game, **J** anywhere opens a note. The player picks a kind (bug, balance, usability, design) and types a line.
- The battle and turn, or else the screen and the last battle fought, are stamped on automatically.
- Notes are kept in the browser and exported with the recordings ("export playtest record" on the title).
- `node tools/playtest_report.mjs <export.json>` lists them by chapter, then by kind, after each file's battle table. They are never totalled into a verdict.
- Still to do: freeze a playtest-8 build (`python -I tools/build_playtest.py playtest-8`) from this commit, for the first natural playthrough.

## Character art, then the freeze (Dec 16)

- **The named cast to the class-sheet standard** (docs/CHARACTER_ART_DIRECTION.md, briefs in docs/character-briefs/): the director's generated class-design sheets, converted faithfully from their large hero figure (experiments/art/tools/wrenconv.py). Done: Wren (Lord, promoted Lord: art/wren.js), Garran (Paladin and his Keeper branch: art/garran.js, worn by class), Maud (Archer: art/maud.js), Corlis (Reaver: art/corlis.js). Each promotion tells a different story (Wren accepts her inheritance; Garran redefines his oath; Maud goes from providing to standing guard; Corlis from hiding his face to belonging).
- **"The new or better or generic option":** every named character still on the old hand-made 24×24 figures wears the generic class art in their faction's colours (art/fallback.js; in battle, by their actual class). Remove a character's keys from its OLD list when their own sheet lands.
- **The art is frozen.** Briefs and prompts are ready for Ansel, Tamsin, Maud's Marksman and Corlis's Ravager (experiments/art/handoff/); the secondary cast stays generic.
- **The three priorities, until proven:** (1) **combat**: is fighting, positioning and managing the company genuinely fun? (2) **campaign**: are the maps varied, challenging and memorable? (3) **character progression**: do you get attached to your units and look forward to their promotions? Bespoke sprites, exploration systems and further world-building wait. Hollowmarch must be a great Fire Emblem-style game before it becomes anything more ambitious.

