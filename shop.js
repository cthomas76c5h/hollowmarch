// The quartermaster: Hollowmarch's armoury, kept in the west cottage by Hob Pellam, who was a quartermaster of the old
// road guard and has never stopped being one. He sells for coin and buys back at half. The company earns coin by winning
// (chapters and bands beaten: game.js), never by repeating anything, so a sword on his wall is something to save for.
// His stock grows as the march does: more on the wall after the fords, more again after Greywater. A few things are
// always there and always dear: they are what the company looks at on the way out.
import * as E from './rules/engine.js';
import { Dialogue } from './dialogue.js';
import { KIT, nameOf, iconOf, stow, initKit, canWield } from './progress.js';
import { scrollTop } from './muster.js';
import { sfx } from './stage/audio.js';

const HM = window.HM;
/** the wall: price, the stage of the march it appears at (0 from the start), and what Hob says about it */
export const WARES = [
  { id: 'vulnerary', price: 100, at: 0, says: 'Three swallows. Tastes of nettles. Works.' },
  // the plain weapons: they wear out now (engine.js wear), so the wall has to have them
  { id: 'sword', price: 250, at: 0, says: 'Plain steel. It will break one day. They all do.' },
  { id: 'lance', price: 250, at: 0, says: 'Ash and iron. I have a shed of them.' },
  { id: 'axe', price: 250, at: 0, says: 'It splits wood as well. Bring it back sharp or not at all.' },
  { id: 'bow', price: 250, at: 0, says: 'Yew. Strings are extra. No, they are not. Take it.' },
  { id: 'tome', price: 300, at: 0, says: 'Forty pages. Do not ask me what happens on the forty-first.' },
  { id: 'javelin', price: 350, at: 0, says: 'Throw it, or hold it. Old guard issue: there were crates of them.' },
  { id: 'handaxe', price: 400, at: 0, says: 'Woodsmen throw these at things that annoy them. So should you.' },
  { id: 'shortbow', price: 450, at: 0, says: 'Light, true, and nobody will ever write a song about it.' },
  { id: 'armorslayer', price: 550, at: 0, says: 'For men in iron. Vantry has a great many men in iron.' },
  { id: 'killing', price: 1100, at: 0, says: 'A thin, wicked edge. I keep it on the wall so people ask about it.' },
  { id: 'silver', price: 1600, at: 0, says: "A knight's blade, from the Saltmere armoury the night it burned. I'd want it to go to someone who'd use it." },
  { id: 'horseslayer', price: 550, at: 1, says: 'Odo had riders. Vantry has more.' },
  { id: 'pavise', price: 600, at: 1, says: "Vantry's archers shoot from the wall. Stand behind this, and let them. Arrows from afar, half the bite." },
  { id: 'hammer', price: 500, at: 1, says: 'For opening doors and men in plate. Same thing, mostly.' },
  { id: 'gale', price: 500, at: 1, says: 'The College sends me these to sell. I do not ask how they get here.' },
  { id: 'thunder', price: 650, at: 1, says: 'Loud. Hits hard. Misses often. Like my brother.' },
  { id: 'elixir', price: 450, at: 1, says: 'One flask, all your blood back. Do not ask what is in it.' },
  // steel, once the march has seen real fighting (Milestone 1: iron early, steel in the middle, docs/DESIGN_BIBLE.md, 9)
  { id: 'steelsword', price: 500, at: 1, says: 'Heavier than you think. Your wrist will tell you by the third swing.' },
  { id: 'steellance', price: 500, at: 1, says: 'A wall-guard\'s lance. Two hands, and a good dinner first.' },
  { id: 'steelaxe', price: 550, at: 1, says: 'If it\'s too heavy for you, it\'s too heavy for you. I\'m not taking it back.' },
  { id: 'steelbow', price: 500, at: 1, says: 'Stiff. Pull it twenty times a day for a week and then come and complain.' },
  { id: 'longbow', price: 650, at: 2, says: 'Three tiles, if your arm is up to it. Most arms are not.' },
  { id: 'wardlance', price: 1300, at: 2, says: "Out of Vantry's armoury; your tenants sold it me, which I'm told is restitution. A marshal's lance. The marshal won't want it back." },
  { id: 'insignia', price: 2500, at: 2, one: true, says: "My own. I kept it twelve years for the day somebody deserved it. Pay me what it's worth and decide that for yourself." },
];
/** the armourers of Act II and III: the merchant city sells steel and the specialised weapons; the capital sells silver */
export const ARMOURY = {
  cassiel: { keeper: 'Teodor Vass', title: 'the armourer of Cassiel', hello: "Coin by weight, steel by the piece. Everything on this wall has been somewhere. Most of it came back.", wares: [
    { id: 'vulnerary', price: 100, says: 'Harbour nettles. Same as anyone\'s.' },
    { id: 'elixir', price: 450, says: 'Morna distils it. I don\'t ask either.' },
    { id: 'sword', price: 250, says: 'Plain iron. Cheap and honest.' }, { id: 'lance', price: 250, says: 'Plain iron.' }, { id: 'axe', price: 250, says: 'Plain iron.' }, { id: 'bow', price: 250, says: 'Plain yew.' }, { id: 'tome', price: 300, says: 'College surplus.' },
    { id: 'steelsword', price: 500, says: 'Morna steel. The good stuff goes to the boats.' }, { id: 'steellance', price: 500, says: 'For a big man, or a patient one.' }, { id: 'steelaxe', price: 550, says: 'A dock axe, if the dock fought back.' }, { id: 'steelbow', price: 500, says: 'Strung this morning.' },
    { id: 'javelin', price: 350, says: 'Thrown or held.' }, { id: 'handaxe', price: 400, says: 'Thrown, mostly at creditors.' }, { id: 'longbow', price: 650, says: 'Shoots past the man who shoots at you.' },
    { id: 'horseslayer', price: 550, says: 'Veyr has riders. You will meet them.' }, { id: 'hammer', price: 500, says: 'For plate. And doors.' }, { id: 'armorslayer', price: 550, says: 'Thin. Mean. Not for parties.' },
    { id: 'thunder', price: 650, says: 'Loud.' }, { id: 'wildfire', price: 1000, says: 'Keep it away from the ledgers.' }, { id: 'squall', price: 1000, says: 'Wind in a book. Don\'t open it on the quay.' }, { id: 'restore', price: 1100, says: 'For when a bandage is a lie.' },
    { id: 'killing', price: 1300, says: 'A duellist\'s edge. They tend not to need a second one.' }, { id: 'keenlance', price: 1300, says: 'Barbed. Unkind.' }, { id: 'keenaxe', price: 1300, says: 'A bearded axe. The beard is for hooking.' }, { id: 'keenbow', price: 1300, says: 'Hunters\' work.' },
    { id: 'insignia', price: 3000, says: 'Old Guard tin. Somebody pawned it. I won\'t ask who if you won\'t.' },
    // stat boosters (Phase 3): the port's luxuries, for a company with money and nothing left to buy
    { id: 'luckpenny', price: 700, says: 'One of the faceless coins, holed. Sailors swear by them. Sailors swear by most things.' },
    { id: 'heartbread', price: 1000, says: 'Ship\'s bread from the old royal bakery. Keeps for years. So will you.' },
    { id: 'hareleaf', price: 1200, says: 'The couriers chew it. The couriers are very thin.' }, { id: 'oakbark', price: 1200, says: 'The shipwrights drink it. I\'ve seen one walk off a fall.' },
  ] },
  capital: { keeper: 'Wenna Coyle', title: 'the palace armoury', hello: "The Guard's own armoury. Nobody's drawn from it in twelve years, so I sell it. Somebody has to keep the doors open.", wares: [
    { id: 'vulnerary', price: 100, says: 'Palace issue.' }, { id: 'elixir', price: 450, says: 'Palace issue. Better.' },
    { id: 'steelsword', price: 500, says: 'Guard steel.' }, { id: 'steellance', price: 500, says: 'Guard steel.' }, { id: 'steelaxe', price: 550, says: 'Guard steel.' }, { id: 'steelbow', price: 500, says: 'Guard steel.' },
    { id: 'silver', price: 1800, says: 'A Guard-captain\'s blade. The captain\'s name is filed off. Ask Sir Garran why.' }, { id: 'silverlance', price: 1900, says: 'For the King\'s Guard on horseback. There was one, once.' }, { id: 'silveraxe', price: 1900, says: 'An executioner\'s. Retired.' }, { id: 'silverbow', price: 1800, says: 'From the palace walls. It has never missed. It has never been fired.' },
    { id: 'quicksword', price: 2200, says: 'Light enough to strike twice. Most men can\'t.' }, { id: 'quicklance', price: 2200, says: 'Two thrusts for one.' }, { id: 'quickaxe', price: 2200, says: 'You\'ll be tired. They\'ll be worse.' }, { id: 'quickbow', price: 2200, says: 'Two arrows on the string.' },
    { id: 'stormcall', price: 2400, says: 'The College\'s. It was never meant to be sold. It was never meant to be stolen either.' }, { id: 'restore', price: 1100, says: 'The royal physician\'s.' },
    { id: 'insignia', price: 3000, says: 'Old Guard. Somebody ought to be wearing them.' },
    // stat boosters (Phase 3): the palace stores, sold off with everything else
    { id: 'heartbread', price: 1000, says: 'The palace ovens. Twelve years cold, and the bread still keeps.' }, { id: 'oxgall', price: 1200, says: 'The Guard\'s drill-sergeants swore by it.' },
    { id: 'starwort', price: 1200, says: 'From the College\'s glasshouse, before the fire.' }, { id: 'hawkeye', price: 1200, says: 'The Guard\'s archers had it in their kit. Their aim was famous.' },
    { id: 'hareleaf', price: 1200, says: 'Courier\'s stores.' }, { id: 'oakbark', price: 1200, says: 'The Guard\'s winter tonic.' },
    { id: 'chapelsalt', price: 1200, says: 'From the palace chapel\'s font. Nobody will miss it. Nobody prays here now.' }, { id: 'luckpenny', price: 700, says: 'Found down the back of the throne. Truly.' },
  ] },
};
const UNIQUE = new Set(['tobinsword', 'oathblade', 'gilded', 'lamplight', 'mercy', 'refusal', 'sovereign', 'insignia']); // never bought back
/** after the fords, before Greywater: Hob tells the company the one thing worth knowing about Vantry (the tenth pass) */
const HOB_ON_VANTRY = [['Hob Pellam', "Greywater, is it. Vantry pays his garrison by the hour, in his new coin. Men fight hard beside the man who pays them."],
  ['Hob Pellam', "Draw them off him and they're just tired men in the rain. That's not advice. Advice costs extra."]];
