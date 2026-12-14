// The company at camp: what its people say to each other on the road. Most of it is about nothing important:
// food, weather, sleep, cards, buckles. Some of it happens without Wren. Some of it is about what really happened in
// the last battle (chronicle.js): who saved whom, who nearly fell, who cut down a man he used to ride beside.
//
// Who they are (docs/STORY.md has the long version):
//   Wren: observant, stubborn, quietly unsure of herself; wants to be treated as an adult.
//   Garran: restrained, protective, dry; won't sleep indoors.
//   Maud: practical, knows every family in the march; opinions on food and weather, all of them firm.
//   Ansel: serene, perceptive, hard to read; remembers every small kindness.
//   Tamsin (from Greywater): brilliant, impatient, reckless with ideas; corrects people at the wrong moment.
//   Corlis (from Greywater): jokes before anyone else can; guilty; wants to belong; knows every card trick there is.
// Relationships run between them, not only through Wren: Maud doesn't trust Corlis, and that changes slowly;
// Ansel is the one who tells Garran what he doesn't want to hear; Garran likes Tamsin and will not admit it.
//
// Two kinds (docs/DIRECTION.md, decision 4). `major: true` marks the dozen or so Act I conversations that move a
// person's story: Garran's secret, Corlis finding a place, what the bands cost. Everything else is ordinary life
// and is not budgeted: weather, stew, cards, who likes whom. Do not cut ordinary life to hit a number.
//
// A conversation: { id, pri, major?, after?, when(ctx), lines(ctx) }. `after` ones can play on the road straight after the
// battle that raised them, or at camp before the next battle; the rest can be heard at camp any time. Each is heard once.

import { absent, GRAVE } from './classic.js';
import { RIDERS } from './vale.js';
import { keyOf } from './chronicle.js';
import { supportTalks } from './supports.js';
import { RECRUITS, hasJoined, FELL as R_FELL, MENDED as R_MENDED, CAMP as R_CAMP } from './recruits.js';

const NAMES = { wren: 'Wren', garran: 'Sir Garran Vale', maud: 'Maud Fenner', ansel: 'Brother Ansel', tamsin: 'Tamsin Hale', corlis: 'Corlis' };
const SHORT = { 'Wren': 'Wren', 'Sir Garran Vale': 'Garran', 'Maud Fenner': 'Maud', 'Brother Ansel': 'Ansel', 'Tamsin Hale': 'Tamsin', 'Corlis': 'Corlis', 'Tobin the Drover': 'Tobin', 'Old Nan Ebbe': 'Nan', 'Hollow Shield': 'the Hollow Shield', 'Lamp Warden Ree': 'Ree', 'Kit Sallow': 'Kit', 'Odile Pennywort': 'Odile', 'Captain Edda Dunmore': 'Dunmore' };
const short = (n) => SHORT[n] || n;
// who gets a scene of their own when they are hurt: the company and its two regulars, not the guests who join for a day
const FAMILIAR = new Set(['Wren', 'Sir Garran Vale', 'Maud Fenner', 'Brother Ansel', 'Tamsin Hale', 'Corlis', 'Tobin the Drover', 'Old Nan Ebbe', ...RECRUITS.map((r) => r.name)]);

