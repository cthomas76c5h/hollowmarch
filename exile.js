// Thale's exile: Act II's fourth region, built to the region template (docs/DIRECTION.md, "The region template") and to
// docs/ACT_II_PLAN.md: hidden, found by following evidence from the other regions; an escort under pursuit; Thale is
// met, never recruited, and his meeting with Garran is the payoff.
//   - the way there (clue()): each of the other regions holds one pointer to the upper ferry; two of them put it on the
//     map as a lead (explore.js LEADS), and the hidden place lets the company in (game.js `inside`)
//   - the hub (ROOM): the ferry-house at dusk, the evening before; three of its people change the battle (Nell's rope,
//     Amos's beacon, the mule), each through a different companion (Rook, Maud, Corlis)
//   - the optional encounter (BOUNTY, bands.js b12): bounty men with the Chancellor's bill. Garran shames them; Ysolde
//     names their price; or pay them off, or beat them.
//   - the battle (rules/campaign.js exile; dress() adds the finds): take the old man west along the bank road
//   - after (meeting()): Thale and Garran, the two loyalties; what the Throne does when nobody asks it
//   - a letter home (letter()), and leverage for the capital: Thale knows the way down
// The region's belief to test: that loyalty requires obedience. Its Answerer strand (evidence only): Thale's ledger of
// quiet nights, and its first page.
import { ROWS, LANDING, BEACON, BYRE, HOUSE } from './rules/thmap.js';
import { picture } from './ferry.js';
import { note } from './progress.js';
/** a line for the company's record, once (docs/HISTORY.md: the fragments) */
const rec = (save, id) => (save ? [note(save, id)].filter(Boolean) : []);
import { lost } from './classic.js';

const HM = window.HM;
const T = 16;
export const THALE = 'Oswin Thale';

// ---------------------------------------------------------------- the way there: three pointers, two make a lead
const CLUES = {
  hw: [['rook', 'The counters sell cord-paper to one man outside the wood. An old man at the upper ferry, under the mountains.'],
    ['rook', 'He pays in court silver, and asks for nothing written on it.']],
  cs: [[null, 'In Bain\'s sale-book, against the sceptre: "Paid to O. T., at the upper ferry on the Hollow."']],
  av: [['merrin', 'Somebody writes to the College every winter, asking whether its lamps are lit. No name.'],
    ['merrin', 'The letters come down the Hollow from the upper ferry.']],
};
/** one region's pointer to Thale: its lines, and the lead on the map once two agree (explore.js LEADS 'thale') */
export function clue(save, k, ok = true) {
  const f = (save.found = save.found || {}), got = (f.thClues = f.thClues || {});
  if (!ok || got[k] || save.flags.exile) return [];
  got[k] = 1;
  const lines = [...CLUES[k]];
  if (Object.keys(got).length >= 2 && !(f.leads || {}).thale) {
    (f.leads = f.leads || {}).thale = 1;
    lines.push(['garran', 'The upper ferry. Twice now. ...I know who keeps a ferry nobody uses.']);
    lines.push([null, '(A lead: the upper ferry, on the Hollow north of Crownfall. It is marked on the map.)']);
  }
  return lines;
}
export const known = (save) => !!((save.found || {}).leads || {}).thale;

// ---------------------------------------------------------------- the hub: the ferry-house at dusk, the evening before
// the field's own ground, walked: the river, the mountains, the house and the alders are solid; the bank road west is the way out
const GRID = ROWS.map((r, y) => [...r].map((c, x) => (x === 0 && y === 5 ? 'g' : c === 'f' || c === 'M' ? '#' : c === 'v' ? 'C' : c)).join(''));