export const priceOf = (id) => ([...WARES, ...Object.values(ARMOURY).flatMap((a) => a.wares)].find((w) => w.id === id) || {}).price || 300;
/** half its price, less its wear: a sword with half its uses left fetches a quarter */
export const sellPrice = (it) => { const id = it.id || it, full = E.fullUses(id), left = it.uses ?? full; return Math.floor((priceOf(id) / 2) * (full ? left / full : 1)); };
/** Repair (Phase 3, durability and the economy): a worn weapon is made whole again for what its missing uses cost at the
 *  wall's price; a weapon nobody sells (the Oathblade, the Lamplight, the Gilded Lance) at 30 a use, since nobody else can
 *  make it again. Broken is broken: only what still has uses can be mended. */
export const REPAIR_UNIQUE = 30;
export function repairCost(it) {
  const id = it.id, full = E.fullUses(id), left = it.uses;
  if (!E.WEAPONS[id] || E.WEAPONS[id].heal || !full || left == null || left >= full || left <= 0) return 0;
  return (full - left) * (UNIQUE.has(id) ? REPAIR_UNIQUE : Math.max(1, Math.ceil(priceOf(id) / full)));
}
/** everything the company carries that the smith could mend: [owner's name or null for the packs, item] */
export function repairable(save, names) {
  const out = [];
  for (const n of names) for (const it of (((save.roster || {})[n] || {}).items || [])) if (repairCost(it)) out.push([n, it]);
  for (const it of save.packs || []) if (repairCost(it)) out.push([null, it]);
  return out;
}
export const canSell = (it) => !UNIQUE.has(it.id) && !KIT[it.id] && !(E.ITEMS[it.id] || {}).regalia; // the regalia are not Hob's to buy

