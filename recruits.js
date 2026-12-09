// The people who can join the company in Act I beyond the ones it sets out with, and everything said about them.
// The director's ensemble trial (docs/DIRECTION.md, sixth pass): three recruits, each found a different way, before the
// whole roster is committed to. Every scene here is proposed canon, for review (docs/PROPOSED_SCENES.md).
//
// save.joined = { name: order }: who has joined, in the order they came. Nothing here touches the rules of battle.
// No window access at load: the engine tests import this file.

/** the chapter specs a recruit fights with once they have joined (levels and kit then come from their own record) */
export const RECRUITS = [
  { // a cheerful opportunist, found by accident on the Hill of Lost Hats, any time after the fords
    name: 'Kit Sallow', how: 'found on the Hill of Lost Hats',
    spec: { cls: 'duelist', name: 'Kit Sallow', look: 'militia', level: 3, items: ['sword', 'vulnerary'], boost: { spd: 2, skl: 1, hp: -2, str: -1 } },
  },
  { // an eccentric herbalist who cares about lichen and not at all about kings; at Wennick only until Greywater falls
    name: 'Odile Pennywort', how: 'met at Wennick, before Greywater',
    spec: { cls: 'mender', name: 'Odile Pennywort', look: 'militia', level: 2, items: ['staff', 'vulnerary', 'vulnerary'], boost: { res: 2 } },
  },
  { // Greywater's captain at the bridge foot, if Tamsin won her over; a professional soldier who chose
    name: 'Captain Edda Dunmore', how: 'won over at Greywater',
    spec: { cls: 'duelist', name: 'Captain Edda Dunmore', look: 'militia', level: 5, items: ['sword', 'vulnerary'], boost: { hp: 3, skl: 2, def: 1 } },
  },
  { // Act II: born in the Hollowwood, joins after the forty-seventh village (hollowfolk.js); a wood is a road to them
    name: 'Rook', how: 'joined at the forty-seventh village',
    spec: { cls: 'archer', name: 'Rook', look: 'rook', level: 5, items: ['bow', 'shortbow', 'vulnerary'], boost: { hp: 2, skl: 3, spd: 2 }, woodwise: true },
  },
  { // the first optional adventure (lockhouse.js): a Greywater lock-keeper's daughter who runs wine by the old water-road.
    // In battle she drags (the Boathook); outside it she opens water-gates (the water-road to the second lock-house)
    name: 'Tansy Marrow', how: 'met on the water-stair under the cliff',
    spec: { cls: 'warden', name: 'Tansy Marrow', look: 'militia', level: 4, items: ['boathook', 'javelin', 'vulnerary'], boost: { hp: 1, skl: 3, spd: 2, def: -1 } },
  },
  { // Act II: Saltmere's guard, twelve years on Bain's vault gate; joins after the harbour chain (morna.js). Holds the line
    name: 'Dame Ysolde Marr', how: 'joined at the harbour chain, Cassiel',
    spec: { cls: 'warden', name: 'Dame Ysolde Marr', look: 'ysolde', level: 8, items: ['lance', 'javelin', 'vulnerary'], boost: { hp: 6, def: 2, skl: 3 }, holds: true },
  },
];
const BY_NAME = Object.fromEntries(RECRUITS.map((r) => [r.name, r]));
export const isRecruit = (name) => !!BY_NAME[name];
export const hasJoined = (save, name) => !!(save.joined && save.joined[name]);
/** the specs of everyone who has joined, in the order they came */
export const joinedSpecs = (save) => Object.entries(save.joined || {}).sort((a, b) => a[1] - b[1]).map(([n]) => BY_NAME[n] && BY_NAME[n].spec).filter(Boolean);
/** each recruit's sprite (art/company.js, built by tools/build_company_art.py) */
export const ART = { 'Kit Sallow': 'kit', 'Odile Pennywort': 'odile', 'Captain Edda Dunmore': 'dunmore', Rook: 'rook', 'Dame Ysolde Marr': 'ysolde', 'Tansy Marrow': 'tansy' };

