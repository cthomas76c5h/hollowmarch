// The Lock-Keeper's Key: one optional adventure, 20–30 minutes, built from the game's existing parts (the director's
// Adventure Experience Directive, docs/DIRECTION.md; the design: docs/ADVENTURE_REVIEW.md). Offered from the Twin Fords on.
//   1. Home: three leads, not one (RUMOURS). A pedlar's suspicious map, a bronze wheel out of the river silt, and a bell
//      the fishermen hear at low tide. Each marks a place on the map (explore.js LEADS); only the map leads here.
//   2. Discovery (ROOM): a lock-house of the well-city age behind a door in the cliff. Who came matters: Tamsin reads
//      the gauge, Maud sees the boot-prints, and the Lamplighter's Lantern shows a sealed room with a bronze key in it.
//   3. Encounter (ENCOUNTER, game.js lockEncounter): Greywater smugglers at the far door, led by Tansy Marrow. Show
//      them the wheel, let Maud talk, pay for passage, or fight (bands.js-style: LOCKKEEPERS).
//   4. Reward: Tansy joins (recruits.js): the Boathook in battle, and outside it she opens water-gates. Her water-road
//      reaches the second lock-house; if her crew were won over before Greywater falls, they come up its sluice.
//   5. Anticipation: the second lock-house (LOCK2) opens only to the bronze key from the sealed room. Inside: the Tide-Pike.
import * as K from './paintkit.js';

const HM = window.HM;
const T = 16;
export const TANSY = 'Tansy Marrow';

/** a person of the march (the militia's cut, recoloured) */
function person(cls, map) {
  return (c, X, Y, now, n) => {
    const t = (HM.troops && HM.troops.militia && HM.troops.militia[cls]) || null; if (!t) return;
    const f = Math.floor(now / 520 + (n.x % 2)) % t.length;
    c.fillStyle = 'rgba(31,28,42,0.4)'; c.fillRect(X + 2, Y + 13, 12, 2);
    HM.blit(c, t[f], X - 4, Y - 8, { flip: n.flip, map });
  };
}
const MOTLEY = { r: 'A', R: 'Y', s: 'k' };

const leads = (c) => (c.found.leads = c.found.leads || {});
const carries = (c, id) => (c.save.packs || []).some((i) => i.id === id) || Object.values(c.save.roster || {}).some((r) => (r.items || []).some((i) => i.id === id));
const coin = (c) => c.save.coin || 0;
const afterFords = (c) => !!c.flags.smoke;
export const MAP_PRICE = 60;

