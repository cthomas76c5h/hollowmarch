// The Hollowwood: Act II's first region, as one vertical slice (docs/ACT_II_PLAN.md, section 6).
// The forty-seventh village, the Hollow Folk's own, on no map since the census of 297. The company comes in through the
// court's NOT YET door, or by the old forest road, the night before the Ashen Hand fire the wood.
//   - the hub (ROOM): walked before the fire; three of its people each change the battle (FINDS)
//   - the optional encounter (OUTRIDERS, bands.js b8): the Ashen riders on the forest road; dealt with, they never come
//   - the battle (rules/campaign.js hollowwood; dress() adds what was found): a defence against fire
//   - after (afterLines()): what stood, who came out, Rook, the ring
//   - Rook's battle (rules/campaign.js hollowway; wayDress() adds the people): whoever came out of the village is taken
//     west through the burning wood, by ways only Rook knows. Then a letter home (letter()).
// The region's belief to test: that a community needs recognition to exist. Its Answerer strand (evidence only, never a
// reveal): the Hollow Folk count everything they have, and refuse to count the answers.
import { rows as FIELD, DITCH, SLUICE, picture } from './hollowwood.js';
import { note } from './progress.js';
import { remapper } from './rules/wide.js';
import { XS as WIDE_XS, YS as WIDE_YS, MOVES as WIDE_MOVES, TW as WIDE_W } from './rules/wide-hollowwood.js';
/** a line for the company's record, once (docs/HISTORY.md: the fragments) */
const rec = (c, id) => [note(c.save, id)].filter(Boolean);

const HM = window.HM;
const T = 16;

// ---------------------------------------------------------------- the hub: the village the night before
// the field's own ground, walked: woods, the brook and the houses are walls; the road east is the way out
const GRID = FIELD.map((r, y) => [...r].map((c, x) => (x === 19 && y === 5 ? 'g' : c === 'f' ? '#' : c === 'v' ? 'C' : c === 'T' ? 'P' : c === 'F' ? 'L' : c === '-' || c === '=' || c === 's' ? '.' : c)).join(''));

const MOTLEY = { r: 'A', R: 'Y', s: 'k' }; // the pedlar's coat, as at the gate at home (lockhouse.js)
const BUCKLE = 6, UMBRELLA = 30;
/** a person of the Hollow Folk (the militia's cut, recoloured: the same people as the court's) */
function folk(cls, map) {
  return (c, X, Y, now, n) => {
    const t = (HM.troops && HM.troops.militia && HM.troops.militia[cls]) || null; if (!t) return;
    const f = Math.floor(now / 520 + (n.x % 2)) % t.length;
    c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
    HM.blit(c, t[f], X - 4, Y - 8, { flip: n.flip, map });
  };
}
const MOSS = { r: 'h', R: 'g', s: 'k' }, GREY = { r: 'L', R: 'l', s: 'k' }, ROOKS = { r: 'k', R: 'h', s: 's' }, SOOT = { r: 'k', R: 'I', s: 's' };

/** has the village been fought for (and how it came out) */
const done = (c) => !!c.flags.hollowwood;
const hw = (c) => c.found.hw || {};

