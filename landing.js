// A landing on the stair under the lamp-house (deep.js, game.js descend): the chamber just won, dim behind; who is
// still standing and how hurt they are; and the choice: go on down, rest, or climb back up. What is said there comes
// first, as dialogue. Arrows choose, z takes the choice.
import { Dialogue } from './dialogue.js';

const HM = window.HM;

export class Landing {
  /** field: the chamber behind (fields.js), drawn as it stands once won; title; lines: said first;
   *  people(): [{ name, hp, maxhp, out }] as they stand; options(): [[label, fn]] (fn may call this.say) */
  constructor({ field, title, lines = [], people, options }) {
    this.field = field; this.title = title; this.people = people; this.options = options; this.i = 0;
    this.talk = lines.length ? new Dialogue(lines) : null; this.then = null;
  }
  /** say something on the landing, then come back to the choice (or do then) */
  say(lines, then = null) { this.talk = lines.length ? new Dialogue(lines) : null; this.then = then; if (!this.talk && then) then(); }
  update(dt) { if (this.talk) this.talk.update(dt); }
  move(dx, dy) { if (this.talk) return; const n = this.options().length; this.i = (this.i + dy + n) % n; }
  confirm() {
    if (this.talk) { this.talk.confirm(); if (this.talk.done) { this.talk = null; const t = this.then; this.then = null; if (t) t(); } return; }
    const o = this.options()[this.i]; if (o) o[1]();
  }
  cancel() {}
  draw(c, now) {
    const f = this.field, big = (f.W || 320) > 320 || (f.H || 180) > 180;
    if (big) { // an expanded field: the middle of it, at the standard view (400 of its pixels across)
      const z = 320 / 400, fx = f.focus ? f.focus[0] : (f.W - 400) / 2, fy = f.focus ? f.focus[1] : (f.H - 225) / 2;
      c.save(); c.scale(z, z); c.translate(-Math.max(0, Math.min(f.W - 400, fx)), -Math.max(0, Math.min(f.H - 225, fy))); f.draw(c, now, null); c.restore();
    } else f.draw(c, now, null);
    c.fillStyle = HM.P.K; c.globalAlpha = 0.55; c.fillRect(0, 0, 320, 180); c.globalAlpha = 1;
    const p = new HM.Pix(320, 180), ppl = this.people(), opts = this.options();
    HM.panel(p, 8, 8, 304, 18 + Math.ceil(ppl.length / 2) * 11);
    HM.text(p, this.title, 16, 13, 'K');
    ppl.forEach((u, k) => {
      const x = 16 + (k % 2) * 148, y = 26 + Math.floor(k / 2) * 11;
      const short = u.name.replace(/^(Sir|Brother|Old|Captain|Sergeant) /, '').split(' ')[0];
      HM.text(p, short, x, y, u.out ? 'v' : 'k');
      if (u.out) HM.text(p, 'carried', x + 62, y, 'v');
      else { HM.hpBar(p, x + 62, y + 1, u.hp, u.maxhp, 50, u.hp * 3 <= u.maxhp ? 'R' : 'T'); HM.text(p, `${u.hp}`, x + 118, y, 'x'); }
    });
    if (!this.talk) {
      const h = 10 + opts.length * 12, y0 = 172 - h;
      HM.panel(p, 60, y0, 200, h);
      opts.forEach(([label], k) => { const y = y0 + 6 + k * 12; if (k === this.i) p.rect(66, y - 2, 188, 11, 'w'); HM.text(p, label, 74, y, k === this.i ? 'K' : 'k'); });
    }
    p.draw(c, 0, 0);
    if (this.talk) this.talk.draw(c, now);
  }
}