const ROAD = [
  // ---------------------------------------------------------------- after the fords: the march on the road
  { id: 'indoors', pri: 2, when: (c) => c.s >= 1, lines: () => [
    [null, 'Camp, under a hedge by the road. There is a dry barn not a hundred yards off.'],
    ['maud', "There's a barn right there, and he's lying in a ditch."],
    ['garran', 'The ditch has two ways out. A barn has one.'],
    ['wren', "When I was six he slept on our step. In our own house."],
    ['garran', 'It was a good step.'],
  ] },
  { id: 'knee', pri: 2, when: (c) => c.s >= 1, lines: () => [
    [null, 'Camp. Maud sniffs the wind: "Rain by the second watch. Put the flour under the cart, not on it."'],
    ['ansel', 'The sky is clear, Maud.'],
    ['maud', "The sky lies. My knee doesn't."],
    [null, 'It rains in the second watch. The flour stays dry.'],
  ] },
  { id: 'stew', pri: 2, when: (c) => c.s >= 1, lines: () => [
    ['maud', 'Who put river weed in this stew?'],
    ['Tobin the Drover', "It's sorrel."],
    ['maud', "Sorrel grows on the bank, Tobin. That grew in the river."],
    ['wren', "It's hot. I'm eating it."],
    ['maud', "That's how the march has always lost its young. Hot food and bad judgement."],
  ] },
  { id: 'buckle', pri: 3, when: (c) => c.s >= 1, lines: () => [
    ['garran', "Your buckle's twisted. It'll rub you raw by the third mile."],
    ['wren', "Then it'll be my rub. I led the fords, Garran. I can manage a buckle."],
    [null, 'By the third mile the buckle is straight, and neither of them mentions it.'],
  ] },
  { id: 'loaf', pri: 2, when: (c) => c.s >= 1, lines: () => [
    ['ansel', "You left a loaf on my step the winter the priest's house burned. I never thanked you."],
    ['maud', 'I never said it was me.'],
    ['ansel', "There was rye flour on the latch. Nobody else in the march bakes with rye."],
    ['maud', '...Eat your stew, Brother.'],
  ] },
  // the day Ansel counts in `unsaid` (docs/screenplay, Act I scene 3): she holds the door open, and he cannot walk through
  { id: 'road', pri: 5, major: true, when: (c) => c.s === 1, lines: () => [
    [null, 'The Greywater road. Garran leads his horse. Wren walks beside it.'],
    ['wren', 'You said on the road.'],
    ['garran', 'I did.'],
    ['wren', 'This is the road.'],
    ['garran', 'Before the march. When you were small. There was a...'],
    [null, 'He stops. Nothing has stopped him.'],
    ['garran', 'This girth wants looking at.'],
    [null, 'It does not. He looks at it for the length of a field. Wren lets him.'],
    [null, 'Later, on a rise, with Hollowmarch a smudge of smoke behind them:'],
    ['garran', 'The night Saltmere burned, I was given...'],
    ['garran', 'Maud! Is that smoke or cloud?'],
    ['maud', 'Cloud.'],
    ['garran', 'Looked like smoke.'],
    [null, 'At dusk, by a stream, Wren fills her bottle, and then his. She takes her time over the second.'],
    ['garran', 'If it goes badly tomorrow, you should know what...'],
    [null, 'She waits. The stream goes on. He takes his bottle from her and caps it.'],
    ['garran', "Walk, don't run."],
    ['wren', 'You said.'],
  ] },
  { id: 'unsaid', pri: 4, major: true, when: (c) => c.s === 1, lines: () => [
    [null, 'Camp. Wren has gone to walk the pickets. Ansel sits down beside Garran.'],
    ['ansel', "Three sentences to her today, and you finished none. You've carried this one twelve years. It's heavier than the lance."],
    ['garran', 'When we reach Greywater.'],
    ['ansel', 'You said that about the fords.'],
  ] },

  // ---------------------------------------------------------------- after Greywater: Tamsin and Corlis on the road
  { id: 'forty', pri: 3, when: (c) => c.s >= 2, lines: () => [
    ['garran', 'In my day the Guard held the Saltmere road with forty men.'],
    ['tamsin', 'Thirty-eight. Two of them were cooks.'],
    ['garran', 'The cooks fought.'],
    ['tamsin', "Then forty. I'll amend the record."],
    ['garran', 'Is she always like this?'],
    ['wren', "You like her. You haven't told her to be quiet once."],
  ] },
  { id: 'gatestone', pri: 2, when: (c) => c.s >= 2 && (c.chron.visited || {})['The gate-stone'] === 'Tamsin Hale', lines: () => [
    ['garran', "The scholar walked out under Vantry's archers to read the gate-stone, mid-siege. She says it was misspelt."],
    ['maud', 'Then it was worth the walk.'],
    ['garran', "Don't encourage her."],
  ] },
  { id: 'cards', pri: 4, when: (c) => c.s >= 2, lines: () => [
    [null, 'Camp. Corlis is shuffling a deck he did not have yesterday: "Hand of crowns? A copper a round."'],
    ['maud', "I've watched you play in the mill alehouse. You keep the queen of ash up your sleeve."],
    ['corlis', "The left sleeve. The right one's for honest games."],
    ['maud', 'Both hands where I can see them, Pennant.'],
  ] },
  { id: 'eleven', pri: 2, when: (c) => c.s >= 2, lines: () => [
    [null, 'Camp, late. Tamsin reads by the last of the fire. Ree, the Greywater lamp warden, sleeps under her blanket.'],
    ['ansel', 'You gave Ree your blanket.'],
    ['tamsin', "I don't sleep. Eyes shut, I catalogue. Tonight, every way Vantry's seal could have been forged. There are eleven."],
    ['ansel', 'And with your eyes open?'],
    ['tamsin', 'Twelve.'],
  ] },
  { id: 'start', pri: 3, major: true, when: (c) => c.s >= 2, lines: () => [
    [null, 'Camp. Corlis has volunteered for the first watch, and the second.'],
    ['corlis', "Why'd you say it? At Greywater. \"You're from Hollowmarch.\""],
    ['wren', 'You were standing on our side of the field.'],
    ['corlis', "That's all it takes?"],
    ['wren', "It's what it takes to start. Go to sleep. Maud has the second watch."],
    ['corlis', "Maud'll count the spoons while I'm asleep."],
    ['wren', 'Then leave her something to count.'],
  ] },
  { id: 'first', pri: 3, major: true, when: (c) => c.s >= 1, lines: () => [
    [null, 'Camp. Wren and Maud are checking the snares.'],
    ['wren', "Maud. Do they follow me because of who... because Garran's a knight?"],
    ['maud', "They follow you because you said \"with me\" at the fords and then went first. That's all leading is, out here."],
    ['wren', 'And in other places?'],
    ['maud', "Other places have longer words for it. Pass me the wire."],
  ] },
  { id: 'street', pri: 2, major: true, when: (c) => c.s >= 2, lines: () => [
    [null, 'Camp. Tamsin has asked Garran about Saltmere three times today. This is the fourth.'],
    ['tamsin', 'Just the order of the night. Who held what. The College has nothing from anyone who was there.'],
    ['garran', 'A woman named Ysolde held the street behind me so I could reach the ship.'],
    ['tamsin', 'And then?'],
    ['garran', 'And then I reached the ship. Write that down.'],
  ] },
  // the confession at Greywater is private now (docs/screenplay, Act I scene 6), so the company hears it from her. They had wondered; nobody had looked into it
  { id: 'told', pri: 7.5, major: true, when: (c) => c.s === 2, lines: () => [
    [null, 'Camp, the night after Greywater. Wren stands up at the fire. She has never stood up to say anything.'],
    ['wren', "The lost princess, in the pedlars' song. That's me. Garran carried me out."],
    [null, 'Nobody drops anything.'],
    ['ansel', 'We wondered.'],
    ['wren', 'All of you?'],
    ['ansel', 'Some of us. Maud said it was none of our business.'],
    [null, 'Maud moves the pot away from the fire.'],
    ['maud', "Still isn't."],
  ] },
  // Wren, in private, on what knowing has been like (docs/STORY_REVIEW.md, section 2). After Greywater, when it has been said.
  { id: 'heir', pri: 7, major: true, when: (c) => c.s >= 2, lines: () => [
    [null, 'Camp, past midnight. Maud has the watch. Wren has not gone to sleep, and Maud has not told her to.'],
    ['wren', 'I found out from a pedlar at the fords, singing of the lost princess with the silver hand. I was ten.'],
    ['maud', 'And said nothing.'],
    ['wren', "If I'd said it, he'd be the knight who carried a princess out of a fire. I wanted him to stay whatever he was on the step."],
    ['maud', 'And the crown?'],
    ['wren', "Everyone I've ever seen want it was the wrong person for it. I don't want it. I can't tell yet if that's a good reason or a coward's."],
    ['maud', "Vantry never once wondered which his was. Take the second half of my watch, since you're up."],
  ] },
  // Ansel, without an answer (section 7): the pilgrimage nobody else came back from
  { id: 'pilgrimage', pri: 4, when: (c) => c.s >= 2, lines: () => [
    ['tamsin', 'Brother. The College lists the southern Star-shrine pilgrimage as lost with all hands. You were on it. What happened to the others?'],
    [null, 'Ansel looks at the fire for a long time.'],
    ['ansel', "I don't know how to say it so that it's true. When I do, I'll tell you first."],
    [null, 'Tamsin closes the book. She does not open it again that night.'],
  ] },
  { id: 'chapel', pri: 1, when: (c) => c.s >= 1, lines: () => [
    [null, 'Camp, by a roadside chapel. Ansel is mending its gate.'],
    ['garran', 'The chapel at the fords burned. You never said anything.'],
    ['ansel', 'I said a great deal. You were asleep in a ditch.'],
    ['garran', 'You could rebuild it. We could leave you there on the way back.'],
    ['ansel', "A chapel is wherever there's someone to mend the gate, Garran. Hand me the nails."],
  ] },
  // the company before it was a company (DIRECTION.md, the director's fifteen scenes): Garran funny without meaning it
  { id: 'ride', pri: 2, when: (c) => c.s >= 1 && c.s < 3, lines: () => [
    [null, "Camp, in a stubble field. Garran is teaching Wren to ride his horse. The horse has opinions."],
    ['wren', 'You said riding was easy.'],
    ['garran', 'It is.'],
    ['wren', "I've fallen off twice."],
    ['garran', 'Three times.'],
    ['wren', "The first one doesn't count."],
    ['garran', "I'm sure the horse agrees."],
    ['wren', 'Did you ever fall off?'],
    ['garran', 'Once. In front of the king.'],
    ['wren', 'What happened?'],
    ['garran', 'He fell off laughing.'],
    ['wren', 'Really?'],
    ['garran', 'No. Get back on.'],
  ] },
  { id: 'corlis-stew', pri: 2, when: (c) => c.s >= 2, lines: () => [
    [null, 'Camp. Corlis has cooked. Everyone is looking at the pot.'],
    ['maud', 'What is it?'],
    ['corlis', 'Stew.'],
    ['maud', 'I know what you call it.'],
    ['ansel', 'We should be grateful.'],
    ['maud', "You haven't tasted it."],
    ['ansel', 'Gratitude comes before understanding.'],
    ['corlis', 'Finally. A man of faith.'],
    ['garran', 'Give me another bowl.'],
    ['wren', 'You actually like it?'],
    ['garran', "It's warm."],
  ] },
  // the morning the spring's last line answers (endings.js father): nothing here explains it, and nothing there recalls it
  { id: 'bread', pri: 3, major: true, when: (c) => c.s >= 1, lines: () => [
    [null, 'Camp, early. Garran is cutting the bread.'],
    ['wren', 'Garran?'],
    ['garran', 'Mm.'],
    ['wren', 'Did you ever want children?'],
    ['garran', 'Pass the bread.'],
    ['wren', "That's not an answer."],
    ['garran', "It's getting cold."],
    [null, 'She passes him the bread.'],
  ] },
];

