// The quartermaster: Hollowmarch's armoury, kept in the west cottage by Hob Pellam, who was a quartermaster of the old
// road guard and has never stopped being one. He sells for coin and buys back at half. The company earns coin by winning
// (chapters and bands beaten: game.js), never by repeating anything, so a sword on his wall is something to save for.
// His stock grows as the march does: more on the wall after the fords, more again after Greywater. A few things are
// always there and always dear: they are what the company looks at on the way out.
import * as E from './rules/engine.js';
import { Dialogue } from './dialogue.js';
import { KIT, nameOf, stow, initKit } from './progress.js';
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
  { id: 'wardlance', price: 1300, at: 2, says: "Out of Vantry's armoury; your tenants sold it me, which I'm told is restitution. A marshal's lance. The marshal won't want it back." },
  { id: 'insignia', price: 2500, at: 2, one: true, says: "My own. I kept it twelve years for the day somebody deserved it. Pay me what it's worth and decide that for yourself." },
];
const UNIQUE = new Set(['tobinsword', 'oathblade', 'gilded', 'lamplight', 'mercy', 'refusal', 'sovereign', 'insignia']); // never bought back
/** after the fords, before Greywater: Hob tells the company the one thing worth knowing about Vantry (the tenth pass) */
const HOB_ON_VANTRY = [['Hob Pellam', "Greywater, is it. Vantry pays his garrison by the hour, in his new coin. Men fight hard beside the man who pays them."],
  ['Hob Pellam', "Draw them off him and they're just tired men in the rain. That's not advice. Advice costs extra."]];
export const priceOf = (id) => (WARES.find((w) => w.id === id) || {}).price || 300;
/** half its price, less its wear: a sword with half its uses left fetches a quarter */
export const sellPrice = (it) => { const id = it.id || it, full = E.fullUses(id), left = it.uses ?? full; return Math.floor((priceOf(id) / 2) * (full ? left / full : 1)); };
export const canSell = (it) => !UNIQUE.has(it.id) && !KIT[it.id] && !(E.ITEMS[it.id] || {}).regalia; // the regalia are not Hob's to buy

export class Shop {
  /** save: the march; stage: how far the march has come (march.js stageOf); members(): the company; done(): leave */
  constructor({ save, stage, members, done }) {
    initKit(save); save.coin = save.coin || 0; save.bought = save.bought || {};
    this.save = save; this.stage = stage; this.members = members; this.done = done;
    this.tab = 'buy'; this.i = 0; this.talk = new Dialogue([['Hob Pellam', this.greeting()], ...(stage === 1 ? HOB_ON_VANTRY : [])], { dim: 0.2 });
  }
  greeting() {
    const fresh = WARES.filter((w) => w.at === this.stage && w.at > 0);
    return fresh.length ? `New on the wall since you were last in: ${fresh.map((w) => nameOf(w.id)).join(', ')}. Look, don't touch.` : "Coin on the counter, and point. I don't haggle; I was a quartermaster.";
  }
  wares() { return WARES.filter((w) => w.at <= this.stage && !(w.one && this.save.bought[w.id])); }
  sellable() { return this.save.packs.map((it, k) => [it, k]).filter(([it]) => canSell(it)); }
  rows() { return this.tab === 'buy' ? this.wares() : this.sellable(); }

  move(dx, dy) {
    if (this.talk) return;
    if (dx) { this.tab = this.tab === 'buy' ? 'sell' : 'buy'; this.i = 0; sfx.play('ui-move'); return; }
    const n = this.rows().length; if (n) { this.i = (this.i + dy + n) % n; sfx.play('ui-move'); }
  }
  confirm() {
    if (this.talk) { this.talk.confirm(); if (this.talk.done) this.talk = null; return; }
    const rows = this.rows(); if (!rows.length) return;
    if (this.tab === 'buy') {
      const w = rows[this.i];
      if (this.save.coin < w.price) { sfx.play('ui-back'); this.talk = new Dialogue([['Hob Pellam', "That's more than you've got. Win something first. It'll still be here."]], { dim: 0.2 }); return; }
      this.save.coin -= w.price; stow(this.save, w.id); if (w.one) this.save.bought[w.id] = 1; this.save.lastBuy = w.id; // Hob remembers (rooms.js)
      sfx.play('coin');
      this.talk = new Dialogue([[null, `${nameOf(w.id)}, into the packs. (Hand it out from the company screen: x on the road.)`]], { dim: 0.2 });
      this.i = Math.min(this.i, this.rows().length - 1);
    } else {
      const [it, k] = rows[this.i];
      this.save.packs.splice(k, 1); this.save.coin += sellPrice(it); sfx.play('coin');
      this.i = Math.max(0, Math.min(this.i, this.rows().length - 1));
    }
  }
  cancel() { if (this.talk) { this.confirm(); return; } sfx.play('ui-back'); this.done(); }
  point() {} pointMenu() { return false; }
  update(dt) { if (this.talk) this.talk.update(dt); }