// ---------------------------------------------------------------- 1. home: three leads
/** the wandering eccentric: a pedlar who only sells what he found that morning */
export const PEDLAR = {
  id: 'pedlar', name: 'a pedlar', npc: true, at: [10, 15], draw: person('reaver', MOTLEY), when: (c) => afterFords(c) && !c.found.lockIn,
  lines: (c) => (leads(c).lock ? [
    [null, '"Still here," says the pedlar. "Today I found a spoon, two left boots and the feeling I\'m being followed. The boots are a pair, if you\'re not fussy."'],
  ] : [
    [null, 'A pedlar has set up on an upturned barrel by the gate: a man in a coat of many patches, every patch a different decade.'],
    [null, '"Everything on this barrel I found this morning," he says. "That is my whole rule of business. Yesterday is somebody else\'s problem."'],
    [null, 'On the barrel: a door-knocker shaped like a fish, half a pair of spectacles, a jar of something that might be honey, and a map, rolled and tied with fishing-line.'],
    [null, '"The map? Found it in a gull\'s nest on the strand cliffs. Somebody inked a door on it where there is no door. Very good ink. Expensive ink. ' + MAP_PRICE + ' coin, and I\'ll throw in the feeling I\'m being followed."'],
    coin(c) >= MAP_PRICE ? null : [null, `(The company has ${coin(c)} coin.)`],
  ]),
  after: (c, I) => {
    if (leads(c).lock || coin(c) < MAP_PRICE || !I) return;
    I.menu = { i: 0, items: [[`buy the map (${MAP_PRICE} coin)`, () => {
      c.save.coin = coin(c) - MAP_PRICE; leads(c).lock = 1;
      I.say([
        [null, 'The map is a strip of the southern strand, drawn by somebody who knew it well. Halfway along the cliffs east of Greywater point, a door is inked in, and beside it, very small: KEEP IT TURNING.'],
        ['wren', 'There\'s no door there. I\'ve seen that cliff from the road.'],
        ['maud', 'You\'ve seen it from the road.'],
        [null, '(Marked on the map: a door in the strand cliffs.)'],
      ]);
    }], ['not today', () => {}]] };
  },
};
/** the other two leads, given by people already at home */
const DAV_WHEEL = (c) => [
  [null, 'Dav Rook\'s boy comes running with something in both hands, wet to the elbows.'],
  [null, '"Out of the silt by the Please Stones, where the river\'s gone down. Dad says it\'s off a mill. It\'s not off a mill."'],
  [null, 'It is a bronze wheel the size of a plate, with forty-one teeth, every tooth worn bright on the same side. It is heavier than bronze should be.'],
  c.w.has('tamsin') ? ['tamsin', 'Forty-one. Nobody cuts forty-one teeth on a mill-wheel. You cut forty, or forty-eight. Forty-one is somebody counting something.']
    : ['maud', 'Forty-one teeth. I counted twice. Who cuts forty-one of anything?'],
  [null, '(The bronze wheel goes into the packs. Marked on the map: the Please Stones, where it came out of the river.)'],
].filter(Boolean);
const OSWY_BELL = () => [
  [null, '"Two things from the coast," says Oswy Thatch. "The fishermen at Greywater point hear a bell at low tide, out past the strand, where there isn\'t one. And the Greywater smugglers have stopped using the coast road."'],
  ['wren', 'Because of the bell?'],
  [null, '"Because they\'ve found a better road. Smugglers never stop. They only go round." He thinks about it. "We should hold a hearing about the bell."'],
  [null, '(Marked on the map: the shallows past the strand, where the bell is heard.)'],
];
/** put the leads into Hollowmarch's own people (rooms.js): Dav's boy brings the wheel; Oswy has heard about the bell */
export function addRumours(room) {
  if (room.npcs.some((n) => n.id === 'pedlar')) return;
  room.npcs.push(PEDLAR);
  const wrap = (id, key, extra, give) => {
    const n = room.npcs.find((q) => q.id === id); if (!n) return;
    const lines = n.lines, after = n.after;
    n.lines = (c) => (afterFords(c) && !leads(c)[key] ? extra(c) : lines(c));
    n.after = (c, I) => { if (afterFords(c) && !leads(c)[key]) { leads(c)[key] = 1; if (give) give(c); return; } if (after) after(c, I); };
  };
  wrap('dav', 'stones', DAV_WHEEL, (c) => { c.save.packs = c.save.packs || []; if (!carries(c, 'cog')) c.save.packs.push({ id: 'cog', uses: 1 }); });
  wrap('oswy', 'bell', OSWY_BELL, null);
}

