// Rule-by-rule checks of engine.js. Dice are fixed by loading B.dice with values in [0, 1).
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../rules/engine.js';

const R = (over = {}) => ({ ...E.RULES, ...over });
const duel = (a, d, rules = {}) => {
  const B = E.newBattle({ blue: [a], red: [d], rules });
  return { B, A: B.units[0], D: B.units[1] };
};

test('the map is the same for both armies', () => {
  const M = E.buildMap('ford');
  for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) assert.equal(M.t[y * M.w + x], M.t[(M.h - 1 - y) * M.w + (M.w - 1 - x)]);
});

test('hit rolls: one roll is linear, two-roll average bends toward the extremes', () => {
  assert.equal(E.hitChance(R({ hitRoll: '1rn' }), 70), 0.7);
  assert.equal(E.hitChance(R(), 0), 0);
  assert.equal(E.hitChance(R(), 100), 1);
  assert.ok(E.hitChance(R(), 80) > 0.9 && E.hitChance(R(), 20) < 0.1);
  assert.equal(E.hitChance(R({ hitRoll: 'fixed' }), 49), 0);
});

test('weapon triangle shifts damage, and can be switched off', () => {
  const { B, A, D } = duel('duelist', 'reaver');
  const on = E.strikeStats(B, A, D, '.');
  B.R.triangle = false;
  const off = E.strikeStats(B, A, D, '.');
  assert.equal(on.dmg - off.dmg, E.RULES.triDmg);
  assert.ok(on.hit >= off.hit);
});

test('a speed lead of doubleAt or more strikes twice', () => {
  const { B, A, D } = duel('duelist', 'warden'); // spd 12 vs 2
  assert.equal(E.forecastAt(B, A, '.', D, '.', 1).A.n, 2);
  B.R.doubleAt = 99;
  assert.equal(E.forecastAt(B, A, '.', D, '.', 1).A.n, 1);
});

test('bows cannot strike back at range 1 unless bowMelee is on', () => {
  const { B, A, D } = duel('reaver', 'archer');
  assert.equal(E.forecastAt(B, A, '.', D, '.', 1).D, null);
  B.R.bowMelee = true;
  assert.ok(E.forecastAt(B, A, '.', D, '.', 1).D);
});

test('terrain adds defence and avoid', () => {
  const { B, A, D } = duel('reaver', 'warden');
  const open = E.strikeStats(B, A, D, '.'), hill = E.strikeStats(B, A, D, 'h');
  assert.equal(open.dmg - hill.dmg, 2);
  assert.equal(open.hit - hill.hit, 30);
});

test('an exchange follows the dice: hit, counter miss, second strike kills', () => {
  const { B, A, D } = duel('duelist', 'reaver', { hitRoll: '1rn' });
  const f = E.forecastAt(B, A, '.', D, '.', 1);
  assert.equal(f.A.n, 2);
  D.hp = f.A.dmg * 2;
  // duelist hits (then crit roll fails), reaver misses, duelist hits (crit roll fails)
  B.dice = [0, 0.99, 0.99, 0, 0.99];
  const ev = E.exchange(B, A, D, f);
  assert.deepEqual(ev.map((e) => e.type), ['strike', 'strike', 'strike', 'die']);
  assert.deepEqual(ev.map((e) => e.hit).slice(0, 3), [true, false, true]);
  assert.equal(D.dead, true);
  assert.equal(A.st.kills, 1);
});

test('exact odds match a Monte Carlo of the real dice', () => {
  const { B, A, D } = duel('reaver', 'duelist');
  const f = E.forecastAt(B, A, '.', D, '.', 1);
  const o = E.odds(B, f, A.hp, D.hp);
  let kill = 0, die = 0;
  const N = 40000;
  for (let i = 0; i < N; i++) {
    A.hp = A.maxhp; D.hp = D.maxhp; A.dead = D.dead = false;
    E.exchange(B, A, D, f);
    kill += D.dead; die += A.dead;
  }
  assert.ok(Math.abs(kill / N - o.kill) < 0.01, `kill ${kill / N} vs ${o.kill}`);
  assert.ok(Math.abs(die / N - o.die) < 0.01, `die ${die / N} vs ${o.die}`);
});

test('riders cannot climb hills or cross water; units cannot stop on an ally', () => {
  const B = E.newBattle({ blue: ['rider', 'reaver'], red: ['reaver'] });
  const u = B.units[0], r = E.reach(B, u), w = B.M.w;
  for (const i of r.tiles) assert.ok(!['h', '~', 's'].includes(B.M.t[i]));
  assert.ok(!r.tiles.includes(B.units[1].y * w + B.units[1].x));
});

test('the same seed replays the same battle; every policy finishes', () => {
  const args = { blue: ['duelist', 'warden', 'archer'], red: ['reaver', 'rider', 'arcanist'], pBlue: 'tactician', pRed: 'aggressive', rules: {}, seed: 7, tag: 'blue' };
  assert.deepEqual(E.playOut(args), E.playOut(args));
  for (const p of Object.keys(E.POLICIES)) {
    const r = E.playOut({ blue: ['mender', 'warden'], red: ['archer', 'duelist'], pBlue: p, pRed: p, rules: {}, seed: 3, tag: 'blue' });
    assert.ok(['blue', 'red', 'draw'].includes(r.winner));
  }
});

