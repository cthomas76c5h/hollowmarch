// Tiles, 16×16, in the Hollowmarch palette (benchmark/pal.js), lit from the upper left.
// The world map and the battle maps share them. Each tile looks at its neighbours, so coasts, roads and woods
// join up; small details (a tuft, a stone) are chosen from a few authored positions by the tile's coordinates.
const HM = window.HM;
const { Pix } = HM;

const h2 = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 997;

// What each map letter is, for the painter.
export const OVER = {
  '.': 'grass', ',': 'flowers', w: 'wheat', f: 'woods', F: 'oldwood', h: 'hills', M: 'mountain', '~': 'water', s: 'ford', '=': 'bridge',
  '-': 'road', d: 'sand', r: 'rubble', H: 'town', V: 'hamlet', T: 'fort', o: 'mill', L: 'lamp', S: 'shrine', R: 'ruin', G: 'castle', C: 'camp', x: 'barricade',
};
export const FIELD = {
  '.': 'grass', f: 'woods', h: 'hills', F: 'fort', '~': 'water', '=': 'bridge', s: 'ford', M: 'mountain', '^': 'peak', v: 'house', '-': 'road',
  C: 'castle', '#': 'wall', d: 'sand', o: 'flags', r: 'rubble', T: 'shrine',
};

const LAND_UNDER = { town: 'grass', hamlet: 'grass', fort: 'grass', mill: 'grass', lamp: 'grass', shrine: 'grass', ruin: 'grass', castle: 'grass', camp: 'grass', barricade: 'road', house: 'grass' };
const isWater = (k) => k === 'water' || k === 'ford';

// ---- authored stamps (16 wide) for buildings: each a small picture, not a pattern
const S = {
  town: [
    '................', '...rrR.....RRr..', '..rRRRR...RRRRr.', '.rRRRRRR.RRRRRRr', '.sRRRRRs.sRRRRRs', '.VVVVVV..VVVVVV.', '.VIVVsV..VsVVIV.',
    '.VVVVsV..VsVVVV.', '.wwwwww..wwwwww.', '......rRRr......', '.....rRRRRr.....', '....sRRRRRRs....', '....VVVVVVVV....', '....VIVVsVIV....', '....VVVVsVVV....', '....wwwwwwww....',
  ],
  hamlet: [
    '................', '................', '................', '.....rRRRr......', '....rRRRRRr.....', '...rRRRRRRRr....', '...sRRRRRRRs....', '....VVVVVVV.....',
    '....VIVsVIV..g..', '....VVVsVVV.gGg.', '....wwwwwww..s..', '................', '................', '................', '................', '................',
  ],
  fort: [
    '................', '.VwV.......VwV..', '.VVV.......VVV..', '.vVvVwVwVwVvVv..', '.vVVVVVVVVVVVv..', '.vVVVVVVVVVVVv..', '.vVVVVkkVVVVVv..', '.vVVVkkkkVVVVv..',
    '.vVVVkkkkVVVVv..', '.xxxxxxxxxxxxx..', '................', '................', '................', '................', '................', '................',
  ],
  castle: [
    '..VwV......VwV..', '..VVV..Tt..VVV..', '..vVv..T...vVv..', '..vVvwVwVwVvVv..', '..vVVVVVVVVVVv..', '.wVwV.VVVVV.VwVw', '.VVVV.VVkVV.VVVV', '.vVVvVVkkkVVvVVv',
    '.vVVVVVkkkVVVVVv', '.vVVVVVkkkVVVVVv', '.xxxxxxxxxxxxxxx', '.uTTTTTTTTTTTTTu', '................', '................', '................', '................',
  ],
  shrine: [
    '................', '.......Y........', '......YyY.......', '.......y........', '......lLl.......', '.....lLLLl......', '....lLLLLLl.....', '....IVVVVVI.....',
    '....VVkkVVv.....', '....VVkkVVv.....', '....VVkFVVv.....', '...wwwwwwwww....', '................', '................', '................', '................',
  ],
  mill: [
    '..........s.....', '.........s.s....', '..rr....s...s...', '.rRRr..s..k..s..', 'rRRRRr..s.k.s...', 'sRRRRs...sks....', '.VkVV.....k.....', '.VVVV.....k.....',
    '.VVkV.....k.....', '.xxxx...........', '................', '................', '................', '................', '................', '................',
  ],
  lamp: [
    '................', '................', '....lLLLLl......', '...lLLLLLLl.....', '..lLLLLLLLLl....', '..IVVVVVVVVI....', '...VVFVVkVV.....', '...VVEVVkVV.....',
    '...wwwwwwww.....', '................', '................', '................', '................', '................', '................', '................',
  ],
  ruin: [
    '................', '..V......V......', '..Vw.....vw.....', '..VV.....VV..V..', '..vV.....vV..Vw.', '..vVwwwwwwV..vV.', '..vVVVVVVVV..vV.', '..vVkkkkkkV..vV.',
    '..vVkKKKKkV..xx.', '..xxkKKKKkx.....', '....kkkkkk......', '................', '................', '................', '................', '................',
  ],
  camp: [
    '................', '................', '.......t........', '......tTt.......', '.....tTTTt......', '....tTTTTTt.....', '...tTTTkTTTt....', '..uuuukkkuuuu...',
    '................', '...T.........R..', '...t........RER.', '..............s.', '................', '................', '................', '................',
  ],
  barricade: [
    '................', '................', '.l............l.', '.Ll..........Ll.', '.lLRRRRRRRRRRlL.', '..sRrRrRrRrRrs..', '..s..........s..', '..lxxxxxxxxxxl..',
    '..RRRRRRRRRRRR..', '..rrrrrrrrrrrr..', '..s..........s..', '................', '................', '................', '................', '................',
  ],
  house: [
    '................', '................', '....rRRRRRr.....', '...rRRRRRRRr....', '..rRRRRRRRRRr...', '..sRRRRRRRRRs...', '...VVVVVVVVV....', '...VIVVssVIV....',
    '...VVVVssVVV....', '...wwwwwwwww....', '................', '................', '................', '................', '................', '................',
  ],
};