// ---------------------------------------------------------------- Act III: the sisters, and a few small things
const SERA = 'Princess Seraphine';
const LATER = [
  // her first night out of the square (docs/PROSE_DRAFTS.md IV, and the fifteen scenes 9): nothing about thrones
  { id: 'sisters', pri: 9.5, after: true, when: (c) => !!c.flags.square && !c.gone.has(SERA), lines: (c) => [
    [null, 'Camp. Seraphine has slept in the field before: in a war, in a pavilion, on a carpet. She looks at the blanket.'],
    ['seraphine', 'It smells of smoke.'],
    ['wren', 'Most things do.'],
    ['seraphine', 'Where does one change?'],
    [null, 'Wren points at some trees.'],
    ['seraphine', '...Oh, excellent.'],
    [null, 'Later, with the fire low and the others asleep, the sisters sit up.'],
    ['seraphine', 'Did you have a governess?'],
    ['wren', 'Garran.'],
    ['seraphine', 'A music master?'],
    ['wren', 'Garran.'],
    ['seraphine', 'Dancing?'],
    ['wren', 'Old Nan tried.'],
    ['seraphine', 'I had seventeen banquets last winter. I was not allowed to eat at any of them.'],
    [null, 'Wren holds out a piece of bread.'],
    ['seraphine', 'Is that all you have?'],
    ['wren', "There's cheese somewhere."],
    ['seraphine', "I'd like some cheese."],
    [null, 'They find the cheese.'],
    ['seraphine', 'My mother sat with me when I was ill. She told dreadful stories. She forgot everybody\'s names.'],
    ['seraphine', 'When I learned she wasn\'t my mother, I spent a year deciding whether those nights were lies.'],
    ['wren', 'Were they?'],
    ['seraphine', 'No. But then men who knew my ancestors\' names began telling me what my childhood meant.'],
    ['wren', 'Do you hate them? The ones who raised you?'],
    ['seraphine', "That's the inconvenient thing. I love them. I miss them. And I'm furious with them."],
    ...(c.w.has('garran') ? [
      ['seraphine', '...Is your knight always that loud when he sleeps?'],
      ['wren', 'Usually worse. Twelve years of practice.'],
      [null, 'Seraphine laughs: a sudden, ugly laugh. She covers her mouth at once. Wren decides she likes it.'],
    ] : [[null, 'Neither of them says anything else. Wren puts more wood on the fire, and they watch it.']]),
  ] },
  // the morning the snare-wire was kept for (vale.js, rooms.js SISTER.parley; docs/screenplay, Act III scene 1): no moral
  { id: 'morning', pri: 9.4, when: (c) => !!c.flags.square && !c.gone.has(SERA) && c.seen('sisters'), lines: () => [
    [null, 'Before light. Wren is crouched at a gap in the hedge with the snare-wire. Seraphine comes up behind her.'],
    ['wren', 'You walk like a dropped tray.'],
    ['seraphine', 'I was taught to be heard coming. It is considered polite.'],
    [null, 'Wren holds out the wire. Seraphine takes it the way one takes a document.'],
    ['wren', "A loop. The size of your fist. A hand's width off the ground."],
    [null, 'Seraphine makes a loop. It is the size of a serving dish.'],
    ['wren', 'That would catch a calf.'],
    ['seraphine', 'Then we shall have veal.'],
    [null, 'She makes it again, and again. The fourth is nearly right. She looks round for somebody to tell.'],
    [null, 'There is only Wren, who is looking at the hedge. They set it, and sit down in the wet grass.'],
    ['seraphine', 'What happens now?'],
    ['wren', 'Mostly nothing.'],
    [null, 'Mostly nothing happens. Seraphine does not ask what time it is.'],
    [null, 'When the sun is over the hedge the snare is empty. Wren coils the wire and holds it out.'],
    [null, 'Seraphine puts it inside her cuff, on the left.'],
  ] },
  // the pedlar's umbrella (hollowfolk.js): never explained
  { id: 'umbrella', pri: 7, when: (c) => !!c.found.umbrella && c.s >= 2, // was gated on the square, after which there is no camp: unreachable (fourth-pass reach check)
    lines: (c) => [
    [null, "Camp. It hasn't rained for nine days. The umbrella on Wren's pack is dripping."],
    c.has('Rook') ? ['rook', 'Told you.'] : [null, 'Nobody mentions it.'],
  ] },
  // more joy in Acts II and III (DIRECTION.md, the fourth pass): not comic relief, evidence the world is worth saving
  // joy waits for the major talks and Merrin's readings, never instead of them (fourth-pass reach check). The pot drum
  // moved to Thale's ferry-house night (exile.js), where every route passes
  { id: 'knucklebones', pri: 6.8, when: (c) => c.s >= 3, lines: () => [
    [null, 'Tamsin has won at knucklebones every night since Greywater. Tonight Ansel wins.'],
    ['tamsin', 'Again.'],
    ['ansel', 'I would rather retire undefeated.'],
    ['tamsin', 'You have been undefeated for one game.'],
    ['ansel', 'It has been the best game of my life.'],
  ] },
];