// stage: blue rider two steps from red's keep, red's only unit far away in a corner
const raid = (rules) => {
  const B = E.newBattle({ blue: ['rider'], red: ['mender'], rules });
  const [kx, ky] = B.M.keeps.red, u = B.units[0], m = B.units[1];
  u.x = kx; u.y = ky + 2; m.x = 13; m.y = 9;
  return { B, u, keep: E.keepOf(B, 'red') };
};

test('seize "occupy": ending a move on the enemy keep wins at once', () => {
  const { B, u, keep } = raid({ seize: 1 });
  const ev = E.apply(B, { uid: u.id, to: keep, kind: 'wait' });
  assert.equal(B.over, 'blue');
  assert.equal(B.reason, 'seize');
  assert.ok(ev.some((e) => e.type === 'seize'));
});

test('seize "hold": the keep falls only if its raider survives the enemy phase', () => {
  const { B, u, keep } = raid({ seize: 2 });
  E.apply(B, { uid: u.id, to: keep, kind: 'wait' });
  assert.equal(B.over, null);
  E.endPhase(B); // red's phase: the raider is untouched
  assert.equal(B.over, null);
  E.endPhase(B); // blue's next phase begins with the raider still there
  assert.equal(B.over, 'blue');
  assert.equal(B.reason, 'seize');

  const t = raid({ seize: 2 });
  E.apply(t.B, { uid: t.u.id, to: t.keep, kind: 'wait' });
  E.endPhase(t.B);
  t.u.x = 0; t.u.y = 0; // driven off during red's phase
  E.endPhase(t.B);
  assert.equal(t.B.over, null);
});

test('seize off: standing on the enemy keep does nothing', () => {
  const { B, u, keep } = raid({ seize: 0 });
  E.apply(B, { uid: u.id, to: keep, kind: 'wait' });
  E.endPhase(B);
  E.endPhase(B);
  assert.equal(B.over, null);
});

test('commanders: the first unit leads, is sturdier, and its fall ends the battle', () => {
  const B = E.newBattle({ blue: ['duelist', 'archer'], red: ['reaver', 'warden'], rules: { commander: true } });
  const [lead, , foe] = B.units;
  assert.ok(lead.lead && !B.units[1].lead);
  assert.equal(lead.maxhp, E.CLASSES.duelist.hp + 6);
  lead.hp = 1; lead.x = foe.x - 1; lead.y = foe.y;
  B.dice = [0, 0, 0.99, 0, 0, 0.99]; // every hit lands, no crits
  E.apply(B, { uid: lead.id, to: lead.y * B.M.w + lead.x, kind: 'attack', target: foe.id });
  assert.equal(B.over, 'red');
  assert.equal(B.reason, 'commander');
});

test('commanders: only the commander can take a keep', () => {
  const B = E.newBattle({ blue: ['warden', 'rider'], red: ['mender'], rules: { commander: true, seize: 1 } });
  const rider = B.units[1], keep = E.keepOf(B, 'red');
  B.units[2].x = 13; B.units[2].y = 9;
  rider.x = B.M.keeps.red[0]; rider.y = B.M.keeps.red[1] + 2;
  E.apply(B, { uid: rider.id, to: keep, kind: 'wait' });
  assert.equal(B.over, null);
});

test('economy: capture villages and forts, collect income, recruit at held forts', () => {
  const B = E.newBattle({ map: 'crownfall', rules: { economy: true, commander: false } });
  assert.equal(B.gold.blue, E.ECON.start);
  const u = B.units.find((v) => v.side === 'blue' && v.cls === 'duelist'), M = B.M;
  const vi = [...M.t].findIndex((c, i) => c === 'v' && i % M.w < 10);
  u.x = vi % M.w; u.y = ((vi / M.w) | 0) + 1;
  const ev = E.apply(B, { uid: u.id, to: vi, kind: 'wait' });
  assert.ok(ev.some((e) => e.type === 'capture'));
  assert.equal(E.villagesOf(B, 'blue'), 1);
  E.endPhase(B);
  const inc = E.endPhase(B).find((e) => e.type === 'income');
  assert.equal(inc.amt, E.ECON.base + E.ECON.village);
  // recruit at the keep once it is free
  const keep = E.keepOf(B, 'blue'), squatter = E.unitAt(B, keep % M.w, (keep / M.w) | 0);
  if (squatter) { squatter.x = 6; squatter.y = 5; }
  assert.ok(E.canRecruit(B, 'blue', 'archer', keep));
  const before = B.gold.blue, n = B.units.length;
  const r = E.apply(B, { kind: 'recruit', cls: 'archer', to: keep });
  assert.equal(r[0].type, 'recruit');
  assert.equal(B.units.length, n + 1);
  assert.equal(B.gold.blue, before - E.CLASSES.archer.cost);
  assert.ok(B.units[n].moved, 'fresh troops wait a phase');
  assert.ok(!E.canRecruit(B, 'blue', 'archer', keep), 'the site is now occupied');
});

test('economy off: no gold changes hands and nobody recruits', () => {
  const B = E.newBattle({ map: 'crownfall', rules: { economy: false } });
  assert.deepEqual(E.recruitSites(B, 'blue'), []);
  assert.ok(!E.endPhase(B).some((e) => e.type === 'income'));
});