function base(p, X, Y, kind, x, y, nb) {
  const r = h2(x, y);
  switch (kind) {
    case 'grass': case 'flowers': case 'wheat': {
      p.rect(X, Y, 16, 16, 'G');
      // two tufts from a handful of positions; flowers and wheat add their own
      const spots = [[3, 4], [10, 2], [6, 11], [12, 9], [2, 13], [13, 13]];
      for (let k = 0; k < 2; k++) { const [sx, sy] = spots[(r + k * 3) % spots.length]; p.set(X + sx, Y + sy, 'g'); p.set(X + sx + 1, Y + sy - 1, 'H'); p.set(X + sx + 2, Y + sy, 'g'); }
      if (kind === 'flowers') for (const [sx, sy, c] of [[4, 6, 'w'], [11, 5, 'a'], [7, 12, 'S'], [13, 11, 'w'], [2, 10, 'm']]) if ((sx + r) % 3) { p.set(X + sx, Y + sy, c); p.set(X + sx, Y + sy + 1, 'g'); }
      if (kind === 'wheat') { p.rect(X, Y, 16, 16, 'Y'); for (let j = 1; j < 16; j += 3) { p.hline(X, X + 15, Y + j, 'y'); for (let i = (j % 2) * 2; i < 16; i += 4) p.set(X + i, Y + j - 1, 'F'); } }
      break;
    }
    case 'road': {
      p.rect(X, Y, 16, 16, 'G');
      const road = (k) => k === 'road' || k === 'bridge' || k === 'barricade' || k === 'town' || k === 'castle' || k === 'fort' || k === 'ford' || k === 'flags' || k === 'house' || k === 'camp';
      const dirs = { n: road(nb(0, -1)), s: road(nb(0, 1)), e: road(nb(1, 0)), w: road(nb(-1, 0)) };
      p.rect(X + 5, Y + 5, 6, 6, 'v');
      if (dirs.n) p.rect(X + 5, Y, 6, 6, 'v'); if (dirs.s) p.rect(X + 5, Y + 10, 6, 6, 'v');
      if (dirs.w) p.rect(X, Y + 5, 6, 6, 'v'); if (dirs.e) p.rect(X + 10, Y + 5, 6, 6, 'v');
      p.set(X + 6 + (r % 3), Y + 7, 'x'); p.set(X + 8, Y + 9 - (r % 2), 'V');
      break;
    }
    case 'sand': p.rect(X, Y, 16, 16, 'V'); p.hline(X + 3 + (r % 5), X + 6 + (r % 5), Y + 5, 'v'); p.hline(X + 8, X + 11, Y + 11, 'v'); break;
    case 'flags': {
      p.rect(X, Y, 16, 16, 'V');
      p.hline(X, X + 15, Y, 'v'); p.hline(X, X + 15, Y + 8, 'v'); p.vline(X + (y % 2 ? 4 : 11), Y, Y + 7, 'v'); p.vline(X + (y % 2 ? 11 : 4), Y + 8, Y + 15, 'v');
      p.hline(X + 1, X + 5, Y + 1, 'w'); if (r % 3 === 0) p.hline(X + 6, X + 12, Y + 8, 'Y');
      break;
    }
    case 'water': case 'ford': {
      p.rect(X, Y, 16, 16, kind === 'ford' ? 'T' : 't');
      if (kind === 'ford') for (let i = 1; i < 16; i += 5) { p.ellipse(X + i + 1, Y + 4 + (i % 3) * 3, 2, 1, 'v'); p.hline(X + i, X + i + 1, Y + 3 + (i % 3) * 3, 'V'); }
      for (const [sx, sy] of [[3, 5], [9, 11], [11, 3]]) if ((sx + r) % 2) { p.hline(X + sx, X + sx + 2, Y + sy, 'T'); p.set(X + sx + 1, Y + sy - 1, 'U'); }
      // shores: a foam line where land meets water, and the bank's lip
      const land = (dx, dy) => !isWater(nb(dx, dy)) && nb(dx, dy) !== 'bridge';
      if (land(0, -1)) { p.hline(X, X + 15, Y, 'v'); p.hline(X, X + 15, Y + 1, 'x'); p.hline(X, X + 15, Y + 2, 'U'); }
      if (land(0, 1)) { p.hline(X, X + 15, Y + 15, 'V'); p.hline(X, X + 15, Y + 14, 'U'); }
      if (land(-1, 0)) { p.vline(X, Y, Y + 15, 'V'); p.vline(X + 1, Y, Y + 15, 'U'); }
      if (land(1, 0)) { p.vline(X + 15, Y, Y + 15, 'x'); p.vline(X + 14, Y, Y + 15, 'U'); }
      break;
    }
    case 'bridge': {
      p.rect(X, Y, 16, 16, 't');
      const ns = isWater(nb(-1, 0)) || isWater(nb(1, 0));
      if (ns) { p.rect(X + 2, Y, 12, 16, 'R'); for (let j = 0; j < 16; j += 3) p.hline(X + 2, X + 13, Y + j, 'r'); p.vline(X + 2, Y, Y + 15, 's'); p.vline(X + 13, Y, Y + 15, 's'); }
      else { p.rect(X, Y + 2, 16, 12, 'R'); for (let i = 0; i < 16; i += 3) p.vline(X + i, Y + 2, Y + 13, 'r'); p.hline(X, X + 15, Y + 2, 'S'); p.hline(X, X + 15, Y + 13, 's'); }
      break;
    }
    case 'rubble': p.rect(X, Y, 16, 16, 'G'); for (const [sx, sy, w] of [[2, 3, 5], [9, 7, 4], [4, 10, 6]]) { p.rect(X + sx, Y + sy, w, 3, 'v'); p.hline(X + sx, X + sx + w - 1, Y + sy, 'V'); p.hline(X + sx, X + sx + w - 1, Y + sy + 3, 'x'); } break;
    case 'wall': {
      p.rect(X, Y, 16, 16, 'v');
      for (let j = 0; j < 16; j += 5) { p.hline(X, X + 15, Y + j, 'x'); for (let i = (j / 5) % 2 ? 0 : 7; i < 16; i += 14) p.vline(X + i, Y + j, Y + j + 4, 'x'); }
      p.hline(X, X + 15, Y + 1, 'V'); if (!['wall'].includes(nb(0, 1))) { p.hline(X, X + 15, Y + 15, 'k'); p.hline(X, X + 15, Y + 14, 'x'); }
      break;
    }
    default: p.rect(X, Y, 16, 16, 'G');
  }
}

