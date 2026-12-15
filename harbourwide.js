// Cassiel harbour on the night of the chain (Chapter 7), expanded (rules/wide-harbour.js; docs/EXPANSION.md), painted
// natively at a tile pitch of T (20). Cassiel's own hand (cassiel.js): Morna's green-black sea with the moon lying on
// it, moon-grey flagstones and cobbles, clay pantiles with a lit window under every eave, cypress on the terraced hill,
// a lantern on every counting house. Recomposed for the bigger harbour: the mole and the squat stone chain-house with
// its winch, the great chain lying across the harbour mouth to its tower on the headland, the beach under the sea
// wall, boats moored in the basin, and out past the chain the Veyrian flagship with violet sails, its boats' lanterns
// on the water. Each wall and roof is drawn for its tiles at this size, not scaled up.
import * as K from './paintkit.js';
import { ROWS as rows, TW, TH } from './rules/wide-harbour.js';
const HM = window.HM;
const { Pix } = HM;

export function makeHarbourWide(T = 20) {
  const W = TW * T, H = TH * T, Q = (n) => Math.round((n * T) / 16), h2 = K.h2;
  const px = (x) => x * T, py = (y) => y * T;
  const at = (x, y) => (x < 0 || y < 0 || x >= TW || y >= TH ? null : rows[y][x]);
  const is = (x, y, set) => { const c = at(x, y); return c != null && set.includes(c); };
  const tileOf = (X, Y) => [Math.floor(X / T), Math.floor(Y / T)];
  const waterPx = (X, Y) => { const [x, y] = tileOf(X, Y); return at(x, y) === '~'; };
  // the stone the empire built: the chain-house on the mole, and the chain's tower on the headland
  const STONE = new Set(['23,6', '24,6', '24,7', '23,8', '24,8', '33,6', '34,6', '33,7', '34,7']);
  const WINCH = [px(23) + T / 2, py(7) + T / 2], TOWER = [px(34), py(7)];
  const SHIP = [px(9), py(3)]; // the flagship, lying off outside the chain
  const BOATS = [[px(4), py(3)], [px(14), py(4)], [px(27), py(2) + Q(6)], [px(29), py(4) + Q(4)]]; // its boats, rowing in
  const LAMPS = []; // lanterns along the quay and the high street
  for (let x = 2; x < TW; x += 6) { if (!is(x, 12, '=') && !is(x, 12, 'o')) LAMPS.push([px(x) + Q(2), py(13) - Q(2)]); LAMPS.push([px(x + 3) + Q(2), py(20) - Q(2)]); }

  function paint() {
    const p = new Pix(W, H);
    // ---------------------------------------------------------------- the ground: cobbles and yards, moon-pale, worn
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const [x, y] = tileOf(X, Y), c = at(x, y) || '.';
      const n = K.vnoise(X, Y, 26) * 0.7 + K.vnoise(X, Y, 5, 7) * 0.3, lx = ((X - Y * 0.5) / W) * 0.12;
      if (c === '~') { // Morna's sea: green-black, darker out past the mole, a swell line every few rows
        const deep = Math.max(0, Math.min(1, (13 * T - Y) / (10 * T))) * 0.12;
        p.set(X, Y, K.ramp(X, Y, 0.45 + (n - 0.5) * 0.28 + lx - deep + (Y % Q(4) === 0 ? 0.05 : 0), ['K', 'k', 'u', 'u', 't'])); continue;
      }
      if (c === 'o' || c === 'C') { // flagstones: worn slabs of different sizes, moon-grey, moss in the joints
        const row = (Y / Q(7)) | 0, off = (row % 2) * Q(5) + (h2(row, 3) % 3), sx = (X + off) % Q(11), sy = Y % Q(7);
        const slab = (h2(((X + off) / Q(11)) | 0, row) % 5) * 0.04;
        p.set(X, Y, sx === 0 || sy === 0 ? (h2(X, Y) % 4 === 0 ? 'h' : 'I') : K.ramp(X, Y, 0.42 + slab + (n - 0.5) * 0.4 + lx, ['I', 'i', 'i', 'l', 'L']));
        continue;
      }
      if (c === '-') { // cobbles: round stones with dark joints
        const cx = X % Q(4), cy = (Y + ((X / Q(4)) | 0) * 2) % Q(4);
        p.set(X, Y, cx === 0 || cy === 0 ? 'I' : K.ramp(X, Y, 0.45 + (n - 0.5) * 0.5 + lx + (cx === 1 && cy === 1 ? 0.15 : 0), ['i', 'l', 'L', 'm']));
        continue;
      }
      if (c === 'd') { p.set(X, Y, K.ramp(X, Y, 0.5 + (n - 0.5) * 0.5 + lx, ['x', 'l', 'v', 'V'])); continue; } // the beach: grey sand, wet at the edge
      if (c === 'h' || c === 'f') { p.set(X, Y, K.ramp(X, Y, 0.38 + (n - 0.5) * 0.5 + lx, ['u', 'h', 't', 'g', 'G'])); continue; }
      p.set(X, Y, K.ramp(X, Y, 0.4 + (n - 0.5) * 0.5 + lx, ['k', 's', 'I', 's', 'i'])); // yards: packed clay, the town's own earth
    }

    // ---------------------------------------------------------------- the water: ripples, the moon lying on it, the quay's lip
    for (let k = 0; k < 900; k++) { const X = h2(k, 11) * 7 % W, Y = h2(11, k) * 5 % (py(13)); if (waterPx(X, Y) && waterPx(X + Q(4), Y)) p.hline(X, X + Q(3) + (k % 3), Y, k % 4 ? 't' : 'T'); }
    K.moonOnWater(p, px(10) + Q(8), py(7) + Q(6), waterPx);
    K.moonOnWater(p, px(11) + Q(4), py(9) + Q(4), waterPx);
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '~') {
      const up = at(x, y - 1), dn = at(x, y + 1);
      if (up && !'~='.includes(up)) { p.hline(px(x), px(x) + T - 1, py(y), 'I'); p.hline(px(x), px(x) + T - 1, py(y) + 1, 'k'); } // a stone lip under the land
      if (dn && '-o'.includes(dn)) { p.hline(px(x), px(x) + T - 1, py(y + 1) - 1, 'K'); p.hline(px(x), px(x) + T - 1, py(y + 1) - 2, 'k'); } // the quay's wet face
    }
    // the mole's sides: dark wet stone where it meets the sea
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'o' || at(x, y) === 'C') {
      const X = px(x), Y = py(y);
      if (is(x - 1, y, '~')) p.vline(X, Y, Y + T - 1, 'k');
      if (is(x + 1, y, '~')) { p.vline(X + T - 1, Y, Y + T - 1, 'k'); p.vline(X + T - 2, Y, Y + T - 1, 'I'); }
      if (is(x, y + 1, '~')) { p.hline(X, X + T - 1, Y + T - 1, 'K'); p.hline(X, X + T - 1, Y + T - 2, 'k'); }
      if (is(x, y - 1, '~')) p.hline(X, X + T - 1, Y, 'i');
      if (h2(x, y) % 3 === 0) { p.rect(X + Q(3), Y + Q(5), Q(2), Q(2), 'k'); p.set(X + Q(3), Y + Q(5), 'I'); } // a bollard
    }

    // ---------------------------------------------------------------- the beach: wet sand at the water, wrack, a hauled-up boat
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'd') {
      const X = px(x), Y = py(y);
      if (is(x, y - 1, '~') || is(x - 1, y, '~')) for (let k = 0; k < T; k++) { const j = Math.round(Math.sin((X + k) / 7) * Q(1.5)) + Q(2); if (is(x, y - 1, '~')) { p.set(X + k, Y + j, 'T'); p.set(X + k, Y + j + 1, 'x'); } }
      if (h2(x, y) % 4 === 1) { p.hline(X + Q(3), X + Q(9), Y + Q(11), 'h'); p.set(X + Q(5), Y + Q(10), 'g'); } // wrack
    }
    { const X = px(29), Y = py(11) + Q(5); // the first boat, run up on the beach: the marines came out of it
      for (let j = 0; j < Q(7); j++) p.hline(X + Math.abs(j - Q(3.5)) * 0.6, X + Q(20) - Math.abs(j - Q(3.5)) * 0.6, Y + j, j < 2 ? 'R' : j === Q(7) - 1 ? 'K' : 'r');
      p.hline(X + Q(3), X + Q(17), Y + Q(2), 's'); for (let k = Q(5); k < Q(17); k += Q(5)) p.vline(X + k, Y + Q(1), Y + Q(5), 'k'); }

    // ---------------------------------------------------------------- the headland: rock, thrift, the chain tower
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === 'h' && y < 13) {
      const X = px(x), Y = py(y);
      for (let k = 0; k < 3; k++) { const rx = X + (h2(x * 3 + k, y) % (T - Q(6))), ry = Y + (h2(y, x * 3 + k) % (T - Q(5))), r = Q(2) + (k % 2) * Q(1);
        p.ellipse(rx + Q(1), ry + Q(1), r, r - 1, 'k'); p.ellipse(rx, ry, r, r - 1, (x + y + k) % 2 ? 'l' : 'i'); p.set(rx - 1, ry - 1, 'L'); }
      if (is(x, y + 1, '~') || is(x - 1, y, '~')) { p.hline(X, X + T - 1, Y + T - 1, 'k'); }
      if (h2(x, y) % 3 === 0) { p.set(X + Q(8), Y + Q(12), 'a'); p.set(X + Q(9), Y + Q(12), 'A'); } // thrift in the cracks
    }
    // the town's hill: terraced turf and cypress
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if ((at(x, y) === 'h' || at(x, y) === 'f') && y >= 13) {
      const X = px(x), Y = py(y);
      if (at(x, y) === 'h') { for (let j = 0; j < T; j += Q(6)) p.hline(X, X + T - 1, Y + j + Q(4), 'h'); if (h2(x, y) % 3 === 0) K.yew(p, X + T / 2, Y + Q(7), Q(4), x + y); }
      else { K.yew(p, X + Q(5), Y + Q(8), Q(5), x * 9 + y); K.yew(p, X + Q(13), Y + Q(5), Q(4), x * 5 + y * 3); }
    }

    // ---------------------------------------------------------------- piers: weathered planks on posts, boats moored
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '=') {
      const X = px(x), Y = py(y), along = is(x, y - 1, '=-.#o') || is(x, y + 1, '=-.#o') || is(x, y - 1, '=') || is(x, y + 1, '=');
      for (let j = 0; j < T; j++) for (let k = Q(3); k < T - Q(3); k++) { const plank = along ? j % Q(3) === Q(3) - 1 : (k - Q(3)) % Q(3) === Q(3) - 1; p.set(X + k, Y + j, plank ? 'I' : K.ramp(X + k, Y + j, 0.5 + (K.vnoise(X + k, Y + j, 2) - 0.5) * 0.5, ['i', 'l', 'L'])); }
      for (let j = 0; j < T; j++) { p.set(X + Q(3) - 1, Y + j, 'k'); p.set(X + T - Q(3), Y + j, 'k'); }
      for (const [dx, dy] of [[Q(1), Q(2)], [T - Q(3), Q(2)], [Q(1), T - Q(4)], [T - Q(3), T - Q(4)]]) { p.rect(X + dx, Y + dy, Q(2), Q(3), 'k'); p.set(X + dx + 1, Y + dy, 'x'); }
    }
    const moored = (X, Y, flip = 1, len = Q(16)) => { // a rowing boat on its line: clay-red strakes, a thwart, a mast stub
      for (let j = 0; j < Q(6); j++) { const in_ = Math.abs(j - Q(3)) * 0.7; p.hline(X + in_, X + len - in_, Y + j, j < 2 ? 'R' : j === Q(6) - 1 ? 'K' : 'r'); }
      p.hline(X + Q(3), X + len - Q(3), Y + Q(2), 's'); p.vline(X + (flip > 0 ? Q(5) : len - Q(5)), Y - Q(6), Y + Q(2), 'x');
      p.hline(X + Q(1), X + len - Q(1), Y + Q(6), 'k');
    };
    moored(px(13) + Q(2), py(11) + Q(4)); moored(px(10), py(12) + Q(2), -1); moored(px(2) + Q(2), py(11) + Q(5)); moored(px(7), py(11) + Q(6), -1, Q(14));
    moored(px(15) + Q(4), py(12) + Q(3), 1, Q(13));

    // ---------------------------------------------------------------- the town: clay roofs in rows, dark eaves, lit windows
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '#' && !STONE.has(`${x},${y}`)) {
      const X = px(x), Y = py(y), up = is(x, y - 1, '#'), dn = is(x, y + 1, '#'), lf = is(x - 1, y, '#');
      K.shadowBlob(p, X + T / 2, Y + T - Q(4), Q(10), Q(7));
      for (let j = 0; j < T; j++) for (let k = 0; k < T; k++) { // pantiles: rows of half-rounds, lit on the moon side
        const row = j % Q(4), tile = (k + (((j / Q(4)) | 0) % 2) * Q(2)) % Q(4), lit = tile === 1 || (tile === 2 && row < Q(2));
        p.set(X + k, Y + j, row === Q(4) - 1 ? 's' : lit ? (row === 0 ? 'S' : 'R') : 'r');
      }
      if (!up) { p.hline(X, X + T - 1, Y, 'R'); p.hline(X, X + T - 1, Y + 1, 'S'); }
      if (!lf) p.vline(X, Y, Y + T - 1, 's');
      if (!is(x + 1, y, '#')) p.vline(X + T - 1, Y, Y + T - 1, 'K');
      if (!dn) { p.rect(X, Y + T - Q(4), T, Q(4), 'l'); for (let k = Q(2); k < T; k += Q(4)) p.vline(X + k, Y + T - Q(4), Y + T - 1, 'i'); p.hline(X, X + T - 1, Y + T - Q(4), 'K'); // the front wall, and a lit window or a door
        if (h2(x, y) % 3 !== 1) { p.rect(X + Q(6), Y + T - Q(3), Q(3), Q(2), 'F'); p.set(X + Q(6), Y + T - Q(3), 'E'); K.warmPool(p, X + Q(7), Y + T + Q(3), Q(8), 0.6); }
        else { p.rect(X + Q(9), Y + T - Q(3), Q(3), Q(3), 'k'); } }
      if (h2(x, y) % 5 === 0 && !up) { p.rect(X + Q(11), Y + Q(2), Q(3), Q(4), 'I'); p.hline(X + Q(11), X + Q(13), Y + Q(2), 'l'); } // a chimney
      if (h2(x * 7, y) % 7 === 0 && is(x, y + 1, '-.')) { const sx = X + Q(3), sy = Y + T - Q(5); p.rect(sx, sy, Q(4), Q(3), 'Y'); p.set(sx + 1, sy + 1, 'y'); } // a trade sign
    }

    // ---------------------------------------------------------------- the chain-house: a squat stone tower, the great winch, the chain
    const coursed = (x, y) => { const X = px(x), Y = py(y);
      for (let j = 0; j < T; j++) for (let k = 0; k < T; k++) { const course = j % Q(5) === 0 || (k + ((j / Q(5)) | 0) * Q(4)) % Q(8) === 0; p.set(X + k, Y + j, course ? 'l' : K.ramp(X + k, Y + j, 0.55 + (K.vnoise(X + k, Y + j, 3) - 0.5) * 0.4, ['L', 'm', 'V'])); }
      if (!STONE.has(`${x},${y - 1}`)) for (let k = 0; k < T; k += Q(5)) { p.rect(X + k, Y, Q(3), Q(2), 'I'); p.rect(X + k, Y + Q(2), Q(3), 1, 'i'); } // crenels
      if (!STONE.has(`${x},${y + 1}`)) { p.hline(X, X + T - 1, Y + T - 1, 'K'); p.hline(X, X + T - 1, Y + T - 2, 'k'); for (let j = Q(8); j < T - 2; j++) if (h2(x, j) % 3) p.set(X + Q(3) + (h2(x, y) % Q(10)), Y + j, 'n'); }
      if (!STONE.has(`${x + 1},${y}`)) p.vline(X + T - 1, Y, Y + T - 1, 'K');
      if (!STONE.has(`${x - 1},${y}`)) p.vline(X, Y, Y + T - 1, 'i');
    };
    for (const k of STONE) { const [x, y] = k.split(',').map(Number); coursed(x, y); }
    { const X = px(23), Y = py(6); p.rect(X + Q(6), Y + Q(8), Q(4), Q(7), 'k'); p.rect(X + Q(7), Y + Q(9), Q(2), Q(5), 'E'); K.warmPool(p, X + Q(8), Y + Q(18), Q(9), 0.8); } // the chain-house door, lit
    { const X = px(33), Y = py(6); p.rect(X + Q(13), Y + Q(5), Q(3), Q(4), 'k'); p.set(X + Q(14), Y + Q(6), 'F'); // the far tower: a slit with a light in it, a brazier on top
      K.warmPool(p, X + T, Y + Q(2), Q(10), 0.9); p.ellipse(X + T, Y + Q(2), Q(3), Q(2), 'D'); p.set(X + T, Y + Q(1), 'F'); p.set(X + T - 1, Y, 'E'); }
    { const [X, Y] = WINCH; // the drum of the winch on its flagstones, spoked, a lamp on its post
      K.warmPool(p, X - Q(4), Y + Q(4), Q(10), 0.85);
      p.ellipse(X, Y, Q(7), Q(7), 'I'); p.ellipse(X, Y, Q(5), Q(5), 'k');
      for (let a = 0; a < 8; a++) { const t = (a * Math.PI) / 4; p.line(X, Y, Math.round(X + Math.cos(t) * Q(7)), Math.round(Y + Math.sin(t) * Q(7)), 'i'); }
      p.ellipse(X, Y, Q(1.5), Q(1.5), 'l');
      p.vline(X - Q(7), Y - Q(9), Y + Q(5), 'k'); p.rect(X - Q(8), Y - Q(11), Q(3), Q(3), 'F'); p.set(X - Q(7), Y - Q(12), 'k'); }
    { // the great chain, slack across the harbour mouth from the chain-house to the tower, its links catching the moon
      const [x0, y0] = [px(25), py(7) + Q(4)], [x1, y1] = [px(33), py(7) + Q(6)];
      for (let X = x0; X <= x1; X++) { const t = (X - x0) / (x1 - x0), Y = Math.round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * Q(5));
        if (!waterPx(X, Y)) continue; const link = (X - x0) % Q(4);
        p.set(X, Y, link === 0 ? 'k' : link < Q(2) ? 'I' : 'i'); p.set(X, Y + 1, link === 0 ? 'k' : 'K'); if (link === 1) p.set(X, Y - 1, 'L'); if (link === 1 && (X >> 3) % 3 === 0) p.set(X, Y + 2, 'T'); }
    }

    // ---------------------------------------------------------------- counting house, watch post (cassiel.js's, at this size)
    { const X = px(15) + T / 2, Y = py(17) + Q(12); // the counting house: a stone front, its own little roof, a door open late, the coin-sign
      K.warmPool(p, X, Y + Q(3), Q(13), 0.9);
      p.rect(X - Q(7), Y - Q(8), Q(15), Q(9), 'l'); for (let k = -Q(7); k <= Q(7); k += Q(3)) p.vline(X + k, Y - Q(8), Y, 'i');
      for (let j = -Q(13); j <= -Q(8); j++) { const w = Q(8) - (j + Q(13) > Q(3) ? 0 : 1); p.hline(X - w, X + w, Y + j, j === -Q(8) ? 's' : j % 2 ? 'R' : 'r'); }
      p.rect(X - Q(2), Y - Q(5), Q(4), Q(5), 'E'); p.rect(X - Q(1), Y - Q(4), Q(2), Q(4), 'F');
      p.ellipse(X + Q(5), Y - Q(4), Q(2), Q(2), 'Y'); p.set(X + Q(5), Y - Q(4), 'y'); p.vline(X + Q(5), Y - Q(8), Y - Q(7), 'k'); }
    { const X = px(7) + T / 2, Y = py(15) + T / 2; // the harbour watch post: a round stone tower-top with a brazier
      K.shadowBlob(p, X, Y + Q(2), Q(9), Q(7));
      for (let j = -Q(8); j <= Q(8); j++) for (let k = -Q(8); k <= Q(8); k++) { const d = Math.hypot(k, j); if (d > Q(8) + 0.4) continue; p.set(X + k, Y + j, d > Q(8) - 1.2 ? ((k + j) & 1 ? 'I' : 'l') : K.ramp(X + k, Y + j, 0.5 + (k * 0.4 - j * 0.6) / Q(14), ['i', 'l', 'L', 'm'])); }
      for (let a = 0; a < 10; a++) { const t = (a * Math.PI) / 5; p.rect(Math.round(X + Math.cos(t) * Q(7)) - 1, Math.round(Y + Math.sin(t) * Q(7)) - 1, 2, 2, 'I'); } // the parapet's merlons
      K.warmPool(p, X, Y, Q(9), 1); p.ellipse(X, Y, Q(2), Q(2), 'D'); p.set(X, Y, 'F'); p.set(X - 1, Y - 1, 'E'); p.set(X + 1, Y - 2, 'F'); }

    // ---------------------------------------------------------------- out past the chain: the flagship and its boats
    { const [X, Y] = SHIP; // a long black hull, a stern-castle, two masts of violet sails, lanterns
      for (let j = 0; j < Q(9); j++) { const in_ = j * 0.9; p.hline(X - Q(36) + in_ + (j < 3 ? Q(4) : 0), X + Q(38) - in_, Y + j, j < 2 ? 'I' : j === Q(9) - 1 ? 'K' : 'k'); }
      p.hline(X - Q(32), X + Q(34), Y + Q(3), 'S'); // a red-gold strake
      p.rect(X + Q(22), Y - Q(8), Q(14), Q(8), 'k'); p.hline(X + Q(22), X + Q(35), Y - Q(8), 'I'); p.rect(X + Q(25), Y - Q(5), Q(2), Q(2), 'F'); p.rect(X + Q(30), Y - Q(5), Q(2), Q(2), 'F');
      for (const [mx, hgt] of [[-Q(12), Q(34)], [Q(10), Q(30)]]) {
        p.vline(X + mx, Y - hgt, Y, 'k');
        for (let j = 0; j < Q(22); j++) { const w = Q(11) - Math.abs(j - Q(11)) * 0.25; p.hline(X + mx - w, X + mx + w, Y - hgt + Q(4) + j, j % Q(6) === 0 ? 'a' : (j + mx) % 3 ? 'A' : 'a'); } // violet sails
        p.rect(X + mx - 1, Y - hgt - Q(3), Q(3), Q(2), 'A'); }
      for (let k = -Q(30); k < Q(30); k += Q(4)) p.set(X + k, Y + Q(5), 'E'); // the oar-ports lit
      for (let j = 0; j < Q(14); j += 2) p.hline(X - Q(30) + j, X + Q(30) - j, Y + Q(10) + j, 't'); // its reflection, broken
    }
    for (const [X, Y] of BOATS) { // the boats rowing in: a dark hull, oars out, a lantern in the bow
      for (let j = 0; j < Q(5); j++) p.hline(X + Math.abs(j - Q(2)) * 0.8, X + Q(14) - Math.abs(j - Q(2)) * 0.8, Y + j, j < 1 ? 'I' : 'k');
      for (let k = Q(2); k < Q(13); k += Q(3)) { p.line(X + k, Y + Q(2), X + k - Q(2), Y + Q(7), 'i'); }
      p.rect(X + Q(13), Y - Q(2), Q(2), Q(2), 'F'); K.warmPool(p, X + Q(14), Y + Q(2), Q(8), 0.8);
      for (let k = 0; k < Q(16); k += 3) p.set(X - Q(4) - k, Y + Q(3) + (k % 2), 'T'); } // the wake

    // ---------------------------------------------------------------- the quay: bollards, nets, crates; lanterns along it and the high street
    for (let x = 0; x < TW; x++) { const X = px(x), Y = py(13);
      if (h2(x, 13) % 4 === 0 && !is(x, 12, '=o')) { p.rect(X + Q(7), Y + Q(1), Q(3), Q(3), 'k'); p.set(X + Q(8), Y + Q(1), 'I'); }
      if (h2(x, 31) % 7 === 0) { p.rect(X + Q(2), Y + Q(10), Q(6), Q(4), 'x'); p.hline(X + Q(2), X + Q(7), Y + Q(10), 'V'); p.vline(X + Q(4), Y + Q(10), Y + Q(13), 's'); } // a crate
      if (h2(x, 37) % 9 === 0) for (let j = 0; j < Q(5); j++) for (let k = 0; k < Q(9); k++) if ((j + k) % 3 === 0) p.set(X + Q(9) + k, Y + Q(11) + j, 'u'); // a net drying
    }
    // the town's yards: a cypress or a fig, barrels by a door, a handcart, washing over a lane; the well in the high street
    for (let y = 14; y < 24; y++) for (let x = 0; x < TW; x++) if (at(x, y) === '.') {
      const X = px(x), Y = py(y), r = h2(x * 13, y * 7) % 23;
      if (r === 0 && !is(x, y - 1, '-') && !is(x, y + 1, '-')) { K.shadowBlob(p, X + T / 2, Y + Q(14), Q(6), Q(3)); K.yew(p, X + T / 2, Y + Q(7), Q(5), x * 3 + y); }
      else if (r === 1) { for (const [bx, by] of [[Q(3), Q(9)], [Q(8), Q(10)]]) { p.ellipse(X + bx, Y + by, Q(2), Q(3), 'r'); p.hline(X + bx - Q(2), X + bx + Q(2), Y + by - Q(1), 'k'); p.set(X + bx - 1, Y + by - 1, 'R'); } }
      else if (r === 3) { p.rect(X + Q(3), Y + Q(8), Q(9), Q(4), 'x'); p.hline(X + Q(3), X + Q(11), Y + Q(8), 'V'); p.ellipse(X + Q(5), Y + Q(13), Q(2), Q(2), 'k'); p.ellipse(X + Q(10), Y + Q(13), Q(2), Q(2), 'k'); p.line(X + Q(12), Y + Q(10), X + Q(15), Y + Q(7), 'x'); }
      else if (r === 4 && is(x - 1, y, '#') && is(x + 1, y, '.-')) { p.line(X, Y + Q(3), X + T - 1, Y + Q(4), 'i'); for (let k = Q(2); k < T - Q(2); k += Q(4)) p.rect(X + k, Y + Q(4), Q(3), Q(4), (k / Q(4)) % 2 ? 'w' : 'L'); }
    }
    { const X = px(12) + T / 2, Y = py(19) + T / 2; // the quarter's well, where the lanes meet
      K.shadowBlob(p, X, Y + Q(3), Q(7), Q(4)); p.ellipse(X, Y, Q(6), Q(4), 'I'); p.ellipse(X, Y, Q(5), Q(3), 'l'); p.ellipse(X, Y, Q(3), Q(2), 'K'); p.set(X - 1, Y - 1, 'T');
      p.vline(X - Q(5), Y - Q(9), Y, 'k'); p.vline(X + Q(5), Y - Q(9), Y, 'k'); p.hline(X - Q(5), X + Q(5), Y - Q(9), 'x'); p.vline(X, Y - Q(9), Y - Q(4), 'i'); }
    for (const [X, Y] of LAMPS) K.lantern(p, X, Y);

    K.vignette(p, Q(22));
    return p;
  }

  let base = null;
  function draw(c, t) {
    if (!base) { base = document.createElement('canvas'); base.width = W; base.height = H; paint().draw(base.getContext('2d')); }
    c.drawImage(base, 0, 0);
    // the moon's road trembles; the bow lanterns and the chain-house lamp breathe
    const k = Math.floor(Math.max(0, t) / 180);
    c.fillStyle = HM.P.w;
    for (let i = 0; i < 6; i++) { const X = px(10) + Q(8) + ((h2(i, k % 5) % Q(14)) - Q(7)), Y = py(7) + Q(6) + ((h2(k % 7, i) % Q(16)) - Q(8)); if (waterPx(X, Y)) c.fillRect(X, Y, Q(2), 1); }
    c.fillStyle = HM.P.E;
    BOATS.forEach(([X, Y], i) => { if ((k + i) % 4 === 0) c.fillRect(X + Q(13), Y - Q(2), Q(2), Q(2)); });
    if (k % 6 === 0) c.fillRect(WINCH[0] - Q(8), WINCH[1] - Q(11), Q(3), Q(3));
  }

  return {
    T, W, H, draw,
    front: () => {},
    ambience: { wind: 0.6, lights: [{ x: WINCH[0] - Q(7), y: WINCH[1] - Q(9), r: Q(18), c: 'E', flicker: 0.3 }, { x: px(7) + T / 2, y: py(15) + T / 2, r: Q(18), c: 'E', flicker: 0.3 },
      { x: TOWER[0], y: TOWER[1] - Q(12), r: Q(14), c: 'E', flicker: 0.3 }, { x: px(15) + T / 2, y: py(17) + Q(10), r: Q(12), c: 'F', flicker: 0.15 }] },
    focus: [px(12), py(8)],
  };
}
