// Avel: Act II's third region, built to the Hollowwood's template (docs/DIRECTION.md, "The region template").
// The charter city of scholars, twenty years after Aldren burned it. The College rebuilt its halls in timber among the
// old stone; tonight the Ashen Hand have come to burn them again, with the five accounts of the first fire inside.
//   - the hub (ROOM): the College ruins at dusk; three of its people change the battle (the cistern, the charter table,
//     Wenna's bar). Merrin Lisle, the College's last lamp-keeper, is the recruit.
//   - the optional encounter (GUIDES, bands.js b11): the Avel road's guides, hired to bring the Ashen Hand round to the
//     College's old gates. Tamsin can talk them home; Ysolde names their price; or pay them off, or beat them.
//   - the battle (rules/campaign.js avel; dress() adds what the ruins gave, and Cassiel's ledgers): preservation under time
//   - after (afterLines()): which accounts came out; the stair-house
//   - Merrin's battle (rules/campaign.js lamps; lampsDress() starts it from the first): the College's lamps, in the dark
//   - a letter home (letter()), and leverage for the capital: the accounts the company carries
// The region's belief to test: that an official history can be trusted. Its Answerer strand (evidence only): two copies
// of one charter law, forty years apart, the right of refusal ruled out of the second.
import { HUB, POINTS, HALL_KEYS, HALL_NAMES, hallDoor, hallTiles, propTiles, places, gates, fire as FIRE } from './rules/avel-place.js';
import { avelState } from './avelwide.js';
import { note } from './progress.js';
/** a line for the company's record, once (docs/HISTORY.md: the fragments) */
const rec = (c, id) => [note(c.save, id)].filter(Boolean);

export const MERRIN = 'Master Merrin Lisle';
/** the lantern's roads (explore.js PASSES, lamp: true), read by Merrin when he walks them: the lamplighters' own marks */
export const MARKS = {
  lamproad: [
    [null, 'Merrin stops on the lamp road and puts his hand flat on a step.'],
    ['merrin', 'Lamplighters\' marks. A wick, a count, and the old word for "kept". Every fortieth step, all the way up.'],
    ['wren', 'Kept by who?'],
    ['merrin', 'It doesn\'t say. Lamplighters never sign anything. We just come back the next night.'],
  ],
  lampstair: [
    [null, 'On the cave stair, Merrin holds his lamp close to the rock.'],
    ['merrin', 'The same marks as the Spine road. And under the last one, newer: FOR WHOEVER COMES.'],
    ['merrin', 'Lamplighters don\'t write that. Somebody else has been keeping these lamps.'],
  ],
};
export const ACCOUNTS = { 'The census roll': 'census', 'The Royal Chronicle': 'chronicle', 'The Starward Scripture': 'scripture', 'A Veyrian history': 'veyrian', "A survivor's letter": 'letter', 'The scorch lines': 'floor' };

// ---------------------------------------------------------------- the hub: the College at dusk, the evening before
// The College is walked on the ground both its battles are fought on (rules/avel-place.js), painted as they paint it
// (avelwide.js avelState): the evening before; after, the same evening light on the halls the fire actually took
// (found.av.burned, written by outcome() from the battle's own ground). Where everyone stands is HUB's.
/** the ground as walked: the props stand in the way (p), and the Avel road out west is the way out (g) */
function walkGrid(rows, state) {
  const block = new Set(propTiles(state).map(([x, y]) => `${x},${y}`));
  return rows.map((r, y) => [...r].map((c, x) => (x === HUB.exit[0] && y === HUB.exit[1] ? 'g' : block.has(`${x},${y}`) ? 'p' : c)).join(''));
}
export function placeOf(c) { const field = avelState(done(c) ? { burned: av(c).burned || [] } : {}); return { field, grid: walkGrid(field.rows, fire(c) ? 'after' : 'before') }; }

/** the people of Avel, as the battle would draw them: the militia's cut, recoloured (scholars' ink-blue and ivory, a
 *  scholar's red), Merrin as himself, and the two captains in their own companies' colours */
const INK = { r: 'u', R: 't', s: 'k' }, ROYAL = { r: 'R', R: 'S', s: 'k' };
const WENNA = { cls: 'mender', look: 'militia', map: INK }, STUDENT = { cls: 'duelist', look: 'militia', map: ROYAL };
const DAUNE = { cls: 'duelist', look: 'veyr' }, TULL = { cls: 'warden', look: 'pennant' }; // Veyr's violet, Avarra's red

const done = (c) => !!c.flags.avel;
const av = (c) => c.found.av || {};
/** after the fire, and it took at least one hall */
const fire = (c) => done(c) && (av(c).burned || []).length > 0;
const burnt = (c, k) => done(c) && (av(c).burned || []).includes(k);
const carried = (c, k) => (av(c).carried || []).includes(k);
const has = (c, who) => c.w.has(who);
const ysolde = (c) => !!(c.save.joined || {})['Dame Ysolde Marr'] && !((c.save.roster || {})['Dame Ysolde Marr'] || {}).fallen;
const rook = (c) => !!(c.save.joined || {}).Rook && !((c.save.roster || {}).Rook || {}).fallen;