// ---------------------------------------------------------------- 2. discovery: the lock-house under the cliff
// the stair (S) goes down from the cliff door (g) farther than the cliff is tall; the hall beyond it has two channels
// of water, the upper one running uphill. G the gauge, o a brass mooring-post, D a sealed door, F the far door.
const GRID = [
  '####################',
  '#...##~~~~~~~~~~~~##',
  '#.S.#............F##',
  '#.S.#..G........o..#',
  'D.S.#..............#',
  '#.S................#',
  '#.S.#.....pp.......#',
  '#.S.##~~~~~~~~~~~~##',
  '#.S.################',
  '#.S.################',
  '#gS.################',
];
export const ROOM = {
  id: 'lockhouse', name: 'the lock-house under the cliff', grid: GRID, start: [1, 9], leave: 'climb back up to the strand',
  solid: '#~DFGo', exits: 'g',
  paint: (p, I) => paintLock(p, I && I.ctx),
  anim: (q, now, cx, cy) => { // the water: east along the upper channel (uphill, though nobody can see the slope), west along the lower
    for (const [row, dir] of [[1, 1], [7, -1]]) for (let k = 0; k < 14; k++) {
      const len = 12 * T, x0 = 6 * T, t = ((now / 18) * dir + k * 41) % len, x = x0 + ((t + len) % len) - cx, y = row * T + 5 + (k % 3) * 3 - cy;
      q.set(Math.round(x), y, k % 4 ? 'T' : 'U'); q.set(Math.round(x) + dir, y, 'N');
    }
  },
  onEnter: (c) => { c.found.lockIn = (c.found.lockIn || 0) + 1; c.found.lockdoor = 1; },
  intro: (c) => (c.found.lockIn > 1 ? [] : [
    [null, 'Behind a curtain of ivy, where the pedlar\'s map said, a door: square, cut in the living rock, and standing a hand\'s width open.'],
    [null, 'A stair goes down. And down. The company counts steps and stops counting. The cliff above is perhaps sixty feet tall. The stair has gone further than that, and is still going.'],
    [null, 'At the bottom, a hall of blue stone, fitted without mortar, a bright line in every joint. Water runs along the walls in two stone channels. One of them is running uphill.'],
    ['garran', '...Nobody touch the water.'],
    ['wren', 'Somebody\'s been here. There\'s a lamp-hook by the door, and it\'s been oiled.'],
  ]),
  npcs: [],
  things: [
    { id: 'gauge', name: 'a brass gauge', at: [[7, 3]], lines: (c) => [
      [null, 'A dial of brass the size of a cartwheel, set in the wall, with a single needle and forty-one marks round its rim.'],
      ...(c.w.has('tamsin') ? [
        ['tamsin', 'Forty-one marks. The same as the wheel. It\'s a tide-gauge... no. It\'s counting something that comes back. Days? Years?'],
        ['tamsin', 'The needle\'s on thirty-nine. Somebody wound this. Recently.'],
        ...(carries(c, 'cog') ? [['tamsin', 'And there\'s a gap in the train behind the dial, the exact size of Dav\'s boy\'s wheel. This clock is missing its heart, and it\'s still keeping time.']] : []),
      ] : [[null, 'The needle twitches as you watch, as if it were thinking about moving.']]),
    ] },
    { id: 'post', name: 'a mooring-post', at: [[16, 3]], lines: () => [[null, 'A brass mooring-post, polished bright where ropes have run round it. Fresh hemp fibres in the grooves. Boats come in here, under the cliff.']] },
    { id: 'prints', name: 'boot-prints in the silt', at: [[10, 6], [11, 6]], floor: true, step: true, when: (c) => !c.found.lockPrints, lines: (c) => [
      ...(c.w.has('maud') ? [
        ['maud', 'Boots. Five of them. Four men and a woman: she\'s the one who walks in front and stops to look at things. Wet to the knee. They came in by water and they went out that way, to the far door.'],
        ['maud', 'And they carried something heavy between them, and set it down by the post, and picked it up again. Cases. Coin, or wine.'],
      ] : [[null, 'Boot-prints in the silt on the floor, several sets, coming and going between the water and the far door.']]),
    ], after: (c) => { c.found.lockPrints = 1; } },
    { id: 'sealed', name: 'a wall', at: [[0, 4]], lines: (c) => (c.found.tidekey ? [
      [null, 'The sealed room. Empty now, except for the wheel cut in its floor.'],
    ] : c.found.lamp ? [
      [null, 'In the lantern\'s light the wall is not a wall: there is a door in it, fitted so close that only the light finds the seam. A wheel of eight spokes is carved where a handle should be.'],
      [null, 'It turns. Behind it: a small dry room, a stone shelf, and on the shelf a key of green bronze, long as a forearm, its bit cut like a wave.'],
      ['wren', 'Somebody hid this from the people who oil the lamp-hooks.'],
      [null, '(The tide-key goes into the packs. What it opens, nobody here knows.)'],
    ] : [
      [null, 'A wall of the same blue stone. The bright lines in its joints are brighter here than anywhere else in the hall, as if the light were trying to get out.'],
    ]), after: (c) => { if (c.found.lamp && !c.found.tidekey) { c.found.tidekey = 1; c.save.packs = c.save.packs || []; c.save.packs.push({ id: 'tidekey', uses: 1 }); } } },
    { id: 'far', name: 'the far door', at: [[17, 2]], lines: (c) => (c.found.lockMet ? [
      [null, 'The far door, out onto the water-stair. The smugglers\' boats are gone.'],
    ] : [
      [null, 'The far door stands open on a stair cut down to the sea, and a cave-mouth full of daylight. There are voices on the stair, and the knock of a boat against stone.'],
    ]), after: (c, I) => { if (!c.found.lockMet || c.found.lockMet === 'paid') { c.found.lockFar = 1; I.leave(); } } },
  ],
};

