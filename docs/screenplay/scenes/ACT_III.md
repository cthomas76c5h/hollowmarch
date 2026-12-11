# Act III ("Responsibility") and the epilogue ("Home"): scene inventory

Exploratory, not canon. See [../README.md](../README.md) and [../DECONSTRUCTION.md](../DECONSTRUCTION.md) for the standard and the method. Written 2026-12-11 from the code. Every quote is verbatim; every reference is `file:line` in `hollowmarch/`. Where a doc and the code disagree, the code is followed and the disagreement is listed in section 6.

Grades: **STANDARD** (as good as the bread and clasp scenes), **SOLID**, **WEAK**. The five qualities are DECONSTRUCTION section 2 (an object does the feeling; someone declines to say it; answers come as evidence; kindness costs the giver something small and exact; the joke sits beside the weight).

Three facts about the build that change how to read everything below:

- **There are five endings in the code, not four** (`endings.js:45-111`): The Asked Queen, The Unasked Realm, The Sister's Answer, The Buried Question, The Realm Answers.
- **The Square is Act III's first chapter in the code** (`rules/campaign.js:809`, `game.js:859`); "End of Act II." plays before it (`game.js:857`). It is listed here as scenes 1-3.
- **The live Act III chapters are `square`, `genealogist`, `processional`, `shaft`** (`rules/campaign.js:804-1053`). The chapters `capital`, `cellars`, `charter`, `kings`, `star` (`rules/campaign.js:1055-2458`) are archived: nothing in `game.js` starts them. They are not inventoried.

---

## 1. The spine of Act III and the epilogue

Wren's want drives it, and it has not changed since Act I: to be Garran's daughter and nothing larger. Act III puts the whole realm in the way.

What is stuck is two meanings of one word: **to be asked** (somebody wants to know what you want) and **to be asked through** (one person answers for everyone, in a seat facing out). Morvane believes the second is the only safe form of the first. Seraphine has had only the second: "Has anyone asked what I want?" (`square.js:99`). Garran's version is the Act I knot: the word *father* and the crown (`endings.js:218`). The act is the work of getting them apart.

How each ending answers "How do you know a king when he isn't wearing a crown?" (`rules/campaign.js:262`):

- **Queen:** by her voice. "I am." People "know it for the answer" (`endings.js:50-51`).
- **Unasked:** you don't. "None can be asked, so none of them is real" (`:66`).
- **Sister:** the king is "No one" (`:78`), and somebody stays below to keep saying it.
- **Buried:** the question is handed on. "We were asked, and did not answer" (`:96`).
- **Realm:** by counting. "The answer is not a name. It is a council, by a margin nobody likes" (`:106`).
- **The spring, under all five:** by where he sits. On a step, passing bread.

Carried by scenes 3, 4, 27, 32, 35, the chosen ending (38-42), 43 and 45.

---

## 2. Scene list, in story order