export const ROOM = {
  id: 'hollowwood', name: 'the forty-seventh village', grid: GRID, start: [4, 5], leave: 'go out to the road',
  solid: '#~CPL', exits: 'g',
  paint: (p) => { const src = picture(); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.set(x, y, src.get(x, y + 2)); },
  anim: (q, now, cx, cy, I) => { // smoke over the eastern trees before; after, a thin smoke from the ash
    for (let k = 0; k < 10; k++) { const t = now / 900 + k * 1.3, x = 17 * T + Math.sin(t + k) * 20 - cx, y = ((k * 37 + now / 60) % 90) - cy; if (((now / 300 + k) | 0) % 4) q.set(Math.round(x), Math.round(y), done(I.ctx) ? 'I' : 'L'); }
  },
  onEnter: (c) => { c.found.hwIn = (c.found.hwIn || 0) + 1; },
  intro: (c) => {
    if (done(c)) return c.found.hwBack ? [] : (c.found.hwBack = 1, [
      [null, `The village is coming back. ${hw(c).standing >= 4 ? 'Most of the houses stood.' : hw(c).standing >= 2 ? 'Some of the houses stood; the rest are being rebuilt in green wood.' : 'Most of the houses are ash. The Hollow Folk are building again, in green wood, where they stood.'}`],
    ]);
    if (c.found.hwIn > 1) return [];
    return [
      ...(c.found.hwVia === 'door' ? [[null, 'Behind the NOT YET door: a long root-stair up, and then a wood at dusk, and a village in it that is on no map.']]
        : [[null, 'The old forest road ends at a brook. Past it, where no map has anything, is a village: round houses with turf on their roofs, and a long-house of living wood.']]),
      c.w.has('maud') ? ['maud', 'The march has forty-six villages on the rolls. I know every one. This would make forty-seven.'] : [null, 'The march has forty-six villages on its rolls. This would make forty-seven.'],
      ['rook', 'You\'re the one with the mark. The elders said you\'d come when the Star got bright. They didn\'t say tonight.'],
      ['rook', 'I\'m Rook. Men in white coats in the eastern wood, with torches: the Ashen Hand. They\'ll come at first light.'],
      ['wren', 'Then we have a night. Show us the village.'],
    ];
  },
  // the way out asks: stand with the village tonight, or go out to the road first (the outriders, the march)
  farewell: (c) => (done(c) ? null : {
    yes: 'stand with the village tonight', no: 'go out to the road first', away: true,
    lines: [[null, 'The company sleeps in the long-house, in its boots. Before dawn the bell in the counting-house starts to ring.']],
  }),
  npcs: [
    { id: 'rook', name: 'Rook', npc: true, at: [5, 5], draw: folk('archer', ROOKS), when: (c) => !done(c), lines: (c) => [
      ['rook', 'Their torches are lit in a line in the east wood. When they come, they\'ll fire the wood behind them, so nothing goes back past them.'],
      ['wren', 'And the fire comes this way.'],
      ['rook', 'A tile of wood a turn of the sun. It won\'t cross open ground or water. I can walk where it\'s been, and through it if I\'m quick: I was born under these trees.'],
      ...(outridersGone(c.save) ? [] : [['rook', 'Their riders are camped on the forest road, west of here. If they\'re still there at dawn, they\'ll come up the east road behind the fire.']]),
      ['rook', 'And some of them will come round through the old wood, to the brook-head behind the long-house. I\'ll lay them false trails tonight. It won\'t stop them. It\'ll make them late.'],
    ], after: (c) => { c.found.hwRook = 1; } },
    // docs/PROSE_DRAFTS.md II: a sister, a pot, and the question the region tests. The silver knots stay unexplained
    { id: 'eldest', name: 'the eldest', npc: true, at: [1, 4], draw: folk('mender', GREY), lines: (c) => (done(c) ? [
      [null, `"${hw(c).counted === 'saved' ? 'The count came out with you, and so we are still a village' : 'The count burned. We will start it again from what we remember, and it will be wrong, and it will be ours'}," says the eldest.`],
      ...(c.found.hwPot ? [[null, 'Her sister came over the brook with everyone else. She is carrying a pot. Neither of them mentions it.']] : []),
    ] : c.found.hwPot ? [
      [null, 'The eldest is still looking for her pot. She has looked in her own house twice, to be fair to her sister.'],
    ] : [
      [null, 'The eldest sits on the long-house step with a cord of knots across her knees, eating an apple off a small knife.'],
      ['wren', 'What are all the cords?'],
      [null, '"People."'],
      ['wren', 'Dead people?'],
      [null, '"Some." She lifts one cord. "This is my sister. Across the brook. We haven\'t spoken in nine years."'],
      [null, '"She borrowed a pot, and says she gave it back."'],
      [null, 'Another cord. "Her husband. A pleasant man. Terrible judgement in women."'],
      [null, 'Wren laughs before she can help it. The eldest looks pleased.'],
      [null, '"You thought I would tell you something important. My sister has my pot. I consider that important."'],
      ['wren', "The crown says there are forty-six villages in the march. You're not on the rolls."],
      [null, '"The census of 297 left us off. We asked it to. The crown forgot us, and took a measure of iron a year for it."'],
      ['wren', "Doesn't that bother you?"],
      [null, '"If a man you\'ve never met writes your name in a book, child, are you more yourself than you were yesterday?"'],
      ['wren', 'No.'],
      [null, '"And if he rubs it out?"'],
      [null, 'Wren looks at the cords for a while.'],
      [null, '"Come along," says the eldest. "You can help me look for that pot."'],
    ]), after: (c) => { c.found.hwPot = 1; } },
    // the fifteen scenes 3: the pedlar from Hollowmarch's gate (lockhouse.js PEDLAR), further from home than seems likely
    { id: 'pedlar', name: 'a pedlar', npc: true, at: [8, 7], draw: folk('reaver', MOTLEY), when: (c) => !done(c), lines: (c) => [
      [null, 'Under the big oak, on an upturned basket, a pedlar in a patched coat.'],
      ...((c.found.leads || {}).lock || c.found.lockIn ? [[null, 'It is the pedlar from the gate at home. He does not seem to feel this needs explaining.']] : []),
      [null, '"I sell things people have lost."'],
      ['wren', 'Where do you find them?'],
      [null, '"Mostly where people lose them."'],
      ...(c.found.hwBuckle ? [] : [
        ['wren', 'Is that my buckle?'],
        [null, `"${BUCKLE} coin."`],
        ['wren', "It's mine!"],
        [null, '"Then you know its quality."'],
      ]),
      ...(c.found.umbrella ? [] : [
        [null, `Beside the buckle, a furled umbrella of waxed silk. "${UMBRELLA} coin. Hardly used."`],
        ['rook', "Don't buy the umbrella."],
        ['wren', 'Why?'],
        ['rook', 'It remembers the rain.'],
      ]),
      [null, `(The company has ${c.save.coin || 0} coin.)`],
    ], after: (c, I) => {
      const coin = c.save.coin || 0, items = [];
      if (!c.found.hwBuckle && coin >= BUCKLE) items.push([`buy back the buckle (${BUCKLE} coin)`, () => { c.save.coin -= BUCKLE; c.found.hwBuckle = 1; I.say([[null, 'Wren buys her own buckle. The pedlar wishes her joy of it.']]); }]);
      if (!c.found.umbrella && coin >= UMBRELLA) items.push([`buy the umbrella (${UMBRELLA} coin)`, () => { c.save.coin -= UMBRELLA; c.found.umbrella = 1; c.save.packs = c.save.packs || []; c.save.packs.push({ id: 'umbrella', uses: 1 }); I.say([[null, 'Wren buys the umbrella. Rook says nothing, very loudly.'], [null, '(In the packs: the Umbrella.)']]); }]);
      if (I && items.length) I.menu = { i: 0, items: [...items, ['not today', () => {}]] };
    } },
    { id: 'ditch', name: 'the ditch-keeper', npc: true, at: [9, 5], flip: true, draw: folk('warden', MOSS), when: (c) => !done(c), lines: () => [
      [null, 'An old man with a spade sits by the road where it goes into the trees.'],
      [null, '"After the last burning, my grandfather dug a ditch the length of the wood\'s edge, from the brook-head round. It\'s silted now. There is a sluice where the road goes in."'],
      [null, '"Open it and the ditch fills. Fire won\'t cross water. It will cost whoever opens it a walk to the trees."'],
    ], after: (c) => { c.found.hwDitch = 1; } },
    { id: 'counter', name: 'the head counter', npc: true, at: [10, 2], flip: true, draw: folk('arcanist', SOOT), when: (c) => !done(c), lines: (c) => [
      [null, 'At the end of the path into the trees, a woman with ink to the elbow, and the counting-house behind her.'],
      [null, '"We won\'t leave it. A count that walks out on its houses isn\'t a count."'],
      ['wren', 'What do you count?'],
      [null, '"What we have. Who is born, who dies, how many loaves. Not what we are owed. Not the answers: those, our grandmothers\' grandmothers stopped counting, the year the others handed theirs over to be kept."'],
      ['wren', 'Handed them to who?'],
      [null, '"Ask the others. They\'ve had a long time to wonder." She looks at the company. "Send whoever you send. If you sent them, we\'ll come out for them."'],
      [null, 'Cords hang from the counting-house beam, a cord for every year. Here and there, a knot of gold.'],
      [null, '"Gold is when the crown\'s iron went to a new name. Those two, thirty-odd years back: one season apart."'],
      ...rec(c, 'goldknots'),
      [null, 'On the cord for seventeen years ago: two silver knots, side by side. One is worn smooth. Nobody touches the other.'],
      ...rec(c, 'silverknots'),
    ], after: (c) => { c.found.hwCounters = 1; } },
    { id: 'smith', name: 'the smith', npc: true, at: [9, 4], draw: folk('reaver', MOSS), when: (c) => !done(c), lines: () => [
      [null, 'The smith is sharpening hatchets on the step of his house, one after another, and laying them in a row.'],
      [null, '"For the timber," he says. "Tomorrow the timber is the trouble."'],
    ] },
    { id: 'child', name: 'a Hollow Folk child', npc: true, at: [6, 7], draw: folk('duelist', MOSS), lines: (c) => (done(c) ? [
      [null, 'The child is counting the new rafters, and getting a different answer each time, and enjoying it.'],
    ] : [
      [null, 'A child is counting the company on her fingers, and gets to Wren, and starts again.'],
      [null, '"You\'re on our wall," she says. "On the cords, in the court. The silver one. I\'ve touched it."'],
    ]) },
  ],
  things: [
    // the founding, as the Hollow Folk keep it: a custom, not a history (docs/HISTORY.md)
    { id: 'marker', name: 'the stone by the brook', at: [[2, 3]], lines: (c) => [
      [null, 'By the brook, an imperial mile-stone. Its eagle and its number face into the wood, not down the road.'],
      [null, 'A Hollow Folk woman stops at it, says her own name out loud, and crosses.'],
      ['rook', 'Asking leave. Everyone does. It was here before we were.'],
      ...(c.save.record && c.save.record.stone && c.w.has('tamsin') ? [['tamsin', 'Crownfall\'s stone faces the road. This one counts from the forest out.']] : []),
      ...rec(c, 'facing'),
    ] },
    { id: 'longhouse', name: "the elders' long-house", at: [[0, 5]], lines: () => [[null, 'A long-house of living wood: the walls are trees, grown close and bent over. Inside, the whole village could sleep, and tonight will.']] },
    { id: 'shrine', name: 'the star shrine', at: [[4, 4]], lines: () => [[null, 'A star cut over a low stone door, like the shrines at Saltmere and Crownfall. The door is barred from inside. Someone in there is praying, or counting.']] },
    { id: 'h1', name: "the weaver's house", at: [[6, 1]], lines: () => [[null, "A loom through the door, and a baby asleep in the warp. The weaver has rolled up the cloth she was making and is sitting on it, as if somebody might take it."]] },
    { id: 'h2', name: "the smith's house", at: [[10, 3]], lines: () => [[null, 'The forge is banked down. The smith\'s house is the nearest to the trees.']] },
    { id: 'h3', name: 'a house on the green', at: [[7, 6]], lines: () => [[null, 'A girl is packing a flask into a basket, and unpacking it, and packing it again.']] },
    { id: 'h4', name: "the bee-keeper's house", at: [[10, 8]], lines: () => [[null, 'Hives along the wall, smoked quiet. The bee-keeper says they will wake up somewhere else. They always have.']] },
  ],
};

