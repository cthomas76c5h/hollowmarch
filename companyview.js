// The company, at camp or on the road: who they are now (level, rank, what they carry), the packs, and the record.
// Opened from the road menu (x). Arrows choose, z acts, x goes back. Promotion happens here, by the company's own
// hand (progress.js). Nothing here changes the rules of battle; it only changes what people carry into the next one.
import * as E from './rules/engine.js';
import { bondLine } from './supports.js';
import { Dialogue } from './dialogue.js';
import { CARRY, KIT, RECORD, PROMOTE_LEVEL, iconOf, nameOf, noteOf, canPromote, ranksFor, promote, promotionLines, initKit, canWield, boostersIn, useBooster } from './progress.js';
import { keyOf } from './chronicle.js';
import { wrap } from './levelpanel.js';
import { sfx } from './stage/audio.js';
import { scrollTop, scrollMarks } from './muster.js';
import { spriteOf } from './sprites.js';
import { entries, drawJournal, KINDS } from './journal.js';

const HM = window.HM;
const STAT = E.STATS; // hp str mag skl / spd lck def res
/** what someone says when asked to hand back a blade sworn to them */
const SWORN = { mercy: (who) => [[null, `${who} keeps the Veyrian Mercy. A mercy is sworn to one hand, Garran says: the law that made it says so, and so does the smith who blunted it.`]] };
const SHORT = (n) => ({ 'Sir Garran Vale': 'Garran', 'Maud Fenner': 'Maud', 'Brother Ansel': 'Ansel', 'Tamsin Hale': 'Tamsin', 'Tobin the Drover': 'Tobin', 'Old Nan Ebbe': 'Nan', 'Sergeant Bram Tolley': 'Tolley', 'Lamp Warden Ree': 'Ree', 'Kit Sallow': 'Kit', 'Odile Pennywort': 'Odile', 'Captain Edda Dunmore': 'Dunmore', 'Master Merrin Lisle': 'Merrin', 'Princess Seraphine': 'Seraphine' })[n] || n;

const row0 = (v) => v.rows[v.i].kind;

export class CompanyView {
  /** save: the march; members(): the company as the next battle fields them (specs); done(): close */
  constructor({ save, members, done }) {
    this.save = save; this.members = members; this.done = done; initKit(save);
    this.i = 0; this.mode = 'list'; this.menu = null; this.talk = null;
    this.refresh();
  }
  refresh() {
    this.people = this.members().filter((s) => s.name && !s.guest);
    this.rows = [...this.people.map((s) => ({ kind: 'person', spec: s })), { kind: 'packs' }, { kind: 'record' }];
    this.i = Math.min(this.i, this.rows.length - 1);
  }
  rec(name) { return this.save.roster[name] || null; }
  /** what a person carries right now: their saved kit, or the chapter's issue if they have not fought yet */
  kit(spec) { return (spec.items || []).map((it) => (typeof it === 'object' ? it : { id: it, uses: E.fullUses(it) })); }
  setKit(spec, items) {
    const r = (this.save.roster[spec.name] = this.save.roster[spec.name] || { level: spec.level || 1, xp: 0, gains: {} });
    r.items = items; r.issued = [...new Set([...(r.issued || []), ...(spec.items || []).map((it) => (typeof it === 'object' ? it.id : it))])];
  }
  stats(spec) {
    const c = E.CLASSES[spec.cls], b = spec.boost || {};
    const own = (E.PERSONAL[spec.name] || {}).base || {};
    return Object.fromEntries([...STAT, 'con'].map((k) => [k, Math.min((c[k] || 0) + (b[k] || 0) + (own[k] || 0), k === 'con' ? 99 : E.capOf(spec.cls, k))]));
  }
  /** their weapon experience: as saved, or what they will take the field with */
  wexp(spec) { const r = this.rec(spec.name); return (r && r.wexp) || spec.wexp || E.startWexp(spec.cls, spec.level || 1, spec.items || []); }
  canWield(spec, id) { return !E.WEAPONS[id] || canWield(spec.cls, this.wexp(spec), id); }