// ================================================================ THE COLLEGE'S OWN PEOPLE (twelfth review, Dec 15)
// New writing, for review: every line in this block is new since the narrative freeze, which the user lifted for
// exactly this (people going about Avel, and what the fire changed for each). Nothing else in the file changed in
// substance. What the College values, without anyone saying it: knowledge open to whoever walks in (a book chained
// long enough to sit down with), students from both sides of the border arguing in the same cloister, a garden kept
// for what it heals, plain cloth and ink-stained hands (no robes of office, no gold), and a charter that forbids
// blades. Rich in copies, poor in everything else: honey and copies sold at the gate.
// Each person: what they want (the intention, never said), where it puts them, a line before the fire and one after.
// Each thing: its kind (observation: the place's character; knowledge: history, culture, people; utility: what the
// battle will use; mystery: something that means more later, an existing thread only). Fewer, better.
// the College's cloth: the militia's own figures (the user's art), their greens and golds dyed. Ink-blue gowns for
// those who teach, faded grey for the oldest, a Veyrian's violet and an Avarran's red side by side at one desk, plain
// brown for the garden and the reader, the cook's linen. No gold on anyone: the College is rich only in copies
const GOWN = { G: 't', g: 'u', Y: 'T', y: 't' }, FADED = { g: 'i', G: 'L', Y: 'm', y: 'l' }, PLAIN = { g: 'q', G: 'p', Y: 'V', y: 'v' };
const VIOLET = { g: 'Z', G: 'A', Y: 'a', y: 'A', r: 'Z', R: 'A' }, CRIMSON = { y: 'r', Y: 'R', g: 's', G: 'r' };
const SMOCK = { y: 'q', Y: 'p' }, LINEN = { g: 'x', G: 'v' }, WHITE = { r: 'V', R: 'w', s: 'x' };
/** a walk back and forth along one row, a tile at a time (interior.js routes) */
const along = ([ax, y], [bx]) => { const d = Math.sign(bx - ax), out = []; for (let x = ax; x !== bx + d; x += d) out.push([x, y]); return out; };
const pace = (a, b) => [...along(a, b), ...along(b, a).slice(1, -1)];
const restAt = (ends, ms) => (n) => (ends.some(([x, y]) => n.x === x && n.y === y) ? ms : 0);
/** the first hall still standing, where the students have camped (or the refectory, if none is) */
const shelter = (c) => ['veyrian', 'chronicle', 'scripture', 'letter'].find((k) => !burnt(c, k)) || 'none';

export const AVEL_LIFE = {
  // utility: where each account lies, said at its door as the battle has it (rules/avel-place.js places: account)
  doors: {
    chronicle: [null, "The crown's hall, the College's great hall. Just inside, left of the door: the Royal Chronicle, on a stand where the crown can see it."],
    scripture: [null, 'The chapel-library, standing open. Up the nave from the door, near the far end: the Starward Scripture, on the altar-shelf.'],
    veyrian: [null, 'The Veyrian hall. Their history is at the far end, straight back from the door.'],
    letter: [null, "The east hall. Wenna's letter is in a case at the back, straight in from the door. The birch outside is close enough to touch the eaves."],
  },
};

