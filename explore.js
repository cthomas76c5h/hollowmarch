// The unmapped march. The company starts out knowing Hollowmarch and the road to the fords. Every other part of
// the map is blank parchment until somebody walks it, and the mapmaker fills the margins with whatever they
// imagine is out there. The march is also bigger than its roads. There are secret ways that go round the gates
// (the fords, the Spine checkpoint), so the company can walk into country it isn't ready for, the way a world
// that doesn't care about you lets you. There are also places nobody put on any map: some of them foreshadow the
// story, some are whimsy, and one is a mystery that is never solved (docs/STORY.md, "Guardrails").
//
// The save keeps two things here: mapped (one character per tile, '1' once seen) and found (secrets, by id).
// The story order of the battles doesn't change (game.js keeps it). Only the land opens out of order.
import { WW, WH, at, PLACES, ROADS } from './world.js';

const HM = window.HM;
const T = 16, VW = 320, VH = 180;
const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997;
const ss = (u) => u * u * (3 - 2 * u);

// ---------------------------------------------------------------- secret ways: walls that open once found
export const PASSES = [
  { id: 'stones', tiles: [[9, 14], [9, 15]] }, // the Please Stones: across the Hollow, round the fords
  { id: 'goat', tiles: [[51, 7], [51, 6]] },   // the goat's track: up into the hidden valley
  { id: 'weir', tiles: [[48, 13], [48, 14]] }, // the Well-City weir (gold seam): down into Crownfall vale, round the Spine
  // the lantern's roads (the city with no name): ways nobody else can see, open to whoever carries the Lamplighter's
  // Lantern. One through the Spine above Wennick into the vale; one up into a sealed cave over the strand.
  { id: 'lamproad', lamp: true, tiles: [[37, 20], [38, 20]] },
  { id: 'lampstair', lamp: true, tiles: [[36, 37], [37, 37]] },
  { id: 'waterroad', tiles: [[28, 37], [28, 38]] }, // Tansy Marrow's causeway under the shallows, out to the second lock-house (lockhouse.js)
];
/** Leads: what somebody at home told the company about (lockhouse.js RUMOURS). Pinned on the map until the place is found. */
export const LEADS = [
  { id: 'lock', name: 'a cliff door', at: [16, 35], done: 'lockdoor' },
  { id: 'stones', name: "the wheel's river", at: [9, 13], done: 'stones' },
  { id: 'bell', name: 'a bell at sea', at: [26, 36], done: 'bell' },
];
/** is this secret way open? the lantern's roads open for the lantern; the rest once they are found */
export const isOpen = (ps, found) => !!(found && (ps.lamp ? found.lamp : found[ps.id]));
const PASS_AT = new Map(PASSES.flatMap((p) => p.tiles.map(([x, y]) => [`${x},${y}`, p])));
export const passOpen = (x, y, found) => { const ps = PASS_AT.get(`${x},${y}`); return !!(ps && isOpen(ps, found)); };

/** the secrets, for the map's margin: id, short name, where */
export const SECRETS = [
  { id: 'ring', name: 'mushroom ring', at: [3, 7] },
  { id: 'stones', name: 'please stones', at: [9, 13] },
  { id: 'goat', name: "the goat's track", at: [44, 9] },
  { id: 'wellcity', name: 'city with no name', at: [50, 4] },
  { id: 'court', name: 'the hollow oak', at: [8, 20] },
  { id: 'lit', name: 'the dark lamp', at: [50, 4] },
  { id: 'overlook', name: 'the overlook', at: [50, 4] },
  { id: 'hats', name: 'hill of lost hats', at: [15, 24] },
  { id: 'bell', name: 'the drowned bell', at: [26, 36] },
  { id: 'lampcave', name: 'the long light', at: [38, 37] },
  { id: 'lockdoor', name: 'the lock-house', at: [16, 35] },
  { id: 'lock2', name: 'the second lock', at: [27, 38] },
];

// ---------------------------------------------------------------- what the company sees, and when
/** Make sure the save has a map. A fresh march knows only home and the road to the fords. A march saved before
 *  maps existed has already walked its country, so it gets the whole of it. */