export class Shop {
  /** save: the march; stage: how far the march has come (march.js stageOf); members(): the company; done(): leave;
   *  at: whose shop (Hob's, or an ARMOURY) */
  constructor({ save, stage, members, done, at = null }) {
    initKit(save); save.coin = save.coin || 0; save.bought = save.bought || {};
    this.save = save; this.stage = stage; this.members = members; this.done = done; this.at = at && ARMOURY[at] ? ARMOURY[at] : null;
    this.keeper = this.at ? this.at.keeper : 'Hob Pellam';
    this.tab = 'buy'; this.i = 0; this.talk = new Dialogue(this.at ? [[this.keeper, this.at.hello]] : [['Hob Pellam', this.greeting()], ...(stage === 1 ? HOB_ON_VANTRY : [])], { dim: 0.2 });
  }
  greeting() {
    const fresh = WARES.filter((w) => w.at === this.stage && w.at > 0);
    return fresh.length ? `New on the wall since you were last in: ${fresh.map((w) => nameOf(w.id)).join(', ')}. Look, don't touch.` : "Coin on the counter, and point. I don't haggle; I was a quartermaster.";
  }
  wares() { return this.at ? this.at.wares : WARES.filter((w) => w.at <= this.stage && !(w.one && this.save.bought[w.id])); }
  sellable() { return this.save.packs.map((it, k) => [it, k]).filter(([it]) => canSell(it)); }
  rows() { return this.tab === 'buy' ? this.wares() : this.tab === 'sell' ? this.sellable() : repairable(this.save, this.members().filter((s) => s.name && !s.guest).map((s) => s.name)); }