test('items: basic kits carry only the class weapon, so old balance holds', () => {
  const B = E.newBattle({ blue: ['duelist'], red: ['warden'] });
  assert.deepEqual(B.units[0].items.map((i) => i.id), ['sword']);
  assert.equal(E.weaponOf(B.units[1]).name, 'Iron Lance');
});

test('items: slayer weapons triple might against their kind', () => {
  const B = E.newBattle({ blue: [{ cls: 'duelist', items: ['armorslayer'] }], red: ['warden'], rules: { triangle: false } });
  const [a, d] = B.units, s = E.strikeStats(B, a, d, '.');
  assert.equal(s.dmg, a.str + E.WEAPONS.armorslayer.mt * 3 - d.def);
  const r = E.newBattle({ blue: [{ cls: 'duelist', items: ['armorslayer'] }], red: ['reaver'], rules: { triangle: false } });
  assert.equal(E.strikeStats(r, r.units[0], r.units[1], '.').dmg, r.units[0].str + E.WEAPONS.armorslayer.mt - r.units[1].def);
});

test('items: magic has its own triangle', () => {
  const B = E.newBattle({ blue: [{ cls: 'arcanist', items: ['tome'] }], red: [{ cls: 'arcanist', items: ['gale'] }] });
  assert.equal(E.triangle(B, B.units[0], B.units[1]), 1);
  assert.equal(E.triangle(B, B.units[1], B.units[0]), -1);
  const C = E.newBattle({ blue: [{ cls: 'arcanist', items: ['thunder'] }], red: [{ cls: 'arcanist', items: ['tome'] }] });
  assert.equal(E.triangle(C, C.units[0], C.units[1]), 1);
});

test('items: attacking with a chosen weapon equips it; thrown weapons reach 2', () => {
  const B = E.newBattle({ blue: [{ cls: 'warden', extra: ['javelin'] }], red: ['archer'] });
  const [a, d] = B.units;
  a.x = d.x - 2; a.y = d.y;
  assert.deepEqual(E.armsFor(B, a, 2), [1]);
  B.dice = Array(12).fill(0.99);
  const ev = E.apply(B, { uid: a.id, to: a.y * B.M.w + a.x, kind: 'attack', target: d.id, weapon: 1 });
  assert.equal(E.weaponOf(a).name, 'Javelin');
  assert.ok(ev.some((e) => e.type === 'equip'));
});

test('items: a vulnerary heals 10, spends a use and the action', () => {
  const B = E.newBattle({ blue: [{ cls: 'reaver', extra: ['vulnerary'] }], red: ['archer'] });
  const u = B.units[0];
  u.hp = 5;
  const ev = E.apply(B, { uid: u.id, to: u.y * B.M.w + u.x, kind: 'item', item: 1 });
  assert.equal(u.hp, 15);
  assert.equal(u.items[1].uses, 2);
  assert.ok(u.moved && ev[0].type === 'item');
});

test('items: the AI drinks when wounded and nothing is in reach', () => {
  const B = E.newBattle({ blue: [{ cls: 'reaver', extra: ['vulnerary'] }], red: ['archer'] });
  B.units[0].hp = 6;
  const a = E.aiAction(B, E.POLICIES.tactician);
  assert.equal(a.kind, 'item');
});

test('scenario: only the listed sides may seize, and time can be a win', () => {
  const B = E.newBattle({ blue: ['rider'], red: ['warden'], rules: { seize: 1, commander: false, turnLimit: 1 }, scenario: { seizers: ['blue'], timeWin: 'blue' } });
  const foe = B.units[1];
  assert.equal(E.canSeize(B, foe), false);
  assert.equal(E.canSeize(B, B.units[0]), true);
  E.endPhase(B); E.endPhase(B);
  assert.equal(B.over, 'blue');
  assert.equal(B.reason, 'survive');
});

test('scenario: a village visit hands over its item once, to blue only', () => {
  const B = E.newBattle({ blue: ['duelist'], red: ['archer'], scenario: { visits: [{ at: [0, 0], item: 'killing', text: 'hi' }] } });
  const u = B.units[0];
  u.x = 1; u.y = 0;
  const ev = E.apply(B, { uid: u.id, to: 0, kind: 'wait' });
  assert.ok(ev.some((e) => e.type === 'visit' && e.item === 'killing'));
  assert.ok(u.items.some((i) => i.id === 'killing'));
  assert.equal(Object.keys(B.visits).length, 0);
});

test('scenario: reinforcements arrive on their turn and wait a phase', () => {
  const B = E.newBattle({ blue: ['duelist'], red: ['archer'], scenario: { reinforce: [{ turn: 1, side: 'red', at: [13, 9], units: ['reaver', 'reaver'] }] } });
  const ev = E.endPhase(B);
  assert.equal(ev.filter((e) => e.type === 'arrive').length, 2);
  assert.equal(B.units.length, 4);
  assert.ok(B.units.slice(2).every((u) => u.moved && u.side === 'red'));
});

