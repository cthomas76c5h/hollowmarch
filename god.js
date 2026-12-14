// God mode, for playtesting. Opened with the backquote key (`) anywhere, or switched on with ?god in the address.
// What it does is read by the engine from B.god (rules/engine.js exchange, the Star and the fire): the company can be
// struck but takes no harm, and, if asked, its blows always land and always kill. The enemy still plans with the true
// numbers, so a tester sees how the enemy really plays. The simulations never set B.god.
// The settings are kept in the browser between visits, apart from the save.
const KEY = 'hollowmarch-world/god';
function load() {
  let d = {};
  try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { /* storage blocked: start with it off */ }
  if (typeof location !== 'undefined' && new URLSearchParams(location.search).has('god')) d.on = true;
  return { on: !!d.on, guard: d.guard !== false, smite: !!d.smite };
}
/** the live settings: Tactics hands this very object to the engine as B.god, so a change applies mid-battle */
export const GOD = load();
export function keepGod() { try { localStorage.setItem(KEY, JSON.stringify(GOD)); } catch { /* not kept */ } }

const HM = typeof window !== 'undefined' ? window.HM : null;
const POINTER = ['.KKK.....', 'KwwwKKKK.', 'KwVwwwwwK', 'KwVVKKKK.', 'KvVVwK...', '.KvvVK...', '..KKK....'];

/** the panel, drawn over whatever screen is up. items(): [[label, action]] rebuilt each time it is drawn, so the
 *  on/off labels stay true; an action may return a line to show under the menu. */
export class GodPanel {
  constructor(items, onClose) { this.items = items; this.onClose = onClose; this.i = 0; this.said = null; }
  move(dx, dy) { const n = this.items().length; this.i = (this.i + dy + n) % n; }
  confirm() { const it = this.items()[this.i]; if (!it) return; const said = it[1](); if (said) this.said = said; keepGod(); }
  cancel() { this.onClose(); }
  draw(ctx, now) {
    const list = this.items(), p = new HM.Pix(320, 180), title = 'god mode (playtesting)';
    const w = Math.max(HM.textWidth(title) + 16, ...list.map(([s]) => HM.textWidth(s) + 26), this.said ? HM.textWidth(this.said) + 16 : 0);
    const h = list.length * 11 + 22 + (this.said ? 12 : 0), x = 6, y = 6;
    this.i = Math.min(this.i, list.length - 1);
    HM.panel(p, x, y, w, h);
    HM.text(p, title, x + 8, y + 5, 'x');
    list.forEach(([s], i) => HM.text(p, s, x + 16, y + 17 + i * 11, i === this.i ? 'k' : 'x'));
    p.stamp(POINTER, x + 3 + (Math.floor(now / 300) % 2), y + 17 + this.i * 11);
    if (this.said) HM.text(p, this.said, x + 8, y + 17 + list.length * 11 + 2, 'k');
    p.draw(ctx, 0, 0);
  }
}
/** a small mark in the corner while god mode is on, so nobody mistakes a test run for a real one */
export function drawGodMark(ctx) {
  if (!GOD.on || !HM) return;
  const p = new HM.Pix(320, 180), s = GOD.smite ? 'GOD+' : 'GOD', w = HM.textWidth(s) + 8;
  const x = 160 - (w >> 1); for (let j = 0; j < 11; j++) for (let i = 0; i < w; i++) p.set(x + i, 169 + j, 'K'); // a thin tab on the bottom edge, clear of the panels
  HM.text(p, s, x + 4, 170, 'w');
  p.draw(ctx, 0, 0);
}