/** a person of the upper Hollow (the militia's cut, recoloured: river-grey and tar) */
function person(cls, map) {
  return (c, X, Y, now, n) => {
    const t = (HM.troops && HM.troops.militia && HM.troops.militia[cls]) || null; if (!t) return;
    const f = Math.floor(now / 520 + (n.x % 2)) % t.length;
    c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
    HM.blit(c, t[f], X - 4, Y - 8, { flip: n.flip, map });
  };
}
/** Thale himself: his own figure (art/units.js), at his net */
function thaleFigure(c, X, Y, now) {
  const fr = HM.units && HM.units.thale; if (!fr) return;
  c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
  HM.blit(c, fr[Math.floor(now / 600) % fr.length], X - 4, Y - 8, {});
}
/** the mule: grey, ears back */
function mule(c, X, Y, now) {
  const ear = ((now / 900) | 0) % 3 === 0 ? 1 : 0, P = HM.P;
  c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 1, Y + 13, 14, 2);
  c.fillStyle = P.K; c.fillRect(X + 1, Y + 4, 13, 7); c.fillRect(X + 11, Y + 1, 5, 6);
  c.fillStyle = P.l; c.fillRect(X + 2, Y + 5, 11, 5); c.fillRect(X + 12, Y + 2, 3, 4);
  c.fillStyle = P.K; c.fillRect(X + 12, Y - ear, 1, 2); c.fillRect(X + 14, Y - ear, 1, 2);
  c.fillStyle = P.I; for (const lx of [2, 5, 9, 12]) c.fillRect(X + lx, Y + 10, 1, 4);
}
const RIVER = { r: 't', R: 'T', s: 'k' }, TAR = { r: 'Q', R: 'q', s: 'k' }, HEATH = { r: 'r', R: 'R', s: 'k' };

const done = (c) => !!c.flags.exile;
// the founding cast are in c.w; Rook joined in the Hollowwood, so ask the roster (and not if he fell, in classic)
const has = (c, who) => (who === 'rook' ? !!(c.save.joined || {}).Rook && !lost(c.save, 'Rook') : c.w.has(who));