// ---------------------------------------------------------------- raised by what happened in battle
const BATTLE = [
  { id: 'saved', pri: 9, major: true, after: true, when: (c) => c.chron.firsts.garranSavedWren && c.w.has('garran'), lines: () => [
    [null, 'After the fight. Wren is cleaning her blade more carefully than it needs.'],
    ['wren', "I had him. You didn't need to ride in."],
    ['garran', 'You had him the way a fish has the hook.'],
    ['wren', '...Thank you.'],
    ['garran', "Don't. Next time I'll be slower, and you can save yourself."],
  ] },
  { id: 'close', pri: 8, major: true, after: true, when: (c) => c.chron.firsts.wrenCloseCall && !(c.last && c.last.firsts.includes('garranSavedWren')), lines: () => [
    [null, 'After the fight. Ansel is binding Wren\'s arm.'],
    ['wren', "It's a scratch."],
    ['ansel', "It's a scratch the length of my hand. Hold still."],
    ['wren', 'Where is Garran?'],
    ['ansel', "Seeing to the horses. He hasn't said a word since you went down on one knee. That's how frightened he was."],
  ] },
  { id: 'hew', pri: 9, major: true, after: true, when: (c) => c.chron.firsts.corlisFellPennant && c.w.has('corlis'), lines: () => [
    [null, 'After the fight. Corlis is standing over one of the Pennant dead.'],
    ['corlis', 'Wat Lasker. He taught me to throw an axe.'],
    ['wren', "You didn't have to fight him."],
    ['corlis', "He didn't have to be here. We both chose. I chose later, that's all."],
    ['maud', "I'll help you bury him."],
    ['corlis', '...You don\'t trust me.'],
    ['maud', "No. I'll help you bury him anyway."],
  ] },
  // Maud and Corlis: what changes her mind is what he does for someone, not whom he kills (DIRECTION.md, second pass)
  { id: 'guard', pri: 9, major: true, after: true, when: (c) => c.chron.firsts.corlisSavedMaud && c.w.has('corlis'), lines: () => [
    [null, 'After the fight. Maud is unstringing her bow, slowly, so that her hands have something to do.'],
    ['maud', "You crossed the whole field. I'd have shot him from where I stood."],
    ['corlis', "You'd stopped standing. And I haven't got a bow."],
    ['maud', 'Wren had you holding the left. You left it.'],
    ['corlis', "Then I'll tell her I left it. Whatever she gives me for it, I'll take."],
    ['maud', "...No. I'll tell her. You go and get that cut seen to before Ansel has to come looking."],
  ] },
  { id: 'wheel', pri: 6, major: true, when: (c) => c.found.wheel != null && c.w.has('corlis') && c.w.has('maud'), lines: () => [
    [null, 'Camp. Corlis is holding his hands out to the fire, palms up. They are blistered right across, from the mill-wheel.'],
    [null, 'Maud takes them without asking, and binds them with strips of her own spare shirt. Not gently.'],
    ['maud', 'You were at the fords mill. The day it burned.'],
    ['corlis', 'I was. I held the horses. I told myself that made it different.'],
    ['maud', 'Did it?'],
    ['corlis', "No. That's why I put the wheel back on its axle. It was the only thing I could think of to do with my hands."],
    ['maud', "...Keep them still, then. You've done enough with them for one day."],
  ] },
  { id: 'cards-again', pri: 5, when: (c) => c.seen('cards') && (c.seen('hew') || c.seen('wheel') || c.seen('guard')) && c.w.has('maud'), lines: () => [
    ['maud', 'Deal me in.'],
    ['corlis', "A copper a round. Left sleeve's empty. You can check."],
    ['maud', "I did, while you were sleeping. There was a queen of ash in it. I took it. Deal."],
  ] },
  { id: 'ledger', pri: 6, when: (c) => c.top === 'Maud Fenner' && c.w.has('garran'), lines: () => [
    [null, 'Camp. Tobin has been telling everyone that Maud outranks Garran now.'],
    ['garran', "I'm told you outrank me."],
    ['maud', 'Only in Tobin\'s head.'],
    ['garran', "That's the only place anyone's ever outranked me."],
    ['maud', "Then I'll try not to let it go to mine, Sir Knight. Fetch the water."],
  ] },
  { id: 'burned', pri: 9, major: true, after: true, when: (c) => c.chron.firsts.villageLost && c.w.has('maud'), lines: () => [
    [null, 'After the fight. Smoke is still coming off the village.'],
    ['maud', 'We let them burn it. We were that close, and we let them burn it.'],
    ['wren', "We'd have lost the flank."],
    ['maud', "The flank doesn't have a roof to go home to."],
    ['garran', "She chose. That's what choosing costs. Don't make her sorry for it."],
    ['maud', "I'm not making her sorry. I'm making her remember."],
  ] },
  { id: 'walked', pri: 7, after: true, when: (c) => c.last && c.last.kind === 'chapter' && c.last.flawless && c.w.has('garran'), lines: () => [
    [null, 'After the fight. The company is counting heads, and the count comes out right.'],
    ['Tobin the Drover', 'Everyone walked home.'],
    ['garran', 'Everyone walked home.'],
    ['wren', 'You say it like it surprises you.'],
    ['garran', 'The last time I counted heads after a fight was Saltmere.'],
  ] },
  { id: 'count', pri: 6, when: (c) => c.chron.streak >= 4 && c.beaten >= 3, lines: () => [
    [null, 'Camp. The fire is bigger than it needs to be. Somebody is singing about the fords, badly.'],
    ['maud', "That's four camps broken since the new moon. The Pennants will start sending captains who can count."],
    ['wren', 'Let them.'],
    ['garran', "That's what Odo said about us."],
  ] },
];