export const AVEL_PEOPLE = [
  // the walking scholar. Intention: his duty to his students, whatever the evening brings
  { id: 'lecturer', name: 'a lecturer', npc: true, at: HUB.people.lecturer[0], sprite: { cls: 'mender', look: 'militia', map: GOWN },
    route: pace(...HUB.people.lecturer), pace: 380, rest: restAt(HUB.people.lecturer, 2600), when: (c) => !fire(c), lines: (c) => [done(c)
      ? [null, '"Sunset lecture, as usual. Four students and a dog. I have never been so glad to see a dog."']
      : [null, '"I give the sunset lecture on the first fire. Usually four students and a dog. Tonight everyone wants to know what time it starts."']] },
  { id: 'lecturer2', name: 'the lecturer', npc: true, at: HUB.people.lecturerAfter, sprite: { cls: 'mender', look: 'militia', map: GOWN }, when: fire, lines: (c) => [
    [null, 'The lecturer is on the cloister walk, sorting leaves into three piles: legible, half, and ash that was writing once.'],
    [null, (av(c).carried || []).length >= 3 ? '"The first pile is taller than I dared hope. Tonight\'s lecture will run long."' : '"We keep the third pile too. We\'re a college. We don\'t know how to throw anything away."'],
  ] },
  // the two students, a Veyrian and an Avarran at one desk. Intention: each wants to prove their reading right
  { id: 'students', name: 'two students', npc: true, at: HUB.people.students[0], sprite: { cls: 'duelist', look: 'militia', map: VIOLET },
    with: [{ at: HUB.people.students[1], sprite: { cls: 'mender', look: 'militia', map: CRIMSON }, flip: true }], when: (c) => !fire(c), lines: (c) => (done(c)
      ? [[null, '"Harvest." "Tax." They have not stopped, and they look as if they never mean to.']]
      : [[null, 'Two students over one manuscript, both pointing at the same word.'], [null, '"It says harvest." "It says tax." "In this province it was the same word." They both look delighted.']]) },
  ...Object.entries(HUB.people.displaced).map(([k, [a, b]]) => ({
    id: `students-${k}`, name: 'two students', npc: true, at: a, sprite: { cls: 'duelist', look: 'militia', map: VIOLET },
    with: [{ at: b, sprite: { cls: 'mender', look: 'militia', map: CRIMSON }, flip: true }], when: (c) => fire(c) && shelter(c) === k,
    lines: () => [[null, `The two students are camped on the step of ${k === 'none' ? 'the refectory' : HALL_NAMES[k]}. "Forty of us in there now. Somebody snores in three languages."`]] })),
  // the old scholar. Intention: to finish his life's work before he dies. It is kept in the crown's hall
  { id: 'oldscholar', name: 'an old scholar', npc: true, at: HUB.people.oldScholar, sprite: { cls: 'arcanist', look: 'militia', map: FADED }, when: (c) => !burnt(c, 'chronicle'), lines: (c) => (done(c)
    ? [[null, '"Line nine hundred and four," says the old scholar. "Still doesn\'t scan." He has never looked happier.']]
    : [[null, 'An old scholar on a bench under the arcade, a page on his knee and a pen behind each ear.'],
      [null, '"Forty years I\'ve been putting one Veyrian poem into Avarran. It doesn\'t scan. Third desk in the crown\'s hall, if you want to make it worse."']]) },
  { id: 'oldscholar2', name: 'the old scholar', npc: true, at: HUB.people.oldScholarAsh, sprite: { cls: 'arcanist', look: 'militia', map: FADED }, when: (c) => burnt(c, 'chronicle'), lines: (c) => [
    [null, "The old scholar is in the ash of the crown's hall, turning it over with a stick."],
    [null, '"Third desk. About here."'],
    carried(c, 'chronicle') ? [null, '"They carried out the Chronicle. Right choice. Nobody needs a poem that doesn\'t scan."'] : [null, 'He finds the corner of a page, reads it, and puts it in his pocket.'],
  ] },
  // the gardener. Intention: to keep the knowledge that heals, as well as the knowledge that argues
  { id: 'gardener', name: 'the gardener', npc: true, at: HUB.people.gardener[0], sprite: { cls: 'mender', look: 'militia', map: SMOCK },
    route: pace(...HUB.people.gardener), pace: 900, rest: () => 2200, when: (c) => !fire(c), lines: (c) => [done(c)
      ? [null, '"Nobody burned. A whole bed of self-heal and nobody to use it on." She looks happier than anyone in Avel.']
      : [null, 'The gardener does not look up from the self-heal. "Every bed\'s labelled. The students still eat the rue. Scholars."']] },
  { id: 'gardener2', name: 'the gardener', npc: true, at: HUB.people.gardenerAfter, sprite: { cls: 'mender', look: 'militia', map: SMOCK }, when: fire, lines: () => [
    [null, 'Bedrolls by the garden gate. The gardener has picked the self-heal to the stalk, for the burns. "Thin bed next year," she says. That is all she says.'],
  ] },
  // the cook. Intention: to keep the College running, fire or no fire
  { id: 'cook', name: 'the cook', npc: true, at: HUB.people.cook[0], sprite: { cls: 'reaver', look: 'militia', map: LINEN },
    route: pace(...HUB.people.cook), pace: 500, rest: restAt(HUB.people.cook, 2000), lines: (c) => [!done(c)
      ? [null, 'The cook, with an armful of leeks. "Every scholar here hates leeks. Every scholar here eats them. That\'s a college."']
      : fire(c) ? [null, '"Soup for the scholars, soup for the soldiers, soup for anyone who stands still." He does not. "More leeks."']
        : [null, '"A night like that and not a roof lost. I\'m making the good soup. Not leeks."']] },
  // the reader. Intention: an hour with a book nobody will ask her for
  { id: 'reader', name: 'a reader', npc: true, at: HUB.people.reader, sprite: { cls: 'arcanist', look: 'militia', map: PLAIN }, flip: true, lines: (c) => (!done(c)
    ? [[null, 'A woman reading under an apple tree, a finger in her place. "I\'m meant to be in the library. Don\'t tell them." She turns a page.']]
    : burnt(c, 'scripture')
      ? [[null, 'The reader is under her apple tree. The book in her lap is the only one off her shelf that wasn\'t in the library last night.'], [null, '"I\'m never going back inside," she says, and turns a page.']]
      : [[null, '"Back in the library, officially," she says, from under the apple tree.']]) },
  // the white coats on the stair-house steps (the intro says they are there; now they are). The evening before only
  { id: 'whitecoats', name: 'white coats', npc: true, at: HUB.people.whiteCoats[0], sprite: { cls: 'duelist', look: 'ashen', side: 'red', map: WHITE },
    with: [{ at: HUB.people.whiteCoats[1], sprite: { cls: 'duelist', look: 'ashen', side: 'red', map: WHITE } }], when: (c) => !done(c), lines: () => [
      [null, "Two of the Inquisitor's men on the stair-house steps, in white coats that have never been near a fire. They watch Wren, and say nothing."],
    ] },
];