/** someone joins (once): a card with their figure (dialogue.js), and a line that says how the company works now */
export function join(save, name) {
  save.joined = save.joined || {};
  if (save.joined[name] || !BY_NAME[name]) return [];
  save.joined[name] = Object.keys(save.joined).length + 1;
  const { spec } = BY_NAME[name];
  return [{ joined: { name, cls: spec.cls, level: spec.level, art: ART[name] } }, [null, '(Who goes into each battle is chosen before it.)']];
}

// ---------------------------------------------------------------- how each one joins
/** the scenes the march's GIFTS play (progress.js): c = { s, w, fate, found, flags, revisit } */
export const MEETINGS = {
  kit: (c) => [
    [null, 'Somebody is sitting in the middle of the hill wearing four hats at once, going through the band of a fifth with a knife.'],
    ['Kit Sallow', "Don't mind me. Salvage. People tuck a coin in the hatband for luck, then the wind takes the hat, and then I take the luck. It's a whole economy."],
    c.w.has('maud') ? ['maud', "The third one down. Brown, with a hole in it. That's my father's."] : ['wren', "Those aren't yours."],
    c.w.has('maud') ? ['Kit Sallow', "...Is it? (He takes it off and holds it out to her, brim first, very properly.) Then the hole's from a heron. I'd put money on a heron."] : ['Kit Sallow', "Nothing on this hill is anybody's. That's the beauty of it."],
    ['Kit Sallow', "You're the Hollowmarch lot. The ones who feed deserters. I heard you pay in stew."],
    c.w.has('garran') ? ['garran', 'We pay in stew and wounds.'] : ['wren', 'And wounds.'],
    ['Kit Sallow', "I've had both. The stew's better. Kit Sallow: I find things. Locks, mostly. I'd like to see what's past Greywater, and not on my own."],
    [null, 'Kit Sallow comes down the hill with the company. He keeps three of the hats.'],
  ],
  odile: (c) => [
    [null, "Behind the reeve's house a woman in a hat stuck all over with dried flowers is lying on her front in the road, looking at a wall through a lens."],
    ['Odile Pennywort', "Don't step there. No. There. That's crottle. It's been growing on that stone since before your grandmother's grandmother, a finger's width every fifty years. It's the only honest calendar in the march."],
    c.w.has('ansel') ? ['ansel', 'You are the herbalist the reeve spoke of.'] : ['wren', "You're the herbalist."],
    ['Odile Pennywort', "Herbs are what I do for money. Lichen is what I do for love. Hold this jar. Don't open it."],
    ['wren', "We're going to Greywater. There'll be fighting."],
    ['Odile Pennywort', "There's a lichen on the Greywater wall that grows in rings round the arrow-slits, from three hundred years of archers' breath. Get me to that wall and I'll keep your people breathing."],
    c.w.has('garran') ? ['garran', 'And if the wall comes down?'] : ['wren', 'And if the wall comes down?'],
    ['Odile Pennywort', 'Then I shall draw very quickly.'],
    [null, 'She mends people the way she looks at walls: slowly, closely, and with great interest.'],
  ],
  /** if the company never went to Wennick while she was there: what Wennick says after */
  odileGone: () => [
    [null, 'The reeve says the lichen woman went south with a carter the week Greywater fell. "To see a wall," he says. "She said you\'d know which."'],
  ],
  dunmore: () => [
    [null, "In Greywater's yard, Captain Dunmore is unbuckling Vantry's colours from her shoulder. She folds them in three, very neatly, and leaves them on the mounting block."],
    ['Captain Edda Dunmore', "Eleven years I drew Greywater's pay. Vantry's money ran out the day he put that crown on. After that it was only his."],
    ['tamsin', "You lowered the bridge before I'd finished the argument."],
    ['Captain Edda Dunmore', "You'd made it well enough. I'd been making it to myself since spring. I'm a soldier, Hale. I want somebody to soldier for who isn't lying to me about why."],
    ['garran', 'We may lie to you yet. Not about why.'],
    ['Captain Edda Dunmore', "That's better terms than I had."],
  ],
  /** won over after the castle was already open (the sluice, or Vantry's sortie): she changed sides when it cost her nothing to stay put */
  dunmoreLate: () => [
    [null, "In Greywater's yard, Captain Dunmore is unbuckling Vantry's colours from her shoulder. She folds them in three, very neatly, and leaves them on the mounting block."],
    ['tamsin', "The gate was already open when I asked you. You could have walked away with your pay."],
    ['Captain Edda Dunmore', "That's why it counts, Hale. Nobody's ever asked me when it didn't matter what I said."],
    ['Captain Edda Dunmore', "I'm a soldier. I want somebody to soldier for who isn't lying to me about why."],
    ['garran', 'We may lie to you yet. Not about why.'],
    ['Captain Edda Dunmore', "That's better terms than I had."],
  ],
};