function canopy(p, X, Y, x, y, dark) {
  const r = h2(x, y), crown = dark ? ['u', 'h', 'g'] : ['h', 'g', 'G'];
  const trees = r % 2 ? [[5, 6, 5], [11, 10, 5], [4, 13, 4]] : [[10, 5, 5], [5, 10, 5], [12, 13, 4]];
  for (const [cx, cy, rr] of trees) {
    p.rect(X + cx, Y + cy + rr - 1, 1, 3, 's');
    p.ellipse(X + cx + 1, Y + cy + 1, rr, rr - 1, 'k');
    p.ellipse(X + cx, Y + cy, rr, rr - 1, crown[0]);
    p.ellipse(X + cx - 1, Y + cy - 1, rr - 2, rr - 2, crown[1]);
    p.set(X + cx - 2, Y + cy - 2, crown[2]); p.set(X + cx - 1, Y + cy - 3, crown[2]);
  }
  if (dark && r % 4 === 0) for (let k = 0; k < 4; k++) { p.set(X + 8, Y + 6 + k, k < 2 ? 'a' : 'A'); p.set(X + 9, Y + 6 + k, 'A'); } // wisteria in the old forest
}

function hill(p, X, Y) {
  p.ellipse(X + 8, Y + 10, 8, 5, 'g'); p.ellipse(X + 7, Y + 9, 7, 4, 'G'); p.ellipse(X + 5, Y + 7, 4, 2, 'H');
  p.hline(X + 3, X + 13, Y + 15, 'g');
}
function mountain(p, X, Y, x, y, peak) {
  const r = h2(x, y);
  p.poly([[X, Y + 16], [X + 7 + (r % 3), Y + 1], [X + 16, Y + 16]], 'l');
  p.poly([[X, Y + 16], [X + 7 + (r % 3), Y + 1], [X + 8 + (r % 3), Y + 16]], 'L');
  p.poly([[X + 4, Y + 9], [X + 7 + (r % 3), Y + 1], [X + 9, Y + 6]], peak ? 'w' : 'm');
  p.line(X + 8 + (r % 3), Y + 4, X + 12, Y + 14, 'I');
}