// ---------------------------------------------------------------- the optional encounter: the outriders (bands.js b8)
export const OUTRIDERS = {
  kind: 'ashen', title: 'Ashen outriders', size: 4, level: 2,
  leader: { name: 'Brother Wystan', cls: 'rider', items: ['lance', 'vulnerary'] }, troops: ['rider', 'archer', 'duelist'],
  meet: (c) => [
    [null, 'On the forest road: four riders in white coats, Ashen Hand tokens on every one, round a cold camp and a stack of torches.'],
    ...(c.w.has('ansel') ? [['ansel', '...Wystan? Wystan Thorne. We were novices together, under the same roof.'],
      ['Brother Wystan', 'Ansel. They told us you went to a village and stayed. The Inquisitor says the wood is to be cleansed by morning.'],
      ['ansel', 'Cleansed. That is the word we were given for it.']] : [['Brother Wystan', 'Turn back. The wood is to be cleansed by morning.']]),
  ],
  options: [{ label: 'Ansel speaks to him', when: (c) => c.w.has('ansel'), fate: 'turned', lines: () => [
    ['ansel', 'Wystan. You used to carry spiders out of the dormitory in your cap. Go home.'],
    ['Brother Wystan', '...The Inquisitor will ask where we were.'],
    ['ansel', 'Tell him the truth. Tell him you were asked to burn a village, and you went home instead.'],
    [null, 'The outriders put out their lanterns and ride west. They leave the torches.'],
    [null, '(At the forty-seventh village, the Ashen Hand\'s riders will not come up the road behind the fire.)'],
  ] }],
  talk: { by: 'Brother Ansel', wounded: true, fate: 'turned', lines: [['ansel', 'Wystan! Enough. Go home.'], ['Brother Wystan', '...Home. All right. All right.']] },
  win: 'The outriders break and scatter west. Their torches are still under the oilcloth, unlit. (At the forty-seventh village, the Ashen Hand\'s riders will not come up the road.)',
  coin: 150,
};
/** dealt with, one way or another: the riders don't come to the fire */
export const outridersGone = (save) => { const b = (save.bands || {}).b8; return !!(b && (b.fate === 'beaten' || b.fate === 'turned')); };

