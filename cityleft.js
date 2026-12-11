// The City That Left: Act III, depth 3 (docs/DIRECTION.md, "Act III: the descent"; docs/HISTORY.md, section 2).
// No battle and no boss. Under the charter halls, the stair comes out in a street of the city that stood here on the
// Night of the Answer, five hundred years ago. Its people did one of two things. Most carved themselves in stone round
// the well, sealed the shaft and stayed; some packed what they could carry and left by the water-road, west. Nothing
// here says so. The company walks the streets and sees it in pairs:
//   - houses: the table still laid, the fire raked flat (meant to come back); a child's chalk ring round a well
//   - the lintels: every name over every door cut out, neatly (record `namesgone`)
//   - the mason's yard: chisels worn to stubs, the same pale stone as the figures (record `stonechisel`)
//   - the figures round the shaft, every one with its back to it (record `facingout`; Garran recognises the Guard's stance)
//   - the quay: empty boat-rings, and a knotted cord on the last ring (record `firstcord`; Rook reads it as a count)
//   - the Chancellor's expedition went through ahead: one figure knocked down, white-coat boot prints going east
//   - a lamp in the square, burning, its wick trimmed (the answerer strand: evidence only, never explained)
//   - the water-road west, shown only to a company that came by it with Rook (the counters' road)
// Cut hard after the Act III review (ACT_III_REVIEW 4.1): one stop per idea; every record-bearer kept.
// The gate at the east end opens onto the processional way (depth 4). Every line names only what the company has seen.
import { lost, absent } from './classic.js';
import { note } from './progress.js';
import * as K from './paintkit.js';
const HM = window.HM;
const T = 16, h2 = K.h2;
const rec = (c, id) => [note(c.save, id)].filter(Boolean);
const joined = (save, name) => !!(save.joined || {})[name] && !lost(save, name);
const ROOK = 'Rook', MERRIN = 'Master Merrin Lisle', SERA = 'Princess Seraphine';
// Seraphine's middle (DIRECTION.md, the fourth pass): time with her between the important things, nothing to tell
const sera = (c) => !!c.flags.square && !absent(c.save).has(SERA);
// the fifth pass (DIRECTION.md, "shared life"): the companions with each other, away from Wren, and the company together
const BRYONY = 'Bryony Marrow', ODILE = 'Odile Pennywort';
const two = (c) => joined(c.save, BRYONY) && joined(c.save, ODILE);

// g: the stair back up · H: a house · D: its door · S: a stone figure · O: the capped shaft · M: the mason's yard
// L: a lamp · X: a figure knocked down · r: the last boat-ring · ~: the water-road · P: the gate east
export const GRID = [
  '####################################',
  '#g###HHHHHH##HHHHHHH##HHHHHH########',
  '#.###HHHHHH##HHHHHHH##HHHHHH########',
  '#.###HHHDHH##HHHHDHH##HHDHHH########',
  '#..................................#',
  '####HHDHH#..#HHHDHH#..#HHHDHH#....##',
  '####HHHHH#..#HHHHHH#..#HHHHHH#..S.##',
  '####HHHHH#..#HHHHHH#..#HHHHHH#....##',
  '#########....######....######.....##',
  '########.........S..S.............##',
  '########..MMM...............L.....##',
  '########..MMM..S..OO..S...........PP',
  '########..MMM.....OO..............PP',
  '########.......................X...#',
  '#########........S..S............###',
  '##########..####...........####..###',
  '#~~.........................r......#',
  '#~~................................#',
  '#~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#',
  '####################################',
];
const W = GRID[0].length, H = GRID.length;
const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? '#' : GRID[y][x]);
const tiles = (ch) => { const out = []; GRID.forEach((r, y) => [...r].forEach((c, x) => { if (c === ch) out.push([x, y]); })); return out; };
const RING = [[17, 9], [20, 9], [15, 11], [22, 11], [17, 14], [20, 14]]; // round the shaft, backs to it
const done = (c) => !!c.flags.citythatleft;

