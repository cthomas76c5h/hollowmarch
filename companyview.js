// The company, at camp or on the road: who they are now (level, rank, what they carry), the packs, and the record.
// Opened from the road menu (x). Arrows choose, z acts, x goes back. Promotion happens here, by the company's own
// hand (progress.js). Nothing here changes the rules of battle; it only changes what people carry into the next one.
import * as E from './rules/engine.js';
import { bondLine } from './supports.js';
import { Dialogue } from './dialogue.js';
import { CARRY, KIT, RECORD, PROMOTE_LEVEL, nameOf, noteOf, canPromote, ranksFor, promote, promotionLines, initKit, canWield, boostersIn, useBooster } from './progress.js';
import { keyOf } from './chronicle.js';
import { wrap } from './levelpanel.js';
import { sfx } from './stage/audio.js';
import { scrollTop, scrollMarks } from './muster.js';

const HM = window.HM;
const STAT = E.STATS; // hp str mag skl / spd lck def res
/** what someone says when asked to hand back a blade sworn to them */
const SWORN = { mercy: (who) => [[null, `${who} keeps the Veyrian Mercy. A mercy is sworn to one hand, Garran says: the law that made it says so, and so does the smith who blunted it.`]] };
const SHORT = (n) => ({ 'Sir Garran Vale': 'Garran', 'Maud Fenner': 'Maud', 'Brother Ansel': 'Ansel', 'Tamsin Hale': 'Tamsin', 'Tobin the Drover': 'Tobin', 'Old Nan Ebbe': 'Nan', 'Sergeant Bram Tolley': 'Tolley', 'Lamp Warden Ree': 'Ree', 'Kit Sallow': 'Kit', 'Odile Pennywort': 'Odile', 'Captain Edda Dunmore': 'Dunmore', 'Master Merrin Lisle': 'Merrin', 'Princess Seraphine': 'Seraphine' })[n] || n;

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
    if (this.menu) { const m = this.menu; m.i = (m.i + dy + m.items.length) % m.items.length; return; }
    this.i = (this.i + dy + this.rows.length) % this.rows.length;
  }
  confirm() {
    if (this.talk) { this.talk.confirm(); if (this.talk.done) { this.talk = null; this.refresh(); } return; }
    if (this.menu) { const m = this.menu; const it = m.items[m.i]; this.menu = null; it[1](); return; }
    const row = this.rows[this.i];
    if (row.kind === 'person') return this.personMenu(row.spec);
    if (row.kind === 'packs') return this.packsMenu();
    if (row.kind === 'record') return this.recordMenu();
  }
  cancel() {
    if (this.talk) { this.confirm(); return; }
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
  recordMenu() {
    const ids = Object.keys(this.save.record || {}); if (!ids.length) return;
    this.pick('the record', ids.map((id) => [RECORD[id].name, () => this.read(id), id]), null);
  }
  read(id) { const t = noteOf(id); if (t) this.talk = new Dialogue([[null, `${nameOf(id)}. ${t}`]], { dim: 0.2 }); }
  pick(title, items, back) { this.menu = { title, items: [...items, ['back', () => back && back()]], i: 0, back: back ? () => { back(); return this.menu; } : null }; }
  label(it) { return `${nameOf(it.id)}${it.uses != null ? ` ${it.uses}` : ''}`; }

  // ------------------------------------------------------------------ drawing
  draw(c, now) {
    const p = new HM.Pix(320, 180);
    HM.panel(p, 0, 0, 320, 180);
    HM.text(p, 'the company', 10, 8, 'K'); p.hline(10, 104, 18, 'x');
    // the list scrolls once the company outgrows the panel (the interface pass, Dec 16: the packs and the record ran off it)
    const per = 13, top = (this.top = scrollTop(this.top || 0, this.i, this.rows.length, per));
    scrollMarks(p, 54, 20, 23 + per * 11, top, this.rows.length, per);
    this.rows.forEach((r, k) => {
      if (k < top || k >= top + per) return;
      const y = 23 + (k - top) * 11, on = k === this.i;
      if (on) p.rect(6, y - 2, 104, 11, 'w');
      if (r.kind === 'person') {
        const lv = (this.rec(r.spec.name) || {}).level || r.spec.level || 1, ready = canPromote(this.save, r.spec.name, r.spec.cls).ok;
        HM.text(p, SHORT(r.spec.name), 10, y, on ? 'K' : 'k'); HM.text(p, `${lv}`, 98 - HM.textWidth(`${lv}`), y, 'x');
        if (ready) p.rect(88, y + 2, 3, 3, 'a');
      } else HM.text(p, r.kind === 'packs' ? `the packs  ${this.save.packs.length}` : `the record  ${Object.keys(this.save.record || {}).length}`, 10, y, on ? 'K' : 'x');
    });
    p.vline(114, 8, 172, 'x');
    const row = this.rows[this.i], X = 122;
    if (row.kind === 'person') {
      const s = row.spec, r = this.rec(s.name) || {}, st = this.stats(s), cls = E.CLASSES[s.cls];
      HM.text(p, s.name, X, 8, 'K');
      HM.text(p, `${cls.name.toLowerCase()}${cls.tier ? '  (promoted)' : ''}   lv ${r.level || s.level || 1}   xp ${r.xp || 0}`, X, 20, 'x');
      STAT.forEach((k, j) => { const x = X + (j % 4) * 46, y = 34 + Math.floor(j / 4) * 11; HM.text(p, k, x, y, 'x'); HM.text(p, `${st[k]}`, x + 22, y, 'k'); });
      const wx = this.wexp(s), ranks = E.WIELD[s.cls].filter((k) => k !== 'bare').map((k) => `${k} ${E.rankOfPoints(wx[k] || 0)}`).join('  ');
      HM.text(p, `${ranks}   move ${cls.mov}  con ${st.con}`, X, 56, 'x');
      HM.text(p, 'carries', X, 67, 'x');
      const kit = this.kit(s);
      for (let k = 0; k < CARRY; k++) HM.text(p, kit[k] ? this.label(kit[k]) + (kit[k] && E.WEAPONS[kit[k].id] && !this.canWield(s, kit[k].id) ? `  (needs ${E.WEAPONS[kit[k].id].rank})` : '') : '-', X + 6, 77 + k * 9, kit[k] ? 'k' : 'v');
      const pr = canPromote(this.save, s.name, s.cls);
      const art = E.ARTS[s.look], ay = art ? 121 : 128; // one of the six: room for their art's three lines
      HM.text(p, pr.ok ? `ready to promote: ${E.CLASSES[pr.to].name.toLowerCase()}` : cls.tier ? 'promoted' : `promotion: ${pr.why}`, X, ay, pr.ok ? 'a' : 'x');
      // what rank will bring (or has brought): the promoted class's signature, so there is something to want
      const next = cls.tier ? s.cls : E.PROMOTE[E.baseClass(s.cls)], feat = next && E.CLASSES[next].feat, alt = cls.tier ? null : E.promotionsOf(E.baseClass(s.cls))[1];
      if (art && next) { // one of the six: the art they'll have, named ahead of time, so there is something to want
        HM.text(p, cls.tier ? `${art.name}` : `at rank: ${E.CLASSES[next].name.toLowerCase()}, ${art.name}`, X, 130, cls.tier ? 'K' : 'a');
        wrap(art.note, 192).slice(0, 3).forEach((l, k) => HM.text(p, l, X, 139 + k * 9, cls.tier ? 'x' : 'k'));
      } else if (feat) { const t = cls.tier ? feat : `${E.CLASSES[next].name}: ${feat}`; HM.text(p, t.length > 44 ? t.slice(0, 43) + '.' : t, X, 139, cls.tier ? 'x' : 'v'); }
      if (alt && !art) { const t = `${E.CLASSES[alt].name}: ${E.CLASSES[alt].feat}`; HM.text(p, t.length > 44 ? t.slice(0, 43) + '.' : t, X, 148, 'v'); }
      if (!cls.tier && !pr.ok && !art) HM.text(p, `(level ${PROMOTE_LEVEL}, and an Old Guard insignia)`, X, 158, 'v');
      if (alt && art) HM.text(p, `or ${E.CLASSES[alt].name.toLowerCase()}: ${E.CLASSES[alt].feat}`.slice(0, 46), X, 158, 'v');
      const bl = bondLine(this.save, s.name); if (bl) HM.text(p, `supports: ${bl}`, X, 168, 'a'); // supports.js
    } else if (row.kind === 'packs') {
      HM.text(p, 'the packs', X, 8, 'K');
      HM.text(p, `stores ${this.save.stores || 0}    coin ${this.save.coin || 0}`, X, 20, 'x');
      this.save.packs.slice(0, 12).forEach((it, k) => HM.text(p, this.label(it), X + (k >= 6 ? 96 : 0), 34 + (k % 6) * 11, 'k'));
      if (this.save.packs.length > 12) HM.text(p, `and ${this.save.packs.length - 12} more`, X, 34 + 6 * 11, 'x');
      if (!this.save.packs.length) HM.text(p, 'nothing spare', X, 34, 'v');
    } else {
      HM.text(p, 'the record', X, 8, 'K');
      HM.text(p, 'what the company has found', X, 20, 'x');
      const ids = Object.keys(this.save.record || {}), more = ids.length > 11; // the latest found, and how many more (z to read them all)
      ids.slice(-(more ? 10 : 11)).forEach((id, k) => HM.text(p, RECORD[id].name, X, 34 + k * 11, 'k'));
      if (more) HM.text(p, `and ${ids.length - 10} more`, X, 34 + 10 * 11, 'x');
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
    } else HM.text(p, row.kind === 'person' ? 'z  choose   x  back' : 'z  look   x  back', 122, 166, 'x');
    p.draw(c, 0, 0);
    if (this.talk) this.talk.draw(c, now);
  }
}
