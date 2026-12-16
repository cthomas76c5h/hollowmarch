// Conversations: a vellum window at the bottom of the screen, the speaker's name on a plate in their colour,
// text typing out at reading speed. Narration has no plate and sits in the middle, in italic-less quiet.
import { CAST } from './rules/campaign.js';
import * as E from './rules/engine.js';
import { NAMED } from './sprites.js';
import { drawPanel, progress, sound, describe, GROUP } from './levelpanel.js';

const HM = window.HM;
const COL = { blue: 'T', red: 'R' };
/** the speaker's own map sprite, enlarged, standing on the dialogue box at the left: it slides in when the speaker
 *  changes and breathes while they talk. Only for the cast with a sprite of their own (sprites.js NAMED). */
function zoom(g, k) { return g.flatMap((r) => Array(k).fill([...r].map((c) => c.repeat(k)).join(''))); }
const BIG = new Map();
function drawFigure(p, name, t, now, fresh) {
  const key = NAMED[name], frames = key && HM.units && HM.units[key]; if (!frames) return false;
  const f = Math.floor(now / 420) % frames.length, id = `${key}:${f}`;
  if (!BIG.has(id)) BIG.set(id, zoom(frames[f], frames[f].length > 24 ? 2 : 3));
  const g = BIG.get(id), x = 14 - (fresh ? Math.round(Math.max(0, 1 - t / 180) ** 2 * 40) : 0), y = 134 - g.length;
  p.stamp(g, x, y);
  return true;
}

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

/** a reward notice: narration in brackets, or what went into the packs */
/** an experience line, alone on its page: it can title the level-ups that follow it */
const EXP = /^\([^()]*: \+\d+ experience each\.\)$/;
const RECEIVED = /^Received: (.*)\. \(In the packs\.\)$/;
const isNotice = (l) => Array.isArray(l) && !l[0] && (/^\(.*\)$/.test(l[1]) || RECEIVED.test(l[1]) || /, into the packs\.$/.test(l[1]));
/** Consecutive notices share pages instead of taking one each, and what was received is one list
 *  (docs/ACT_I_REVIEW_5.md: the act's length is reading, and a tenth of the pages were notices). */
export function packNotices(lines) {
  const out = []; let run = [];
  const flush = () => {
    if (!run.length) return;
    const got = run.map((l) => (l[1].match(RECEIVED) || [])[1]).filter(Boolean);
    const rest = run.filter((l) => !RECEIVED.test(l[1])).map((l) => l[1]);
    const text = [...rest, ...(got.length ? [`Received: ${got.join(', ')}. (In the packs.)`] : [])].join(' ');
    out.push([null, text]); run = [];
  };
  for (const l of lines) { if (isNotice(l)) run.push(l); else { flush(); out.push(l); } }
  flush();
  return out;
}