// ---------------------------------------------------------------- the picture
// The Night of the Answer's own colours: a pale limestone city gone grey in the dark, its stone figures the palest
// thing in it; lapis only in the ring round the shaft; warm light only where somebody has trimmed a wick.
function paint(p) {
  for (let Y = 0; Y < p.h; Y++) for (let X = 0; X < p.w; X++) {
    const x = (X / T) | 0, y = (Y / T) | 0, c = at(x, y), n = K.vnoise(X, Y, 9) * 0.6 + K.vnoise(X, Y, 3, 5) * 0.4;
    if (c === '#') { p.set(X, Y, K.ramp(X, Y, 0.12 + (n - 0.5) * 0.3, ['K', 'K', 'k'])); continue; } // the cavern: no sky
    if (c === '~') { p.set(X, Y, K.ramp(X, Y, 0.1 + n * 0.25, ['K', 'k', 'u'])); continue; }
    // the street: big worn flags, paler down the middle where people walked for centuries
    const joint = Y % 16 === 0 || (X + ((Y / 16) | 0) * 8) % 16 === 0;
    p.set(X, Y, joint ? 'k' : K.ramp(X, Y, 0.32 + (n - 0.5) * 0.35, ['k', 'I', 'i', 'x']));
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = at(x, y), X = x * T, Y = y * T;
    if (c === 'H' || c === 'D') { // a house: flat roofs seen from above, and a pale wall where it faces the street
      const face = !'HD'.includes(at(x, y + 1)) || (c === 'D');
      const faceN = c === 'D' && 'HD'.includes(at(x, y + 1)); // a door on the south row opens north, onto the street above
      p.rect(X, Y, 16, 16, 'x'); for (let k = 0; k < 16; k += 4) p.hline(X, X + 15, Y + k, 'k'); // roof slabs
      if (face && !faceN) { p.rect(X, Y + 6, 16, 10, 'v'); p.hline(X, X + 15, Y + 6, 'V'); p.hline(X, X + 15, Y + 15, 'x');
        if (c !== 'D' && (x % 2)) { p.rect(X + 5, Y + 9, 5, 4, 'K'); p.hline(X + 5, X + 9, Y + 8, 'x'); } } // a window, dark
      if (faceN) { p.rect(X, Y, 16, 7, 'v'); p.hline(X, X + 15, Y, 'V'); }
      if (c === 'D' && !faceN) { // the door, open; above it a lintel smoothed where a name was cut out
        p.rect(X + 3, Y + 5, 10, 11, 'x'); p.rect(X + 4, Y + 7, 8, 9, 'K'); p.rect(X + 4, Y + 7, 2, 9, 'k');
        p.rect(X + 2, Y + 3, 12, 3, 'V'); for (let k = 0; k < 8; k++) p.set(X + 4 + k, Y + 4, K.dither(X + k, Y, 0.5) ? 'v' : 'x'); }
      if (c === 'D' && faceN) { p.rect(X + 3, Y, 10, 9, 'x'); p.rect(X + 4, Y, 8, 8, 'K'); p.rect(X + 4, Y, 2, 8, 'k'); p.hline(X + 2, X + 13, Y + 8, 'V'); }
    }
    if (c === 'M') { // the mason's yard: blocks of the same pale stone, chips swept into heaps
      if (h2(x, y) % 2) { p.rect(X + 2, Y + 4, 11, 9, 'v'); p.hline(X + 2, X + 12, Y + 4, 'w'); p.rect(X + 2, Y + 11, 11, 2, 'x'); }
      else { for (let k = 0; k < 9; k++) p.set(X + 3 + (h2(k, x) % 10), Y + 8 + (h2(y, k) % 5), k % 2 ? 'v' : 'V'); }
    }
    if (c === 'O') { // the shaft, capped with one stone
      if (at(x - 1, y) !== 'O' && at(x, y - 1) !== 'O') {
        const cx = X + 16, cy = Y + 16;
        for (let yy = -15; yy <= 15; yy++) for (let xx = -15; xx <= 15; xx++) { const d = Math.hypot(xx, yy);
          if (d < 15.5) p.set(cx + xx, cy + yy, d > 13 ? (d > 14.4 ? 'B' : 'b') : d > 7 && d < 8.2 ? 'i' : K.ramp(cx + xx, cy + yy, 0.45, ['x', 'v'])); } // a blue ring; inside it, a circle with nothing in it
      }
    }
    if (c === 'S' || c === 'X') { // a stone figure, life-size and ordinary, lit from the upper right
      K.shadowBlob(p, X + 8, Y + 14, 7, 2);
      if (c === 'X') { // knocked flat, its head a yard off
        p.rect(X, Y + 8, 12, 5, 'v'); p.hline(X, X + 11, Y + 8, 'V'); p.hline(X, X + 11, Y + 12, 'x'); p.set(X + 4, Y + 10, 'x'); p.set(X + 8, Y + 10, 'x');
        for (let yy = -2; yy <= 2; yy++) for (let xx = -2; xx <= 2; xx++) if (xx * xx + yy * yy <= 5) p.set(X + 14 + xx, Y + 4 + yy, xx > 0 ? 'V' : 'v');
        for (let k = 0; k < 5; k++) p.set(X + 2 + (h2(k, x) % 12), Y + 14 + (k % 2), 'x'); continue; } // chips
      const k = h2(x, y) % 3, cx = X + 8;
      for (let yy = 0; yy < 13; yy++) { const half = 3 + Math.min(3, (yy / 3) | 0); // the coat, flaring to the hem
        for (let xx = -half; xx <= half; xx++) p.set(cx + xx, Y + yy, xx === -half ? 'x' : xx >= half - 1 ? 'V' : xx > 0 ? 'v' : (yy + xx) % 5 ? 'v' : 'x'); }
      p.hline(cx - 6, cx + 6, Y + 13, 'x'); // the hem, on its plinth of street
      p.hline(cx - 4, cx + 4, Y - 1, 'v'); p.hline(cx - 3, cx + 3, Y - 2, 'V'); // shoulders
      for (let yy = -3; yy <= 3; yy++) for (let xx = -3; xx <= 3; xx++) if (xx * xx + yy * yy <= 9) p.set(cx + xx, Y - 6 + yy, xx > 0 && yy < 1 ? 'w' : xx < -1 ? 'x' : 'V'); // head
      if (k === 0) { p.rect(cx + 5, Y + 3, 4, 4, 'x'); p.hline(cx + 5, cx + 8, Y + 3, 'v'); p.vline(cx + 6, Y + 1, Y + 2, 'x'); } // a basket on the arm
      if (k === 1) { p.vline(cx - 6, Y - 4, Y + 13, 'x'); p.set(cx - 6, Y - 5, 'v'); } // an old man's staff
      if (k === 2) { const sx = cx + 6; for (let yy = 4; yy < 13; yy++) for (let xx = -2; xx <= 2; xx++) p.set(sx + xx, Y + yy, xx === 2 ? 'V' : xx === -2 ? 'x' : 'v'); // a child, holding a hand
        for (let yy = -2; yy <= 2; yy++) for (let xx = -2; xx <= 2; xx++) if (xx * xx + yy * yy <= 4) p.set(sx + xx, Y + 2 + yy, xx > 0 ? 'w' : 'V'); p.hline(cx + 3, sx - 2, Y + 6, 'x'); }
    }
    if (c === 'r') { p.rect(X + 5, Y + 10, 6, 6, 'I'); p.rect(X + 7, Y + 12, 2, 2, 'x'); for (let k = 0; k < 12; k += 2) p.set(X + 7 + (k % 3), Y + 4 + k / 2, 'x'); } // a ring, and the cord on it
    if (c === 'P') { if (at(x, y - 1) !== 'P') { p.rect(X - 6, Y - 10, 28, 42, 'v'); p.rect(X - 2, Y - 4, 20, 36, 'K'); // the gate east, open
      for (const [dx, dy] of [[6, 10], [10, 16], [8, 24]]) p.set(X + dx, Y + dy, 'E'); } } // far down, the expedition's lamps
  }
  // what was left in the streets: a handcart with its shafts down, pots by doors, a broom against a wall
  { const X = 11 * T, Y = 8 * T; p.rect(X + 1, Y + 4, 12, 6, 'q'); p.hline(X + 1, X + 12, Y + 4, 'p'); p.rect(X + 2, Y + 10, 3, 3, 'Q'); p.rect(X + 9, Y + 10, 3, 3, 'Q'); p.hline(X - 6, X, Y + 9, 'Q'); }
  for (const [x, y] of [[5, 4], [19, 4], [25, 4], [30, 8], [9, 13]]) { const X = x * T + 3 + (h2(x, y) % 7), Y = y * T + 9; p.rect(X, Y, 4, 5, 'r'); p.hline(X, X + 3, Y, 'R'); p.set(X + 1, Y + 1, 's'); }
  { const X = 21 * T + 12, Y = 4 * T; p.vline(X, Y + 1, Y + 14, 'q'); for (let k = 0; k < 4; k++) p.set(X - 1 + k % 3, Y + 12 + (k >> 1), 'x'); }
  // the quay's kerb, along the top of the water
  for (let X = 3 * T; X < 35 * T; X++) { p.set(X, 18 * T - 1, 'v'); p.set(X, 18 * T, 'x'); }
  for (let x = 4; x < 34; x += 3) if (x !== 28) { const X = x * T + 7; p.rect(X, 18 * T + 1, 3, 3, 'I'); p.set(X + 1, 18 * T + 2, 'K'); } // boat-rings, empty
  { const [x, y] = tiles('L')[0], X = x * T + 7, Y = y * T; // the lamp in the square: an iron post, a glass, a flame
    K.warmPool(p, X + 1, Y + 6, 16, 0.35); K.shadowBlob(p, X + 1, Y + 15, 4, 1);
    p.vline(X, Y + 2, Y + 15, 'I'); p.vline(X + 1, Y + 2, Y + 15, 'i'); p.hline(X - 2, X + 3, Y + 15, 'k');
    p.rect(X - 2, Y - 6, 6, 7, 'k'); p.rect(X - 1, Y - 5, 4, 5, 'E'); p.rect(X, Y - 4, 2, 3, 'F'); p.hline(X - 3, X + 4, Y - 7, 'I'); }
  p.tint(K.SHADE, (X, Y) => { const d = Math.min(X, Y, p.w - 1 - X, p.h - 1 - Y); return d < 26 && K.dither(X, Y, ((26 - d) / 26) ** 1.6 * 0.8); });
}