export function initMap(state) {
  state.found = state.found || {};
  if (typeof state.mapped === 'string' && state.mapped.length === WW * WH) return;
  const m = new Uint8Array(WW * WH);
  if (state.flags && state.flags.smoke) m.fill(1);
  else {
    disc(m, 9, 5, 6);
    for (const [x, y] of ROADS[0]) disc(m, x, y, 2.5);
    disc(m, state.at[0], state.at[1], 3.5);
  }
  state.mapped = Array.from(m, (v) => (v ? '1' : '0')).join('');
}
function disc(m, cx, cy, r) {
  const out = [];
  for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
    if (x < 0 || y < 0 || x >= WW || y >= WH || (x - cx) ** 2 + (y - cy) ** 2 > r * r || m[y * WW + x]) continue;
    m[y * WW + x] = 1; out.push([x, y]);
  }
  return out;
}
/** fill in a rectangle of the company's map (from a high place) */
export function reveal(state, x0, y0, x1, y1) {
  initMap(state); const m = state.mapped.split('');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (x >= 0 && y >= 0 && x < WW && y < WH) m[y * WW + x] = '1';
  state.mapped = m.join('');
}
/** how far the company sees from here: further from a hill or a shrine */
const sight = (c, lamp) => (c === 'h' || c === 'S' ? 5.3 : 3.4) + (lamp ? 1.5 : 0); // the lamplighter's lantern lights further

/** the first time a landmark comes into view, someone says so */
const SIGHT = {
  hand: [[null, 'Over the treetops of the old forest a stone hand stands open to the sky, as if it were waiting to catch something.']],
  greywater: [[null, 'Far to the south, on a rock in the sea, a castle flies a grey banner. That is Greywater.'], ['garran', 'Vantry calls himself a king in there. The sea calls him a rock.']],
  crownfall: [[null, 'Across the vale something enormous lies on its side in the grass: a stone head, wearing a crown.'], ['wren', 'Somebody had a very big king.']],
  'shrine-north': [[null, 'High on a cliff to the north-east, a star cut into the rock catches the sun.']],
  'hamlet-vale': [[null, 'Smoke from a dozen chimneys, down in the vale. Cherry trees. Someone is ringing a bell for supper.']],
};

// ---------------------------------------------------------------- the hidden places: what the company finds there
/** ctx: { s (stage), w (who walks with Wren), fate(band), found, flags } -> lines, or null for a place not here */
export function hiddenLines(id, c) {
  const H = HIDDEN[id]; return H ? H(c).filter(Boolean) : null;
}
/** what finding a place does to the march: run once, on arrival. Returns nothing; the lines already said it. */
export function visit(id, save, fate) {
  const f = (save.found = save.found || {});
  if (id === 'please-stones') f.stones = 1;
  if (id === 'shrine-hill') f.goat = 1;
  if (id === 'wellcity') f.wellcity = 1;
  if (id === 'ring') f.ring = 1;
  if (id === 'hats') f.hats = 1;
  if (id === 'bell') f.bell = 1;
  if (id === 'lampcave') f.lampcave = 1;
}
/** the hill shrine has a goat on its roof, until somebody follows it */
export const goatLines = (c) => (c.found.goat ? [] : [
  [null, 'A goat with a brass bell is standing on the shrine roof. It looks at the company the way the reeve of Wennick looks at a tax.'],
  ['wren', 'Whose goat is that?'],
  ['maud', "Nobody's. There's been a goat on this shrine since before my mother. Might be the same one."],
  [null, 'The goat jumps down, walks straight at the mountain, and up it, by a track nobody can see until it is standing on it.'],
  ['garran', "...I've walked past this shrine forty times."],
  ['wren', 'Then the goat thinks less of you than it does of me.'],
]);