export class Dialogue {
  /** lines: [[speaker key or null, text], ...], or a page object: { levelup } / { promotion } (levelpanel.js), or
   *  { joined: { name, cls, level, art } }: a recruit's card, with their figure (recruits.js join) */
  /** scene: the narration sits low, in a band under the picture, so the people in the scene stay in view */
  constructor(lines, { dim = 0.45, scene = false } = {}) {
    this.pages = [];
    const all = packNotices(lines);
    let last = null; // the text page(s) just pushed: { text, start, end }
    for (let j = 0; j < all.length; j++) {
      const line = all[j];
      if (!Array.isArray(line)) {
        // two or more level-ups in a row (the whole company, after a battle) share one page: a row each (levelpanel.js GROUP)
        if (line && line.levelup && all[j + 1] && all[j + 1].levelup) {
          const run = []; while (all[j] && all[j].levelup) run.push(all[j++].levelup); j--;
          // the experience line just before ("(Everyone who took Greywater: +50 experience each.)") becomes the page's title
          let title = null;
          if (last && last.end === this.pages.length && EXP.test(last.text)) { title = last.text.slice(1, -1); this.pages.length = last.start; }
          for (let k = 0; k < run.length; k += GROUP) { const levels = run.slice(k, k + GROUP); this.pages.push({ levels, title, who: null, lines: [[title, ...levels.map((L) => describe({ levelup: L }))].filter(Boolean).join(' ')] }); }
        } else if (line && line.levelup && last && last.end === this.pages.length && EXP.test(last.text)) { // one level-up: the experience line rides on its panel
          const title = last.text.slice(1, -1); this.pages.length = last.start; this.pages.push({ ...line, title, who: null, lines: [`${title} ${describe(line)}`] });
        } else if (line && (line.levelup || line.promotion)) this.pages.push({ ...line, who: null, lines: [describe(line)] });
        else if (line && line.joined) this.pages.push({ ...line, who: null, lines: [`${line.joined.name} joins the company.`] });
        continue;
      }
      const [who, text] = line;
      if (who && ABSENT.has(who)) continue;
      const ls = wrap(text, who ? 286 : 280), start = this.pages.length;
      for (let i = 0; i < ls.length; i += 2) this.pages.push({ who, lines: ls.slice(i, i + 2) });
      last = { text, start, end: this.pages.length };
    }
    this.i = 0; this.t = 0; this.done = !this.pages.length; this.dim = dim; this.scene = scene;
  }
  get page() { return this.pages[this.i]; }
  get chars() { return this.page.lines.join('').length; }
  get panel() { const pg = this.page; return pg && (pg.levelup || pg.promotion || pg.levels) ? pg : null; }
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
    if (pg.joined) { joinedCard(ctx, p, pg, this.t, now, this.chars); return; }
    ctx.fillStyle = HM.P.K; ctx.globalAlpha = this.dim; ctx.fillRect(0, 0, 320, 180); ctx.globalAlpha = 1;
    let shown = Math.floor(this.t * 0.04);
    if (!pg.who && this.scene) { // narration under the picture: a dark band, ivory text, the scene left clear
      ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.72; ctx.fillRect(0, 130, 320, 50); ctx.globalAlpha = 1;
      pg.lines.forEach((l, k) => { const s = l.slice(0, Math.max(0, shown)); shown -= l.length; HM.text(p, s, 160 - HM.textWidth(l) / 2, 141 + k * 13, 'V', 'K'); });
    } else if (!pg.who) { // narration: centred, no window, ivory on the darkened scene, and on a dark band of its own, so
      // that it reads over anything, the ivory panels of the shop and the company included (the interface pass, Dec 16)
      ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.4; ctx.fillRect(0, 0, 320, 180);
      ctx.globalAlpha = 1; ctx.fillRect(0, 70, 320, pg.lines.length * 13 + 14); // solid: nothing shows through it (Dec 16, second pass)
      ctx.fillStyle = HM.P.k; ctx.fillRect(0, 72, 320, 1); ctx.fillRect(0, 70 + pg.lines.length * 13 + 11, 320, 1);
      pg.lines.forEach((l, k) => { const s = l.slice(0, Math.max(0, shown)); shown -= l.length; HM.text(p, s, 160 - HM.textWidth(l) / 2, 78 + k * 13, 'V', 'K'); });
    } else {
      const c = CAST[pg.who], name = c ? c.name : pg.who, col = COL[c ? c.side : 'blue'];
      const prev = this.pages[this.i - 1];
      const bust = drawFigure(p, name, this.t, now, !prev || prev.who !== pg.who);
      HM.panel(p, 6, 132, 308, 44);
      const nw = HM.textWidth(name) + 10, nx = bust ? 92 : 14, ny = 124;
      for (let j = 0; j < 11; j++) for (let i = 0; i < nw; i++) { const cut = Math.min(i, nw - 1 - i) + Math.min(j, 10 - j); if (cut < 2) continue; p.set(nx + i, ny + j, i === 0 || i === nw - 1 || j === 0 || j === 10 || cut === 2 ? 'K' : col); }
      p.hline(nx + 2, nx + nw - 3, ny + 1, HM.LIGHT[col]); HM.text(p, name, nx + 5, ny + 2, 'w', HM.SHADE[HM.SHADE[col]]);
      pg.lines.forEach((l, k) => { const s = l.slice(0, Math.max(0, shown)); shown -= l.length; HM.text(p, s, 16, 141 + k * 13, 'k'); });
    }
    if (Math.floor(this.t * 0.04) >= this.chars && Math.floor(now / 350) % 2) p.stamp(['KKKKK', '.KwK.', '..K..'], pg.who ? 298 : 157, pg.who ? 166 : this.scene ? 170 : 77 + pg.lines.length * 13);
    p.draw(ctx, 0, 0);
  }
}

/** a recruit's card: their figure slides in beside the panel, then their name and calling, then the line types out */
function joinedCard(ctx, p, pg, t, now, chars) {
  const J = pg.joined, frames = HM.units && HM.units[J.art], port = frames && zoom(frames[Math.floor(now / 420) % frames.length], 3);
  ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, 320, 180); ctx.globalAlpha = 1;
  const X = 36, Y = 40, W = 248, H = 100, rise = Math.max(0, 1 - t / 260);
  HM.panel(p, X, Y + Math.round(rise * 16), W, H, { seal: true });
  if (port) { // standing in the panel, sliding in from the left
    const slide = Math.round(Math.max(0, 1 - t / 340) ** 2 * 60);
    p.stamp(port, X + 12 - slide, Y + H - port.length - 10);
  }
  const tx = X + 96, cls = (E.CLASSES[J.cls] || { name: J.cls }).name;
  if (t > 200) HM.text(p, J.name, tx, Y + 18, 'K');
  if (t > 320) { HM.text(p, `${cls.toLowerCase()}, level ${J.level}`, tx, Y + 31, 'x'); p.hline(tx, X + W - 12, Y + 43, 'x'); }
  const said = pg.lines[0], shown = Math.floor(t * 0.04); // the same clock confirm() reads
  wrap(said, X + W - 12 - tx).forEach((l, k, ls) => { const before = ls.slice(0, k).join('').length; HM.text(p, l.slice(0, Math.max(0, shown - before)), tx, Y + 52 + k * 13, 'k'); });
  if (shown >= chars && Math.floor(now / 350) % 2) p.stamp(['KKKKK', '.KwK.', '..K..'], X + W - 16, Y + H - 12);
  p.draw(ctx, 0, 0);
}