// ---------------------------------------------------------------- the room
export const ROOM = {
  id: 'citythatleft', name: 'the city that left', grid: GRID, start: [1, 2], leave: 'go back up the stair',
  solid: '#HDSOMLXr~', exits: 'gP',
  paint: (p) => paint(p),
  anim: (q, now, cx, cy) => { // the lamp's flame; light moving on the water-road
    const [lx, ly] = tiles('L')[0]; if (((now / 300) | 0) % 5) q.set(lx * T + 8 - cx, ly * T - 3 - cy, 'W');
    for (let k = 0; k < 6; k++) { const X = ((now / 90 + k * 97) | 0) % (33 * T) + T, Y = 18 * T + 6 + (k % 2) * 4; if ((k + ((now / 400) | 0)) % 3 === 0) q.set(X - cx, Y - cy, 'b'); }
  },
  intro: (c) => (c.found.cityIn ? [] : [
    [null, 'Under the charter halls the stair comes out in a street. Houses either side. Every door is open.'],
    [null, 'Nobody has lived here for a very long time. The dust has no footprints in it but white-coat boots.'],
    ['wren', '...It\'s a whole city.'],
  ]),
  onEnter: (c) => { c.found.cityIn = (c.found.cityIn || 0) + 1; },
  // leaving, by the gate or the stair: on down the processional way (depth 4), once the gate has been looked at
  farewell: (c) => (c.flags.citythatleft && !c.flags.processional ? {
    yes: 'go on down the processional way', no: 'go back up the stair', away: true,
    lines: [
      ...(sera(c) && joined(c.save, ROOK) && c.w.has('maud') ? [
        [null, 'At the gate Rook finds bread and a piece of cheese in their pack, and thanks Maud. Maud didn\'t put it there.'],
        [null, 'Seraphine says she isn\'t hungry.'],
      ] : []),
      [null, 'Through the gate, the road goes down between the figures. Their eyes are shut.'],
    ],
  } : null),
  npcs: [],
  things: [
    // the north street (cut hard after the Act III review: one stop per idea, the record-bearers kept)
    { id: 'child', name: 'a child\'s room', at: [[17, 3]], lines: (c) => [
      [null, 'A child\'s room. On the wall in chalk: a well, and stick people round it holding hands. The ring is coloured blue.'],
      ...(sera(c) ? [
        ['seraphine', 'We had a game like that. Everyone holds hands round the well. Whoever lets go first is it.'],
        ['wren', 'We had it too. Nan said whoever let go first fell in.'],
        ['seraphine', 'In Veyr you only had to sing a verse on your own.'],
        ['wren', 'That\'s worse.'],
        ['seraphine', 'It was much worse.'],
      ] : []),
    ] },
    // a schoolroom: Tamsin wants to know why it fell, Merrin who lived there (the director's schoolhouse, adapted)
    { id: 'school', name: 'a schoolroom', at: [[13, 3]], lines: (c) => [
      [null, 'A schoolroom. Benches in rows, and a box of slates by the teacher\'s chair.'],
      ...(c.w.has('tamsin') && joined(c.save, MERRIN) ? [
        [null, 'Tamsin spends a long time on the back wall. Merrin sits at the teacher\'s chair and goes through the slates.'],
        ['tamsin', 'There was a second storey. The joists were cut out, not burned.'],
        ['merrin', 'There was a girl called Elspeth.'],
        ['tamsin', 'You aren\'t listening.'],
        ['merrin', 'No. She was eight, I think. She was very bad at division.'],
        [null, 'He holds up a slate. Somebody has scratched a horse on it, with five legs.'],
        ['tamsin', 'That isn\'t evidence of anything.'],
        ['merrin', 'It\'s evidence of a horse.'],
        ['tamsin', 'A profoundly unsuccessful horse.'],
        [null, 'Merrin laughs. After a moment, so does Tamsin. Merrin keeps the slate. Tamsin keeps a rubbing of the wall.'],
      ] : [[null, 'On the top slate, somebody has scratched a horse with five legs.']]),
    ], after: (c) => { if (c.w.has('tamsin') && joined(c.save, MERRIN)) c.found.slate = 1; } },
    // a baker's: the company, together, in a city that left (and Morvane's baker, five hundred years early)
    { id: 'bakery', name: 'a baker\'s', at: [[14, 3]], lines: (c) => [
      [null, 'A baker\'s. The oven is sound; somebody swept it out before they left.'],
      [null, 'On the oven door, at a child\'s height, somebody has scratched a horse with five legs.'],
      ...(c.w.has('maud') ? [['maud', 'I\'ve still got Mother\'s flour. Somebody find me something that burns.']] : [[null, 'Ansel has flour in his pack. Somebody finds something that burns.']]),
      [null, 'They bake in a city that left five hundred years ago. The loaves come out flat, and burnt on one side.'],
      ...(joined(c.save, ROOK) && c.w.has('corlis') ? [[null, 'Rook is back before the bread is out, with mushrooms, most of them the kind you can eat.'],
        ['corlis', 'On time.'], [null, 'Rook complains about the bread with everyone else.']] : []),
      ...(c.w.has('garran') ? [['garran', 'Tastes like home.']] : []),
      ...(c.w.has('maud') ? [['maud', 'It tastes like my mother\'s, which is not the same thing.']] : []),
      [null, 'Everyone eats too much. For an hour the city is lived in again.'],
    ] },
    { id: 'lintels', name: 'the doors along the street', at: [[9, 3], [10, 3]], lines: (c) => [
      [null, 'Over every door a name was cut, and then cut out. Neat work, all the way down the street. Nobody hurried.'],
      ...rec(c, 'namesgone'),
    ] },
    { id: 'laid', name: 'a house, the table laid', at: [[16, 5]], lines: (c) => [
      [null, 'Five bowls on the table, the bread gone hard as stone. The fire raked flat. They took all they could carry.'],
      [null, 'And a sixth, at the end, by a chair pulled out a little, the way you leave one for somebody late.'],
      // the fifteen scenes 11: no further explanation
      ...(c.w.has('maud') ? [['maud', "There's another bowl."], ['wren', 'I see it.'], ['maud', 'Someone was coming home.'],
        ['wren', 'Should we move the chair?'], ['maud', 'Leave it.']] : []),
    ] },
    { id: 'bench', name: 'a figure on a bench', at: [[32, 6]], lines: () => [
      [null, 'A stone figure on the bench outside, a man in a long coat. A mason\'s chisel lies in his lap.'],
      [null, 'The figure is stone. The chisel is iron.'],
    ] },
    // the square
    { id: 'yard', name: 'the mason\'s yard', at: tiles('M'), lines: (c) => [
      [null, 'A mason\'s yard: blocks of the figures\' pale stone, and a hundred chisels in rows, every one worn to a stub.'],
      ...rec(c, 'stonechisel'),
      // Bryony and Odile, the difficult patient: two people equally bad at taking their own advice (the director's scene)
      ...(two(c) ? [
        [null, 'Odile has Bryony sitting on a block of the pale stone.'],
        [ODILE, 'Give me your hand.'], [BRYONY, 'There are others.'], [ODILE, 'There are always others. Give me your hand.'],
        [null, 'The cut runs nearly the length of Bryony\'s palm.'],
        [ODILE, 'How long?'], [BRYONY, 'Since the cellars.'], [ODILE, 'The cellars were yesterday.'],
        [BRYONY, 'It wasn\'t as bad yesterday.'], [ODILE, 'I expect the dead say something similar.'],
        [null, 'Odile\'s fingers are not quite steady.'],
        [BRYONY, 'Have you eaten?'], [ODILE, 'This is not about me.'], [BRYONY, 'Have you?'],
        [null, 'Neither of them has. They go looking for Maud.'],
      ] : []),
    ] },
    { id: 'ring', name: 'the figures round the shaft', at: RING, lines: (c) => [
      [null, 'Stone figures round the capped shaft: a woman with a basket, an old man, a boy holding a hand.'],
      [null, 'Every one of them stands with its back to the shaft.'],
      // said once, at the memorial; here he only recognises it (fifth blind read: "laid on twice")
      ...(c.w.has('garran') && (c.save.record || {}).backtodoor ? [[null, 'Garran stops in front of them for a long moment.'], ['garran', '...They stood the way we did.']] : []),
      ...rec(c, 'facingout'),
    ] },
    { id: 'lamp', name: 'a lamp', at: tiles('L'), lines: (c) => [ // the answerer strand: evidence only, never explained
      [null, 'A lamp on a post at the edge of the square, burning low. Its wick has been trimmed.'],
      ...(c.w.has('wren') ? [['wren', 'Who trims a lamp in a city nobody lives in?']] : []),
    ] },
    { id: 'fallen', name: 'a figure knocked down', at: tiles('X'), lines: (c) => [
      [null, 'One figure is down on the flags, its head a yard away. Hammer marks, new. White-coat boot prints going east.'],
      ...(c.w.has('garran') ? [['garran', 'They didn\'t have to. It was only standing there.']] : []),
    ] },
    // the quay
    { id: 'quay', name: 'the boat-rings', at: [[8, 18], [9, 18], [10, 18], [11, 18], [12, 18], [13, 18], [14, 18], [15, 18], [16, 18], [17, 18], [18, 18], [19, 18], [20, 18], [21, 18], [22, 18]], lines: (c) => [
      [null, 'Iron rings along the quay, for boats. Every ring is empty. On the water-stair, one child\'s shoe.'],
      ...(c.flags.square && c.flags.genealogist ? [
        ['seraphine', 'The ones in stone stayed. These went. I know which I\'d have been.'],
        ['wren', 'Which?'],
        ['seraphine', 'Ask me at the bottom.'],
      ] : []),
    ], after: (c) => { if (c.flags.square && c.flags.genealogist) c.found.askmeatbottom = 1; } }, // answered at the council (endings.js)
    { id: 'cord', name: 'a cord on the last ring', at: tiles('r'), lines: (c) => [
      [null, 'A cord tied to the last ring, knotted all along its length, gone grey. Nobody untied it to take it.'],
      ...(joined(c.save, ROOK) ? [['rook', '...That\'s a count. Somebody counted heads, and left it here. We tie them like that.']]
        : [['wren', 'Somebody was counting something. And left the count for whoever came.']]),
      ...rec(c, 'firstcord'),
    ] },
    // only for a company that came by the counters' road: it is the way the Hollow Folk came up under the capital
    { id: 'waterroad', name: 'the water-road', at: [[1, 16], [2, 16], [1, 17], [2, 17]], when: (c) => !!(c.save.leverage || {}).forestWay && joined(c.save, ROOK), lines: () => [
      [null, 'The water goes west under the rock, wide enough for boats, and black.'],
      ['rook', 'The counters\' road. Follow it far enough and you come up under the Hollowwood.'],
    ] },
    // the way on down
    { id: 'gate', name: 'the gate east', floor: true, at: tiles('P'), lines: (c) => [
      [null, 'A gate twice a man\'s height, standing open. Beyond it a wide road goes down between tall figures.'],
      [null, 'Far down it, small and moving: the expedition\'s lamps.'],
      ...(sera(c) && c.w.has('maud') ? [
        ['seraphine', 'Your archer doesn\'t like me. She hasn\'t said a word to me since the square.'],
        ['wren', 'Maud? She found you those boots.'],
        [null, 'Seraphine looks down at her boots. Good boots, a size too big, with straw in the toes so they fit.'],
        ['seraphine', '...I thought the quartermaster had.'],
        ['wren', 'We haven\'t got a quartermaster.'],
      ] : []),
      ...(done(c) ? [] : [['garran', 'The emperors\' road. We go down that, we go down past every one of them.']]),
    ], after: (c) => { c.flags.citythatleft = true; } },
  ],
};
