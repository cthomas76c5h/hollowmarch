// Before the Crown: Act III, depth 5 (docs/DIRECTION.md, "Act III: the descent"; docs/HISTORY.md, section 1, the Age
// of Banners). No battle and no boss. Under the processional way the squared stone stops: rough rock, earth, timber,
// iron. Here the war-kings learned that whoever sat at the well's mouth, holding the right things, could make it ask in
// one voice. The stratum shows how collective authority became one person's, through the first versions of things the
// player knows from the surface (DIRECTION, "the quiet strata"): the first seat, the first oath, the first crowns, the
// first hereditary claim. Nothing here says so. In the middle, the Well-City's blue ring round the well:
//   - the benches, every one facing in (record `benchesin`), and where one bench was, a high seat facing out (`theseat`)
//   - the war-kings' barrows under their banners, a seat stitched on each; "HE SAT. HIS SON SITS." (`hissonsits`)
//   - the forge of the regalia: moulds for a crown, a rod and a plain ring; sun-discs with their middles punched out
//     (`punchedsuns`); if the company carries the crown, it fits the mould
//   - the oath-stone: WHERE HE SITS, WE STAND (`bannersoath`; Garran knows the Guard's first challenge)
//   - a meeting tree gone to stone, studded with nails (`meetingtree`; Rook knows the oak at home)
// The well goes on down: the shaft (depth 6). Every line names only what the company has seen or carries.
// Cut hard after the Act III review (ACT_III_REVIEW 4.1): the first two barrow-stones are one stop; every record-bearer kept.
import { lost, absent } from './classic.js';
import { note } from './progress.js';
import * as K from './paintkit.js';
const T = 16, h2 = K.h2;
const rec = (c, id) => [note(c.save, id)].filter(Boolean);
// the fourth blind read: the descent was grave from the barrows to the council, and Seraphine, Tamsin, Merrin and
// Corlis read as positions. One ordinary moment each, nothing to tell (DIRECTION.md, the fourth pass)
const sera = (c) => !!c.flags.square && !absent(c.save).has('Princess Seraphine');
const joined = (save, name) => !!(save.joined || {})[name] && !lost(save, name);
const BRYONY = 'Bryony Marrow', ODILE = 'Odile Pennywort';
const carries = (save, id) => (save.packs || []).some((i) => i.id === id) || Object.values(save.roster || {}).some((r) => (r.items || []).some((i) => i.id === id));

// g: the stair up · A: a barrow · B: a banner pole · R: the blue benches · Q: the seat · W: the well
// F: the anvil · M: the moulds · D: the punched discs · O: the oath-stone · N: the meeting tree
export const GRID = [
  '################################',
  '#g......####.....######........#',
  '#.......#..F.M.#......#...AAA..#',
  '#..AA...#..D...#......#..BAAA..#',
  '#..AAB..#......#......#...AAA..#',
  '#.......###.####..............##',
  '#..............................#',
  '#............RRRRRR............#',
  '#...AAA.....R......R.....O.....#',
  '#..BAAA.....R..WW..R...........#',
  '#...AAA.....R..WWQ.R......N....#',
  '#...........R......R...........#',
  '#............RR..RR............#',
  '#..............................#',
  '#......##############.....AAA..#',
  '#......##############....BAAA..#',
  '#......##############.....AAA..#',
  '################################',
];
const W = GRID[0].length, H = GRID.length;
const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? '#' : GRID[y][x]);
const tiles = (ch, x0 = 0, x1 = W, y0 = 0, y1 = H) => { const out = []; GRID.forEach((r, y) => [...r].forEach((c, x) => { if (c === ch && x >= x0 && x < x1 && y >= y0 && y < y1) out.push([x, y]); })); return out; };
const MOUNDS = { first: tiles('A', 0, 8, 0, 6), son: tiles('A', 0, 8, 6, 12), child: tiles('A', 20, 32, 0, 6), pulled: tiles('A', 20, 32, 12, 18) };