test('story: every chapter builds, and its visits sit on villages or forts', async () => {
  const { CHAPTERS, CAST } = await import('../rules/campaign.js');
  for (const ch of CHAPTERS) {
    const B = E.newBattle({ map: ch.map, blue: ch.blue.filter((u) => !u.optional), red: ch.red, rules: ch.rules, scenario: ch.scenario });
    assert.ok(B.units[0].name, ch.id);
    for (const it of B.units.flatMap((u) => u.items)) assert.ok(E.itemInfo(it.id), `${ch.id}: unknown item ${it.id}`);
    for (const v of ch.scenario.visits || []) if (v.item) assert.ok(E.itemInfo(v.item), `${ch.id}: unknown item ${v.item}`);
    const talks = ch.red.flatMap((u) => (u.talk ? u.talk.lines : []));
    for (const [w] of [...ch.intro, ...ch.win, ...ch.lose, ...talks]) assert.ok(w === null || CAST[w], `${ch.id}: unknown speaker ${w}`);
    for (const v of ch.scenario.visits || []) assert.ok('vFTC'.includes(B.M.t[v.at[1] * B.M.w + v.at[0]]), `${ch.id} ${v.at}`);
    for (const u of B.units) assert.ok(E.weaponSlots(u).length, `${ch.id} ${u.name || u.cls} has a weapon it can wield`);
    const M = E.buildMap(ch.map);
    assert.ok(ch.blue.length <= M.deploy.blue.length, `${ch.id}: ${ch.blue.length} blue units (optional ones included) for ${M.deploy.blue.length} slots`);
    assert.ok(ch.red.length <= M.deploy.red.length, `${ch.id}: ${ch.red.length} red units for ${M.deploy.red.length} slots`);
    const extra = [...(ch.freed || []), ...(ch.epilogue || []), ...(ch.ending ? ch.ending.options.flatMap((o) => o.lines) : [])];
    for (const [w] of extra) assert.ok(w === null || CAST[w], `${ch.id}: unknown speaker ${w}`);
    for (const sh of ch.scenario.shifts || []) for (const [x, y] of sh.tiles) assert.equal(M.t[y * M.w + x], '#', `${ch.id}: shift tile ${x},${y} starts as a wall`);
  }
});

test('act III: a prisoner in chains waits, is left alone, and an ally frees her', () => {
  const B = E.newBattle({ blue: ['duelist', { cls: 'arcanist', name: 'S', bound: true }], red: ['reaver'] });
  const [a, sP, foe] = B.units;
  assert.ok(sP.moved && sP.bound);
  E.endPhase(B); E.endPhase(B);
  assert.ok(sP.moved, 'still in chains next turn');
  foe.x = sP.x + 1; foe.y = sP.y; B.side = 'red'; for (const v of B.units) v.moved = v.bound;
  assert.notEqual(E.aiAction(B, E.POLICIES.tactician).target, sP.id, 'her captors leave her be');
  B.side = 'blue';
  a.x = sP.x - 1; a.y = sP.y;
  const ev = E.apply(B, { uid: a.id, to: a.y * B.M.w + a.x, kind: 'wait' });
  assert.ok(ev.some((e) => e.type === 'free' && e.dst === sP.id));
  assert.ok(!sP.bound && !sP.moved);
});

test('act III: walls shift open on their turn; the starlight heals the regalia and burns the rest', () => {
  const B = E.newBattle({ blue: [{ cls: 'duelist', items: ['sword', 'ring'] }, 'reaver'], red: ['archer'], rules: { turnLimit: 10 }, scenario: { shifts: [{ turn: 2, tiles: [[5, 5]], to: 'o' }], star: { axis: 'y', from: 0, to: 9, width: 3 } } });
  const [r, plain] = B.units;
  E.endPhase(B);
  const ev = E.endPhase(B);
  assert.equal(B.turn, 2);
  assert.ok(ev.some((e) => e.type === 'shift'));
  assert.equal(E.tileAt(B, 5, 5), 'o');
  const [, lo, hi] = E.starBand(B);
  r.y = lo; plain.y = hi; r.hp = 5; plain.hp = plain.maxhp; r.x = 0; plain.x = 1;
  E.endPhase(B); const ev2 = E.endPhase(B);
  assert.ok(E.inStar(B, plain.x, plain.y) === false || ev2.some((e) => e.type === 'scorch' && e.uid === plain.id));
});

test('act III: the crown steadies the hand, the Refusal cuts kings, depth strengthens the sceptre', () => {
  const B = E.newBattle({ blue: [{ cls: 'duelist', items: ['sword', 'crown'] }], red: ['reaver'] });
  const [a, d] = B.units;
  const C = E.newBattle({ blue: [{ cls: 'duelist', items: ['sword'] }], red: ['reaver'] });
  assert.equal(E.strikeStats(B, a, d, '.').hit, Math.min(100, E.strikeStats(C, C.units[0], C.units[1], '.').hit + 10));
  const K = E.newBattle({ blue: [{ cls: 'duelist', items: ['refusal'] }], red: [{ cls: 'warden', boss: true }, 'warden'], rules: { triangle: false, commander: false } });
  const [k, boss, grunt] = K.units;
  assert.ok(E.effective(k, boss) && !E.effective(k, grunt));
  const strong = { cls: 'reaver', boost: { str: 30 } }, bearer = { cls: 'warden', items: ['lance', 'sceptre'] };
  const dmgAt = (depth) => { const D = E.newBattle({ blue: [strong], red: [bearer], scenario: { depth } }); return E.strikeStats(D, D.units[0], D.units[1], '.').dmg; };
  assert.equal(dmgAt(0) - dmgAt(3), 3);
});

