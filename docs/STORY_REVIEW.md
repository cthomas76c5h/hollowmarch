# Story review: Act I as written (2026-12-09)

A read of everything a player can hear in Act I, plus the lore it rests on:
- the scene transcript (`storybeats/README.md`, 117 scenes);
- the newer dialogue still in code (the Return, the last night, the recruits, the descent, Petra Voss, the cliff shrine);
- the prologue and the Greywater truth scene (`rules/campaign.js`);
- `STORY.md` and `CHARACTERS.md`.

It's a writer's review, not a balance or fun audit. Findings are ranked by how much they matter.

**Where to read the story itself:**
- **The script:** [storybeats/README.md](../storybeats/README.md). It's out of date; see section 9.
- **The world and the lore:** [STORY.md](STORY.md).
- **The newest scenes**, which are only in code:
  - the Return and the last night: `rooms.js`, from `HONOURS` to the end of `HOLLOW`;
  - the Hollowmarch stage scenes and the final hearing: `march.js`, lines 40–80;
  - the recruits: `recruits.js`;
  - the descent: `deep.js`.

---

## The verdict

The prose is the best thing in the game.
- **It's specific.** The rye flour on the latch. The buckle straightened by the third mile. "It was a good step."
- **It's dry.** Nobody makes a speech, and people show love by doing chores.
- **It has a real voice.** Garran, Maud, Tamsin and Corlis would be recognisable with the name tags removed.

The opening hearing is an unusually good first scene for a tactics game. It shows how the place governs itself before anyone fights. The bands each cost something, Wennick's gallows keeps the march honest, and the Crownfall parley earns the sisters' respect before the blood tie. That is all hard to do, and it's done.

The weaknesses are not in the sentences. They are in what the story argues, in who is missing from it, and in a handful of habits that have grown over fourteen passes.

---

## 1. The story is arguing one side, against its own guardrail