/** the lock-house, painted: blue stone of the well-city age, fitted without mortar; brass; dark water; one warm light */
function paintLock(p, c) {
  const at = (x, y) => (y < 0 || y >= GRID.length || x < 0 || x >= 20 ? '#' : GRID[y][x]);
  for (let Y = 0; Y < p.h; Y++) for (let X = 0; X < p.w; X++) {
    const x = (X / T) | 0, y = (Y / T) | 0, ch = at(x, y), n = K.vnoise(X, Y, 9);
    if (ch === '#' || ch === 'D') { // ashlar: big blocks, a bright line in every joint (the well-city masons' mark)
      const row = (Y / 8) | 0, bx = (X + (row % 2) * 7) % 14, by = Y % 8, joint = bx === 0 || by === 0;
      const open = !',.SpgFGo'.includes(ch) && ['.', 'S', 'p', 'g', 'G', 'o'].includes(at(x, y + 1)); // a wall face toward the floor
      p.set(X, Y, joint ? (open ? 'T' : 'u') : K.ramp(X, Y, (open ? 0.5 : 0.25) + (n - 0.5) * 0.35, ['K', 'k', 'u', 't']));
      continue;
    }
    if (ch === '~') { // a stone channel: a bright lip, then dark running water with long ripples
      const lip = Y % T === 0 || Y % T === T - 1, rip = (X + (Y % T) * 5) % 13 < 4 && Y % 3 === 0;
      p.set(X, Y, lip ? 'T' : rip ? 'N' : K.ramp(X, Y, 0.45 + (n - 0.5) * 0.3, ['K', 'n', 'n', 'u'])); continue; }
    if (ch === 'S') { const s = Y % 5; p.set(X, Y, s === 0 ? 'K' : s === 1 ? 't' : K.ramp(X, Y, 0.35 - s * 0.05, ['k', 'u', 't'])); continue; } // steps, each lit on its lip
    const fx = X % 16, fy = Y % 16; // floor flags, big and plain
    p.set(X, Y, fx === 0 || fy === 0 ? 'K' : K.ramp(X, Y, 0.3 + (n - 0.5) * 0.2 + (fx === 1 || fy === 1 ? 0.12 : 0), ['K', 'k', 'k', 'k', 'u']));
  }
  for (let y = 0; y < GRID.length; y++) for (let x = 0; x < 20; x++) {
    const ch = at(x, y), X = x * T + 8, Y = y * T + 8;
    if (ch === 'G') { p.rect(X - 7, Y - 7, 15, 15, 'k'); p.ellipse(X, Y, 6, 6, 'y'); p.ellipse(X, Y, 5, 5, 'K'); for (let k = 0; k < 41; k += 4) { const a = (k / 41) * Math.PI * 2; p.set(Math.round(X + Math.cos(a) * 5), Math.round(Y + Math.sin(a) * 5), 'Y'); } p.line(X, Y, X + 3, Y - 3, 'x'); p.set(X, Y, 'Y'); }
    if (ch === 'o') { p.ellipse(X, Y + 2, 3, 2, 'K'); p.rect(X - 2, Y - 3, 5, 6, 'y'); p.vline(X - 1, Y - 3, Y + 2, 'Y'); p.hline(X - 3, X + 3, Y - 4, 'Y'); }
    if (ch === 'F') { for (let j = -7; j <= 7; j++) for (let k = -5; k <= 5; k++) if (j > -5 || Math.hypot(k, j + 5) < 5.5) p.set(X + k, Y + j, K.ramp(X + k, Y + j, 0.55 + j * 0.03, ['T', 'U', 'm', 'w'])); } // daylight off the sea
    if (ch === 'D') { const lit = c && c.found && c.found.lamp; if (lit || (c && c.found && c.found.tidekey)) { p.vline(X + 6, Y - 7, Y + 7, 'Y'); p.hline(X - 2, X + 6, Y - 7, 'Y'); } for (let a = 0; a < 8; a++) { const t = (a * Math.PI) / 4; p.line(X + 2, Y, Math.round(X + 2 + Math.cos(t) * 4), Math.round(Y + Math.sin(t) * 4), lit ? 'y' : 't'); } }
    if (ch === 'p') for (let k = 0; k < 5; k++) p.set(x * T + 2 + k * 3, y * T + 4 + (k % 2) * 6, 'K');
  }
  // one warm light: the oiled lamp-hook by the cliff door, burning
  K.warmPool(p, 1 * T + 8, 9 * T + 8, 14, 0.8); p.set(1 * T + 3, 9 * T + 2, 'F'); p.set(1 * T + 3, 9 * T + 3, 'E');
  K.vignette(p, 20);
}

