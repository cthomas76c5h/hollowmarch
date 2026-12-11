// The people of Hollowmarch (DIRECTION.md, "Prose first"; docs/PROSE_DRAFTS.md): the director's five prose passages and
// fifteen scenes, adapted. Each plays where it was put, fits one page a line, and Wren never calls Garran "father"
// before the spring (endings.js, protected).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS } from '../rules/campaign.js';
globalThis.window = globalThis.window || {};
window.HM = window.HM || { units: {}, tiles: {} };
window.HM.Pix = window.HM.Pix || class {};
window.HM.check = window.HM.check || ((n, rows) => rows);
const CO = await import('../company.js');
const { ROOMS } = await import('../rooms.js');
const HF = await import('../hollowfolk.js');
const LH = await import('../lockhouse.js');
const EX = await import('../exile.js');
const SH = await import('../shaft.js');
const CL = await import('../cityleft.js');
const EN = await import('../endings.js');
const { placeLines } = await import('../march.js');

const fits = (lines) => lines.filter(Boolean).forEach(([, l]) => assert.ok(typeof l === 'string' && l.length <= 115, l));
const noFather = (lines) => lines.filter(Boolean).forEach(([who, l]) => assert.ok(who !== 'wren' || !/father/i.test(l), l));
const check = (lines) => { assert.ok(lines.length); fits(lines); noFather(lines); return lines; };
const camp = (o = {}) => ({ flags: { smoke: 1, greywater: 1 }, roster: {}, found: {}, record: {}, joined: {}, talks: {}, bands: {}, ...o });
const LAST = { firsts: [], closeCalls: [], healedLow: [], fell: [], razed: 0, won: true };
const talk = (sv, id) => CO.available({ chron: { firsts: {}, healedLow: {}, fell: {}, streak: 0, battles: 1, last: LAST }, ...sv }).find((t) => t.id === id);
const room = (sv, w) => ({ save: sv, found: sv.found, flags: sv.flags, w: new Set(w), s: 0, fate: () => null });

test('the road: riding, the stew and the bread are heard at camp, once the company is on the road', () => {
  for (const id of ['ride', 'corlis-stew', 'bread']) check(talk(camp(), id).lines);
  assert.ok(!talk(camp({ flags: {} }), 'bread'), 'not before the fords');
  assert.ok(!talk(camp({ flags: { smoke: 1 } }), 'corlis-stew'), 'no Corlis before Greywater');
  const bread = talk(camp(), 'bread').lines;
  assert.ok(bread.some(([w, l]) => w === 'garran' && l === 'Pass the bread.'));
});

test('the sisters: after the square, with cheese, and a laugh only if Garran is there to snore', () => {
  assert.ok(!talk(camp(), 'sisters'));
  const t = check(talk(camp({ flags: { smoke: 1, greywater: 1, crownfall: 1, square: 1 } }), 'sisters').lines);
  assert.ok(t.some(([, l]) => /cheese/.test(l)) && t.some(([, l]) => /ugly laugh/.test(l)));
  const gone = camp({ flags: { smoke: 1, greywater: 1, crownfall: 1, square: 1 }, roster: { 'Princess Seraphine': { fallen: 1 } } });
  assert.ok(!talk(gone, 'sisters'), 'not if she is gone');
});

test('Ysolde and Corlis: unresolved, and much later, a watch taken', () => {
  const sv = camp({ flags: { smoke: 1, greywater: 1, crownfall: 1 }, joined: { 'Dame Ysolde Marr': 1 } });
  check(talk(sv, 'ysolde-corlis').lines);
  assert.ok(!talk(sv, 'ysolde-watch'));
  sv.talks['ysolde-corlis'] = 1; sv.flags.exile = 1;
  const w = check(talk(sv, 'ysolde-watch').lines);
  assert.ok(!w.some(([, l]) => /Lasker|sorry/i.test(l)), 'nobody apologises');
  check(talk(camp({ joined: { Rook: 1 } }), 'rook-stone').lines);
});

