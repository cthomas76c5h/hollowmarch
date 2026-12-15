// The College hub walked on the battle's own ground (docs/EXPLORATION_PLAN.md, the Avel pilot): Wren can reach the way
// out, everyone she can talk to and everything she can look at, before the fire and after it, however it went.
import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {}, tiles: {} };
const { ROOM, placeOf } = await import('../charter.js');
const AV = await import('../rules/wide-avel.js');

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const ctxFor = (burned) => ({ flags: burned ? { avel: 1, lamps: 1 } : {}, found: burned ? { av: { burned, carried: [] } } : {}, save: {}, w: new Set() });

/** what Wren can reach from the start, and how many steps each tile is */
function walk(c) {
  const { grid } = placeOf(c), W = grid[0].length, H = grid.length;
  const people = ROOM.npcs.filter((n) => !n.when || n.when(c)).flatMap((n) => [n.at, ...(n.with || []).map((w) => w.at)]);
  const solid = (x, y) => x < 0 || y < 0 || x >= W || y >= H || ROOM.solid.includes(grid[y][x]) || people.some(([a, b]) => a === x && b === y);
  const dist = new Map([[`${ROOM.start}`, 0]]), q = [ROOM.start];
  while (q.length) {
    const [x, y] = q.shift(), d = dist.get(`${x},${y}`);
    for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy; if (solid(nx, ny) || dist.has(`${nx},${ny}`)) continue; dist.set(`${nx},${ny}`, d + 1); q.push([nx, ny]); }
  }
  const beside = ([x, y]) => Math.min(...DIRS.map(([dx, dy]) => dist.get(`${x + dx},${y + dy}`) ?? Infinity));
  return { grid, people, solid, dist, beside };
}

for (const [label, burned] of [['the evening before', null], ['after, nothing burned', []], ['after, every hall burned', AV.HALL_KEYS], ['after, two halls', ['scripture', 'letter']]]) {
  test(`the College hub, ${label}: the way out, everyone and everything can be reached`, () => {
    const c = ctxFor(burned), { grid, solid, dist, beside, people } = walk(c);
    assert.equal(grid.length, AV.TH); assert.equal(grid[0].length, AV.TW);
    assert.ok(!solid(...ROOM.start), 'Wren starts on open ground');
    assert.equal(grid[AV.HUB.exit[1]][AV.HUB.exit[0]], 'g'); assert.ok(dist.has(`${AV.HUB.exit}`), 'the Avel road out');
    for (const at of people) {
      assert.ok(!ROOM.solid.includes(grid[at[1]][at[0]]), `someone stands on open ground at ${at}`);
      assert.ok(beside(at) < Infinity, `someone at ${at} can be reached`);
    }
    for (const t of ROOM.things) for (const at of t.at) assert.ok(beside(at) < Infinity || dist.has(`${at}`), `${t.id} at ${at} can be reached`);
  });
}

test('the hub after shows the halls the battle burned, on the ground the battle burned them on', () => {
  const after = placeOf(ctxFor(['chronicle'])).grid, before = placeOf(ctxFor(null)).grid;
  for (const [x, y] of AV.hallTiles('chronicle')) { assert.equal(before[y][x], 'v'); assert.equal(after[y][x], 'r'); }
  for (const [x, y] of AV.hallTiles('letter')) assert.equal(after[y][x], 'v', 'a hall the fire missed still stands');
});

test('the Nine Lamps keep their own fixed ground: every hall ash but the two rooms where people hide', () => {
  const lit = AV.LAMP_ROWS.join('').split('').filter((c) => c === 'v').length;
  assert.equal(lit, 2);
  assert.deepEqual(AV.LAMP_ROWS, AV.burnRows(AV.HALL_KEYS).map((r, y) => [...r].map((c, x) => ((x === 11 && y === 6) || (x === 20 && y === 16) ? 'v' : c)).join('')));
});