export const AVEL_THINGS = [
  { id: 'garden', name: 'the physic garden', kind: 'observation', at: POINTS.garden, lines: (c) => [fire(c)
    ? [null, 'The physic garden, picked to the stalks. The stakes still name what grew there.']
    : [null, 'Every bed has a stake and every stake a name, in three languages. Under RUE someone has added: NOT FOR EATING. AGAIN.']] },
  { id: 'well', name: 'the well', kind: 'observation', at: [POINTS.well], lines: (c) => [fire(c)
    ? [null, "The College well, and a line of buckets beside it that wasn't there yesterday."]
    : [null, 'The College well. A notice on the post: SCHOLARS WILL NOT WASH INK IN THE WELL. Under it, in another hand: WHICH SCHOLARS?']] },
  { id: 'basin', name: 'a stone basin', kind: 'observation', at: [POINTS.basin], lines: (c) => [burnt(c, 'scripture')
    ? [null, 'The basin by the garden gate. Cut in the rim: WASH BEFORE THE BOOKS. The water is grey with ash.']
    : [null, 'A stone basin by the garden gate. Cut in the rim: WASH BEFORE THE BOOKS.']] },
  { id: 'lectern', name: 'a chained book', kind: 'knowledge', at: [POINTS.lectern], lines: (c) => [fire(c)
    ? [null, "The lectern's book is gone. The chain is still there. Someone has tied a ribbon to the end of it, to keep the place."]
    : [null, 'A book chained to a lectern under the arcade, open to whoever comes by. The chain is long enough to sit down with it.']] },
  // mystery: Avel's empty presses, whose shelf-marks Merrin finds again under the capital (docs/HISTORY.md: avelshelves)
  { id: 'shelves', name: 'the library window', kind: 'mystery', at: [POINTS.shelves], lines: (c) => (burnt(c, 'scripture')
    ? [[null, 'Where the library window was: ash, and one charred shelf-board with a number on it, that never held a book.']]
    : [[null, 'Through the library window: shelf-marks running on past the last book, whole presses numbered and empty.'], [null, 'Nobody in the College can say where those went. "Before my time," says everyone.']]) },
  { id: 'table', name: 'a stone table', kind: 'observation', at: [POINTS.table], lines: (c) => [done(c)
    ? [null, 'The stone table. The cards are squared into a neat pile, as if someone means to come back for the game.']
    : [null, 'A stone table on the old stone, worn smooth by elbows. A bottle, a hand of cards, no blades.']] },
  // utility: the cistern wheel, where the battle has it (charter.js dress: places.cisternWheel)
  { id: 'wheel', name: 'an iron wheel', kind: 'utility', at: [POINTS.wheel], lines: (c) => [done(c)
    ? [null, 'The cistern wheel, beside the reading-room door. Somebody has oiled it since.']
    : c.found.avCistern ? [null, 'The cistern wheel, beside the reading-room door. Under the east walk, Merrin says, there is still water.']
      : [null, 'An iron wheel beside the reading-room door, rusted stiff, on a shaft that goes down into the stone.']] },
];
// ================================================================ end of the College's own people

