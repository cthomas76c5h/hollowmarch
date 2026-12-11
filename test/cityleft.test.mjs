// Act III, depth 3: The City That Left (cityleft.js). No battle: a walkable city. Everything in it can be reached,
// every line fits one page, the gate east marks it found, and nobody names what the company hasn't seen.
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {} };
const { ROOM, GRID } = await import('../cityleft.js');

const ctx = (o = {}) => {
  const save = { flags: {}, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, record: {}, ...o.save };
  return { w: new Set(o.w || ['wren', 'garran', 'maud', 'ansel', 'tamsin', 'corlis']), save, found: save.found, flags: save.flags };
};
const say = (id, c) => ROOM.things.find((t) => t.id === id).lines(c).filter(Boolean);

test('every thing in the city can be walked up to from the stair', () => {
  const W = GRID[0].length, H = GRID.length, solid = ROOM.solid, seen = new Set([ROOM.start.join()]), q = [ROOM.start];
  while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = `${nx},${ny}`;
    if (nx >= 0 && ny >= 0 && nx < W && ny < H && !seen.has(k) && !solid.includes(GRID[ny][nx])) { seen.add(k); q.push([nx, ny]); } } }
  for (const t of ROOM.things) assert.ok(t.at.some(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => seen.has(`${x + dx},${y + dy}`))), t.id);
});

test('every line fits one page, with everyone and everything known', () => {
  const c = ctx({ save: { flags: { square: 1, genealogist: 1 }, joined: { Rook: 1, 'Master Merrin Lisle': 1 }, leverage: { forestWay: 1 }, record: { backtodoor: 1 } } });
  for (const t of ROOM.things) for (const [, line] of t.lines(c).filter(Boolean)) assert.ok(line.length <= 115, `${t.id}: ${line}`);
  for (const [, line] of ROOM.intro(ctx())) assert.ok(line.length <= 115, line);
});

test('the gate east marks the city found', () => {
  const c = ctx(); const g = ROOM.things.find((t) => t.id === 'gate');
  g.after(c); assert.equal(c.flags.citythatleft, true);
});

test('Garran knows the stance only if he heard Kester\'s custom, and does not explain it twice; Rook reads the cord only if he is with the company', () => {
  assert.doesNotMatch(JSON.stringify(say('ring', ctx())), /stood the way we did/);
  assert.match(JSON.stringify(say('ring', ctx({ save: { record: { backtodoor: 1 } } }))), /stood the way we did/);
  assert.doesNotMatch(JSON.stringify(say('ring', ctx({ save: { record: { backtodoor: 1 } } }))), /Backs to a door/);
  assert.doesNotMatch(JSON.stringify(say('cord', ctx())), /We tie them/);
  assert.match(JSON.stringify(say('cord', ctx({ save: { joined: { Rook: 1 } } }))), /We tie them/);
});

test('each record comes once', () => {
  const c = ctx();
  assert.match(JSON.stringify(say('ring', c)), /company's record/);
  assert.doesNotMatch(JSON.stringify(say('ring', c)), /company's record/);
});