test('the umbrella drips only for whoever bought it, at a camp that can come (not after the square: none does)', () => {
  assert.ok(!talk(camp(), 'umbrella'));
  check(talk(camp({ found: { umbrella: 1 }, joined: { Rook: 1 } }), 'umbrella').lines);
});

test("Garran's step on the last night: the clasp, mended badly", () => {
  const n = ROOMS.hollowmarch.npcs.find((x) => x.id === 'garran-home');
  const sv = camp({ flags: { smoke: 1, greywater: 1, crownfall: 1 } });
  const lines = check(n.lines({ ...room(sv, ['wren', 'garran']), s: 3 }));
  assert.ok(lines.some(([, l]) => l === 'You fell through the washing.'));
});

test('the garden is shut on Tuesdays until someone brings the lock-house wheel', () => {
  const g = ROOMS.city.npcs.find((x) => x.id === 'gardener');
  const sv = camp({ packs: [] }), c = room(sv, ['wren', 'garran', 'tamsin']);
  assert.ok(check(g.lines(c)).some(([, l]) => l === '"Tuesday."'));
  g.after(c, null); assert.ok(!sv.found.garden, 'no wheel, no garden');
  const niche = LH.ROOM.things.find((t) => t.id === 'niche');
  check(niche.lines(c)); niche.after(c);
  assert.ok(sv.packs.some((i) => i.id === 'daywheel'));
  assert.ok(g.lines(c).some(([, l]) => /Wednesday/.test(l)));
  const grid = Array.from({ length: 20 }, () => Array(28).fill('.'));
  g.after(c, { grid }); assert.ok(sv.found.garden && grid[16][16] === 'd' && !sv.packs.some((i) => i.id === 'daywheel'));
  const shed = ROOMS.city.things.find((t) => t.id === 'shed');
  check(shed.lines(c)); shed.after(c); shed.after(c);
  assert.equal(sv.packs.filter((i) => i.id === 'elixir').length, 1, 'the gift is given once');
});

test("Tamsin's wheel needs Tamsin and Garran both", () => {
  const ch = LH.ROOM.things.find((t) => t.id === 'channel');
  const sv = camp();
  assert.equal(ch.lines(room(sv, ['wren', 'garran'])).length, 1);
  check(ch.lines(room(sv, ['wren', 'garran', 'tamsin'])));
});

test('the forty-seventh village: the pot, the book, and the pedlar; the silver knots stay unexplained', () => {
  const sv = camp({ flags: {}, coin: 40 }), c = room(sv, ['wren', 'garran']);
  const eldest = HF.ROOM.npcs.find((n) => n.id === 'eldest');
  const lines = check(eldest.lines(c));
  assert.ok(lines.some(([, l]) => /pot/.test(l)) && !lines.some(([, l]) => /silver|seventeen/i.test(l)));
  eldest.after(c); sv.flags.hollowwood = 1; sv.found.hw = { counted: 'saved' };
  assert.ok(eldest.lines(c).some(([, l]) => /carrying a pot/.test(l)));
  delete sv.flags.hollowwood;
  const p = HF.ROOM.npcs.find((n) => n.id === 'pedlar');
  check(p.lines(c));
  const I = { say() {} }; p.after(c, I);
  I.menu.items.find(([t]) => /umbrella/.test(t))[1]();
  assert.ok(sv.found.umbrella && sv.coin === 10 && sv.packs.some((i) => i.id === 'umbrella'));
});

test('Thale and Garran: the evening, poor wine, only if Garran came', () => {
  const sv = camp();
  assert.deepEqual(EX.evening({ save: sv, w: new Set(['wren']) }), []);
  const ev = check(EX.evening({ save: sv, w: new Set(['wren', 'garran', 'corlis']) }));
  assert.ok(ev.some(([, l]) => /Corlis has said/.test(l)) && !ev.some(([, l]) => /Edric/.test(l)), 'Edric is the cellars\' to find');
});

