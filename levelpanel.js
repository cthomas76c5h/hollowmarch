// The level-up panel and the promotion ceremony: the moment a unit grows, shown stat by stat. Each rise ticks in on
// its own beat, with a note that climbs as the gains add up, so a level with five gains sounds and looks bigger than a
// level with one. They are pages of a Dialogue (dialogue.js), so anything that can say a line can show one, and
// anything that clicks through dialogue (the player, the harness) clicks through them.
//   { levelup: { name, cls, level, stats, gains } }        stats: after the level; gains: { stat: n }
//   { promotion: { name, look, from, to, before, after } } before/after: stats; the classes' move, weapons and feat come from engine.js
import * as E from './rules/engine.js';
import { spriteOf } from './sprites.js';
import { sfx } from './stage/audio.js';

const HM = window.HM;
const LABEL = { hp: 'HP', str: 'Str', mag: 'Mag', skl: 'Skl', spd: 'Spd', lck: 'Lck', def: 'Def', res: 'Res' };
const TICK = 230, LEAD = 420; // ms between rises, and before the first
const SHORT = (n) => n.split(' ').find((w) => !['Sir', 'Brother', 'Old', 'Sergeant', 'Lamp', 'Warden', 'Captain', 'Dame', 'Princess'].includes(w)) || n;

/** a level is great when it gives four or more stats: the panel says so, and the fanfare is bigger */
export const greatLevel = (gains) => Object.values(gains || {}).filter((n) => n > 0).length >= 4;

/** the rows a page animates: [{ k, from, to }] in stat order, plus move for a promotion */
function rowsOf(pg) {
  if (pg.levelup) { const L = pg.levelup; return E.STATS.map((k) => ({ k, to: L.stats[k], from: L.stats[k] - ((L.gains || {})[k] || 0) })); }
  const P = pg.promotion, rows = E.STATS.map((k) => ({ k, from: P.before[k], to: P.after[k] }));
  rows.push({ k: 'mov', from: E.CLASSES[P.from].mov, to: E.CLASSES[P.to].mov });
  return rows;
}

/** the most people one shared page lists: the rest go on the next */
export const GROUP = 6;
/** how many rises have ticked in by time t (ms), and whether the page is finished animating (on a shared page, a
 *  rise is a person: each row lands on its own beat) */
export function progress(pg, t) {
  const ups = pg.levels ? pg.levels.length : rowsOf(pg).filter((r) => r.to > r.from).length;
  const n = Math.max(0, Math.min(ups, Math.floor((t - LEAD) / TICK) + 1));
  return { n, ups, settled: t >= LEAD + ups * TICK + 300 };
}

/** called each frame with the page's clock: plays a note for each rise as it lands, and the closing flourish */
export function sound(pg, t0, t1) {
  const before = progress(pg, t0).n, now = progress(pg, t1).n;
  for (let k = before; k < now; k++) sfx.play('stat-up', { pitch: 1 + k * 0.12 });
  // the fanfare as the panel opens (GBA style), not after the count: a player who reads fast and presses on still hears
  // it (the director's integrated review, Dec 16); the rises tick in under it
  if (t0 <= 0 && t1 > 0) sfx.play(pg.promotion ? 'promote' : (pg.levels ? pg.levels.some((L) => greatLevel(L.gains)) : greatLevel(pg.levelup.gains)) ? 'great-level' : 'level');
}

/** words broken into lines no wider than w pixels */
export function wrap(text, w) {
  const out = []; let line = '';
  for (const word of text.split(' ')) { const t = line ? `${line} ${word}` : word; if (line && HM.textWidth(t) > w) { out.push(line); line = word; } else line = t; }
  if (line) out.push(line);
  return out;
}
/** a plain-text account of the page, for logs and anyone reading the dialogue as text */
export function describe(pg) {
  if (pg.levelup) { const L = pg.levelup, g = Object.entries(L.gains || {}).filter(([, n]) => n > 0).map(([k, n]) => `${k} +${n}`).join(', ');
    return `${SHORT(L.name)} reached level ${L.level}${greatLevel(L.gains) ? ' (a great level)' : ''}: ${g}.`; }
  const P = pg.promotion, art = E.ARTS[P.look];
  return `${SHORT(P.name)} is now a ${E.CLASSES[P.to].name}. ${art ? `${art.name}: ${art.note}` : E.CLASSES[P.to].feat || ''}`.trim();
}

