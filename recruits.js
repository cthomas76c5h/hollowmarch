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
    name: 'Bryony Marrow', how: 'met on the water-stair under the cliff',
    spec: { cls: 'warden', name: 'Bryony Marrow', look: 'militia', level: 4, items: ['boathook', 'javelin', 'vulnerary'], boost: { hp: 1, skl: 3, spd: 2, def: -1 } },
  },
  { // Act II: Saltmere's guard, twelve years on Bain's vault gate; joins after the harbour chain (morna.js). Holds the line
    name: 'Dame Ysolde Marr', how: 'joined at the harbour chain, Cassiel',
    spec: { cls: 'warden', name: 'Dame Ysolde Marr', look: 'ysolde', level: 8, items: ['lance', 'javelin', 'vulnerary'], boost: { hp: 6, def: 2, skl: 3 }, holds: true },
  },
  { // Act II: the College of Avel's last lamp-keeper; joins after the nine lamps (charter.js). His lamp is never out:
    // in the dark he sees further and shows what is hidden near him, and the enemy sees him (engine.js lamp)
    name: 'Master Merrin Lisle', how: 'joined at the College of Avel',
    spec: { cls: 'arcanist', name: 'Master Merrin Lisle', look: 'merrin', level: 8, items: ['tome', 'vulnerary'], boost: { hp: 12, mag: 2, def: 5, res: 3 }, lamp: 2 },
  },
  { // Act II, Phase 3 (flying): Veyr's heron scout at the harbour chain, if Wren talks her down (or the ledgers buy her) and
    // she lives. She and her heron, Sedge, cross water, wood and hill alike; every bow is their bane
    name: 'Hesper Quill', how: 'came over at the harbour chain, Cassiel',
    spec: { cls: 'fenwing', name: 'Hesper Quill', look: 'veyr', level: 8, items: ['lance', 'javelin', 'vulnerary'], boost: { spd: 2, res: 2 } },
  },
];
const BY_NAME = Object.fromEntries(RECRUITS.map((r) => [r.name, r]));
export const isRecruit = (name) => !!BY_NAME[name];
export const hasJoined = (save, name) => !!(save.joined && save.joined[name]);
/** the specs of everyone who has joined, in the order they came */
export const joinedSpecs = (save) => Object.entries(save.joined || {}).sort((a, b) => a[1] - b[1]).map(([n]) => BY_NAME[n] && BY_NAME[n].spec).filter(Boolean);
/** each recruit's sprite (art/company.js, built by tools/build_company_art.py) */
export const ART = { 'Kit Sallow': 'kit', 'Odile Pennywort': 'odile', 'Captain Edda Dunmore': 'dunmore', Rook: 'rook', 'Dame Ysolde Marr': 'ysolde', 'Bryony Marrow': 'tansy', 'Master Merrin Lisle': 'merrin', 'Hesper Quill': 'hesper' };

/** someone joins (once): a card with their figure (dialogue.js), and a line that says how the company works now */
export function join(save, name) {
  save.joined = save.joined || {};
  if (save.joined[name] || !BY_NAME[name]) return [];
  save.joined[name] = Object.keys(save.joined).length + 1;
  const { spec } = BY_NAME[name];
  // the muster tip, once: with the first recruit
  return [{ joined: { name, cls: spec.cls, level: spec.level, art: ART[name] } }, ...(save.joined[name] === 1 ? [[null, '(Who goes into each battle is chosen before it.)']] : [])];
}

