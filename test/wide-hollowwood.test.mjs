// The forty-seventh village (Chapter 4), expanded (rules/wide-hollowwood.js): the chapter as game.js dresses it
// (hollowfolk.js dress: the fire-ditch sluice, the counters, Rook's false trails, Ulla's sellswords), carried onto the
// new village, must find the same ground everywhere it names; its columns must come in on an edge or the road; the fire
// must keep its distances (it reaches every house on the turn it did) and the fire-ditch must stop it on every row.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';
import { CHAPTERS } from '../rules/campaign.js';
import { remapper, relocate } from '../rules/wide.js';
import * as HW from '../rules/wide-hollowwood.js';
import { ROWS as OLD, FIRE_LINE, DITCH, SLUICE } from '../rules/hwmap.js';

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

/** the chapter as fightChapter builds it, with every find (hollowfolk.js dress, written out: it needs the window) */
function dressed() {
  const ch = CHAPTERS.find((c) => c.id === 'hollowwood'), sc = ch.scenario;
  const visits = [...sc.visits, { at: SLUICE, title: 'The fire-ditch sluice', shift: { id: 'ditch', tiles: DITCH, to: 's' } }];
  const reinforce = [...sc.reinforce, { turn: 3, side: 'blue', tag: 'ulla', at: [0, 5], note: 'Ulla Hask\'s sellswords up the forest road', units: [] }];
  return { ...ch, scenario: { ...sc, visits, reinforce } };
}

/** the fire, played on a grid alone (engine.js burn: lit on turn 1, a tile a turn through wood and houses, out after
 *  two): the turn it first reaches each tile, with the given tiles turned to water first */
function fireTurns(rows, lit, water = []) {
  const w = rows[0].length, h = rows.length, t = rows.join('').split('');
  for (const [x, y] of water) t[y * w + x] = 's';
  const when = new Map(), FL = new Set(['f', 'v']); let front = [];
  for (const [x, y] of lit) { const i = y * w + x; if (FL.has(t[i])) { when.set(i, 1); front.push(i); } }
  for (let turn = 2; front.length && turn < 40; turn++) {
    const next = [];
    for (const i of front) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = (i % w) + dx, y = ((i / w) | 0) + dy, j = y * w + x;
      if (x < 0 || y < 0 || x >= w || y >= h || when.has(j) || !FL.has(t[j])) continue;
      when.set(j, turn); next.push(j);
    }
    front = next;
  }
  return (x, y) => when.get(y * w + x) ?? null;
}

test('the forty-seventh village, expanded: its shape, its armies, its keeps', () => {
  const { ROWS, TW, TH } = HW;
  assert.equal(TW, 36); assert.equal(TH, 26);
  assert.equal(ROWS.length, TH); ROWS.forEach((r, y) => assert.equal(r.length, TW, `row ${y}`));
  for (const side of ['blue', 'red']) for (const [x, y] of HW.DEPLOY[side]) assert.ok(passable(ROWS[y][x]), `${side} slot ${x},${y} on "${ROWS[y][x]}"`);
  const ch = CHAPTERS.find((c) => c.id === 'hollowwood');
  assert.ok(HW.DEPLOY.blue.length >= ch.blue.length && HW.DEPLOY.red.length >= ch.red.length);
  assert.equal(ROWS[HW.KEEP.blue[1]][HW.KEEP.blue[0]], 'F', "the company holds the elders' long-house");
  assert.equal(ROWS[HW.KEEP.red[1]][HW.KEEP.red[0]], '-', "the torch-captain's road");
  // the same houses and nothing more: the battle is lost if every one of them burns
  assert.equal(ROWS.join('').split('').filter((c) => c === 'v').length, OLD.join('').split('').filter((c) => c === 'v').length);
});

test('the forty-seventh village, expanded: houses, the shrine, the sluice and the cache land on the same ground', () => {
  const f = field(HW), ch = dressed();
  const named = { ...ch, scenario: { ...ch.scenario, reinforce: [], fire: null } };
  const before = places(named), after = places(relocate(named, f));
  assert.equal(after.length, before.length);
  before.forEach((b, i) => {
    const [ox, oy] = b.at, [nx, ny] = after[i].at;
    assert.equal(f.rows[ny][nx], OLD[oy][ox], `"${b.what}" was on "${OLD[oy][ox]}" at ${ox},${oy}, is on "${f.rows[ny][nx]}" at ${nx},${ny}`);
  });
  // the counting-house is in the trees, east of the ditch, as it was
  const [cx, cy] = HW.COUNTING; assert.equal(f.rows[cy][cx], 'v');
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) assert.equal(f.rows[cy + dy][cx + dx], 'f');
  // the ditch, flooded, runs the wood's whole west edge, every row but the road's
  const ditch = relocate(ch, f).scenario.visits.find((v) => v.title === 'The fire-ditch sluice').shift.tiles;
  assert.equal(ditch.length, HW.TH - 1);
  assert.equal(f.rows[13][21], '-', 'the sluice is where the road goes into the trees');
});

test('the forty-seventh village, expanded: columns come in on an edge, the road, or out of the trees', () => {
  const f = field(HW), ch = dressed(), dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  const wood = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => (f.rows[y + dy] || '')[x + dx] === 'f');
  const moved = relocate(ch, f).scenario.reinforce;
  for (const r of moved) {
    const [x, y] = r.at, c = f.rows[y][x];
    assert.ok(passable(c), `${r.note || r.tag} at ${x},${y} stands on "${c}"`);
    assert.ok(x === 0 || y === 0 || x === HW.TW - 1 || y === HW.TH - 1 || c === '-' || wood(x, y), `${r.tag || r.note} comes in at the edge, the road or a wood's edge (${x},${y})`);
  }
  // the second line, round by the brook-head: no further from the long-house than it was
  const k = ch.scenario.reinforce.findIndex((r) => (r.note || '').startsWith('White coats')), was = ch.scenario.reinforce[k].at;
  assert.ok(dist(moved[k].at, HW.KEEP.blue) <= dist(was, [0, 5]) + 1, 'the brook-head party is as near the long-house as it was');
});

test('the forty-seventh village, expanded: the fire is lit in the new wood and reaches each house on the turn it always did', () => {
  const f = field(HW), lit = relocate(dressed(), f).scenario.fire.at;
  assert.equal(lit.length, FIRE_LINE.length);
  for (const [x, y] of lit) { assert.equal(x, 26, 'old column 16'); assert.equal(f.rows[y][x], 'f', `the fire is lit in the wood at ${x},${y}`); }
  const oldFire = fireTurns(OLD, FIRE_LINE), newFire = fireTurns(HW.ROWS, lit);
  for (let y = 0; y < OLD.length; y++) for (let x = 0; x < OLD[0].length; x++) if (OLD[y][x] === 'v') {
    const [nx, ny] = f.remap(x, y);
    assert.equal(newFire(nx, ny), oldFire(x, y), `the house at ${x},${y} (now ${nx},${ny}) catches on the same turn`);
  }
  // flooded, the ditch holds on every row: nothing west of its column ever catches
  const wet = fireTurns(HW.ROWS, lit, HW.DITCH);
  for (let y = 0; y < HW.TH; y++) for (let x = 0; x < 21; x++) assert.equal(wet(x, y), null, `${x},${y} burns past the flooded ditch`);
});