export const ROOM = {
  id: 'exile', name: 'the upper ferry', grid: GRID, start: [1, 5], leave: 'go back down the river road',
  solid: '#~C', exits: 'g',
  paint: (p) => { const src = picture(); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.set(x, y, src.get(x, y + 2)); },
  anim: (q, now, cx, cy, I) => { // before: torches on the far bank; the ferry lantern always
    const [lx, ly] = LANDING; if (((now / 400) | 0) % 6) q.set(lx * T + 13 - cx, ly * T - 4 - cy, 'F');
    if (I && done(I.ctx)) return;
    for (let k = 0; k < 4; k++) if (((now / 350 + k * 2) | 0) % 5) q.set(4 * T + k * 52 - cx, 2 - cy + (k % 2), 'E');
  },
  onEnter: (c) => { c.found.exileIn = (c.found.exileIn || 0) + 1; },
  intro: (c) => {
    if (done(c)) return c.found.exileBack ? [] : (c.found.exileBack = 1, [[null, 'The ferry-house is shut. Nell Ashe has the rope spliced again, and nobody to take across.']]);
    if (c.found.exileIn > 1) return [];
    return [
      [null, 'The upper ferry, where the Hollow comes down out of the mountains. One house, one boat, one rope across the river.'],
      [null, 'An old man is mending a net on the step. He doesn\'t look up.'],
      ...(has(c, 'garran') ? [['garran', '...Lord Chamberlain.'],
        ['oswin', 'Nobody has called me that in twelve years. I keep a ferry. Nobody uses it. Sit down, Garran, or go away.']]
        : [['oswin', 'Nobody uses this ferry. Sit down, or go away.']]),
      ['wren', 'There are torches on the far bank.'],
      ['oswin', 'Two nights now. They\'ll come over at first light.'],
    ];
  },
  farewell: (c) => (done(c) ? null : {
    yes: 'stay the night at the ferry-house', no: 'go back down the river road first', away: true,
    lines: [
      // Rook and Corlis, someone waiting (fifth pass): Corlis counts heads because nobody counted him; answered at the City That Left
      ...(has(c, 'rook') && c.w.has('corlis') ? [
        [null, 'Rook comes in out of the rain after dark, with two rabbits. Corlis is sitting up by the door.'],
        ['corlis', 'You\'re late.'], ['rook', 'Were you counting me?'],
        [null, 'Corlis shrugs, and takes a rabbit to skin.'],
      ] : []),
      // the pot drum (DIRECTION.md, the fourth pass): the night before the fight, where every route passes, not a camp slot
      [null, 'It rains on the ferry-house roof all evening. Somebody finds that the bottom of a cooking pot makes a fair drum.'],
      ['oswin', 'That is my pot.'],
      [null, 'By midnight Thale has it between his knees, and is the one playing it.'],
      [null, 'Who started the singing, no one could say later. It is about a farmer whose goat comes into a fortune.'],
      ...(c.w.has('garran') ? [['garran', 'The goat would never sell the mill.']] : []),
      ...(c.w.has('garran') && c.w.has('maud') ? [['maud', "The goat sells the mill in the second verse, Garran. That's the whole song."]] : []),
      [null, 'The last verse is lost. Every try at one ends in an argument. For a whole evening, the morning doesn\'t come up.'],
      [null, 'The company sleeps in the ferry-house in its boots. Before dawn, the rope begins to creak.'],
    ],
  }),
  npcs: [
    { id: 'thale', name: 'the ferryman', npc: true, at: [16, 4], draw: thaleFigure, when: (c) => !done(c), lines: () => [
      [null, 'Thale works the net with quick old hands. He hasn\'t looked at Garran once.'],
      ['oswin', 'You want to know why. You\'ve wanted to know for twelve years. Get me off this river, and I\'ll tell you.'],
    ] },
    { id: 'nell', name: 'the ferry-girl', npc: true, at: LANDING, draw: person('duelist', TAR), when: (c) => !done(c), lines: (c) => (c.found.thRope ? [
      [null, '"It\'ll part at the second heavy pull," says Nell. "I\'ll splice it again after. I\'m good at splices."'],
    ] : [
      [null, 'A girl with tarred hands, coiling slack at the landing. "Nell Ashe. I work the rope for him."'],
      [null, '"They\'ll use it to come over, won\'t they. It\'s the only rope this side of the mountains."'],
      ...(has(c, 'rook') ? [
        ['rook', 'Then let it part. I can unpick the splice so it goes at the second heavy pull. A rope is only a cord.'],
        [null, '"Do it," says Nell.'],
      ] : [[null, '"I can\'t cut it. Not the only rope there is."']]),
    ]), after: (c) => { if (has(c, 'rook')) c.found.thRope = 1; } },
    { id: 'cobb', name: 'a shepherd', npc: true, at: BEACON, draw: person('archer', HEATH), when: (c) => !done(c), lines: (c) => (c.found.thBeacon ? [
      [null, '"First light, the wrong way," says Amos. "Aye. I heard you."'],
    ] : [
      [null, 'An old shepherd by the beacon on the hill. "Amos. There\'s riders on the Crownfall road, paid to wait for my fire."'],
      ...(has(c, 'maud') ? [
        ['maud', 'Amos. Your sister married a Pask at Wennick. Light it early, and point them at the old fort.'],
        [null, '"A Pask! ...Aye. They\'ll ride for the fort first."'],
      ] : [[null, '"I\'m paid to light it when the boats come over. Paid, mind."']]),
    ]), after: (c) => { if (has(c, 'maud')) c.found.thBeacon = 1; } },
    { id: 'mule', name: 'a grey mule', npc: true, at: BYRE, draw: mule, when: (c) => !done(c), lines: (c) => (c.found.thMule ? [
      [null, 'The mule has decided Corlis is acceptable. Nobody else is.'],
    ] : [
      [null, 'In the hurdle pen, Thale\'s grey mule, ears back. It bites whoever comes near.'],
      ...(has(c, 'corlis') ? [
        ['corlis', 'I held horses for a living once. Mules are only horses with opinions.'],
        [null, 'Ten minutes later the mule is saddled.'],
      ] : []),
    ]), after: (c) => { if (has(c, 'corlis')) c.found.thMule = 1; } },
  ],
  things: [
    { id: 'ledger', name: 'Thale\'s table', at: [[17, 4]], lines: (c) => [
      [null, 'On Thale\'s table, a ledger of nights: twelve years of them, each with the Star\'s height and one word, "quiet".'],
      [null, 'The first page is older, in a younger hand: "It was asked out of season. It answered the only one in the room."'],
      ...(c.save.record && c.save.record.thalenotes ? [] : [note(c.save, 'thalenotes')].filter(Boolean)),
    ] },
    { id: 'coat', name: 'a coat on a line', at: [[18, 5]], lines: (c) => [[null, 'An oxblood coat with a chain of office stitched in gold, hung out to air. It has not been worn in twelve years.'],
      [null, 'The chain ends in an iron key, worn smooth. No lock in the palace takes it: Thale tried them all.'],
      ...(c.w.has('garran') ? [['garran', 'The Guard captains wore a key like that, in the old paintings. I thought it was for show.']] : []),
      ...rec(c.save, 'chainkey')] },
  ],
};