// ---------------------------------------------------------------- what the company did about the bands
// (bands.js has the bands; these are the company arguing about the answers it chose)
const ROADS = [
  { id: 'jory', pri: 5, when: (c) => c.fate('b1') === 'fed', lines: (c) => [
    [null, 'Camp. Maud is counting sacks, out loud.'],
    ['maud', 'That was two days of bread we gave Jory Pask.'],
    ['wren', "They'd have taken it anyway. And someone with it."],
    ['garran', "Or taken it from the next farm. You bought that farm a winter."],
    ['maud', "I know what she bought. I'm saying what it cost. Somebody has to say it."],
  ] },
  { id: 'carrow', pri: 5, major: true, when: (c) => c.fate('b3') === 'spared', lines: () => [
    [null, 'Camp, on the Point road. Ide Carrow\'s fires are just visible down the coast.'],
    ['garran', "They're still Pennants."],
    ['maud', "They're the Point's Pennants. The Point chose them. Nobody chose Odo."],
  ] },
  { id: 'carrow-broken', pri: 6, major: true, when: (c) => c.fate('b3') === 'driven', lines: () => [
    [null, 'Camp. Maud has her back to the fire.'],
    ['maud', 'The Point has had two raids since we ran Carrow off its road.'],
    ['wren', "We didn't know."],
    ['maud', "No. Now we do."],
    ['ansel', "Then the next band we meet, we ask first."],
  ] },
  { id: 'tolley', pri: 7, major: true, when: (c) => c.fate('b4') === 'joined', lines: (c) => [
    [null, "Camp. Bram Tolley's men have pitched their tents a little apart from everyone else's."],
    ['maud', "Last week Tolley's men were taking tolls off that road."],
    ['garran', "Twelve years ago they were holding it for the king."],
    c.w.has('corlis') ? ['corlis', "And in between they were me. Give them what you gave me."] : ['ansel', "And in between, they were hungry. Most of the march has been, one winter or another."],
    c.w.has('corlis') ? ['maud', "What I gave you was a hard look and a short watch."] : ['maud', "Then they get fed, and they get watched."],
    c.w.has('corlis') ? ['corlis', "And it worked, didn't it?"] : ['ansel', "Then give them that. It's a start."],
    ['Sergeant Bram Tolley', '(from the dark) We can hear you, Maud Fenner.'],
    ['maud', "Good. Saves me saying it twice."],
  ] },
  { id: 'ferrier', pri: 7, major: true, when: (c) => c.fate('b5') === 'beaten', lines: (c) => [
    [null, 'Camp, at the forest edge. The fire has been quiet since the cage-cart.'],
    ['ansel', 'Some of them don\'t need a reason, do they?'],
    ['garran', "No. Those are the easy ones to fight. The hard ones have reasons: most of the rest of the march."],
    ...(c.found.cartLost ? [['ansel', 'And the five on the coast road?'], ['garran', "I'll be asking after that cart in every port from here to Veyr, for as long as I've a horse."], ['ansel', 'Then I will ask in every chapel.']] : []),
  ] },
  { id: 'carts', pri: 7, major: true, when: (c) => c.fate('b6') === 'beaten', lines: () => [
    [null, 'Camp. Ansel is sitting apart, with his hands together.'],
    ['wren', 'Say it.'],
    ['ansel', 'There were children in those carts.'],
    ['wren', 'There were spears on top of them.'],
    ['ansel', "Both. I'm not blaming you, Wren. I'm making sure someone says it out loud, so it doesn't go quiet in you."],
  ] },
  { id: 'carts-sent', pri: 5, major: true, when: (c) => c.fate('b6') === 'sent', lines: () => [
    [null, 'Camp. Supper is thin.'],
    ['maud', 'Three days of meal, and geese that never once looked grateful.'],
    ['garran', 'Give Wren mine. She leads tomorrow.'],
    ['wren', "No. Same as everyone. If I'm hungry I'll know what I'm asking of them."],
    ['wren', 'Wennick has the land.'],
    ['maud', "Wennick has a gate too. Let's hope it's open this year."],
  ] },
];