// ---------------------------------------------------------------- 3. the encounter: the smugglers at the far door
export const ENCOUNTER = {
  title: 'Tansy Marrow, on the water-stair',
  meet: (c) => [
    [null, 'On the water-stair, two boats, four smugglers and a stack of wine cases. A woman in a sea-green oilskin and a knitted cap is standing in the front boat with a boathook, as if she has been expecting the company for some time and is disappointed in it.'],
    ['Tansy Marrow', 'Tansy Marrow. My grandmother kept the sluice at Greywater, and her grandmother kept this. This is our road. Vantry taxes the coast road; nobody taxes the water.'],
    ['Tansy Marrow', 'You came down the cliff stair. Nobody comes down the cliff stair. So either you\'re very lost, or somebody sold you a map.'],
    ['wren', 'Both.'],
    c.w.has('maud') ? ['maud', '...Tansy? Tansy Marrow, from the sluice-house. You married my cousin\'s man\'s brother.'] : null,
    c.w.has('maud') ? ['Tansy Marrow', 'Briefly. Maud Fenner. They said you went off with a knight to start a war.'] : null,
  ],
  /** what each answer says; game.js does what it does */
  wheel: () => [
    ['wren', 'This came out of the river, by the Please Stones.'],
    [null, 'Tansy Marrow takes the bronze wheel in both hands, and sits down in the boat.'],
    ['Tansy Marrow', 'Forty-one teeth. Grandmother said the old clock lost its heart in the flood the year she was born, and the river kept it. The gate at Greywater hasn\'t turned right since. We\'ve been rowing round it for sixty years.'],
    ['Tansy Marrow', 'I\'ll put it back. And then I\'m coming with you, because anyone who finds that in a river is going somewhere I want to see.'],
  ],
  maud: () => [
    ['maud', 'Tansy. Vantry\'s going to lose Greywater. When he does, the coast road won\'t be taxed and your water-road won\'t be worth a penny. Come and be useful instead.'],
    ['Tansy Marrow', '...That\'s the worst recruiting speech I\'ve ever heard.'],
    ['Tansy Marrow', 'All right. The boys can row the wine home. I\'ll come and see what a war looks like from the dry side.'],
  ],
  paid: () => [
    ['Tansy Marrow', 'Passage is passage. Through the cave and out on the strand. Don\'t tell anyone about the stair.'],
    [null, 'She takes the coin, and looks at the company for a while longer than she needs to.'],
    ['Tansy Marrow', 'If you ever find a wheel with forty-one teeth, come back. I\'ll be here. I\'m always here.'],
  ],
  beaten: () => [
    [null, 'The smugglers scatter into the sea-caves with what they can carry, and the boats go out on the turn of the tide.'],
    [null, 'On the stair she has left a chalk mark: a wheel, crossed out.'],
  ],
  joins: [
    [null, '(Tansy Marrow fights with the Boathook: whoever she hooks, she drags off their ground. And outside battle she opens water-gates: the water-road along the strand is the company\'s now.)'],
  ],
};
/** the band, if it comes to a fight (bands.js shape; game.js registers it as b10) */
export const LOCKKEEPERS = {
  kind: 'smugglers', title: 'Greywater smugglers', size: 4, level: 2, look: 'militia',
  leader: { name: TANSY, cls: 'warden', items: ['boathook', 'javelin'] }, troops: ['duelist', 'archer', 'reaver'],
  meet: () => [], options: [],
  talk: { by: 'Maud Fenner', wounded: true, fate: 'joined', lines: [['maud', 'Tansy! Stop it. You\'re going to lose to a girl with a stick and a knight with a bad knee.'], ['Tansy Marrow', '...Fine. FINE. Boys, boats. I\'m going with these idiots.']] },
  win: 'The smugglers break for their boats.',
  joinedLine: 'The smugglers put up their blades and start loading the wine back into the boats, complaining. Tansy Marrow wades out of the shallows towards the company.',
  coin: 120,
};
/** her crew, if they were won over before Greywater: up through Vantry's own sluice, on the second turn */
export const CREW = { turn: 2, side: 'blue', at: [17, 8], tag: 'lockcrew', note: 'Tansy Marrow\'s smugglers come up out of the sluice-mouth in a boat, on the company\'s side!', units: [
  { cls: 'duelist', name: 'Smuggler', look: 'militia', guest: true, level: 3, items: ['sword', 'vulnerary'] },
  { cls: 'archer', name: 'Smuggler archer', look: 'militia', guest: true, level: 3, items: ['bow'] }] };

