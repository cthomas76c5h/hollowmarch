// Conversations: a vellum window at the bottom of the screen, the speaker's name on a plate in their colour,
// text typing out at reading speed. Narration has no plate and sits in the middle, in italic-less quiet.
import { CAST } from './rules/campaign.js';
import { drawPanel, progress, sound, describe } from './levelpanel.js';

const HM = window.HM;
const COL = { blue: 'T', red: 'R' };

/** Break a string into lines that fit a width in pixels. */
export function wrap(s, w) {
  const out = []; let line = '';
  for (const word of s.split(' ')) {
    const t = line ? line + ' ' + word : word;
    if (HM.textWidth(t) > w && line) { out.push(line); line = word; } else line = t;
  }
  if (line) out.push(line);
  return out;
}

/** the speakers who are no longer with the company (classic.js: the dead, and anyone sitting out). Their lines are
 *  simply not said; game.js keeps this in step with the save. */
export const ABSENT = new Set();
export function setAbsent(keys) { ABSENT.clear(); for (const k of keys) ABSENT.add(k); }

export class Dialogue {
  /** lines: [[speaker key or null, text], ...], or a page object: { levelup } / { promotion } (levelpanel.js) */
  /** scene: the narration sits low, in a band under the picture, so the people in the scene stay in view */
  constructor(lines, { dim = 0.45, scene = false } = {}) {
    this.pages = [];
    for (const line of lines) {
      if (!Array.isArray(line)) { if (line && (line.levelup || line.promotion)) this.pages.push({ ...line, who: null, lines: [describe(line)] }); continue; }
      const [who, text] = line;
      if (who && ABSENT.has(who)) continue;
      const ls = wrap(text, who ? 286 : 280);
      for (let i = 0; i < ls.length; i += 2) this.pages.push({ who, lines: ls.slice(i, i + 2) });
    }
    this.i = 0; this.t = 0; this.done = !this.pages.length; this.dim = dim; this.scene = scene;
  }
  get page() { return this.pages[this.i]; }
  get chars() { return this.page.lines.join('').length; }
  get panel() { const pg = this.page; return pg && (pg.levelup || pg.promotion) ? pg : null; }
  update(dt) { const t0 = this.t; this.t += dt; if (this.panel && !this.done) sound(this.panel, t0, this.t); }
  confirm() {
    if (this.done) return;
    if (this.panel) { // first press: land every rise at once; the next turns the page
      if (!progress(this.panel, this.t).settled) { this.t = 1e6; return; }
      this.i++; this.t = 0; if (this.i >= this.pages.length) this.done = true; return;
    }
    const shown = Math.floor(this.t * 0.04);
    if (shown < this.chars) { this.t = 1e9; return; } // first press: finish the page
    this.i++; this.t = 0;
    if (this.i >= this.pages.length) this.done = true;
  }
  draw(ctx, now) {
    if (this.done) return;
    if (this.panel) { drawPanel(ctx, this.panel, this.t, now); return; }
    const pg = this.page, p = new HM.Pix(320, 180);
    ctx.fillStyle = HM.P.K; ctx.globalAlpha = this.dim; ctx.fillRect(0, 0, 320, 180); ctx.globalAlpha = 1;
    let shown = Math.floor(this.t * 0.04);
    if (!pg.who && this.scene) { // narration under the picture: a dark band, ivory text, the scene left clear
      ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.72; ctx.fillRect(0, 130, 320, 50); ctx.globalAlpha = 1;
      pg.lines.forEach((l, k) => { const s = l.slice(0, Math.max(0, shown)); shown -= l.length; HM.text(p, s, 160 - HM.textWidth(l) / 2, 141 + k * 13, 'V', 'K'); });
    } else if (!pg.who) { // narration: centred, no window, ivory on the darkened scene
      ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.4; ctx.fillRect(0, 0, 320, 180); ctx.globalAlpha = 1;
      pg.lines.forEach((l, k) => { const s = l.slice(0, Math.max(0, shown)); shown -= l.length; HM.text(p, s, 160 - HM.textWidth(l) / 2, 78 + k * 13, 'V', 'K'); });
    } else {
      const c = CAST[pg.who], name = c ? c.name : pg.who, col = COL[c ? c.side : 'blue'];
      HM.panel(p, 6, 132, 308, 44);
      const nw = HM.textWidth(name) + 10, nx = 14, ny = 124;
      for (let j = 0; j < 11; j++) for (let i = 0; i < nw; i++) { const cut = Math.min(i, nw - 1 - i) + Math.min(j, 10 - j); if (cut < 2) continue; p.set(nx + i, ny + j, i === 0 || i === nw - 1 || j === 0 || j === 10 || cut === 2 ? 'K' : col); }
      p.hline(nx + 2, nx + nw - 3, ny + 1, HM.LIGHT[col]); HM.text(p, name, nx + 5, ny + 2, 'w', HM.SHADE[HM.SHADE[col]]);
      pg.lines.forEach((l, k) => { const s = l.slice(0, Math.max(0, shown)); shown -= l.length; HM.text(p, s, 16, 141 + k * 13, 'k'); });
    }
    if (Math.floor(this.t * 0.04) >= this.chars && Math.floor(now / 350) % 2) p.stamp(['KKKKK', '.KwK.', '..K..'], pg.who ? 298 : 157, pg.who ? 166 : this.scene ? 170 : 110);
    p.draw(ctx, 0, 0);
  }
}