// ---------------------------------------------------------------- how Greywater fell (siege.js), as the camp argues it
const SIEGE_TALK = [
  { id: 'dunmore', pri: 8, major: true, when: (c) => c.flags.greywaterHow === 'turncoat', lines: () => [
    [null, 'Camp, the night after Greywater. Edda Dunmore has pitched her tent on the far side of the road, alone.'],
    ['garran', 'She opened the gate for us. Next year she opens it for someone else.'],
    ['corlis', "Or next year she's found someone worth keeping it shut for."],
    ['wren', "Then we'd better be worth it."],
    ['garran', '...Lords never learn that part. They think the coin is the loyalty.'],
    ['tamsin', "The coin was the problem. I just turned it over."],
  ] },
  { id: 'sluice', pri: 8, major: true, when: (c) => c.flags.greywaterHow === 'sluice', lines: () => [
    [null, 'Camp, the night after Greywater. The company is scraping moat mud off everything it owns.'],
    ['tamsin', 'That sluice is older than the sea wall. Gold in its joints; the Empire built its wall round it, eagle and all. Vantry never wondered.'],
    ['maud', 'My cousin\'s man knew.'],
    ['tamsin', 'Your cousin\'s man should be at the College.'],
    ['maud', "He'd hate it. No fish."],
  ] },
  { id: 'waited', pri: 8, major: true, when: (c) => c.flags.greywaterHow === 'sortie', lines: () => [
    [null, 'Camp, the night after Greywater.'],
    ['wren', "Seven turns of sitting in the rain while he looked at us over the wall. I thought we'd lost our nerve."],
    ['garran', "Most of war is waiting. The rest is being ready when it stops."],
    ['wren', 'Is that from a book?'],
    ['garran', "It's from Ysolde. She said it to me the night before Saltmere."],
  ] },
];

// ---------------------------------------------------------------- after Crownfall: the other twin, as the camp sees her
const VALE_TALK = [
  // the act's last camp is hers: it outranks any battle's aftermath still waiting to be talked about
  { id: 'odile', pri: 10, major: true, when: (c) => c.s >= 3, lines: () => [
    [null, 'Camp, the last night on the vale road. Wren is asleep. Garran is not.'],
    ['garran', "Twelve years I thought I'd carried the only one out. I was proud of it, Brother. God help me, I was proud."],
    ['ansel', 'You carried the one you could carry. Agnet Fane carried the other.'],
    ['garran', 'I watched her go down the back stair and let her.'],
    ['ansel', "And because you let her, there are two of them. Neither of you was wrong that night, Garran. You were both just busy."],
  ] },
  // on the road straight after Crownfall, not at camp: the one camp before the act ends belongs to Agnet Fane
  { id: 'folds', pri: 10, major: true, after: true, when: (c) => c.s >= 3 && c.flags.riders, lines: () => RIDERS.own },
  { id: 'veyr', pri: 8, when: (c) => c.s >= 3, lines: (c) => [
    [null, 'Camp. Everyone has an opinion about the princess of Veyr, and tonight they are all being said at once.'],
    ['maud', "She paid for every sheep. I'd rather Veyr stole them. Then I'd know what it wanted."],
    ['corlis', "She hangs looters. I'd have been hanged twice before I was twenty."],
    ['tamsin', "She quoted the Concordance of Avel at me. In the original. I'm the one who quotes the Concordance."],
    ['wren', "What's the Concordance?"],
    ['tamsin', '...I will tell you on the road. It takes about a week.'],
    c.flags.crownfallHow === 'fell' ? ['maud', "And she's walking again, they say. You hit her fair, Wren. She'll know that."] : ['maud', "She wanted to know who cuts your hair. That's either a princess or a spy."],
    ['wren', 'Or a sister.'],
    ['maud', "...Or that. God help us. Two of you."],
  ] },
];

/** a conversation for each companion Ansel pulled back from the edge, and each one who fell. Each person has their
 *  own way of being hurt, embarrassed, frightened and dignified about it: no two of these share a joke. */