const HIDDEN = {
  // the Hollow Folk's ford: round the battle at the Twin Fords, into the south before the march is ready for it
  'please-stones': ({ s, found }) => (found.stones ? [
    [null, 'The Please Stones stand dry above the river. Someone has carved a second word on the post: THANK YOU.'],
  ] : [
    [null, 'Where an old road meets the river there is no bridge, only a row of flat stones under the water, and a post with one word cut into it: PLEASE.'],
    ['maud', 'Hollow Folk crossing. My gran swore the stones come up if you ask them nicely.'],
    ['garran', 'And if you ask rudely?'],
    ['maud', 'Then you swim, and you deserve it.'],
    ['wren', '...Please.'],
    [null, 'For a long moment nothing happens. Then, one by one, the stones rise out of the Hollow, wet and patient, all the way to the south bank.'],
    s === 0 ? ['garran', "That's the whole of Odo Brask's fort walked round."] : ['garran', 'That would have saved us a morning at the fords.'],
    s === 0 ? ['maud', "And the whole of the south road in front of us. The bands down there don't know us, and they won't care that we're early."] : null,
  ]),
  // a Well-City, sealed and nameless, with one servant still at work (the Well-Cities, Act III). Its inside: rooms.js
  wellcity: ({ found }) => (found.wellcity ? [
    [null, 'The city with no name. Its lamps are lit, as always.'],
  ] : [
    [null, 'Behind the mountain, a hidden valley, and in it a city: small, roofless, perfectly whole. Streets of pale stone, laid without mortar, climb in rings round a well.'],
    [null, 'Lamps on bronze posts line every street, and every one of them is lit, though it is broad day.'],
    ['garran', '...Is that a man?'],
    [null, 'Down the far street a figure of green bronze lifts a long pole to a lamp, and moves on to the next one.'],
    ['wren', "It's a lamplighter. It doesn't seem to mind that we're here."],
  ]),
  // the Hollow Folk's court under the old forest: the kingdom under the leaves (proposed canon). Its inside: rooms.js
  court: ({ fate, found }) => (found.court ? [
    [null, 'The hollow oak. Tonight the green door is there again, as if it had never been anything else.'],
  ] : fate('b5') === 'beaten' ? [
    [null, 'A hollow oak, so old its heart has gone. Tonight there is a door in it, painted green, exactly the size of a person. It was not there yesterday.'],
    [null, 'Behind it, stairs go down among roots, and the roots are full of small lights.'],
    [null, 'Round the trunk runs a ring of black copper nail-heads, most of them grown over. Under one, somebody has tucked a thread of red wool, quite new.'],
  ] : [
    [null, 'A hollow oak, so old its heart has gone. On the bark, about the height of a knee, someone has carved a very small door.'],
    [null, 'Beside it, smaller still: CLOSED. And under that, smaller: TO STRANGERS.'],
    [null, 'Round the trunk runs a ring of black copper nail-heads, most of them grown over. Under one, somebody has tucked a thread of red wool, quite new.'],
    ['ansel', "Hollow Folk. They open to people they owe, and to no one else. I would not knock. They will know."],
  ]),
  // a fairy ring in the north woods, and a night Wren went missing (proposed)
  ring: ({ found }) => (found.ring ? [
    [null, 'The mushroom ring. Somebody has left a thimble of honey in the middle, with a lid on it.'],
  ] : [
    [null, 'Deep in the old wood north of Hollowmarch, a ring of pale mushrooms, perfectly round. The grass inside it is a different green, and very quiet, as if it were listening.'],
    ['wren', 'When I was small I fell asleep in this one. Garran found me in the morning.'],
    ['garran', "Three mornings. You were gone three days. You said you'd been gone an hour."],
    ['wren', "I had. They gave me honey and asked my name, and I didn't know what to tell them."],
    [null, 'Garran does not answer that.'],
  ]),
  // whimsy, and the ordinary kindness of the march
  hats: ({ w, found }) => (found.hats ? [
    [null, "The Hill of Lost Hats. Wren's hood has gone already. Somebody else needed it. The black cap at the top is still there. Its ribbon has been changed."],
  ] : [
    [null, "A bare hill where the wind turns round twice before it goes anywhere. Caught in the heather all over it are hats: straw hats, felt hats, a bishop's mitre, a helmet with a plume, a baby's bonnet."],
    [null, "One hat isn't lost: at the very top, the hill has grown round a cap of black copper with a crest like a pole, and a red ribbon tied on it. The hill is too round to be a hill. The old paved road bends all the way round it rather than cut into it."],
    ['maud', "Every hat the wind ever took in the march ends up here. My father's is up there somewhere. Brown, with a hole in it."],
    ['ansel', 'There is a rule. You may take one, if you leave one.'],
    [null, 'Garran thinks about it, and leaves nothing and takes nothing. Wren leaves her hood and takes a straw hat with a blue ribbon. It fits as if it had been waiting for her.'],
    w.has('corlis') ? ['corlis', "I know a man in Greywater who'd sell this whole hill back to the march, one hat at a time."] : null,
  ]),
  // the lantern's treasure: a lamp-crowned staff in a cave nobody without the lantern could find. (The staff itself is
  // a gift, progress.js GIFTS: it goes into the packs as this is said.)
  lampcave: ({ found }) => (found.lampcave ? [
    [null, 'The cave in the Spine. The lamp-niche where the staff hung is empty, and the lantern-light finds nothing else.'],
  ] : [
    [null, "In the lantern's light the rock above the strand is not rock at all: there are steps cut in it, worn by feet, going up into the Spine."],
    [null, 'At the top, a cave, dry and swept. Lamp-niches in the walls, all of them dark but one, and in that one, on two bronze pegs, a staff crowned with a lamp-glass instead of a ring.'],
    ['ansel', 'A mender made this. You can tell by the grip. It is worn on the side you hold out to someone.'],
    ['wren', 'Somebody left it for whoever could find it.'],
    ['garran', 'Then it was left for us. Nobody else in the march has a lamplighter owing them a favour.'],
  ]),
  // a mystery that is never solved
  bell: ({ found }) => (found.bell ? [
    [null, 'The bell in the shallows. The fish are still listening.'],
  ] : [
    [null, 'At low tide the strand runs a long way out. In the shallows stands a bronze bell as tall as a door, half sunk and green as a bottle.'],
    [null, 'When the waves move it, it rings. Fish gather to it by the dozen, in a ring, all facing the bell, as if they were in church.'],
    ['ansel', 'There is no chapel on this coast. There never was, not in any record.'],
    ['wren', 'Then what is it ringing for?'],
    [null, 'Nobody knows. Nobody in the march has ever known. On the whole they think that is all right.'],
  ]),
};
/** what the march has to say when the company gets somewhere ahead of the story */
export function earlyLines(pl) {
  return ({
    greywater: [[null, "Greywater, on its rock. Vantry's drawbridge is up, his walls are full, and nobody in Avarre has heard of the Hollowmarch company yet."], ['garran', 'Not with four of us. Not yet.']],
    crownfall: [[null, 'Crownfall Vale. The great stone head lies on its side in the grass, wearing its crown. Sheep are grazing in its ear.'], ['wren', "It's peaceful."], ['garran', "Veyr hasn't come yet. When the Star is higher, it will."]],
  })[pl.id] || [[null, `${pl.name}. The company isn't ready for what happens here yet.`]];
}