export const ROOM = {
  id: 'avel', name: 'the College of Avel', place: placeOf, start: HUB.start, leave: 'go back to the Avel road',
  solid: HUB.solid + 'p', exits: 'g',
  onEnter: (c) => { c.found.avIn = (c.found.avIn || 0) + 1; },
  intro: (c) => {
    if (done(c)) return c.found.avBack ? [] : (c.found.avBack = 1, [[null, `The College is sweeping out its ash. ${(av(c).carried || []).length >= 3 ? 'Its scholars are copying the accounts the company carried out, all night, by lamplight.' : 'The scholars sift the ash of the halls for anything with writing on it.'}`]]);
    if (c.found.avIn > 1) return [];
    return [
      [null, 'Avel at dusk. Old stone foundations, unscorched, and on them the College\'s newer halls, in timber. Birch has grown up through everything else.'],
      [null, 'There is smoke beyond the east halls, and lantern-light on the stair-house steps: white coats.'],
      ['tamsin', 'Twenty years ago King Aldren burned this city. Five accounts of why are kept here, and no two of them agree.'],
      ['tamsin', 'If the Ashen Hand are back, they\'ve come to burn the books that disagree with them.'],
      ['wren', 'Then tonight we find out who here will help us keep them.'],
    ];
  },
  farewell: (c) => (done(c) ? null : {
    yes: 'stand with the College tonight', no: 'go back out on the Avel road first', away: true,
    lines: [[null, 'The company waits in the reading room, under its one lamp. After midnight the birch beyond the east halls begins to crackle.']],
  }),
  npcs: [
    { id: 'merrin', name: 'the lamp-keeper', npc: true, at: HUB.people.merrin, sprite: { name: MERRIN, cls: 'arcanist', look: 'merrin' }, when: (c) => !done(c), lines: (c) => (c.found.avCistern ? [
      [null, '"The cistern wheel is by the reading-room door," says Merrin. "Turn it before the fire comes, and the east walk floods."'],
    ] : [
      [null, 'An old man on the reading-room step, trimming a wick with his thumbnail. Every other lamp in the College is cold.'],
      [null, '"Merrin Lisle. The College\'s lamp-keeper, which is to say the last one. Under the charter, a reading room is never dark."'],
      ['wren', 'They\'re going to burn the halls.'],
      [null, '"Again. Yes. The College had a fire-cistern, under the east walk. Nobody has turned the wheel in twenty years. I can show you where it is."'],
    ]), after: (c) => { c.found.avCistern = 1; } },
    { id: 'officers', name: 'two officers at a table', npc: true, at: HUB.people.officers[0], sprite: DAUNE, with: [{ at: HUB.people.officers[1], sprite: TULL, flip: true }], when: (c) => !done(c), lines: (c) => (c.found.avTruce ? [
      [null, 'Captain Daune and Captain Tull are playing cards for nothing. A Veyrian and an Avarran at one table. "Under the charter," says Tull.'],
    ] : [
      [null, 'A table on the old stone. At it, a Veyrian captain in violet and an Avarran captain in red, with a bottle between them and no blades.'],
      [null, '"Mireille Daune, of Veyr. This is Brannoc Tull. We meet here when our masters need to talk. Nobody draws a blade in Avel: the charter."'],
      ...(has(c, 'garran') || has(c, 'tamsin') ? [
        [has(c, 'tamsin') ? 'tamsin' : 'garran', has(c, 'tamsin') ? 'The charter forbids any blade inside the walls. The men on the stair-house have a great many.' : 'The charter you drink under. The white coats on the stair-house are breaking it.'],
        [null, 'The two captains look at each other for a long moment. "The east road," says Tull. "Nobody comes up it tonight." Daune nods.'],
      ] : [[null, '"Whatever is about to happen," says Daune, "is not our affair. That is also the charter."']]),
      [null, 'Daune turns a Veyrian coin over: the princess. "My mother laundered at the summer palace, the year she came."'],
      [null, '"One morning there was a princess, and no confinement. Veyr says a Star-child. My mother said a foundling."'],
      ...rec(c, 'summerpalace'),
      ...(ysolde(c) && !c.found.avTull ? [ // Cassiel first: an old comrade from Saltmere, who otherwise keeps out of it
        ['ysolde', 'Brannoc Tull. You were on the middle pier at Saltmere, with a broken arm, holding a pike in the other one.'],
        [null, 'Tull puts his cards down. "Marr." A long pause. "My lads will stand with the College tonight. Charter be damned."'],
      ] : []),
    ]), after: (c) => { if (has(c, 'garran') || has(c, 'tamsin')) c.found.avTruce = 1; if (ysolde(c)) c.found.avTull = 1; } },
    { id: 'wenna', name: 'an old woman', npc: true, at: HUB.people.wenna, sprite: WENNA, when: (c) => !done(c), lines: () => [
      [null, 'An old woman selling ink by the west gate, from a tray round her neck. Her hands are scarred to the wrist.'],
      [null, '"Wenna Tarle. I was here, the first time. I wrote it down, after. My letter is in the east hall, if they haven\'t burned it already."'],
      [null, '"They barred the gates from outside, that night. The bar is still on the north-west gate. Shall I drop it?"'],
    ], after: (c) => { c.found.avBar = 1; } },
    { id: 'wenna2', name: 'Wenna Tarle', npc: true, at: HUB.people.wenna, sprite: WENNA, when: done, lines: (c) => (av(c).carried || []).includes('letter') ? [
      [null, 'Wenna holds her letter in both scarred hands. She doesn\'t read it. "Somebody carried it out of a fire. That\'s enough. That\'s the whole of it."'],
    ] : [[null, '"It burned," says Wenna. "Well. I remember it. I\'ll write it again. I\'m good at that, now."']] },
    { id: 'clerk', name: 'a student', npc: true, at: HUB.people.clerk, sprite: STUDENT, lines: (c) => (done(c) ? [
      [null, `A student with soot to the elbows. "${(av(c).carried || []).length} of the five. ${(av(c).carried || []).length >= 4 ? 'That\'s more than the College had before.' : 'We\'ll argue about the rest from memory. We\'re good at that.'}"`],
      [null, 'She is copying an imperial edict for her examination, and has stopped where everyone stops.'],
      [null, '"At the Star the province shall be asked, and those who are to answer shall be..." Cut out, in every copy.'],
      [null, '"My examiner says copy the hole too."'],
      ...rec(c, 'edict'),
    ] : [
      [null, 'A student, very young, in Veyrian boots and an Avarran scarf. "Everyone here is from somewhere else. That was the point of Avel."'],
      [null, 'She is copying an imperial edict for her examination, and has stopped where everyone stops.'],
      [null, '"At the Star the province shall be asked, and those who are to answer shall be..." Cut out, in every copy.'],
      [null, '"My examiner says copy the hole too."'],
      ...rec(c, 'edict'),
    ]) },
  ],
  things: [
    { id: 'press', name: 'the reading-room press', at: [POINTS.reading], after: (c) => { if (rook(c)) c.found.avKnot = 1; }, lines: (c) => [
      [null, 'In the reading room, behind glass: two copies of one charter law, forty years apart, open side by side.'],
      [null, 'The older: "A question the Throne\'s counsel advised against may still be put, and the realm may still refuse." In the newer, that line is ruled through, so neatly it looks like a margin.'],
      ...(c.save.record && c.save.record.charterlaw ? [] : [note(c.save, 'charterlaw')].filter(Boolean)),
      ...(rook(c) && !c.found.avKnot ? [ // the Hollowwood first: a hidden history only a counter can read
        [null, 'On the shelf below: the College\'s census roll of the march. Forty-six villages. Rook goes very still.'],
        ['rook', 'There\'s a counter\'s knot-mark in the margin. One of ours worked here once. It says: forty-seven, and struck out.'],
      ] : []),
    ] },
    { id: 'stairhouse', name: 'the stair-house', at: [POINTS.stair], lines: (c) => [[null, done(c) ? 'The stair-house: old stone, unscorched. Its door opens downward, onto a seal with three hollows in it.' : 'The stair-house: old stone, unscorched by any fire. Calder\'s white coats are on its steps.']] },
    // each hall's own door: before, where its account lies inside (just where the battle has it: HALLS account); after,
    // ash only where the fire actually took it (found.av.burned)
    ...HALL_KEYS.map((k) => ({ id: k === 'chronicle' ? 'halls' : `halls-${k}`, name: HALL_NAMES[k], kind: 'utility', at: [hallDoor(k)], lines: (c) => [
      done(c) ? [null, burnt(c, k) ? 'Ash, and the old stone floor under it, clean.' : 'A timber hall, twenty years old, built on stone a thousand. Shelves to the roof. It stood.'] : AVEL_LIFE.doors[k],
    ] })),
    ...AVEL_THINGS,
  ],
};
ROOM.npcs.push(...AVEL_PEOPLE);