// ---------------------------------------------------------------- the picture
// The Age of Banners' own colours: raw rock and trodden earth, timber and rust, banner-cloth faded from clay-red; the
// Well-City's lapis only in the benches, and its gold only on the well's lip, older than anything round it.
function paint(p) {
  for (let Y = 0; Y < p.h; Y++) for (let X = 0; X < p.w; X++) {
    const x = (X / T) | 0, y = (Y / T) | 0, c = at(x, y), n = K.vnoise(X, Y, 8) * 0.6 + K.vnoise(X, Y, 3, 9) * 0.4;
    if (c === '#') { const face = at(x, y + 1) !== '#' && at(x, y + 1) !== undefined;
      if (face) { const v = 0.55 - (Y % T) / T * 0.35 + (n - 0.5) * 0.35; p.set(X, Y, K.ramp(X, Y, v, ['K', 'k', 'I', 'x'])); } // the cut face
      else p.set(X, Y, K.ramp(X, Y, 0.3 + (n - 0.5) * 0.5, ['K', 'k', 'k', 'I'])); continue; } // raw rock above
    p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.3, ['K', 'k', 'Q', 'Q', 's'])); // trodden earth, dark and close
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = at(x, y), X = x * T, Y = y * T;
    if (c === 'A' && at(x - 1, y) !== 'A' && at(x, y - 1) !== 'A') { // a barrow: an earth mound over a stone kerb, lit from above
      let w = 0, h = 0; while (at(x + w, y) === 'A') w++; while (at(x, y + h) === 'A') h++;
      const cx = X + w * 8, cy = Y + h * 8, rx = w * 8 - 1, ry = h * 8 - 2;
      K.shadowBlob(p, cx, cy + ry - 1, rx, 3);
      for (let yy = -ry; yy <= ry; yy++) for (let xx = -rx; xx <= rx; xx++) { const d = (xx / rx) ** 2 + (yy / ry) ** 2; if (d > 1) continue;
        const lit = 0.75 - (yy / ry) * 0.35 - d * 0.35 + (K.vnoise(cx + xx, cy + yy, 4) - 0.5) * 0.25;
        p.set(cx + xx, cy + yy, K.ramp(cx + xx, cy + yy, lit, ['s', 'Q', 'q', 'h', 'g'])); }
      for (let a = 0; a < 18; a++) { const t = Math.PI * (0.15 + 0.7 * a / 17); p.rect(Math.round(cx + Math.cos(t) * rx) - 1, Math.round(cy + Math.sin(t) * ry) - 1, 3, 2, a % 2 ? 'i' : 'I'); } // the kerb
    }
    if (c === 'B') { // a banner pole, iron, the cloth rotted; on what's left, a seat stitched in pale thread
      K.shadowBlob(p, X + 8, Y + 14, 4, 1); p.vline(X + 7, Y - 14, Y + 14, 'I'); p.vline(X + 8, Y - 14, Y + 14, 'k');
      p.rect(X + 9, Y - 12, 7, 10, 'r'); p.vline(X + 15, Y - 12, Y - 3, 's'); for (let k = 0; k < 4; k++) p.set(X + 10 + k, Y - 3 + (k % 2), 'r'); // ragged hem
      p.vline(X + 11, Y - 11, Y - 5, 'S'); p.hline(X + 11, X + 14, Y - 7, 'S'); p.vline(X + 14, Y - 7, Y - 5, 'S'); // a seat, in thread: back, seat, legs
    }
    if (c === 'R') { // the Well-City's benches: blue stone, all facing the well
      p.rect(X + 1, Y + 3, 14, 10, 'B'); p.hline(X + 1, X + 14, Y + 3, 'b'); p.hline(X + 1, X + 14, Y + 12, 'k');
      for (let k = 0; k < 3; k++) p.set(X + 3 + k * 4, Y + 7, 'b'); // worn where people sat close
    }
    if (c === 'W' && at(x - 1, y) !== 'W' && at(x, y - 1) !== 'W') { // the well's mouth, gold-jointed, very deep
      const cx = X + 16, cy = Y + 16;
      for (let yy = -15; yy <= 15; yy++) for (let xx = -15; xx <= 15; xx++) { const d = Math.hypot(xx, yy);
        if (d < 15.5) p.set(cx + xx, cy + yy, d > 12.5 ? ((Math.atan2(yy, xx) * 8 | 0) % 2 ? 'Y' : 'y') : d > 11 ? 'k' : 'K'); }
      for (const [dx, dy] of [[-3, 2], [4, -1], [1, 5]]) p.set(cx + dx, cy + dy, 'E'); // far down: lamps
    }
    if (c === 'Q') { // the seat, wedged in where a bench was, facing out: rough timber, iron-bound, too high
      K.shadowBlob(p, X + 8, Y + 15, 7, 2);
      p.rect(X + 2, Y - 10, 12, 16, 'q'); p.rect(X + 2, Y - 10, 12, 2, 'p'); p.vline(X + 13, Y - 10, Y + 5, 'Q'); p.vline(X + 2, Y - 10, Y + 5, 'Q'); // the tall back
      p.rect(X + 1, Y + 4, 14, 4, 'q'); p.hline(X + 1, X + 14, Y + 4, 'p'); p.hline(X + 1, X + 14, Y + 7, 's'); // the seat, toward the viewer
      p.vline(X + 2, Y + 8, Y + 14, 'Q'); p.vline(X + 13, Y + 8, Y + 14, 'Q'); p.hline(X + 2, X + 13, Y - 4, 'I'); p.hline(X + 2, X + 13, Y + 1, 'I'); // legs, iron bands
    }
    if (c === 'F') { K.shadowBlob(p, X + 8, Y + 14, 7, 2); p.rect(X + 2, Y + 4, 12, 5, 'x'); p.hline(X + 2, X + 13, Y + 4, 'Y'); p.rect(X + 5, Y + 9, 6, 5, 'x'); p.rect(X + 3, Y + 13, 10, 2, 'k'); } // the anvil, the wells' stone
    if (c === 'M') { p.rect(X + 1, Y + 6, 14, 6, 'q'); p.hline(X + 1, X + 14, Y + 6, 'p'); // the moulds on their bench: a crown, a rod, a ring
      p.rect(X + 2, Y + 2, 4, 4, 'r'); p.set(X + 3, Y + 3, 's'); p.rect(X + 7, Y + 2, 2, 4, 'r'); for (let a = 0; a < 8; a++) p.set(X + 12 + Math.round(Math.cos(a) * 2), Y + 4 + Math.round(Math.sin(a) * 2), 'r'); }
    if (c === 'D') for (let k = 0; k < 9; k++) { const dx = X + 2 + (h2(k, 3) % 11), dy = Y + 6 + (h2(3, k) % 8); // a heap of sun-discs, their middles punched out
      p.rect(dx, dy, 3, 3, k % 2 ? 'Y' : 'y'); p.set(dx + 1, dy + 1, 'K'); }
    if (c === 'O') { K.shadowBlob(p, X + 8, Y + 14, 6, 2); p.rect(X + 4, Y - 6, 8, 20, 'i'); p.vline(X + 11, Y - 6, Y + 13, 'x'); p.vline(X + 4, Y - 6, Y + 13, 'I'); // the oath-stone, a hand cut on it
      for (let k = 0; k < 4; k++) p.hline(X + 6, X + 9, Y - 2 + k * 3, 'k'); p.rect(X + 6, Y + 9, 3, 3, 'k'); }
    if (c === 'N') { K.shadowBlob(p, X + 8, Y + 14, 7, 2); p.rect(X + 3, Y - 2, 10, 16, 'x'); p.vline(X + 3, Y - 2, Y + 13, 'I'); p.vline(X + 12, Y - 2, Y + 13, 'v'); // a tree gone to stone, cut off
      p.hline(X + 3, X + 12, Y - 2, 'v'); for (let k = 0; k < 7; k++) p.set(X + 4 + (h2(k, 9) % 8), Y + (h2(9, k) % 12), 'I'); } // nails
  }
  p.tint(K.SHADE, (X, Y) => { const d = Math.min(X, Y, p.w - 1 - X, p.h - 1 - Y); return d < 26 && K.dither(X, Y, ((26 - d) / 26) ** 1.6 * 0.8); });
}