// ---------------------------------------------------------------- the map in the company's head
export class Fog {
  constructor(state) {
    this.state = state; initMap(state);
    this.m = Uint8Array.from(state.mapped, (ch) => (ch === '1' ? 1 : 0));
    this.cv = document.createElement('canvas'); this.cv.width = WW * T; this.cv.height = WH * T;
    this.g = this.cv.getContext('2d'); this.img = this.g.createImageData(WW * T, WH * T);
    this.ink = {}; for (const k of ['V', 'v', 'x', 'w']) this.ink[k] = HM.rgb(HM.P[k]);
    this.paint(0, 0, WW - 1, WH - 1);
  }
  mapped(x, y) { return x >= 0 && y >= 0 && x < WW && y < WH && !!this.m[y * WW + x]; }
  /** The company stands at (x, y): what it can now see goes on the map. Returns the places it saw for the first time. */
  look(x, y) {
    const got = disc(this.m, x, y, sight(at(x, y), (this.state.found || {}).lamp));
    if (!got.length) return [];
    this.state.mapped = Array.from(this.m, (v) => (v ? '1' : '0')).join('');
    let x0 = WW, y0 = WH, x1 = 0, y1 = 0;
    for (const [a, b] of got) { x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, a); y1 = Math.max(y1, b); }
    this.paint(x0 - 1, y0 - 1, x1 + 1, y1 + 1);
    const out = [];
    for (const [a, b] of got) { const pl = PLACES[`${a},${b}`]; if (pl && SIGHT[pl.id]) out.push(...SIGHT[pl.id]); }
    return out;
  }
  /** Repaint the parchment over tiles x0..x1, y0..y1: soft-edged, with an inked coastline where the known ends. */
  paint(x0, y0, x1, y1) {
    const m = this.m, d = this.img.data, W = WW * T;
    const g = (x, y) => (x < 0 || y < 0 || x >= WW || y >= WH ? 1 : m[y * WW + x] ? 0 : 1);
    const X0 = Math.max(0, x0 * T), Y0 = Math.max(0, y0 * T), X1 = Math.min(W - 1, (x1 + 1) * T - 1), Y1 = Math.min(WH * T - 1, (y1 + 1) * T - 1);
    for (let py = Y0; py <= Y1; py++) for (let px = X0; px <= X1; px++) {
      const fx = (px + Math.sin(py / 9) * 2.5 + Math.sin(py / 4.1)) / T - 0.5, fy = (py + Math.sin(px / 10) * 2.5) / T - 0.5;
      const ix = Math.floor(fx), iy = Math.floor(fy), u = ss(fx - ix), w = ss(fy - iy);
      const a = g(ix, iy), b = g(ix + 1, iy), c = g(ix, iy + 1), e = g(ix + 1, iy + 1);
      const v = a + (b - a) * u + (c - a) * w + (a - b - c + e) * u * w;
      const th = 0.5 + ((h2(px, py) % 100) / 100 - 0.5) * 0.08, k = (py * W + px) * 4;
      let col = null, al = 255;
      if (v > th + 0.07) col = h2(px * 3, py * 7) % 29 === 0 ? 'v' : (py % 24 === 0 && h2(px >> 3, py) % 3) ? 'w' : 'V';
      else if (v > th + 0.02) col = 'x';
      else if (v > th - 0.12) { col = 'V'; al = 120; }
      if (!col) { d[k + 3] = 0; continue; }
      const [r, gg, bb] = this.ink[col]; d[k] = r; d[k + 1] = gg; d[k + 2] = bb; d[k + 3] = al;
    }
    this.g.putImageData(this.img, 0, 0, X0, Y0, X1 - X0 + 1, Y1 - Y0 + 1);
  }
  draw(c, cx, cy) { c.drawImage(this.cv, cx, cy, VW, VH, 0, 0, VW, VH); }
}