  /** who in the company could use this (a word for the buyer) */
  users(id) {
    const w = E.WEAPONS[id]; if (!w) return 'anyone';
    const who = this.members().filter((s) => s.name && !s.guest && E.WIELD[s.cls].includes(w.kind)).map((s) => (s.name === 'Captain Edda Dunmore' ? 'Dunmore' : s.name.split(' ').find((x) => !['Sir', 'Brother', 'Old', 'Sergeant'].includes(x))));
    return who.length ? who.join(', ') : `nobody yet (${w.kind})`;
  }
  draw(c, now) {
    const p = new HM.Pix(320, 180);
    HM.panel(p, 0, 0, 320, 180);
    HM.text(p, 'the quartermaster', 10, 8, 'K');
    // the purse: a gold pip and the count (a shadowed gold 0 reads as a 9 in this font, so the number is plain ink)
    const coin = `${this.save.coin}`, cx = 310 - HM.textWidth(coin); HM.text(p, coin, cx, 8, 'K');
    p.rect(cx - 9, 9, 5, 5, 'K'); p.rect(cx - 8, 10, 3, 3, 'Y'); p.set(cx - 8, 10, 'F');
    ['buy', 'sell'].forEach((t, k) => { const x = 10 + k * 40; HM.text(p, t, x, 22, this.tab === t ? 'K' : 'x'); if (this.tab === t) p.hline(x, x + HM.textWidth(t), 31, 'K'); });
    p.vline(150, 20, 162, 'x');
    const rows = this.rows();
    if (!rows.length) HM.text(p, this.tab === 'buy' ? 'the wall is bare' : 'nothing he will buy', 12, 40, 'v');
    const top = Math.max(0, this.i - 10); // the wall is longer than the panel now: it scrolls with the choice
    rows.slice(top, top + 11).forEach((r, k) => {
      const y = 38 + k * 11, on = k + top === this.i, id = this.tab === 'buy' ? r.id : r[0].id;
      const price = this.tab === 'buy' ? r.price : sellPrice(r[0]), dear = this.tab === 'buy' && price > this.save.coin;
      if (on) p.rect(6, y - 2, 140, 11, 'w');
      const uses = this.tab === 'sell' && r[0].uses != null ? ` ${r[0].uses}` : '';
      HM.text(p, nameOf(id) + uses, 10, y, dear ? 'v' : on ? 'K' : 'k');
      HM.text(p, `${price}`, 144 - HM.textWidth(`${price}`), y, dear ? 'v' : 'x');
    });
    // the detail: what it does, who could use it, and what Hob says about it
    const r = rows[this.i];
    if (r) {
      const id = this.tab === 'buy' ? r.id : r[0].id, X = 158, w = E.WEAPONS[id], info = E.itemInfo(id) || KIT[id] || {};
      HM.text(p, nameOf(id), X, 38, 'K');
      if (w) {
        HM.text(p, `${w.kind}   might ${w.mt}   hit ${w.hit}`, X, 51, 'x');
        HM.text(p, `crit ${w.crit}   range ${w.rng[0] === w.rng[1] ? w.rng[0] : w.rng.join('-')}`, X, 62, 'x');
      } else if (info.uses) HM.text(p, `${info.uses} use${info.uses > 1 ? 's' : ''}`, X, 51, 'x');
      wrapText(p, info.note || '', X, 76, 150, 'k', 3);
      HM.text(p, 'for:', X, 112, 'x'); wrapText(p, this.users(id), X + 22, 112, 128, 'k', 2);
      if (this.tab === 'buy') wrapText(p, `"${r.says}"`, X, 136, 150, 'v', 3);
    }
    HM.text(p, 'z  buy/sell   left/right  tab   x  leave', 10, 168, 'x');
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