> **Fixed 2026-12-09.**
> - **Vantry** now argues: twelve years with no Pennant inside his walls, and a crown is "somebody who can be held to a promise". He is still answerable for Odo, and Tamsin adds "He believes it. That is the trouble with the good forgeries."
> - **Odo** makes the same case at the tally post before the fords ("the price of a quiet road").
> - **The ring has a cost:** strangers wait two winters before they may speak in it (Jory's people).
> - **Greywater's first hearing** gave the mill to the loudest family.
> - **Hob Pellam** says out loud what a king could do that a hearing can't.

**The most important finding.** STORY.md's guardrail says: *"Monarchy is not inherently evil and collective government is not inherently virtuous. The game reaches no predetermined philosophical conclusion."* Act I reaches one anyway.

**What the player sees, in order:**
1. Hollowmarch governs itself well. Its hearing gets the boundary stone exactly right, and everyone is decent about it.
2. The lord's hall is kept, but empty. "Nobody's told his seal."
3. The Hollow Folk's throne holds bread, for "whoever is hungry".
4. Greywater's tenants walk up the road to *learn how the hearing is done*, write down "Nobody sits", go home and copy it. It works.
5. Ansel breaks Lord Aubric's seal and decides "the heir is whoever is hungry".
6. The last hearing repeats the first one, with the hands going up in reverse order.
7. Vantry, the one man arguing for crowns, gets two lines: "Peasants!" and "A crown makes a king."

**The counterweights:**
- Wennick's gallows and its shut gate. Good, but one place against a dozen.
- Seraphine's "forty-one crossings", which is a real argument for institutions. It gets one scene.
- Maud's "A king would have made someone else decide", a joke at kings' expense that pretends to be balance.

**Why it matters:** the five endings are meant to be a genuine choice, with *The Asked Queen* as respectable as *The Realm Answers*. A player who has spent Act I watching the village be right and the crowned men be fools will not feel that choice. The theme question, "How do you know a king when he isn't wearing a crown?", has already been answered: you don't need one.

**Fixes, smallest first:**
- **Let the hearing fail once in Act I.** The march's way should cost someone, the way Wennick's did. The foragers are the obvious case. "Maud counts the spoons, every night, in front of us" is already there; push it. Jory's people work the harvest and the ring still won't let them stand in it.
  - Or Ellin's boy Pell. In the last hearing the green decides, Wren's argument wins, and Ellin's hand "stays up". Let that cost something later.
- **Give Vantry a real argument.** Three or four lines at the gate, or on the Spine toll board. For example: he paid his soldiers, and the Pennants didn't burn Greywater's own farms; the toll keeps the road mended; "Your march notches every claim on a post. I am the claim that keeps the others off it." He can still be wrong, and venal: a crown of melted coin is a good image of that. But he should be wrong the way Morvane will be: right about the disease. Right now he's a strawman, and Act I's only antagonist argument is the weakest one.
- **Give the tenants' copy of the hearing a flaw.** The tenant lines already contain the seed: "The ones who were owed call it something else." Let one tenant say their first hearing gave the mill to the loudest family, not the widow.
- **Give Seraphine's side a voice at home.** One Hollowmarch villager who'd *like* a king. Someone who remembers the royal road guard, or whose son was hanged by a lord with no judge above him, and says so at the last hearing.

---

## 2. Wren is the least written member of her own company

> **Fixed 2026-12-09.**
> - A private camp scene with Maud (`heir`): the pedlar's song, seven years of silence, "a good reason or a coward's".
> - A fixed wrong call: she said the north lane would keep. It didn't, and the Pasks' barn burned (Hollowmarch after Greywater).
> - The father near-miss is at the gate.

Garran has his guilt, his step and his pride. Maud has her mother, her knee and her cousin. Corlis has the mill, Hew Garrow and the boots. Wren mostly has *replies*. Her lines are crisp, correct and short: "Open the cart." "No." "Then we lose it." "Lock the gate behind us." She's a good captain, but we rarely see the person.

**What's missing:**
- **Being the heir.** She has known since she was ten. In Act I she reflects on it once ("In the capital nobody would know I can set a snare") and turns down the crown at the last hearing. There is no private scene, at camp or alone, where we learn what she *thinks* about it. Is she afraid of it, angry about it, tempted by it?
- **Something she wants that isn't duty.** STORY.md's answer is calling Garran *father*, saved for the epilogue. But Act I barely builds toward it. The step, the buckle and "Not five" are about protection, not about the word. One beat is needed where she nearly says it and doesn't.
- **A flaw that costs her.** Her flaw on paper is "stubborn, quietly unsure of herself". In the script she's never wrong. Things go wrong only through the player's choices (the burned village, driving Carrow off). Give her one call that's hers, in a fixed scene, that turns out badly.

**Fix:** two or three scenes, not a rewrite.
1. A camp scene with Maud or Ansel after Greywater, where Wren says out loud what knowing has been like. The best moment is after "You never once let me call you father."
2. A small beat where she almost uses the word *father*. The road, the buckle and the farewell are all candidates. The farewell already has the best setup: "I carried you out so you could choose." The choice could be the word, held back.
3. Make one of her *fixed* lines wrong. "Let them" at four broken camps is close, and Garran answers it, but nothing follows.

---

## 3. The antagonists of Act I barely speak

> **Fixed 2026-12-09:** Vantry and Odo, as in section 1.

| Antagonist | What the player hears |
|---|---|
| Rhosk (prologue) | one boss quote |
| Odo Brask (chapter 1) | a dying line about Vantry's coin |
| Vantry (chapter 2) | "Peasants!" and "A crown makes a king" |
| The Ferrier | three good lines, the best villain writing in Act I |
| Seraphine (chapter 3) | a full scene; not really an antagonist |
| Morvane (offstage) | reported by Seraphine |

STORY.md's own rule is that *every antagonist has a distinct answer to "what makes a sovereign"*. Act I meets it only with Vantry, and only as an image (the coin crown), never as an argument. Odo is a name on a tally post. The game spends real craft on Jory Pask, Ide Carrow, Marta Quell and Bram Tolley. These minor enemies all have reasons, and that's why the bands work. The chapter bosses get less than the bandits do.

**Fix:**
- Vantry, as in section 1.
- One Odo moment before the fords: a notch on the tally post, a demand, a line. Then "That's what Odo said about us" pays off something the player actually heard.

---

## 4. Lore holes and contradictions

> **Fixed 2026-12-09.** Edric: canon 7 in STORY.md (the coronation rite is the question; the Star isn't needed to ask a king, only to ask the realm). The Star is now *returning*, in the prologue and both docs. Morvane: Seraphine's "for power" is her reading, and his sincerity is the truth. Garran: "never served another king". Mirren Fane is settled. Garran's head count: "The last time I counted heads after a fight was Saltmere." Ansel names the two churches and his pilgrimage at the cliff shrine (canon 8). Thale's "a century early" became "years before the Star".

**Fix these before Act II depends on them.**

1. **Edric and the 109-year Star.** The Star returns every 109 years (canon 4). Edric "was asked by the Throne and would not sit"; he was Aldren's *elder brother*, and Aldren died twelve years ago. The last Star was 109 years ago, before Edric could have been born or old enough to rule. So when was Edric asked? Either he was asked *out of season*, which means out-of-season asking isn't always a catastrophe and that needs saying, or the timeline is broken. The Act II table also has Thale stopping Aldren "a century early", so the canon knows about the gap but never closes it.
2. **"A new star begins to brighten."** The prologue and the premise call the King's Star *new*. It's a 109-year return that "the old songs" name, and the College tracks history for a living. Tamsin should have *predicted* it. Say "the King's Star has come back", and let it be a known, dreaded return. That also gives the College a reason to have been watching for twelve years.
3. **Morvane has two motives.** In the Act III outline he hid the safe way to ask for twenty years "because if everyone is asked, nobody gets to be the one asking": power. In the approved canon, he sincerely wants to end the cycle ("Will you accept one peace?"), right about the disease and wrong about the cure. These are different men. The approved version is the better one, so the outline line should go or be reconciled.
4. **"Sir Garran Vale never wore his colours again"** (the prologue's win text). His character brief and sprite wear the old Royal Guard plate and tabard with the worn Star. Either change the line ("never served under them again") or the costume.
5. **Mirren Fane is still marked "proposed, for the author to confirm"** (STORY.md). She's in the shipped dialogue in all three Crownfall endings. Confirm her, or rename her before more lines depend on the name.
6. **Garran's "Everyone walked home": "It's the first time in twelve years it hasn't [surprised me]."** He has spent those twelve years as a hedge-knight in a quiet march, not in battles where people died. The line implies a war career he didn't have. Make it "since Saltmere".
7. **Ansel's church.** He is "a priest of the Church of the Star who walked out of a pilgrimage no one else came back from". The two churches split over whether the Star *punished* or *heard* the old city. Neither fact is touched in Act I, even at the cliff shrine, where Ansel explains the shaft rite. Not a contradiction, just a missed seed, and he is the obvious person to carry the punished/heard split into Act II.

---

## 5. Habits that have become tics

> **Done 2026-12-09.**
> - About 30 of the narrator's "Nobody"s are rewritten. The ones that carry a moment stay ("Nobody asks who should go", "Nobody bows", the bell).
> - Goats are kept only for Tobin and the shrine. Ashby's prize is a cheese, Marta's carts carry geese, and Odile names the lichen after Old Nan.
> - Four of the six "strokes and crosses" are now described in other ways.
> - **Gold joints (2026-12-09)** now appear in only three places, the ones that teach the player what gold means: the Sunken Hand (first sight), the city gate (the reveal) and Tamsin's deduction about the sluice. Elsewhere, old work is dated by other signs: stone laid without mortar (the city from afar, the sluice), joints too tight for a knife (the cliff shrine), iron with no rust (the city's wheel), a harp cut from a single block.
> - **", the way" similes** are cut from 17 to 9. The ones kept each tell you something about the march: Carrow's nod, the goat and the reeve, Garran's step, hearing day, the wisteria on the lance, the lamplighter's hat, the Ferrier's children.

These counts come from the dialogue and narration in the code.

| Habit | Count | Example |
|---|---|---|
| "Nobody …" | **86** | "Nobody bows." "Nobody sits." "Nobody helps him. He does not ask." "Nobody says why. You just don't." |
| goats | **41** | Tobin's goat, Ashby's prize goat, Marta's goat, the shrine goat, the lichen named after the goat, "the goat is not a war-goat", "The goat is going." |
| gold in the joints (gold-seamed, seamed with gold) | 16 | sluice, Sunken Hand, city, weir, wheel, cliff-shrine floor, harp |
| ", the way …" similes | 17 | "the way the Point counts a catch", "the way one captain nods to another", "the way a flag comes down" |
| "a number in strokes and crosses" | 6 | the hall, the mill, Wennick's bell-post, Hob's whetstone… |

Each one is good once. Together they make the narrator predictable:
- **"Nobody X"** is the narrator's deadpan. At 86 it is the house style, and it weakens the moments that need it ("Nobody answers" at the last hearing).
- **The goat** started as a running joke and has become the default way to end a scene.
- **Gold joints and strokes-and-crosses numbers** are now *labels*. The thirteenth pass layered evidence into the village. With the same phrase on every stone, the player stops noticing and starts ticking off. Real archaeology looks different every time.

**Fix:** a polishing pass.
- Cut "Nobody" by half, keeping the ones that land.
- Retire the goat everywhere except Tobin's and the shrine goat. The shrine goat is a real discovery, and Tobin's is the original joke.
- Describe imperial work differently each time: tool marks, a weight standard, a drain gradient, a mason's mark, a reused inscription upside down. DIRECTION.md already rules that gold joints mean Well-City work. The code follows the rule: the sluice is "older than the sea wall". So the problem isn't accuracy. It's that one phrase does all of the dating, and a player hears it sixteen times.

---

## 6. Whimsy is creeping over the melancholy

> **Fixed 2026-12-09.**
> - Old Nan Ebbe dies two nights before the last night. Her shawl hangs on her shut door, "the right way round".
> - Dunmore's last-night line: "I'd like to have been missed somewhere."

The narrative principles call Hollowmarch *"a melancholy military fantasy"*. Act I has darkness: the Ferrier's cage-cart, the gallows, the burned village, the carts with children, Hew Garrow. But the newer passes added mostly charm:
- the jug that declines to be taken;
- Odile's lichen named after the goat;
- Kit's four hats;
- the honey in thimbles;
- "Somebody passes the butter";
- the child who is a stone;
- Hob's "They called it Tuesday";
- Ansel's peas.

Nearly every NPC now ends on a punchline. Each joke is good; the *ratio* is the problem. Comedy works in this script when it sits next to grief ("The dead have better manners about bread"). The Return and the last night have almost no grief left in them unless classic mode built a cairn.

**Fix:** for every new warm scene, one that leaves a mark.
- Not everyone the company was kind to should be on the green at the last night. Someone who should be there isn't, and no one says why.
- Let one recruit's home line be sad. Dunmore is the natural one: eleven years at Greywater without knowing a soul.

---

## 7. The cast's balance

> **Fixed 2026-12-09.**
> - Maud hands the oak door to Ansel and the blue stones to Hessa.
> - Ansel gets a scene with no answer (`pilgrimage`: "I don't know how to say it so that it's true").
> - Tamsin explains "the one who is answered" once. Whichever of the plate and Crownfall's crown comes second, she *recognises* the word there.
> - Seraphine is at the gate (from the earlier fix).

- **Maud is overloaded.** She explains the Point, the sluice, the Hollow Folk crossing, the shrine rule, the oak door, the blue stones and Jory Pask, and she carries most of the camp comedy. "Maud knows every family" is a good trait, but it's turning her into the march's encyclopedia. Hand some of it to Tobin, Old Nan or the recruits.
- **Ansel is an aphorism machine.** "All blood is borrowed." "A chapel is wherever there's someone to mend the gate." "Nobody comes to me when they're well…" Each line is lovely, and together they make him a wise man without an inside. The character brief gives him a mystery (the pilgrimage) and the bible gives him a doctrine (the Star churches). Act I uses neither. Give him one scene where he *doesn't* know what to say.
- **Tamsin's best material is front-loaded.** She is superb at Greywater and in camp, then becomes the lore-reader: the plate, the boat, the mile-stone, the crown word. She explains "the one who is answered" twice, almost word for word ("built backwards, passive" at Crownfall; "built wrong for king, it's passive" at the lamp-house). The second time should be *recognition* ("That word again"), not a second lecture.
- **Corlis is the best arc in Act I.** The mill, the wheel, Hew Garrow, Maud burying him "anyway", the boots, Nan's eggs. Protect it.
- **Seraphine is absent from the ending.** She dominates chapter 3 and then isn't mentioned at the last night: not by Wren, not in the gathered list, not by the village. Under the parley ending, Seraphine asked what a march eats in winter; that should echo at the gate (Wren noticing turnips, a snare she never got to show). The "or a sister" thread goes quiet just as the act closes.

---

## 8. Unwritten beats the act is begging for

> **Fixed 2026-12-09** in `rooms.js` `FAREWELL`. All four are written. The reed-cutter at the edge of the wood asks "Have you the question yet?" (if the court was found). One line for Seraphine, by how Crownfall ended. Garran names the last command and Wren gives the reason for the capital. And the near-miss: "She nearly says another word to him then. She says 'Garran' instead. He hears both." If Garran has fallen (classic mode), Wren carries the last command herself.

1. **The last command at the gate.** The act ends with Wren taking "the road to the capital". The one thing everyone knows about the dead king is that he said: "Do not let the Crown return to the capital." Nobody mentions it. That's the strongest dramatic irony in Act I, and it's left on the table. Garran is the one to notice: one line, or a look.
2. **Why the capital?** The farewell doesn't say what the company is going to do there. The archive campaign has it ("Two cradles." / "And one crown. Garran, we're going to the capital."). The open-world version drops it. One sentence of purpose at the last night would do.
3. **The father beat** (section 2).
4. **The NOT YET door** is a good hook, but nothing in Act I's ending points back to it. One line in the last night could close the loop with the Hollow Folk, who the bible says must "bear on the final choice". For example, the Hollow Folk child at the gate, or the reed-cutter's "right question".

---

## 9. Housekeeping

> **Done 2026-12-09.**
> - The transcript is regenerated from the current code. It now has Mirren, the gate, `heir` and `pilgrimage`, and Vantry's name tag, which was only ever a transcript bug: the game itself reads the cast list.
> - `tools/storybeats.py` can now run without a dev server, through a Playwright route that serves the folder from disk.
> - Still missing from the transcript: the descent, the recruits and the honours.

- **The transcript is stale.**
  - [storybeats/README.md](../storybeats/README.md) still says **Odile Fane** (renamed Mirren in the thirteenth pass).
  - Its three return-home scenes (07, 45, 78) are empty.
  - "Endings and epilogue" counts 0.
  - It lacks the descent, the honours, the last night, the recruits and Petra Voss.

  Regenerate it with `tools/storybeats.py`, adding scenes for the newer content, before anyone else reads the story from it.
- **Vantry's name tag is broken.** The transcript shows his speaker as lowercase `vantry`. The speaker table in `campfire.js` has no entry for him, so the raw key is probably what shows in game too.
- **STORY.md has superseded material** (the Act II/III chapter tables, Crake, Kestrel) that is flagged but still long. Fine for now; it'll need pruning when story work resumes.

---

## What to keep exactly as it is

Garran's step. The hearing. "It was the ninth." "The forest still counts you." "I carried you out so you could choose." Hessa leaving the gate on the latch. Corlis and Maud burying Hew Garrow. Wennick's gallows. The Ferrier's "what nobody bothered to count". The gibbet signed *S*. "Who cuts your hair?" The stone cat. The drowned bell, never explained. "It was the rest of the family silver, Garran."

## Suggested order of work (when story work resumes)

1. Section 4's lore fixes. They are cheap, and Act II builds on them.
2. Section 8's missing beats: the last command at the gate, the purpose of the capital, Seraphine at the farewell, the father beat. These are a few lines each, at the act's climax.
3. Vantry, and one failure of the hearing (section 1). This is the thematic fix.
4. Wren's private scene (section 2).
5. The tic pass (section 5) and the grief-to-charm ratio (section 6), together.
6. Regenerate the transcript.
