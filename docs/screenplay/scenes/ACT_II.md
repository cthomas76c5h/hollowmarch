# Act II scene inventory: *Inheritance*

Exploratory, not canon. Read from the code on 2026-12-11; the code wins over this file. Method and standard: [../DECONSTRUCTION.md](../DECONSTRUCTION.md), sections 2 and 3.

**Scope.** From the first milestone past Hollowmarch's gate to Seraphine out of the Square, plus the camp scene that follows it. Three things about that scope differ from the docs:

- The game's own title card says "Act II. The Throne Below." (`game.js:974`, `rules/campaign.js:100`). *Inheritance* is the docs' name only.
- The code ends the act before the Square: "End of Act II." plays after the Throne (`game.js:857`) and the Square chapter is `act: 3` (`rules/campaign.js:809`). It is inventoried here because the brief asks for it.
- Four live Act II chapters carry no `act` field at all: `hollowway` (`campaign.js:421`), `exile` (581), `cassiel` (631), `harbour` (700). A search for `act: 2` misses them.

**Order.** The three open regions can be played in any order; the exile needs two regions' clues; the capital needs any two regions (`capital.js:28`). The list below uses Hollowwood, Cassiel, Avel, exile, capital, Square. Lines that depend on order are marked.

**Grades.** STANDARD = as good as the bread and the clasp. SOLID = works, with one thing short. WEAK = one of the section 3 weaknesses. Tally: 7 STANDARD, 40 SOLID, 14 WEAK (61 entries).

---

## 1. The spine of Act II

The plot is driven by Wren's want from Crownfall: find the regalia before Morvane does. She pursues it as a commander. Her private want, her sister, is put in her pocket at the gate (`rooms.js:801`) and is not mentioned again until the last page of the Throne.

The felt story is Garran's. He has two sentences stuck together: *I did what I was told* and *I chose her*. He believes the twelve years were an order kept. Each region puts another keeper in front of him (Ysolde on a bought gate, Thale who broke the same oath, a memorial that reads WHO GOES DOWN) until he can say the second sentence alone: "...You. That part I chose."

Underneath, the eldest asks Wren the act's question: is a name in a book the same as being someone? Seraphine asks it back at the end.

Scenes that carry it: the eldest's pot (H3), Kester on the quay (C4), Ysolde at the gate and on the mole (C8, C10), Thale's evening (E8), the memorial (P6), the oath (K3), the back street (S3), the cheese (S4).

---

## 2. Scenes in story order

### Opening

**O1. The child at the milestone** · `game.js:973-982` · **WEAK**
- Present: Wren, a Hollow Folk child. Garran, who has just said "I carried you out so you could choose", is silent.
- Wants: the child wants help for her wood. Nothing is in the way: Wren agrees in one line.
- Object: a twist of reed (never used). Unsaid: nothing — it is all said, twice in brackets.
- Lines: "The capital can wait a night." / "Men in white coats, burning what isn't counted. The Ashen Hand, they call themselves."
- Why: briefing given as dialogue. Faction, villain's name, map rules and the unlock rule arrive in seven lines, two of them parenthetical.

**O2. The green door says NOW** · `rooms.js:619-622` · **SOLID**
- Present: Wren, the reed-cutter (the court under the leaves; only if the court was found in Act I).
- Wants: the reed-cutter wants her village defended; the door that refused all of Act I now opens.
- Object: the door, its paint. Unsaid: which question. She asked "Have you the question yet?" at the gate (`rooms.js:808`) and does not ask again.
- Lines: "Under the NOT YETs, in fresh paint, one word, large: NOW." / "Home," says the reed-cutter. "Ours. The village the census forgot."
- Why: an object does the feeling, but the reed-cutter's condition ("and you have the right question") is dropped without a line.

### The Hollowwood