// ---------------------------------------------------------------- the battle, with what the company found
/** the chapter as written, plus the finds: the sluice, the counters' word, the outriders gone */
export function dress(ch, save) {
  const f = save.found || {}, sc = ch.scenario;
  let visits = sc.visits, reinforce = sc.reinforce || [], shifts = sc.shifts || [], intro = [...ch.intro], goal = ch.goal;
  if (f.hwCounters) {
    visits = visits.map((v) => (v.title === 'The counting-house' ? { ...v, only: null } : v));
    goal = goal.replace('The counters in the counting-house will come out only for Wren or Rook.', 'The counters will come out for whoever the company sends.');
  }
  if (f.hwDitch) {
    visits = [...visits, { at: SLUICE, title: 'The fire-ditch sluice', text: 'The sluice-board comes up on its rope with a groan, and water runs along the wood\'s edge, filling the old ditch as it goes.',
      shift: { id: 'ditch', tiles: DITCH, to: 's', note: 'The fire-ditch fills: a line of water down the wood\'s edge. The fire will not cross it.' } }];
    intro.push(['wren', 'Somebody gets to the sluice, where the road goes into the trees. Fill the ditch, and the fire stops at the wood\'s edge.']);
    goal += ' The fire-ditch sluice is where the road enters the wood: whoever stops there floods the ditch, and the fire will not cross it.';
  }
  if (f.hwRook) { // Rook's false trails: the brook-head party comes late, and the company knows where
    reinforce = reinforce.map((r) => (r.at[0] === 1 && r.at[1] === 0 ? { ...r, turn: r.turn + 2 } : r));
    goal += ' Rook\'s false trails will hold the white coats coming round to the brook-head, behind the long-house, until turn 7.';
  }
  if (outridersGone(save)) {
    reinforce = reinforce.filter((r) => r.tag !== 'outriders');
    intro.push(['rook', 'No riders on the east road. Whatever you did on the forest road, it kept them off it.']);
  }
  // other regions first (director's Act II design pass): what the company brings changes what it can do here
  let red = ch.red;
  const joined = (n) => !!(save.joined || {})[n] && !((save.roster || {})[n] || {}).fallen;
  if (joined('Master Merrin Lisle')) { // Avel: documentary evidence, a peaceful way out
    red = red.map((u) => (u.name === 'Torch-Captain Abel Sarn' ? { ...u, talk: { by: 'Master Merrin Lisle', wounded: true, lines: [
      ['merrin', 'Captain. The College census drafts count forty-seven villages. The Keeper of the Rolls struck one out by hand.'],
      ['Torch-Captain Abel Sarn', '...Then it was on the census. And I was told it never was.'] ] } } : u));
    goal += ' Merrin knows the census was forged: once the Torch-Captain is losing, Merrin can talk him down.';
  }
  if (((save.bands || {}).b9 || {}).fate === 'hired') { // Cassiel: Corlis's old company, still on the company's coin
    reinforce = [...reinforce, { turn: 3, side: 'blue', tag: 'ulla', at: [0, 5], note: 'Ulla Hask\'s sellswords up the forest road, with buckets, on the company\'s side!', units: [
      { cls: 'reaver', name: 'Ulla Hask', look: 'pennant', guest: true, level: 9, items: ['axe', 'vulnerary'] },
      { cls: 'warden', name: 'Ulla\'s shield', look: 'pennant', guest: true, level: 8, items: ['lance'] }] }];
    intro.push(['corlis', 'Ulla\'s lot are still on our coin. I sent word from the strand. They\'ll come.']);
  }
  return { ...ch, red, intro, goal, scenario: { ...sc, visits, reinforce, shifts } };
}

