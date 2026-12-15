// Avel (rules/avel-place.js: the C2 layout, its only geography), painted natively at a tile pitch of T (20), in two lights:
// Sanctuary at dusk, and the Nine Lamps the next night. Redrawn for the eighth review ("a living religious community",
// not a park with four halls) with the architectural kit (art/kit20.js). The original's language stays: honey-pale old
// stone that never burned, the College's newer timber halls (each its own: the crown's hall under slate with its porch
// tower, the chapel-library under lead with its apse and bell-cote, the Veyrian hall under shingle, the east hall under
// thatch), soot where the first fire stopped, ink-blue scholars' doors, the reading-room lamp. What the scholars live
// by is drawn in at human scale: the cells against the north wall, the refectory with its chimney, the workshop and
// the storehouse, the herb garden by the north-west gate and the kitchen garden south of the halls, a well, the
// orchard they planted where the birch was cleared, vines on the east terraces, beehives, washing on a line, stalls
// inside the west gate, worn paths where people walk. The ground is kept quiet (the eighth review's hierarchy): the
// people on it, the lamps and the halls come first.
import * as K from './paintkit.js';
import * as A from './art/kit20.js';
import { ROWS, LAMP_ROWS, TW, TH, HALLS, HOUSES, LAMP_POSTS as LAMPS, PROPS, CLOISTER, propPx, burnRows, shows, places } from './rules/avel-place.js';
const HM = window.HM;
const { Pix, SHADE } = HM;
const h2 = K.h2;

// the halls, the community's buildings, the lamps and the props are the place's own data (rules/avel-place.js), read by
// the battles and the College hub too

/** night: the Nine Lamps (its own fixed ground); burned: the halls the first night actually burned (save.found.av.burned),
 *  in the evening light, for the College after it (charter.js) */