  move(dx, dy) {
    if (this.talk) return;
    if (dx) { const tabs = ['buy', 'sell', 'repair']; this.tab = tabs[(tabs.indexOf(this.tab) + (dx > 0 ? 1 : 2)) % 3]; this.i = 0; sfx.play('ui-move'); return; }
    const n = this.rows().length; if (n) { this.i = (this.i + dy + n) % n; sfx.play('ui-move'); }
  }
  confirm() {
    if (this.talk) { this.talk.confirm(); if (this.talk.done) this.talk = null; return; }
    const rows = this.rows(); if (!rows.length) return;
    if (this.tab === 'buy') {
      const w = rows[this.i];
      if (this.save.coin < w.price) { sfx.play('ui-back'); this.talk = new Dialogue([[this.keeper, "That's more than you've got. Win something first. It'll still be here."]], { dim: 0.2 }); return; }
      this.save.coin -= w.price; stow(this.save, w.id); if (w.one) this.save.bought[w.id] = 1; this.save.lastBuy = w.id; // Hob remembers (rooms.js)
      sfx.play('coin');
      this.talk = new Dialogue([[null, `${nameOf(w.id)}, into the packs. (Hand it out from the company screen: x on the road.)`]], { dim: 0.2 });
      this.i = Math.min(this.i, this.rows().length - 1);
    } else if (this.tab === 'repair') {
      const [, it] = rows[this.i], cost = repairCost(it);
      if (this.save.coin < cost) { sfx.play('ui-back'); this.talk = new Dialogue([[this.keeper, "Mending's paid for before it's done. Come back with the coin."]], { dim: 0.2 }); return; }
      this.save.coin -= cost; it.uses = E.fullUses(it.id); sfx.play('coin');
      this.i = Math.max(0, Math.min(this.i, this.rows().length - 1));
    } else {
      const [it, k] = rows[this.i];
      this.save.packs.splice(k, 1); this.save.coin += sellPrice(it); sfx.play('coin');
      this.i = Math.max(0, Math.min(this.i, this.rows().length - 1));
    }
  }
  cancel() { if (this.talk) { this.confirm(); return; } sfx.play('ui-back'); this.done(); }
  point() {} pointMenu() { return false; }
  update(dt) { if (this.talk) this.talk.update(dt); }