  // ------------------------------------------------------------------ input
  move(dx, dy) {
    if (this.talk) return;
    if (this.journal) { // the record: up and down through the entries, left and right to the next kind's first
      const J = this.journal, L = J.list; if (!L.length) return;
      if (dy) J.i = (J.i + dy + L.length) % L.length;
      else if (dx) { const kinds = KINDS.map(([k]) => k).filter((k) => L.some((e) => e.kind === k)), at = kinds.indexOf(L[J.i].kind), k = kinds[(at + dx + kinds.length) % kinds.length]; J.i = L.findIndex((e) => e.kind === k); }
      return;
    }
    if (this.menu) { const m = this.menu; m.i = (m.i + dy + m.items.length) % m.items.length; return; }
    this.i = (this.i + dy + this.rows.length) % this.rows.length;
  }
  confirm() {
    if (this.talk) { this.talk.confirm(); if (this.talk.done) { this.talk = null; this.refresh(); } return; }
    if (this.journal) return;
    if (this.menu) { const m = this.menu; const it = m.items[m.i]; this.menu = null; it[1](); return; }
    const row = this.rows[this.i];
    if (row.kind === 'person') return this.personMenu(row.spec);
    if (row.kind === 'packs') return this.packsMenu();
    if (row.kind === 'record') return this.recordMenu();
  }
  cancel() {
    if (this.talk) { this.confirm(); return; }
    if (this.journal) { this.journal = null; return; }
    if (this.menu) { this.menu = this.menu.back ? this.menu.back() : null; return; }
    this.done();
  }
  point() {} pointMenu() { return false; }
  update(dt) { if (this.talk) this.talk.update(dt); }

  // ------------------------------------------------------------------ menus
  personMenu(spec) {
    const items = [], kit = this.kit(spec), packs = this.save.packs;
    const sworn = (it) => SWORN[it.id] && (this.save.sworn || {})[it.id] === spec.name; // a Veyrian mercy is sworn to one hand
    if (kit.length) items.push(['give to the packs', () => this.pick('give to the packs', kit.map((it, k) => [this.label(it), () => {
      if (sworn(it)) { this.talk = new Dialogue(SWORN[it.id](SHORT(spec.name)), { dim: 0.2 }); return; }
      kit.splice(k, 1); packs.push(it); this.setKit(spec, kit); this.refresh(); }, it.id]), () => this.personMenu(spec))]);
    const fit = packs.map((it, k) => [it, k]).filter(([it]) => !KIT[it.id] && this.canWield(spec, it.id));
    if (fit.length && kit.length < CARRY) items.push(['take from the packs', () => this.pick('take from the packs', fit.map(([it]) => [this.label(it), () => {
      packs.splice(packs.indexOf(it), 1); kit.push(it); this.setKit(spec, kit);
      if (SWORN[it.id] && !(this.save.sworn || {})[it.id]) (this.save.sworn = this.save.sworn || {})[it.id] = spec.name;
      this.refresh(); }, it.id]), () => this.personMenu(spec))]);
    for (const id of boostersIn(this.save)) items.push([`use ${E.ITEMS[id].name.toLowerCase()}`, () => { /* a stat booster: once, for good */
      const g = useBooster(this.save, spec.name, id); if (!g) return;
      sfx.play('level'); this.refresh();
      this.talk = new Dialogue([[null, `${SHORT(spec.name)}: ${Object.entries(g).map(([k, n]) => `${k} +${n}`).join(', ')}, for good.`]], { dim: 0.6 }); /* darker than the house 0.2: it sits over the stat panel */
    }, id]);
    for (const rank of ranksFor(this.save, spec.name, spec.cls)) items.push([`promote: ${E.CLASSES[rank].name.toLowerCase()}`, () => {
      // the badge costs an insignia and can't be taken back: say yes twice
      this.menu = { title: `${SHORT(spec.name)}: ${E.CLASSES[rank].name.toLowerCase()}?`, items: [[`pin the badge`, () => this.doPromote(spec, kit, rank), null, this.preview(spec, rank)], ['not yet', () => this.personMenu(spec), null, this.preview(spec, rank)]], i: 0, back: () => { this.personMenu(spec); return this.menu; } };
    }, null, this.preview(spec, rank)]);
    items.push(['back', () => {}]);
    this.menu = { title: SHORT(spec.name), items, i: 0 };
  }
  /** what a promotion would change, in one or two lines: each stat that rises, move, the weapons, and the class's own gift */
  preview(spec, rank) {
    const before = this.stats(spec), after = this.stats({ ...spec, cls: rank }), C = E.CLASSES[rank], was = E.CLASSES[spec.cls];
    const ups = [...STAT, 'con'].filter((k) => (after[k] || 0) !== (before[k] || 0)).map((k) => `${k} ${after[k] - before[k] > 0 ? '+' : ''}${after[k] - before[k]}`);
    const arms = (E.WIELD[rank] || []).filter((k) => k !== 'bare'), newArms = arms.filter((k) => !(E.WIELD[spec.cls] || []).includes(k));
    return [`${C.name}: ${ups.join(' ') || 'no stat change'}`, `move ${C.mov}${C.mov !== was.mov ? ` (${C.mov > was.mov ? '+' : ''}${C.mov - was.mov})` : ''}${C.move !== was.move ? `, ${C.move}` : ''}  ${arms.join('/')}${newArms.length ? ` (new: ${newArms.join(', ')})` : ''}.  ${C.feat || ''}`].join(' | ');
  }
  doPromote(spec, kit, rank) {
    {
      const before = this.stats(spec), from = spec.cls;
      const out = {}, to = promote(this.save, spec.name, spec.cls, kit, rank, out); if (!to) return;
      const after = this.stats({ ...spec, cls: to });
      // the ceremony: the badge pinned (their own words), then the change itself, stat by stat (levelpanel.js)
      this.talk = new Dialogue([...promotionLines(keyOf(spec.name), SHORT(spec.name), to).slice(0, -1), ...(out.lines || []),
        { promotion: { name: spec.name, look: spec.look, from, to, before, after } }], { dim: 0.2 });
      this.menu = null; this.refresh();
    }
  }
  packsMenu() {
    const p = this.save.packs; if (!p.length) return;
    this.pick('the packs', p.map((it) => [this.label(it), () => this.read(it.id), it.id]), null);
  }
  /** the record opens as the journal, at the latest thing found */
  recordMenu() {
    const list = entries(this.save); if (!list.length) return;
    const last = Object.keys(this.save.record || {}).filter((id) => RECORD[id]).pop();
    this.journal = { list, i: Math.max(0, list.findIndex((e) => e.id === last)), top: 0 };
  }
  read(id) { const t = noteOf(id); if (t) this.talk = new Dialogue([[null, `${nameOf(id)}. ${t}`]], { dim: 0.2 }); }
  pick(title, items, back) { this.menu = { title, items: [...items, ['back', () => back && back()]], i: 0, back: back ? () => { back(); return this.menu; } : null }; }
  label(it) { return `${nameOf(it.id)}${it.uses != null ? ` ${it.uses}` : ''}`; }