test('talk: the named unit turns a waiting foe; the AI walks over to do it', () => {
  const B = E.newBattle({ blue: [{ cls: 'rider', name: 'Garran' }], red: ['archer', { cls: 'warden', name: 'Ysolde', talk: { by: 'Garran' } }] });
  const [g, , y] = B.units;
  g.x = y.x - 1; g.y = y.y;
  const ev = E.apply(B, { uid: g.id, to: g.y * B.M.w + g.x, kind: 'talk', target: y.id });
  assert.equal(ev.at(-1).type, 'talk');
  assert.equal(y.side, 'blue');
  const C = E.newBattle({ blue: [{ cls: 'rider', name: 'Garran' }], red: ['archer', { cls: 'warden', name: 'Ysolde', talk: { by: 'Garran' } }] });
  C.units[0].x = C.units[2].x - 3; C.units[0].y = C.units[2].y;
  assert.equal(E.aiAction(C, E.POLICIES.tactician).kind, 'talk');
});

test('a wounded foe waiting to be talked to keeps its wounds while its talker can reach it', () => {
  const mk = () => E.newBattle({ blue: [{ cls: 'duelist', name: 'Wren' }], red: [{ cls: 'arcanist', name: 'Seraphine', items: ['tome', 'elixir'], stay: true, talk: { by: 'Wren', wounded: true } }] });
  const B = mk(), [w, s] = B.units;
  s.hp = Math.floor(s.maxhp / 3); B.side = 'red';
  w.x = s.x - 3; w.y = s.y; // close enough to reach her next phase
  assert.ok(E.waitingToTalk(B, s));
  assert.notEqual((E.aiAction(B, E.POLICIES.tactician) || {}).kind, 'item');
  const C = mk(), [w2, s2] = C.units;
  s2.hp = Math.floor(s2.maxhp / 3); C.side = 'red';
  w2.x = 0; w2.y = 0; s2.x = C.M.w - 1; s2.y = C.M.h - 1; // far off: she drinks
  assert.ok(!E.waitingToTalk(C, s2));
  assert.equal(E.aiAction(C, E.POLICIES.tactician).kind, 'item');
});

test('promotions bring a signature: marksman and magister reach further, a hierarch heals from two tiles', () => {
  const B = E.newBattle({ blue: ['archer', 'marksman', 'arcanist', 'magister', 'mender', 'hierarch', 'duelist'], red: ['duelist'] });
  const [ar, mk, ac, mg, me, hi, ally] = B.units;
  assert.deepEqual(E.rangeOf(B, ar), [2, 2]); assert.deepEqual(E.rangeOf(B, mk), [2, 3]);
  assert.deepEqual(E.rangeOf(B, ac), [1, 2]); assert.deepEqual(E.rangeOf(B, mg), [1, 3]);
  ally.x = 5; ally.y = 5;
  assert.ok(!E.canMend(me, ally, 5, 7)); assert.ok(E.canMend(hi, ally, 5, 7)); assert.ok(!E.canMend(hi, ally, 5, 8));
  for (const c of E.PROMOTED_IDS) assert.ok(E.CLASSES[c].feat, `${c} has no feat`);
});

test('relics: Veyrian Mercy never kills; the sceptre and the Seal harden their bearers', () => {
  const B = E.newBattle({ blue: [{ cls: 'duelist', items: ['mercy'] }], red: ['archer'] });
  const [a, d] = B.units;
  d.hp = 2; a.x = d.x - 1; a.y = d.y;
  const f = E.forecast(B, a, a.x, a.y, d);
  assert.equal(E.odds(B, f, a.hp, d.hp).kill, 0);
  B.dice = Array(20).fill(0);
  E.apply(B, { uid: a.id, to: a.y * B.M.w + a.x, kind: 'attack', target: d.id });
  assert.equal(d.hp, 1);
  const S = E.newBattle({ blue: ['reaver'], red: [{ cls: 'warden', items: ['lance', 'sceptre'] }] });
  assert.equal(E.strikeStats(S, S.units[0], S.units[1], '.').dmg, E.strikeStats(E.newBattle({ blue: ['reaver'], red: ['warden'] }), S.units[0], { ...S.units[1], items: [{ id: 'lance' }] }, '.').dmg - 3);
});

test('relics: the Hollow Ring heals its bearer each phase', () => {
  const B = E.newBattle({ blue: ['duelist'], red: [{ cls: 'archer', items: ['bow', 'ring'] }], rules: { fortHeal: 0 } });
  const r = B.units[1];
  r.hp = 5;
  E.endPhase(B);
  assert.equal(r.hp, 10);
});