// ---------------------------------------------------------------- the margins: what the mapmaker imagines is out there
const SERPENT = [
  '..........xx..........xx.......',
  '..xxx....x..x........x..x......',
  '.xWxxx...x..x...xx...x..x...x..',
  'xxxx.xx.x....x.x..x.x....x.x.x.',
  '......xx......x....x......x....',
];
const GOAT = ['..x.x.', '..xxx.', 'xxxxxW', 'x.xxx.', 'x.x.x.'];
const ROSE = [
  '.....x.....', '.....x.....', '....xvx....', '....xvx....', 'xx.xvvvx.xx', '.xxvvwvvxx.', 'xx.xvvvx.xx', '....xvx....', '....xvx....', '.....x.....', '.....x.....',
];
const WIND = ['..xxxx.....', '.x....x....', 'x.W..W.x...', 'x......xxxx', 'x..xx..x.x.', '.x....x.xxx', '..xxxx.....'];
/** doodles on the unexplored parchment: each vanishes once its corner of the world is walked */
const DOODLES = [
  { tile: [3, 37], draw: (p, X, Y) => { p.stamp(SERPENT, X, Y); HM.text(p, 'here be eels', X - 2, Y + 8, 'x'); } },
  { tile: [53, 3], draw: (p, X, Y) => { p.stamp(GOAT, X, Y); HM.text(p, 'here be goats', X - 34, Y + 8, 'x'); } },
  { tile: [31, 38], draw: (p, X, Y) => { p.stamp(ROSE, X, Y); HM.text(p, 'n', X + 3, Y - 9, 'x'); } },
  { tile: [54, 33], draw: (p, X, Y) => { p.stamp(WIND, X, Y); for (let i = 0; i < 3; i++) p.hline(X - 12 + i * 2, X - 4, Y + 2 + i * 2, 'v'); } },
  { tile: [52, 17], draw: (p, X, Y) => HM.text(p, 'Veyr?', X, Y, 'x') },
  { tile: [1, 27], draw: (p, X, Y) => HM.text(p, 'the sea', X, Y, 'x') },
];