/** draw a page at time t (ms since it opened) */
export function drawPanel(ctx, pg, t, now) {
  if (pg.levels) { drawGroup(ctx, pg, t, now); return; }
  const promo = !!pg.promotion, rows = rowsOf(pg), { n, settled } = progress(pg, t);
  const p = new HM.Pix(320, 180);
  ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.55; ctx.fillRect(0, 0, 320, 180); ctx.globalAlpha = 1;
  // the panel rises into place
  const rise = Math.max(0, 1 - t / 220), X = promo ? 30 : 40, Y = (promo ? 18 : 34) + Math.round(rise * 24), W = promo ? 260 : 240, H = promo ? 142 : 108;
  HM.panel(p, X, Y, W, H, { seal: promo });
  if (pg.title) { const tw = HM.textWidth(pg.title), tx = Math.max(4, 160 - (tw >> 1)); p.rect(tx - 4, Y - 15, tw + 8, 12, 'K'); HM.text(p, pg.title, tx, Y - 13, 'w'); } // the experience that brought it
  const name = promo ? pg.promotion.name : pg.levelup.name;
  HM.text(p, SHORT(name), X + 10, Y + 8, 'K');
  if (promo) {
    const P = pg.promotion, a = E.CLASSES[P.from].name, b = E.CLASSES[P.to].name;
    HM.text(p, `${a}  >  `, X + 10, Y + 20, 'x'); HM.text(p, b, X + 10 + HM.textWidth(`${a}  >  `), Y + 20, settled || n > 0 ? 'a' : 'x');
  } else {
    const L = pg.levelup, lv = `level ${L.level - 1}  >  `;
    HM.text(p, `${E.CLASSES[L.cls].name.toLowerCase()}   ${lv}`, X + 10, Y + 20, 'x');
    const lx = X + 10 + HM.textWidth(`${E.CLASSES[L.cls].name.toLowerCase()}   ${lv}`);
    HM.text(p, `${L.level}`, lx, Y + 20 - (t < 600 ? Math.round(3 * Math.sin(Math.min(1, t / 600) * Math.PI)) : 0), 'K');
  }
  p.hline(X + 8, X + W - 9, Y + 31, 'x');
  // the stats, two columns; each rise ticks in on its beat, flashes, and keeps its +n
  let rank = 0;
  rows.forEach((r, j) => {
    const col = j < 5 ? 0 : 1, row = j % 5, x = X + 12 + col * 112, y = Y + 38 + row * 13, up = r.to > r.from;
    const landed = up && rank++ < n, val = landed ? r.to : r.from, fresh = landed && (t - LEAD - (rank - 1) * TICK) < 260;
    HM.text(p, r.k === 'mov' ? 'Move' : LABEL[r.k], x, y, 'x');
    const vs = `${val}`; HM.text(p, vs, x + 52 - HM.textWidth(vs), y - (fresh ? 1 : 0), landed ? 'K' : 'k');
    if (landed) {
      const d = r.to - r.from; HM.text(p, `+${d}`, x + 58, y, 'Y', 'K');
      if (fresh) { p.rect(x + 56, y - 2, 1, 1, 'Y'); p.rect(x + 70, y + 8, 1, 1, 'Y'); }
    }
  });
  // what a promotion brings beyond numbers: the class's signature, and any weapons it newly takes up
  if (promo && settled) {
    const P = pg.promotion, fresh = E.WIELD[P.to].filter((k) => !E.WIELD[P.from].includes(k));
    const feat = E.CLASSES[P.to].feat || '', also = fresh.length ? `New weapons: ${fresh.join(', ')}.` : '', art = E.ARTS[P.look];
    if (art) { // one of the six: their own art is the news, the class's feat comes second
      HM.text(p, `${art.name}!`, X + 12, Y + 102, Math.floor(now / 200) % 2 ? 'Y' : 'F', 'K');
      wrap(art.note, W - 68).slice(0, 3).forEach((l, k) => HM.text(p, l, X + 12, Y + 112 + k * 9, 'K'));
    } else {
      HM.text(p, feat, X + 12, Y + 106, 'K');
      if (also && !feat.toLowerCase().includes(fresh[0])) HM.text(p, also, X + 12, Y + 118, 'x');
    }
  }
  if (!promo && settled && greatLevel(pg.levelup.gains)) {
    const s = 'a great level!', w = HM.textWidth(s), bx = X + W - 18 - w, by = Y + 8;
    p.rect(bx - 4, by - 2, w + 8, 11, 'K'); HM.text(p, s, bx, by, Math.floor(now / 160) % 2 ? 'Y' : 'F');
  }
  if (settled && Math.floor(now / 350) % 2) p.stamp(['KKKKK', '.KwK.', '..K..'], X + W - 16, Y + H - 11);
  p.draw(ctx, 0, 0);
  // the one who rose, twice size: on a promotion, in a ring of light, wearing the Old Guard insignia
  if (promo) drawHero(ctx, pg.promotion, t, now, X + W - 52, Y + 36, true);
  else drawHero(ctx, { name: pg.levelup.name, to: pg.levelup.cls, look: pg.levelup.look }, t, now, X + W - 46, Y + 40, false);
}

