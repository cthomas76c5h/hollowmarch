// Act III's deep battles, expanded (rules/wide-deep.js): the processional way and the floor of the shaft. Each chapter as
// game.js dresses it (processional.js and shaft.js, for every state the company can arrive in), carried onto the new
// field, must find the same ground wherever it names a place; the figures in stone and the people in the gaps must stand
// where their puzzle needs them; and the Star's band, moved to the new floor, must still begin at the stair and end on
// the seat.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import * as KG from '../rules/kgmap.js';
import * as SHM from '../rules/shmap.js';
import { PROCESSIONAL, SHAFT } from '../rules/wide-deep.js';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const SH = await import('../shaft.js');
const PW = await import('../processional.js');

const field = (data) => ({ remap: remapper({ xs: data.XS, ys: data.YS, moves: data.MOVES }), moved: data.MOVED || {}, rows: data.ROWS });
const base = (o = {}) => ({ flags: { hollowway: 1, harbour: 1 }, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, record: {}, packs: [], ...o });
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || 'a place' });
    else places(v, out);
  }
  return out;
}
const passable = (c) => Number.isFinite(E.COST.foot[c]);
const near = (rows, [x, y], what) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => (rows[y + dy] || '')[x + dx] === what).length;
function shape(D, w, h) {
  assert.equal(D.ROWS.length, D.TH); D.ROWS.forEach((r, y) => assert.equal(r.length, D.TW, `row ${y}`));
  assert.ok(D.TW >= w[0] && D.TW <= w[1] && D.TH >= h[0] && D.TH <= h[1], `${D.TW}×${D.TH}`);
  assert.equal(D.XS.length, 20); assert.equal(D.YS.length, 11);
  for (const a of [D.XS, D.YS]) a.forEach((v, i) => i && assert.ok(v > a[i - 1], 'the remap keeps the order of things'));
}
/** every place the chapter names lands on the same kind of ground, and the deploy is the old deploy carried over */
function same(old, D, chapter, oldDeploy, newDeploy) {
  const f = field(D), before = places(chapter), after = places(relocate(chapter, f));
  assert.equal(after.length, before.length);
  before.forEach((b, i) => {
    const [ox, oy] = b.at, [nx, ny] = after[i].at;
    assert.equal(D.ROWS[ny][nx], old[oy][ox], `"${b.what}" was on "${old[oy][ox]}" at ${ox},${oy}; now "${D.ROWS[ny][nx]}" at ${nx},${ny}`);
  });
  for (const side of ['blue', 'red']) {
    assert.equal(newDeploy[side].length, oldDeploy[side].length, side);
    oldDeploy[side].forEach(([x, y], k) => {
      const [nx, ny] = newDeploy[side][k];
      assert.deepEqual([nx, ny], f.remap(x, y), `${side} slot ${k}: ${x},${y} carried over`);
      assert.equal(D.ROWS[ny][nx], old[y][x], `${side} slot ${k} stands on the same ground`);
    });
  }
  return relocate(chapter, f);
}

test('the processional way, expanded: its shape, the files, the stair', () => {
  shape(PROCESSIONAL, [32, 40], [17, 22]);
  const { ROWS, KINGS, STAIR, VARO, KEEP } = PROCESSIONAL;
  assert.equal(ROWS[STAIR[1]][STAIR[0]], 'C'); assert.deepEqual(KEEP.red, STAIR); assert.equal(ROWS[VARO[1]][VARO[0]], 'T');
  const f = field(PROCESSIONAL);
  assert.deepEqual(KINGS, KG.KINGS.map(([x, y]) => f.remap(x, y)), 'the figures where the old files put them');
  // the puzzle: one row between the files, so the middle of the road is beside a figure only where one stands
  const files = new Set(KINGS.map(([, y]) => y)); assert.equal(files.size, 2); const [a, b] = [...files].sort((p, q) => p - q); assert.equal(b - a, 2);
  for (let x = 1; x < PROCESSIONAL.TW - 1; x++) { // the middle row is the road's (open), and so are the files' rows between figures
    for (const y of [a, a + 1, b]) assert.ok(passable(ROWS[y][x]), `${x},${y} on the road`);
  }
  // the first plinth's visit stands under Ilse, as before
  assert.deepEqual(f.remap(3, 3), [KINGS[0][0], KINGS[0][1] - 1]);
});