const HOUSES = ["The weaver's house", "The smith's house", 'A house on the green', "The bee-keeper's house"];
const HOUSE_AT = [[6, 1], [10, 3], [7, 6], [10, 8]], COUNTING = [12, 1];

/** what the battle left, kept in the save (found.hw) and said after: the houses, the count, Rook, the ring */
export function outcome(B, log, save) {
  // the houses where this battle's field has them: the expanded village (rules/wide-hollowwood.js) or the original
  const w = B.M.w, onField = w === WIDE_W ? remapper({ xs: WIDE_XS, ys: WIDE_YS, moves: WIDE_MOVES }) : (x, y) => [x, y];
  const tileAt = ([x, y]) => { const [a, b] = onField(x, y); return B.M.t[b * w + a]; };
  const came = HOUSES.filter((t) => log.visits.some(([v]) => v === t)).length;
  const standing = HOUSE_AT.filter((p) => { const [a, b] = onField(p[0], p[1]); return tileAt(p) === 'v' && !(B.razedAt || []).includes(b * w + a); }).length;
  const counted = log.visits.some(([v]) => v === 'The counting-house') ? 'saved' : 'burned';
  const ditch = log.visits.some(([v]) => v === 'The fire-ditch sluice');
  const cameFrom = HOUSES.filter((t) => log.visits.some(([v]) => v === t));
  const hw = { came, cameFrom, standing, counted, ditch, how: B.reason, turn: B.turn };
  save.found = save.found || {}; save.found.hw = hw;
  // leverage (docs/ACT_II_PLAN.md, section 3): what this region gives the company for the others
  save.leverage = { ...(save.leverage || {}), scout: 'Rook', ...(counted === 'saved' ? { forestWay: 1 } : {}) };
  return hw;
}

