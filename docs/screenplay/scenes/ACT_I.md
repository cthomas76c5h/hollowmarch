# Act I scene inventory: everything outside the spine

Exploratory, not canon. See [../README.md](../README.md). Written 2026-12-11 from the code, not from `docs/storybeats/` (stale).

**Scope.** Every Act I scene except the ones [../DECONSTRUCTION.md](../DECONSTRUCTION.md) already takes apart. Those are listed in one line each (marked *covered*) so the order is whole.

**Stages.** `s0` before the fords, `s1` after them, `s2` after Greywater, `s3` after Crownfall (`march.js:15`). Camp talks play one per rest, highest `pri` first, each once (`company.js:541-569`, `game.js:897-906`); a rest needs twenty steps, so low-priority talks can be missed.

**Grades.** STANDARD = as good as the bread and clasp scenes. SOLID = works, with a flaw or no weight. WEAK = one of the named weakness types. The five qualities are DECONSTRUCTION section 2: (1) an object does the feeling, (2) someone declines to say it, (3) answers come as evidence, (4) kindness costs something small and exact, (5) the joke sits beside the weight.

**Entry format.** Title — source · *Present* · *Wants / in the way* · *Carrier* (object or action) · *Unsaid* · *Lines* (verbatim) · **Grade** and reason.

---

## 1. Scene list, in story order

### Prologue: Saltmere, twelve years ago (`rules/campaign.js`, `act: 1`)

**P1. The last command** — `rules/campaign.js:145-156` · *Present:* Garran, Ysolde, Rhosk. · *Wants:* Garran wants the child on the one ship; Ysolde wants the king's words to outlive Garran. The harbour chain and the Pennants are in the way. · *Carrier:* two cradles, one ship. · *Unsaid:* what the empty cradle did to him. · *Lines:* "Then one is enough. Is the child...?" / "There were two cradles in the nursery, Ysolde. I found one of them empty." / "\"Do not let the Crown return to the capital.\" Not the heir. The Crown. He was afraid of it." · **SOLID.** Ysolde's "Say his words aloud, so someone else knows them if you fall" gives the exposition a motive, but Garran then explains his own quotation.

**P2. Rhosk's price** — `rules/campaign.js:134` (boss quote) · *Present:* Rhosk, Garran. · *Wants:* the child, for pay. · *Carrier:* the price. · *Unsaid:* who paid. · *Lines:* "Hand over the child, knight, and the Pennants will forget your face. That's a generous price. I was paid far more to remember it." · **SOLID.** A villain who wants one thing and jokes about it; one line only.

**P3. Four doors in Saltmere** — `rules/campaign.js:118-121` · *Present:* a baker, a chandler, a boy, an empty shrine. · *Wants:* each gives the knight something for the road. · *Carrier:* a pouch, a javelin, a carved star. · *Unsaid:* whose seal it really was. · *Lines:* "My son forged these for the Royal Guard, and tonight there is no Royal Guard." / "Their captain had a paper with the queen's seal on it. But the queen's been dead two years." · **SOLID.** Gifts as gratitude (quality 4); the boy's line is a planted question.

**P4. North** — win `rules/campaign.js:157-161`, lose `:162`, then "Twelve years later." `game.js:167` · *Lines:* "North, then. To a march at the edge of the maps, where nobody asks a child's name. Hollowmarch." · **SOLID.** Garran's line is right; line 160 is a narrator's summary of twelve years and the Star.

### s0: hearing day in Hollowmarch (`rooms.js`, room `hollowmarch`)

**1. Hearing day** — `rooms.js:850-855` (stay line `:862`) · *Present:* Wren, Maud. · *Wants:* Maud wants Wren under the wisteria at noon; Wren wants it to be less than "speaking". · *Carrier:* the hedge she runs snares on. · *Unsaid:* that the march already treats her as someone whose word settles things. · *Lines:* "I said I'd tell them where the stone stood. That isn't speaking. That's remembering." / "Round here it's the same thing." · **STANDARD.** Authority arrives as evidence (a hedge she knows), and she declines the name for it.

**2. Garran's step, the first morning** — `rooms.js:973-981` · *Present:* Wren, Garran. · *Wants:* she wants him there; he wants to stand at the back. · *Carrier:* a whetstone "he has not used for some time"; Wren rubbing the silver mark. · *Unsaid:* why twelve years have not made it his green. · *Lines:* "I'm always coming. I stand at the back. It isn't my green." / "You've lived here twelve years." / "Yes." · **STANDARD.** The decline is the line; the mark is planted in a gesture, not a speech. Spine material the deconstruction does not list.

**3. Ansel and the seal** — `rooms.js:982-985` · *Present:* Ansel. · *Carrier:* a bowl of peas under a dead lord's seal. · *Unsaid:* that he is squatting on the heir's step on purpose. · *Lines:* "Nobody minds me sitting here. I asked the seal. It said nothing, which in my experience of lords is consent." · **SOLID.** A joke with the act's question inside it; pays off at `:895`.

**4. The two sides of the hedge** — Hamo `rooms.js:868-869`, Dav `:877-878`, Ellin `:880-883` · *Wants:* Dav wants the hawthorn; Ellin wants to be believed. · *Carrier:* a ditch the river moved. · *Unsaid:* nothing — it is all said, and that is the point of a hearing. · *Lines:* "The ditch is where the ditch is. I didn't move it. The river did." / "Then say so. That's all I want. That somebody says so." · **SOLID.** Plain wants, clearly opposed; no weight yet.

**5. The green at large** — Nan `rooms.js:986-988`, Hob `:1049-1051`, children `:1056-1059`, wisteria `:1062-1064`, bell `:1100-1102`, boundary stone `:1107-1109`, well `:1085-1087`, blue stones `:1090-1092`, whetstone `:1095-1097` · *Lines:* "Speak up at the hearing. Hessa's deaf on the left and pretends she isn't. Stand on her right." / "\"I'm not allowed to talk,\" says the child. \"I'm a stone.\"" / "You don't stand on the blue ones at a hearing. My mother didn't, and hers didn't. You just don't." · **SOLID.** Ordinary life with old stone showing through; nothing asks to be noticed.

**6. The tally post** — `rooms.js:1065-1072` (the Odo lines only at s0) · *Present:* Wren, Maud. · *Wants:* Maud wants the claims remembered, not obeyed. · *Carrier:* notches; Odo eating Hessa's plums. · *Unsaid:* that the march half agrees with the man who taxes it. · *Lines:* "We pay whoever comes with the most spears, and notch the rest." / "Odo came for it himself, in the spring. Sat on Hessa's wall eating her plums." / "...He wasn't wrong about the road." · **STANDARD.** The enemy is made a person in three lines of evidence, and Maud will not condemn him. It is optional and vanishes after the fords.

**7. Lord Aubric's hall** — `rooms.js:1076-1081`; Tamsin's line `:1083` (s2) · *Carrier:* new slates in a sealed roof. · *Unsaid:* in case of what. · *Lines:* "Who mends it?" / "Everybody. In case." · **STANDARD.** Two words decline to finish the sentence. Tamsin's later "I've never met rebels who mend their lord's roof" says it aloud and is the weaker half.

**8. The hearing** — `rooms.js:828-839` · *Present:* Hessa, Wren, the ring, Tobin, Garran. · *Wants:* Hessa wants a ruling the green will keep; Wren wants both neighbours to be right. · *Carrier:* hands going up. · *Unsaid:* what Dav's hand costs him. · *Lines:* "By the hawthorn. But the flood moved Ellin's ditch too, and she ploughed to it in good faith." / "Hands go up round the ring. Dav Coldwell's goes up last, and highest." / "Walk, don't run. Whoever lit that fire wants us to come running." · **STANDARD.** A judgement given as evidence, a cost paid in a day's ploughing, and the company formed in one line ("Garran, with me. Maud. Brother Ansel."). This is the whole of Maud's and Ansel's joining.

### Chapter 1: Smoke over Hollowmarch