test('levels: fighting earns experience, more for a kill; 100 is a level that raises stats and records the gains', () => {
  const opts = (levels) => ({ blue: [{ cls: 'reaver', boost: { str: 30 } }], red: ['archer', 'archer'], rules: { commander: false }, scenario: { levels, foeLevel: 1 } });
  const B = E.newBattle(opts(true));
  const [a, d] = B.units;
  a.x = d.x - 1; a.y = d.y;
  B.dice = Array(20).fill(0);
  const ev = E.apply(B, { uid: a.id, to: a.y * B.M.w + a.x, kind: 'attack', target: d.id });
  const xp = ev.find((e) => e.type === 'xp');
  assert.ok(d.dead && xp && xp.amt === E.xpFor({ level: 1 }, { level: 1 }, 1, true));
  a.xp = 95;
  const before = { ...a };
  const lv = E.gainXp(B, a, 10).find((e) => e.type === 'level');
  assert.equal(a.level, 2);
  assert.equal(a.xp, 5);
  for (const k of E.STATS) assert.equal((k === 'hp' ? a.maxhp - before.maxhp : a[k] - before[k]), lv.gains[k] || 0);
  assert.deepEqual(a.gains, lv.gains);
  const C = E.newBattle(opts(false));
  assert.equal(E.gainXp(C, C.units[0], 50).length, 0, 'skirmishes and the Lab earn nothing');
  assert.equal(E.gainXp(B, B.units[2], 50).length, 0, 'red earns nothing');
});

test('levels: enemies take the chapter level, bosses a few more; a stronger foe is worth more', () => {
  const B = E.newBattle({ blue: ['duelist'], red: [{ cls: 'warden', boss: true }, 'archer'], scenario: { levels: true, foeLevel: 6 } });
  assert.deepEqual([B.units[0].level, B.units[1].level, B.units[2].level], [1, 9, 6]);
  assert.ok(E.xpFor({ level: 1 }, { level: 6 }, 5, false) > E.xpFor({ level: 6 }, { level: 1 }, 5, false));
});

test('levels: a veteran keeps what it earned; the growth between acts is a floor', () => {
  const spec = { cls: 'duelist', boost: { hp: 6, str: 3 }, actGrowth: { hp: 4, str: 2 } };
  // earned less than the act assumes: topped up to the act's total
  assert.deepEqual(E.veteran(spec, { gains: { hp: 1 }, level: 3, xp: 40 }).boost, { hp: 6, str: 3 });
  // earned more: the unit's own growth replaces the act's
  const v = E.veteran(spec, { gains: { hp: 9, spd: 4 }, level: 9, xp: 12 });
  assert.deepEqual(v.boost, { hp: 11, str: 1, spd: 4 }, 'earned past the floor: kept where it was earned');
  assert.equal(v.level, 9);
  assert.equal(E.veteran(spec, { items: [] }), spec, 'old saves without gains are left alone');
});

test('promotion: level 10 promotes; the new class adds its stats and movement and widens what can be wielded', () => {
  const B = E.newBattle({ blue: [{ cls: 'warden', level: 9 }], red: ['archer'], scenario: { levels: true } });
  const u = B.units[0], before = { ...u };
  u.xp = 99;
  const ev = E.gainXp(B, u, 5), pr = ev.find((e) => e.type === 'promote');
  assert.ok(pr, 'a promote event follows the level-up');
  assert.equal(u.cls, 'bastion');
  assert.equal(u.mov, before.mov + 1);
  const lv = ev.find((e) => e.type === 'level');
  for (const k of E.STATS) assert.equal(k === 'hp' ? u.maxhp - before.maxhp : u[k] - before[k], (lv.gains[k] || 0) + (pr.gains[k] || 0));
  assert.ok(E.WIELD.bastion.includes('axe'));
  // past 10 there is nothing more to promote to
  u.xp = 99;
  assert.ok(!E.gainXp(B, u, 5).some((e) => e.type === 'promote'));
  assert.equal(E.CLASS_IDS.length, 8, 'promoted classes are never fielded or recruited directly (seven, and the Fenwing since Phase 3)');
  for (const c of E.CLASS_IDS) assert.ok(!E.CLASSES[c].tier);
  for (const c of E.CLASS_IDS) assert.equal(E.baseClass(E.PROMOTE[c]), c);
});

test('promotion: a unit that starts a story battle at level 10 or more is already promoted, on either side; skirmishes never promote', () => {
  const B = E.newBattle({ blue: [{ cls: 'rider', level: 12 }, { cls: 'mender', level: 4 }], red: ['reaver', 'archer'], scenario: { levels: true, foeLevel: 10 } });
  assert.deepEqual(B.units.map((u) => u.cls), ['paladin', 'mender', 'ravager', 'marksman']);
  assert.equal(B.units[0].mov, E.CLASSES.paladin.mov);
  const C = E.newBattle({ blue: [{ cls: 'rider', level: 12 }], red: ['reaver'] });
  assert.equal(C.units[0].cls, 'rider');
});

test('tiers: random armies, lab runs and duels can draw promoted classes; a fielded promoted class takes its base kit', () => {
  const rng = E.makeRng(5);
  assert.ok(E.randomArmy(rng, 40).every((c) => E.CLASS_IDS.includes(c)), 'base by default');
  assert.ok(E.randomArmy(rng, 40, 'promoted').every((c) => E.PROMOTED_IDS.includes(c)));
  const mixed = E.randomArmy(rng, 80, 'mixed');
  assert.ok(mixed.some((c) => E.CLASS_IDS.includes(c)) && mixed.some((c) => E.PROMOTED_IDS.includes(c)));
  const [r] = E.simulatePair({ seed: 3, tier: 'promoted' });
  assert.ok(r.units.every((u) => E.PROMOTED_IDS.includes(u.cls)));
  assert.ok(E.summarize([r]).classes[r.units[0].cls]);
  assert.ok(E.duels({}, 5, 1, 'promoted').ids.includes('blademaster'));
  const B = E.newBattle({ blue: ['blademaster'], red: ['bastion'], rules: { kits: 'full' } });
  assert.deepEqual(B.units[0].items.map((i) => i.id), ['sword', ...E.KITS.full.duelist]);
  assert.equal(B.units[1].mov, E.CLASSES.bastion.mov);
});

