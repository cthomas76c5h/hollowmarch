// Trading between units, and suspend/resume: a battle is its seed plus its recorded commands (engine.js runCommand).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

const pair = () => {
  const B = E.newBattle({ map: 'ford', blue: ['duelist', 'reaver'], red: ['reaver'], seed: 3 });
  const [a, b] = B.units.filter((u) => u.side === 'blue');
  b.x = a.x + 1; b.y = a.y; // side by side
  return { B, a, b };
};

test('trade: give, take and swap between neighbours; the equipped weapon stays one they can use', () => {
  const { B, a, b } = pair();
  const na = a.items.length, nb = b.items.length, first = a.items[0].id;
  assert.equal(E.trade(B, a, b, 0, null).length, 1);
  assert.equal(a.items.length, na - 1); assert.equal(b.items.at(-1).id, first);
  assert.ok(E.weaponSlots(a).includes(a.eq) || !E.weaponSlots(a).length);
  E.trade(B, a, b, null, b.items.length - 1); // and back
  assert.equal(a.items.at(-1).id, first);
  const ai = a.items[0].id, bi = b.items[0].id;
  E.trade(B, a, b, 0, 0); assert.equal(a.items[0].id, bi); assert.equal(b.items[0].id, ai);
});

test('trade: not with someone out of reach, not past five, and never a sworn blade', () => {
  const { B, a, b } = pair();
  b.x = a.x + 2; assert.deepEqual(E.trade(B, a, b, 0, null), []);
  b.x = a.x + 1;
  while (b.items.length < E.CARRY) b.items.push({ id: 'vulnerary', uses: 3 });
  assert.deepEqual(E.trade(B, a, b, 0, null), [], 'their hands are full');
  assert.equal(E.trade(B, a, b, 0, 0).length, 1, 'a swap still works');
  a.items.push({ id: 'mercy', uses: 30 });
  assert.equal(E.tradeable(a.items.at(-1)), false);
  assert.deepEqual(E.trade(B, a, b, a.items.length - 1, 1), []);
});

test('trade partners: allies standing next to the tile the unit will stand on', () => {
  const { B, a, b } = pair();
  assert.deepEqual(E.tradePartners(B, a, a.x, a.y).map((u) => u.id), [b.id]);
  assert.deepEqual(E.tradePartners(B, a, a.x - 5, a.y), []);
});

/** play a battle by the AI on both sides, as commands; stop after n commands (or at the end) */
function play(seed, n = Infinity, log = []) {
  const B = E.newBattle({ map: 'ford', blue: ['duelist', 'reaver', 'archer', 'mender'], red: ['reaver', 'duelist', 'archer', 'warden'], seed, scenario: { levels: true, foeLevel: 2 } });
  const pol = E.POLICIES.tactician;
  for (let k = 0; k < 600 && !B.over && log.length < n; k++) {
    const a = E.aiAction(B, pol);
    const c = !a ? { end: 1 } : B.side === 'blue' ? { a } : { ai: a };
    if (B.side === 'blue' && a) E.runCommand(B, { ai: a }, pol); // the bot asked; the record keeps what the player did
    else E.runCommand(B, c, pol);
    log.push(JSON.parse(JSON.stringify(c)));
  }
  return { B, log };
}
const state = (B) => JSON.stringify({ u: B.units.map((u) => [u.x, u.y, u.hp, u.dead, u.moved, u.level, u.exp, u.items, u.eq]), t: B.turn, s: B.side, o: B.over, r: B.rng() });

test('resume: replaying the record of a battle gives the same battle, and the same dice from then on', () => {
  for (const seed of [1, 2, 3]) {
    const full = play(seed);
    for (const cut of [1, 7, Math.floor(full.log.length / 2), full.log.length]) {
      const live = play(seed, cut);
      const again = E.newBattle({ map: 'ford', blue: ['duelist', 'reaver', 'archer', 'mender'], red: ['reaver', 'duelist', 'archer', 'warden'], seed, scenario: { levels: true, foeLevel: 2 } });
      for (const c of live.log) E.runCommand(again, c, E.POLICIES.tactician);
      assert.equal(state(again), state(live.B), `seed ${seed}, after ${cut} commands`);
    }
  }
});

test('resume: a trade in the record replays too', () => {
  const mk = () => { const B = E.newBattle({ map: 'ford', blue: ['duelist', 'reaver'], red: ['reaver'], seed: 9 }); const [a, b] = B.units; b.x = a.x + 1; b.y = a.y; return B; };
  const B1 = mk(), B2 = mk(), had = B1.units[1].items.length, log = [{ t: [0, 1, 0, null, B1.units[0].x, B1.units[0].y] }, { end: 1 }];
  for (const c of log) E.runCommand(B1, c, E.POLICIES.tactician);
  for (const c of JSON.parse(JSON.stringify(log))) E.runCommand(B2, c, E.POLICIES.tactician);
  assert.equal(state(B1), state(B2));
  assert.equal(B1.units[1].items.length, had + 1, 'the trade happened');
});