**9. The fords, before** — `game.js:201`, then `rules/campaign.js:194-199`, `game.js:212-214`, `rules/campaign.js:200` (the chapter's own first two lines, `:192-193`, are dropped: `game.js:781`) · *Present:* Wren, Garran, Maud, Odo. · *Wants:* Wren wants the Pennants gone; Maud wants the mill's people out. · *Carrier:* a cloth waving from a cottage window. · *Unsaid:* nothing; Garran nearly says the secret and is asked "What?". · *Lines:* "(quietly) She gives orders the way her father did." / "Not straight away. They'll want us first. You have till they stop wanting us." · **SOLID.** The mill lines are evidence under pressure. Line 197 is the stock near-slip and spends "father" in the first battle; line 199 is a tutorial in Garran's mouth.

**10. Doors at the fords** — `rules/campaign.js:174-175`, `game.js:208-209` · *Lines:* "For armour. Not for people. Mostly." / "\"Is it them or you?\" he says, and only comes up when he hears a Hollowmarch voice." / "\"Took you long enough,\" she says. Then: \"Here. You throw it. I've no arm left for it today.\"" · **SOLID.** Gifts with a voice; Agna is a person in two sentences.

**11. Odo Brask** — quote `rules/campaign.js:184`; dying line `:203` · *Wants:* to be paid, by anyone. · *Lines:* "Twelve years I've collected taxes for crowns that don't exist. What's one more village on the bill?" · **SOLID** for the quote. The man on the plum wall (scene 6) is better than the man on the field.

**12. The fords, after** — win `rules/campaign.js:203-207`, lose `:209` · *Present:* Odo, Garran, Wren. · *Wants:* Garran wants to tell her; she wants Greywater. · *Carrier:* new coin. · *Unsaid:* the thing itself, loudly. · *Lines:* "The tax... goes south. To Greywater. Lord Vantry pays in new coin. Shiny. Too shiny..." / "Wren. There is something I should have told you a long time ago." / "Then tell me on the road." · **WEAK.** A dying man delivers the next objective (briefing as dialogue), and the protected reveal is announced in the same box as the plot pointer.

**13. What the fords left** — `game.js:239`, `game.js:221-224` · *Carrier:* black squares on the bank. · *Lines:* "Agna Reed walks home with the company, carrying her boat-pole. The miller's cottage is a black square on the bank, and she won't look at it." / "Maud goes down to look, alone, and comes back and says nothing." · **SOLID.** Narration, but the failure states decline to comment, which is right.

**14. Jory Pask on the road home** — `bands.js:47-55`, options `:41-45`, talk `:45`, `game.js:666-684` · *Present:* Jory, Maud, Garran, Wren. · *Wants:* Jory wants their packs and wants not to have to take them. · *Carrier:* a sack of meal; a grey rag cut off a spear. · *Unsaid:* that he is ashamed in front of Maud. · *Lines:* "Your packs. Put them down. Don't make me, Maud. Please don't make me." / "Two days' meal. Take it home, Jory. Your mother still keeps the loom going." / "Jory Pask looks at the sack for a long time. Then he cuts the grey rag off his spear and leaves it in the road." · **SOLID.** Jory's own lines are standard. Garran's "He's frightened, not cruel. ... Hurt him enough to hear you, Wren, and then give him one" tells Wren, who knows him, what to see, and is the tutorial.

### s1: the march after the fords

**15. Home from the fords** — `march.js:44-52` · *Present:* Maud, Wren, Garran. · *Wants:* Wren wants him to finish; he wants privacy. · *Unsaid:* the thing. · *Lines:* "Tobin wants to know if we're an army now. I told him armies get paid." / "Garran. You said there was something you should have told me." / "On the road. Not here. Not where they can hear." · **SOLID.** Note that here Wren prompts and Garran defers (see Surprises).

**16. The green after the fords** — Garran `rooms.js:889-890`, Maud `:911-912`, Ansel `:901-902`, Nan `:990-992`, Hessa `:866`, Hamo `:875`, Dav `:879`, Ellin `:884`, Tobin `:1000`, post `:1073` · *Carrier:* a whetstone in use; a furrow ploughed too carefully. · *Lines:* "Good. I've buried enough people who went down to the fords. I'd got out of the habit." / "Dav Coldwell is ploughing Ellin Fenwick's furrow for her, very carefully, so that it can never be said it wasn't done properly." / "We notched him and gave him dinner. He went away confused, which is the best kind of went away." · **STANDARD.** Nan's relief comes as a complaint, and Dav pays his day in full view.

**17. The mill's people** — Cobb `rooms.js:957-958`, the girls `:967`, Agna `:970-971`, the salt bowls `:858` · *Lines:* "\"We were under the floor,\" says the older girl. \"It was a very good floor.\"" / "By the wisteria the households have set out bowls of salt, the march's way, for the ones from the fords who didn't come up the road." · **STANDARD.** The salt does the mourning and nobody speaks.

**18. Jory's forager in the turnips** — `rooms.js:1005-1007`, `march.js:38` · *Wants:* to belong; the ring is in the way for two winters. · *Carrier:* spoons counted in front of them. · *Lines:* "\"Maud counts the spoons,\" she says, at last. \"Every night. In front of us. I'd do the same.\"" / "She said it kindly. It's still two winters." · **STANDARD.** Belonging has an exact price, and the kind people are the ones charging it.

**19. Hob's horn** — `progress.js:279-284` · *Lines:* "Nobody's owed the guard a kindness in twelve years. I hear people on the road owe you a few." · **SOLID.** A mechanic handed over in character.

**20. Three rumours at home** — `lockhouse.js:38-66` · *Lines:* "All this I found this morning. Yesterday is somebody else's problem." / "Nobody cuts forty-one teeth on a mill-wheel. Forty-one is somebody counting something." · **SOLID.** Leads, lightly voiced.

### Camp, from s1 (`company.js` ROAD)

*Covered, in order of gate:* **bread** `company.js:177-186` (s1+, pri 3); **unsaid** `:66-71` (s1 only, pri 4); **ride** `:148-162` (s1-s2, pri 2).

**21. The ditch** (`indoors`) — `company.js:35-41` · *Carrier:* a step. · *Unsaid:* why he guarded their door from outside it. · *Lines:* "The ditch has two ways out. A barn has one." / "When I was six he slept on our step. In our own house." / "It was a good step." · **STANDARD.** The step is the object the whole act returns to.

**22. Knee and river weed** (`knee`, `stew`) — `company.js:42-54` · *Lines:* "The sky lies. My knee doesn't." / "That's how the march has always lost its young. Hot food and bad judgement." · **SOLID.** Ordinary life, on purpose.

**23. The buckle** — `company.js:55-59` · *Wants:* he wants to look after her; she wants to be an adult. · *Carrier:* a twisted buckle. · *Lines:* "Then it'll be my rub. I led the fords, Garran. I can manage a buckle." / "By the third mile the buckle is straight, and neither of them mentions it." · **STANDARD.** Both win and neither says so.

**24. The rye loaf** — `company.js:60-65` · *Carrier:* rye flour on a latch. · *Lines:* "There was rye flour on the latch. Nobody else in the march bakes with rye." / "...Eat your stew, Brother." · **STANDARD.** The deconstruction already cites it for quality 4.

**25. "With me"** (`first`, major) — `company.js:109-115` · *Present:* Wren, Maud. · *Wants:* Wren wants to know why they follow her; she cannot ask it straight. · *Carrier:* snare wire. · *Unsaid:* "because of who I am". · *Lines:* "Maud. Do they follow me because of who... because Garran's a knight?" / "They follow you because you said \"with me\" at the fords and then went first. That's all leading is, out here." / "Other places have longer words for it. Pass me the wire." · **STANDARD.** Wren catches herself mid-sentence: this is her keeping the secret, on screen, before Greywater.

**26. The chapel gate** — `company.js:140-146` · *Lines:* "I said a great deal. You were asleep in a ditch." / "A chapel is wherever there's someone to mend the gate, Garran. Hand me the nails." · **SOLID.** An aphorism, saved by the nails.

### Raised by battle (any stage; `company.js` BATTLE, MENDED, FELL)

**27. The hook** (`saved`, major) — `company.js:246-252` · *Lines:* "You had him the way a fish has the hook." / "Don't. Next time I'll be slower, and you can save yourself." · **STANDARD.** He refuses the thanks.

**28. On one knee** (`close`, major) — `company.js:253-259` · *Lines:* "It's a scratch the length of my hand. Hold still." / "He hasn't said a word since you went down on one knee. That's how frightened he was." · **WEAK.** Ansel points at what Wren should see and then names the feeling. `MENDED.wren` (scene 32) does the same job with a blade.

**29. The burned village** (`burned`, major) — `company.js:299-306` · *Lines:* "The flank doesn't have a roof to go home to." / "I'm not making her sorry. I'm making her remember." · **SOLID.** Good argument; Garran's "That's what choosing costs" states it.

**30. Everyone walked home** (`walked`) — `company.js:307-313` · *Lines:* "You say it like it surprises you." / "The last time I counted heads after a fight was Saltmere." · **STANDARD.** An answer as evidence.

**31. Outranked; what Odo said** (`ledger`, `count`) — `company.js:292-298`, `:314-319` · *Lines:* "That's the only place anyone's ever outranked me." / "That's what Odo said about us." · **SOLID.**

**32. The mended** — `company.js:430-472`; recruits `recruits.js:166-198` · *Lines:* "Pretending to sharpen something. He's had the same edge on that blade for an hour." / "Then you were nowhere near the end. The dead have better manners about bread." / "I've no idea. I wanted you to keep counting." / "It was from where I was lying." · **STANDARD.** Seven people, seven ways of being hurt, an object in each.

**33. The fallen** — `company.js:473-518`; recruits `recruits.js:123-164` · *Lines:* "When we're off the field. Not before. Not in front of them." / "Then write down that I was frightened. People always leave that out, and then nobody believes it was real." / "...In the Pennants nobody would have carried me. They'd have taken my boots." / "I'm old, girl. Hurt's just old with the lid off. Somebody take that door back." · **STANDARD.**

**34. Classic: last words and graves** — `classic.js:23-44`, `recruits.js:101-119`; the cairn `rooms.js:1103-1106` · *Lines:* "They bury Corlis in his boots. Maud insists." / "She'd have said we dug it crooked. We did." · **SOLID.** Each pays off that person's scene 32 or 33 joke. Tolley's "He signed the twelfth" (`classic.js:43`) fits nothing else in the code.

**35. Rank** — promotions `progress.js:203-209`; first-battle cues `:217-224`; honours at home `rooms.js:739-744` · *Lines:* "Who's giving me this?" / "We are. There's nobody else left to. Mind you deserve it." / "I took mine off the night Aldren died." / "Then this one isn't his. It's ours." · **SOLID.** The badge scenes are good; the six cues are tutorials spoken aloud, by design.

### The road, from s1: places (`march.js`, `explore.js`, `progress.js`)

**36. First sightings and too-early visits** — `explore.js:90-94`, `:200-201`, `overworld.js:138` · *Lines:* "Vantry calls himself a king in there. The sea calls him a rock." / "Somebody had a very big king." · **SOLID.**

**37. The cliff shrine** — `march.js:103-112` · *Present:* Maud, Ansel (Tamsin at s2). · *Carrier:* a lid over a shaft; a red rag. · *Unsaid:* what happened to the other pilgrims. · *Lines:* "Nothing answers. They do it anyway, as their grandparents' grandparents did, the last time it came round." / "I went to learn which. I came back alone." · **SOLID.** Ansel explains the rite to people who grew up with it; his last line is the real one.

**38. The hill shrine: two priests and a goat** — `march.js:113-129` (priest from s1), goat `explore.js:114-118` · *Present:* Ansel, a priest of the other church. · *Wants:* the priest wants to know if Ansel believes his own church. · *Carrier:* a second bucket. · *Unsaid:* what the difficult mornings are. · *Lines:* "There's another bucket behind the door. The roof leaks in two places." / "Some mornings." / "The others are difficult." / "Stay for supper. It's turnips. It is always turnips." · **STANDARD.** A schism staged as a leaking roof; Ansel's best scene.

**39. The burnt mill** — `march.js:138-146` (Corlis from s2), turning `:135-136`; Cobb after `rooms.js:960-964` · *Present:* Maud; later Corlis, Wren. · *Wants:* Corlis wants it to have been somebody else. · *Carrier:* a wheel off its axle. · *Lines:* "The miller paid all three. Then the third lot burned him out for being late." / "I was here. I held their horses while they lit it. I'd like to tell you that was somebody else." / "It takes Corlis the rest of the afternoon, and the skin off both palms. Nobody helps him. He does not ask." · **STANDARD.** Guilt answered with a job; pays off in scene 71.

**40. The Lamp safehouse** — `march.js:149-154`; gift `progress.js:245-248` (s2, with Tamsin) · *Carrier:* two sealed proclamations. · *Unsaid:* how he knows. · *Lines:* "It was the ninth." / "Twelve years, and I never asked why he signed the twelfth." · **STANDARD.** Four words; a guardrail line.

**41. Wennick** — `march.js:156-173`; badge `progress.js:242-244` · *Lines:* "\"We do. The second winter without a king, we stopped waiting for one.\"" / "\"No lord, no judge, so we voted.\"" / "\"Can you make Thursdays against the law?\"" / "\"Washing.\"" · **SOLID.** The reeve and the Thursday girl are evidence; Maud's "That's what kings are for" (`:163`) states the counter-theme.

**42. The Sunken Hand** — `march.js:175-182`; survey `progress.js:274-278` · *Present:* Garran, Wren, the reed-cutter. · *Carrier:* an open stone palm. · *Unsaid:* how the forest came to count her. · *Lines:* "I never wondered what it was holding." / "Nothing. It's waiting to be given something." / "\"You've grown. The forest still counts you.\"" · **STANDARD.** A guardrail line, given without explanation. The cart-lost variant is as good: "five places have been cut back to the mud and left."

**43. Greywater Point** — `march.js:184-193`; coin `progress.js:255-259` · *Lines:* "That's the third true crown I've seen this year." / "\"The other two were fakes,\" says the peddler." · **SOLID.**

**44. The Please Stones** — `explore.js:126-133` · *Lines:* "And if you ask rudely?" / "Then you swim, and you deserve it." / "...Please." · **SOLID.** Whimsy that is also a rule about asking.

**45. The mushroom ring** — `explore.js:162-166`; honey `progress.js:239-241` · *Present:* Wren, Garran. · *Unsaid:* which name. · *Lines:* "Three mornings. You were gone three days. You said you'd been gone an hour." / "I had. They gave me honey and asked my name, and I didn't know what to tell them." / "Garran does not answer that." · **STANDARD.** The secret, kept by both of them, in an optional corner of the map.

**46. The drowned bell; the cave in the Spine** — `explore.js:191-194`, `:181-185` · *Lines:* "What it rings for, nobody in the march has ever known. On the whole they think that is all right." / "A mender made this. You can tell by the grip. It is worn on the side you hold out to someone." · **SOLID.**

### The road, from s1: the bands (`bands.js`) and what the camp says after

**47. Jory, met on the road instead** — `bands.js:32-45`; camp `jory` `company.js:325-331` · *Lines:* "Or taken it from the next farm. You bought that farm a winter." / "I know what she bought. I'm saying what it cost. Somebody has to say it." · **SOLID.**

**48. Ide Carrow** — `bands.js:62-76`; camp `carrow` `company.js:332-336`, `carrow-broken` `:337-343`; the Point `march.js:189-191`; last night `rooms.js:1033-1034` · *Present:* Ide Carrow, Maud, Garran, Wren. · *Wants:* she wants to keep a road nobody gave her; Garran wants a warrant. · *Carrier:* a grey rag, rolled up. · *Unsaid:* that the company has no warrant either. · *Lines:* "\"The Point's,\" says Ide Carrow. \"Whose leave do you march by?\"" / "Ide Carrow counts the company, slowly, her lips moving. Then she rolls up her rag." / "\"Tell the Point it was your idea,\" she says." / "I'm to say it isn't tribute. It's fish." · **STANDARD.** The act's question, asked back at the heroes by someone with a job. Ansel's "Then the next band we meet, we ask first" (`:342`) spells out the lesson and is the one soft line.

**49. Bram Tolley** — `bands.js:81-92`; camp `tolley` `company.js:344-353`; Hamo `rooms.js:871` · *Wants:* a road to hold and someone to hold it for. · *Carrier:* a rag off a shield; a king's warrant "folded very small". · *Lines:* "\"And then there was no king to hold it for, Garran Vale. A man has to eat.\"" / "It'll feed you, and never ask what you'd be ashamed to tell the old king." / "(from the dark) We can hear you, Maud Fenner." / "Good. Saves me saying it twice." · **STANDARD.** Garran's offer costs exactly what he can give.

**50. The Ferrier** — `bands.js:97-123`; camp `ferrier` `company.js:354-359`; record `progress.js:33` · *Wants:* a price. Wren will not name one. · *Carrier:* the cage-cart; a tailboard. · *Lines:* "Everybody sells somebody, girl. The Crown sold the march for a tithe; Vantry sells roads. I sell what nobody bothered to count." / "Make me an offer." / "No." / "Don't be sorry. Remember the road." · **SOLID.** The Ferrier's first line is the theme with a cart attached. The lost-cart branch (`:115-120`) is the stronger writing.

**51. Marta Quell's carts** — `bands.js:129-141`; camp `carts` `company.js:360-366`, `carts-sent` `:367-374`; Wennick `march.js:162`; last night `rooms.js:1037-1038` · *Lines:* "\"We take what we need. We're sorry.\"" / "It's three days of meal or three weeks of them on the road." / "No. Same as everyone. If I'm hungry I'll know what I'm asking of them." / "The geese complain all the way." · **SOLID.** Real cost. Ansel's "I'm making sure someone says it out loud, so it doesn't go quiet in you" is the third use of one device (Maud at `:330` and `:305`).

### The road, from s1: recruits and the two hidden rooms

**52. Kit Sallow on the Hill of Lost Hats** — hill `explore.js:172-174`; joining `recruits.js:62-69` (s1+); home `rooms.js:938-939`; camp `kit-tobin` `recruits.js:236-244`; purses `game.js:424-430` · *Wants:* company on the road past Greywater. · *Carrier:* Maud's father's hat. · *Lines:* "The third one down. Brown, with a hole in it. That's my father's." / "...Is it? (He hands it over, brim first.) Then the hole's from a heron." / "Nice village. Nobody locks anything. I find that very relaxing, and slightly insulting." · **SOLID.** The hat is right; then he introduces himself and states his want in one line.

**53. Odile Pennywort at Wennick** — `recruits.js:70-77` (s1 only), gone `:79-81`; home `rooms.js:945-946`; camp `odile-tamsin` `recruits.js:245-253` · *Wants:* a wall with a lichen on it. · *Lines:* "Herbs pay me. Lichen I do for love." / "Then I shall draw very quickly." / "Somebody turned it round and cut it fresh. People do love an old stone with new words on it." / "...That's my whole profession, in one sentence." · **SOLID.** A clean comic want. The camp talk with Tamsin is the better scene.

**54. The lock-house and Bryony Marrow** — `lockhouse.js:110-168`, encounter `:208-234`, talk `:242`, second lock `:255-263`; camp `tansy-garran` `recruits.js:254-268` · *Carrier:* a bronze wheel with forty-one teeth; three dice. · *Lines:* "It's been turning for a thousand years. Nobody has oiled it. Nobody has had to." / "Yes. I imagine it's quite tired." / "...Worst recruiting speech I've ever heard. All right. The boys can row the wine home." / "Said the big man said thank you like it hurt him." / "...It was raining." · **STANDARD.** The dice scene is a Garran scene as good as any the deconstruction lists: the landing twelve years ago, told by a stranger's granddaughter, and his whole answer is the weather.

**55. The city with no name: the lamp** — arrival `explore.js:139-143`, `rooms.js:313-317`; lamplighter `:321-336`; dark lamp `:390-399`; little bed `:429-435`; lantern `:447-450` · *Carrier:* a lamp-glass wrapped in a blanket on a child's bed. · *Unsaid:* who kept it. · *Lines:* "Somebody's lit every lamp." / "Somebody's still lighting them." / "...I'm to do it myself." / "Twelve years in a march full of secrets, and the one door that opens only wanted its lamp mended." · **STANDARD.** A puzzle whose answer is a kindness someone did a very long time ago.

**56. The gardener** — `rooms.js:338-356` · *Lines:* "\"Visitors,\" it says, in a voice like a door. \"Three hundred and four years overdue.\"" / "\"There has been a scheduling difficulty.\"" / "\"Wednesday,\" it says, with enormous relief, and unlocks the gate." · **STANDARD** as comedy; connects to nothing, on purpose.

**57. The city's small things** — well `rooms.js:364-370`, wheel and weir `:371-382`, benches `:383-386`, lintel `:404-407`, table and cat `:408-411`, loom `:412-416`, jars `:417-420`, harp `:421-424`, chalk `:425-428`, garden `:466-478`, overlook `:479-486`; back home `rooms.js:1088`, `:1093` · *Lines:* "Wren says her name down it. It comes back from very far down in a hundred voices, all of them quite sure of it." / "Whoever carved it had loved that cat very much." / "Somebody liked the lamplighter." / "Bees know what they are about." · **STANDARD.** The well is sure of a name Wren is not; nobody remarks on it. Garran's "That's why kings like high places" is the one stated line.

**58. The bronze plate; the word on Crownfall's crown** — `rooms.js:436-446`; `game.js:302-313` (once, at Crownfall, s2) · *Lines:* "It's passive: 'the one who is answered'. Answered by who, the plate doesn't say. Plates never do." · **SOLID.** Lore as a lecture, kept short and dry. The Crownfall version (`game.js:308-309`) runs longer and concludes for the player.

**59. The wick-room and the descent** — `game.js:553-569`, `deep.js:52-93` · *Lines:* "They're not angry. They're doing their job. That's worse." / "There's a lamp down here. Somebody's kept a lamp lit at the bottom of a well." · **SOLID.**

**60. The court under the leaves: the debt** — oak `explore.js:149-156`; `rooms.js:569-581` (needs the Ferrier beaten) · *Lines:* "We didn't do it to be paid." / "\"That is why it is a debt and not a bargain.\"" · **STANDARD.**

**61. The counting wall** — `rooms.js:604-609` · *Present:* Wren, Garran, the reed-cutter. · *Carrier:* a silver knot and a plain grey one, tied the same night. · *Unsaid:* everything. · *Lines:* "Low on one cord is a knot of silver thread, tied later than the knots round it. Wren knows it at once: it is her." / "Beside it, tied the same night, a plain knot in grey wool. Garran looks at it for a long time and says nothing at all." / "\"We told you,\" says the reed-cutter. \"The forest still counts you.\"" · **STANDARD.** The two sentences of the spine, apart, as two knots. It is narration, and optional.

**62. The bread throne** — `rooms.js:599-603` · *Lines:* "\"Whoever is hungry,\" says the reed-cutter. \"That is what it is for.\"" / "I would give a great deal to know if they have ever argued about that." · **STANDARD.** Tamsin's line keeps it from being a parable.

**63. The rest of the court** — child `rooms.js:582-585`, folk `:586-591`, fiddler `:592-596`, pool `:610-613`, tables `:614-618`, the NOT YET door `:619-625`, the climb out `:572` · *Lines:* "\"We made it small so people would have to mean it.\"" / "...She never said where she got it." / "\"When the Star is up,\" says the reed-cutter, \"and you have the right question.\" She will not say which question." / "One song. Ansel says one song." · **STANDARD.** The tune Maud's mother hums is the best single plant in the act.

### Chapter 2: the False Crown of Greywater

**64. Hob on Vantry** — `shop.js:32-33` (s1) · *Lines:* "Draw them off him and they're just tired men in the rain. That's not advice. Advice costs extra." · **SOLID.** A briefing that knows it is one.

**65. Before the gate** — in play order: `rules/campaign.js:256-259`, `siege.js:22-25`, `rules/campaign.js:260-264`, `siege.js:43` (spliced at `game.js:743-746`) · *Present:* Tamsin, Corlis, Wren, Maud, Garran, Vantry. · *Wants:* Corlis wants to be taken in; Vantry wants to be the one held to a promise; Wren wants someone to answer for the mill. · *Carrier:* none; the crown is described, not shown. · *Unsaid:* nothing — it is all said. · *Lines:* "I rode with Brask's Pennants till the mill. I'm done burning villages. My axe is yours, if you'll have a turncoat." / "Fight beside us today, and you're not a turncoat. You're from Hollowmarch." / "What my collectors do on the road is the reason the road wants a king. That is all a crown is, girl: somebody who can be held to a promise." / "(quietly) He believes it. That is the trouble with the good forgeries." · **WEAK.** Fourteen lines carry two joinings, the villain's only scene, the theme question and four tactical briefings. Tamsin opens by reciting her name, rank and the plot.

**66. Doors at Greywater** — `rules/campaign.js:221-224`; `siege.js:28-30`, `:33`, `:38-40` · *Lines:* "Where does the old coin go? Into the furnace, they say. Into his head." / "The College would tell you Avarre has two Rs. The mason who cut it was paid in the new coin." / "\"He said burn it,\" says the clerk. \"I can't read a thing I've burned.\"" · **STANDARD.** Vantry is drawn here, by a misspelt stone and a clerk who disobeyed.

**67. Turn a coin over** — `siege.js:51-56` · *Present:* Tamsin, Dunmore. · *Carrier:* a coin with a king on the back. · *Lines:* "Captain Dunmore! Your pay. Turn a coin over." / "...There's a king on the back of it. An old one." · **SOLID.** The right object; "Whose soldier are you?" asks the question for her, and she turns in four lines. Scene 70 repairs it.

**68. Vantry on the field** — quote `rules/campaign.js:242` · *Lines:* "Feel the weight of it! Twelve years of walls held and roads kept. That is what a crown weighs." · **SOLID.** See section 2.

**69. The crown splits** — win `rules/campaign.js:267-270` (then *covered:* the confession `:271-273`, the herald `:274`); lose `:276` · *Present:* Tamsin, Wren. Vantry is felled and does not speak. · *Carrier:* six kings' faces inside a split crown. · *Lines:* "There. Coins hammered into a circle, and a man standing inside it." / "The real crown isn't a crown. It's a key." · **WEAK.** The image is standard; the next line is forty words of lecture ending "The pages are torn out", and the man the chapter is named for gets no last word.

**70. After Greywater** — how `siege.js:74-77`; counting-house `:46-47`; Corlis's warning `vale.js:133-134`; Dunmore joins `recruits.js:82-96`; `game.js:240` · *Lines:* "Neither army is sure yet what to call her." / "Riders without a lord go home. And you rode with Brask: that's why I'll not split the company on your word." / "I'd been making it to myself since spring. I'm a soldier, Hale. I want somebody to soldier for who isn't lying to me about why." / "We may lie to you yet. Not about why." / "That's better terms than I had." · **STANDARD.** Dunmore's joining is the best of the recruits', and Garran being wrong about Corlis is planted in two lines.

### s2: after Greywater

**71. Home, and the Pasks' barn** — `march.js:54-79` · *Present:* Dav, Wren, Maud; then Corlis, Tamsin. · *Wants:* Wren wants to be told she was right, or what she should have done. · *Carrier:* blankets from Maud's mother's cupboard. · *Unsaid:* forgiveness, by anyone. · *Lines:* "I said it would keep." / "I was trying to save both." / "I know." / "I don't know, Wren." / "He will at the thaw. He'll want someone to tell him where the hawthorn is." · **STANDARD.** Wren wrong without being stupid, and Maud refusing to judge either way. The tail is thinner: Tamsin's "Nobody here has asked who your mother was, Wren" (`:77`) points at what Wren should see.

**72. The green after Greywater** — Garran `rooms.js:892`, Maud `:914`, Tamsin `:921-922`, Corlis `:931`, Nan `:997`, Hessa `:866`, Hamo `:873`, Tobin `:1000`, Dunmore `:952-953`, Hob `:1052` · *Lines:* "Mother wants to know when I'm coming home. I told her I'm standing in it." / "She stands over him telling him he's doing it wrong, which is how Nan lets somebody know they're forgiven." / "Twelve years I sat on this step waiting for the road to come for you. It came. I find I don't miss the waiting." · **SOLID.** Maud's and Nan's lines are standard; Garran's states his feeling, and Tamsin's is a thesis.

**73. Greywater comes to see how it is done** — tenants `rooms.js:1011-1016`; Pim `:1025-1027`; the post `:1074`; `game.js:234-236` · *Lines:* "You stand in a ring. Whoever has something to say steps into it. Nobody sits." / "Nobody sits." / "The three of them look at one another. The oldest writes it down." / "PAID IN FULL. TWICE. BY HIS OWN BOOKS." · **STANDARD.** A constitution in two words, and the joke on Vantry cut into wood.

**74. Hob on kings** — `rooms.js:1053` · *Lines:* "Never paid it. But he wrote it down, and you could hold them to the writing. Hessa's hearing can't make Vantry pay. A king could have. Say that at a hearing and see how far you get." · **SOLID.** The counter-argument stated outright, but by the right man and with a sting.

**75. Thirty-eight; the gate-stone** (`forty`, `gatestone`) — `company.js:74-86` · *Lines:* "Thirty-eight. Two of them were cooks." / "The cooks fought." / "Then forty. I'll amend the record." / "Then it was worth the walk." · **SOLID.** Wren's "You like her" names the feeling the exchange had already shown.

**76. The queen of ash** (`cards`, then `cards-again`) — `company.js:87-92`, `:287-291` · *Carrier:* a card up a sleeve. · *Lines:* "The left sleeve. The right one's for honest games." / "I did, while you were sleeping. There was a queen of ash in it. I took it. Deal." · **STANDARD.** Trust arrives as a searched sleeve.

**77. Eleven, twelve** (`eleven`) — `company.js:93-99` · *Carrier:* a blanket given away. · *Lines:* "You gave Ree your blanket." / "And with your eyes open?" / "Twelve." · **STANDARD.**

**78. What it takes to start** (`start`, major) — `company.js:100-108` · *Present:* Corlis, Wren. · *Wants:* Corlis wants to know if the welcome was real. · *Carrier:* two watches volunteered; the spoons. · *Lines:* "You were standing on our side of the field." / "It's what it takes to start. Go to sleep. Maud has the second watch." / "Then leave her something to count." · **STANDARD.** This is where Corlis's joining actually happens.

**79. Ysolde held the street** (`street`, major) — `company.js:116-122` · *Lines:* "A woman named Ysolde held the street behind me so I could reach the ship." / "And then I reached the ship. Write that down." · **STANDARD.** The record he allows is the one that convicts him.

**80. Lost with all hands** (`pilgrimage`) — `company.js:134-139` · *Lines:* "I don't know how to say it so that it's true. When I do, I'll tell you first." / "Tamsin closes the book. She does not open it again that night." · **STANDARD.** A decline, honoured by the one person who never lets anything go.

**81. Corlis cooks** (`corlis-stew`) — `company.js:163-175` · *Lines:* "Gratitude comes before understanding." / "Give me another bowl." / "It's warm." · **SOLID.**

**82. Wat Lasker** (`hew`, major, after a battle) — `company.js:260-268` · *Lines:* "He didn't have to be here. We both chose. I chose later, that's all." / "...You don't trust me." / "No. I'll help you bury him anyway." · **STANDARD.**

**83. Across the whole field** (`guard`, major, after a battle) — `company.js:270-277` · *Lines:* "You'd stopped standing. And I haven't got a bow." / "...No. I'll tell her. You go and get that cut seen to before Ansel has to come looking." · **STANDARD.** Maud takes his blame as her thanks.

**84. The mill wheel** (`wheel`, major) — `company.js:278-286` (needs scene 39 with Corlis) · *Carrier:* blistered palms; strips of Maud's spare shirt. · *Lines:* "I was. I held the horses. I told myself that made it different." / "Did it?" / "...Keep them still, then. You've done enough with them for one day." · **STANDARD.**

**85. How Greywater fell, argued** (`dunmore` / `sluice` / `waited`, major) — `company.js:379-400` · *Lines:* "Then we'd better be worth it." / "He'd hate it. No fish." / "It's from Ysolde. She said it to me the night before Saltmere." · **SOLID.** The Dunmore version states its moral ("They think the coin is the loyalty"); the waiting version is standard.

**86. Dunmore and Garran clean their kit** (`dunmore-garran`) — `recruits.js:302-309` · *Lines:* "He said the Guard never asked who the king was. Only where." / "Your father was right. It's the worst thing anyone ever said about us." · **STANDARD.**

*Covered:* **heir** `company.js:124-132` (s2+, pri 7).

### s2: the vale road

**87. The Spine checkpoint** — `march.js:197-203`; rubbing `progress.js:249-250` · *Lines:* "Four for a coffin. He charged the dead to go home." / "Somebody painted over a right and called it a toll." · **STANDARD.** Vantry again, by evidence.

**88. The gibbet and the Mercy** — `march.js:207-215`; sword `progress.js:260-263` · *Carrier:* a signed board on a hanged man. · *Lines:* "FOR THREE HENS TAKEN AT ASHBY. VEYR HAS PAID. S." / "Laws change. Smiths don't." · **STANDARD.** Seraphine is met as an initial before she is met as a face. Garran's gloss (`:212`) explains the board.

**89. The old stone; Ashby** — `march.js:217-221`, `:223-230`; cloak `progress.js:251-254` · *Lines:* "The sheep use it for scratching. That's the only treaty that's held." / "\"Veyr fired it.\" \"Lightning.\" Both were there." / "Across the lane a widow hangs her husband's coat out for whoever needs it." · **SOLID.** Tamsin's mile-stone lecture is the weaker of the two versions of the stone.

**90. Petra Voss** — `bands.js:149-163`; last night `rooms.js:1041-1042` · *Lines:* "Our side hangs us. That makes you our side, at the right price." / "Paid, fought, and still alive. The first two happen to deserters all the time. The third one never does." · **SOLID.**

**91. The Thursday girl** — `march.js:166-171` — listed under scene 41; **STANDARD** on its own.

### Chapter 3: Crownfall

*Covered:* **the parley** `vale.js:15-30`. Not played in this build: the chapter's own intro and win in `rules/campaign.js:322-340` (see Surprises).

**92. The upper folds; the river** — `vale.js:137-140` (if Corlis warned), `:55-60` · *Lines:* "...The upper folds." / "River's the colour of milk. That's snow coming down off the Spine. By noon you'll not wade that ford." · **STANDARD** for Corlis's three words: Garran is standing there, and nobody says anything.

**93. Doors in the vale** — `rules/campaign.js:299-302` · *Lines:* "Paid in good coin, too. That's what frightens me." / "Take it. It wants using." / "Garran goes very quiet." · **SOLID.** The deserter's line (`:301`) is a character sheet for Seraphine and a plot note for Morvane.

**94. Through her guard** — quote `rules/campaign.js:311`; talk `vale.js:33-40` · *Lines:* "I was raised to believe I was the only one. Don't make me wrong." / "I am looking at it. Half of it is mine." / "I came through your guard to say it." · **SOLID.**

**95. The battle's end, three ways** — `vale.js:74-89`; farms `:68-70`; `game.js:241` · *Lines:* "You fight like someone who has never had a choice about it." / "I had one. I made it at the fords." / "You held. That is all you did, and it was enough. Fall back!" · **SOLID.** In the parley ending Seraphine explains her own gesture: "Not because you've beaten me. Because you came through my guard to talk instead of to kill."

*Covered:* **the evening** (parley ending) `vale.js:93-106`.

**96. The letter** (held ending) — `vale.js:107-113` · *Present:* Tamsin reading, Garran, Wren. Seraphine is absent. · *Lines:* "Find the regalia before he does, sister. Or before I must. S." / "Then you were both carrying one." · **SOLID.** Wren's last line is standard. The rest is the evening scene's facts read out by a third person.

**97. The stretcher** (fell ending) — `vale.js:114-123` · *Lines:* "I put my sister on a stretcher." / "You didn't know." / "I knew. Tamsin showed me her hand before it started." / "Next time I'll talk first, Garran. Whatever it costs." · **SOLID.** The first four lines are standard. Then an officer recites three plot facts in one quoted paragraph (`:120`).

**98. Nine shepherds** (`folds`, major) — `vale.js:142-147` via `company.js:414` · *Lines:* "...You didn't have to go and count." / "I did." · **SOLID.** He goes and counts, which is the scene. His last line then lists the rule, the cost and the new rule.

### s3: the last night

**99. The vale, after** — gibbet `march.js:214`; Ashby `:226-228`; chain `:202`; the head `game.js:232-233` · *Lines:* "Someone from Ashby has buried the Veyrian at its foot, under a stone with nothing written on it." · **SOLID.**

**100. Agnet Fane** (camp `odile`, major, pri 10) — `company.js:406-412` · *Present:* Garran, Ansel; Wren asleep. · *Wants:* Garran wants to be blamed. · *Lines:* "Twelve years I thought I'd carried the only one out. I was proud of it, Brother. God help me, I was proud." / "Neither of you was wrong that night, Garran. You were both just busy." · **SOLID.** "Proud" is a true and ugly word. But Ansel hands down a verdict, and it says aloud what "Then you let me go. Thank you, Sir Garran." had left unsaid.

**101. Two of you** (camp `veyr`) — `company.js:415-425` · *Lines:* "She paid for every sheep. I'd rather Veyr stole them. Then I'd know what it wanted." / "She hangs looters. I'd have been hanged twice before I was twenty." / "Or a sister." / "...Or that. God help us. Two of you." · **STANDARD.** Each companion meets the princess through their own trade.

**102. Jem's hearing** — `march.js:81-96` · *Present:* the ring, Dav, Ellin, Jem, Wren. · *Wants:* Dav wants a queen's word; Wren wants a ruling that holds when she is gone. · *Carrier:* the watch on the fords; hands going up. · *Lines:* "\"You're the queen now, they say,\" says Dav Coldwell. \"Say which, and it's said.\"" / "If I say it because of my mother, it holds till I'm out of sight. Jem. Who keeps the watch on the fords when we've gone?" / "The goat is going." / "Ellin's goes up last, and slowest, and stays up." · **SOLID.** The ruling is evidence and the hands rhyme with scene 8. But Wren states the theme in her first sentence, and the act's second hearing is arrival text, not a scene in the ring.

**103. Goodbyes on the green** — Ansel `rooms.js:895-896`; Maud `:905-906`; Tamsin `:917`; Corlis `:925-926`; Nan's door `:994-995`; Odile `:942-943`; Dunmore `:949-950`; Kit `:934`; Cobb `:960`; Jory's forager `:1003`; Ide `:1033-1034`; Marta `:1037-1038`; the Hollow Folk child `:1045-1046`; Hessa `:866`; the children `:1057`; the hall `:1082`; the cairn `:1105` · *Lines:* "The seal was keeping the hall for an heir. I have decided, on its behalf, that the heir is whoever is hungry." / "She said she's heard about capitals." / "Old Nan Ebbe's door is shut, and her shawl is hung on it, the right way round." / "Everybody wants to be the company. Nobody wants to be the gate." · **STANDARD.** Every earlier kindness comes back as a person standing on the green; Nan's shawl is the act's one death and nobody makes a speech. Dunmore's "I'd like to have been missed somewhere" says its feeling outright.

*Covered:* **the clasp** `rooms.js:761-784`; **the gate** (FAREWELL) `rooms.js:805-826`.

**104. At the gate, the parts not covered** — reed-cutter `rooms.js:808-809`; the sister lines `:800-804`; Garran lost (classic) `:812-815`; the latch `:824` · *Lines:* "\"It is up. Have you the question yet?\"" / "Not yet." / "There is a snare-wire in Wren's pocket, coiled small." / "When the company is out of sight, she goes back and leaves it on the latch." · **STANDARD.** Hessa's latch is the last image of the act and it is exact.

---

## 2. Vantry

Every line he speaks:

| Source | Line |
|---|---|
| `rules/campaign.js:261` (intro) | "What my collectors do on the road is the reason the road wants a king. That is all a crown is, girl: somebody who can be held to a promise." |
| `rules/campaign.js:242` (boss quote, when fought) | "Feel the weight of it! Twelve years of walls held and roads kept. That is what a crown weighs." |

That is all. He has no line when he falls; the win text goes to the crown, then to Tamsin (`:267-270`).

**Judgement: in his own mouth, a mouthpiece.** Both lines are definitions of a crown. He asks Wren for nothing, offers nothing, and loses nothing on screen. Tamsin has to tell us he is sincere ("He believes it").

**Around him, he is a person, and a specific one.** The evidence is all second-hand and all good:

- He charges the dead: "Four for a coffin." (`march.js:199-200`)
- He painted a toll over a right (`march.js:201`).
- His own books say Hollowmarch paid twice (`rooms.js:1026`, `:1074`).
- His gate-stone is misspelt, by a mason paid in the new coin (`siege.js:30`).
- His men are loyal for two tiles (`rules/campaign.js:242` `pays: 2`; `siege.js:25`).
- He orders the rolls burned, and his clerk cannot do it (`siege.js:40`).
- His reeve was notched and given dinner (`rooms.js:875`), and afterwards asks for a job (`:873`).
- Maud's epitaph: "Vantry never once wondered which his was." (`company.js:131`)
- Hob half agrees with him (`rooms.js:1053`), and so did Odo's plum-wall speech (`rooms.js:1070-1071`).

So the want exists: to be the man the road can hold to a promise, while keeping two sets of books. The game never lets him act on it in front of us. Odo, who has the same argument, is more of a person in Maud's three lines than Vantry is in his own two.

---

## 3. The companions' arcs in Act I

| | Want | Scenes that carry it | A STANDARD scene? |
|---|---|---|---|
| **Maud** | The march kept whole, and its costs said aloud. Under it: her mother's house. | Tally post `rooms.js:1065-1071`; loaf `company.js:60-65`; "with me" `:109-115`; Jory's cost `:325-331`; burned `:299-306`; blankets `march.js:61-72`; burying Lasker `company.js:265-267`; the wheel `:278-286`; the queen of ash `:287-291`; the fiddler's tune `rooms.js:593-594`; bread for a siege `rooms.js:905-906`. (*heir* is covered.) | **Yes, several.** Blankets, the wheel and the tally post. She is the act's best-served companion. |
| **Ansel** | Unknown by design. In practice: to learn whether asking is a sin, and meanwhile to say what others will not. | The seal `rooms.js:982-985`; cliff shrine `march.js:108-110`; the other priest `march.js:118-129`; loaf `company.js:60-65`; chapel gate `:140-146`; pilgrimage `:134-139`; the carts `:360-366`; the mended `:430-472`; the seal broken `rooms.js:895-896`. (*unsaid* is covered.) | **Yes.** The two buckets, and the pilgrimage. The risk is his other job: three times he is the one who tells someone what they feel (`company.js:258`, `:365`, `:411`). |
| **Tamsin** | The record true, whoever it embarrasses. | Joining `rules/campaign.js:257`; Dunmore's coin `siege.js:51-56`; thirty-eight `company.js:74-81`; eleven, twelve `:93-99`; Ysolde `:116-122`; pilgrimage `:134-139`; "write down that I was frightened" `:493-498`; the wheel `lockhouse.js:128-139`; Odile `recruits.js:245-253`; the tally post `rooms.js:917-922`. | **Yes** (eleven/twelve; frightened), all at camp. **Her joining is WEAK** (one line of name, rank and plot), and on the field she is the lore's voice (`rules/campaign.js:270`, `game.js:306-309`). |
| **Corlis** | To belong; to undo one afternoon at the mill. | Joining `rules/campaign.js:258-259`; what it takes to start `company.js:100-108`; the mill `march.js:144-146`; the wheel `company.js:278-286`; Lasker `:260-268`; across the field `:270-277`; cards `:87-92`, `:287-291`; Nan's eggs `march.js:75` and fence `rooms.js:931`; the riders `vale.js:133-146`; "Carry it" `rooms.js:925-926`. | **Yes, several.** The mill and the wheel are a complete two-scene arc. **The joining itself is two lines in a crowded box**; the camp scene `start` is where it lands, and that scene quotes the line back. |

Others who join: **Maud and Ansel** in one line of the hearing (`rooms.js:837`), which is right for people who were always there. **Kit** (SOLID, scene 52), **Odile** (SOLID, 53), **Bryony** (STANDARD at camp, 54), **Dunmore** (STANDARD, 67 and 70), **Tolley** (STANDARD, 49).

---

## 4. The scenes most worth rebuilding

Honest preface: outside the spine the weak scenes are few, and every one of them is a battle's opening or closing text in `rules/campaign.js` or `vale.js`. The camp, the green and the road hold up; most of that material is at or near the standard. The list below is ranked by how much a rebuild would gain, not by how bad the text is.

**1. Before Greywater's gate** — `rules/campaign.js:256-264` with `siege.js:22-25`, `:43`
- *Weak:* briefing as dialogue (Tamsin's self-introduction, four tactical hints); the theme stated aloud (`:263`); two joinings and the villain's only scene in one box.
- *Must keep doing:* put Tamsin and Corlis in the company before the battle; point at the sluice, Dunmore, the paid soldiers and the counting-house; give Vantry his position.
- *Must not break:* "Fight beside us today, and you're not a turncoat. You're from Hollowmarch." is quoted back at `company.js:102`, and `game.js:743` splices the siege lines after a Wren line matching `from Hollowmarch`. Corlis rode with Brask and held the horses at the mill (`march.js:144`, `vale.js:133`); Maud has seen him at the mill alehouse (`company.js:89`). Tamsin is Third Lamp. The crown is melted coin with the old kings' faces inside. STORY.md allows the theme question aloud once in Act I, and names this as the place.

**2. The crown splits; Vantry's silence** — `rules/campaign.js:267-270`
- *Weak:* a lecture between the act's best image and its biggest scene; the antagonist has no last line.
- *Must keep doing:* establish that the regalia are a key, that the Throne Below exists, and that the pages are torn out, before the confession and the herald.
- *Must not break:* six kings' faces, stamped inside; "The real crown isn't a crown. It's a key."; the confession lines `:271-273` and the herald `:274` are the deconstruction's business, not this scene's. Vantry is felled or his keep held (`:227`); the game does not say he dies.

**3. The fords, after** — `rules/campaign.js:203-207` (and its echo `march.js:50-51`)
- *Weak:* Odo's dying words are the next quest marker; the reveal is announced.
- *Must keep doing:* point south to Greywater and Vantry's new coin; show Garran trying to tell her and failing.
- *Must not break:* "Then tell me on the road."; Ansel's "You said that about the fords" (`company.js:70`) needs Garran to have tried here; the strongbox line (`game.js:239`) already carries the coin clue, so Odo need not.

**4. Crownfall's two other endings** — `vale.js:107-123`
- *Weak:* in two of three endings the sisters' facts arrive by letter or by an officer reciting them; a big moment in a small box.
- *Must keep doing:* give every ending the same four facts.
- *Must not break:* Agnet Fane, their mother's lady; the back stair and "I thought it was her own"; "Find the regalia before he does, sister. Or before I must."; "well struck"; "Then you were both carrying one."; "Next time I'll talk first" (echoed at `rooms.js:803`); the letter Wren carries (`rooms.js:802`); `flags.crownfallHow`.

**5. Jem's hearing** — `march.js:89-96`
- *Weak:* the theme stated by the protagonist; the act's bookend scene delivered as arrival text.
- *Must keep doing:* show Wren refusing to rule as a queen and ruling as a neighbour.
- *Must not break:* Jem keeps the watch (Dunmore, `rooms.js:949`, depends on it); "Does the green agree?"; Dav's hand first, Ellin's last; "The goat is going."; "at the thaw".

**6. Agnet Fane at camp** — `company.js:406-412`
- *Weak:* a verdict ("Neither of you was wrong"), and a second telling of the back stair.
- *Must keep doing:* give Garran one private reaction to learning there were two.
- *Must not break:* the name Agnet Fane; "I was proud"; Wren asleep; it is the act's last camp (pri 10).

**7. The fords, before** — `rules/campaign.js:197-199`
- *Weak:* the near-slip and "What?" / "Nothing."; a tutorial as Garran's speech. Small: three lines in a sound scene.
- *Must not break:* Wren gives the orders; "If you fall, we all do" is the commander rule.

**8. Nine shepherds, last line only** — `vale.js:146`
- *Weak:* Garran states the lesson after the scene has already shown it.
- *Must not break:* nine; he rode up alone; "When you say riders, this company rides" is what changes between the two men.

Not on the list, deliberately: `close` (`company.js:253-259`) is WEAK but small and optional; the Ferrier's speech and Hob's speech state positions, but in voices that earn them.

---

## 5. The two checks

### (a) "Father", spoken by or to Wren about Garran, before the spring

**Exactly one occurrence.**

- `rules/campaign.js:272` — `['wren', '...I know. I\'ve known since I was ten. You never once let me call you father.']`

The spring itself: `endings.js:219` "Father, then. Pass the bread." and the classic variant `endings.js:225` "...Father. I should have said it on the road." (a stale duplicate of the epilogue sits at `rules/campaign.js:2451`).

Other uses of the word in Wren's hearing, none about Garran:

| Source | Line | About |
|---|---|---|
| `rules/campaign.js:150` | "Five years old and she has her father's nerve." (Ysolde to Garran; Wren asleep) | Aldren |
| `rules/campaign.js:197` | "(quietly) She gives orders the way her father did." (Garran; Wren answers "What?") | Aldren |
| `vale.js:109` | "My father's Chancellor did." (Seraphine's letter, read by Tamsin) | the king of Veyr |
| `rules/campaign.js:333` | "My father's Chancellor means to put me in it." (not played in this build) | the king of Veyr |
| `rules/campaign.js:1301`, `:2375` | "Your father said that too." / "Your father wanted a king who deserved it." (Garran to Wren, Act III data under the old chapter ids) | Aldren |
| `rooms.js:878`; `explore.js:173`; `recruits.js:65`, `:112`, `:306-307` | Dav's father, Maud's father's hat, Dunmore's father | not Wren's |

So the word is heard in Act I's first battle (`:197`), from Garran, about the king. The rule "Wren never calls Garran father before the spring" is broken once only, at `:272`.

### (b) Seraphine's glove and her hand

**"Glove" appears once in the whole codebase:**

- `vale.js:94` — "Evening, at the fallen head of Crownfall. Seraphine comes alone, without her glove."

**Every mention of her hand or its mark:**

- `vale.js:25` — `['tamsin', 'Wren. Look at her hand.']`
- `vale.js:26` — "A silver mark on the back of the princess's left hand. The same as the one on Wren's."
- `vale.js:27` — "Whatever you think you see, don't. Not here, in front of my soldiers." (no hand named)
- `vale.js:118` — "I knew. Tamsin showed me her hand before it started." (fell ending)
- `rules/campaign.js:327-328` — "Wren... look at her left hand." / "A silver mark, the same as the one on Wren's." (not played in this build)
- Act II, for reference: `capital.js:156` and `progress.js:53`, "an impostor with a painted hand".

**Answer.** At the parley she is not said to be gloved, and the mark is plainly visible at noon. The evening's "without her glove" therefore pays off a glove the text never put on her. Nothing in the evening scene refers to her hand again. The deconstruction's question (3.3) stands exactly as it put it.

---

## 6. Threads planted

**The secret and the night of Saltmere**
- A paper with a dead queen's seal — `rules/campaign.js:120`
- Two cradles, one empty — `rules/campaign.js:151`
- Ysolde held the street — `rules/campaign.js:155`; `company.js:119`, `:399`
- The silver mark, rubbed before speaking — `rooms.js:976`; a ship with violet sails asking after it — `rules/campaign.js:224`; the pedlar's song — `company.js:126`
- "asked my name, and I didn't know what to tell them" — `explore.js:165`; her name down the well — `rooms.js:368`
- The landing under the cliff, and "thank you like it hurt him" — `recruits.js:259-262`
- "It was the ninth"; Thale signed the twelfth — `march.js:152`; `progress.js:247-248`
- A royal-weave cloak left by an old man in court shoes — `progress.js:251-254`
- Agnet Fane on the back stair — `vale.js:98-99`; "a door that opens both ways" — `vale.js:102`; "Especially me." — `vale.js:104`

**Objects**
- Garran's step — `rooms.js:974`; `company.js:39-40`. His whetstone, unused then used — `rooms.js:974`, `:889`
- Bread: the loaf with rye on the latch — `company.js:63`; warm bread that stays warm — `rooms.js:579`; the bread throne — `rooms.js:600-601`; Maud's mother's bread — `rooms.js:905`
- The snare and the morning — `company.js:110`, `:114`; `march.js:78`; `vale.js:96-97`; `rooms.js:801`
- The sheep shears — `vale.js:23`, `:105`; `company.js:422`
- The silver knot and the grey wool knot — `rooms.js:606-607`
- A twist of reed, kept in her sleeve — `march.js:180`; `rooms.js:584`; `progress.js:80`
- The ash-grey handprint on the tally — `bands.js:109`; `progress.js:33`
- The tin badge, "a lance and a lamp"; "I took mine off the night Aldren died" — `progress.js:24`, `:205`
- The Veyrian Mercy — `progress.js:260-262`
- The Uncrowned Sovereign and the blue boat *The Honest Weight* — `march.js:192`; `progress.js:256-258`
- The wheel with forty-one teeth; the needle on thirty-nine; KEEP IT TURNING — `lockhouse.js:51`, `:60`, `:119-120`
- The clay lamp at the foot of the well — `deep.js:46`, `:59`
- Lord Aubric's seal, and the heir who is whoever is hungry — `rooms.js:984`, `:896`
- Hessa's gate, left on the latch — `rooms.js:824`
- Wisteria: on the gate, on Garran's lance, on the cairn — `march.js:45`; `rooms.js:739`, `:1105`

**Phrases**
- "The forest still counts you." — `march.js:179`; `rooms.js:608`
- "Whose leave do you march by?" — `bands.js:67`
- "the one who is answered" — `rooms.js:441-442`; `game.js:305-309`
- "Find the regalia before he does, sister. Or before I must." — `vale.js:104`, `:110`
- "Does the green agree?" — `rooms.js:832`; `march.js:93`. "Nobody sits." — `rooms.js:1013-1014`
- "the Guard never asked who the king was. Only where." — `recruits.js:306`

**Questions left open**
- What the right question is — `rooms.js:623-624`, `:808-809`
- What happened to Ansel's pilgrimage — `march.js:110`; `company.js:137`
- Which church is right about the city that asked — `march.js:110`, `:124`
- Why the march says its questions down a shaft — `march.js:108-109`
- Where Maud's mother got the tune, and what her ring was left for — `rooms.js:593-594`; `march.js:115`
- Who burned Avel — `march.js:224`. What the Concordance of Avel is — `company.js:419-421`
- The blue stones, the hand-worn rims and the benches facing in — `rooms.js:1087`, `:1091-1093`, `:383-385`; `march.js:229`
- The eagle under everything — `rooms.js:1081`, `:1096`; `march.js:157`, `:219`; `game.js:231`, `:233`; `siege.js:28`
- The star in the loom, low over a crowd — `rooms.js:415`; the Star nearer in the pool — `rooms.js:611`
- Thirty-three crossings — `vale.js:20`
- Whether Thursdays can be against the law — `march.js:166-171`
- Jem and the watch, "at the thaw" — `march.js:93`
- Corlis and Wat Lasker — `company.js:262` (picked up in Act II at `recruits.js:272-283`)
- The five children on the coast road — `bands.js:116-119`; `company.js:358`

---

## Surprises: unreachable text and contradictions

**Not played in this build**
- **The chapter's own Crownfall intro and win**, `rules/campaign.js:322-340`. `game.js:751-758` replaces both with `vale.js`. That includes "Two cradles." / "And one crown. Garran, we're going to the capital." and a stale "Act II ... is still to be written."
- The first two lines of the fords intro, `rules/campaign.js:192-193` (`game.js:781`).
- Hollowmarch's s0 arrival line, `march.js:41`, appears unreachable: the room returns its own s0 intro first (`rooms.js:849`) and the map uses a fixed line (`game.js:286`).

**Easy to miss**
- **The bread scene is `pri: 3` and not `major`** (`company.js:177`). It queues behind every major and battle-raised talk, one talk per rest. A player who camps little can reach the spring without having heard the scene its last line answers.
- `unsaid` plays at s1 only (`company.js:66`).
- The tally post's Odo lines vanish after the fords (`rooms.js:1069-1071`).

**The code disagrees with the deconstruction**
- **Wren prompts Garran; she does not stop him.** At `march.js:50` she says "Garran. You said there was something you should have told me." and he defers. A new road scene in which she interrupts him would have to sit beside that line.
- **There is already something to reread before Greywater** (deconstruction 3.2 says there is nothing): Wren's broken sentence at `company.js:111`, the mushroom ring at `explore.js:165-166`, the mark at `rooms.js:976`, and the step at `company.js:39-40`.

**Names and facts**
- **"Rook's strip"** at `rooms.js:830`, and a rook cut on the boundary stone at `rooms.js:1108`, where the family is now Coldwell. The old name survives in the hearing itself.
- The Pennant Corlis buries is **Wat Lasker** in the code (`company.js:262`), not the docs' Hew Garrow. `classic.js:41` gives Corlis six years as a Pennant; `recruits.js:272-275` has him riding with Lasker eleven or more years ago.
- Tolley's grave line, "He signed the twelfth" (`classic.js:43`), matches nothing: the twelfth was Thale's signature (`progress.js:247`).
- Tamsin says Seraphine "quoted the Concordance of Avel at me" (`company.js:419`). No scene shows it.
- Ree sleeps at the company's camp after Greywater (`company.js:94`), though she stays with her city (`game.js:455-456`).
- How Seraphine learned there were two varies: "raised to believe I was the only one" (`rules/campaign.js:311`); the Chancellor told her (`vale.js:109`, held ending); the evening names only what Agnet Fane never told her (`vale.js:98`).
- STORY.md has Garran think the bundle "was the silver"; the code says "I thought it was her own" (`vale.js:99`). The code wins.
- The camp scene about Agnet Fane still has the id `odile` (`company.js:406`), and Hamo Thatch's npc id is `oswy` (`rooms.js:868`).