Order is fixed by `game.js:945-953` (the capital's exit chain) and each scene's `when:`. "Floating" scenes are placed where they first become possible.

### The Square (depth 1)

**1. Morvane's offer** · `rules/campaign.js:847-853`; added lines `square.js:50, 57, 65, 37-42, 73`
- Present: Morvane, Seraphine (chained), Wren, Garran, the crowd; Rook, Ysolde, Merrin if joined.
- Wants: Morvane wants the regalia and offers her for them. Wren wants her free without paying his price.
- Object: the chains. Unsaid: why a man who raised her has chained her (never answered anywhere in the code).
- Lines: "He's selling her to us. In chains. ...No." / "Then we take her. Not trade for her."
- **SOLID.** Two short refusals carry it; Morvane's one line is an ultimatum, which is a briefing, but it is the plot.

**2. The Square's talks (in battle)** · `square.js:60-64` (Garran and the Captain of the Palace Guard, needs `firstoath`); `square.js:69-72` (Merrin and the Warden, needs 3 accounts and Merrin); `square.js:37-42` (Wren to the crowd, needs two founding records)
- Wants: Garran wants the Guard to remember what it was for. In the way: nobody alive knows the old challenge.
- Object: the challenge itself, used as a key. Unsaid: that Garran only learned it from their wall last night.
- Lines: "Who goes down?" / "...None while we stand. Where did you learn that?" / "On your own memorial. We aren't keeping her from you. We're keeping her from the chair." / "...He never said. He never said anything, after."
- **SOLID.** Knowledge becomes an action (evidence, not verdict); each conversion happens in two or three lines, a big turn in a small box.

**3. The back street** · `square.js:93-103`
- Present: Seraphine, Wren, the company.
- Wants: Seraphine wants not to be owed to anyone. Wren wants a sister. In the way: the rescue itself, which nobody asked her about.
- Object: "Seraphine rubs her wrists where the chains were." Unsaid: thanks.
- Lines: "You came for me. I didn't ask you to." / "Nobody asked you anything. That seemed to be the trouble." / "Then I'll tell you when I know. Until then I'll walk with you, sister. Not for you."
- **SOLID.** The spine is stated here correctly, but the theme word is said in four of seven lines (theme stated aloud); the wrists do more than the epigrams.

### The road

**4. The sisters' first night** · `company.js:193-225` · `when: flags.square && Seraphine present`; `after: true`, pri 9.5. The laugh needs Garran (`:220-223`).
- Present: Seraphine, Wren; the company asleep.
- Wants: Seraphine wants an ordinary night and does not know how to have one. Wren wants to know her without mentioning thrones.
- Object: the smoky blanket, the bread held out, the cheese. Unsaid: the Throne, the mark, the word *sister*; why Wren laughs.
- Lines: "Did you have a governess?" / "Garran." / "A music master?" / "Garran." · "I had seventeen banquets last winter. I was not allowed to eat at any of them." · "I'd like some cheese." · "That's the inconvenient thing. I love them. I miss them. And I'm furious with them."
- **STANDARD.** Object, decline, joke beside weight, all five. One line falls below it: "Wren thinks of Garran, and of everything he never told her." (`:217`) is the narrator pointing at what the next question already shows.

**5. Garran's oath (floating)** · `company.js:574-586` · `when: record.firstoath && (backtodoor || chainkey)`; a camp talk, so it needs a rest on the road after the memorial (scene 7).
- Present: Garran, Ansel, Wren.
- Wants: Garran wants to know what twelve years were for. In the way: the oath he kept was a cut-down copy.
- Object: the badge turned over; "three words scratched into the back of his badge: WHO GOES DOWN."
- Lines: "Now I think the oath was broken first. Long before anyone handed it to me." / "Then what were you keeping, all that time?" / "...You. That part I chose."
- **SOLID.** As DECONSTRUCTION section 6 says, the one place he says it outright, late and earned; the two lines before it are him summarising his own plot.

**6. Ysolde's watch (floating)** · `recruits.js:285-288` · needs `ysolde-corlis` heard, both present, and `exile || throne || square`.
- Lines: "When she comes out to take it, Corlis is already sitting in it." / "She sits down beside him anyway. Neither of them says anything about bridges."
- **STANDARD.** Two narrator lines, an act that costs a watch, and the decline named as a decline.

### The capital, between descents

**7. The memorial, the relief, the bill** · `capital.js:159-170`, `148-153`, `154-158` · readable at any time in the hub; the memorial lines need Garran; the conclusion needs `backtodoor` or `chainkey`.
- Wants: Garran wants his oath to mean what he was taught. The stone says otherwise.
- Object: the older line under the oldest names. Unsaid (bill): that the "painted hand" is the mark on Wren's own.
- Lines: "WHO GOES DOWN? NONE WHILE WE STAND." / "We were taught \"Who goes there?\" ...Who goes down. Down where?" / "It's a handshake." / "...We weren't keeping a king. We were keeping something from one."
- **SOLID.** Tamsin's three words on the relief are evidence at its best; Garran's last line draws the conclusion for the player.

**8. The way down** · `capital.js:77, 92-113`
- Narration only. "The palace gate stands open. Below it, the cellar stair, and smoke coming up it."
- **SOLID.** Functional stage directions; nothing to fault.

### The cellars (depth 2)

**9. Crewe at his desk** · `rules/campaign.js:905-910`; added `genealogist.js:46, 53, 65`
- Present: Tamsin, Crewe, Seraphine; the Guard captain, Rook, Merrin by condition.
- Wants: Crewe wants nothing left behind. The company wants the rolls before the fire has them.
- Object: torches. Unsaid: that Crewe kept every draft.
- Lines: "And everyone who didn't matter. The Chancellor wants none of it left behind him. Nor do I." / "Veyr keeps the same family tree, sister. Morvane showed me once, and laughed." / "The Guard keep the cellar lamps. We've lit them. Who goes down?" / "We do."
- **WEAK.** Briefing given as dialogue: Tamsin recites Crewe's post to people standing in front of him ("Forty years keeping Avarre's royal genealogies. Every king, every marriage."), and he answers by stating his function. The Guard's challenge returned ("We do.") is the one live beat, and it is conditional.

**10. What burns, and Tamsin and Crewe** · finds `rules/campaign.js:879-886`; talk `genealogist.js:56-59` (needs `goldknots` or `coins`)
- Object: the calfskin "thin from scraping"; a king's sword whose "grip was never wrapped".
- Lines: "\"Hollin. Write him out. He was asked and would not sit. If they remember him, they will ask why.\"" / "Called to the well-hall at night. Nothing to be done. Entered as fever, as told." / "...Then somebody else remembers him. Good. I was told to write him out. I kept every draft."
- **SOLID.** The documents are the strongest evidence in the act; Crewe's whole reversal is one line.

**11. Out of the cellars** · `genealogist.js:95-108`; `rules/campaign.js:913-914`
- Present: whoever carried something out. Lines depend on `res.kept`.
- Object: the masons' scratch in the mortar. Unsaid: who was there first.
- Lines: "\"Write him out.\" I carried that man's letters for thirty years." / "A genealogist who burns his drafts is just a liar with good handwriting." / "WE DID NOT DIG THIS. WE FOUND IT." / "Ash. They'll say there was never anything here."
- **SOLID.** Garran's line answers a document with a fact about himself. Around it, Tamsin ("Edric. Crowned, and asked. And he wouldn't sit.") and Merrin ("The fire was for the people.") recite what the finds just said: plot summary between good lines.

### The city that left (depth 3; no battle)

**12. The street** · `cityleft.js:141-145`
- Lines: "Every door is open." / "The dust has no footprints in it but white-coat boots." / "...It's a whole city."
- **SOLID.** Evidence only; Wren's line adds nothing and takes nothing.

**13. The well game** · `cityleft.js:161-170` · needs Seraphine
- Wants: each sister wants something in common that is not royal.
- Object: the chalk ring, coloured blue. Unsaid: that they would have played it together.
- Lines: "We had a game like that. Everyone holds hands round the well. Whoever lets go first is it." / "In Veyr you only had to sing a verse on your own." / "That's worse." / "It was much worse."
- **STANDARD.** A ring of people round a well, which is the whole mythology, treated as a playground game.

**14. The schoolroom** · `cityleft.js:172-186` · full scene needs Tamsin and Merrin; sets `found.slate`
- Wants: Tamsin wants to know why it fell. Merrin wants to know who sat there.
- Object: the slate with a five-legged horse. Unsaid: that each has just understood the other.
- Lines: "There was a girl called Elspeth." / "That isn't evidence of anything." / "It's evidence of a horse." / "A profoundly unsuccessful horse."
- **STANDARD.** Two people separated by what they notice; paid without a word in scene 30.

**15. The baker's** · `cityleft.js:188-198`
- Present: the company; Maud, Rook, Corlis, Garran by condition.
- Object: Maud's mother's flour; the loaves "flat, and burnt on one side"; the horse again, on the oven door.
- Lines: "On time." / "Tastes like home." / "It tastes like my mother's, which is not the same thing."
- **SOLID.** Bread as shared life, and it plants Morvane's baker. The closing narration ("For an hour the city is lived in again.") says what the hour already showed.

**16. The lintels** · `cityleft.js:199-202`
- Lines: "Over every door a name was cut, and then cut out. Neat work, all the way down the street. Nobody hurried."
- **SOLID.** Pure evidence; "Nobody hurried" is the feeling.

**17. The sixth bowl** · `cityleft.js:203-209` · dialogue needs Maud
- Wants: Wren wants to do something about it. Maud will not let her.
- Object: the sixth bowl; the chair pulled out. Unsaid: who was late, and whether they came.
- Lines: "There's another bowl." / "I see it." / "Should we move the chair?" / "Leave it."
- **STANDARD.** Nothing is explained and the chair stays where it is.

**18. The mason's yard, and the figure on the bench** · `cityleft.js:210-229` · Bryony and Odile if both joined
- Object: a hundred chisels worn to stubs; the cut along Bryony's palm.
- Lines: "The figure is stone. The chisel is iron." / "Have you eaten?" / "This is not about me." / "Have you?"
- **SOLID.** The chisel line is as good as evidence gets. Odile's "I expect the dead say something similar." is a writer's line; "Odile's fingers are not quite steady." does the same work better.

**19. The figures round the shaft** · `cityleft.js:230-236`
- Object: a boy in stone holding a hand. Lines: "Every one of them stands with its back to the shaft." / "...They stood the way we did."
- **SOLID.** Garran recognises it himself and says only that.

**20. The lamp; the figure knocked down** · `cityleft.js:237-244`
- Lines: "Who trims a lamp in a city nobody lives in?" / "They didn't have to. It was only standing there."
- **SOLID.** A question left open on purpose, echoed at the council by Merrin trimming a lamp nobody needs (`endings.js:160`).

**21. The quay** · `cityleft.js:246-253` · dialogue needs `square && genealogist`; sets `found.askmeatbottom`
- Wants: Wren wants to know which her sister would have been. Seraphine will not say yet.
- Object: empty boat-rings; "one child's shoe". Unsaid: the answer.
- Lines: "The ones in stone stayed. These went. I know which I'd have been." / "Which?" / "Ask me at the bottom."
- **STANDARD.** The decline is the line. Its payoff is weaker than its plant (scene 36).

**22. The cord** · `cityleft.js:254-259` · Rook's line if joined, else Wren's
- Lines: "...That's a count. Somebody counted heads, and left it here. We tie them like that."
- **STANDARD** with Rook: the director's own example of subtext. **SOLID** without him.

**23. The gate: Maud's boots** · `cityleft.js:266-277` · needs Seraphine and Maud; sets `flags.citythatleft`
- Wants: Seraphine wants to know where she stands with these people. In the way: she reads kindness as staff work.
- Object: "Good boots, a size too big, with straw in the toes so they fit." Unsaid: that Maud never mentioned it.
- Lines: "Your archer doesn't like me. She hasn't said a word to me since the square." / "Maud? She found you those boots." / "...I thought the quartermaster had." / "We haven't got a quartermaster."
- **STANDARD.** Kindness that cost the giver something exact, and a sympathetic person wrong.

**24. Bread and cheese at the gate** · `cityleft.js:148-157` · needs Seraphine, Rook, Maud
- Lines: "At the gate Rook finds bread and a piece of cheese in their pack, and thanks Maud. Maud didn't put it there." / "Seraphine says she isn't hungry."
- **STANDARD.** The cheese of scene 4, given away; nobody notices, and the scene does not help them.

### The processional way (depth 4)

**25. The kings in stone** · `rules/campaign.js:957-960`, finds `:938-940`; `processional.js:31-33`, talk `:37-41` (needs `facingout` or `stonechisel`, and Garran)
- Wants: the company wants to pass without breaking anyone. Penn wants a reason for his orders.
- Object: the company saying its names to the first figure. Unsaid: whether the stone hears.
- Lines: "The emperors' road. ...Mind where you stop." / "One by one, the company says its names to the first figure. Its eyes stay shut." / "Captain. These were people. Look at their hands. Do you want to be the one who breaks them?" / "I'll hold this road for them. Not for him."
- **SOLID.** The naming is a custom used as an action. Penn turns in three lines, which is small for a man changing sides.

**26. The road behind** · `processional.js:60-71`
- Lines: "Good." / "We did what the white coats did up there." / "The last plinth was empty. Varo, asked out of season. They never cut him." / "That page. He means it. He thinks it can answer again, and be a peace."
- **SOLID.** Garran's two alternatives are right. Wren's page line is a verdict delivered instead of evidence: it tells the player Morvane is sincere one chapter before he can show it.

### Before the Crown (depth 5; no battle)

**27. Cards, and boots on the bench** · `beforecrown.js:120-132`, `145-156` · Seraphine's beats need her present
- Wants: Seraphine wants to see whether anyone will stop her.
- Object: her boots on the bench in front. Unsaid: who used to tell her to take them down.
- Lines: "Seraphine wins nine hands running, and apologises after every one." / "She looks at them for a moment, as if somebody might come and tell her to take them down." / "Nobody does." / "Wren sits beside her and puts hers up too. They stay like that for some time."
- **STANDARD.** No dialogue between the sisters at all. Ansel's "Like the green at home, on a hearing day." (`:147`) points at the meaning a moment early, and survives it.

**28. The seat, the barrows, the banner, the oath-stone** · `beforecrown.js:157-161`, `169-177`, `191-196`
- Object: a seat that faces out; a stone that says HE SAT. HIS SON SITS.
- Lines: "Where one bench was, a high seat of iron-bound timber. It faces out: away from the well, toward everyone else." / "And his son after him, I suppose. That's how it starts." / "Not a beast, not a tree. A chair. That was the whole of what he wanted known." / "Ours said NONE WHILE WE STAND. Somebody had to turn this one round first."
- **WEAK** (the weakest stretch of the two look-walks, and still serviceable). The stones are excellent evidence; then at each stop a companion tells Wren what it means. Someone else points, three times running.

**29. The moulds, the discs, the tree, the well** · `beforecrown.js:179-189`, `197-203`, `162-167`; the well sets `flags.beforethecrown`
- Object: the Crown of Avarre set in a clay mould; a strip of Merrin's cuff.
- Lines: "They set the Crown of Avarre in the first mould. It fits." / "My mother cast pots in Greywater. She said moulds were for people who couldn't make a thing twice." / "...Hold up the ring. Same size. It's one of these, with the middle gone." / "For the lamp-keepers at Avel. They would have liked a tree."
- **SOLID,** close to the standard. Wren sees the ring for herself; Corlis and Merrin each bring someone absent into the room. "What reasons?" / "Falling in." is the joke beside the well.

**30. The slate** · `beforecrown.js:134-141` · needs `found.slate`, Tamsin, Merrin
- Lines: "Merrin's slate has a new frame of split cane, bound with a bootlace. Tamsin's boot is laced with string."
- **STANDARD.** One sentence, no speaker, and a friendship is finished.

### The floor of the shaft (depth 6)

**31. The floor** · `rules/campaign.js:1019-1023`; `shaft.js:46` (needs `theseat`)
- Object: the court coat folded over a bench; the letters tied with string.
- Lines: "He has taken off his court coat and folded it over a bench. Without it he looks smaller." / "Like the one under the banners. Facing out." / "Highness. You came down. And you brought them."
- **SOLID.** The coat is the right object and is used again to close scene 32.

**32. Morvane's argument** · `rules/campaign.js:1026-1048`; tail added by `shaft.js:54-55, 59, 62, 71-72`
- Present: Morvane, Wren, Garran; Seraphine silent.
- Wants: Morvane wants one of the sisters in the seat tonight. Wren wants a reason he is wrong. In the way: he is not lying.
- Object: the bundle of letters. Unsaid: Avel; the letter in his satchel; why one voice and not all of them.
- Lines: "His mother put the good loaves in the window, so that people would think he had made them." / "What happened to them?" / "Which ones?" / "What happens to them now?" / "They won't. They're too tired. ...So am I."
- **SOLID.** Standard through "What happens to them now?"; then two lines of mechanism given as dialogue (`:1043-1044`), a narrator's verdict ("Wren has no answer ready."), and an easy last word. Section 3 has the full reading.

**33. Seraphine and Morvane (in battle)** · `rules/campaign.js:998-1004`; opened by `shaft.js:64` if `morvanepage`; his battle line `rules/campaign.js:997`
- Wants: Seraphine wants him to stop, and wants him to have asked her. Morvane wants what he has wanted for twenty years.
- Object: none (his raised hands, at most). Unsaid: nothing. It is all said.
- Lines: "You raised me for that seat. You never once asked me if I wanted it." / "No. I asked the realm instead, in my head, every night for twenty years. It always wanted peace." / "Out loud it answers with its fear. I stood in Avel and heard what a frightened city answers." / "Then let it be afraid, and let it be heard. Put your hands down, Chancellor."
- **WEAK.** The largest moment in the smallest box: the reckoning between Seraphine and the man who raised her, and the only place his real case is made (out loud, the realm answers with fear), is five lines of battle talk that ends because the engine ends it. His second line is one of the best in the game.

**34. Under the Star** · `shaft.js:87-102`; `rules/campaign.js:1050`
- Three openings by `res.morvane` (talked / fell / stood); then lines by what was read and broken.
- Object: the empty seat; Wren's hand on it. Unsaid (stood variant only): everything.
- Lines: "Wren puts her hand on the seat and does not sit. Morvane looks at her, and lowers his hands." / "Sit down, Chancellor. On the floor, like the rest of us." / "They stood here so nobody would have to. And we broke them to get in." / "Then there's time. Up, first. I want to hear from everyone before anyone answers anything."
- **WEAK.** The silent variant and Garran's line are strong. But the theme is stated aloud twice ("WE ARE THE ANSWER. Not the seat. Not the king. Them."; "Not crowned. Asked."), and the hardest fact against Morvane is spent in a line he never hears: "The letter. \"Ask the realm first, out loud.\" He had it twenty years."

### The council (the square, under the Star)

**35. The bread nobody touches** · `endings.js:128-147` · Garran, Maud, Kit, Seraphine by presence; Morvane's regalia line only if some are missing (`:143`)
- Wants: Wren wants someone to tell her. Nobody will.
- Object: the bread from the cellars, untouched; Garran asleep on the landing; Garran with his back to the well.
- Lines: "On the last landing he sat down for a moment, and settled it." / "Somebody has brought bread up from the cellars. Nobody has touched it." / "Morvane sits further along the steps. Nobody guards him." / "Does nobody have anything to say?" / "We've been saying it for months."
- **STANDARD.** The decline is the scene. Maud's second line ("count who isn't free to say no", `:145`) is the one thesis left in it, kept on the director's instruction.

**36. One line each** · `endings.js:149-162` · each `when: here(save, key)`; Seraphine's third line needs `found.askmeatbottom`
- Lines: "Go on. I'm here." / "Whatever you do, do it before the bread goes hard." / "I've prayed. It wasn't much use. I feel better." / "Merrin is trimming a lamp nobody needs." "It smokes if you don't."
- **SOLID.** Garran, Corlis, Ansel, Merrin and Rook are at the standard. Seraphine, Thale and Morvane still give positions, and her quay answer ("The ones in stone. The ones who stayed.") is a plain statement where the plant was a decline.

**37. The well-head** · `endings.js:165-168`
- "The grille is open. The Star's light goes straight down, past every stratum, to the seat." Then the menu: "What does Wren do with the regalia?"
- **SOLID.** Right for a game: the player decides and Wren is not made to explain. Noted because Wren has no line of her own between "Does nobody have anything to say?" and the ending.

### The five endings

Each plays in the council room, then the spring. All are mostly narration covering one to three years.

**38. The Asked Queen** · `endings.js:46-59` · always open
- Object: the seat that "goes still". Unsaid: what she hears below each year.
- Lines: "I am." / "Most is enough. The seat goes still." / "You did what I would have done, Highness. You asked who, not whether. ...It is better than I hoped." / "Once a year she goes down alone, and never says what she hears."
- **SOLID.** Morvane's approval is the cost, delivered as evidence. The last line (`:58`) tells the player what to wonder.

**39. The Unasked Realm** · `endings.js:60-72` · always open; hammer by Corlis, else Garran, else Wren
- Lines: "Hand me the hammer. Twelve years I've wanted to hit something that deserved it." / "They don't break so much as stop." / "They had each other at the fords." / "And the next time a war comes up the road, who will they ask?"
- **SOLID,** the best-shaped of the five: Wren answers Seraphine with a fact from Act I, and it ends on Morvane's question with nobody answering.

**40. The Sister's Answer** · `endings.js:73-85` · `open: Seraphine here`
- Object: the regalia held out. Unsaid: anything from Wren, who has no line.
- Lines: "No one." / "Nobody is quite sure they said no." / "I raised her for that seat. ...I never once thought she would choose it." / "Seraphine does not come back up. Once a year Wren goes down with a lamp and talks to her. Sometimes she answers."
- **SOLID,** nearest the standard. The parting of the twins is one clause ("Wren goes with her as far as the light"); nothing from their own scenes (cheese, boots, the well game) is in the room.

**41. The Buried Question** · `endings.js:86-97` · `open: Tamsin or Merrin here`; Rook's line if joined
- Lines: "The College has buried worse. We write all of it down, in every tongue, and bury the writing somewhere else." / "You have left them burning so that nobody need answer. That is an answer too." / "In the College a page waits for the next Star. It begins: \"We were asked, and did not answer.\""
- **SOLID,** the thinnest. Wren is absent from her own choice; the strata are listed; Rook's "We remember everything nobody wrote down." is an epigram.

**42. The Realm Answers** · `endings.js:98-110` · `open: copyistletter || weanswer || benchesin`
- Object: Maud's list of eleven names. Unsaid: what Wren would have chosen.
- Lines: "Hollowmarch holds a hearing. Greywater holds one, badly." / "The answer is not a name. It is a council, by a margin nobody likes. It is not what Wren would have chosen." / "I counted who wasn't free to say no. In the march alone, eleven. I wrote their names down." / "They answered frightened, and you let them. ...I hope you were right. I was not wrong."
- **SOLID.** Maud's count is evidence that cost her something. Wren's opening line is the thesis, and Merrin's "Don't stop." is a lesson.

### Hollowmarch, the next spring

**43. The wisteria is out** · `endings.js:172-204` · one line per ending, plus Seraphine's (if she lives; none for `sister`), Morvane's, the mill
- Lines: "The Queen of Avarre has come home for the hearing. She stands at the back. Nobody asks her to speak." / "Wren keeps a lamp lit in her window. Nobody asks her why." / "Morvane goes down to the seat once a year as well. Not on the same day as Wren." / "Old Abner Rusk says the steward told him how to answer. He says it to anyone who'll listen."
- **STANDARD.** Every line is evidence and none is a verdict. The Queen standing at the back is where Garran stood in the first scene of the game (`rooms.js:978`).

**44. The green** · `endings.js:237-246`
- Lines: "I still count the spoons. Even the Queen's." / "I still have the eleven names. I go and see one of them every week. Somebody has to." / "Fence is mended. Old Nan would have said it leans. It leans." / "Peas again. The seal on the hall door has fallen off. Nobody has put it back."
- **STANDARD.** Small objects, each from this campaign.

**45. Garran's step** · `endings.js:213-221`; his line by ending `:206-212`; the village holds her until it plays (`:233`)
- Wants: Garran wants to give back the word he withheld. Wren wants it not to be an occasion.
- Object: the bread. Unsaid: the word, by him.
- Lines: "Garran is on his step, facing the road. There is nothing on the road." / "The College asked him to keep the last watch on the sealed stair. He said no. He has a step." / "Wren. When you were small you wanted to call me something, and I never let you." / "Father, then. Pass the bread."
- **STANDARD.** It is the standard.

**46. The empty step** · `endings.js:223-226`, `:249` · only if Garran fell (classic mode)
- Lines: "Garran's step was mended this spring. Nobody sits on it. His whetstone is still there, and a sprig of wisteria." / "...Father. I should have said it on the road."
- **SOLID.** The step and the whetstone are right; her second sentence explains the first.

**47. The end card** · `endings.js:254-271`. "Hollowmarch" / the ending's title / "The End". No dialogue.

---

## 3. Morvane's argument

### What is said, in order

Before the floor, three things reach the player about him:

| Where | Line |
|---|---|
| `vale.js:20-21` (Act I) | Seraphine: "Our Chancellor, Morvane, says a realm that cannot stop burning should be asked once what it wants, and held to it." Wren: "Held by whom?" |
| `rules/campaign.js:850` | Morvane: "When the Star stands over the palace, the princess goes in. Bring me the regalia before then, and she need not." |
| `rules/campaign.js:939` | His page: "Every one of them was asked, and the realm answered, and there was peace. It can answer again." |

The argument at the well (`rules/campaign.js`):

| Line | Speaker | Text | What it does |
|---|---|---|---|
| 1023 | Morvane | "Highness. You came down. And you brought them." | |
| 1026 | Morvane | "There was a baker's shop above us once. By the Rolls-house." | He starts with a shop, not a principle. |
| 1027 | Wren | "Above us?" | |
| 1029-1030 | Morvane | "Three generations of one family. The youngest made terrible bread." "His mother put the good loaves in the window, so that people would think he had made them." | A mother's small fraud for her son: a kindness, like his. |
| 1032-1033 | Morvane | "When they dug the palace cellars, they found another street under it. Another bakery, even." "We thought that was rather funny, at the time." | Two cities; each thought it was the last. |
| 1034 | Wren | "What happened to them?" | |
| 1035 | Morvane | "Which ones?" | The dead of five hundred years ago and of this spring are one list. |
| 1037-1038 | Morvane | "The youngest went with the levy to the fords. His mother wrote to me in the spring. I answered it myself." "A letter for each house, Highness. Every morning." | The cost of leaving things as they are, and he pays some of it. |
| 1039 | Wren | "And the ones who say no to your peace? What happens to them?" | Her first objection. |
| 1040 | Morvane | "What happens to them now?" | His best answer. It is true. |
| 1041 | narrator | "Wren has no answer ready." | |
| 1043-1044 | Morvane | "Sit in that seat, Highness. You, or your sister. I do not mind which." "Whoever sits, the seat asks the whole realm through them, tonight. Let it ask one thing. Peace. Only that." | The ask. |
| 1045 | Garran | "And if they say no?" | |
| 1046 | Morvane | "They won't. They're too tired. ...So am I." | His concession: the yes he wants is exhaustion. |
| 1047 | Wren | "And when they're rested?" | Her second objection. |
| 1048 | narrator | "Morvane does not answer. He puts the letters inside his coat, and puts it on." | |

On the unbroken route one more line follows the coat (`shaft.js:55`): "They stood aside for you. Nobody will stand aside for me. ...I am not good at this. I will do it anyway."

In the battle and after it:

| Where | Line |
|---|---|
| `rules/campaign.js:997` | "Ask the realm out loud tonight and it answers with its fire. Ask it through one of you, and it can answer peace." |
| `shaft.js:64` | Seraphine: "I read your page. \"It can answer again.\" You believe that." Morvane: "With all my heart, Highness." |
| `rules/campaign.js:999-1003` | The five lines of scene 33. |
| `shaft.js:89` | "Then you will ask them out loud. Well. I will be listening." |
| `endings.js:162` | "Ask them frightened and they will answer frightened. I won't stop you now." |
| `endings.js:56, 71, 83, 94, 109` | His line in each ending. |

### Judgment

**He is strong for seventeen lines and is then let off, and so is she.**

What works, and should not be touched: he argues from a family, not a doctrine; "Which ones?" does in two words what the cut aphorisms did in twenty; and "What happens to them now?" is a real answer to Wren's best objection. She loses that exchange honestly.

Where the scene lets Wren win cheaply:

1. **She wins on a point he hands her.** "They're too tired" concedes that his yes is not consent. "And when they're rested?" only has to pick it up. The prose draft's equivalent ("And the generation after that?") came after he had said what a generation without burning was worth; that line was cut as an aphorism, and with it his answer. In the code he has an obvious reply (a generation of children who never see a fire, which the Queen ending itself grants him at `endings.js:54`) and the scene does not let him make it. His silence reads as defeat.
2. **Wren is never asked what she would do.** The prose draft's turn, "Then what would you have done in my place?" / "I don't know", was dropped (DIRECTION.md, second blind read). It was the one moment where she could not answer and had to say so. What replaced it is the narrator saying "Wren has no answer ready", which is a verdict on the exchange, and seven lines later she has the last word.
3. **The real disagreement is not in the scene.** The game's choice is between asking through one person and asking everyone out loud. Morvane's case against the second (asked aloud, a frightened realm answers with its fear; he heard Avel do it) is HISTORY.md's "that is Morvane's argument and it is true". It appears only in a boss quote and in battle talk with Seraphine. At the well the two of them argue about tiredness.
4. **"Held by whom?" is never asked again.** Wren's Act I question (`vale.js:21`) is the sharpest thing anyone says to his position, and it does not return at the floor of the shaft.
5. **He is spared his own record.** The chains, the letter he kept for twenty years, the white coats who broke a figure "and laughed" (`processional.js:39`): none is put to him. The letter is mentioned after the battle, to the company (`shaft.js:95`). So he is sympathetic partly by omission, and Wren is righteous without having to weigh any of it.
6. **On the best-played route he speaks after his own exit.** The coat going back on is the close. `shaft.js:55` then gives him another line.

Then the talk-down (scene 33) has him yield, in five lines, to an argument he has just rebutted.

**What saves him is the epilogue, not the scene.** He sits unguarded. He has the last spoken word in four of five endings and the last question in one of those ("who will they ask?"). The Queen ending makes him the one who approves; the Realm ending lets him say "I was not wrong." Across the whole act the director's aim is met: nobody refutes him. At the well itself it is half met: Wren cannot answer his first question and is handed the answer to his second.

---

## 4. The scenes most worth rebuilding

Ranked. The honest overall finding first: Act III has more scenes at the standard than below it, and its weak scenes are weak in one repeated way. The battles' edges (intro, battle talk, after-lines) carry the argument in boxes built for tactics, while the rooms with no battle carry the people. Items 6 to 10 are trims, not rebuilds.

**1. Seraphine talks Morvane down** · `rules/campaign.js:998-1004`; `shaft.js:63-67`, `:89`
- Weak: a big moment in too small a box; a verdict instead of evidence ("You believe that." / "With all my heart"); he stops because the mechanic stops.
- Must keep doing: a `talk` by Princess Seraphine, reach 2, `wounded: !k.page` (the page opens it early); gated on her not being lost; sets `res.morvane = 'talked'`, which picks the after-lines and nothing else. Lines 115 characters or fewer.
- Must not break: he is sincere and wrong; he lives; he answers "with Avel, not with ambition"; her accusation stays her reading. No "answer afraid" and no "ready for this a long time" (`test/scenes.test.mjs:143`). The Throne does not speak.

**2. Under the Star (the shaft's after-lines)** · `shaft.js:87-102`
- Weak: theme stated aloud (`:94`, `:96`); the letter from Avel, the one fact that convicts him, is said past him (`:95`).
- Must keep doing: three openings by `res.morvane`; the broken count and Garran's line; one line per record read (`weanswer`, `copyistletter`, `fifthpage`), filtered by who is alive (`SPEAKS`); the record notes; "There is time now"; Wren's "Up, first", which is the reason for the council.
- Must not break: "Morvane is down by the seat, and breathing." WE ARE THE ANSWER. WE STAY SO THAT NO ONE HAS TO stays on the rim (`rules/campaign.js:990`); the realm ending opens on those records. No verdict on him.

**3. The second half of Morvane's argument** · `rules/campaign.js:1039-1048`; `shaft.js:54-55`
- Weak: see section 3 (the mechanism as dialogue; the narrator's verdict; the easy last word; a line after the exit).
- Must keep doing: say who sits and what is asked (the fourth blind read could not tell); Garran present; end on the coat and the light.
- Must not break (all tested, `test/scenes.test.mjs:130-143`): the baker; "Which ones?"; "What happens to them now?"; "You, or your sister"; "Let it ask one thing. Peace"; a line matching "puts it on"; the last intro line matching "starts across the floor"; no snares; no "tenderly about freedom" or "nothing burns". On the unbroken route "Nobody will stand aside for me" must directly follow the stone folk standing aside (`test/shaft.test.mjs:52`). Wren does not say *father*.

**4. The cellars: Crewe's introduction and the lines after** · `rules/campaign.js:905-910`; `genealogist.js:95-108`
- Weak: briefing as dialogue; companions reciting the documents back.
- Must keep doing: name Crewe and what he keeps; say the expedition has gone on down and the Hand is burning the archive; Seraphine's first line as one of the company; after-lines keyed to `res.kept` and `res.crewe`; "The carts can't follow."
- Must not break: EDRIC ... ASKED on the first roll and "Write him out" in Aldren's hand; Garran's "I carried that man's letters for thirty years."; WE DID NOT DIG THIS. WE FOUND IT.; Crewe can be talked round only by Tamsin with `goldknots` or `coins`.

**5. The endings Wren is missing from** · `endings.js:73-97` (Sister, Buried), with `:165-168`
- Weak: plot summary; in both, the protagonist says nothing and does one thing in a subordinate clause.
- Must keep doing: `open` conditions as they are; every line filtered by `said()`; each ending shows a good and a cost; Morvane's line in each; both of `queen` and `sister` contain "Who answers for us?"; `sister` contains "whose agreeing", `buried` "quarrel over fences" (`test/endings.test.mjs:83-91`).
- Must not break: no verdict endings and no golden one; the Throne never speaks (the question "goes out through" the sitter); "No one."; Seraphine does not come back up; the page "We were asked, and did not answer."; nothing here may use the word *father*.
- Honest note: the restraint is partly the point, and the Sister's Answer is already close. What it lacks is one object from the sisters' own scenes.

**6. The back street** · `square.js:93-103`. Trim only: the idea of being asked is said four times. Must keep: "I'll walk with you, sister. Not for you." (HISTORY.md quotes it), and that she does not simply join.

**7. Three interpreters under the banners** · `beforecrown.js:171, 176, 193-194`. Trim only: each inscription is followed by its meaning. Must keep: the records `hissonsits`, `bannersoath`, `theseat`; Garran's line differing by `firstoath`.

**8. Wren's line about the page** · `processional.js:67`. One line: it announces his sincerity. Must keep: `morvanepage` read lets Seraphine talk to him unwounded.

**9. The council's three positions** · `endings.js:151-155, 161-162`. Seraphine must still say what her ending costs before it can be chosen; the quay answer must still key on `askmeatbottom`. The answer itself could be shown, not told.

**10. One narrator line in the sisters' camp** · `company.js:217`. The scene is otherwise the standard.

---

## 5. Threads planted and paid

| Thread | Planted | Returns in Act III and the spring | State |
|---|---|---|---|
| **Bread** | "Did you ever want children?" / "Pass the bread." `company.js:177-186`; the bread throne, "Whoever is hungry" `rooms.js:600-601` | Wren holds out bread to Seraphine `company.js:208`; the baker's `cityleft.js:188-198`; "the bread gone hard as stone" `cityleft.js:204`; bread and cheese in Rook's pack `cityleft.js:152`; Morvane's baker `rules/campaign.js:1026-1037`; bread nobody touches `endings.js:138`, `:150`; "a room over a bakery" `endings.js:187`; "Father, then. Pass the bread." `endings.js:219-220` | **Paid,** and the best-kept thread in the game. |
| **The step** | "on his step, the way he is every morning, facing the road" `rooms.js:974`; "whatever he was on the step" `company.js:128`; "Twelve years I sat on this step" `rooms.js:892`; the clasp `rooms.js:762` | "facing the road. There is nothing on the road." `endings.js:214`; "He said no. He has a step." `:210`; the mended step `:224` | **Paid.** |
| **Standing at the back** | "I'm always coming. I stand at the back. It isn't my green." `rooms.js:978` | "She stands at the back. Nobody asks her to speak." `endings.js:173` (Queen only) | **Paid,** silently. |
| **The king's last words** | "Do not let the Crown return to the capital." `rules/campaign.js:153`; "...That isn't what he told me to do." `rooms.js:821` | WHO GOES DOWN? `capital.js:161-167`; "...You. That part I chose." `company.js:582`; "Garran stands by the well-head with his back to it, the way the Guard stood." `endings.js:139`; "the one that was never to a king" `endings.js:212` | **Paid obliquely.** Nobody says the Crown has now come back to the capital, or that the command was right. |
| **The question at Greywater** | "How do you know a king when he isn't wearing a crown?" `rules/campaign.js:262` | "Not crowned. Asked." `shaft.js:96`; each ending (section 1) | **Paid five ways;** never quoted back, which is right. |
| **The split coin-crown** | "Vantry's crown splits on the flagstones. On its inner face, six kings stare up" `rules/campaign.js:267` | The true crown fits a clay mould `beforecrown.js:181`; the ring is a punched sun-disc `beforecrown.js:186-187`; "Three lords forge crowns. None can be asked, so none of them is real." `endings.js:66`; Kit's coin `endings.js:140` | **Paid:** the real crown was cast too. |
| **"Who cuts your hair?"** | `vale.js:22-24`; "tell Maud the sheep shears are a crime" `vale.js:105` | Maud's haircut `capital.js:82-84` (before Seraphine joins) | **Half paid.** Seraphine never meets the shears; Maud's care reaches her as boots instead (`cityleft.js:270-274`). |
| **The spoons** | "Maud'll count the spoons while I'm asleep." `company.js:106` | "I still count the spoons. Even the Queen's." `endings.js:237` | **Paid.** |
| **The gate on the latch** | `rooms.js:824` | The village will not let her leave before the step `endings.js:233` | **Not recalled.** Harmless. |
| **The cords** | the silver knot and the grey one `rooms.js:605-608` | "We tie them like that." `cityleft.js:256`; "added to the census, at its own request" `endings.js:202` | **Paid.** |
| **The lamp nobody lit** | `deep.js:59`; `cityleft.js:238-239` | "Merrin is trimming a lamp nobody needs." `endings.js:160`; the lamp in Wren's window `endings.js:175` | **Echoed,** never explained (by design). |
| **"Ask me at the bottom."** | `cityleft.js:249-251` | `endings.js:154` | **Paid, weakly,** and only if the player walks to her. |
| **Thursdays** | `march.js:168-169` | `endings.js:199` (Queen only, if found) | **Paid.** |
| **The snare-wire** | "I could show you a snare. It takes a morning." / "I've never had a morning." `vale.js:96-97`; "There is a snare-wire in Wren's pocket, coiled small ... She means to find the morning." `rooms.js:801`; "you run snares on that hedge?" `rooms.js:830` | Nothing. The snare speech to Morvane was cut (`test/scenes.test.mjs:133`). The sisters' camp does not use it. | **Planted, never paid.** The farewell line promises a morning by name. |
| **The reed-cutter's question** | "When the Star is up ... and you have the right question." `rooms.js:624`; "It is up. Have you the question yet?" / "Not yet." `rooms.js:808-809` | The rite's "Who answers for us?" `endings.js:49`; Morvane: "You asked who, not whether." `endings.js:56`; the menu `endings.js:167` | **Never paid.** The reed-cutter does not return and Wren never says she has it. The nearest answer is in Morvane's mouth. |
| **The silver mark** | Wren rubs it `rooms.js:976`; the same on Seraphine `vale.js:26`; the silver knot `rooms.js:606` | "an impostor with a painted hand" `capital.js:156` | **Left open on purpose** (HISTORY.md, "Kept unresolved"). But no scene in Act III looks at the two hands, and nobody answers the bill. |
| **The back stair** | "I thought it was her own. I let her go." / "Then you let me go. Thank you, Sir Garran." `vale.js:99-100`; `company.js:410` | Nothing between Garran and Seraphine. Their only contact is his snoring (`company.js:221`). | **Not returned.** The man who let her go and the woman he let go share six scenes and no line. |
| **"Held by whom?"** | `vale.js:21` | Nothing | **Planted, never paid** (section 3, point 4). |
| **Why the chains** | `rules/campaign.js:849-850` | Morvane: "I never once thought she would choose it." `endings.js:83` | **Open.** The fifth blind read asked it; the code does not answer. |

---

## 6. Contradictions and dead text

- **Five endings, not four.** `endings.js:45-111`; `test/endings.test.mjs:29`.
- **"Will you accept one peace?" is in no line of the game.** STORY.md, HISTORY.md, DIRECTION.md and ACT_III_REVIEW.md section 3 all give it as Morvane's question. The code has "Let it ask one thing. Peace. Only that." (`rules/campaign.js:1044`), and in the endings only the rite's "Who answers for us?" ever goes out.
- **The snares.** DIRECTION.md ("the fifteen scenes", V + 14) still lists "Wren says 'Garran made me check my snares'" at the shaft. It is cut, and a test forbids it.
- **Where Act II ends.** PROSE_DRAFTS.md's canon check puts the Square "at the end of Act II". The code ends Act II before it.
- **"No camp follows the square"** (DIRECTION.md, fourth pass; `company.js:227`). The sisters' camp is an `after` talk and plays on the road straight after the Square. But a `grave:` talk (pri 10, `company.js:537`) outranks it at 9.5, so in classic mode a death in the Square displaces the sisters' first night until the player next rests.
- **The word *father* before the spring.** "You never once let me call you father." is still in the Greywater win (`rules/campaign.js:272`), as DECONSTRUCTION 3.1 notes. "Father, then." is the first time Wren *calls* him it, not the first time she says the word. Act III itself is clean.
- **The archived finale is still in the chapter array.** `rules/campaign.js:2054` and after has the Throne speaking ("WHO IS THE KING OF AVARRE.") and old ending text. Unreachable, and contrary to canon if it were ever wired in.
- **A line after the exit.** `shaft.js:55` is pushed after `rules/campaign.js:1048`, so on the unbroken route Morvane speaks again after the coat (section 3, point 6).