// ---------------------------------------------------------------- 5. the second lock-house, on the water-road
export function lock2Lines(c) {
  const key = carries(c, 'tidekey') || c.found.lock2Open;
  if (c.found.lock2Open) return [[null, 'The second lock-house. Its door stands open on an empty room, and the sea comes and goes under the floor.']];
  return [
    [null, 'Along the water-road, past the strand, the sea goes shallow over a causeway nobody can see until Tansy Marrow steps on it. At its end, on a rock in the sea, a small square house of blue stone with no windows.'],
    ['Tansy Marrow', 'Grandmother\'s chart calls it the second lock. Nobody in my family ever got it open. There\'s a keyhole like a wave, and no key.'],
    ...(key ? [
      [null, 'The bronze key from the sealed room fits. It turns three times, and something heavy inside the rock turns with it.'],
      [null, 'Inside, on two brass pegs: a long pike with a hooked head, the haft wound with tarred cord, and a brass plate under it worn almost smooth: FOR WHOEVER KEEPS IT TURNING.'],
      ['Tansy Marrow', '...My grandmother would have given her other leg for this.'],
      [null, '(The Tide-Pike goes into the packs: a hook on a long haft. It reaches two tiles, and drags whoever it bites over whatever was between them: a ditch, a moat, a wall-walk.)'],
    ] : [
      ['wren', 'Then it waits.'],
      [null, 'Through a slot in the door: a room, and something on the wall that catches the light, long and hooked.'],
    ]),
  ];
}
export const lock2Open = (c) => carries(c, 'tidekey') && !c.found.lock2Open;

// ---------------------------------------------------------------- the water-stair, as a backdrop for the encounter
// The place itself, not a camp: the cave's dark rock on the left, its mouth open on the bright sea to the right, the
// stair cut down to the water, two boats, and one lantern on a bow (the only warm thing in it).
let STAIR = null;
function paintStair() {
  const p = new HM.Pix(320, 180);
  const mouth = (X, Y) => { const dx = (X - 238) / 92, dy = (Y - 96) / 70; return dx * dx + dy * dy < 1; };
  for (let Y = 0; Y < 180; Y++) for (let X = 0; X < 320; X++) {
    const n = K.vnoise(X, Y, 11);
    if (mouth(X, Y)) { // daylight: sky over sea, a far horizon
      p.set(X, Y, Y < 86 ? K.ramp(X, Y, 0.62 + (86 - Y) * 0.004, ['T', 'U', 'm', 'w']) : Y < 88 ? 'u' : K.ramp(X, Y, 0.5 - (Y - 88) * 0.004 + (n - 0.5) * 0.2, ['n', 'u', 't', 'T']));
      continue;
    }
    const sea = Y > 128; // the water in the cave, dark, catching the mouth's light
    p.set(X, Y, sea ? K.ramp(X, Y, 0.3 + (X / 320) * 0.25 + (n - 0.5) * 0.3, ['K', 'k', 'n', 'u']) : K.ramp(X, Y, 0.18 + (X / 320) * 0.2 + (n - 0.5) * 0.35, ['K', 'K', 'k', 'I', 'u']));
  }
  for (let k = 0; k < 9; k++) { const y = 70 + k * 8, x0 = 40 + k * 14; p.rect(x0, y, 34, 3, 'u'); p.hline(x0, x0 + 33, y, 't'); p.rect(x0, y + 3, 34, 5, 'k'); } // the stair, down to the sea
  for (let k = 0; k < 30; k++) { const x = (K.h2(k, 3) % 300) + 10, y = 132 + (K.h2(3, k) % 44); p.hline(x, x + 3 + (k % 4), y, k % 3 ? 'u' : 't'); } // ripples
  const boat = (x, y, w) => { for (let j = 0; j < 6; j++) p.hline(x + j, x + w - j, y + j, j < 1 ? 'S' : j < 3 ? 'r' : 's'); p.hline(x + 2, x + w - 2, y + 7, 'n'); };
  boat(150, 148, 46); boat(206, 160, 40);
  for (let k = 0; k < 5; k++) p.rect(160 + k * 7, 143, 5, 5, 'R'); // wine cases in the first boat
  K.warmPool(p, 196, 146, 14, 0.9); p.vline(196, 136, 147, 'x'); p.rect(194, 139, 5, 5, 'E'); p.rect(195, 140, 3, 3, 'F'); // the bow lantern
  K.vignette(p, 26);
  return p;
}
export const STAIR_FIELD = { draw: (c) => { if (!STAIR) { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; paintStair().draw(cv.getContext('2d')); STAIR = cv; } c.drawImage(STAIR, 0, 0); } };