test('the march: Maud and the blankets, the Veyrian priest, the girl and her Thursdays', () => {
  const two = camp();
  check(placeLines('hollowmarch', two).lines.filter(([w]) => w === 'maud' || w === 'wren'));
  assert.ok(placeLines('hollowmarch', two).lines.some(([, l]) => /blankets/.test(l)));
  assert.ok(placeLines('shrine-hill', two).lines.some(([w]) => w === 'the priest'));
  assert.ok(!placeLines('shrine-hill', camp({ flags: {} })).lines.some(([w]) => w === 'the priest'));
  assert.ok(placeLines('hamlet-east', two).lines.some(([, l]) => /Thursdays/.test(l)));
  const sv = { flags: { ending: 'queen' }, found: { thursdays: 1 }, joined: {}, roster: {} };
  assert.ok(EN.springIntro(sv).some(([, l]) => /Thursdays/.test(l)));
  assert.ok(!EN.springIntro({ ...sv, flags: { ending: 'sister' } }).some(([, l]) => /Thursdays/.test(l)));
});

test('the sixth bowl, and Maud says leave it', () => {
  const laid = CL.ROOM.things.find((t) => t.id === 'laid');
  assert.ok(check(laid.lines(room(camp(), ['wren', 'maud']))).some(([, l]) => l === 'Leave it.'));
});

test("Morvane's argument at the floor of the shaft: he wins a part of it, and puts his coat back on", async () => {
  const ch = CHAPTERS.find((c) => c.id === 'shaft');
  const d = SH.dress(ch, { flags: { hollowway: 1, harbour: 1 }, found: {}, joined: {}, roster: {}, bands: {}, leverage: {}, record: {}, packs: [] });
  check(d.intro);
  assert.ok(!d.intro.some(([, l]) => /snares/.test(l)), 'the snares were cut after the blind reads');
  assert.ok(/starts across the floor/.test(d.intro[d.intro.length - 1][1]), 'the light moves last');
  assert.ok(d.intro.some(([, l]) => l === 'What happens to them now?'));
  // the fourth pass: he has lived through history instead of explaining it; the coat stays
  assert.ok(d.intro.some(([, l]) => /baker/.test(l)) && d.intro.some(([, l]) => l === 'Which ones?'));
  assert.ok(!d.intro.some(([, l]) => /tenderly about freedom|nothing burns/.test(l)), 'the aphorisms stay cut');
  assert.ok(d.intro.some(([, l]) => /puts it on/.test(l)));
  // the fourth blind read: what he wants, said plainly; no villain boilerplate; one "frightened", at the council
  assert.ok(d.intro.some(([, l]) => /You, or your sister/.test(l)) && d.intro.some(([, l]) => /Let it ask one thing\. Peace/.test(l)));
  const src = (await import('node:fs')).readFileSync(new URL('../shaft.js', import.meta.url), 'utf8');
  assert.ok(!/ready for this a long time|answer afraid/.test(src + JSON.stringify(d.intro)));
});