// ---------------------------------------------------------------- after a battle (company.js, classic.js)
/** in classic, as they fall */
export const LAST = {
  'Kit Sallow': [['Kit Sallow', "Funny. I always thought I'd get lost somewhere more interesting. ...Somebody keep the hats."]],
  'Odile Pennywort': [['Odile Pennywort', 'The wall at Greywater. Rings round the arrow-slits. Somebody... draw it.']],
  'Captain Edda Dunmore': [['Captain Edda Dunmore', "Hold the line. ...That's all it ever was. Hold it."]],
  Rook: [['rook', 'Tell the counters... one knot. Grey. ...They\'ll know which.']],
  'Dame Ysolde Marr': [['ysolde', 'Held it. ...Tell the child I held it.']],
  'Tansy Marrow': [['Tansy Marrow', 'Keep it... turning. Somebody. Keep it turning.']],
};
/** in classic, the road after */
export const GRAVES = {
  'Kit Sallow': [[null, 'They bury Kit Sallow with a hat on. He would have said it was the least they could do.'], ['maud', "It's my father's. He'd have wanted it to go somewhere."], ['wren', "Kit would have taken it back off and sold it."]],
  'Odile Pennywort': [[null, 'They bury Odile Pennywort under a stone with crottle already on it.'], ['ansel', 'Three hundred years to grow over her name. She would have wanted to watch.']],
  'Captain Edda Dunmore': [[null, "They bury Edda Dunmore facing Greywater, with her sword, and nobody's colours."], ['garran', 'A soldier who chose. There are fewer of those than there are crowns.']],
  'Tansy Marrow': [[null, 'They give Tansy Marrow to the sea, from the water-stair under the cliff, the way the lock-keepers always went.'], ['maud', 'Her crew will row out tonight and ring the bell in the shallows. That\'s for her. The fish can listen.']],
  'Dame Ysolde Marr': [[null, 'They bury Ysolde Marr on the headland over Cassiel harbour, facing Saltmere, with her lance across her.'], ['garran', 'Twelve years on a gate for a man who bought her. A night with us. I should have come sooner.']],
  Rook: [[null, 'They bury Rook under an oak, in the old way of the Hollow Folk: no stone, and a knot of grey wool tied round the trunk.'], ['wren', 'The counters will know where. That\'s enough.']],
};
/** what each says over their kit: classic.js ROLE */
export const ROLES = { 'Kit Sallow': 'his sword', 'Odile Pennywort': 'her staff', 'Captain Edda Dunmore': 'her sword', Rook: 'their bow', 'Dame Ysolde Marr': 'her lance', 'Tansy Marrow': 'her boathook' };
/** carried off the field, but alive */
export const FELL = {
  'Kit Sallow': () => [
    [null, 'After the fight. Kit Sallow is sitting up, which is more than anyone expected, telling the story of his wound to anyone who passes. It gets bigger every time.'],
    ['Kit Sallow', 'Seven of them. Big ones.'],
    ['maud', 'It was one. With a pitchfork.'],
    ['Kit Sallow', 'A big pitchfork.'],
  ],
  'Odile Pennywort': () => [
    [null, 'After the fight. Ansel is binding Odile, and Odile is correcting how he does it.'],
    ['Odile Pennywort', "Yarrow, not comfrey. Comfrey's for bones."],
    ['ansel', 'I am aware of the difference.'],
    ['Odile Pennywort', "Then you're doing it on purpose, which is worse."],
  ],
  'Tansy Marrow': () => [
    [null, 'After the fight. Tansy Marrow is sitting on an upturned cart with her leg strapped, doing sums on the back of her hand.'],
    ['Tansy Marrow', 'Wages for a smuggler: fair. Wages for a smuggler who has been stabbed: higher. I\'m writing it down.'],
    ['wren', 'Nobody\'s paid.'],
    ['Tansy Marrow', 'Then I\'m very rich in arrears.'],
  ],
  'Dame Ysolde Marr': () => [
    [null, 'After the fight. Ysolde is sitting against a wall with her lance across her knees, refusing to lie down.'],
    ['garran', 'You can stop holding now.'],
    ['ysolde', 'I\'ll stop when I can stand. That\'s the rule.'],
  ],
  Rook: () => [
    [null, 'After the fight. Rook has climbed a tree to get away from being looked after, and is bleeding on it.'],
    ['ansel', 'Come down.'],
    ['rook', 'Trees are where we go when we\'re hurt. Nobody counts you up a tree.'],
    ['ansel', 'I am counting you. Come down.'],
  ],
  'Captain Edda Dunmore': () => [
    [null, 'After the fight. Dunmore has had herself carried to where she can see the whole field, and is counting the company back in.'],
    ['Captain Edda Dunmore', '...Seven. Eight. Good. Then I can lie down.'],
    ['wren', 'You could have lain down first.'],
    ['Captain Edda Dunmore', 'Not once in eleven years, girl. I shan\'t start for a scratch.'],
  ],
};
/** brought back from low by Ansel */
export const MENDED = {
  'Kit Sallow': () => [
    ['ansel', 'Hold still.'],
    ['Kit Sallow', "Brother, if I hold still you'll find out how much of my blood is borrowed."],
    ['ansel', 'All blood is borrowed. Hold still.'],
  ],
  'Odile Pennywort': () => [
    ['ansel', 'You were very nearly part of the scenery.'],
    ['Odile Pennywort', "Lichen grows on scenery. I'd have liked that. Slowly."],
  ],
  'Tansy Marrow': () => [
    ['ansel', 'Hold still. Salt water, in a wound, after a fight. You people.'],
    ['Tansy Marrow', 'Salt water\'s what my blood is, Brother. It\'s only getting some back.'],
  ],
  'Dame Ysolde Marr': () => [
    ['ansel', 'There. Lie still a moment, Dame.'],
    ['ysolde', 'The last time somebody mended me, they sold my sword to pay for it. Don\'t send me a bill, Brother.'],
  ],
  Rook: () => [
    ['ansel', 'There. You were very nearly ash.'],
    ['rook', 'Everybody is, in the end. I just wasn\'t going to be it today.'],
  ],
  'Captain Edda Dunmore': () => [
    ['ansel', 'Lie still, Captain.'],
    ['Captain Edda Dunmore', 'Report first. Who else is down?'],
    ['ansel', 'Only you.'],
    ['Captain Edda Dunmore', "Then that's acceptable."],
  ],
};