function drawHero(ctx, P, t, now, x, y, ring) {
  const { frames } = spriteOf({ name: P.name, side: 'blue', cls: P.to, look: P.look });
  if (!frames) return;
  const f = frames[Math.floor(now / 420) % frames.length], w = f[0].length, h = f.length;
  const glow = Math.min(1, t / 500), cx = x + w, cy = y + h;
  ctx.save();
  ctx.globalAlpha = (ring ? 0.35 : 0.15) * glow; ctx.fillStyle = HM.P.Y;
  const r = 18 + 3 * Math.sin(now / 240);
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  const p = new HM.Pix(w, h); p.stamp(f, 0, 0);
  // the insignia at the chest, on anyone promoted
  if (E.CLASSES[P.to] && E.CLASSES[P.to].tier) { const bx = (w >> 1) + 1, by = Math.round(h * 0.42); p.rect(bx - 1, by - 1, 5, 5, 'K'); p.rect(bx, by, 3, 3, 'Y'); p.set(bx + 1, by, Math.floor(now / 90) % 30 === 0 ? 'W' : 'F'); }
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; p.draw(cv.getContext('2d'), 0, 0);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(cv, cx - w, cy - h, w * 2, h * 2);
  ctx.restore();
  // motes of gold rising past (a promotion only)
  for (let i = 0; i < (ring ? 6 : 0); i++) {
    const k = ((now / 1400 + i / 6) % 1), mx = cx - 16 + ((i * 37) % 32), my = cy + 18 - k * 44;
    ctx.globalAlpha = 1 - k; ctx.fillStyle = HM.P.F; ctx.fillRect(Math.round(mx), Math.round(my), 1, 1);
  }
  ctx.globalAlpha = 1;
}

/** the company's level-ups on one page: a row each, landing in turn, each with its figure, its new level and its gains */
function drawGroup(ctx, pg, t, now) {
  const { n, settled } = progress(pg, t), L = pg.levels, ROW = 24;
  const p = new HM.Pix(320, 180);
  ctx.fillStyle = HM.P.K; ctx.globalAlpha = 0.55; ctx.fillRect(0, 0, 320, 180); ctx.globalAlpha = 1;
  const W = 260, H = 24 + L.length * ROW, X = 30, Y = Math.max(4, ((180 - H) >> 1) + Math.round(Math.max(0, 1 - t / 220) * 24));
  HM.panel(p, X, Y, W, H);
  const head = [pg.title, pg.title && pg.title.replace(/ each\.?$/, ''), 'The company grows'].find((h) => h && HM.textWidth(h) <= W - 20);
  HM.text(p, head, X + 10, Y + 7, 'K');
  p.hline(X + 8, X + W - 9, Y + 17, 'x');
  const at = [];
  L.forEach((u, j) => {
    const y = Y + 22 + j * ROW, landed = j < n, fresh = landed && t - LEAD - j * TICK < 260;
    at.push([u, y, landed]);
    const great = landed && greatLevel(u.gains), ty = y + 9;
    if (j) p.hline(X + 28, X + W - 12, y, 'v');
    HM.text(p, SHORT(u.name), X + 30, ty, landed ? 'K' : 'k');
    HM.text(p, landed ? `level ${u.level}${great ? '!' : ''}` : `level ${u.level - 1}`, X + 92, ty - (fresh ? 1 : 0), great ? (Math.floor(now / 160) % 2 ? 'Y' : 'F') : landed ? 'K' : 'x', great ? 'K' : undefined);
    if (landed) {
      const gs = Object.entries(u.gains || {}).filter(([, v]) => v > 0), room = X + W - 10 - (X + 146);
      const g = [gs.map(([k, v]) => `${LABEL[k]} +${v}`).join('  '), gs.map(([k, v]) => `${LABEL[k]} +${v}`).join(' '), gs.map(([k, v]) => `${LABEL[k]}+${v}`).join(' ')].find((x) => HM.textWidth(x) <= room) || gs.map(([k]) => LABEL[k]).join(' ');
      HM.text(p, g, X + 146, ty, 'Y', 'K');
    }
  });
  if (settled && Math.floor(now / 350) % 2) p.stamp(['KKKKK', '.KwK.', '..K..'], X + W - 16, Y + H - 11);
  p.draw(ctx, 0, 0);
  // each one's figure at the head of their row, lit as their level lands
  for (const [u, y, landed] of at) {
    const { frames } = spriteOf({ name: u.name, side: 'blue', cls: u.cls, look: u.look }); if (!frames) continue;
    const f = frames[landed ? Math.floor(now / 420) % frames.length : 0], w = f[0].length, h = f.length, q = new HM.Pix(w, h); q.stamp(f, 0, 0);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; q.draw(cv.getContext('2d'), 0, 0);
    ctx.globalAlpha = landed ? 1 : 0.45; ctx.imageSmoothingEnabled = false; ctx.drawImage(cv, X + 6, y + ROW - h); ctx.globalAlpha = 1;
  }
}
