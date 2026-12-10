// Act III, depth 5: Before the Crown (beforecrown.js). No battle: the Age of Banners under the processional way.
// Everything can be reached, every line fits one page, the well marks it found, and nobody names what they haven't seen.
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const { ROOM, GRID } = await import('../beforecrown.js');

const ctx = (o = {}) => {
  const save = { flags: {}, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, record: {}, packs: [], ...o.save };
  return { w: new Set(o.w || ['wren', 'garran', 'maud', 'ansel', 'tamsin', 'corlis']), save, found: save.found, flags: save.flags };
};
const say = (id, c) => ROOM.things.find((t) => t.id === id).lines(c).filter(Boolean);

test('every thing under the banners can be walked up to from the stair', () => {
  const W = GRID[0].length, H = GRID.length, solid = ROOM.solid, seen = new Set([ROOM.start.join()]), q = [ROOM.start];
  assert.ok(GRID.every((r) => r.length === W));
  while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = `${nx},${ny}`;
    if (nx >= 0 && ny >= 0 && nx < W && ny < H && !seen.has(k) && !solid.includes(GRID[ny][nx])) { seen.add(k); q.push([nx, ny]); } } }
  for (const t of ROOM.things) { assert.ok(t.at.length, t.id); assert.ok(t.at.some(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => seen.has(`${x + dx},${y + dy}`))), t.id); }
  assert.ok([[1, 0], [0, 1]].some(([dx, dy]) => seen.has(`${1 + dx},${1 + dy}`)), 'the stair up');
});

test('every line fits one page, with everyone and everything known', () => {
  const c = ctx({ save: { flags: { square: 1, genealogist: 1 }, joined: { Rook: 1 }, record: { firstoath: 1 }, packs: [{ id: 'crown' }, { id: 'ring' }] } });
  for (const t of ROOM.things) for (const [, line] of t.lines(c).filter(Boolean)) assert.ok(line.length <= 115, `${t.id}: ${line}`);
  for (const [, line] of ROOM.intro(ctx())) assert.ok(line.length <= 115, line);
});

test('the well marks the stratum found', () => {
  const c = ctx(); ROOM.things.find((t) => t.id === 'well').after(c); assert.equal(c.flags.beforethecrown, true);
});

test('lines wait for what the company has seen, carries, or who is with it', () => {
  assert.doesNotMatch(JSON.stringify(say('oath', ctx())), /NONE WHILE/);
  assert.match(JSON.stringify(say('oath', ctx({ save: { record: { firstoath: 1 } } }))), /NONE WHILE/);
  assert.doesNotMatch(JSON.stringify(say('moulds', ctx())), /It fits/);
  assert.match(JSON.stringify(say('moulds', ctx({ save: { roster: { Wren: { items: [{ id: 'crown' }] } } } }))), /It fits/);
  assert.doesNotMatch(JSON.stringify(say('seat', ctx())), /seraphine/);
  assert.match(JSON.stringify(say('seat', ctx({ save: { flags: { square: 1, genealogist: 1 } } }))), /seraphine/);
  assert.doesNotMatch(JSON.stringify(say('tree', ctx())), /rook/);
  assert.match(JSON.stringify(say('tree', ctx({ save: { joined: { Rook: 1 } } }))), /rook/);
});

test('each record comes once', () => {
  const c = ctx();
  assert.match(JSON.stringify(say('benches', c)), /company's record/);
  assert.doesNotMatch(JSON.stringify(say('benches', c)), /company's record/);
});