// ---------------------------------------------------------------- the optional encounter: the guides (bands.js b11)
export const GUIDES = {
  kind: 'sellswords', title: 'the Avel road guides', size: 4, level: 3,
  leader: { name: 'Hew Cotter', cls: 'duelist', items: ['sword', 'vulnerary'] }, troops: ['archer', 'duelist', 'reaver'],
  meet: (c) => [
    [null, 'Where the Avel road leaves the vale: four men round a fire, with good boots and an Ashen Hand token on every coat.'],
    ['Hew Cotter', 'Guides. The College has gates nobody uses. The Inquisitor pays to be shown them. Tonight.'],
    ...(c.w.has('tamsin') ? [['tamsin', 'Cotter. Your father was a porter at the College.'], ['Hew Cotter', '...He was. And the College let him burn.']] : []),
  ],
  options: [
    { label: 'Tamsin talks to them', when: (c) => c.w.has('tamsin'), fate: 'turned', lines: () => [
      ['tamsin', 'The College didn\'t let him burn. The king did, and wrote that the College did it. The proof is in the halls you\'re leading them to.'],
      ['Hew Cotter', '...Then I\'d like to read it. Later.'],
      [null, 'They throw the tokens in the fire.']] },
    { label: 'pay them to go home', coin: 200, fate: 'turned', lines: () => [
      ['Hew Cotter', 'Paid twice for one night and walking home. Best night\'s work in years.'],
      ] },
  ],
  talk: { by: 'Tamsin Hale', wounded: true, fate: 'turned', lines: [['tamsin', 'Cotter! Your father\'s name is in those halls.'], ['Hew Cotter', '...Then they\'d better not burn. All right.']] },
  win: 'The guides scatter into the vale.',
  coin: 150,
};
const fateOf = (save, id) => ((save.bands || {})[id] || {}).fate || null;
export const guidesGone = (save) => ['turned', 'beaten', 'hired'].includes(fateOf(save, 'b11'));

// ---------------------------------------------------------------- the battle, with what the ruins gave
const WHEEL = places.cisternWheel.at;
/** the chapter as written, plus the finds (the cistern, the charter table, Wenna's bar), the guides dealt with, and
 *  Cassiel's leverage: Bain's ledgers name the Ashen Hand's paymaster */