// ---------------------------------------------------------------- how each one joins
/** the scenes the march's GIFTS play (progress.js): c = { s, w, fate, found, flags, revisit } */
export const MEETINGS = {
  kit: (c) => [
    [null, 'In the middle of the hill sits somebody in four hats, slitting the band of a fifth.'],
    ['Kit Sallow', "Salvage. People tuck a coin in the hatband for luck. The wind takes the hat, and I take the luck."],
    c.w.has('maud') ? ['maud', "The third one down. Brown, with a hole in it. That's my father's."] : ['wren', "Those aren't yours."],
    c.w.has('maud') ? ['Kit Sallow', "...Is it? (He hands it over, brim first.) Then the hole's from a heron."] : ['Kit Sallow', "Nothing on this hill is anybody's. That's the beauty of it."],
    ['Kit Sallow', "Kit Sallow. I find things: locks, mostly. I'd like to see what's past Greywater, and not on my own."],
    [null, 'He comes down the hill with the company, in three of the hats.'],
  ],
  odile: (c) => [
    [null, "Behind the reeve's house, a woman in a flower-stuck hat lies on her front in the road, studying a wall through a lens."],
    ['Odile Pennywort', "Don't step there. That's crottle: a finger's width every fifty years. Herbs pay me. Lichen I do for love."],
    ['wren', "We're going to Greywater. There'll be fighting."],
    ['Odile Pennywort', "There's a lichen on the Greywater wall that rings the arrow-slits. Get me to that wall and I'll keep your people breathing."],
    c.w.has('garran') ? ['garran', 'And if the wall comes down?'] : ['wren', 'And if the wall comes down?'],
    ['Odile Pennywort', 'Then I shall draw very quickly.'],
  ],
  /** if the company never went to Wennick while she was there: what Wennick says after */
  odileGone: () => [
    [null, 'The reeve says the lichen woman went south the week Greywater fell. "To see a wall. She said you\'d know which."'],
  ],
  dunmore: () => [
    [null, "In Greywater's yard, Captain Dunmore folds Vantry's colours in three and leaves them on the mounting block."],
    ['tamsin', "You lowered the bridge before I'd finished the argument."],
    ['Captain Edda Dunmore', "I'd been making it to myself since spring. I'm a soldier, Hale. I want somebody to soldier for who isn't lying to me about why."],
    ['garran', 'We may lie to you yet. Not about why.'],
    ['Captain Edda Dunmore', "That's better terms than I had."],
  ],
  /** won over after the castle was already open (the sluice, or Vantry's sortie): she changed sides when it cost her nothing to stay put */
  dunmoreLate: () => [
    [null, "In Greywater's yard, Captain Dunmore folds Vantry's colours in three and leaves them on the mounting block."],
    ['tamsin', "The gate was already open when I asked you. You could have walked away with your pay."],
    ['Captain Edda Dunmore', "That's why it counts, Hale. I'm a soldier. I want somebody to soldier for who isn't lying to me about why."],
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
  'Bryony Marrow': [['Bryony Marrow', 'Keep it... turning. Somebody. Keep it turning.']],
  'Master Merrin Lisle': [['merrin', 'Somebody... trim the wick. It smokes if you don\'t.']],
  'Hesper Quill': [['Hesper Quill', 'Somebody take Sedge to the fen. He knows the way. ...He just likes being told.']],
};
/** in classic, the road after */
export const GRAVES = {
  'Kit Sallow': [[null, 'They bury Kit Sallow with a hat on. He would have said it was the least they could do.'], ['maud', "It's my father's. He'd have wanted it to go somewhere."], ['wren', "Kit would have taken it back off and sold it."]],
  'Odile Pennywort': [[null, 'They bury Odile Pennywort under a stone with crottle already on it.'], ['ansel', 'Three hundred years to grow over her name. She would have wanted to watch.']],
  'Captain Edda Dunmore': [[null, "They bury Edda Dunmore facing Greywater, with her sword, and nobody's colours."], ['garran', 'A soldier who chose. There are fewer of those than there are crowns.']],
  'Bryony Marrow': [[null, 'They give Bryony Marrow to the sea, from the water-stair under the cliff, the way the lock-keepers always went.'], ['maud', 'Her crew will row out tonight and ring the bell in the shallows. That\'s for her. The fish can listen.']],
  'Dame Ysolde Marr': [[null, 'They bury Ysolde Marr on the headland over Cassiel harbour, facing Saltmere, with her lance across her.'], ['garran', 'Twelve years on a gate for a man who bought her. A night with us. I should have come sooner.']],
  'Master Merrin Lisle': [[null, 'They bury Merrin Lisle under the reading-room floor at Avel, on the old stone, with a lamp lit over him.'], ['tamsin', 'Twenty years he kept it lit for nobody. Now somebody will.']],
  'Hesper Quill': [[null, 'They bury Hesper Quill at the edge of the fen up the coast from Cassiel. The heron stands in the shallows all evening, and will not come when it is called.'], ['wren', 'He\'ll stay. That\'s the fen she meant.']],
  Rook: [[null, 'They bury Rook under an oak, in the old way of the Hollow Folk: no stone, and a knot of grey wool tied round the trunk.'], ['wren', 'The counters will know where. That\'s enough.']],
};
/** what each says over their kit: classic.js ROLE */
export const ROLES = { 'Kit Sallow': 'his sword', 'Odile Pennywort': 'her staff', 'Captain Edda Dunmore': 'her sword', Rook: 'their bow', 'Dame Ysolde Marr': 'her lance', 'Bryony Marrow': 'her boathook', 'Master Merrin Lisle': 'his lamp', 'Hesper Quill': 'her lance' };
/** carried off the field, but alive */
export const FELL = {
  'Kit Sallow': () => [
    [null, 'After the fight. Kit Sallow is sitting up, telling the story of his wound to anyone who passes. It gets bigger every time.'],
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
  'Bryony Marrow': () => [
    [null, 'After the fight. Bryony Marrow is sitting on an upturned cart with her leg strapped, doing sums on the back of her hand.'],
    ['Bryony Marrow', 'Wages for a smuggler: fair. Wages for a smuggler who has been stabbed: higher. I\'m writing it down.'],
    ['wren', 'Nobody\'s paid.'],
    ['Bryony Marrow', 'Then I\'m very rich in arrears.'],
  ],
  'Dame Ysolde Marr': () => [
    [null, 'After the fight. Ysolde is sitting against a wall with her lance across her knees, refusing to lie down.'],
    ['garran', 'You can stop holding now.'],
    ['ysolde', 'I\'ll stop when I can stand. That\'s the rule.'],
  ],
  'Master Merrin Lisle': () => [
    [null, 'After the fight. Merrin is sitting very upright with a cut over his eye, trimming the camp lantern.'],
    ['ansel', 'Let me see that.'],
    ['merrin', 'In a moment. It smokes if you don\'t.'],
  ],
  'Hesper Quill': () => [
    [null, 'After the fight. Hesper Quill is sitting in the reeds with her arm strapped, and the heron is standing over her like a disappointed aunt.'],
    ['Hesper Quill', 'He thinks it was my fault.'],
    ['ansel', 'Was it?'],
    ['Hesper Quill', 'Yes. Don\'t tell him.'],
  ],
  Rook: () => [
    [null, 'After the fight. Rook has climbed the highest thing in reach to get away from being looked after, and is bleeding on it.'],
    ['ansel', 'Come down.'],
    ['rook', 'Up is where we go when we\'re hurt. Nobody counts you up a tree.'],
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
  'Bryony Marrow': () => [
    ['ansel', 'Hold still. Salt water, in a wound, after a fight. You people.'],
    ['Bryony Marrow', 'Salt water\'s what my blood is, Brother. It\'s only getting some back.'],
  ],
  'Dame Ysolde Marr': () => [
    ['ansel', 'There. Lie still a moment, Dame.'],
    ['ysolde', 'The last time somebody mended me, they sold my sword to pay for it. Don\'t send me a bill, Brother.'],
  ],
  'Master Merrin Lisle': () => [
    ['ansel', 'There. Can you see?'],
    ['merrin', 'Better than I could. It\'s the lamp. It always helps to bring your own.'],
  ],
  'Hesper Quill': () => [
    ['ansel', 'There. Try the arm.'],
    ['Hesper Quill', 'It works. Sedge, look, it works. ...He isn\'t impressed, Brother. He never is.'],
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

/** Merrin's role off the field (docs/DIRECTION.md, Avel decision a): he reads what the company carried out of Avel, one
 *  account a rest. Each names an office in the capital that lied about the fire, and becomes leverage once read. */
const READINGS = {
  chronicle: [
    [null, 'Camp. Merrin has the Royal Chronicle open on his knee, and his lamp turned down to a bead.'],
    ['merrin', 'The fire-page is in the hand of the king\'s record-keeper, the Keeper of the Rolls.'],
    ['merrin', 'So is the page on King Aldren\'s fever, eight years later.'],
    ['wren', 'Same man?'],
    ['merrin', 'Same office, same ink, same lie: both pages were written before the thing they describe.'],
  ],
  scripture: [
    [null, 'Camp. Merrin reads the Starward Scripture with his lips moving, the way the old clerks were taught to.'],
    ['merrin', 'The Precentor of Starward sealed this page: the Church\'s own house. Look at the date under the seal.'],
    ['ansel', '...A week before the fire.'],
    ['merrin', 'The Star withdrew its light a week early, it seems. Somebody at Starward knew which night to be sorry about.'],
  ],
  veyrian: [
    [null, 'Camp. Merrin reads the Veyrian history aloud, translating as he goes.'],
    ['merrin', 'It names their envoy. In Avel that night, it says, and out by the west gate an hour before the gates were barred.'],
    ['tamsin', 'An hour before. Not after.'],
    ['merrin', 'Veyr\'s envoy is in the capital still. I expect he\'ll remember the hour, if he\'s shown the page.'],
  ],
  letter: [
    [null, 'Camp. Merrin has read the survivor\'s letter three times. He hasn\'t said anything.'],
    ['merrin', 'Wenna Tarle\'s letter names the man on the wall: the Captain of the Walls, who ordered no water thrown.'],
    ['garran', 'There\'s still a Captain of the Walls.'],
    ['merrin', 'There\'s always a Captain of the Walls. This one wept, she says. That makes him the one who\'ll talk.'],
  ],
};
const MERRIN_NAME = 'Master Merrin Lisle';
const MARKED = [null, '(Merrin marks the page for the hearing. It names someone who is still in office.)'];
const read = (k) => (save) => { const lev = (save.leverage = save.leverage || {}); lev.accounts = [...new Set([...(lev.accounts || []), k])]; };

/** one conversation each at camp, with someone who isn't Wren. c.has(name): joined, and at the fire */
export const CAMP = [
  ...Object.entries(READINGS).map(([k, lines]) => ({ id: `read:${k}`, pri: 8.5, when: (c) => c.has(MERRIN_NAME) && ((c.found.av || {}).carried || []).includes(k), lines: () => [...lines, MARKED], then: read(k) })),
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
    ['Odile Pennywort', 'Somebody turned it round and cut it fresh. People do love an old stone with new words on it.'],
    ['tamsin', "...That's my whole profession, in one sentence."],
    ['Odile Pennywort', 'Then we should go into business. Your way convinces people. Mine only convinces lichen.'],
  ] },
  { id: 'tansy-garran', pri: 7, when: (c) => c.has('Bryony Marrow') && c.w.has('garran'), lines: () => [
    [null, 'Camp. Bryony Marrow has produced three dice from somewhere, and is losing to Garran, very steadily, at a game nobody else knows.'],
    ['garran', '...You\'re losing on purpose.'],
    ['Bryony Marrow', 'Took you nine throws. My grandmother said the old Guard could count, but slowly.'],
    ['garran', 'Your grandmother knew the Guard?'],
    ['Bryony Marrow', 'She kept the water-stair. The night the sky went red over Saltmere, a ship with no lights put a boat in under the cliff.'],
    ['Bryony Marrow', 'A big man, with a girl asleep on his shoulder under his cloak.'],
    ['Bryony Marrow', 'She took them up the stair in the dark and pointed them inland.'],
    ['Bryony Marrow', 'Told nobody but me, dying. Said the big man said thank you like it hurt him.'],
    [null, 'Garran puts the dice down.'],
    ['garran', '...It was raining.'],
    ['Bryony Marrow', 'It was.'],
    ['garran', 'Tell her thank you.'],
    ['Bryony Marrow', 'She\'s dead. Tell her yourself: she\'s in the sea off the water-stair. That\'s where we go. ...Your throw.'],
  ] },
  // the fifteen scenes 5: left unresolved on purpose. Several chapters on, Corlis takes her watch, and nobody says why
  { id: 'ysolde-corlis', pri: 6, when: (c) => c.has('Dame Ysolde Marr') && c.w.has('corlis'), lines: () => [
    [null, 'Camp. Ysolde has been watching Corlis deal cards for an hour. She is not watching the cards.'],
    ['ysolde', 'You rode with Wat Lasker.'],
    ['corlis', 'Lots of people rode with Lasker.'],
    ['ysolde', 'The first winter after Saltmere?'],
    ['corlis', '...Yes.'],
    ['ysolde', 'And you left him.'],
    ['corlis', 'Eventually.'],
    ['ysolde', 'We held the Saltmere bridge six days that winter.'],
    ['corlis', 'I know.'],
    ['ysolde', "Waiting for Lasker's band. He'd been paid to come."],
    [null, 'The fire spits. Nobody else at it says anything.'],
    ['corlis', "I didn't know that."],
    ['ysolde', 'Well. Now you do.'],
  ] },
  { id: 'ysolde-watch', pri: 5, when: (c) => c.seen('ysolde-corlis') && c.has('Dame Ysolde Marr') && c.w.has('corlis') && !!(c.flags.exile || c.flags.throne || c.flags.square), lines: () => [
    [null, 'Camp. Ysolde has the second watch. When she comes out to take it, Corlis is already sitting in it.'],
    [null, 'She sits down beside him anyway. Neither of them says anything about bridges.'],
  ] },
  // the fifteen scenes 7: the crown's stone and the Folk's
  { id: 'rook-stone', pri: 6, when: (c) => c.has('Rook'), lines: () => [
    [null, 'Camp, by an old stone on the forest road. Cut on it, under moss: THE KING\'S FOREST. TRESPASSERS HANG.'],
    ['wren', 'The king owned all this?'],
    ['rook', 'Apparently.'],
    ['wren', 'Even the forest?'],
    ['rook', "That's what the stone says."],
    ['wren', 'What do your people say?'],
    ['rook', 'We have a stone too.'],
    ['wren', 'What does yours say?'],
    ['rook', "It's a good place to sit."],
    [null, 'Rook sits down on the king\'s stone.'],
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