/** Paint a whole map into a Pix. kindAt(x, y) returns a painter kind. */
export function paintMap(w, h, kindAt) {
  const p = new Pix(w * 16, h * 16);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const kind = kindAt(x, y), nb = (dx, dy) => kindAt(Math.min(w - 1, Math.max(0, x + dx)), Math.min(h - 1, Math.max(0, y + dy)));
    const X = x * 16, Y = y * 16;
    base(p, X, Y, LAND_UNDER[kind] || (['woods', 'oldwood', 'hills', 'mountain', 'peak'].includes(kind) ? 'grass' : kind), x, y, nb);
  }
  // raised things second, so a tree or a roof can lean over the tile above it
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const kind = kindAt(x, y), X = x * 16, Y = y * 16;
    if (kind === 'woods' || kind === 'oldwood') canopy(p, X, Y, x, y, kind === 'oldwood');
    else if (kind === 'hills') hill(p, X, Y);
    else if (kind === 'mountain' || kind === 'peak') mountain(p, X, Y, x, y, kind === 'peak');
    else if (S[kind]) {
      // a cast shadow, then the stamp
      p.tint(HM.SHADE, (xx, yy) => { const lx = xx - X, ly = yy - Y; return S[kind][ly - 2] && S[kind][ly - 2][lx - 2] && S[kind][ly - 2][lx - 2] !== '.' && (!S[kind][ly] || !S[kind][ly][lx] || S[kind][ly][lx] === '.'); }, X, Y, X + 15, Y + 15);
      p.stamp(S[kind], X, Y);
    }
  }
  return p;
}
