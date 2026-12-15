// The Act I battlefield expansion (rules/wide.js, docs/EXPANSION.md): every chapter, band and scene was written on the
// old fields; carried onto the new ones, everything it names must land on the same kind of ground, and every army must
// have somewhere to stand.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate, grow } from '../rules/wide.js';
import * as SALT from '../rules/wide-saltmere.js';

/** the rows of a painter that keeps them inside its own source (art/saltmere.js is a browser script) */
const rowsIn = (file, name = 'rows') => {
  const src = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), m = src.match(new RegExp(`${name} = \\[([^\\]]*)\\]`));
  return [...m[1].matchAll(/'([^']*)'/g)].map((x) => x[1]);
};
const field = (data, old) => ({ remap: remapper({ xs: data.XS, ys: data.YS, moves: data.MOVES }), moved: data.MOVED || {}, rows: data.ROWS, old });
/** every [x, y] the relocated object stands something on, with what it is */
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || 'a place' });
    else places(v, out);
  }
  return out;
}
const passable = (c) => Number.isFinite(E.COST.foot[c]);

/** the field's shape, its armies' slots, its remap's range */
function checkShape(name, data) {
  const { ROWS, TW, TH } = data;
  assert.equal(ROWS.length, TH, `${name}: ${TH} rows`);
  ROWS.forEach((r, y) => assert.equal(r.length, TW, `${name}: row ${y} is ${TW} wide`));
  for (const side of ['blue', 'red']) for (const [x, y] of data.DEPLOY[side]) assert.ok(passable(ROWS[y][x]), `${name}: ${side} slot ${x},${y} stands on "${ROWS[y][x]}"`);
  for (const side of ['blue', 'red']) { const [x, y] = data.KEEP[side]; assert.ok(passable(ROWS[y][x]), `${name}: ${side} keep`); }
  for (const v of data.XS) assert.ok(v >= 0 && v < TW); for (const v of data.YS) assert.ok(v >= 0 && v < TH);
}
/** what the chapter wrote on the old ground is the same kind of ground on the new */
function checkSame(name, chapter, oldRows, f) {
  const before = places(chapter), after = places(relocate(chapter, f));
  assert.equal(after.length, before.length);
  before.forEach((b, i) => {
    const [ox, oy] = b.at, [nx, ny] = after[i].at, was = oldRows[oy] && oldRows[oy][ox], now = f.rows[ny] && f.rows[ny][nx];
    assert.equal(now, was, `${name}: "${b.what}" was on "${was}" at ${ox},${oy}, is on "${now}" at ${nx},${ny}`);
  });
}

test('grow and remap: old lines keep their order, moves win, fractions follow their tile', () => {
  assert.deepEqual(grow(5, { 1: 2 }, 1), [1, 2, 5, 6, 7]);
  const R = remapper({ xs: [0, 2, 4], ys: [1, 3], moves: { '1,1': [9, 9] } });
  assert.deepEqual(R(2, 0), [4, 1]); assert.deepEqual(R(1, 1), [9, 9]); assert.deepEqual(R(0.5, 1.25), [0.5, 3.25]);
});

test('relocate: by name first, then by the remap; functions and text untouched', () => {
  const f = { remap: (x, y) => [x + 10, y + 20], moved: { places: { 'The mill': [1, 1] }, columns: { raiders: [2, 2] }, shifts: { rain: [[5, 5]] } } };
  const win = () => 1;
  const ch = { win, intro: [['wren', 'x']], scenario: { visits: [{ at: [0, 0], title: 'The mill' }, { at: [1, 0], title: 'A farm', shift: { id: 'x', tiles: [[0, 1]] } }],
    reinforce: [{ at: [3, 3], tag: 'raiders' }, { at: [3, 3], note: 'Riders!' }], shifts: [{ id: 'rain', tiles: [[0, 0]] }] } };
  const r = relocate(ch, f);
  assert.equal(r.win, win); assert.deepEqual(r.intro, ch.intro);
  assert.deepEqual(r.scenario.visits.map((v) => v.at), [[1, 1], [11, 20]]);
  assert.deepEqual(r.scenario.visits[1].shift.tiles, [[10, 21]]);
  assert.deepEqual(r.scenario.reinforce.map((v) => v.at), [[2, 2], [13, 23]]);
  assert.deepEqual(r.scenario.shifts[0].tiles, [[5, 5]]);
  assert.deepEqual(ch.scenario.visits[0].at, [0, 0], 'the chapter itself is not changed');
});