/** one conversation each at camp, with someone who isn't Wren. c.has(name): joined, and at the fire */
export const CAMP = [
  { id: 'kit-tobin', pri: 6, when: (c) => c.has('Kit Sallow') && c.w.has('Tobin the Drover'), lines: () => [
    [null, "Camp. Kit Sallow has Tobin's purse. Tobin has Kit's knife. Neither of them has said anything yet."],
    ['Kit Sallow', "...This is a very light purse, Tobin."],
    ['Tobin the Drover', 'This is a very blunt knife.'],
    ['Kit Sallow', "It's for hatbands."],
    ['Tobin the Drover', "It's for show. Give me my purse."],
    ['Kit Sallow', 'Give me my knife. There was nothing in it anyway.'],
    ['Tobin the Drover', 'There was a button. I was saving it.'],
  ] },
  { id: 'odile-tamsin', pri: 6, when: (c) => c.has('Odile Pennywort') && c.w.has('tamsin'), lines: () => [
    [null, 'Camp. Tamsin and Odile have been arguing in low voices for an hour. The rest of the fire gave up following it some time ago.'],
    ['tamsin', "You're telling me you can date a stone by what grows on it."],
    ['Odile Pennywort', "To twenty years. Crottle is slow and it never lies. It doesn't know who's king."],
    ['tamsin', 'Then tell me this. A carved stone: bare on the carved face, thick with it on the back.'],
    ['Odile Pennywort', 'Somebody turned it round and cut it fresh. It happens more than you would think. People do love an old stone with new words on it.'],
    ['tamsin', "...That's my whole profession, in one sentence."],
    ['Odile Pennywort', 'Then we should go into business. Your way convinces people. Mine only convinces lichen.'],
  ] },
  { id: 'tansy-garran', pri: 7, when: (c) => c.has('Tansy Marrow') && c.w.has('garran'), lines: () => [
    [null, 'Camp. Tansy Marrow has produced three dice from somewhere, and is losing to Garran at a game nobody else knows the rules of. She is losing very steadily.'],
    ['garran', '...You\'re losing on purpose.'],
    ['Tansy Marrow', 'Took you nine throws. My grandmother said the old Guard could count, but slowly.'],
    ['garran', 'Your grandmother knew the Guard?'],
    ['Tansy Marrow', 'She kept the water-stair. Twelve years back, the night the sky went red over Saltmere, a ship with no lights lay off the cliff till the tide turned, and put a boat in. A big man, and something small asleep under his cloak.'],
    ['Tansy Marrow', 'She took them up the cliff stair in the dark and pointed them inland, and never told a soul. Told me, when she was dying. Said the big man said thank you like it hurt him.'],
    [null, 'Garran puts the dice down.'],
    ['garran', '...It was raining.'],
    ['Tansy Marrow', 'It was.'],
    ['garran', 'Tell her thank you.'],
    ['Tansy Marrow', 'She\'s dead. Tell her yourself: she\'s in the sea off the water-stair. That\'s where we go. ...Your throw.'],
  ] },
  { id: 'dunmore-garran', pri: 6, when: (c) => c.has('Captain Edda Dunmore') && c.w.has('garran'), lines: () => [
    [null, 'Camp. Garran and Dunmore are cleaning their kit side by side and not speaking, which, among soldiers, is a conversation.'],
    ['Captain Edda Dunmore', 'You hold a lance like the old Guard.'],
    ['garran', 'I was the old Guard.'],
    ['Captain Edda Dunmore', 'I served under one of you, and my father before me. He said the Guard never asked who the king was. Only where.'],
    ['garran', "Your father was right. It's the worst thing anyone ever said about us."],
    [null, 'They go on cleaning their kit.'],
  ] },
];

// ---------------------------------------------------------------- what a recruit brings to a battle won
/** Kit finds things: after a battle the company won with him on the field and standing, a little coin from somewhere.
 *  Finite, because battles are: there is nothing here to farm. Returns the coin found (0 if none). */
export const KIT_FIND = 40;
export function kitFinds(B) {
  const kit = B.units.find((u) => u.side === 'blue' && u.name === 'Kit Sallow');
  return kit && !kit.dead && kit.hp > 0 ? KIT_FIND : 0;
}