// ---------------------------------------------------------------- the secrets, drawn on the world where they are
/** what is drawn on the land: the opened ways, the hidden places, and the goat. p is a screen-sized Pix. */
export function drawSecrets(p, now, fog, found, cx, cy, wren) {
  const at2 = (x, y) => [x * T - cx, y * T - cy];
  const on = (x, y) => fog.mapped(x, y) && x * T - cx > -40 && x * T - cx < VW + 40 && y * T - cy > -40 && y * T - cy < VH + 40;
  // the Please Stones, risen
  if (found.stones) for (const [x, y] of PASSES[0].tiles) if (on(x, y)) { const [X, Y] = at2(x, y); for (const [ox, oy] of [[3, 2], [9, 7], [4, 12]]) { p.ellipse(X + ox, Y + oy + 1, 3, 2, 'i'); p.ellipse(X + ox, Y + oy, 3, 2, 'L'); p.hline(X + ox - 1, X + ox + 1, Y + oy - 1, 'm'); } }
  // the weir: a causeway of imperial stone with a gold seam, the river foaming at its edges
  if (found.weir) for (const [x, y] of PASSES[2].tiles) if (on(x, y)) { const [X, Y] = at2(x, y); p.rect(X + 2, Y, 12, 16, 'v'); p.vline(X + 2, Y, Y + 15, 'x'); p.vline(X + 13, Y, Y + 15, 'x'); p.vline(X + 8, Y, Y + 15, 'Y'); for (let j = 0; j < 16; j += 3) { p.set(X + 1, Y + j + ((now / 200) | 0) % 3, 'U'); p.set(X + 14, Y + j + ((now / 230) | 0) % 3, 'U'); } }
  // the goat's track: a thread of path up the mountain, and a cairn
  if (found.goat) for (const [x, y] of PASSES[1].tiles) if (on(x, y)) { const [X, Y] = at2(x, y); for (let j = 0; j < 16; j += 2) { const ox = 7 + Math.round(Math.sin((y * 16 + j) / 3) * 3); p.set(X + ox, Y + j, 'V'); p.set(X + ox + 1, Y + j, 'v'); } }
  if (found.goat && on(51, 8)) { const [X, Y] = at2(51, 8); p.ellipse(X + 4, Y + 10, 3, 2, 'i'); p.ellipse(X + 4, Y + 7, 2, 2, 'L'); p.set(X + 4, Y + 4, 'm'); }
  // Tansy Marrow's water-road: a causeway of blue flags just under the shallows, the sea breaking pale along its edges
  if (found.waterroad) for (const [x, y] of PASSES.find((q) => q.id === 'waterroad').tiles) if (on(x, y)) { const [X, Y] = at2(x, y); p.rect(X + 4, Y, 8, 16, 't'); p.vline(X + 4, Y, Y + 15, 'U'); p.vline(X + 11, Y, Y + 15, 'U'); for (let j = 3; j < 16; j += 5) p.hline(X + 5, X + 10, Y + j, 'u'); }
  // the second lock-house: a small square house of the same blue stone, no windows, on its rock
  if (on(27, 38)) { const [X, Y] = at2(27, 38); p.rect(X + 3, Y + 3, 10, 10, 'K'); p.rect(X + 4, Y + 2, 8, 9, 'u'); p.hline(X + 4, X + 11, Y + 2, 'T'); p.vline(X + 8, Y + 6, Y + 10, found.lock2Open ? 'K' : 'U'); }
  // the cliff door, once the company has been through it: a dark square in the rock, ivy round it
  if (found.lockdoor && on(16, 35)) { const [X, Y] = at2(16, 35); p.rect(X + 5, Y + 2, 6, 7, 'K'); p.vline(X + 4, Y + 1, Y + 9, 'h'); p.vline(X + 11, Y + 2, Y + 8, 'g'); }
  // the goat itself, on the shrine roof, until somebody follows it
  if (!found.goat && on(44, 9)) { const [X, Y] = at2(44, 9), b = ((now / 900) | 0) % 2; p.stamp(['.w.w..', '.www..', 'wwwwwk', 'w.ww..', 'w.w.w.'], X + 7, Y - 9 + b); p.set(X + 11, Y - 5 + b, 'Y'); }
  // the city with no name: rings of gold-seamed wall round a well, lamps, and its lamplighter on his round
  if (on(50, 4)) {
    const [X, Y] = at2(50, 4), ox = X + 16, oy = Y - 6;
    for (let k = 0; k < 9; k++) { const t = (k / 9) * Math.PI * 2 + 0.3, hx = ox + Math.round(Math.cos(t) * 28) - 3, hy = oy + Math.round(Math.sin(t) * 11) - 2; p.rect(hx, hy + 1, 7, 4, 'x'); p.rect(hx, hy, 7, 4, 'V'); p.rect(hx + 1, hy + 1, 5, 2, 'G'); p.set(hx + 3, hy + 3, 'k'); p.set(hx + 6, hy, 'Y'); } // the houses, roofless, whole
    for (const [rx, ry] of [[34, 13], [20, 8]]) for (let a = 0; a < 64; a++) { if (a % 9 === 4) continue; const t = (a / 64) * Math.PI * 2, px = ox + Math.round(Math.cos(t) * rx), py = oy + Math.round(Math.sin(t) * ry); p.set(px, py, 'V'); p.set(px, py + 1, a % 7 ? 'v' : 'Y'); }
    p.ellipse(ox, oy + 1, 6, 4, 'x'); p.ellipse(ox, oy, 6, 4, 'v'); p.ellipse(ox, oy, 4, 2, 'k'); p.ellipse(ox, oy, 2, 1, 'B');
    p.line(ox + 7, oy - 6, ox + 7, oy + 1, 'x'); p.ellipse(ox + 7, oy - 6, 2, 2, 'y'); p.set(ox + 7, oy - 6, 'Y'); // the wheel
    const lit = ((now / 600) | 0) % 13;
    for (let k = 0; k < 12; k++) { const t = (k / 12) * Math.PI * 2, px = ox + Math.round(Math.cos(t) * 27), py = oy + Math.round(Math.sin(t) * 11); p.vline(px, py - 4, py, 'x'); p.set(px, py - 5, k < lit ? (((now / 150) | 0) + k) % 4 ? 'F' : 'E' : 'i'); }
    const t = ((lit + 0.5 * (((now % 600) / 600))) / 12) * Math.PI * 2, lx = ox + Math.round(Math.cos(t) * 24), ly = oy + Math.round(Math.sin(t) * 10);
    p.stamp(['.N.', 'NnN', '.n.', 'n.n'], lx - 1, ly - 4); p.line(lx + 1, ly - 3, lx + 3, ly - 7, 'x');
  }
  // the hollow oak: a tiny carved door, or a green one with the light on inside
  if (on(8, 20)) { const [X, Y] = at2(8, 20); if (found.court) { p.rect(X + 6, Y + 6, 5, 8, 'n'); p.rect(X + 7, Y + 7, 3, 6, 'N'); p.set(X + 8, Y + 9, ((now / 300) | 0) % 3 ? 'F' : 'E'); p.set(X + 9, Y + 10, 'Y'); } else { p.rect(X + 7, Y + 10, 3, 4, 'x'); p.set(X + 8, Y + 11, 'k'); } }
  // the mushroom ring
  if (on(3, 7)) { const [X, Y] = at2(3, 7); for (let a = 0; a < 10; a++) { const t = (a / 10) * Math.PI * 2, px = X + 8 + Math.round(Math.cos(t) * 7), py = Y + 9 + Math.round(Math.sin(t) * 4); p.set(px, py, 'w'); p.set(px, py + 1, 'v'); } if (((now / 400) | 0) % 5 === 0) p.set(X + 8, Y + 8, 'a'); }
  // the hill of lost hats
  if (on(15, 24)) { const [X, Y] = at2(15, 24); [[2, 6, 'Y'], [9, 3, 'R'], [12, 9, 'B'], [5, 11, 'A'], [13, 13, 'S'], [7, 8, 'w']].forEach(([ox, oy, c]) => { p.hline(X + ox - 1, X + ox + 1, Y + oy + 1, HM.SHADE[c]); p.set(X + ox, Y + oy, c); }); }
  // the drowned bell, and its congregation
  if (on(26, 36)) { const [X, Y] = at2(26, 36); p.stamp(['..nn..', '.nNNn.', '.nNNn.', 'nNNNNn', 'nnnnnn'], X + 5, Y + 6); const r = ((now / 350) | 0) % 4; if (r < 3) for (let a = 0; a < 12; a++) { const t = (a / 12) * Math.PI * 2; p.set(X + 8 + Math.round(Math.cos(t) * (5 + r * 2)), Y + 11 + Math.round(Math.sin(t) * (2 + r)), 'U'); } }
  // the lantern's roads: once the company carries the lantern, a stair worn into the rock, lit by small lamps that were
  // always there and nobody else can see
  if (found.lamp) for (const ps of PASSES.filter((q) => q.lamp)) for (const [x, y] of ps.tiles) if (on(x, y)) {
    const [X, Y] = at2(x, y);
    for (let i = 0; i < 16; i += 2) { const k = (i >> 1) % 2; p.hline(X + i, X + i + 1, Y + 8 + k, 'V'); p.hline(X + i, X + i + 1, Y + 9 + k, 'x'); } // the worn steps
    for (const [lx, ly, ph] of [[4, 1, 0], [12, 4, 2]]) { // small lamps along it, each in its own little light
      const fl = (((now / 160) | 0) + x + ph) % 4; p.vline(X + lx, Y + ly + 1, Y + ly + 6, 'x');
      p.set(X + lx, Y + ly, fl ? 'F' : 'E'); if (fl !== 2) { p.set(X + lx - 1, Y + ly, 'E'); p.set(X + lx + 1, Y + ly, 'E'); p.set(X + lx, Y + ly - 1, 'W'); }
    }
  }
  if (on(38, 37)) { const [X, Y] = at2(38, 37); // the cave's mouth: an arch of dressed stone in the rock, dark inside
    p.rect(X + 3, Y + 5, 11, 10, 'x'); p.ellipse(X + 8, Y + 5, 5, 4, 'x'); p.rect(X + 5, Y + 7, 7, 8, 'K'); p.ellipse(X + 8, Y + 7, 3, 3, 'K'); p.hline(X + 2, X + 14, Y + 15, 'v');
    if (found.lamp && !found.lampcave && ((now / 500) | 0) % 2) { p.set(X + 8, Y + 9, 'F'); p.set(X + 8, Y + 8, 'E'); } }
  // a twinkle where something is still waiting to be found, if the company is close
  for (const sct of SECRETS) {
    if (found[sct.id] || sct.id === 'goat') continue;
    const [x, y] = sct.at; if (!on(x, y) || Math.abs(x - wren.x) + Math.abs(y - wren.y) > 4) continue;
    const ph = (((now / 160) | 0) + h2(x, y)) % 10; if (ph > 3) continue;
    const [X, Y] = at2(x, y), s = ph === 1 || ph === 2 ? 2 : 1;
    p.hline(X + 12 - s, X + 12 + s, Y + 2, 'a'); p.vline(X + 12, Y + 2 - s, Y + 2 + s, 'a'); p.set(X + 12, Y + 2, 'W');
  }
}
/** the doodles in the margins, over the parchment */
export function drawDoodles(p, fog, cx, cy) {
  for (const d of DOODLES) { const [x, y] = d.tile; if (fog.mapped(x, y)) continue; const X = x * T - cx, Y = y * T - cy; if (X < -60 || X > VW + 20 || Y < -20 || Y > VH + 20) continue; d.draw(p, X, Y); }
}