export function makeAvelWide(T = 20, { night = false, burned = null } = {}) {
  const rows = night ? LAMP_ROWS : burned && burned.length ? burnRows(burned) : ROWS;
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16);
  const px = (x) => x * T, py = (y) => y * T, cx = (x) => x * T + T / 2;
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const is = (x, y, set) => { const c = at(x, y); return c != null && set.includes(c); };
  const housed = (x, y) => HOUSES.some((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h && at(x, y) === '#');
  const dim = night ? -0.12 : 0;
  const STONE = 'oTFCh';
  const after = !night && !!(burned && burned.length), state = night ? 'night' : after ? 'after' : 'before';

  // what people can walk behind (the College hub, interior.js): the trees, the buildings, the tall things, painted a
  // second time on their own (o), each with the box it covers and the line its foot stands on. A figure whose feet are
  // above that line is behind it. The battles never use it: in a battle every unit stands in front of everything
  let o = null; const occList = [];
  const twice = (fn, x0, y0, x1, y1, base) => { fn(cur); if (o) { const keep = cur; cur = o; fn(o); cur = keep; } occList.push({ x0, y0, x1, y1, base }); };
  let cur = null;

  function paint() {
    const p = new Pix(W, H); cur = p; o = new Pix(W, H); occList.length = 0;
    // ---------------------------------------------------------------- the ground: quiet, so what stands on it reads
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const x = Math.floor(X / T), y = Math.floor(Y / T), c = at(x, y) || '.';
      const n = K.vnoise(X, Y, 22) * 0.8 + K.vnoise(X, Y, 7, 3) * 0.2, lx = ((X - Y * 0.5) / W) * 0.08 + dim;
      if (STONE.includes(c)) { // the old stone: long slabs in a running bond, honey-pale, no scorch
        const row = (Y / 7) | 0, off = (row % 2) * 10, sx = (X + off) % 20, sy = Y % 7;
        p.set(X, Y, sx === 0 || sy === 0 ? 'x' : K.ramp(X, Y, 0.52 + (h2(((X + off) / 20) | 0, row) % 3) * 0.05 + (n - 0.5) * 0.15 + lx, ['v', 'v', 'V']));
        continue;
      }
      if (c === '-') { p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.2 + lx, ['x', 'q', 'x'])); continue; } // the walks: packed earth
      if (c === 'r') { p.set(X, Y, K.ramp(X, Y, 0.35 + (n - 0.5) * 0.25 + lx, after ? ['I', 'i', 'l'] : ['k', 'I', 'I'])); continue; } // ash: by night black, by day the grey of a cold hearth
      if (c === '~') { p.set(X, Y, K.ramp(X, Y, 0.3 + (n - 0.5) * 0.25 + lx + ((X + Y * 3) % 23 === 0 ? 0.3 : 0), ['t', 't', 'u'])); continue; } // the run: deep, slow
      if (c === 's') { p.set(X, Y, K.ramp(X, Y, 0.5 + (n - 0.5) * 0.2 + lx, ['u', 'u', 't'])); continue; } // a ford: shallows
      if (c === '=') { const sy = Y % T; p.set(X, Y, sy < 2 || sy > T - 3 ? 'x' : K.ramp(X, Y, 0.55 + (n - 0.5) * 0.12 + lx, ['v', 'v', 'V'])); continue; } // the bridge's deck
      if (c === 'f' || c === '.') { // grass; under the trees it darkens in soft patches, not tile squares
        const fx = X / T - 0.5, fy = Y / T - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
        const fv = (a, b) => (at(a, b) === 'f' ? 1 : 0);
        const wood = fv(x0, y0) * (1 - ax) * (1 - ay) + fv(x0 + 1, y0) * ax * (1 - ay) + fv(x0, y0 + 1) * (1 - ax) * ay + fv(x0 + 1, y0 + 1) * ax * ay;
        const under = wood + (K.vnoise(X, Y, 9, 5) - 0.5) * 0.7 + (K.vnoise(X, Y, 3, 8) - 0.5) * 0.2 > 0.5;
        if (under) { p.set(X, Y, K.ramp(X, Y, 0.38 + (n - 0.5) * 0.2 + lx, ['h', 'h', 'g'])); continue; }
      }
      p.set(X, Y,K.ramp(X, Y, 0.5 + (n - 0.5) * 0.22 + lx, ['g', 'g', 'G'])); // grass, kept short by feet and sheep
    }
    // the walks wear soft into the grass
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '-') for (const [dx, dy] of [[0, 1], [0, -1]]) if (is(x + dx, y + dy, '.f')) {
      for (let k = 0; k < T; k++) { const X = px(x) + k, d = h2(X, y) % 3; for (let j = 0; j < d; j++) p.set(X, dy === 1 ? py(y + 1) + j : py(y) - 1 - j, 'x'); }
    }
    // paths worn where people walk: to the halls' doors, the refectory, the cells, the gardens, the gates, the well
    const P = (pts) => A.path(p, pts.map(([x, y]) => [Math.round(x * T), Math.round(y * T)]), Q(2), { tone: ['x', 'q'], seed: pts.length });
    P([[4.2, 10.8], [3.4, 8.6], [2.6, 6.4]]); // the north-west gate
    P([[4.5, 11.6], [4.2, 15], [2.6, 16.4]]); // the south-west gate
    P([[4.4, 13], [4.5, 19.6], [6.5, 19.6]]); // round to the Veyrian hall's door
    P([[10.6, 10.4], [10.4, 3.4]]); P([[10.3, 12.4], [10.6, 16.8], [11.5, 17.5]]); // to the fords
    P([[14, 3.5], [20.5, 3.2]]); // over the north ford, under the great hall's windows
    P([[14.5, 17.5], [17.5, 17.5]]); P([[18.4, 20.4], [21.5, 20.4], [23.5, 20.4]]); // the south walk, the refectory, the east hall's door
    P([[23.5, 13.6], [23.5, 14.6]]); // the captains' table
    P([[15.5, 13.6], [17, 13.6]]); // along the cells' doors
    P([[15.5, 19.6], [15.4, 20.9]]); P([[23.5, 20.4], [24.5, 21.4]]); // the workshop, the storehouse
    // the terraces east of the stair-house step down toward the east road, and the vines are on them
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h') {
      const X = px(x), Y = py(y);
      p.hline(X, X + T - 1, Y + T - 2, 'l'); p.hline(X, X + T - 1, Y + T - 1, 'i'); p.hline(X, X + T - 1, Y, 'V');
      for (let k = 2; k < T; k += 5) { p.vline(X + k, Y + 6, Y + T - 4, 'Q'); p.rect(X + k - 1, Y + 4, 4, 4, h2(x, k) % 3 ? 'h' : 'g'); if (h2(k, y) % 4 === 0 && !night) p.set(X + k + 1, Y + 6, 'A'); } // vines on their stakes
      p.hline(X, X + T - 1, Y + 5, 'x'); // the wire
    }
    // soot: where the first fire stopped, on the edge of the old stone
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (is(x, y, 'oTFC')) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (is(x + dx, y + dy, 'vrf')) {
      for (let k = 0; k < T; k++) for (let j = 0; j < 2; j++) {
        const X = px(x) + (dx === 1 ? T - 1 - j : dx === -1 ? j : k), Y = py(y) + (dy === 1 ? T - 1 - j : dy === -1 ? j : k);
        if (h2(X, Y) % (j ? 4 : 3)) p.set(X, Y, j ? 'k' : 'I');
      }
    }
    // the run: its banks cut a little into the grass; the fords' stepping stones (or, flooded, the cistern's water
    // over the birch); the bridge's parapets
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const c = at(x, y), X = px(x), Y = py(y);
      if (c === '~' || c === 's') for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (is(x + dx, y + dy, '~s=') || at(x + dx, y + dy) == null) continue;
        for (let k = 0; k < T; k++) for (let j = 0; j < 2; j++) {
          const Xx = X + (dx === 1 ? T - 1 - j : dx === -1 ? j : k), Yy = Y + (dy === 1 ? T - 1 - j : dy === -1 ? j : k);
          if (j === 0 || h2(Xx, Yy) % 2) p.set(Xx, Yy, j ? 'q' : 'k');
        }
      }
      if (c === 's' && (is(x - 1, y, '~s') || is(x + 1, y, '~s'))) for (let k = 0; k < 3; k++) { // stepping stones across
        const sx = X + 2 + k * 6 + (h2(x, k) % 2), sy = Y + 6 + (h2(k, y) % 6);
        p.rect(sx, sy, 4, 3, 'V'); p.hline(sx, sx + 3, sy + 3, 'x');
      }
      if (c === '=') {
        if (!is(x, y - 1, '=')) { p.rect(X, Y, T, 3, 'V'); p.hline(X, X + T - 1, Y + 3, 'x'); }
        if (!is(x, y + 1, '=')) { p.rect(X, Y + T - 4, T, 3, 'V'); p.hline(X, X + T - 1, Y + T - 1, 'k'); }
      }
    }

    // ---------------------------------------------------------------- the gardens, the yard, the human things
    // the things standing about (rules/avel-place.js PROPS), in their order
    const P0 = (v) => propPx(v, T), S0 = (v) => (Array.isArray(v) ? Q(v[0]) : Math.round(v * T));
    // the cloister first: what stands in it (the lectern, the desk) stands in front of its arcade
    { const C = CLOISTER, X0 = px(C.x0), X1 = px(C.x1 + 1) - 1, Y0 = py(C.y0);
      A.arcade(p, X0, X1, Y0, { roof: 'lead', seed: 4 });
      A.arcadeSide(p, X0, Y0 + 15, py(C.y1 + 1) - 4, { face: 'e' }); A.arcadeSide(p, X1, Y0 + 15, py(C.y1 + 1) - 4, { face: 'w' }); }
    for (const pr of PROPS) {
      if (!shows(pr, state)) continue;
      const X = P0(pr.at[0]), Y = P0(pr.at[1]);
      switch (pr.k) {
        case 'gardenBed': {
          const w = S0(pr.w), h = S0(pr.h);
          A.gardenBed(p, X, Y, w, h, { crop: after && pr.trample ? 'bare' : pr.crop, seed: pr.seed });
          if (pr.physic) A.labels(p, X, Y, w, h);
          break;
        }
        case 'desk': twice((q) => A.desk(q, X, Y, S0(pr.w)), X - 2, Y - 3, X + S0(pr.w) + 2, Y + 6, Y + 5); break;
        case 'stoneTable': A.stoneTable(p, X, Y, S0(pr.w)); break;
        case 'manuscripts': A.manuscripts(p, X, Y, { burnt: pr.burnt, seed: pr.seed || 0 }); break;
        case 'bedroll': A.bedroll(p, X, Y, { cloth: pr.cloth }); break;
        case 'lectern': twice((q) => A.lectern(q, X, Y), X - 4, Y - 11, X + 6, Y + 1, Y); break;
        case 'well': twice((q) => A.well(q, X, Y), X - 9, Y - 15, X + 9, Y + 5, Y + 3); break;
        case 'fence': A.fence(p, X, Y, P0(pr.to[0]), P0(pr.to[1]), { kind: pr.kind, ...(pr.seed != null ? { seed: pr.seed } : {}) }); break;
        case 'washingLine': A.washingLine(p, X, Y, P0(pr.to[0]), { seed: pr.seed }); break;
        case 'bench': A.bench(p, X, Y, S0(pr.len)); break;
        case 'woodpile': A.woodpile(p, X, Y, S0(pr.len)); break;
        case 'stall': twice((q) => A.stall(q, X, Y, { w: S0(pr.w), awning: pr.awning, seed: pr.seed }), X - 5, Y - 8, X + S0(pr.w) + 5, Y + 11, Y + 9); break;
        case 'cart': twice((q) => A.cart(q, X, Y, { seed: pr.seed }), X - 4, Y - 8, X + 24, Y + 10, Y + 8); break;
        default: A[pr.k](p, X, Y); // beehive, well, barrel, sack, pot
      }
    }

    // ---------------------------------------------------------------- walls: courses of the old stone, broken off
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '#' && !housed(x, y)) {
      const X = px(x), Y = py(y);
      for (let Yy = Y; Yy < Y + T; Yy++) for (let Xx = X; Xx < X + T; Xx++) p.set(Xx, Yy, (Yy - Y) % 5 === 0 ? 'x' : ((Xx - X + (((Yy - Y) / 5) | 0) % 2 * 5) % 10 === 0 ? 'l' : 'v'));
      if (!is(x, y - 1, '#')) for (let k = 0; k < T; k += 6) p.rect(X + k, Y, 4, 2 + (h2(x, k) % 3), 'V'); // broken-off tops
      if (!is(x, y + 1, '#') && at(x, y + 1) != null) p.tint(SHADE, (a, b) => b - (Y + T) < 3 + (h2(a, x) % 2), X, Y + T, X + T - 1, Y + T + 4);
      const ring = x === 2 || x === TW - 4 || y === 2 || y === TH - 2;
      if (ring) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (at(x + dx, y + dy) != null && !is(x + dx, y + dy, '#') && is(x - dx, y - dy, '#') && (dx === 0 ? !is(x - 1, y, '#') || !is(x + 1, y, '#') : true)) {
        const gx = X + (dx === 1 ? T - 7 : dx === -1 ? 1 : 6), gy = Y + (dy === 1 ? T - 8 : dy === -1 ? 1 : 6);
        p.rect(gx, gy - 3, 7, 9, 'V'); p.hline(gx - 1, gx + 7, gy - 4, 'w'); p.hline(gx - 1, gx + 7, gy - 3, 'x'); p.vline(gx + 6, gy - 2, gy + 5, 'x');
      }
    }

    // ---------------------------------------------------------------- trees: birch grown back in clumps, the orchard in rows
    const orchard = (x, y) => y >= 22 && y <= 23 && x >= 13 && x <= 22; // where the birch was cleared and fruit planted
    const trees = [];
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'f') {
      const s = h2(x * 5, y * 7);
      if (orchard(x, y)) { trees.push({ X: px(x) + Q(8), Y: py(y) + Q(7), r: Q(5), kind: 'fruit', s }); continue; }
      const n = 1 + (s % 3); // birch come in ones, twos and threes, never on a grid
      for (let k = 0; k < n; k++) trees.push({ X: px(x) + 3 + (h2(s, k) % (T - 6)), Y: py(y) + 2 + (h2(k, s) % (T - 8)), r: 3 + (h2(s + k, 5) % 4), kind: 'birch', s: s + k });
    }
    trees.sort((a, b) => a.Y - b.Y);
    for (const t of trees) {
      if (t.kind === 'fruit') {
        K.shadowBlob(p, t.X - 2, t.Y + 6, t.r + 2, 3);
        twice((q) => {
          q.vline(t.X, t.Y, t.Y + Q(8), 'Q'); q.set(t.X + 1, t.Y + Q(8), 'Q');
          K.leafClump(q, t.X, t.Y, t.r, { seed: t.s });
          if (!night) for (let k = 0; k < 4; k++) q.set(t.X - t.r + 1 + (h2(t.s, k) % (t.r * 2 - 1)), t.Y - t.r + 2 + (h2(k, t.s) % (t.r * 2 - 2)), k % 2 ? 'R' : 'S'); // apples
        }, t.X - t.r - 2, t.Y - t.r - 2, t.X + t.r + 2, t.Y + Q(8) + 1, t.Y + Q(8));
        continue;
      }
      const tall = 8 + t.r * 2;
      twice((q) => {
        for (let j = 0; j < tall; j++) { q.set(t.X, t.Y + j, j % 4 === 1 ? 'k' : 'w'); if (t.r > 4) q.set(t.X + 1, t.Y + j, j % 3 === 2 ? 'I' : 'm'); }
        K.leafClump(q, t.X + 1, t.Y + 1, t.r + 1, { seed: t.s, cool: true });
      }, t.X - t.r - 2, t.Y - t.r - 2, t.X + t.r + 4, t.Y + tall, t.Y + tall);
    }

    // ---------------------------------------------------------------- the halls: each its own building
    for (const b of HALLS) {
      const tiles = []; for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) tiles.push(at(x, y));
      if (tiles.every((c) => c === 'r')) continue; // burned: the ash is drawn below
      if (night) continue; // only single rooms stand the next night, drawn below
      const X = px(b.x), Y = py(b.y) - Q(4), w = b.w * T, h = b.h * T + Q(4);
      if (b.tower) { twice((q) => A.building(q, X + 2, Y - Q(6), w - 4, h + Q(6), { roof: b.roof, ridge: b.ridge, wall: 'stone', front: Q(9), door: null, windows: 1, seed: b.seed }), X, Y - Q(6) - 2, X + w, Y + h + 2, Y + h); continue; }
      if (b.apse) { twice((q) => A.building(q, X + 2, Y, w - 4, h, { roof: b.roof, ridge: b.ridge, wall: 'stone', front: Q(6), door: null, windows: 1, seed: b.seed }), X, Y - 2, X + w, Y + h + 2, Y + h); continue; }
      twice((q) => {
        A.building(q, X, Y, w, h, { roof: b.roof, ridge: b.ridge, wall: 'timber', front: Q(9), door: b.door, windows: b.great ? 0 : b.w, seed: b.seed, paint: 'B' });
        // the crown's hall is the College's great hall: buttresses, tall windows lit, a lantern on the ridge
        if (b.great) A.greatHall(q, X, Y, w, h, Q(9), { door: b.door, seed: b.seed });
        // the chapel-library stands open in the evening: shelves to the roof, seen through the door
        if (b.library) A.libraryDoor(q, X + Math.round((w - 5) * b.door) - 2, Y + h - Q(9) + 1, 9, Q(9) - 1, { seed: b.seed });
        if (b.bell) { const bx = X + Math.round(w * 0.75), by = Y + 2; q.rect(bx - 3, by - 7, 7, 8, 'v'); q.rect(bx - 2, by - 5, 5, 4, 'K'); q.set(bx, by - 3, 'y'); q.poly([[bx - 4, by - 7], [bx, by - 11], [bx + 4, by - 7]], 'n'); } // the bell-cote
      }, X - 2, Y - 14, X + w + 4, Y + h + 4, Y + h);
    }
    // the ash the first night left: charred posts standing out of it, a scatter of black, the line of the old eaves
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'r') {
      const X = px(x), Y = py(y), s = h2(x, y);
      for (let k = 0; k < 14; k++) p.set(X + (h2(s, k) % T), Y + (h2(k, s) % T), k % 3 ? (after ? 'k' : 'K') : (after ? 'm' : 'l')); // char and grey ash
      // the stone footings survive where the timber walls stood
      if (!is(x, y - 1, 'vr')) { p.hline(X, X + T - 1, Y, 'l'); p.hline(X, X + T - 1, Y + 1, 'x'); }
      if (!is(x, y + 1, 'vr')) { p.hline(X, X + T - 1, Y + T - 2, 'l'); p.hline(X, X + T - 1, Y + T - 1, 'k'); }
      if (!is(x - 1, y, 'vr')) { p.vline(X, Y, Y + T - 1, 'l'); p.vline(X + 1, Y, Y + T - 1, 'x'); }
      if (!is(x + 1, y, 'vr')) { p.vline(X + T - 2, Y, Y + T - 1, 'l'); p.vline(X + T - 1, Y, Y + T - 1, 'k'); }
      // a fallen beam, a charred post still standing, and the odd ember
      if (after) continue; // in daylight the ruin draws its own frame (A.ruin)
      if (s % 2 === 0) { const y0 = Y + 4 + (s % 7), y1 = Y + T - 5 - (s % 5); p.line(X + 3, y0, X + T - 4, y1, 'K'); p.line(X + 3, y0 - 1, X + T - 4, y1 - 1, 'p'); }
      if (s % 3 === 0) { p.vline(X + 4 + (s % 9), Y + 2, Y + T - 5, 'K'); p.set(X + 5 + (s % 9), Y + 2, 'I'); }
      if (s % 4 === 1) { p.set(X + 6 + (s % 7), Y + 9 + (s % 5), 'D'); p.set(X + 7 + (s % 7), Y + 9 + (s % 5), 'E'); }
    }
    // after the fire, in daylight: what the fire left of each hall it took (the twelfth review: not a darker roof, a ruin)
    if (after) for (const b of HALLS) {
      const tiles = []; for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) tiles.push(at(x, y));
      if (!tiles.every((c) => c === 'r')) continue;
      const X = px(b.x), Y = py(b.y) - Q(4), w = b.w * T, h = b.h * T + Q(4);
      if (b.tower || b.apse) A.ruin(p, X + 2, b.tower ? Y - Q(6) : Y, w - 4, b.tower ? h + Q(6) : h, { shell: true, seed: b.seed });
      else A.ruin(p, X, Y, w, h, { roof: b.roof, front: Q(9), seed: b.seed });
    }
    // the rooms still standing in the ash: roof on, the door shut on whoever is inside, a line of light under it
    if (night) for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'v') {
      const X = px(x), Y = py(y) - Q(3);
      twice((q) => A.building(q, X + 1, Y, T - 2, T + Q(3), { roof: 'slate', ridge: 'x', wall: 'timber', front: Q(9), door: 0.5, windows: 0, seed: x * 7 + y, paint: 'B' }), X - 2, Y - 2, X + T + 2, py(y) + T + 2, py(y) + T);
      p.hline(X + Q(7), X + Q(10), py(y) + T - 2, 'E');
    }
    // the community's own buildings
    for (const b of HOUSES) {
      const X = px(b.x), Y = py(b.y) - Q(4), w = b.w * T, h = b.h * T + Q(4);
      if (b.cells) { // a range of cells under one roof, a door to each
        twice((q) => {
          A.building(q, X, Y, w, h, { roof: b.roof, ridge: b.ridge, wall: b.wall, front: Q(9), door: null, windows: 0, seed: b.seed });
          for (let k = 0; k < b.cells; k++) { A.door(q, X + Math.round(((k + 0.5) * w) / b.cells) - 2, Y + h - Q(9) + 2, { w: 4, h: Q(9) - 3, paint: 'B' }); }
        }, X - 2, Y - 6, X + w + 2, Y + h + 2, Y + h);
        continue;
      }
      twice((q) => A.building(q, X, Y, w, h, { roof: b.roof, ridge: b.ridge, wall: b.wall, front: Q(9), door: b.door, windows: b.windows, chimney: b.chimney, lit: night ? false : b.lit, seed: b.seed, paint: 'Q' }), X - 2, Y - 6, X + w + 2, Y + h + 2, Y + h);
    }

    // ---------------------------------------------------------------- plinths, the reading room, the stair-house
    const plinth = (x, y, lit) => {
      const X = cx(x), Y = py(y) + Q(10);
      A.shadow(p, [[X - 9, Y + 1], [X + 3, Y + 1], [X + 1, Y + 6], [X - 11, Y + 6]]);
      twice((q) => { q.rect(X - 5, Y - 2, 11, 6, 'V'); q.hline(X - 5, X + 5, Y + 4, 'x'); q.vline(X, Y - 13, Y - 3, 'y'); q.rect(X - 2, Y - 17, 5, 5, lit ? 'F' : 'I'); q.set(X, Y - 18, 'y'); }, X - 6, Y - 19, X + 6, Y + 5, Y + 4);
      if (lit) { K.warmPool(p, X, Y - 10, 12, 0.9); p.set(X, Y - 15, 'E'); }
    };
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const c = at(x, y);
      if (c === 'T') plinth(x, y, false);
      if (c === 'F') { // the reading room: a low old building under a stone roof, one window lit
        const X = px(x), Y = py(y) - Q(3);
        twice((q) => { A.building(q, X + 1, Y, T - 2, T + Q(3), { roof: 'slate', ridge: 'y', wall: 'ashlar', front: Q(8), door: null, windows: 0, seed: 31 }); A.casement(q, X + Q(6), Y + T + Q(3) - Q(7), { w: 5, h: 4, lit: true }); }, X - 2, Y - 2, X + T + 2, py(y) + T + 2, py(y) + T);
        K.warmPool(p, X + T / 2, py(y) + T + 2, 16, 1);
      }
      if (c === 'C') { // the stair-house: older still, square, a sun-disc over a door that opens downward
        const X = px(x), Y = py(y);
        twice((q) => {
          q.rect(X + 1, Y - 4, T - 2, T + 3, 'V'); for (let j = 0; j < T + 2; j += 5) q.hline(X + 1, X + T - 2, Y - 4 + j, 'v');
          q.vline(X + T - 2, Y - 4, Y + T - 2, 'x'); q.hline(X + 1, X + T - 2, Y - 4, 'w'); q.hline(X, X + T - 1, Y + T - 1, 'k');
          q.rect(X + 6, Y + 10, 8, 9, 'K'); for (let j = 0; j < 3; j++) q.hline(X + 7, X + 12, Y + 12 + j * 2, 'I');
          K.sunStone(q, X + 10, Y + 3, 3);
        }, X - 1, Y - 5, X + T + 1, Y + T + 1, Y + T);
      }
    }
    if (night) for (const [x, y] of LAMPS) if (at(x, y) === 'C') K.warmPool(p, cx(x), py(y) + 8, 10, 0.4);
    K.vignette(p, night ? 44 : 26);
    return p;
  }

  let cv = null, ov = null;
  function ensure() {
    if (cv) return;
    cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint().draw(cv.getContext('2d'));
    ov = document.createElement('canvas'); ov.width = W; ov.height = H; o.draw(ov.getContext('2d')); o = null;
  }
  function draw(c) { ensure(); c.drawImage(cv, 0, 0); }
  /** what a walker can pass behind: { canvas, list: [{ x0, y0, x1, y1, base }] } (interior.js) */
  function occ() { ensure(); return { canvas: ov, list: occList }; }
  const [rx, ry] = places.readingRoom.at, RX = cx(rx), RY = cx(ry) + Q(2); // the reading room's one lamp
  const CHIMNEY = [px(18) + Q(10), py(18) - Q(6)]; // the refectory's
  const ruins = after ? HALLS.filter((b) => b.key && burned.includes(b.key)).map((b) => [px(b.x) + (b.w * T) / 2, py(b.y)]) : [];
  return {
    T, W, H, draw, occ, front: () => {},
    ambience: night
      ? { wind: 0.2, lights: [{ x: RX, y: RY, r: Q(14), c: 'E', flicker: 0.4 }, { x: cx(18), y: py(18) + Q(6), r: Q(8), c: 'E', flicker: 0.2 }] }
      : after // the morning after: the refectory cooking for everyone, and a thread of smoke still off each ruin
        ? { wind: 0.4, smoke: [CHIMNEY, ...ruins], lights: [{ x: RX, y: RY, r: Q(18), c: 'E', flicker: 0.3 }] }
        : { wind: 0.4, smoke: [CHIMNEY, [cx(29), py(15)], [cx(29), py(21)]], lights: [{ x: RX, y: RY, r: Q(18), c: 'E', flicker: 0.3 }] },
    focus: night ? [RX - 200, RY - 112] : [0, RY - 112],
  };
}

/** each state of the place painted once, and shared by whoever shows it: the Sanctuary battle and the College hub
 *  both show the evening (fields.js, charter.js); the hub after shows the halls that actually burned. rows: the ground
 *  that state stands on (the hub walks it; the stage reads what is underfoot) */
const STATES = new Map();
export function avelState({ night = false, burned = null } = {}) {
  const b = burned && burned.length ? [...burned].sort() : null, key = night ? 'night' : b ? 'after:' + b.join(',') : 'day';
  if (!STATES.has(key)) STATES.set(key, { ...makeAvelWide(20, { night, burned: b }), rows: night ? LAMP_ROWS : b ? burnRows(b) : ROWS });
  return STATES.get(key);
}