test('the descent: one ordinary moment each for Seraphine, Tamsin, Corlis and Merrin, only if they are there', async () => {
  const BC = (await import('../beforecrown.js')).ROOM;
  const ctx = (flags, joined, w = ['wren', 'garran', 'maud', 'ansel', 'tamsin', 'corlis']) => { const save = { flags, found: {}, joined, roster: {}, record: {}, packs: [] };
    return { w: new Set(w), save, found: save.found, flags: save.flags }; };
  const say = (c, id) => BC.things.find((t) => t.id === id).lines(c).filter(Boolean);
  const full = ctx({ square: 1 }, { Rook: 1, 'Master Merrin Lisle': 1 });
  assert.ok(say(full, 'benches').some(([, l]) => /boots up/.test(l)), 'Seraphine');
  assert.ok(say(full, 'well').some(([, l]) => l === 'Falling in.'), 'Tamsin');
  assert.ok(say(full, 'moulds').some(([w]) => w === 'corlis'), 'Corlis');
  assert.ok(say(full, 'tree').some(([w]) => w === 'merrin'), 'Merrin');
  for (const id of ['benches', 'well', 'moulds', 'tree']) check(say(full, id));
  const thin = ctx({}, {}, ['wren', 'garran']);
  assert.ok(!['benches', 'well', 'moulds', 'tree'].some((id) => say(thin, id).some(([w, l]) => ['seraphine', 'tamsin', 'corlis', 'merrin'].includes(w) || /Seraphine|Tamsin|Merrin/.test(l))));
});