test('the processional way, expanded: the chapter as dressed, in every state, lands on the same ground', () => {
  const ch = CHAPTERS.find((c) => c.id === 'processional');
  for (const save of [base(), base({ record: { facing: 1 } }), base({ record: { facingout: 1 }, joined: { 'Sir Garran Vale': 1 } })]) {
    const moved = same(KG.ROWS, PROCESSIONAL, PW.dress(ch, save), KG.DEPLOY, PROCESSIONAL.DEPLOY);
    for (const r of moved.scenario.reinforce) { const [x, y] = r.at; assert.ok(passable(PROCESSIONAL.ROWS[y][x]), `${r.note || r.tag} at ${x},${y}`); assert.ok(x === 0 || x === PROCESSIONAL.TW - 1, 'columns come in at either end of the way'); }
  }
  const B = E.newBattle({ map: 'processional', blue: ch.blue, red: ch.red, rules: ch.rules, scenario: ch.scenario });
  assert.equal(B.units.filter((u) => u.tag === 'king').length, 9);
});

test('the floor of the shaft, expanded: its shape, the ring, the gaps, the seat', () => {
  shape(SHAFT, [24, 30], [17, 21]);
  const { ROWS, SEAT, GAPS, KEEP, BENCHES, FOLK_ASIDE } = SHAFT, f = field(SHAFT);
  assert.equal(ROWS[SEAT[1]][SEAT[0]], 'C'); assert.deepEqual(KEEP.red, SEAT); assert.deepEqual(SEAT, f.remap(...SHM.SEAT));
  for (const k of Object.keys(GAPS)) {
    assert.deepEqual(GAPS[k], f.remap(...SHM.GAPS[k]), `the ${k} gap where it was`);
    const [x, y] = GAPS[k]; assert.equal(ROWS[y][x], 'o'); assert.equal(near(ROWS, [x, y], '#'), 2, `the ${k} gap is one tile, between benches`);
  }
  // the ring is closed but for its gaps: from outside, the seat is reached only through one
  const W = SHAFT.TW, inside = new Set(), q = [SEAT]; inside.add(SEAT.join());
  while (q.length) { const [x, y] = q.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [x + dx, y + dy], k = n.join();
    if (inside.has(k) || ROWS[n[1]][n[0]] === '#' || Object.values(GAPS).some((g) => g.join() === k)) continue; inside.add(k); q.push(n); } }
  assert.ok(inside.size > 9 && inside.size < 60, `the inside of the ring: ${inside.size} tiles`);
  for (const k of inside) { const [x, y] = k.split(',').map(Number); assert.ok(Math.hypot(x - SEAT[0], y - SEAT[1]) < 4, `${k} inside the ring`); }
  assert.ok(BENCHES.length >= 20);
  for (const [x, y] of FOLK_ASIDE) { assert.equal(ROWS[y][x], 'o'); assert.ok(!inside.has(`${x},${y}`), 'stood aside, outside the ring'); }
  assert.ok(W > 0);
  // the level pass: the arcade's broken columns stand clear of the ring, and from the stair every gap can still be reached
  for (const [x, y] of SHAFT.PILLARS) { assert.equal(ROWS[y][x], '#'); assert.ok(Math.hypot(x - SEAT[0], y - SEAT[1]) > 4.7, 'a column, not a bench'); }
  const seen = new Set(['0,11']), go = [[0, 11]];
  while (go.length) { const [x, y] = go.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = `${nx},${ny}`;
    if (seen.has(k) || !ROWS[ny] || !passable(ROWS[ny][nx]) || inside.has(k)) continue; seen.add(k); go.push([nx, ny]); } }
  for (const [k, g] of Object.entries(GAPS)) assert.ok(seen.has(g.join()), `the ${k} gap is reached from the stair`);
});