**H1. Arrival at the forty-seventh village** · `hollowfolk.js:49-61` · **SOLID**
- Present: Wren, Maud, Rook.
- Wants: Rook wants the one with the mark; she has come a night early. Maud wants the count to be right.
- Object: the census number. Unsaid: what Wren thinks of being expected.
- Lines: "The elders said you'd come when the Star got bright. They didn't say tonight." / "I know every one. This would make forty-seven."
- Why: answers come as evidence (Maud's forty-six), then Wren closes with the act's formula line, "Then we have a night. Show us the village."

**H2. Rook's plan** · `hollowfolk.js:69-75` · **WEAK**
- Present: Rook, Wren. Wants: to explain the battle.
- Object: none. Unsaid: nothing.
- Lines: "I'll lay them false trails tonight. It won't stop them. It'll make them late." / "I was born under these trees."
- Why: briefing given as dialogue ("A tile of wood a turn of the sun" is a rule in costume).

**H3. The eldest's pot** · `hollowfolk.js:77-100` · **STANDARD**
- Present: the eldest, Wren.
- Wants: Wren wants the eldest to mind being left off the rolls. The eldest wants her pot back, and to see whether the girl can laugh.
- Object: the cord of knots; the pot. Unsaid: Wren's own name in a book. "Wren looks at the cords for a while."
- Lines: "You thought I would tell you something important. My sister has my pot. I consider that important." / "If a man you've never met writes your name in a book, child, are you more yourself than you were yesterday?" / "And if he rubs it out?" / "Come along," says the eldest. "You can help me look for that pot."
- Why: all five qualities. The region's question is asked as a question and then refused in favour of a pot. Paid after the fire: "She is carrying a pot. Neither of them mentions it." (`:79`)

**H4. The pedlar from home** · `hollowfolk.js:102-126` · **SOLID**
- Present: the pedlar, Wren, Rook.
- Wants: Wren wants her own buckle; the pedlar wants six coin for it.
- Object: the buckle (Garran straightened it in Act I, `company.js:55`), the umbrella. Unsaid: how he got here.
- Lines: "I sell things people have lost." / "Mostly where people lose them." / "Then you know its quality." / "It remembers the rain."
- Why: the joke beside the weight, well made. Short of standard because nothing in it costs anyone anything.

**H5. The head counter and the two silver knots** · `hollowfolk.js:132-144` · **SOLID**
- Present: the head counter, Wren.
- Wants: the counter will not leave her count; Wren wants to know what they refuse to count.
- Object: the cords; two silver knots on the cord for seventeen years ago. Unsaid: that the worn one is Wren and the other is her sister.
- Lines: "A count that walks out on its houses isn't a count." / "Ask the others. They've had a long time to wonder." / "One is worn smooth. Nobody touches the other."
- Why: the knots are standard-level. The speech before them explains the Answerer strand in one long line.

**H6. The stone, the child, the smith, the ditch-keeper** · `hollowfolk.js:127-131, 145-164` · **SOLID**
- Present: Rook, Tamsin, villagers.
- Wants: small ones. The ditch-keeper's lines are a battle find (`:127-131`, briefing).
- Object: the mile-stone facing the wrong way; hatchets in a row. Unsaid: why the Folk ask leave.
- Lines: "Asking leave. Everyone does. It was here before we were." / "You're on our wall," she says. "On the cords, in the court. The silver one. I've touched it." / "Tomorrow the timber is the trouble."
- Why: evidence, never a verdict. The ditch-keeper is the weak one.

**H7. Ansel and Brother Wystan** · `hollowfolk.js:175-194` · **SOLID**
- Present: Ansel, Wystan Thorne, four riders (optional band b8).
- Wants: Ansel wants his old friend to go home. Wystan is afraid of the Inquisitor's question.
- Object: spiders carried out in a cap. Unsaid: what Ansel himself was taught to do.
- Lines: "Cleansed. That is the word we were given for it." / "Wystan. You used to carry spiders out of the dormitory in your cap. Go home." / "Tell him you were asked to burn a village, and you went home instead."
- Why: the spiders are the scene. It turns in three lines, so the fear never gets room, and it ends on a bracketed rule.

**H8. Dawn: Calder on the road** · `rules/campaign.js:398-407` · **SOLID**
- Present: Rook, Calder, Ansel, Wren.
- Wants: Calder wants the village gone and does not stay to watch.
- Object: the book under his arm. Unsaid: Ansel's whole past, in one line.
- Lines: "This place was never on the census: it will not be missed off it." / "I was taught by men in that coat." / "He does not stay to watch."
- Why: Ansel's line is a decline. Wren's reply is the formula: "Then we hold the brook, and we get them out, and we don't let the fire choose for us."

**H9. The houses in the fire** · `rules/campaign.js:369-381` · **SOLID**
- Present: whoever reaches each door.
- Wants: each household gives the company something on its way out.
- Object: a baby and a loom-shuttle; smoked hives. Unsaid: fear.
- Lines: "gives Wren the wrong one. They swap." / "They'll wake up somewhere else," he says. "They always have." / "THE THRONE DOES NOT CROWN. IT ASKS. Under it, in a newer hand: WE DID NOT."
- Why: the weaver and the bee-keeper are standard-level. The counters' line (`:379`) repeats H5's speech almost word for word.

**H10. After the fire: the count, the ring, Rook** · `hollowfolk.js:258-270`, `campaign.js:408-411` · **WEAK**
- Present: the elders, the counters, Tamsin, Rook, Wren (silent).
- Wants: the Folk want to pay a debt; Rook wants to come.
- Object: the iron ring; a new knot "in grey and silver". Unsaid: Wren says nothing on receiving the first of the regalia.
- Lines: "The counters stand round it and say the names they can remember, out loud, in order." / "a ring of plain iron, heavier than iron should be." / "I'm coming with you. Somebody has to tell you where the trees are."
- Why: a big moment in too small a box. The village that kept the ring from the crown for generations hands it over in one narrated sentence between a tally and a bracket.

**H11. The way under the leaves** · `rules/campaign.js:451-459`, `hollowfolk.js:287, 301-308` · **SOLID**
- Present: Rook, Wren, the Folk.
- Wants: get the Folk west; Wren doubts the wood.
- Object: a black knot. Unsaid: grief.
- Lines: "We don't stay to be counted twice." / "That's why nobody follows us through it. Stay close to me and I'll find the way." / "The steadings will take them in. They always have. Now you: where are we going?"
- Why: the black knot tied for each party lost (`hollowfolk.js:305`, a templated line) is exact. The rest is function.

**L. The letters home** · `hollowfolk.js:312-319`, `morna.js:333-343`, `charter.js:271-278`, `exile.js:276-283`, `capital.js:253-258` · **SOLID**
- Present: Wren alone, writing to Hessa. One after each region.
- Wants: to tell home what happened without frightening it.
- Object: what each is written on (cord-paper, a hiring-chit, a ferry ticket, a Regent's proclamation); the gate. Unsaid: herself.
- Lines: "Tell Dav the stone is by the hawthorn. Leave the gate on the latch." / "He has started humming." / "He gave Garran some very bad wine. Garran drank all of it. I think that means something." / "There is a princess in chains in the square, with my face. We are going to get her."
- Why: the only place Wren has a private voice in the act, and the best of it is standard-level. Half of each letter is a templated battle report. "Leave the gate on the latch" stops after two letters.

### Cassiel

**C1. The packet ties up** · `morna.js:71-79` · **SOLID**
- Present: Corlis, Garran, Wren.
- Lines: "Everything in this town that isn't nailed down is in there, and some of what was." / "We go in tomorrow night. Tonight, we find out what this town will sell us."
- Object: the dome behind the wall. Unsaid: nothing much. Wants: orientation.
- Why: Corlis has a voice here; the scene is a signpost.

**C2. Amaury Wint and her scales** · `morna.js:97-104`, after the vault `:86-92` and `:49-56` · **SOLID**
- Present: Amaury Wint, Wren.
- Wants: Wint wants faces for her collection; the company needs Morna weight.
- Object: the coin with no face; she bites Hob's penny. Unsaid: who keeps the twelfth.
- Lines: "Honest. Light. Bring me your odd ones, after: I collect faces." / "I don't change air." / "Avarran, light by a twelfth, like every Avarran coin since the fire. Someone is keeping the twelfth."
- Why: a person with a concern that is not the plot. Her middle line ("In Cassiel nobody fights for a cause...") is the battle's rules.

**C3. Captain Orrin's orange** · `morna.js:110-117` · **SOLID**
- Present: Dace Orrin, Corlis.
- Lines: "eating an orange, peel and all." / "Bain has not paid the watch since the spring, because he knows we have nowhere else to go." / "Pay them once and they'll remember you did. I would."
- Object: the orange. Unsaid: Corlis on being bought. Wants: back pay.
- Why: the orange and Corlis's two words do it; the rest is a price.

**C4. Kester on the quay** · `morna.js:122-136`; the gate, `:144` · **SOLID**
- Present: Guardsman Kester, Garran.
- Wants: Garran wants to know Ysolde is alive without asking. Kester wants someone to answer her question.
- Object: the rope he does not stop coiling; Garran's back to a door. Unsaid: that Garran left her on that street.
- Lines: He doesn't stop coiling. "The Dame too." / "She asks every new man from Avarre one thing: is the child alive." / "You won't have to cut her down to get her to listen. Only to get past her." / "You still do that, sir. Saltmere Guard: you never face what you're keeping. Nobody ever told us why."
- Why: one line short of standard. The middle line is fifty words of her history (hospital, sword, debt) handed over as summary. And then, at the gate: "Garran stops walking."

**C5. The eastern pay** · `morna.js:146-156` · **SOLID**
- Present: a counting-house clerk; Merrin if Avel came first.
- Lines: "Nobody ever paid it. Nobody ever wrote it off. So I copy it." / "You don't buy carts for a rebellion. You buy them for a move."
- Object: the line carried forward on every page. Unsaid: what the move was. Wants: the clerk only wants his book to balance.
- Why: an ordinary thing first, meaning only in combination. Merrin's second line is an epigram.

**C6. Ulla Hask on the strand road** · `morna.js:175-201`; after, `:268-270` · **SOLID**
- Present: Ulla Hask, Corlis.
- Wants: Ulla wants fourteen people fed. Corlis wants her off Bain's quay and cannot say why he cares.
- Object: the hiring-chits on the fire. Unsaid: what they did in the march.
- Lines: "They said you ran north and got religion." / "I ran north and got a village." / "You always did talk like a priest when you were frightened. All right. All right."
- Why: voice, and a relationship that does not go through Wren. Corlis's pitch is two lines of argument.

**C7. The quay at night** · `rules/campaign.js:677-685` · **WEAK**
- Present: Corlis, Garran, Maud, Bain, Wren.
- Wants: Garran sees Ysolde alive.
- Object: Morna's colours on her. Unsaid: twelve years.
- Lines: "Or knew exactly, and needed the money more." / "...That's Ysolde. On the vault gate, in Morna's colours." / "She held the street behind me. I thought she died holding it. Let me reach her."
- Why: three briefings (the sellswords, the sceptre's sale, Bain's creed) and then the sighting, in the same box. If Kester was met, the sighting is replaced by a recap (`morna.js:229-230`).

**C8. Garran and Ysolde at the vault gate** · `rules/campaign.js:658-665` · **WEAK**
- Present: Garran, Ysolde (a battle talk, mid-fight; she is on the other side).
- Wants: Ysolde wants someone with the right to take the sceptre, and to know about the child. Garran has the answer and four words to give it.
- Object: the sceptre she stands beside. Unsaid: that he never came back for her.
- Lines: "Ysolde." / "She's here. The child. She's grown." / "...Then I've waited long enough."
- Why: a big moment in too small a box, and plot summary between good lines. Her first speech is over 200 characters of the twelve years Kester has already told; her second is the sceptre's provenance. The first and last three lines are the scene.

**C9. The strongroom, and "You have her chin"** · `rules/campaign.js:687-691`, `morna.js:271-284` · **SOLID**
- Present: Tamsin, Garran, Ysolde, Wren.
- Wants: Ysolde looks at the child she held a street for.
- Object: the sceptre in Morna velvet; her grounded lance. Unsaid: whose chin.
- Lines: "That gold is older than Avarre's mint. Older than Avarre." / "You have her chin. ...Veyr's flagship has been in the roads since noon. They'll want this stick too. Come on." / "She held the gate. She would have held it for anyone. I wanted it to be us."
- Why: "You have her chin" is a decline and a look. Garran's win line (`:690`) is plot summary and names Thale before the clue trail does (see section 3, item 3).

**C10. The harbour chain** · `rules/campaign.js:726-737`, `morna.js:324-329` · **SOLID**
- Present: Ysolde, Garran, Corlis.
- Wants: Ysolde wants to know what she is holding for, this time.
- Object: the mole, one stone wide. Unsaid: Garran's "Yes." is all he says.
- Lines: "Then I'll stand on it. I held a street once, Garran. A stone is narrower." / "I hold things. It's what I'm for. This time I'd like to know what for, before I start." / "Garran. Is there room for an old soldier in this company?" / "Yes."
- Why: the stone and the one-word answer are standard-level. Her opening is a briefing on chain and winch, and "Tonight I held one for someone I'd choose" says the subtext. The no-Ysolde variant is broken (see Surprises).

### Avel

**A1. Avel at dusk** · `charter.js:72-81` · **WEAK**
- Present: Tamsin, Wren.
- Lines: "Five accounts of why are kept here, and no two of them agree." / "Birch has grown up through everything else."
- Object: birch through stone. Unsaid: nothing. Wants: orientation.
- Why: briefing given as dialogue, and it is given again at the battle (A7).

**A2. Merrin on the reading-room step** · `charter.js:88-95` · **SOLID**
- Present: Merrin Lisle, Wren.
- Wants: Merrin wants one room lit. Wren wants him to be alarmed.
- Object: the wick, trimmed with a thumbnail. Unsaid: the first fire.
- Lines: "The College's lamp-keeper, which is to say the last one. Under the charter, a reading room is never dark." / "They're going to burn the halls." / "Again. Yes."
- Why: "Again. Yes." is the decline. Then he explains the cistern.

**A3. Two captains and a bottle** · `charter.js:96-112` · **SOLID**
- Present: Mireille Daune, Brannoc Tull; Tamsin or Garran; Ysolde if Cassiel came first.
- Wants: the captains want to stay out of it under the charter. Daune has a story she has not told anyone.
- Object: the bottle, no blades; a Veyrian coin turned over. Unsaid: who the foundling is.
- Lines: "One morning there was a princess, and no confinement. Veyr says a Star-child. My mother said a foundling." / "You were on the middle pier at Saltmere, with a broken arm, holding a pike in the other one." / "My lads will stand with the College tonight. Charter be damned."
- Why: answers as evidence. The turn (Tamsin's one line and a look) is too quick to cost them anything.

**A4. Wenna Tarle** · `charter.js:113-120` · **SOLID**
- Present: Wenna, Wren.
- Wants: she wants her letter out of the east hall. She offers to drop the bar that locked her in.
- Object: scarred hands; the bar; the letter she does not read. Unsaid: the night itself.
- Lines: "They barred the gates from outside, that night. The bar is still on the north-west gate. Shall I drop it?" / "Somebody carried it out of a fire. That's enough. That's the whole of it." / "I'll write it again. I'm good at that, now."
- Why: the object does the feeling. "That's the whole of it" says one thing too many.

**A5. The student, the edict, the press** · `charter.js:121-144` · **SOLID**
- Present: a student; Rook if the Hollowwood came first.
- Lines: "Everyone here is from somewhere else. That was the point of Avel." / "My examiner says copy the hole too." / "ruled through, so neatly it looks like a margin." / "There's a counter's knot-mark in the margin. One of ours worked here once. It says: forty-seven, and struck out."
- Object: the hole in every copy; the ruled line. Unsaid: who cut it. Wants: to pass an examination.
- Why: a present use first, meaning later. Evidence only.

**A6. Hew Cotter and the porters' roll** · `charter.js:158-178`; after, `:257-261` · **SOLID**
- Present: Hew Cotter, Tamsin (optional band b11).
- Wants: Cotter wants the College to pay for his father. Tamsin has the proof it was the king.
- Object: tokens in the fire; afterwards a borrowed lamp and a finger down a roll. Unsaid: forgiveness.
- Lines: "He was. And the College let him burn." / "Found him. Cotter, Aud. Porter, thirty years. ...They spelled it wrong." / "Leave it. It's the only time they ever wrote him down."
- Why: the after-beat is standard-level and answers the eldest's question from the other side. The conversion itself is one argument and "Then I'd like to read it. Later."

**A7. Sanctuary: Calder on the steps** · `rules/campaign.js:515-521`; the halls, `:488-497` · **WEAK**
- Present: Calder, Tamsin, Wren.
- Lines: "The gates were barred before the fires began. From the outside. The king's men stood on the walls and did not throw water. They were weeping." / "Fire doesn't choose. Someone did."
- Object: the accounts themselves. Unsaid: nothing in the intro. Wants: Calder wants one story left.
- Why: the intro is a second briefing of A1, and Calder explains his own plan ("then there will only be one"). The survivor's letter is the best text in the region. Tamsin's scorch-line reading is a verdict.

**A8. "I always thought it was grief"** · `rules/campaign.js:522-525`, `charter.js:226-235` · **WEAK**
- Present: Tamsin, Garran.
- Wants: Garran revises thirty years of knowing a man.
- Object: none. Unsaid: what the weeping was, if not grief.
- Lines: "I knew Aldren thirty years. He wept for days after Avel. I always thought it was grief." / "Ash. The crown's story wins by default again. That's how it won the first time."
- Why: a standard-level line in the wrong box. It is in the win text and again in the after-lines, so it plays twice within a few pages, the second time between Tamsin's list ("A corruption, a heresy, a theft, a crime and a choice") and a bracket.

**A9. The Nine Lamps** · `rules/campaign.js:563-572`, visits `:549`, `charter.js:262-267` · **SOLID**
- Present: Merrin, Wren.
- Wants: Merrin wants the lamps lit; then, for the first time in twenty years, to leave.
- Object: the lamps; the great one lit last "the way he has every night". Unsaid: why he stayed.
- Lines: "Six kingdoms gone. We light it anyway." / "somebody who has been hiding in the dark sees it, and stops hiding." / "I seem to have kept it. I'd like to keep it somewhere else for a while." / "He kept a reading room lit for twenty years. We couldn't keep him for one night."
- Why: kindness with a small exact cost. The intro explains the win condition.

**A10. Merrin reads at camp** · `recruits.js:202-228` · **WEAK**
- Present: Merrin, with Wren, Ansel, Tamsin or Garran, one account a rest.
- Wants: to turn a book into a name.
- Object: the lamp turned down to a bead. Unsaid: nothing; each ends on its conclusion.
- Lines: "The Star withdrew its light a week early, it seems." / "There's always a Captain of the Walls. This one wept, she says. That makes him the one who'll talk."
- Why: briefing given as dialogue, four times, each ending in a verdict ("same lie"). The letter reading is the exception: he reads it three times and says nothing first.

**A11. The lamplighters' marks** · `charter.js:24-36` · **SOLID**
- Present: Merrin, Wren (on the lantern roads).
- Lines: "It doesn't say. Lamplighters never sign anything. We just come back the next night." / "Lamplighters don't write that. Somebody else has been keeping these lamps."
- Object: marks on a step. Unsaid: who. Wants: Merrin recognises his own trade.
- Why: "We just come back the next night" is Merrin's character in one line. Left open on purpose.

### The upper ferry

**E0. Three pointers** · `exile.js:27-46` · **SOLID**
- Present: Rook, Merrin, Garran.
- Lines: "He pays in court silver, and asks for nothing written on it." / "Somebody writes to the College every winter, asking whether its lamps are lit. No name." / "The upper ferry. Twice now. ...I know who keeps a ferry nobody uses."
- Object: cord-paper with nothing on it; an unsigned letter. Unsaid: the name. Wants: Garran does not want to know.
- Why: clues as ordinary things, and Garran withholds the name. Bain's sale-book line is a plain pointer.

**E1. The ferryman on the step** · `exile.js:93-104, 127-130` · **SOLID**
- Present: Thale, Garran, Wren.
- Wants: Garran wants an account. Thale wants off the river first.
- Object: the net. Unsaid: everything. "He hasn't looked at Garran once."
- Lines: "...Lord Chamberlain." / "Nobody has called me that in twelve years. I keep a ferry. Nobody uses it. Sit down, Garran, or go away." / "Get me off this river, and I'll tell you."
- Why: the decline is the line. The promise it makes is paid by E7, not E8.

**E2. The rope, the beacon, the mule** · `exile.js:131-158` · **SOLID**
- Present: Nell Ashe and Rook; Amos and Maud; the mule and Corlis.
- Lines: "It's the only rope this side of the mountains." / "A rope is only a cord." / "A Pask! ...Aye." / "Mules are only horses with opinions."
- Object: the rope. Unsaid: little. Wants: Nell cannot cut the only rope there is.
- Why: three companions each do something Wren cannot. Each is two beats.

**E3. Thale's table and the coat on the line** · `exile.js:161-170` · **SOLID**
- Present: Garran.
- Lines: "each with the Star's height and one word, "quiet"." / "It was asked out of season. It answered the only one in the room." / "It has not been worn in twelve years." / "I thought it was for show."
- Object: the ledger; the coat aired and never worn; a key no lock takes. Unsaid: why he airs it.
- Why: three objects, no explanation.

**E4. Sim Bracken's bill** · `exile.js:174-194` · **SOLID**
- Present: Sim Bracken, Garran (optional band b12).
- Lines: "Fifty crowns puts the roof back on at home. You've seen what the winter does up here." / "...For fifty crowns? No. Not for fifty." / "Go home, Bracken. Mend your roof."
- Object: the bill, torn in four. Unsaid: what price would have done it. Wants: a roof.
- Why: "Not for fifty" leaves the price open. Garran's argument is a history lesson in one line.

**E5. The ferry-house night** · `exile.js:106-124` · **STANDARD**
- Present: everyone; Rook and Corlis first, then Thale, Garran, Maud.
- Wants: nobody wants the morning. Corlis wants Rook back and will not say so.
- Object: the pot; two rabbits. Unsaid: tomorrow.
- Lines: "You're late." / "Were you counting me?" / "That is my pot." / "By midnight Thale has it between his knees, and is the one playing it." / "For a whole evening, the morning doesn't come up."
- Why: all five. It belongs to one person (Thale's pot), and the joke about the goat sits one line from the creak of the rope.

**E6. Before dawn** · `rules/campaign.js:613-618` · **SOLID**
- Present: Thale, Garran, Wren.
- Lines: "They have come for me, Sir Garran, not for you. Take the girl home." / "Not without you. You have things to answer for, and I mean to hear them. Walk."
- Object: the boat coming over. Unsaid: that Garran is protecting him.
- Why: "Walk." Garran's motive is stated, which the hub (E1) had managed not to do.

**E7. Noon in the shepherd's hut** · `exile.js:219-242` · **WEAK**
- Present: Thale, Garran, Wren.
- Wants: Garran wants to know whether the man who killed his king was a traitor. Thale wants to be heard once.
- Object: his stick. Unsaid: nothing — it is all said.
- Lines: "I stopped the asking half-way. I knew it might kill him. It did." / "I thought it was the queen's jewels." / "...The other cradle."
- Why: briefing given as dialogue, and theme stated aloud ("I swore to keep the realm. You swore to keep the man. We both kept our oaths, Garran."). Garran names his own motive ("I haven't looked back since"). Twelve years of why is nine lines, then Wren asks a lore question and a bracket closes it.

**E8. Poor wine, thirty-two silver** · `exile.js:245-273` · **STANDARD**
- Present: Thale, Garran; Wren heard laughing outside.
- Wants: Thale wants to be told he was not a wicked man. Garran will not tell him, and will not condemn him.
- Object: the wine; the sword with the poor grip; the last of the bottle shared. Unsaid: Garran "thinks of the villages, and doesn't."
- Lines: "I heard you were dead." / "Several people have mentioned it." / "Did we serve a good man, Garran?" / "Sometimes." / "I don't think I ever burned one believing myself a wicked man. That's what troubles me now." / "Because I don't want her spending her life paying me back."
- Why: the best scene in the act. Evidence (thirty-two silver, the grip) instead of a verdict on either man.

### At camp, any time in the act

**K1. Ysolde and Corlis; then the watch** · `recruits.js:270-288` · **STANDARD**
- Present: Ysolde, Corlis.
- Wants: Ysolde wants him to know what his old captain cost her. Corlis wants not to have been there.
- Object: the cards she is not watching; later, the watch he sits for her. Unsaid: any apology.
- Lines: "We held the Saltmere bridge six days that winter." / "Waiting for Lasker's band. He'd been paid to come." / "Well. Now you do." / "Neither of them says anything about bridges."
- Why: someone declines to say it, twice, a region apart.

**K2. Rook's stone** · `recruits.js:290-301` · **STANDARD**
- Present: Rook, Wren.
- Wants: Wren wants the Folk to have a counter-claim. Rook has a seat.
- Object: the king's stone, sat on. Unsaid: the whole argument about ownership.
- Lines: "We have a stone too." / "What does yours say?" / "It's a good place to sit."
- Why: the region's belief answered by a man sitting down.

**K3. The oath** · `company.js:574-586` · **SOLID**
- Present: Garran, Ansel, Wren. Needs the memorial (P6) and one other Guard clue.
- Wants: Garran wants to know what he was keeping. Wren asks.
- Object: the old badge, turned over; WHO GOES DOWN scratched on its back. Unsaid: the word father.
- Lines: "Now I think the oath was broken first. Long before anyone handed it to me." / "Then what were you keeping, all that time?" / "...You. That part I chose."
- Why: the last line is earned and protected (DECONSTRUCTION section 6). The two lines before it repeat what he already concluded aloud at the memorial.

**K4. Small things** · `company.js:227-241`, `recruits.js:142-157, 180-190`, `bands.js:172-174` · **SOLID**
- Present: the company. The umbrella, knucklebones, the recruits hurt and mended, Ysolde naming a band's price.
- Lines: "It hasn't rained for nine days. The umbrella on Wren's pack is dripping." / "It has been the best game of my life." / "The last time somebody mended me, they sold my sword to pay for it. Don't send me a bill, Brother." / "Nobody counts you up a tree." "I am counting you. Come down."
- Object: the umbrella. Unsaid: why it drips. Wants: none; ordinary life.
- Why: joke beside weight. Knucklebones waits behind every major talk and rarely plays.

### The capital

**P1. Arrival, with haircuts** · `capital.js:76-90` · **STANDARD**
- Present: Maud, Garran, Ansel, Tamsin, Wren.
- Wants: Maud will not have them look like the march.
- Object: the shears, unseen; the open grille. Unsaid: that she is frightened for them.
- Lines: "Garran said he would keep his. Maud told him to sit down. He sat down." / "Ansel asked for a tonsure, as a joke. He got one. It has stopped being a joke." / "They built the capital round it and never once looked down." / "Somebody has."
- Why: kindness costing the giver a night, and it answers "Who cuts your hair?" without recalling it.

**P2. Thale on the well-head** · `capital.js:115-121` · **WEAK**
- Present: Thale (only after the exile).
- Lines: "sitting on the well-head with his stick across his knees, as if he had never left." / "Longer than they think. I made it so."
- Object: the well-head. Unsaid: nothing. Wants: to give the company two turns.
- Why: briefing given as dialogue. The place the crown has been for twelve years is told in one line by the man who put it there.

**P3. The night clerk** · `capital.js:36-47, 122-130` · **WEAK**
- Present: the clerk, Merrin, Wren.
- Lines: "The survey goes back on its shelf by morning," says the clerk. "Or I do."
- Object: the survey on a board. Unsaid: nothing. Wants: a seal.
- Why: a transaction, then up to four accounts concluded as narration ("both before the fact").

**P4. The novice on the chapel step** · `capital.js:131-140` · **SOLID**
- Present: a Starward novice, Ansel.
- Lines: "The Precentor went down the well tonight with the white coats. He blessed their hammers." / "The novice is praying, very fast, with her eyes open."
- Object: a cloak too thin. Unsaid: the house-word ("She tells him."). Wants: someone to stop him.
- Why: the withheld word is a small true thing.

**P5. The palace front** · `capital.js:143-158` · **SOLID**
- Present: Tamsin, Merrin.
- Lines: "THE REBELLION OF THE EAST, PUT DOWN." / "It's a handshake." / "no princess, but an impostor with a painted hand."
- Object: a carving that contradicts its caption; a bill pasted over a bill. Unsaid: everything Tamsin could add.
- Why: Tamsin's shortest and best line. Evidence, no verdict.

**P6. The Guard's memorial** · `capital.js:159-170` · **SOLID**
- Present: Garran.
- Wants: he reads his own challenge with one word different.
- Object: the column of names. Unsaid: until the last line, all of it.
- Lines: "WHO GOES DOWN? NONE WHILE WE STAND." / "We were taught "Who goes there?" ...Who goes down. Down where?" / "...We weren't keeping a king. We were keeping something from one."
- Why: one line from standard. "Down where?" is the discovery; the last line draws the conclusion for the player and for the camp scene that follows.

**P7. Under the capital** · `rules/campaign.js:791-796`; torn pages, `:767-772` · **WEAK**
- Present: Calder (or Provost Ilbert Dane), Wren.
- Lines: "At the far end of the halls, the Throne. Somebody is hammering at its seat." / "...King Edric was asked, and would not sit..." The name is scraped out of the vellum, but not well enough.
- Object: the hammering. Unsaid: nothing. Wants: the crown.
- Why: the first sight of the Throne is one line, and the villain reads out the level's three talk targets ("The Keeper had the plan, the Captain the keys, the Precentor the blessing"). Wren: "Then they can watch us take it back."

**P8. The three officers** · `capital.js:178-186` · **SOLID**
- Present: the Keeper of the Rolls, the Captain of the Walls, the Precentor; Tamsin or Merrin, Wren, Ansel, Rook.
- Lines: "Captain. Wenna Tarle saw you on the wall at Avel. She says you wept." / "I did. I'm done weeping. Which way?" / "...I only wrote what I was given." / "...No. A man in grey did."
- Object: each one's own page. Unsaid: twenty years. Wants: to be found out, in the Captain's case.
- Why: the Captain is standard-level in two lines. The others are a fact and a surrender.

**P9. The crown, and horns above** · `rules/campaign.js:797-800`, `capital.js:238-250`, `game.js:857` · **WEAK**
- Present: Wren, Thale, Rook or Garran, Merrin; Morvane and Seraphine, seen.
- Wants: Wren has the last of the regalia in her hands and sees her sister in chains.
- Object: the crown in a dead queen's cloak. Unsaid: by accident, everything. Wren has one line.
- Lines: "The hammering stops." / "wrapped in a dead queen's cloak: the crown. Dull gold, unjewelled." / "I sealed it down there so nobody would sit too soon. Don't be the one who does." / "Behind his horse, in chains: Seraphine."
- Why: the largest moment in the smallest box. The crown, the regalia together, Morvane's first appearance and Seraphine in chains are six narrated lines, a footnote from Merrin and "Then we go back up, and we bring her down."

### The Square

**S1. The Chancellor's terms** · `rules/campaign.js:847-853` · **SOLID**
- Present: Morvane, Wren, Garran; Seraphine in chains.
- Wants: Morvane wants the regalia for the princess. Wren will not buy her sister.
- Object: the chains. Unsaid: Seraphine says nothing.
- Lines: "He's selling her to us. In chains. ...No." / "Then we take her. Not trade for her."
- Why: Wren's "...No." is her most personal line of the act. Morvane's first spoken words are a hostage term with no voice in them.

**S2. What the company brings** · `square.js:35-74` · **SOLID**
- Present: Garran and the Captain of the Palace Guard; Merrin and the Warden of the Square; Wren and the crowd; Ysolde, Rook.
- Lines: "Who goes down?" / "...None while we stand. Where did you learn that?" / "On your own memorial. We aren't keeping her from you. We're keeping her from the chair." / "...He never said. He never said anything, after."
- Object: the challenge; the bar on Avel's gate, twenty years on. Unsaid: the Warden's father.
- Why: Garran's exchange pays P6 as an action. Wren's speech to the crowd is the clue list read aloud, and the crowd turns in one narrated line.

**S3. A back street** · `square.js:93-102` · **SOLID**
- Present: Seraphine, Wren.
- Wants: Seraphine wants not to have been rescued as a thing. Wren wants a sister and gets a companion on terms.
- Object: her wrists where the chains were. Unsaid: thank you.
- Lines: "You came for me. I didn't ask you to." / "Nobody asked you anything. That seemed to be the trouble." / "I'm asking." / "Until then I'll walk with you, sister. Not for you."
- Why: good lines, and the right refusal. But the theme is said aloud ("Has anyone asked what I want?"), and nothing Wren carried from Act I is in her hands.

**S4. The cheese** · `company.js:193-225` · **STANDARD**
- Present: Seraphine, Wren; Garran, asleep and loud.
- Wants: Seraphine wants to eat something. Wren wants to know whether her sister hates the people who raised her, and why she is asking.
- Object: bread held out; cheese found; the blanket that smells of smoke. Unsaid: "Wren thinks of Garran, and of everything he never told her."
- Lines: "I had seventeen banquets last winter. I was not allowed to eat at any of them." / "I'd like some cheese." / "That's the inconvenient thing. I love them. I miss them. And I'm furious with them." / "Seraphine laughs: a sudden, ugly laugh. She covers her mouth at once. Wren decides she likes it."
- Why: all five. Plays on the road straight after the Square, so it belongs with the rescue whichever act it is filed under.

---

## 3. The ten scenes most worth rebuilding

Act II's weak scenes are mostly good lines in the wrong box. Only items 1, 2 and 5 need more than trimming. None needs a new fact.

**1. Noon in the shepherd's hut (E7, `exile.js:219-242`)**
- Weak: the act's one promised scene ("Get me off this river, and I'll tell you") is a nine-line briefing that states the region's belief and has Garran explain himself. It sits directly before E8, which does the same meeting properly.
- Must keep doing: tell the player Thale stopped Aldren and it killed him; grant the record `queenswoman` (`:236`); answer what the Throne does unasked (the capital's rules depend on it); send the company to find him in the capital; work without Garran (`:231`); stay short of naming Edric.
- Must not break: "I stopped the asking half-way. I knew it might kill him. It did." / "I thought it was the queen's jewels." / "...The other cradle." Canon 6: neither man is traitor or hero. E8 untouched.

**2. The crown and the horns (P9, `capital.js:238-250`, `campaign.js:797-800`)**
- Weak: four of the act's largest events in one after-battle box, with Wren given a single formula line and the act ending on a letter and a caption.
- Must keep doing: grant the crown (`campaign.js:801`); say which regalia the company holds (three variants, `:241-242`); Thale's warning only if `flags.exile`; show Morvane and Seraphine in chains; play in any region order; end Act II.
- Must not break: Wren does not sit. The Throne does not speak. "wrapped in a dead queen's cloak". Seraphine does not speak until S3. Morvane's argument belongs to the shaft.

**3. Garran and Ysolde at the vault gate, and its frame (C7, C8, `campaign.js:658-665, 677-691`)**
- Weak: the Saltmere reunion is a mid-battle talk whose two long speeches repeat Kester and deliver provenance. The win line then names Thale by deduction.
- Must keep doing: the talk is `by: 'Sir Garran Vale'`, wounded unless Kester was met; it sets `ysolde: 'talked'`, which decides the harbour cast and her joining. The player must learn the sceptre was sold under the queen's seal.
- Must not break: "Ysolde." / "She's here. The child. She's grown." / "...Then I've waited long enough." / "You have her chin." She held the street; her sword was sold; she asks every Avarran whether the child is alive.

**4. The Square: before and after (S1, S3, `campaign.js:847-853`, `square.js:93-102`)**
- Weak: honestly, not very. The after-scene is good. What it lacks is an object, and the one Act I planted for it (the snare-wire, `rooms.js:801`: "She means to find the morning") is never produced. Seraphine's question states the theme.
- Must keep doing: Morvane's terms set the turn limit; the after-scene has two openings (`res.well`); Seraphine must not simply join.
- Must not break: "Nobody asked you anything. That seemed to be the trouble." / "I'll walk with you, sister. Not for you." S4 untouched. Neither sister is simply right.

**5. The child at the milestone (O1, `game.js:973-982`)**
- Weak: the act opens on a menu. The line before it in the story is "No. It's what you carried me out for."
- Must keep doing: name the Ashen Hand and Calder (added after a blind read found them unintroduced in order B); tell the player three regions are open in any order and two open the capital; point at both ways into the Hollowwood.
- Must not break: "The capital can wait a night." The green door's NOW (O2).

**6. Avel's frame (A1, A7, A8, `charter.js:72-81, 226-235`, `campaign.js:515-525`)**
- Weak: the five accounts are briefed twice, Calder explains his plan, and Garran's best line of the region plays twice in a row.
- Must keep doing: tell the player there are four halls and the floor, that halls burn, that accounts are leverage; the bracketed count (`charter.js:233`).
- Must not break: "He wept for days after Avel. I always thought it was grief." (said once). "They were weeping." The game gives evidence, never a verdict: Tamsin's "Someone did" is at the edge of that rule.

**7. The Hollow Ring (H10, `hollowfolk.js:264-269`)**
- Weak: the first of the regalia changes hands in one narrated sentence and Wren does not react.
- Must keep doing: the ring is granted by the chapter reward (`campaign.js:412`), not by this text; the forest-way bracket; Rook joins; two branches for the count.
- Must not break: "a ring of plain iron, heavier than iron should be." / Tamsin's blank circle. The counters saying the names out loud. The village kept it for the crown and never gave it.

**8. Thale on the well-head, and the Throne's intro (P2, P7, `capital.js:115-121`, `campaign.js:791-796`)**
- Weak: where the crown has been for twelve years, and the first sight of the Throne, are each one explanatory line. Calder lists the talk targets.
- Must keep doing: set `tbHour` (+2 turns); name the three officers so the player looks for them; survive Calder's replacement by Provost Dane (`capital.js:196-199`).
- Must not break: "as if he had never left." / "Somebody is hammering at its seat." Thale sealed the crown himself.

**9. The memorial's last line (P6, `capital.js:165-168`)**
- Weak: only the conclusion. "...We weren't keeping a king. We were keeping something from one." is the camp scene's discovery, said a scene early.
- Must keep doing: grant `firstoath`; cite only clues Garran has seen (`:165`).
- Must not break: "WHO GOES DOWN? NONE WHILE WE STAND." / "Down where?" / K3's "...You. That part I chose."

**10. The harbour chain's opening (C10, `campaign.js:726-732`, `morna.js:304-314`)**
- Weak: Ysolde's first scene in the company is a briefing on chain and winch. Without her, the scene is miswired (see Surprises).
- Must keep doing: explain winch, chain and mole; carry the purse line.
- Must not break: "I held a street once, Garran. A stone is narrower." / "Is there room for an old soldier in this company?" / "Yes."

Also worth a pass, below the ten: Merrin's camp readings (A10), which are leverage first and scenes second.

---

## 4. Threads planted and paid

| Thread | Planted | In Act II | Paid |
|---|---|---|---|
| Bread | `company.js:177-186`; the bread throne, `rooms.js:600` | Only as a ledger entry: "Bread, carts, wages" (`morna.js:148`, `square.js:38`) | Wren holds out bread to Seraphine (`company.js:208`); `endings.js:219-220` |
| The snare-wire | `vale.js:96`; `company.js:110-114`; the gate, `rooms.js:801` | Nowhere | **Never.** No later line in the code mentions a snare. The gate's other two branches (the letter, `:802`; "Next time I talk first", `:803`) are not paid either |
| The step | `company.js:39-40, 128`; `rooms.js:762` | Every keeper is met on one: the eldest (`hollowfolk.js:83`), Orrin (`morna.js:113`), Merrin (`charter.js:91`), Thale (`exile.js:98`), the novice (`capital.js:134`) | `endings.js:214` |
| The reed-cutter's question | `rooms.js:624`; `rooms.js:808-809` ("Not yet.") | The door says NOW (`rooms.js:620`). Nobody asks again | **Not in Act II.** Nearest: "I'm asking." (`square.js:100`) |
| The silver mark | `rooms.js:976`; `vale.js:26` | "the one with the mark" (`hollowfolk.js:58`); "The silver one. I've touched it." (`:153`); two silver knots (`:142`); "painted hand" (`capital.js:156`) | Not named at the rescue. The letter says "with my face" (`capital.js:257`) |
| "The forest still counts you" / counting | `march.js:179`; `rooms.js:608` | The child counts the company (`hollowfolk.js:152`); "Were you counting me?" (`exile.js:112`); "I am counting you." (`recruits.js:156`) | "On time." (`cityleft.js:194`); the census (`endings.js:202`) |
| The gate on the latch | `rooms.js:824` | `hollowfolk.js:317`; `morna.js:341`; then dropped from three letters | **Never** (no later use in the code) |
| Ysolde held the street | `company.js:119, 399` | `campaign.js:660, 685, 732, 736-737`; `morna.js:328` | Paid in full |
| "Who cuts your hair?" | `vale.js:22`; `company.js:422` | Maud cuts everyone's (`capital.js:82-84`) | Paid without being recalled |
| The queen's seal | `campaign.js:120` | Ysolde (`campaign.js:662`); Garran names Thale (`:690`) | **Half.** Thale is never asked about the paper, or the Pennants, in E7 or E8 |
| "Backs to a door" | — | `morna.js:130-131`; the key, `exile.js:167-168` | `capital.js:166`; `company.js:574`; `square.js:61-63` |
| The weeping | — | "They were weeping." (`campaign.js:495`); Garran (`:524`); `recruits.js:226` | "I did. I'm done weeping. Which way?" (`capital.js:180`) |
| The bar on the north-west gate | — | Wenna (`charter.js:116`) | The Warden's father (`square.js:70`) |
| Forty-six villages | — | Maud (`hollowfolk.js:57`); the knot-mark (`charter.js:141-142`) | Rook to the Keeper (`capital.js:184`); `endings.js:202` |
| The pot | Corlis's stew, `company.js:164` | The eldest's (`hollowfolk.js:88-99`); Thale's (`exile.js:117-118`) | `hollowfolk.js:79` |
| The buckle; the umbrella | `company.js:55-58` | Sold back to her (`hollowfolk.js:109-112`); `:115-118` | `company.js:229-230`, never explained, by design |
| FOR WHOEVER COMES | — | `campaign.js:498`; `charter.js:33-34`; the palace lamps (`capital.js:144-145`) | Open by design |
| Ansel's pilgrimage | `company.js:134-138` ("When I do, I'll tell you first.") | "I was taught by men in that coat." (`campaign.js:404`) | **Never** |
| Opinions | "The horse has opinions." (`company.js:149`) | "Mules are only horses with opinions." (`exile.js:155`) | An echo, not a debt |

---

## 5. Surprises

**Miswired or contradictory**
- **The harbour without Ysolde** (`morna.js:304-313`). The filter drops her lines but keeps the replies to them. Corlis says "Then he's come to collect without paying. Very Veyrian." to nobody, and Garran says the mole is one stone wide twice.
- **Garran's Avel line plays twice**: in the win text (`campaign.js:524`) and the after-lines (`charter.js:232`), which run back to back (`tactics.js:242`).
- **Garran knows what only Ysolde told him.** The Cassiel win line (`campaign.js:690`) cites the queen's seal even when she fell or stood silent and the talk never happened.
- **Veyr's envoy.** Merrin says he "is in the capital still" (`recruits.js:220`) before the Chancellor has arrived. After the Throne, "I have the page. So does he, now." (`capital.js:248`) implies the envoy is Morvane.
- **"I heard you were dead"** (`exile.js:250`) is said the evening after Thale and Garran have spent a night under one roof and Thale has played the pot.
- **The Regent.** His palace "has stood empty for twelve years" (`capital.js:86`), yet a fresh bill carries his seal (`:155`). He is otherwise unintroduced.

**Absences**
- **Wren's formula.** Seven of her scene-closing lines begin "Then we" or "Then they" (`hollowfolk.js:60`, `charter.js:80`, `capital.js:249`, `campaign.js:406, 520, 566, 795`).
- **Seraphine is absent from the whole act.** No scene mentions Wren's sister between the gate and `capital.js:247`. She exists only as clues.
- **Calder never has a scene.** He has three intro lines and two battle quotes, each a statement of intent, and may be dead before the last.

**Reach**
- No unreachable Act II scene found. Knucklebones (`company.js:235`) waits behind every major talk. E7 shrinks to one line and E8 vanishes if Garran has fallen in classic mode.
- Dead cast entries remain in `campaign.js:32-48` (Kestrel, Crake, Thale as a boss, Commodore Vesk), and a second, older set of Act III chapters starts at `campaign.js:1054`.
