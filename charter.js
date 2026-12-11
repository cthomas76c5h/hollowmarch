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
import { ROWS, CISTERN, READING } from './rules/avmap.js';
import { picture } from './avel.js';
import { note } from './progress.js';
/** a line for the company's record, once (docs/HISTORY.md: the fragments) */
const rec = (c, id) => [note(c.save, id)].filter(Boolean);

const HM = window.HM;
const T = 16;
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
// the field's own ground, walked: halls, walls, birch and plinths are solid; the Avel road west is the way out
const GRID = ROWS.map((r, y) => [...r].map((c, x) => (x === 0 && y === 4 ? 'g' : c === 'f' ? '#' : c === 'v' ? 'C' : c === 'T' ? 'P' : c === 'F' ? 'L' : c === 'h' ? '#' : c)).join(''));

/** a person of Avel (the militia's cut, recoloured: scholars' ink-blue and ivory) */
function person(cls, map) {
  return (c, X, Y, now, n) => {
    const t = (HM.troops && HM.troops.militia && HM.troops.militia[cls]) || null; if (!t) return;
    const f = Math.floor(now / 520 + (n.x % 2)) % t.length;
    c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
    HM.blit(c, t[f], X - 4, Y - 8, { flip: n.flip, map });
  };
}
const INK = { r: 'u', R: 't', s: 'k' }, IVORY = { r: 'L', R: 'm', s: 'k' }, VIOLET = { r: 'A', R: 'a', s: 'Z' }, ROYAL = { r: 'R', R: 'S', s: 'k' };

const done = (c) => !!c.flags.avel;
const av = (c) => c.found.av || {};
const has = (c, who) => c.w.has(who);
const ysolde = (c) => !!(c.save.joined || {})['Dame Ysolde Marr'] && !((c.save.roster || {})['Dame Ysolde Marr'] || {}).fallen;
const rook = (c) => !!(c.save.joined || {}).Rook && !((c.save.roster || {}).Rook || {}).fallen;