const done = (c) => !!c.flags.beforethecrown;

// ---------------------------------------------------------------- the room
export const ROOM = {
  id: 'beforethecrown', name: 'before the crown', grid: GRID, start: [1, 2], leave: 'go back up the stair',
  solid: '#ABRQWFMDON', exits: 'g',
  paint: (p) => paint(p),
  anim: (q, now, cx, cy) => { // the expedition's lamps far down the well
    if (((now / 500) | 0) % 3) q.set(15 * T + 13 - cx, 9 * T + 18 - cy, 'F');
  },
  intro: (c) => [...(c.before || []), ...(c.found.bannersIn ? [] : [
    [null, 'Below the processional way the squared stone stops. Rough rock, trodden earth, iron, rotten timber.'],
    [null, 'Mounds with poles on them. In the middle, a ring of blue benches round a well.'],
    ['wren', '...This is older than the emperors.'],
    // the company, together (fifth pass): cards on a bench before the crown
    [null, 'They make camp by the benches. Corlis turns out a pack of cards and teaches everyone Hand of Crowns.'],
    ...(sera(c) ? [[null, 'Seraphine wins nine hands running, and apologises after every one.']] : [[null, 'Corlis wins nine hands running, and does not apologise.']]),
    [null, 'They play until somebody remembers where they are, and then a little longer.'],
    ...(joined(c.save, BRYONY) && joined(c.save, ODILE) ? [
      [null, 'Bryony puts a bowl in Odile\'s hands without a word.'], [BRYONY, 'Eat. There are always others.'],
      [null, 'Odile eats.'],
    ] : []),
  ])],
  onEnter: (c) => { c.found.bannersIn = (c.found.bannersIn || 0) + 1; },
  farewell: (c) => (done(c) && !c.flags.shaft ? {
    yes: 'go down the shaft', no: 'go back up the stair', away: true,
    lines: [
      // Tamsin and Merrin (fifth pass): the slate from the schoolroom, and neither of them mentions it
      ...(c.found.slate && c.w.has('tamsin') && joined(c.save, 'Master Merrin Lisle') ? [[null, 'Merrin\'s slate has a new frame of split cane, bound with a bootlace. Tamsin\'s boot is laced with string.']] : []),
      [null, 'The well\'s stair goes on down, round and round the shaft, toward the lamps. Far up, the Star.'],
    ],
  } : null),
  npcs: [],
  things: [
    // the ring, and what was put in it (cut hard after the Act III review: the record-bearers kept, one stop per idea)
    { id: 'benches', name: 'the blue benches', at: tiles('R'), lines: (c) => [
      [null, 'Benches of blue stone in a ring round the well. Every one faces in. They are worn smooth where people sat close.'],
      ...(c.w.has('ansel') ? [['ansel', 'Like the green at home, on a hearing day. Everyone where they can see everyone.']] : []),
      ...(sera(c) ? [
        // the director's prose: the absence of the reprimand, not an explanation of it
        [null, 'Seraphine sits down on a bench and puts her boots up on the one in front.'],
        [null, 'She looks at them for a moment, as if somebody might come and tell her to take them down.'],
        [null, 'Nobody does.'],
        [null, 'Wren sits beside her and puts hers up too. They stay like that for some time.'],
      ] : []),
      ...rec(c, 'benchesin'),
    ] },
    { id: 'seat', name: 'a high seat', at: tiles('Q'), lines: (c) => [
      [null, 'Where one bench was, a high seat of iron-bound timber. It faces out: away from the well, toward everyone else.'],
      ...(c.flags.square && c.flags.genealogist ? [['seraphine', 'Morvane wants me in a seat like that. Or you, if you bring him those.']] : []),
      ...rec(c, 'theseat'),
    ] },
    { id: 'well', name: 'the well', at: tiles('W'), lines: (c) => [
      [null, 'The well, its lip gold-jointed stone, older than anything round it. Far down, small: the expedition\'s lamps.'],
      ...(done(c) ? [] : [['garran', 'That\'s the bottom of everything. And he\'s nearly there.']]),
      ...(c.w.has('tamsin') ? [[null, 'Tamsin will not go near the edge. She says it is for scholarly reasons.'],
        ...(c.w.has('maud') ? [['maud', 'What reasons?'], ['tamsin', 'Falling in.']] : [])] : []),
    ], after: (c) => { c.flags.beforethecrown = true; } },
    // the barrows: the first two stones read as one stop
    { id: 'sonmound', name: 'the barrows', at: [...MOUNDS.first, ...MOUNDS.son], lines: (c) => [
      [null, 'Barrows under banner-poles. The oldest stone says HE SAT AT THE WELL. The next: HE SAT. HIS SON SITS.'],
      ...(c.w.has('garran') ? [['garran', 'And his son after him, I suppose. That\'s how it starts.']] : []),
      ...rec(c, 'hissonsits'),
    ] },
    { id: 'banners', name: 'a banner-pole', at: tiles('B'), lines: (c) => [
      [null, 'Rotted cloth on an iron pole. On what is left of it, stitched in pale thread: a seat.'],
      ...(c.w.has('maud') ? [['maud', 'Not a beast, not a tree. A chair. That was the whole of what he wanted known.']] : []),
    ] },
    // the forge
    { id: 'moulds', name: 'the moulds', at: tiles('M'), lines: (c) => [
      [null, 'By an anvil, three moulds of fired clay: a crown, a rod, and a plain ring.'],
      ...(carries(c.save, 'crown') ? [[null, 'They set the Crown of Avarre in the first mould. It fits.']] : []),
      ...(c.w.has('corlis') ? [['corlis', 'My mother cast pots in Greywater. She said moulds were for people who couldn\'t make a thing twice.'],
        ['corlis', '...She\'d have stolen these.']] : []),
    ] },
    { id: 'discs', name: 'a heap of discs', at: tiles('D'), lines: (c) => [
      [null, 'A heap of sun-discs, blank on the back. Every one has had its middle punched out.'],
      ...(carries(c.save, 'ring') && c.w.has('wren') ? [['wren', '...Hold up the ring. Same size. It\'s one of these, with the middle gone.']] : []),
      ...rec(c, 'punchedsuns'),
    ] },
    // the oath, and the tree
    { id: 'oath', name: 'the oath-stone', at: tiles('O'), lines: (c) => [
      [null, 'A standing stone with a hand cut in it, and under the hand: WHERE HE SITS, WE STAND.'],
      ...(c.w.has('garran') && (c.save.record || {}).firstoath ? [['garran', 'Ours said NONE WHILE WE STAND. Somebody had to turn this one round first.']]
        : c.w.has('garran') ? [['garran', 'An oath to a man. Not to a place.']] : []),
      ...rec(c, 'bannersoath'),
    ] },
    { id: 'tree', name: 'a tree of stone', at: tiles('N'), lines: (c) => [
      [null, 'The stump of a great tree, turned to stone. Iron nails all over it, some with a rag of cloth still under the head.'],
      ...(joined(c.save, 'Rook') ? [['rook', 'Our oak has nails like these. Nobody pulls them. Nobody knows why they\'re there.']] : []),
      ...(joined(c.save, 'Master Merrin Lisle') ? [[null, 'Merrin tears a strip from his cuff and ties it under a free nail.'],
        ['merrin', 'For the lamp-keepers at Avel. They would have liked a tree.']] : []),
      ...rec(c, 'meetingtree'),
    ] },
  ],
};
