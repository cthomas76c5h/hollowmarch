// Avel, expanded to 32×26 (rules/wide-avel.js, docs/EXPANSION.md): both its battles (Sanctuary; the Nine Lamps) were
// written on the old 20×11 grid (rules/avmap.js). Dressed as the game dresses them (charter.js dress with every find:
// the cistern, Tull's men, the census roll; lampsDress) and carried onto the new ground, everything they name must land
// on the same kind of ground, the fire must keep its distances, and the flooded cistern must still stop it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as E from '../rules/engine.js';
import * as AV from '../rules/avmap.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import { AVEL, LAMPS, TW, TH } from '../rules/wide-avel.js';

const field = (data) => ({ remap: remapper({ xs: data.XS, ys: data.YS, moves: data.MOVES }), moved: data.MOVED || {}, rows: data.ROWS });
function places(obj, out = []) {
  if (Array.isArray(obj)) obj.forEach((e) => places(e, out));
  else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) {
    if (k === 'at' && Array.isArray(v) && v.length === 2 && Number.isFinite(v[0])) out.push({ at: v, what: obj.title || obj.tag || obj.note || 'a place' });
    else places(v, out);
  }
  return out;
}
const passable = (c) => Number.isFinite(E.COST.foot[c]);
const CHARTER = readFileSync(new URL('../charter.js', import.meta.url), 'utf8');
const pair = (re) => JSON.parse(CHARTER.match(re)[1]);
// charter.js (a browser module): what the ruins gave, in the old field's coordinates
const WHEEL = pair(/const WHEEL = (\[[^\]]*\])/), TULL = pair(/tag: 'tull', at: (\[[^\]]*\])/), CENSUS = pair(/visits\.push\(\{ at: (\[[^\]]*\]), title: 'The census roll'/);

/** Sanctuary as the game fights it with every find (charter.js dress): the cistern wheel and its flood, Tull's men at the
 *  west gate, the census roll in the reading room; the guides at both old gates, the riders on the east road */
function avel() {
  const ch = CHAPTERS.find((c) => c.id === 'avel'), sc = ch.scenario;
  return { ...ch, scenario: { ...sc,
    visits: [...sc.visits, { at: WHEEL, title: 'The cistern wheel', shift: { id: 'cistern', tiles: AV.CISTERN, to: 's' } }, { at: CENSUS, title: 'The census roll' }],
    reinforce: [...sc.reinforce, { turn: 2, side: 'blue', tag: 'tull', at: TULL, units: [] }] } };
}
const lamps = () => CHAPTERS.find((c) => c.id === 'lamps');
/** the old field's caches (fields.js), added after the move by the game: here moved the way widen() moves them */
const CACHES = { avel: [8, 9], lamps: [3, 9] };

for (const [name, data, chapter, oldRows] of [['Sanctuary', AVEL, avel, AV.ROWS], ['The Nine Lamps', LAMPS, lamps, AV.LAMP_ROWS]]) {
  const F = field(data), at = ([x, y]) => data.ROWS[y] && data.ROWS[y][x];

  test(`Avel, expanded (${name}): its shape, and the same muster on both sides`, () => {
    assert.equal(data.ROWS.length, TH); data.ROWS.forEach((r, y) => assert.equal(r.length, TW, `row ${y}`));
    const old = name === 'Sanctuary' ? AV.DEPLOY : AV.LAMP_DEPLOY;
    for (const side of ['blue', 'red']) {
      assert.equal(data.DEPLOY[side].length, old[side].length, `${side}: as many slots as before (the muster counts them)`);
      for (const p of data.DEPLOY[side]) assert.ok(passable(at(p)), `${side} slot ${p} stands on "${at(p)}"`);
      assert.equal(new Set(data.DEPLOY[side].map(String)).size, data.DEPLOY[side].length, `${side}: no two slots on one tile`);
    }
    assert.equal(at(data.KEEP.red), 'C', 'the stair-house'); assert.deepEqual(F.remap(19, 4), data.KEEP.red);
    for (const v of data.XS) assert.ok(v >= 0 && v < TW); for (const v of data.YS) assert.ok(v >= 0 && v < TH);
    for (const k of Object.keys(data.PLACES)) { const [x, y] = k.split(',').map(Number); assert.ok(at([x, y]) != null, `place ${k} on the field`); }
  });

  test(`Avel, expanded (${name}): everything the dressed chapter names lands on the same ground`, () => {
    const ch = chapter(), before = places(ch), after = places(relocate(ch, F));
    assert.equal(after.length, before.length);
    before.forEach((b, i) => {
      const [ox, oy] = b.at, [nx, ny] = after[i].at, was = oldRows[oy][ox], now = at([nx, ny]);
      if (b.what === 'riders') assert.equal(now, '-', 'the riders come up the east road'); // moved on purpose: MOVED.columns
      else assert.equal(now, was, `"${b.what}" was on "${was}" at ${ox},${oy}, is on "${now}" at ${nx},${ny}`);
      assert.ok(passable(now), `"${b.what}" at ${nx},${ny} can be stood on`);
    });
    const [cx, cy] = CACHES[name === 'Sanctuary' ? 'avel' : 'lamps'], [nx, ny] = F.remap(cx, cy);
    assert.equal(at([nx, ny]), oldRows[cy][cx], 'the cache under the shelf / in the porters\' niche');
  });
}

test('Avel, expanded: the lamps are where the lamps were, and the two hiding-places still stand in the ash', () => {
  const F = field(LAMPS), at = ([x, y]) => LAMPS.ROWS[y][x];
  assert.deepEqual(AV.LAMPS.map(([x, y]) => at(F.remap(x, y))), ['T', 'T', 'C']);
  for (const [x, y] of AV.LAMP_HIDE) assert.equal(at(F.remap(x, y)), 'v', 'a room still standing');
  assert.equal(LAMPS.ROWS.join('').split('v').length - 1, 2, 'and only those two');
  // the waves come in at the two old gates and over the east terraces: on the field's edge or in a gate of the ring
  for (const [x, y] of [[1, 0], [1, 10], [19, 0]]) assert.ok(passable(at(F.remap(x, y))));
});

test('Avel, expanded: the fire keeps its distances, and the cistern still stops it', () => {
  const F = field(AVEL), R = AVEL.ROWS, line = AV.FIRE_LINE.map(([x, y]) => F.remap(x, y));
  for (const [x, y] of line) assert.equal(R[y][x], 'f', `the fire is lit in birch at ${x},${y}`);
  // spread the fire through what burns (engine FLAMMABLE), with and without the flood, and count the turns to the halls
  const burnable = (rows, x, y) => rows[y] && E.FLAMMABLE.has(rows[y][x]);
  const reach = (rows, from) => { const d = new Map(from.filter(([x, y]) => burnable(rows, x, y)).map((p) => [String(p), 0])), q = [...d.keys()];
    for (let k = 0; k < q.length; k++) { const [x, y] = q[k].split(',').map(Number); for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (burnable(rows, a, b) && !d.has(`${a},${b}`)) { d.set(`${a},${b}`, d.get(q[k]) + 1); q.push(`${a},${b}`); } }
    return d; };
  const firstHall = (rows, d, halls) => Math.min(...[...d].filter(([k]) => { const [x, y] = k.split(',').map(Number); return rows[y][x] === 'v' && halls.some(([hx, hy]) => Math.abs(hx - x) <= 3 && Math.abs(hy - y) <= 2); }).map(([, n]) => n));
  const oldD = reach(AV.ROWS, AV.FIRE_LINE), newD = reach(R, line);
  const east = (rows, f, pts) => firstHall(rows, f, pts);
  assert.equal(east(R, newD, [F.remap(14, 1), F.remap(14, 7)]), east(AV.ROWS, oldD, [AV.HALLS.scripture, AV.HALLS.letter]), 'the east halls catch on the same turn as before');
  const westOld = east(AV.ROWS, oldD, [AV.HALLS.chronicle, AV.HALLS.veyrian]), westNew = east(R, newD, [F.remap(5, 1), F.remap(5, 7)]);
  assert.ok(westNew >= westOld && westNew <= westOld + 4, `the west halls catch a little later, not much (${westOld} then, ${westNew} now)`);
  // and each account is lost to the fire on the turn it was (the east two; the west two a little later, as above)
  for (const k of ['scripture', 'letter']) { const [x, y] = AV.HALLS[k], [a, b] = F.remap(x, y); assert.equal(newD.get(`${a},${b}`), oldD.get(`${x},${y}`), `the ${k} account burns on the same step`); }
  // flooded: the shift's tiles (as relocate gives them) turn to water, and the fire never reaches a hall
  const flood = relocate(avel(), F).scenario.visits.find((v) => v.title === 'The cistern wheel').shift.tiles;
  assert.ok(flood.every(([x, y]) => R[y][x] === 'f'), 'the cistern floods birch');
  const wet = R.map((r, y) => [...r].map((c, x) => (flood.some(([a, b]) => a === x && b === y) ? 's' : c)).join(''));
  const dry = reach(wet, line); assert.ok(![...dry.keys()].some((k) => { const [x, y] = k.split(',').map(Number); return wet[y][x] === 'v'; }), 'flooded, no hall burns by the fire');
});

// rules/wide.js relocate moves `at: [x, y]` and `tiles`, but not a list of points under `at` (the fire's line): until it
// does, the parent's change to make (relocate: `k === 'at' && isPairs(e)` -> each point remapped), this is a todo
test('Avel, expanded: relocate carries the fire line', { todo: 'rules/wide.js: remap `at: [[x, y], ...]` (scenario.fire)' }, () => {
  const F = field(AVEL), r = relocate(avel(), F);
  assert.deepEqual(r.scenario.fire.at, AV.FIRE_LINE.map(([x, y]) => F.remap(x, y)));
});