export const ROOM = {
  id: 'avel', name: 'the College of Avel', grid: GRID, start: [1, 4], leave: 'go back to the Avel road',
  solid: '#~CPL', exits: 'g',
  paint: (p, I) => {
    const src = picture(); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.set(x, y, src.get(x, y + 2));
    if (I && done(I.ctx)) aftermath(p, I.ctx);
  },
  anim: (q, now, cx, cy, I) => { // smoke over the east halls before; after, one lamp in the reading-room window
    if (I && done(I.ctx)) { if (((now / 500) | 0) % 5) q.set(READING[0] * T + 8 - cx, READING[1] * T + 4 - cy, 'F'); return; }
    for (let k = 0; k < 8; k++) { const t = now / 900 + k * 1.3, x = 17 * T + Math.sin(t + k) * 18 - cx, y = ((k * 37 + now / 60) % 80) - cy; if (((now / 300 + k) | 0) % 4) q.set(Math.round(x), Math.round(y), k % 2 ? 'I' : 'l'); }
  },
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
    { id: 'merrin', name: 'the lamp-keeper', npc: true, at: [11, 3], draw: person('arcanist', IVORY), when: (c) => !done(c), lines: (c) => (c.found.avCistern ? [
      [null, '"The cistern wheel is by the reading-room door," says Merrin. "Turn it before the fire comes, and the east walk floods."'],
    ] : [
      [null, 'An old man on the reading-room step, trimming a wick with his thumbnail. Every other lamp in the College is cold.'],
      [null, '"Merrin Lisle. The College\'s lamp-keeper, which is to say the last one. Under the charter, a reading room is never dark."'],
      ['wren', 'They\'re going to burn the halls.'],
      [null, '"Again. Yes. The College had a fire-cistern, under the east walk. Nobody has turned the wheel in twenty years. I can show you where it is."'],
    ]), after: (c) => { c.found.avCistern = 1; } },
    { id: 'officers', name: 'two officers at a table', npc: true, at: [10, 9], draw: person('duelist', VIOLET), when: (c) => !done(c), lines: (c) => (c.found.avTruce ? [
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
    { id: 'wenna', name: 'an old woman', npc: true, at: [1, 2], draw: person('mender', INK), when: (c) => !done(c), lines: () => [
      [null, 'An old woman selling ink by the west gate, from a tray round her neck. Her hands are scarred to the wrist.'],
      [null, '"Wenna Tarle. I was here, the first time. I wrote it down, after. My letter is in the east hall, if they haven\'t burned it already."'],
      [null, '"They barred the gates from outside, that night. The bar is still on the north-west gate. Shall I drop it?"'],
    ], after: (c) => { c.found.avBar = 1; } },
    { id: 'wenna2', name: 'Wenna Tarle', npc: true, at: [1, 2], draw: person('mender', INK), when: done, lines: (c) => (av(c).carried || []).includes('letter') ? [
      [null, 'Wenna holds her letter in both scarred hands. She doesn\'t read it. "Somebody carried it out of a fire. That\'s enough. That\'s the whole of it."'],
    ] : [[null, '"It burned," says Wenna. "Well. I remember it. I\'ll write it again. I\'m good at that, now."']] },
    { id: 'clerk', name: 'a student', npc: true, at: [8, 4], draw: person('duelist', ROYAL), lines: (c) => (done(c) ? [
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
    { id: 'press', name: 'the reading-room press', at: [[11, 4]], after: (c) => { if (rook(c)) c.found.avKnot = 1; }, lines: (c) => [
      [null, 'In the reading room, behind glass: two copies of one charter law, forty years apart, open side by side.'],
      [null, 'The older: "A question the Throne\'s counsel advised against may still be put, and the realm may still refuse." In the newer, that line is ruled through, so neatly it looks like a margin.'],
      ...(c.save.record && c.save.record.charterlaw ? [] : [note(c.save, 'charterlaw')].filter(Boolean)),
      ...(rook(c) && !c.found.avKnot ? [ // the Hollowwood first: a hidden history only a counter can read
        [null, 'On the shelf below: the College\'s census roll of the march. Forty-six villages. Rook goes very still.'],
        ['rook', 'There\'s a counter\'s knot-mark in the margin. One of ours worked here once. It says: forty-seven, and struck out.'],
      ] : []),
    ] },
    { id: 'stairhouse', name: 'the stair-house', at: [[19, 4]], lines: (c) => [[null, done(c) ? 'The stair-house: old stone, unscorched. Its door opens downward, onto a seal with three hollows in it.' : 'The stair-house: old stone, unscorched by any fire. Calder\'s white coats are on its steps.']] },
    { id: 'halls', name: 'a hall door', at: [[5, 2], [14, 2], [5, 6], [14, 6]], lines: (c) => [[null, done(c) ? 'Ash, and the old stone floor under it, clean.' : 'A timber hall, twenty years old, built on stone a thousand. Shelves to the roof.']] },
  ],
};

/** the same ground, after: the halls the fire reached are ash on old stone; the reading-room lamp is lit */
function aftermath(p, c) {
  const burned = av(c).burned || [];
  const at = { chronicle: [4, 0], scripture: [13, 0], veyrian: [4, 7], letter: [13, 7] };
  for (const k of burned) { const [hx, hy] = at[k] || []; if (hx == null) continue; for (let y = hy * T; y < (hy + 2) * T; y++) for (let x = hx * T; x < (hx + 3) * T; x++) if ((x + y) % 3) p.set(x, y, (x * 7 + y * 3) % 5 ? 'k' : 'I'); }
}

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
const WHEEL = [12, 4];
/** the chapter as written, plus the finds (the cistern, the charter table, Wenna's bar), the guides dealt with, and
 *  Cassiel's leverage: Bain's ledgers name the Ashen Hand's paymaster */
export function dress(ch, save) {
  const f = save.found || {}, lev = save.leverage || {}, sc = ch.scenario;
  let reinforce = [...(sc.reinforce || [])], visits = [...(sc.visits || [])], red = ch.red, intro = [...ch.intro], goal = ch.goal;
  if (f.avCistern) {
    visits.push({ at: WHEEL, title: 'The cistern wheel', text: 'The wheel is stiff with twenty years, and then it isn\'t. Under the east walk, water.',
      shift: { id: 'cistern', tiles: CISTERN, to: 's', note: 'The east walk floods. The fire will not cross it: only a torch can burn the east halls now.' } });
    goal += ' The cistern wheel is by the reading-room door: turn it, and the east walk floods.';
  }
  if (f.avTruce) { reinforce = reinforce.filter((r) => r.tag !== 'riders'); intro.push(['garran', 'Daune and Tull hold the east road. Whatever comes, it won\'t come that way.']); }
  // what the dialogue used to say in brackets is said here, in the goal, once (DIRECTION.md, the fifth pass: presentation)
  if (f.avTull) goal += ' Captain Tull\'s men will come in by the west gate, on the College\'s side.';
  if (f.avKnot) goal += ' Rook can carry the census roll out of the reading room.';
  if (!guidesGone(save) && f.avBar) goal += ' Wenna\'s bar holds the north-west gate: nobody comes in by it.';
  if (f.avTull) { reinforce.push({ turn: 2, side: 'blue', tag: 'tull', at: [0, 4], note: 'Captain Tull\'s men in at the west gate, on the College\'s side!', units: [
    { cls: 'warden', name: 'Captain Brannoc Tull', look: 'pennant', guest: true, level: 9, items: ['lance', 'javelin'] },
    { cls: 'duelist', name: 'One of Tull\'s lads', look: 'pennant', guest: true, level: 8, items: ['sword'] }] }); }
  if (f.avKnot) visits.push({ at: [10, 4], title: 'The census roll', only: ['Rook'], ev: { event: 'The Forty-Seventh Village', source: 'The College census, with a counter\'s mark' },
    text: 'Rook takes the census roll off its shelf and puts it inside his coat. "Forty-seven," he says. "Somebody wrote it down once."' });
  if (guidesGone(save)) { reinforce = reinforce.filter((r) => r.tag !== 'guides'); intro.push(['tamsin', 'Nobody will show them the old gates tonight.']); }
  else if (f.avBar) { reinforce = reinforce.filter((r) => !(r.tag === 'guides' && r.at[1] === 0)); const k = reinforce.findIndex((r) => r.tag === 'guides'); if (k >= 0) reinforce[k] = { ...reinforce[k], note: 'Torch-bearers at the south-west gate, behind you! Wenna\'s bar held the other.' }; }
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
  const burned = Object.entries(ACCOUNTS).filter(([t, k]) => k !== 'floor' && k !== 'census' && !carried.includes(k) && !Object.values(B.visits).some((v) => v.title === t)).map(([, k]) => k);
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
export function lampsOutcome(B, save) {
  const m = B.units.find((u) => u.name === MERRIN);
  const res = { how: B.reason, turn: B.turn, merrin: !!(m && !m.dead) };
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
  return res.how === 'kindle' ? [] : [
    [null, 'Dawn comes up over the old stone, and the white coats go with the dark.'],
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