test('the floor of the shaft, expanded: the chapter as dressed, in every state, lands on the same ground', () => {
  const ch = CHAPTERS.find((c) => c.id === 'shaft');
  const saves = [base(), base({ record: { unbroken: 1, morvanepage: 1 }, found: { processional: { broken: 0, captain: 'talked' } } }), base({ found: { processional: { broken: 3, captain: 'fell' } } })];
  for (const save of saves) {
    const dressed = SH.dress(ch, save), aside = SH.fieldFor(save) === 'shaftaside';
    const oldDeploy = { blue: SHM.DEPLOY.blue, red: aside ? [...SHM.DEPLOY_ASIDE, ...SHM.FOLK_ASIDE] : [...SHM.DEPLOY.red, ...SHM.FOLK_IN] };
    const newDeploy = { blue: SHAFT.DEPLOY.blue, red: aside ? [...SHAFT.DEPLOY_ASIDE, ...SHAFT.FOLK_ASIDE] : [...SHAFT.DEPLOY.red, ...SHAFT.FOLK_IN] };
    const moved = same(SHM.ROWS, SHAFT, dressed, oldDeploy, newDeploy);
    for (const r of moved.scenario.reinforce) { const [x, y] = r.at; assert.ok(passable(SHAFT.ROWS[y][x]), `${r.note || r.tag} at ${x},${y}`); }
    assert.equal(oldDeploy.red.length, ch.red.length);
  }
  // the Hand on the seat side: in front of the west gap, between the company and the seat, as before
  const f = field(SHAFT), [hx, hy] = f.remap(...SHM.HAND_SEATSIDE);
  assert.equal(hy, SHAFT.SEAT[1]); assert.ok(hx < SHAFT.GAPS.w[0] && hx > SHAFT.GAPS.w[0] - 4);
});

test("the floor of the shaft, expanded: the Star's band begins at the stair and ends on the seat, at the same pace", () => {
  const ch = CHAPTERS.find((c) => c.id === 'shaft'), L = ch.rules.turnLimit;
  const f = field(SHAFT), star = relocate(SH.dress(ch, base()), f).scenario.star; // relocate carries the band (field.moved.star)
  assert.deepEqual(star, { ...ch.scenario.star, ...SHAFT.MOVED.star });
  const band = (st, turn) => E.starBand({ star: st, R: { turnLimit: L }, turn });
  assert.ok(band(star, 1)[1] <= 0, 'it starts on the stair');
  const last = band(star, L); assert.ok(last[1] <= SHAFT.SEAT[0] && last[2] >= SHAFT.SEAT[0], 'it lies on the seat at the last turn');
  assert.ok(!(band(star, L - 1)[2] >= SHAFT.SEAT[0]), 'and not a turn before');
  // the turn the light first reaches each place that matters is the turn it reached it on the old floor
  const first = (st, x) => { for (let t = 1; t <= L; t++) { const b = band(st, t); if (x >= b[1] && x <= b[2]) return t; } return null; };
  // (the seat is held to the last turn above: with the limit at 13, Dec 15, the old floor would have lit it a turn early)
  // (the page, at the foot of the stair, within a turn: the scale review shortened the floor and the director asked
  // for the band judged against the company's movement, not held to identical turns)
  for (const [what, [x], slack] of [['the page', SHM.PAGE, 1], ["the Hand's drain", SHM.HAND_SEATSIDE, 0], ['the west gap', SHM.GAPS.w, 0]]) {
    const d = first(star, f.remap(x, 5)[0]) - first(ch.scenario.star, x);
    assert.ok(d >= 0 && d <= slack, `the light reaches ${what} on the same turn${slack ? ' or one later' : ''} (${d})`);
  }
});