// ---------------------------------------------------------------- the optional encounter: the bounty men (bands.js b12)
export const BOUNTY = {
  kind: 'sellswords', title: 'the bounty men', size: 3, level: 6,
  leader: { name: 'Sim Bracken', cls: 'duelist', items: ['sword', 'vulnerary'] }, troops: ['archer', 'reaver'],
  meet: () => [
    [null, 'On the river road: three men with a printed bill. An old man\'s face on it, and a sum.'],
    ['Sim Bracken', 'Chancellor\'s paper. Fifty crowns for an old ferryman. Easiest money in the march.'],
    ['Sim Bracken', 'Fifty crowns puts the roof back on at home. You\'ve seen what the winter does up here.'],
  ],
  options: [
    { label: 'Garran speaks to them', when: (c) => c.w.has('garran'), fate: 'turned', lines: () => [
      ['garran', 'That ferryman was the old king\'s chamberlain. You\'d sell him to the men who burned Avel?'],
      ['Sim Bracken', '...For fifty crowns? No. Not for fifty.'],
      [null, 'He tears the bill in four.'], ['garran', 'Go home, Bracken. Mend your roof.']] },
    { label: 'pay them to go home', coin: 150, fate: 'turned', lines: () => [
      ['Sim Bracken', 'Three times fifty for a walk home. The Chancellor can find his own ferryman.'],
      ] },
  ],
  talk: { by: 'Sir Garran Vale', wounded: true, fate: 'turned', lines: [['garran', 'Bracken! That old man stopped a king from burning another city.'], ['Sim Bracken', '...Then keep him. Keep your fifty.']] },
  win: 'The bounty men scatter down the river road.',
  coin: 120,
};
const fateOf = (save, id) => ((save.bands || {})[id] || {}).fate || null;
export const bountyGone = (save) => ['turned', 'beaten', 'hired'].includes(fateOf(save, 'b12'));

// ---------------------------------------------------------------- the battle, with what the ferry gave
/** the chapter as written, plus the finds (Nell's rope, Amos's beacon, the mule) and the bounty men dealt with */
export function dress(ch, save) {
  const f = save.found || {}, sc = ch.scenario;
  let reinforce = [...(sc.reinforce || [])], escort = sc.escort, intro = [...ch.intro], goal = ch.goal;
  if (f.thRope) { const first = Math.min(...reinforce.filter((r) => r.tag === 'ferry').map((r) => r.turn)); reinforce = reinforce.map((r) => (r.tag === 'ferry' && r.turn !== first ? { ...r, turn: r.turn + 3, note: 'A boat at the landing at last, rowed over without a rope.' } : r)); intro.push(['rook', 'The rope will part under the second boat. The next lot will have to row, and that takes a while.']); } // M1.5: delays the later boats (behind a company that keeps moving), doesn't delete them
  if (f.thBeacon) { reinforce = reinforce.map((r) => (r.tag === 'riders' ? { ...r, turn: r.turn + 3, note: 'Riders on the bank road ahead, back from the old fort, and late!' } : r)); intro.push(['maud', 'Amos\'s fire is lit, and pointing at the old fort. The riders will be late.']); }
  if (f.thMule) { escort = { ...escort, units: escort.units.map((u) => ({ ...u, boost: { ...u.boost, mov: (u.boost.mov || 0) + 1 } })) }; intro.push(['corlis', 'He\'s on the mule. It\'s still deciding about it.']); goal += ' Thale rides his mule.'; }
  if (bountyGone(save)) { reinforce = reinforce.filter((r) => r.tag !== 'bounty'); goal += ' No bounty men will come out of the alders.'; }
  if (fateOf(save, 'b12') === 'turned') intro.push([null, 'On the far bank road, Sim Bracken and his two are walking home. He lifts a hand, and does not stop.']); // was a bracketed note in the talk (fifth pass)
  return { ...ch, intro, goal, scenario: { ...sc, reinforce, escort } };
}