test('fog: a side sees only within its units\' sight; forests hide all but neighbours; fighting gives a unit away', () => {
  const B = E.newBattle({ blue: ['duelist'], red: ['archer'], rules: { fog: true, commander: false } });
  const [u, e] = B.units, w = B.M.w, open = (x, y) => '.'.includes(E.tileAt(B, x, y));
  u.x = 1; u.y = 4; e.x = 12; e.y = 5;
  assert.equal(E.seenBy(B, 'blue', e), false, 'too far to see');
  const V = E.view(B, 'blue');
  assert.ok(V.units[1].dead && V.units[1].hidden && !e.dead, 'the view leaves it out; the battle does not');
  assert.equal(E.view(E.newBattle({ blue: ['duelist'], red: ['archer'] }), 'blue').units[1].hidden, undefined, 'no fog, no hiding');
  // three tiles off on open ground: seen
  for (let x = 0; x < w; x++) for (let y = 0; y < B.M.h; y++) if (E.manhattan(x, y, u.x, u.y) === 3 && open(x, y) && e.x === 12) { e.x = x; e.y = y; }
  assert.ok(E.seenBy(B, 'blue', e));
  // in a forest two tiles off: hidden; next door: seen
  let spot = null;
  for (let i = 0; i < B.M.t.length && !spot; i++) {
    if (B.M.t[i] !== 'f') continue;
    const x = i % w, y = (i / w) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!spot && x + 2 * dx >= 0 && x + 2 * dx < w && y + 2 * dy >= 0 && y + 2 * dy < B.M.h && open(x + dx, y + dy) && open(x + 2 * dx, y + 2 * dy)) spot = { x, y, dx, dy };
  }
  assert.ok(spot, 'the ford map has a forest by open ground');
  Object.assign(e, { x: spot.x, y: spot.y }); Object.assign(u, { x: spot.x + 2 * spot.dx, y: spot.y + 2 * spot.dy });
  assert.equal(E.seenBy(B, 'blue', e), false, 'hidden in the trees');
  // walking into it is an ambush: the move stops short and ends the unit's action
  const ev = E.apply(B, { uid: 0, to: spot.y * w + spot.x, kind: 'attack', target: 1 });
  const am = ev.find((x) => x.type === 'ambush');
  assert.ok(am && am.by === 1);
  assert.ok(!ev.some((x) => x.type === 'strike'), 'no attack after an ambush');
  assert.ok(u.moved && !(u.x === e.x && u.y === e.y));
  assert.ok(e.exposed && E.seenBy(B, 'blue', e), 'the ambusher is revealed');
  E.endPhase(B); // red moves again: back into the fog
  assert.equal(e.exposed, false);
  assert.ok(E.seenBy(B, 'blue', e), 'now next door: seen anyway');
});

test('fog: the AI plans only from what its side sees', () => {
  const B = E.newBattle({ blue: ['duelist', 'warden'], red: ['archer'], rules: { fog: true, commander: false }, first: 'red' });
  const [a, b, e] = B.units;
  a.x = 1; a.y = 4; b.x = 1; b.y = 5; e.x = 12; e.y = 5;
  for (let k = 0; k < 3; k++) { const act = E.aiAction(B, E.POLICIES.tactician); if (!act) break; assert.notEqual(act.kind, 'attack', 'nothing in sight to attack'); E.apply(B, act); }
  const r = E.simulatePair({ seed: 2, rules: { fog: true } });
  assert.ok(r.every((x) => x.winner), 'fogged AI battles still finish');
});

test('fog: an AI that fears unseen ground and remembers lost foes beats one that marches blind', () => {
  const P = E.POLICIES;
  P.blindTest = { ...P.tactician, dark: 0 };
  try {
    const recs = [];
    for (let g = 1; g <= 30; g++) recs.push(...E.simulatePair({ seed: g, policies: ['tactician', 'blindTest'], rules: { fog: true } }));
    assert.ok(E.summarize(recs).aWin > 0.6, 'the careful army wins most fogged battles');
  } finally { delete P.blindTest; }
  // a foe seen and then lost still counts as a threat from where it was last seen
  const B = E.newBattle({ blue: ['duelist'], red: ['reaver'], rules: { fog: true, commander: false } });
  const [u, e] = B.units;
  u.x = 1; u.y = 4; e.x = 3; e.y = 4;
  E.view(B, 'blue'); // seen once
  e.x = 12; e.y = 5; u.x = 0; u.y = 0; // both move on: the foe into the dark, the scout out of sight of where it stood
  const V = E.view(B, 'blue');
  assert.ok(V.rumors.some((r) => r.id === e.id && r.x === 3 && r.y === 4));
  u.x = 1; u.y = 4; // back in sight of the spot, and it's empty: the rumour is dropped
  assert.ok(!E.view(B, 'blue').rumors.some((r) => r.id === e.id));
  u.x = 0; u.y = 0;
  assert.ok(!E.view(B, 'blue').rumors.some((r) => r.id === e.id), 'and forgotten, not just set aside');
});