export function dress(ch, save) {
  const f = save.found || {}, lev = save.leverage || {}, sc = ch.scenario;
  let reinforce = [...(sc.reinforce || [])], visits = [...(sc.visits || [])], red = ch.red, intro = [...ch.intro], goal = ch.goal;
  if (f.avCistern) {
    visits.push({ at: WHEEL, title: 'The cistern wheel', text: 'The wheel is stiff with twenty years, and then it isn\'t. Under the east walk, water.',
      shift: { id: 'cistern', tiles: FIRE.cistern, to: 's', note: 'The east walk floods. The fire will not cross it: only a torch can burn the east halls now.' } });
    goal += ' The cistern wheel is by the reading-room door: turn it, and the east walk floods.';
  }
  if (f.avTruce) { reinforce = reinforce.filter((r) => r.tag !== 'riders'); intro.push(['garran', 'Daune and Tull hold the east road. Whatever comes, it won\'t come that way.']); }
  // what the dialogue used to say in brackets is said here, in the goal, once (DIRECTION.md, the fifth pass: presentation)
  if (f.avTull) goal += ' Captain Tull\'s men will come in by the west gate, on the College\'s side.';
  if (f.avKnot) goal += ' Rook can carry the census roll out of the reading room.';
  if (!guidesGone(save) && f.avBar) goal += ' Wenna\'s bar holds the north-west gate: nobody comes in by it.';
  if (f.avTull) { reinforce.push({ turn: 2, side: 'blue', tag: 'tull', at: gates.road, note: 'Captain Tull\'s men in at the west gate, on the College\'s side!', units: [
    { cls: 'warden', name: 'Captain Brannoc Tull', look: 'pennant', guest: true, level: 9, items: ['lance', 'javelin'] },
    { cls: 'duelist', name: 'One of Tull\'s lads', look: 'pennant', guest: true, level: 8, items: ['sword'] }] }); }
  if (f.avKnot) visits.push({ at: places.readingRoom.census, title: 'The census roll', only: ['Rook'], ev: { event: 'The Forty-Seventh Village', source: 'The College census, with a counter\'s mark' },
    text: 'Rook takes the census roll off its shelf and puts it inside his coat. "Forty-seven," he says. "Somebody wrote it down once."' });
  if (guidesGone(save)) { reinforce = reinforce.filter((r) => r.tag !== 'guides'); intro.push(['tamsin', 'Nobody will show them the old gates tonight.']); }
  else if (f.avBar) { reinforce = reinforce.filter((r) => !(r.tag === 'guides' && `${r.at}` === `${gates.northWest}`)); const k = reinforce.findIndex((r) => r.tag === 'guides'); if (k >= 0) reinforce[k] = { ...reinforce[k], note: 'Torch-bearers at the south-west gate, behind you! Wenna\'s bar held the other.' }; }
  if (lev.ledgers) { // Bain paid the Ashen Hand's paymaster for years: whoever knows it can talk him out of the fight
    // Tamsin reads it to him: she is always on this field (Ysolde, who stood on Bain's gate, is not fielded here)
    red = red.map((u) => (u.name === 'Paymaster Joss Arden' ? { ...u, talk: { by: 'Tamsin Hale', wounded: false, lines: [['tamsin', 'Arden. Bain\'s ledgers have a page for you, Paymaster. Twelve years of Morna silver. Shall the Inquisitor read it?'], ['calder', '...'], [null, 'Joss Arden looks at the stair-house, and puts his sword down, and walks away down the Avel road.']] } } : u));
    goal += ' Bain\'s ledgers name the Ashen Hand\'s paymaster, Joss Arden: Tamsin can talk him out of the fight.';
  }
  return { ...ch, intro, goal, red, scenario: { ...sc, reinforce, visits } };
}

/** what the battle left (found.av): the accounts carried out and burned, the Inquisitor, the cistern */
export function outcome(B, log, save) {
  const carried = log.visits.map(([v]) => ACCOUNTS[v]).filter(Boolean);
  // which halls burned: read off the battle's own ground at the end (a hall whose timber is alight or ash), whatever
  // was carried out of it first
  const burned = HALL_KEYS.filter((k) => hallTiles(k).some(([x, y]) => 'ab'.includes(B.M.t[y * B.M.w + x])));
  const calder = B.units.find((u) => u.name === 'Inquisitor Calder');
  const res = { carried, burned, calder: calder && calder.dead ? 'fell' : 'fled', how: B.reason, turn: B.turn, arden: log.talked.includes('Paymaster Joss Arden') };
  save.found = save.found || {}; save.found.av = res;
  if (carried.includes('census')) { const lev = (save.leverage = save.leverage || {}); lev.accounts = [...new Set([...(lev.accounts || []), 'census'])]; } // Rook reads it there and then
  // leverage (docs/ACT_II_PLAN.md, section 3): each account names a different officer in the capital who lied about Avel,
  // but only once Merrin has read it at camp (READINGS, recruits.js CAMP): carried and unread, it's a book in a pack
  return res;
}
export function afterLines(av, save = {}) {
  const n = av.carried.length;
  return [
    ...cotterAfter(save),
    av.calder === 'fell' ? [null, 'Inquisitor Calder lies on the stair-house steps. His white coats go out into the birch and do not come back.'] : [null, 'Calder goes down the stair-house steps backwards, and into the dark. The fire burns down to the old stone and stops.'],
    n >= 4 ? ['tamsin', 'A corruption, a heresy, a theft, a crime and a choice. They can\'t all be true. Now we can find out which.'] : n >= 2 ? ['tamsin', `${n} accounts. Enough to set one against another. Not enough to be sure.`] : ['tamsin', 'Ash. The crown\'s story wins by default again. That\'s how it won the first time.'],
    ['garran', 'I knew Aldren thirty years. He wept for days after Avel. I always thought it was grief.'],
    [null, `(The company carries ${n || 'none'} of the accounts of the burning. Each names someone in the capital who lied about it.)`],
  ];
}