  /** against what the company already has: the best of the same kind anyone carries (or the packs hold), and how many
   *  of this one there are. One line, so a buyer can see whether it's an upgrade without opening the company screen. */
  compare(id) {
    const w = E.WEAPONS[id]; if (!w || w.heal) return null;
    const kits = this.members().filter((s) => s.name && !s.guest).flatMap((s) => (((this.save.roster || {})[s.name] || {}).items || (s.items || []).map((x) => ({ id: typeof x === 'object' ? x.id : x }))));
    const all = [...kits, ...(this.save.packs || [])].map((it) => it.id).filter((x) => E.WEAPONS[x] && E.WEAPONS[x].kind === w.kind && !E.WEAPONS[x].heal);
    const have = all.filter((x) => x === id).length, others = all.filter((x) => x !== id);
    if (!others.length) return have ? `the company's only ${w.kind}s are these (have ${have})` : `the company has no ${w.kind} yet`;
    const best = others.map((x) => E.WEAPONS[x]).sort((a, b) => b.mt - a.mt)[0], d = (k) => { const v = (w[k] || 0) - (best[k] || 0); return v ? `${k === 'mt' ? 'might' : k} ${v > 0 ? '+' : ''}${v}` : null; };
    const diff = [d('mt'), d('hit'), d('crit'), d('wt')].filter(Boolean).join(' ') || 'the same numbers';
    return `vs ${best.name.toLowerCase()}: ${diff}${have ? `  (have ${have})` : ''}`;
  }
  /** who in the company could use this (a word for the buyer) */
  users(id) {
    const w = E.WEAPONS[id]; if (!w) return 'anyone';
    const who = this.members().filter((s) => s.name && !s.guest && E.WIELD[s.cls].includes(w.kind) && (!w.rank || w.rank === 'E' || canWield(s.cls, ((this.save.roster || {})[s.name] || {}).wexp || E.startWexp(s.cls, s.level || 1, s.items || []), id))).map((s) => (s.name === 'Captain Edda Dunmore' ? 'Dunmore' : s.name.split(' ').find((x) => !['Sir', 'Brother', 'Old', 'Sergeant'].includes(x))));
    return who.length ? who.join(', ') : `nobody yet (${w.kind} ${w.rank || 'E'})`;
  }
  draw(c, now) {
    // the quartermaster's ledger (the interface's second pass, Dec 16): ruled columns, an icon for each ware, the price
    // ruled off like an account book; the facing page is the ware itself, and what the keeper says of it
    const p = new HM.Pix(320, 180), Wd = HM.textWidth;
    HM.panel(p, 0, 0, 320, 180);
    HM.text(p, this.at ? this.at.title : 'the quartermaster', 10, 8, 's');
    const coin = `${this.save.coin}`, cx = 310 - Wd(coin); HM.text(p, coin, cx, 8, 'K'); HM.icon(p, 'coin', cx - 12, 7);
    p.hline(8, 312, 18, 'x'); p.hline(8, 312, 20, 'v');
    ['buy', 'sell', 'repair'].forEach((t, k) => { const x = 10 + k * 40, on = this.tab === t; HM.text(p, t, x, 25, on ? 's' : 'I'); if (on) { p.hline(x - 1, x + Wd(t), 33, 's'); p.hline(x - 1, x + Wd(t), 34, 'r'); } });
    const L = 6, R = 148, H0 = 38, per = 10;
    p.hline(L, R, H0, 'x'); p.vline(L + 13, H0, 161, 'v'); p.vline(R - 30, H0, 161, 'v'); p.vline(152, 24, 162, 'v');
    HM.text(p, this.tab === 'repair' ? 'worn' : 'ware', L + 17, H0 + 3, 'I'); HM.text(p, this.tab === 'buy' ? 'price' : this.tab === 'sell' ? 'pays' : 'cost', R - 27, H0 + 3, 'I');
    p.hline(L, R, H0 + 12, 'x'); p.hline(L, R, 161, 'x');
    const rows = this.rows();
    if (!rows.length) HM.text(p, this.tab === 'buy' ? 'the wall is bare' : this.tab === 'sell' ? 'nothing he will buy' : 'nothing worn to mend', L + 17, H0 + 16, 'I');
    const itemOf = (r) => (this.tab === 'buy' ? { id: r.id } : this.tab === 'sell' ? r[0] : r[1]); /* a row's item, whichever tab */
    const top = (this.top = scrollTop(this.top || 0, this.i, rows.length, per)); // the wall is longer than the page: it scrolls with the choice
    rows.slice(top, top + per).forEach((r, k) => {
      const y = H0 + 16 + k * 10, on = k + top === this.i, it = itemOf(r), id = it.id;
      const price = this.tab === 'buy' ? r.price : this.tab === 'sell' ? sellPrice(it) : repairCost(it), dear = this.tab !== 'sell' && price > this.save.coin;
      if (on) HM.ribbon(p, L + 14, y - 2, R - L - 14); else p.hline(L + 14, R, y + 8, 'v');
      HM.icon(p, iconOf(id), L + 3, y - 1);
      const uses = this.tab === 'sell' && it.uses != null ? ` ${it.uses}` : this.tab === 'repair' ? ` ${it.uses}/${E.fullUses(id)}` : '';
      let name = nameOf(id) + uses; while (Wd(name) > R - L - 52 && name.length > 4) name = name.slice(0, -2) + '.';
      HM.text(p, name, L + 17, y, on ? 'K' : dear ? 'I' : 'k');
      HM.text(p, `${price}`, R - 3 - Wd(`${price}`), y, dear ? 'r' : 'K'); // what you can't afford, priced in clay
    });
    if (top > 0) HM.caret(p, L + 60, H0 + 13, true);
    if (top + per < rows.length) HM.caret(p, L + 60, 163, false);
    const r = rows[this.i];
    if (r) {
      const id = itemOf(r).id, X = 158, w = E.WEAPONS[id], info = E.itemInfo(id) || KIT[id] || {};
      HM.icon(p, iconOf(id), X, 37); HM.rubric(p, nameOf(id), X + 12, 38);
      if (w) {
        HM.text(p, w.heal ? `${w.kind} ${w.rank || 'E'}   heals ${w.pow || 10}+` : `${w.kind} ${w.rank || 'E'}   might ${w.mt}   hit ${w.hit}`, X, 50, 'I');
        if (!w.heal) HM.text(p, `crit ${w.crit}   wt ${w.wt || 0}   range ${w.rng[0] === w.rng[1] ? w.rng[0] : w.rng.join('-')}`, X, 60, 'I');
      } else if (info.uses) HM.text(p, `${info.uses} use${info.uses > 1 ? 's' : ''}`, X, 50, 'I');
      wrapText(p, info.note || '', X, 74, 150, 'k', 3);
      if (this.tab === 'repair') { // whose it is, and what mending buys
        const [who, it] = r, full = E.fullUses(id);
        HM.text(p, 'held by', X, 112, 'I'); HM.text(p, who ? who.split(' ').find((x) => !['Sir', 'Brother', 'Old', 'Sergeant', 'Dame', 'Master', 'Captain'].includes(x)) : 'the packs', X + 36, 112, 'k');
        HM.text(p, `${it.uses} uses left of ${full}`, X, 124, 'I'); HM.text(p, `mended: ${full}, for ${repairCost(it)}`, X, 135, 'u');
        HM.text(p, 'z  mend   left/right  tab   x  leave', 10, 168, 'I'); p.draw(c, 0, 0); if (this.talk) this.talk.draw(c, now); return;
      }
      HM.text(p, 'for', X, 108, 'I'); wrapText(p, this.users(id), X + 18, 108, 132, 'k', 2);
      const cmp = this.compare(id); if (cmp) wrapText(p, cmp, X, 129, 150, 'u', 2);
      const cmpLines = cmp ? (HM.textWidth(cmp) > 150 ? 2 : 1) : 0; // the quote takes whatever room the comparison leaves
      if (this.tab === 'buy') {
        const n = [3, 2, 1][cmpLines], y0 = [131, 142, 152][cmpLines];
        if (n >= 2) HM.divider(p, X, 310, y0 - 4);
        wrapText(p, `"${r.says}"`, X, y0 + (n >= 2 ? 1 : 0), 150, 'r', n);
      }
    }
    HM.text(p, 'z  buy/sell   left/right  tab   x  leave', 10, 168, 'I');
    p.draw(c, 0, 0);
    if (this.talk) this.talk.draw(c, now);
  }
}
function wrapText(p, s, x, y, w, col, max) {
  const out = []; let line = '';
  for (const word of s.split(' ')) { const t = line ? `${line} ${word}` : word; if (HM.textWidth(t) > w && line) { out.push(line); line = word; } else line = t; }
  if (line) out.push(line);
  out.slice(0, max).forEach((l, k) => HM.text(p, l, x, y + k * 10, col));
}