test("Seraphine's middle: three small moments in the City That Left, only with her there", async () => {
  const CITY = (await import('../cityleft.js')).ROOM;
  const ctx = (flags, extra = {}) => { const save = { flags, found: {}, joined: { Rook: 1 }, roster: {}, bands: {}, leverage: {}, record: {}, ...extra };
    return { w: new Set(['wren', 'garran', 'maud', 'ansel']), save, found: save.found, flags: save.flags }; };
  const say = (c, id) => CITY.things.find((t) => t.id === id).lines(c).filter(Boolean);
  const here = ctx({ square: 1, citythatleft: true }), away = ctx({ citythatleft: true });
  assert.ok(say(here, 'child').some(([w]) => w === 'seraphine'), 'something ordinary, nothing to tell');
  assert.ok(say(here, 'gate').some(([, l]) => /quartermaster/.test(l)), 'wrong about Maud');
  assert.ok(CITY.farewell(here).lines.some(([, l]) => /isn't hungry/.test(l)), 'the cheese, unnoticed');
  for (const id of ['child', 'gate']) assert.ok(!say(away, id).some(([w]) => w === 'seraphine'), id);
  assert.ok(!CITY.farewell(away).lines.some(([, l]) => /cheese/.test(l)));
  const fell = ctx({ square: 1, citythatleft: true }, { roster: { 'Princess Seraphine': { fallen: 1 } } });
  assert.ok(!say(fell, 'child').some(([w]) => w === 'seraphine'), 'not after she falls');
  for (const id of ['child', 'gate']) check(say(here, id)); check(CITY.farewell(here).lines);
});

test('more joy in Acts II and III: the pot drum, knucklebones, the haircut', async () => {
  const night = EX.ROOM.farewell({ w: new Set(['wren', 'garran', 'maud']), save: { flags: {}, found: {} }, flags: {}, found: {} });
  check(night.lines); assert.ok(night.lines.some(([w]) => w === 'oswin') && night.lines.some(([, l]) => /goat/.test(l)), 'the pot drum, at the ferry-house');
  assert.ok(!talk(camp(), 'pot-drum'), 'no longer a camp talk');
  check(talk(camp({ flags: { smoke: 1, greywater: 1, crownfall: 1 } }), 'knucklebones').lines);
  const order = CO.available(camp({ flags: { smoke: 1, greywater: 1, crownfall: 1 }, chron: { firsts: {}, healedLow: {}, fell: {}, streak: 0, battles: 1, last: LAST } })).map((t) => t.id);
  for (const id of ['knucklebones']) assert.ok(order.indexOf(id) > order.indexOf('heir'), `${id} waits for the major talks`);
  const CAP = (await import('../capital.js')).ROOM, arrive = (w) => CAP.intro({ w: new Set(w), found: {}, flags: {}, save: {} });
  const cut = check(arrive(['wren', 'garran', 'maud', 'ansel', 'tamsin']));
  assert.ok(cut.some(([, l]) => /cut everybody's hair/.test(l)) && cut.some(([, l]) => /tonsure/.test(l)), 'the haircut, on arrival');
  assert.ok(!arrive(['wren', 'garran', 'tamsin']).some(([, l]) => /hair/.test(l)), 'no haircut without Maud');
});

test('the regalia are not Hob\'s to buy: no crown, sceptre or ring can be sold (third blind read)', async () => {
  window.HM.P = window.HM.P || {};
  const { canSell } = await import('../shop.js');
  for (const id of ['crown', 'sceptre', 'ring']) assert.equal(canSell({ id }), false, id);
});

test('shared life (fifth pass): the companions with each other away from Wren, and the company together', async () => {
  const CITY = (await import('../cityleft.js')).ROOM, BC = (await import('../beforecrown.js')).ROOM;
  const M = 'Master Merrin Lisle', B = 'Bryony Marrow', O = 'Odile Pennywort';
  const ctx = (joined, w = ['wren', 'garran', 'maud', 'ansel', 'tamsin', 'corlis'], flags = { citythatleft: true }) => {
    const save = { flags, found: {}, joined, roster: {}, bands: {}, leverage: {}, record: {}, packs: [] };
    return { w: new Set(w), save, found: save.found, flags: save.flags };
  };
  const say = (R, c, id) => R.things.find((t) => t.id === id).lines(c).filter(Boolean);
  const all = { Rook: 1, [M]: 1, [B]: 1, [O]: 1 };
  const full = ctx(all), thin = ctx({}, ['wren', 'garran']);
  // Tamsin and Merrin: the schoolroom, then the slate's new frame
  const school = check(say(CITY, full, 'school'));
  assert.ok(school.some(([w]) => w === 'tamsin') && school.some(([w]) => w === 'merrin') && school.some(([, l]) => /unsuccessful horse/.test(l)));
  CITY.things.find((t) => t.id === 'school').after(full);
  assert.ok(full.found.slate);
  const down = ctx(all, undefined, { square: 0, beforethecrown: true }); down.found.slate = 1;
  assert.ok(BC.farewell(down).lines.some(([, l]) => /bootlace/.test(l)), 'the slate frame');
  assert.ok(!say(CITY, thin, 'school').some(([w]) => w === 'merrin' || w === 'tamsin'));
  // Rook and Corlis: late at the ferry-house, on time at the bakery
  const night = check(EX.ROOM.farewell({ w: new Set(['wren', 'corlis']), save: { flags: {}, found: {}, joined: { Rook: 1 }, roster: {} }, flags: {}, found: {} }).lines);
  assert.ok(night.some(([, l]) => l === "You're late.") && night.some(([, l]) => /counting me/.test(l)));
  const bake = check(say(CITY, full, 'bakery'));
  assert.ok(bake.some(([, l]) => l === 'On time.') && bake.some(([, l]) => /Tastes like home/.test(l)) && bake.some(([, l]) => /lived in again/.test(l)));
  assert.ok(check(say(CITY, thin, 'bakery')).some(([, l]) => /lived in again/.test(l)), 'the bakery plays with anyone');
  // Bryony and Odile: the difficult patient, then the bowl
  const yard = check(say(CITY, full, 'yard'));
  assert.ok(yard.some(([w, l]) => w === O && /dead say/.test(l)) && yard.some(([w, l]) => w === B && /eaten/.test(l)));
  assert.ok(!say(CITY, ctx({ [B]: 1 }), 'yard').some(([w]) => w === O || w === B), 'only with both');
  const cards = check(BC.intro({ ...ctx(all, undefined, { square: 1 }), before: [] }));
  assert.ok(cards.some(([, l]) => /Hand of Crowns/.test(l)) && cards.some(([, l]) => /There are always others/.test(l)));
  // the council: Garran settles the snoring
  const council = check(EN.COUNCIL.intro({ ...ctx({}, ['wren', 'garran', 'maud'], { square: 1 }), before: [] }));
  assert.ok(council.some(([, l]) => /snores/.test(l)));
});