// ---------------------------------------------------------------- the map screen
const INK = { '.': 'G', ',': 'G', w: 'Y', f: 'g', F: 'h', h: 'v', M: 'l', '~': 'T', s: 'U', '=': 'x', '-': 'x', d: 'w', r: 'v' };
/** The company's map, drawn by hand: four pixels a tile, the unknown left as parchment. */
export function drawMap(p, now, fog, found, flags, wren) {
  HM.panel(p, 0, 0, 320, 180);
  const S = 4, ox = 8, oy = 12;
  for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) {
    const X = ox + x * S, Y = oy + y * S;
    if (!fog.mapped(x, y)) { if (h2(x, y) % 17 === 0) p.set(X + 1, Y + 2, 'v'); continue; }
    const c = at(x, y), col = INK[c] || 'G';
    p.rect(X, Y, S, S, col);
    if (c === 'M') { p.set(X + 1, Y, 'm'); p.set(X + 2, Y + 1, 'i'); }
    if (c === 'h') { p.set(X + 1, Y + 1, 'x'); p.set(X + 2, Y + 1, 'x'); }
    if (c === 'f' || c === 'F') p.set(X + 1 + (h2(x, y) % 2), Y + 1, HM.SHADE[col]);
    for (const [dx, dy, ex, ey, lx, ly] of [[-1, 0, 0, 0, 0, S - 1], [1, 0, S - 1, 0, S - 1, S - 1], [0, -1, 0, 0, S - 1, 0], [0, 1, 0, S - 1, S - 1, S - 1]]) {
      if (!fog.mapped(x + dx, y + dy) && x + dx >= 0 && y + dy >= 0 && x + dx < WW && y + dy < WH) p.line(X + ex, Y + ey, X + lx, Y + ly, 'x');
    }
  }
  // the opened ways
  for (const ps of PASSES) if (isOpen(ps, found)) for (const [x, y] of ps.tiles) if (fog.mapped(x, y)) p.rect(ox + x * S + 1, oy + y * S, 2, S, ps.id === 'weir' || ps.lamp ? 'Y' : 'V');
  // places: villages in clay, battles in wax red (dark once won), secrets found in wisteria
  for (const [k, pl] of Object.entries(PLACES)) {
    const [x, y] = k.split(',').map(Number); if (!fog.mapped(x, y)) continue;
    const X = ox + x * S, Y = oy + y * S;
    if (pl.hidden) { if (found[pl.secret || pl.id]) { p.set(X + 1, Y, 'a'); p.rect(X, Y + 1, 3, 1, 'a'); p.set(X + 1, Y + 2, 'a'); } continue; }
    const c = pl.kind === 'battle' ? (flags[pl.chapter] ? 's' : 'D') : pl.kind === 'village' ? 'r' : 'k';
    p.rect(X, Y, 3, 3, 'K'); p.set(X + 1, Y + 1, c);
  }
  if (found.goat) { const X = ox + 44 * S, Y = oy + 9 * S; p.set(X + 3, Y - 1, 'a'); }
  // leads: an inked cross where somebody said to look, until it is found (it pulses, so the eye goes to it)
  const open = LEADS.filter((l) => (found.leads || {})[l.id] && !found[l.done]);
  for (const l of open) { const X = ox + l.at[0] * S, Y = oy + l.at[1] * S, ink = ((now / 500) | 0) % 2 ? 'D' : 'R'; p.line(X - 2, Y - 2, X + 4, Y + 4, ink); p.line(X + 4, Y - 2, X - 2, Y + 4, ink); }
  // the company
  if (((now / 350) | 0) % 2 === 0) { const X = ox + wren.x * S, Y = oy + wren.y * S; p.rect(X - 1, Y - 1, 5, 5, 'K'); p.rect(X, Y, 3, 3, 'D'); p.set(X + 1, Y + 1, 'F'); }
  // the margin: the title, and what has been found
  const mx = 238;
  HM.text(p, 'the march', mx, 14, 'K');
  p.hline(mx, 312, 24, 'x');
  const n = SECRETS.filter((s) => found[s.id]).length;
  HM.text(p, `secrets ${n} of ${SECRETS.length}`, mx, 30, 'x');
  { const got = SECRETS.filter((s) => found[s.id]), room = 7; // the leads need the margin's foot
    got.slice(0, room).forEach((s, i) => { p.set(mx + 1, 43 + i * 10, 'a'); HM.text(p, s.name, mx + 6, 39 + i * 10, 'k'); });
    if (got.length > room) HM.text(p, `and ${got.length - room} more`, mx + 6, 39 + room * 10, 'x'); }
  const known = fog.m.reduce((a, v) => a + v, 0);
  if (open.length) { HM.text(p, 'leads', mx, 104, 'D'); open.forEach((l, i) => { p.set(mx + 1, 117 + i * 10, 'D'); HM.text(p, l.name, mx + 6, 113 + i * 10, 'k'); }); }
  HM.text(p, `mapped ${Math.round((100 * known) / (WW * WH))}%`, mx, 150, 'x');
  HM.text(p, 'z  close', mx, 164, 'x');
}