const MENDED = {
  wren: () => [
    [null, 'After the fight. Wren wakes on a cloak by the fire. Ansel is sitting with her. Garran is not, very deliberately, three paces off.'],
    ['ansel', 'Slowly. You lost a good deal of blood and a little of your temper.'],
    ['wren', 'Where is he?'],
    ['ansel', "Pretending to sharpen something. He's had the same edge on that blade for an hour."],
  ],
  garran: () => [
    [null, 'After the fight. Garran is asleep by the fire, snoring like a millrace in spate.'],
    ['ansel', "He'll live. Nobody that loud is dying."],
    ['wren', "He'll say he was resting his eyes."],
    ['ansel', 'Then we shall all agree that he was. It is the least we can do for a man with that much pride and that little blood.'],
  ],
  maud: () => [
    [null, 'After the fight. Ansel is sitting with Maud.'],
    ['maud', 'I saw my mother, Brother. Plain as you. She was complaining about the bread.'],
    ['ansel', 'Then you were nowhere near the end. The dead have better manners about bread.'],
    ['maud', 'You never met my mother.'],
  ],
  tamsin: () => [
    [null, 'After the fight. Tamsin is lying very still and reciting the kings of Avarre under her breath, in order, to stay awake.'],
    ['ansel', 'You missed one.'],
    ['tamsin', 'I did not. ...Which one?'],
    ['ansel', "I've no idea. I wanted you to keep counting."],
  ],
  corlis: () => [
    [null, "After the fight. Corlis wakes with Ansel's hand flat on his chest, holding him down."],
    ['corlis', 'You came for me. Across the whole field.'],
    ['ansel', 'It was not so very far.'],
    ['corlis', 'It was from where I was lying.'],
  ],
  'Tobin the Drover': () => [
    ['Tobin the Drover', 'Am I dead?'],
    ['ansel', 'No.'],
    ['Tobin the Drover', "Then I'll have the bigger bowl tonight. Dying ought to count for something, even if you didn't finish."],
  ],
  'Old Nan Ebbe': () => [
    ['ansel', 'Lie still, Nan.'],
    ['Old Nan Ebbe', "Don't fuss. I've come nearer to dying than that at my own table."],
    ['ansel', 'Whose cooking?'],
    ['Old Nan Ebbe', 'Mine. Thirty years of it. A Pennant was nothing.'],
  ],
};
const FELL = {
  garran: (won) => [
    [null, "After the fight. Garran will not be carried. He walks off with an arm over Maud's shoulders, and says it is hers over his."],
    ['wren', 'Garran. Sit down.'],
    ['garran', "When we're off the field. Not before. Not in front of them."],
    ['maud', "There's nobody left on it to see you, you stubborn old— sit down."],
    won ? ['garran', '...Help me down, then. Slowly. And not a word to Tobin.'] : ['garran', "We lost the field. I'll not be carried off it as well."],
  ],
  maud: (won) => [
    [null, 'After the fight. Maud is propped against a cart wheel, with her leg out straight and her temper out further.'],
    ['maud', "Don't look at me. I stepped in a rabbit hole and somebody hit me in it. That's the whole story. Don't improve it."],
    ['wren', 'I put you on that bank.'],
    ['maud', won ? "And I held it, from a hole. Fetch me a stick. A good one, not one of Tobin's." : "And then it went wrong, and it'd have gone wrong with anyone. Fetch me a stick."],
  ],
  ansel: () => [
    [null, 'After the fight. For once it is Brother Ansel lying down, and Maud kneeling beside him.'],
    ['ansel', 'Left side. Below the ribs. Press there, harder than you think. No, harder.'],
    ['maud', "If you're well enough to give orders you're well enough to bind it yourself."],
    ['ansel', "I could. But I shouldn't like to miss you learning. Now the long strip. Over, under, and don't tie a bow. I am not a parcel."],
  ],
  tamsin: () => [
    [null, 'After the fight. Tamsin will not let go of her satchel, not even for Ansel to look at her arm.'],
    ['tamsin', "My notes are in it. If I go, someone has to— no. I'm not going. Am I going?"],
    ['ansel', 'Not today.'],
    ['tamsin', 'Then write down that I was frightened. People always leave that out, and then nobody believes it was real.'],
  ],
  corlis: () => [
    [null, 'After the fight. They carry Corlis off the field between them, Wren at his shoulders and Maud at his feet.'],
    ['corlis', 'Put me down. You lose a field carrying the wounded.'],
    ['wren', 'Then we lose it.'],
    ['corlis', "...In the Pennants nobody would have carried me. They'd have taken my boots."],
    ['maud', "You can keep your boots. They're terrible boots."],
  ],
  'Tobin the Drover': () => [
    [null, 'After the fight. They carried Tobin off the field on a hurdle.'],
    ['Tobin the Drover', "Stop looking at me like that. I've had worse from a horse."],
    ['garran', 'Which horse?'],
    ['Tobin the Drover', "Every horse. Horses don't like me. I've made my peace with it."],
  ],
  'Old Nan Ebbe': () => [
    [null, "After the fight. They carried Old Nan off the field on somebody's door. She is more upset about the door."],
    ['Old Nan Ebbe', "That's the Pask door. It was a good door. Look what you've done to the hinges."],
    ['wren', "Nan. You're hurt."],
    ['Old Nan Ebbe', "I'm old, girl. Hurt's just old with the lid off. Somebody take that door back."],
  ],
};
Object.assign(FELL, R_FELL); Object.assign(MENDED, R_MENDED); // the recruits' own (recruits.js)
function personal(c) {
  const out = [];
  for (const name of Object.keys(c.chron.healedLow || {})) {
    if (name === 'Brother Ansel' || !FAMILIAR.has(name)) continue;
    const scene = MENDED[keyOf(name)] || MENDED[name]; if (!scene) continue;
    out.push({ id: `mended:${name}`, pri: 8, after: true, when: () => c.w.has('ansel'), lines: scene });
  }
  for (const name of Object.keys(c.chron.fell || {})) {
    if (name === 'Wren' || !FAMILIAR.has(name)) continue;
    const scene = FELL[keyOf(name)] || FELL[name]; if (!scene) continue;
    out.push({ id: `fell:${name}`, pri: 8, after: true, when: () => c.last && c.last.fell.includes(name), lines: () => scene(!!c.last.won) });
  }
  return out;
}