/** after the battle: the village, the count, and Rook (the join card is added by game.js) */
export function afterLines(hw) {
  return [
    hw.how === 'commander' ? [null, 'With the torch-captain down, the white coats break east through their own smoke. The fire burns on to the open ground, and stops there.']
      : [null, 'By the end of the day the wood has burned as far as it can, and stopped. The Ashen Hand are gone east through their own smoke.'],
    [null, `${hw.came === 4 ? 'Every house got its people out' : hw.came ? `The company got the people out of ${hw.came} of the four houses` : 'The company got nobody out of the houses'}. ${hw.standing === 4 ? 'All four houses stand.' : hw.standing ? `${hw.standing} of them still stand${hw.standing === 1 ? 's' : ''}.` : 'None of them stands.'}`],
    ...(hw.counted === 'saved'
      ? [[null, 'The counters walk back across the brook with every cord on their shoulders. The eldest unknots one cord and reties it with a new knot, in grey and silver, for the company.'],
        [null, '(The Hollow Folk will open a forest way for the company: to Cassiel, or to the capital.)']]
      : [[null, 'Where the counting-house was, there is a ring of ash, and in it, the iron fittings of the cords. The counters stand round it and say the names they can remember, out loud, in order.']]),
    [null, 'The elders give Wren what the village kept for the crown, and never gave it: a ring of plain iron, heavier than iron should be.'],
    ['tamsin', 'The College\'s oldest drawing of the regalia shows a crown, a sceptre and a blank circle. We always thought the artist hadn\'t finished.'],
    ['rook', 'I\'m coming with you. Somebody has to tell you where the trees are.'],
  ];
}