test('relocate: held ground, an escort\'s starts and exits, and the star band', () => {
  const f = { remap: (x, y) => [x + 10, y + 20], moved: { star: { from: 30, to: 2 } } };
  const r = relocate({ scenario: { own: [[1, 2, 'red']], escort: { at: [[0, 0], [1, 1]], exit: [[5, 5]] }, star: { axis: 'x', from: 18, to: 1, width: 3 } } }, f);
  assert.deepEqual(r.scenario.own, [[11, 22, 'red']]);
  assert.deepEqual(r.scenario.escort.at, [[10, 20], [11, 21]]);
  assert.deepEqual(r.scenario.escort.exit, [[15, 25]]);
  assert.deepEqual(r.scenario.star, { axis: 'x', from: 30, to: 2, width: 3 });
  const named = relocate({ scenario: { escort: { exit: [[0, 0]] }, fire: { at: [[1, 1]] } } }, { remap: f.remap, moved: { lists: { 'escort.exit': [[7, 7], [7, 8]] } } });
  assert.deepEqual(named.scenario.escort.exit, [[7, 7], [7, 8]], 'a named list wins');
  assert.deepEqual(named.scenario.fire.at, [[11, 21]], 'an unnamed list follows the remap');
  assert.deepEqual(relocate({ rules: { turnLimit: 12, seize: 0 } }, { remap: f.remap, moved: { rules: { turnLimit: 16 } } }).rules, { turnLimit: 16, seize: 0 }, 'a field can lengthen the clock');
});

test('Saltmere (the prologue), expanded: its doors, shrine and ship where the chapter left them', () => {
  checkShape('saltmere', SALT);
  const old = rowsIn('art/saltmere.js'), f = field(SALT, old);
  const pro = CHAPTERS.find((c) => c.id === 'prologue');
  // fields.js visitAt put the prologue's doors on the painted town; these are the coordinates the chapter fights in
  const visitAt = { "A baker's door": [1, 1], "The chandler's": [9, 1], 'A shuttered house': [3, 6], 'The harbour shrine': [15, 1] };
  const ch = { ...pro, scenario: { ...pro.scenario, visits: pro.scenario.visits.map((v) => ({ ...v, at: visitAt[v.title] || v.at })) } };
  checkSame('saltmere', ch, old, f);
  assert.deepEqual(f.remap(17, 5), SALT.KEEP.red, 'the ship is still the end of the middle pier');
  assert.ok(SALT.DEPLOY.red.length >= pro.red.length, 'a slot for every Pennant');
  assert.ok(SALT.DEPLOY.blue.length >= pro.blue.length, 'a slot for every guard');
});

test('the Twin Fords (Chapter 1), expanded: the forts, the cottages and the cache where the chapter left them', async () => {
  const FORD = await import('../rules/wide-ford.js');
  checkShape('ford', FORD);
  const old = rowsIn('ford.js'), f = field(FORD, old);
  const ch = CHAPTERS.find((c) => c.id === 'smoke');
  // game.js MILL: the mill's people in the two cottages (the second problem), and the cache (fields.js ford16)
  const mill = [{ at: [8, 0], title: "The miller's cottage" }, { at: [9, 9], title: 'The ferry-house' }];
  checkSame('ford', { ...ch, scenario: { ...ch.scenario, visits: [...ch.scenario.visits, ...mill] } }, old, f);
  assert.deepEqual(f.remap(11, 4), FORD.KEEP.red, "Odo's fort is the red keep");
  assert.ok(FORD.DEPLOY.red.length >= ch.red.length && FORD.DEPLOY.blue.length >= ch.blue.length);
  const [cx, cy] = FORD.MOVED.places['A tin box in the alder roots']; assert.equal(FORD.ROWS[cy][cx], 'f', 'the cache is still in the alders');
});