// ---------------------------------------------------------------- Merrin's battle: the nine lamps
/** the first battle decides the second: accounts carried out (Merrin read them by the south lamp: it's still lit), the
 *  Inquisitor felled (his hunters are fewer) */
export function lampsDress(ch, save) {
  const a = (save.found || {}).av || {}, sc = ch.scenario;
  let visits = sc.visits, red = ch.red, intro = [...ch.intro], goal = ch.goal;
  if ((a.carried || []).length >= 3) {
    visits = visits.filter((v) => v.title !== 'The south lamp');
    intro.push(['merrin', 'The south lamp is lit already. I read your accounts by it, all night. Two more.']);
  }
  if (a.calder === 'fell') { red = red.slice(0, -2); intro.push(['wren', 'Fewer of them tonight. Their Inquisitor isn\'t coming back.']); }
  return { ...ch, intro, goal, red, scenario: { ...sc, visits } };
}
/** the people hiding in the College (the Nine Lamps' cry visits), by hall */
const HIDING = ['The north-west hall', 'The south-east hall'];
export function lampsOutcome(B, save) {
  const m = B.units.find((u) => u.name === MERRIN), still = new Set(Object.values(B.visits || {}).map((v) => v.title));
  // reached: their visit was taken (not still standing, not lost to the white coats)
  const saved = HIDING.filter((t) => !still.has(t) && !(B.gone || []).includes(t));
  const res = { how: B.reason, turn: B.turn, merrin: !!(m && !m.dead), saved };
  save.found = save.found || {}; save.found.avLamps = res;
  return res;
}
/** the guides' captain, if Tamsin turned him: his father's name, afterwards (the fifth pass: a later beat for each conversion) */
const cotterAfter = (save) => (fateOf(save, 'b11') === 'turned' ? [
  [null, 'After, Hew Cotter is in the reading room with a borrowed lamp, going down the porters\' roll with one finger.'],
  ['Hew Cotter', 'Found him. Cotter, Aud. Porter, thirty years. ...They spelled it wrong.'],
  ['Hew Cotter', 'Leave it. It\'s the only time they ever wrote him down.'],
] : []);
export function lampsAfter(res) {
  // whoever was reached in hiding is remembered (REFINEMENT_1: a complete victory changes something afterwards)
  const saved = res.saved || [], people = [
    ...(saved.includes(HIDING[0]) ? [[null, 'The two copyists sit on the reading-room steps till morning, writing down everything they saw. Nobody asked them to.']] : []),
    ...(saved.includes(HIDING[1]) ? [[null, 'The old porter lights his lamp in the College gateway, for the first time in twenty years. Nobody tells him not to.']] : []),
  ];
  return res.how === 'kindle' ? people : [
    [null, 'Dawn comes up over the old stone, and the white coats go with the dark.'],
    ...people,
    ...(res.merrin ? [['merrin', 'The lamps can wait for tonight. They\'ve waited twenty years. I\'d like to see what you\'re doing with the light.']] : [['wren', 'He kept a reading room lit for twenty years. We couldn\'t keep him for one night.']]),
  ];
}

/** home, written to */
const W = ['none', 'one', 'two', 'three', 'four', 'five'];
export function letter(av = {}, lamps = {}) {
  const books = (av.carried || []).filter((k) => k !== 'floor'), n = (av.carried || []).length, stone = (av.carried || []).includes('floor');
  return [
    [null, 'That night Wren writes to Hollowmarch, by a College lamp.'],
    ['wren', `Hessa. Avel burned again, a little. ${n >= 3 ? `We saved ${W[n]} of the five accounts of the first fire: ${books.length === 1 ? 'one book' : `${W[books.length]} books`}${stone ? ', and what Tamsin read off the stones' : ''}. They disagree with each other. Tamsin is delighted.` : 'Most of what they kept burned. Tamsin hasn\'t spoken since.'}`],
    ['wren', lamps.merrin ? 'An old man who keeps lamps has joined us. He trims the camp lantern every night whether it needs it or not.' : 'We lost someone here who kept a light going for twenty years. Light one for him.'],
    [null, 'A Veyrian captain takes the letter. She says the charter covers post.'],
  ];
}