/** classic: the road after a death, once for each of the dead (said by whoever is left to say it) */
function graves(save, gone) {
  return (save.lost || []).filter((n) => GRAVE[n]).map((n) => ({ id: `grave:${n}`, pri: 10, after: true, when: () => true,
    lines: () => GRAVE[n].filter(([who]) => !who || !gone.has(who)) }));
}
/** everything that could be said now, best first, not yet heard */
export function available(save, { onlyAfter = false } = {}) {
  const flags = save.flags || {}, s = flags.crownfall ? 3 : flags.greywater ? 2 : flags.smoke ? 1 : 0;
  const gone = absent(save); // classic.js: the dead, and anyone sitting out a wound, are not at the fire
  const w = new Set(['wren', 'garran', 'maud', 'ansel', 'Tobin the Drover', ...(s >= 2 ? ['tamsin', 'corlis'] : [])].filter((k) => !gone.has(k)));
  const heard = save.talks || {}, chron = save.chron || { firsts: {}, healedLow: {}, fell: {}, streak: 0 };
  const roster = save.roster || {}, members = ['Wren', 'Sir Garran Vale', 'Maud Fenner', 'Brother Ansel', ...(s >= 2 ? ['Tamsin Hale', 'Corlis'] : [])].filter((n) => !gone.has(n));
  const lv = (n) => (roster[n] && roster[n].level) || 1, best = Math.max(...members.map(lv));
  const tops = members.filter((n) => lv(n) === best);
  const c = {
    s, w, chron, last: chron.last, roster, seen: (id) => !!heard[id],
    flags, found: save.found || {}, record: save.record || {},
    fate: (id) => (save.bands && save.bands[id] && save.bands[id].fate) || null,
    beaten: Object.values(save.bands || {}).filter((b) => b && b.beaten).length,
    top: best > 1 && tops.length === 1 ? tops[0] : null,
    has: (n) => hasJoined(save, n) && !gone.has(n), // a recruit who has joined, and is at the fire
    gone,
  };
  const all = [...ROAD, ...LATER, ...BATTLE, ...ROADS, ...SIEGE_TALK, ...VALE_TALK, ...R_CAMP, ...OATH, ...personal(c), ...graves(save, gone), ...supportTalks(save, (n) => !gone.has(n) && (members.includes(n) || (n === 'Tobin the Drover' ? w.has(n) : c.has(n))))].map((t) => ({ ...t, lines: (cc) => t.lines(cc).filter(Boolean) }));
  return all
    .filter((t) => !heard[t.id] && (!onlyAfter || t.after) && t.when(c))
    .filter((t) => !t.after || freshFrom(t, c)) // a battle's aftermath is only talked about until the next battle
    // a principal can only speak if walking with the company; militia and narrator always can
    .filter((t) => t.lines(c).every(([who]) => !who || ((!NAMES[who] || w.has(who)) && !gone.has(who))))
    // one fall and one mending per battle: the rest of the wounded mend off-stage
    .filter((t) => !['fell:', 'mended:', 'read:'].some((k) => t.id.startsWith(k) && Object.entries(heard).some(([h, n]) => h.startsWith(k) && n === chron.battles)))
    .sort((a, b) => b.pri - a.pri)
    .filter((t, i, list) => !['fell:', 'mended:', 'read:'].some((k) => t.id.startsWith(k) && list.findIndex((o) => o.id.startsWith(k)) !== i)) // one reading a rest, too
    .map((t) => ({ id: t.id, lines: t.lines(c), then: t.then }));
}
// Garran and the Guard's first oath (docs/HISTORY.md): he finds out the oath he thinks he broke was broken long before
// him. Knowing it opens his other rank (progress.js BRANCH); already a paladin, he becomes a keeper that night.
const G = 'Sir Garran Vale';
const OATH = [
  { id: 'oath', pri: 9, major: true, when: (c) => !!c.record.firstoath && !!(c.record.backtodoor || c.record.chainkey), lines: (c) => {
    const cls = (c.roster[G] || {}).cls;
    return [
      [null, 'Garran sits apart from the fire, turning his old badge over and over.'],
      ['ansel', "You'll wear the words off."],
      ['garran', "They're the wrong words. The oath was broken long before anyone handed it to me."],
      ['wren', 'Then what were you keeping, all that time?'],
      [null, 'He turns the badge over once more. There is no order on the back of it.'],
      ['garran', '...You. That part I chose.'],
      ...(cls === 'paladin' || !cls ? [[null, 'In the morning there are three words scratched into the back of his badge: WHO GOES DOWN.'], [null, 'Garran is now a keeper.']]
        : []),
    ];
  }, then: (save) => { const r = (save.roster[G] = (save.roster || {})[G] || { level: 3, xp: 0, gains: {} }); if (!r.cls || r.cls === 'paladin') r.cls = 'keeper'; } }, // a change of rank, not a new one: his level stands
];
/** an after-battle conversation plays on the road only if the battle just fought raised it */
function freshFrom(t, c) {
  const L = c.last; if (!L) return false;
  if (t.id === 'saved') return L.firsts.includes('garranSavedWren');
  if (t.id === 'close') return L.closeCalls.includes('Wren');
  if (t.id === 'hew') return L.firsts.includes('corlisFellPennant');
  if (t.id === 'guard') return L.firsts.includes('corlisSavedMaud');
  if (t.id === 'burned') return L.razed > 0;
  if (t.id.startsWith('mended:')) return L.healedLow.some(([a, d]) => a === 'Brother Ansel' && `mended:${d}` === t.id);
  return true; // walked, fell: their own conditions already look at the last battle
}

/** take the next conversation (marking it heard), or null */
export function nextTalk(save, opts) {
  const t = available(save, opts)[0]; if (!t) return null;
  (save.talks = save.talks || {})[t.id] = save.chron ? save.chron.battles || 1 : 1;
  if (t.then) t.then(save); // what hearing it changes (Merrin's readings make leverage)
  return t.lines;
}