  // ------------------------------------------------------------------ drawing
  draw(c, now) {
    const p = new HM.Pix(320, 180);
    HM.panel(p, 0, 0, 320, 180);
    // the soldier's page (the interface's second pass, Dec 16): the roll on the left, a bookmark on the one open
    HM.rubric(p, 'the company', 10, 8, 98);
    const per = 12, top = (this.top = scrollTop(this.top || 0, this.i, this.rows.length, per));
    scrollMarks(p, 54, 18, 22 + per * 11, top, this.rows.length, per);
    this.rows.forEach((r, k) => {
      if (k < top || k >= top + per) return;
      const y = 22 + (k - top) * 11, on = k === this.i;
      if (on) HM.ribbon(p, 10, y - 2, 98);
      if (r.kind === 'person') {
        const lv = (this.rec(r.spec.name) || {}).level || r.spec.level || 1, ready = canPromote(this.save, r.spec.name, r.spec.cls).ok;
        HM.text(p, SHORT(r.spec.name), 13, y, on ? 'K' : 'k'); HM.text(p, `${lv}`, 103 - HM.textWidth(`${lv}`), y, 'I');
        if (ready) p.rect(90, y + 2, 3, 3, 'a');
      } else HM.text(p, r.kind === 'packs' ? `the packs  ${this.save.packs.length}` : `the record  ${Object.keys(this.save.record || {}).length}`, 13, y, on ? 'K' : 'I');
    });
    if (!this.menu) HM.text(p, row0(this) === 'person' ? 'z choose   x back' : 'z look   x back', 10, 167, 'I');
    p.vline(114, 8, 172, 'v');
    const row = this.rows[this.i], X = 120, Wd = HM.textWidth;
    if (row.kind === 'person') {
      const s = row.spec, r = this.rec(s.name) || {}, st = this.stats(s), cls = E.CLASSES[s.cls], lv = r.level || s.level || 1;
      // the head of the page: their miniature, name, rank, experience, health, arms
      HM.niche(p, X, 6, 46, 56, spriteOf({ ...s, side: 'blue' }), { key: `${s.name}|${s.cls}` });
      const T = 172; HM.rubric(p, s.name, T, 7);
      HM.text(p, `${cls.name.toLowerCase()}${cls.tier ? ', promoted' : ''}`, T, 16, 'I');
      HM.text(p, 'lv', T, 25, 'I'); HM.text(p, `${lv}`, T + 12, 25, 'K');
      HM.text(p, 'xp', T + 30, 25, 'I'); HM.statBar(p, T + 44, 27, 50, r.xp || 0, 100, 'Y', false); HM.text(p, `${r.xp || 0}`, T + 98, 25, 'k');
      HM.text(p, 'hp', T, 34, 'I'); HM.text(p, `${st.hp}`, T + 12, 34, 'K'); HM.statBar(p, T + 30, 36, 64, st.hp, E.capOf(s.cls, 'hp'), 'T');
      const wx = this.wexp(s); let rx = T;
      E.WIELD[s.cls].filter((k) => k !== 'bare').forEach((k) => { HM.icon(p, k, rx, 42); HM.text(p, E.rankOfPoints(wx[k] || 0), rx + 11, 43, 'K'); rx += 24; });
      HM.text(p, 'move', rx + 2, 43, 'I'); HM.text(p, `${cls.mov}`, rx + 27, 43, 'K');
      const pr = canPromote(this.save, s.name, s.cls);
      // the header's last line: how promotion stands, or, once promoted, their supports (wisteria, the bonds' colour)
      const bl = bondLine(this.save, s.name), bondsUp = cls.tier && bl;
      if (!cls.tier) { const t = pr.ok ? `ready to promote: ${E.CLASSES[pr.to].name.toLowerCase()}` : `promotion: ${pr.why.replace('an Old Guard insignia', 'an insignia')}`; HM.text(p, t, T, 52, pr.ok ? 'Z' : 'I'); }
      else if (bl) HM.text(p, `supports: ${bl}`, T, 52, 'Z');
      HM.divider(p, X, 312, 65);
      // the numbers, each with a bar under it against its class's limit (gold when it is there)
      ['str', 'mag', 'skl', 'spd', 'lck', 'def', 'res', 'con'].forEach((k, j) => {
        const x = X + (j % 4) * 49, y = 69 + (j >> 2) * 12, v = st[k], cap = k === 'con' ? 20 : E.capOf(s.cls, k);
        HM.text(p, k, x, y, 'I'); HM.text(p, `${v}`, x + 40 - Wd(`${v}`), y, 'K'); HM.statBar(p, x, y + 8, 40, v, cap, 'T', k !== 'con');
      });
      HM.divider(p, X, 312, 95);
      // what they carry: an icon each, the uses at the right; a weapon they can't yet wield says what it needs
      const kit = this.kit(s);
      for (let k = 0; k < CARRY; k++) {
        const y = 99 + k * 9, it = kit[k];
        if (!it) { HM.text(p, '-', X + 11, y, 'v'); continue; }
        HM.icon(p, iconOf(it.id), X, y - 1);
        const need = E.WEAPONS[it.id] && !this.canWield(s, it.id) ? `  needs ${E.WEAPONS[it.id].rank}` : '';
        const w = HM.text(p, nameOf(it.id), X + 11, y, 'k'); if (need) HM.text(p, need, X + 11 + w, y, 's');
        if (it.uses != null) HM.text(p, `${it.uses}`, 312 - Wd(`${it.uses}`), y, 'I');
      }
      // their art or what rank will bring: a rubric title, then the prose after it, three lines at most
      const art = E.ARTS[s.look], next = cls.tier ? s.cls : E.PROMOTE[E.baseClass(s.cls)], alt = cls.tier ? null : E.promotionsOf(E.baseClass(s.cls))[1];
      let title = null, prose = '';
      if (art) { title = art.name; prose = `${cls.tier || !next ? '' : `(at rank: ${E.CLASSES[next].name.toLowerCase()}) `}${art.note}`; }
      else if (next && E.CLASSES[next].feat) { title = E.CLASSES[next].name; prose = `${cls.tier ? '' : '(at rank) '}${E.CLASSES[next].feat}${alt ? ` Or ${E.CLASSES[alt].name.toLowerCase()}: ${E.CLASSES[alt].feat}` : ''}`; }
      if (title) {
        const tw = Wd(title) + 10, words = prose.split(' '), ls = []; let line = '', room = 192 - tw;
        for (const wd of words) { const t = line ? `${line} ${wd}` : wd; if (Wd(t) > room && line) { ls.push(line); line = wd; room = 192; } else line = t; }
        if (line) ls.push(line);
        // the name on a clay tab, ivory lettering: set apart from the prose that follows it
        p.rect(X, 143, tw - 4, 11, 's'); p.hline(X, X + tw - 5, 143, 'r'); HM.text(p, title, X + 3, 145, 'w');
        const n = bl && !bondsUp ? 2 : 3; // the supports line takes the last row when it isn't in the header
        ls.slice(0, n).forEach((l, k) => { const last = k === n - 1 && ls.length > n; HM.text(p, last ? l.replace(/\S*$/, '...') : l, k ? X : X + tw, 145 + k * 9, 'k'); });
      }
      if (bl && !bondsUp) HM.text(p, `supports: ${bl}`, X, 169, 'Z'); // supports.js
    } else if (row.kind === 'packs') {
      HM.rubric(p, 'the packs', X, 8, 192);
      HM.text(p, `stores ${this.save.stores || 0}    coin ${this.save.coin || 0}`, X, 20, 'I');
      this.save.packs.slice(0, 12).forEach((it, k) => { const x = X + (k >= 6 ? 98 : 0), y = 34 + (k % 6) * 11; HM.icon(p, iconOf(it.id), x, y - 1);
        let l = this.label(it); while (HM.textWidth(l) > 84 && l.length > 4) l = l.slice(0, -2) + '.'; HM.text(p, l, x + 11, y, 'k'); });
      if (this.save.packs.length > 12) HM.text(p, `and ${this.save.packs.length - 12} more`, X, 34 + 6 * 11, 'I');
      if (!this.save.packs.length) HM.text(p, 'nothing spare', X, 34, 'I');
    } else { // the record: how much of each kind, and the latest found; z opens the journal
      HM.rubric(p, 'the record', X, 8, 192);
      HM.text(p, 'what the company has found', X, 20, 'I');
      const list = entries(this.save);
      KINDS.forEach(([k, label], j) => { const n = list.filter((e) => e.kind === k).length, y = 36 + j * 12; HM.icon(p, k, X, y - 1); HM.text(p, label, X + 12, y, n ? 'k' : 'I'); HM.text(p, `${n}`, X + 92 - Wd(`${n}`), y, n ? 'K' : 'I'); });
      const last = Object.keys(this.save.record || {}).filter((id) => RECORD[id]).slice(-4).reverse();
      if (last.length) { HM.divider(p, X, 312, 88); HM.text(p, 'lately', X, 94, 'I'); last.forEach((id, k) => HM.text(p, RECORD[id].name, X + 6, 106 + k * 10, 'k')); }
      else HM.text(p, 'nothing yet', X, 94, 'I');
    }
    // the open menu, and a word about whatever it points at
    if (this.menu) {
      // the packs and the record run to thirty lines: the menu shows ten at a time and scrolls (the interface pass, Dec 16)
      const m = this.menu, per = 10, n = Math.min(per, m.items.length), top = (m.top = scrollTop(m.top || 0, m.i, m.items.length, per));
      const w = Math.max(110, ...m.items.map(([s]) => HM.textWidth(s) + 26)), h = n * 11 + 22, x = 318 - w, y = Math.max(4, 132 - h);
      HM.panel(p, x, y, w, h); HM.text(p, m.title, x + 8, y + 5, 'x');
      m.items.slice(top, top + per).forEach(([s], k) => HM.text(p, s, x + 16, y + 17 + k * 11, k + top === m.i ? 'k' : 'x'));
      p.stamp(['KK..', 'KwK.', 'KwwK', 'KwK.', 'KK..'], x + 6, y + 18 + (m.i - top) * 11);
      scrollMarks(p, x + w - 14, y + 14, y + 17 + per * 11 - 2, top, m.items.length, per);
      const id = m.items[m.i][2], pv = m.items[m.i][3]; const t = id && (KIT[id] ? KIT[id].note : (E.itemInfo(id) || {}).note);
      if (pv) { const ls = pv.split(' | ').flatMap((l) => wrap(l, 300)).slice(0, 3); HM.panel(p, 4, 176 - 10 - ls.length * 9, 312, 10 + ls.length * 9); ls.forEach((l, k) => HM.text(p, l, 10, 176 - 5 - ls.length * 9 + k * 9, k ? 'x' : 'k')); } // a promotion's preview
      else if (t) { HM.panel(p, 4, 146, 312, 30); HM.text(p, t.length > 74 ? t.slice(0, 73) + '.' : t, 10, 153, 'k'); }
    }
    if (this.journal) { this.journal.top = drawJournal(p, this.journal.list, this.journal.i, this.journal.top); }
    p.draw(c, 0, 0);
    if (this.talk) this.talk.draw(c, now);
  }
}