test('scouting: a torch adds sight and shows its bearer, and burns out; a spyglass is passive; a flare lights ground toward the enemy keep', () => {
  const B = E.newBattle({ blue: [{ cls: 'duelist', items: ['sword', 'torch', 'spyglass', 'flare'] }], red: ['reaver'], rules: { fog: true, commander: false } });
  const [u, e] = B.units;
  u.x = 1; u.y = 4; e.x = 12; e.y = 5;
  assert.equal(E.sightOf(B, u), 5, 'a duelist sees 3, +2 with a spyglass');
  assert.deepEqual(E.itemSlots(u).map((k) => u.items[k].id), ['torch', 'flare'], 'the spyglass is never "used"');
  assert.equal(E.seenBy(B, 'red', u), false);
  const ev = E.apply(B, { uid: 0, to: u.y * B.M.w + u.x, kind: 'item', item: 1 });
  assert.ok(ev.some((x) => x.type === 'item' && x.torch));
  assert.equal(E.sightOf(B, u), 8);
  assert.ok(E.seenBy(B, 'red', u), 'a torch can be seen from anywhere');
  for (let k = 0; k < 2; k++) E.endPhase(B);
  assert.ok(E.isLit(B, u), 'still burning through your next phase');
  E.endPhase(B);
  assert.ok(!E.isLit(B, u) && E.sightOf(B, u) === 5, 'then out');
  // the flare bursts six steps toward the enemy keep and lights four tiles round it, for both sides
  const C = E.newBattle({ blue: [{ cls: 'arcanist', items: ['tome', 'flare'] }], red: ['reaver'], rules: { fog: true, commander: false } });
  const [a, r] = C.units;
  a.x = 1; a.y = 4;
  const p = E.flarePoint(C, a), [kx, ky] = C.M.keeps.red;
  assert.equal(E.manhattan(a.x, a.y, p.x, p.y), 6);
  assert.ok(E.manhattan(p.x, p.y, kx, ky) < E.manhattan(a.x, a.y, kx, ky), 'toward the enemy keep');
  r.x = p.x; r.y = p.y;
  if (E.tileAt(C, r.x, r.y) === 'f') r.x += 1;
  assert.equal(E.seenBy(C, 'blue', r), false);
  E.apply(C, { uid: 0, to: a.y * C.M.w + a.x, kind: 'item', item: 1 });
  assert.ok(E.seenBy(C, 'blue', r), 'lit by the flare');
  assert.ok(E.sightMask(C, 'red')[p.y * C.M.w + p.x], 'the enemy sees by it too');
  for (let k = 0; k < 3; k++) E.endPhase(C);
  assert.equal((C.flares || []).length, 0, 'burnt out after your next phase');
});

test('a visit or a foe won over by talk can change the ground', () => {
  // a sluice at a door: the first blue unit there drains the water beside it
  const B = E.newBattle({ blue: ['duelist'], red: ['reaver'], rules: { commander: false },
    scenario: { visits: [{ at: [1, 4], title: 'The sluice', text: 'You open it.', shift: { id: 'sluice', tiles: [[2, 4]], to: 's', note: 'drained' } }] } });
  const [u, e] = B.units;
  u.x = 0; u.y = 4; e.x = 12; e.y = 5;
  const ev = E.apply(B, { uid: 0, to: 4 * B.M.w + 1, kind: 'wait' });
  const sh = ev.find((x) => x.type === 'shift');
  assert.ok(sh && sh.id === 'sluice', 'the visit makes its shift, with its id');
  assert.equal(E.tileAt(B, 2, 4), 's');
  // a foe whose talk carries a shift opens it as it comes over
  const C = E.newBattle({ blue: [{ cls: 'duelist', name: 'Tam' }], red: ['reaver', { cls: 'duelist', talk: { by: 'Tam', shift: { id: 'gate', tiles: [[5, 5]], to: '=' } } }], rules: { commander: false } });
  const [a, , t] = C.units;
  a.x = 3; a.y = 2; t.x = 4; t.y = 2;
  const ev2 = E.apply(C, { uid: a.id, to: 2 * C.M.w + 3, kind: 'talk', target: t.id });
  assert.equal(t.side, 'blue');
  assert.ok(ev2.some((x) => x.type === 'shift' && x.id === 'gate'));
  assert.equal(E.tileAt(C, 5, 5), '=');
});

test('levels: promoteAt lets the story own promotion; by default a level-10 unit promotes on its own', () => {
  const auto = E.newBattle({ blue: [{ cls: 'warden', level: 10 }], red: ['archer'], scenario: { levels: true } });
  assert.ok(E.CLASSES[auto.units[0].cls].tier, 'promoted at the default level');
  const held = E.newBattle({ blue: [{ cls: 'warden', level: 10 }], red: ['archer'], scenario: { levels: true, promoteAt: Infinity } });
  const u = held.units[0];
  assert.equal(u.cls, 'warden', 'not promoted when the story holds it');
  u.level = 12; u.xp = 99;
  const ev = E.gainXp(held, u, 5);
  assert.equal(u.level, 13); assert.equal(u.cls, 'warden');
  assert.ok(!ev.some((e) => e.type === 'promote'), 'levelling never promotes when promoteAt is Infinity');
});