/** what the battle left (found.exile), and the leverage for the capital: Thale knows the way down */
export function outcome(B, save) {
  const res = { how: B.reason, turn: B.turn };
  save.found = save.found || {}; save.found.exile = res;
  save.leverage = { ...(save.leverage || {}), thale: 1 };
  return res;
}
/** the payoff: Thale and Garran, two oaths, both kept; and what the Throne does when nobody asks it */
export function meeting(c) {
  const g = c.w.has('garran');
  return [
    [null, 'Noon, in a shepherd\'s hut under the hills. Thale sits with his back to the wall and his hands on his stick.'],
    ...(g ? [
      // docs/screenplay, Act II scene 3: nobody says which of them kept the oath
      [null, 'There is one stool. Nobody has taken it.'],
      ['oswin', 'You got me off the river.'],
      ['garran', "You said you'd tell me."],
      ['oswin', 'I said it to get off the river.'],
      [null, 'Garran waits. He is good at it. He has had practice.'],
      ['oswin', 'Aldren went down to wake the Throne out of season, for the second time. The first time, Avel burned.'],
      ['oswin', 'I stopped the asking half-way. I knew it might kill him. It did.'],
      ['garran', 'He was your king. You swore the same oath I did.'],
      ['oswin', 'I swore to keep the realm. You swore to keep the man.'],
      ['garran', 'And which of us kept it?'],
      [null, 'Thale does not answer that.'],
    ] : [
      ['oswin', 'Aldren went down to wake the Throne out of season. I stopped him half-way. I knew it might kill him. It did.'],
    ]),
    ['oswin', 'The night Saltmere burned, the queen\'s woman went aboard the Veyrian ship with a bundle. I signed her pass.'],
    ['oswin', 'I thought it was the queen\'s jewels.'],
    ...(g ? [['garran', '...The other cradle.'], [null, 'Garran sits down on the stool after all.']] : []),
    ...rec(c.save, 'queenswoman'),
    ['wren', 'What does it do, the Throne, when nobody asks it anything?'],
    ['oswin', 'It waits. Asked out of season, it answers whoever is in the room. When the Star is up, it asks everyone.'],
    ['oswin', 'The Chancellor means to be in that room. When the Star is up, find me in the capital. I know the way down.'],
    [null, '(Thale knows the Throne Below. In the capital, that will matter.)'],
  ];
}

/** that evening: two old men and poor wine (docs/PROSE_DRAFTS.md III; the fifteen scenes 10). Garran's only */
export function evening(c) {
  if (!c.w.has('garran')) return [];
  const laugh = c.w.has('corlis') ? 'Corlis' : c.w.has('maud') ? 'Maud' : 'Ansel';
  return [
    [null, 'That evening Thale pours the wine himself. It is poor wine. He apologises for it at length.'],
    ['oswin', 'I heard you were dead.'],
    ['garran', 'Several people have mentioned it.'],
    ['oswin', 'I believed them.'],
    ['garran', 'So did several people.'],
    ['oswin', 'You still have that sword. I signed the order for it. Thirty-two silver. You complained about the grip.'],
    ['garran', 'It was a poor grip.'],
    [null, 'Thale laughs. His cup shakes, and he puts it down.'],
    ['oswin', 'Did we serve a good man, Garran?'],
    ['garran', 'Sometimes.'],
    ['oswin', 'The king used to ask what became of the petitions we refused. I told him they were filed.'],
    ['garran', 'Were they?'],
    ['oswin', 'Some. Others I burned. There was a good reason every time. Often there was a war.'],
    ['oswin', "I don't think I ever burned one believing myself a wicked man. That's what troubles me now."],
    [null, 'Garran could tell him it was all a long time ago. He thinks of the villages, and doesn\'t.'],
    ['garran', 'Some of them needed answering.'],
    ['oswin', 'Yes.'],
    [null, `Outside, Wren laughs at something ${laugh} has said. Thale looks toward the sound.`],
    ['oswin', 'Does she know what you gave up?'],
    ['garran', 'Very little.'],
    ['oswin', 'Why?'],
    ['garran', "Because I don't want her spending her life paying me back."],
    [null, 'Thale pours what is left of the wine between their two cups.'],
  ];
}

/** home, written to */
export function letter(c = { w: new Set() }) {
  return [
    [null, 'That night Wren writes to Hollowmarch, on the back of a ferry ticket.'],
    ['wren', 'Hessa. We found the man who stopped the old king. He\'s very old and he mends nets.'],
    c.w.has('garran') ? ['wren', 'He gave Garran some very bad wine. Garran drank all of it. I think that means something.']
      : ['wren', 'He talks to his mule more kindly than to us. I think the mule has earned it.'],
    [null, 'Nell Ashe takes the letter down-river in the morning.'],
  ];
}
export { HOUSE };