// ---------------------------------------------------------------- Rook's battle: the way under the leaves
// who walks west: the elders from the long-house always; a household from every house the company got its people out
// of; the counters, if their count came out. Each is one unit of Hollow Folk (engine.js CLASSES.folk) for the player to move.
const HOUSEHOLD = { "The weaver's house": "The weaver's household", "The smith's house": "The smith's household", 'A house on the green': 'The household from the green', "The bee-keeper's house": "The bee-keeper's household" };
export const COUNTERS = 'The counters';
export function walkers(hw = {}) {
  return ['The elders', ...(hw.cameFrom || []).map((t) => HOUSEHOLD[t]), ...(hw.counted === 'saved' ? [COUNTERS] : [])];
}
export function wayDress(ch, save) {
  const hw = (save.found || {}).hw || {}, names = walkers(hw);
  const units = names.map((name) => ({ cls: 'folk', name, look: 'folk' }));
  const sc = ch.scenario;
  const who = names.length === 1 ? 'Only the elders walk with the company: nobody else came out of the village.'
    : `${names.length === 2 ? 'Two' : names.length === 3 ? 'Three' : names.length} parties of the Hollow Folk walk with the company: ${names.slice(0, -1).join(', ').toLowerCase()} and ${names[names.length - 1].toLowerCase()}.`;
  return { ...ch, intro: [...ch.intro, [null, who], ...(names.includes(COUNTERS) ? [['rook', 'The counters carry the cords. If the white coats get to them, the count burns after all.']] : [])],
    scenario: { ...sc, escort: { ...sc.escort, units, outNote: (u) => `${u.name}: out of the wood, onto the steadings path.` } } };
}
/** who got out (found.hwWay), and what that changes: the counters lost on the way take the forest way with them */
export function wayOutcome(B, save) {
  const folk = B.units.filter((u) => u.tag === 'folk');
  const out = folk.filter((u) => u.out).map((u) => u.name), fell = folk.filter((u) => u.dead && !u.out).map((u) => u.name);
  const way = { out, fell, of: folk.length, turn: B.turn };
  save.found = save.found || {}; save.found.hwWay = way;
  if (fell.includes(COUNTERS) || (!out.includes(COUNTERS) && folk.some((u) => u.name === COUNTERS))) { const { forestWay, ...rest } = save.leverage || {}; save.leverage = rest; way.countLost = true; }
  return way;
}
const NUM = ['none', 'one', 'two', 'three', 'four', 'five', 'six'];
const parties = (n) => `${NUM[n] || n} ${n === 1 ? 'party' : 'parties'}`;
export function wayAfter(way) {
  const n = way.out.length;
  return [
    [null, `${n === way.of ? 'Every one of the Hollow Folk who left the village' : `${NUM[n] || n} of the ${parties(way.of)} who left the village`} ${n === 1 ? 'comes' : 'come'} out onto the steadings path, black to the knees with ash.`],
    ...(way.fell.length ? [[null, `${way.fell.join(' and ')} did not. The Hollow Folk tie a black knot for ${way.fell.length === 1 ? 'them' : 'each'}, and walk on.`]] : []),
    ...(way.countLost ? [['rook', 'The cords went with the counters. There\'ll be no forest way now. Nobody left knows the knots for it.']] : []),
    ['rook', 'The steadings will take them in. They always have. Now you: where are we going?'],
  ];
}

/** home, written to (docs/ACT_II_PLAN.md, the region's loop, step 5): Wren's letter, and what came back */
export function letter(hw, way = null) {
  const counted = hw.counted === 'saved' && !(way && way.countLost);
  return [
    [null, 'That night Wren writes to Hollowmarch, on the back of a page of the counters\' spare cord-paper.'],
    ['wren', `Hessa. We found the forty-seventh village. It was there all along: they just asked not to be counted. The Ashen Hand burned ${4 - hw.standing ? `${4 - hw.standing} of their houses` : 'their wood but not their houses'}${way ? `, and we walked ${way.out.length === way.of ? 'all of them' : `${parties(way.out.length)} of them`} out through the fire to their steadings${way.fell.length ? `. ${way.fell.join(' and ')} did not come out` : ''}` : ''}. ${counted ? 'Their count came out whole.' : 'Their count is gone. They are starting again.'}`],
    ['wren', 'Tell Maud\'s mother where her washing tune comes from. Tell Dav the stone is by the hawthorn. Leave the gate on the latch.'],
    [null, 'The carrier who takes it is a Hollow Folk boy. He says he will be at Hollowmarch by the hearing. He does not say how.'],
  ];
}
