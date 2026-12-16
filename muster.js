// The muster: who goes into the next battle, when the company has more people than the battle has room for.
// Shown before a chapter or a band only if there is a real choice. Wren always goes. A city's own defenders (Ree, the
// Hollow Shield) fight beside the company and take none of its places.
//
// How many go is fixed by the battle, not the company: the field's room, less the city's defenders, and never more than
// one beyond the company the battle was written for (the room Sergeant Tolley already took). So a battle with nobody
// extra plays exactly as it was balanced; a bigger company means a choice, not a bigger army.
// Arrows choose, z takes someone in or out (or marches), x goes back to the map where that is allowed.

/** a city's own defenders: they fight where their city is, and are never the company's to choose */
export const CITY = new Set(['Lamp Warden Ree', 'Hollow Shield']);
/** who always goes */
export const REQUIRED = new Set(['Wren']);
/** the march's militia: volunteers who come along, not the company's sworn. By default they take turns with the rest
 *  of the bench instead of a place in every battle (docs/ACT_I_REVIEW_6.md, weakness 2) */
export const MILITIA = new Set(['Tobin the Drover', 'Old Nan Ebbe']);

/** how many of the company a battle takes. written: the specs the battle was written with; slots: the field's room */
export function capOf(written, slots) {
  const allies = written.filter((s) => CITY.has(s.name)).length, people = written.length - allies;
  return Math.max(1, Math.min(slots - allies, people + 1));
}

/** The default choice. names: everyone who could go, in the company's own order (the battle's people, then Tolley, then
 *  whoever has joined, in the order they came). written: the names the battle was written with. strength(name): how
 *  strong someone is now (level, more if promoted). last: the last muster { went, benched, custom, waited }, if any;
 *  waited counts the musters in a row each person has sat out.
 *  - Wren goes.
 *  - Until the player has changed a team themselves, the battle's own people go (except the militia, who take turns with
 *    the rest), and any place left goes round the rest in turn: whoever has waited longest goes (someone who joined since the last muster first of all), the
 *    strongest first among equals. Nobody sits out for good just
 *    for joining late or starting weak (they share the experience the bench gets, progress.js SHARE.bench).
 *  - Once they have (custom), their choice stands: whoever they sent goes again, whoever they benched stays benched.
 *  - Either way, someone the story has just brought in (written into this battle, and in neither list last time) gets a
 *    place before the rest, and anyone else new waits for a free one, strongest first. */
export function choose(names, cap, last, written = names, strength = () => 0) {
  const out = names.filter((n) => REQUIRED.has(n));
  const add = (n) => { if (out.length < cap && !out.includes(n)) out.push(n); };
  const fresh = (n) => !last || (!last.went.includes(n) && !last.benched.includes(n));
  const strongest = (list) => list.map((n, k) => [n, k]).sort((a, b) => strength(b[0]) - strength(a[0]) || a[1] - b[1]).map(([n]) => n);
  if (last && last.custom) {
    names.filter((n) => written.includes(n) && fresh(n)).forEach(add);
    names.filter((n) => last.went.includes(n)).forEach(add);
    strongest(names.filter(fresh)).forEach(add);
  } else {
    names.filter((n) => written.includes(n) && !MILITIA.has(n)).forEach(add);
    // someone who joined since the last muster has never had a turn: they go first, the way a player tries the new face
    const waited = (last && last.waited) || {}, wait = (n) => (!last || !last.waited ? 0 : n in waited ? waited[n] : Infinity);
    // the militia have no place by right: they take their turn in the rotation with everyone else
    const rest = strongest(names.filter((n) => !written.includes(n) || MILITIA.has(n)));
    rest.map((n, k) => [n, k]).sort((a, b) => wait(b[0]) - wait(a[0]) || a[1] - b[1]).forEach(([n]) => add(n));
  }
  return out;
}

/** the muster to remember: who went, who sat out, whether the player chose, and how long each has waited */
export function remember(last, names, chosen, changed) {
  const before = (last && last.waited) || {}, waited = { ...before };
  for (const n of names) waited[n] = chosen.includes(n) ? 0 : (before[n] || 0) + 1;
  return { went: chosen, benched: names.filter((n) => !chosen.includes(n)), custom: !!(changed || (last && last.custom)), waited };
}

/** The battle's list, with the chosen in it. Anyone the battle was written with keeps their place on the field; someone
 *  benched gives theirs to someone chosen who wasn't written in; anyone left over goes at the end. The engine places
 *  units in list order and drops any beyond the field's room (engine.js newBattle), and the first in the list leads. */
export function arrange(written, people, chosen) {
  const subs = people.filter((s) => chosen.includes(s.name) && !written.some((w) => w.name === s.name));
  const out = [];
  for (const w of written) {
    if (!w.name || CITY.has(w.name) || chosen.includes(w.name)) out.push(w);
    else if (subs.length) out.push(subs.shift());
  }
  return [...out, ...subs];
}

/** The first row a scrolling list of `rows` shows, `per` at a time, so that the cursor `i` keeps a row of look-ahead
 *  above and below it where there is one; `top` is where it was last drawn, so the list moves only when it must. */
export function scrollTop(top, i, rows, per) {
  if (rows <= per) return 0;
  if (i < top + 1) top = i - 1;
  if (i > top + per - 2) top = i - per + 2;
  return Math.max(0, Math.min(top, rows - per));
}
/** small carets above and below a scrolled list, where there is more of it */
export function scrollMarks(p, x, y0, y1, top, rows, per) {
  if (top > 0) p.stamp(['..s..', '.sss.', 'sssss'], x, y0 - 1);
  if (top + per < rows) p.stamp(['sssss', '.sss.', '..s..'], x, y1);
}

/** the roll's shields: blazoned (mist, a white chevron) for those who march, blank for those who wait */
const SHIELD_ON = ['KKKKKKK', 'KTTwTTK', 'KTwTwTK', 'KwTTTwK', 'KTTTTTK', '.KTTTK.', '..KKK..'];
const SHIELD_OFF = ['KKKKKKK', 'KVVVVVK', 'KVVVVVK', 'KVVVVVK', 'KVVVVVK', '.KVVVK.', '..KKK..'];

export class Muster {
  /** people: the company, as the battle would field them (fielded specs); cap: how many go; chosen: names, preselected;
   *  title: what the battle is; go(names): march with these; back(): to the map, or null if there is no going back */
  constructor({ people, cap, chosen, title, go, back = null, tag = (s) => s.cls, detail = () => [] }) {
    this.people = people; this.cap = cap; this.picks = new Set(chosen); this.changed = false; this.title = title; this.go = go; this.back = back; this.tag = tag; this.detail = detail;
    this.i = people.length; // the cursor starts on "march": the last choice stands unless the player changes it
    this.note = null;
  }
  get rows() { return this.people.length + 1; }
  move(dx, dy) { this.i = (this.i + dy + this.rows) % this.rows; this.note = null; }
  confirm() {
    if (this.i === this.people.length) return this.march();
    const n = this.people[this.i].name;
    if (REQUIRED.has(n)) { this.note = `${n} always goes.`; return; }
    if (this.picks.has(n)) { this.picks.delete(n); this.note = null; this.changed = true; return; }
    if (this.picks.size >= this.cap) { this.note = `Room for ${this.cap}. Take someone out first.`; return; }
    this.picks.add(n); this.note = null; this.changed = true;
  }
  cancel() { if (this.back) this.back(); }
  /** go with whoever is picked, in the company's own order */
  march() { this.go(this.people.map((s) => s.name).filter((n) => this.picks.has(n)), this.changed); }
  point() {} pointMenu() { return false; }
  update() {}

  draw(c) {
    // the roll of arms (the interface's second pass, Dec 16): a shield beside each name, blazoned in the company's colour
    // for those who march and left blank for those who wait; the one under the cursor shown in full at the right
    const HM = window.HM, p = new HM.Pix(320, 180), Wd = HM.textWidth;
    HM.panel(p, 0, 0, 320, 180);
    HM.text(p, 'who goes', 10, 8, 's'); HM.text(p, this.title, 10 + Wd('who goes') + 8, 8, 'I');
    const full = this.picks.size >= this.cap, tally = `${this.picks.size} of ${this.cap}`;
    HM.text(p, tally, 310 - Wd(tally), 8, full ? 'K' : 'A');
    p.hline(10, 310, 18, 'x');
    const per = 12, colW = 146, rows = this.rows, top = (this.top = scrollTop(this.top || 0, this.i, rows, per)), at = (k) => [12, 24 + (k - top) * 11];
    this.people.forEach((s, k) => {
      if (k < top || k >= top + per) return;
      const [x, y] = at(k), on = k === this.i, going = this.picks.has(s.name);
      if (on) HM.ribbon(p, x - 2, y - 2, colW - 4);
      p.stamp(going ? SHIELD_ON : SHIELD_OFF, x, y);
      const short = s.name.replace(/^(Sir|Brother|Old|Sergeant|Captain|Lamp Warden|Master|Princess|Dame) /, '');
      HM.text(p, short, x + 10, y, on || going ? 'K' : 'I');
      const tag = this.tag(s);
      HM.text(p, tag, x + colW - 8 - Wd(tag), y, going ? 'k' : 'I');
    });
    scrollMarks(p, 12 + colW / 2 - 4, 20, 24 + per * 11 - 1, top, rows, per);
    const [mx, my] = at(this.people.length), on = this.i === this.people.length;
    if (this.people.length < top + per) {
      if (on) HM.ribbon(p, mx - 2, my - 2, 60);
      HM.text(p, 'march', mx + 10, my, on ? 'K' : 's');
    }
    HM.text(p, this.note || (this.back ? 'z  take in or out   x  back to the map' : 'z  take in or out'), 10, 167, this.note ? 's' : 'I');
    p.vline(162, 22, 162, 'v');
    const s = this.people[this.i], d = s && this.detail(s);
    if (d && d.stats) {
      // a miniature, their name in rubric, what they are; their numbers; what they bring
      HM.niche(p, 168, 24, 46, 62, d.sprite, { key: d.key });
      HM.rubric(p, d.name.replace(/^(Sir|Brother|Old|Sergeant|Captain|Lamp Warden|Master|Princess|Dame) /, ''), 220, 25);
      HM.text(p, `${d.cls}, level ${d.level}`, 220, 35, 'I');
      [['hp', 'mov'], ['str', 'mag'], ['skl', 'spd'], ['lck', 'def'], ['res', 'con']].forEach((row, j) => row.forEach((k, c2) => {
        const x = 220 + c2 * 47, y = 47 + j * 9, v = k === 'mov' ? d.mov : d.stats[k];
        HM.text(p, k === 'mov' ? 'move' : k, x, y, 'I'); HM.text(p, `${v}`, x + 40 - Wd(`${v}`), y, 'K');
      }));
      HM.divider(p, 168, 310, 96);
      d.kit.forEach((it, k) => {
        const y = 101 + k * 10; HM.icon(p, it.icon, 168, y - 1);
        HM.text(p, it.name, 179, y, 'k'); if (it.uses != null) HM.text(p, `${it.uses}`, 310 - Wd(`${it.uses}`), y, 'I');
      });
    } else if (d && d.length) d.forEach(([t, col], k) => HM.text(p, t, 170, 24 + k * 11, col || 'k'));
    else if (!s) { // on "march": the company drawn up as it will go, in ranks of five, and who stays behind
      HM.rubric(p, `${this.picks.size} march`, 170, 25, 140);
      const going = this.people.filter((o) => this.picks.has(o.name)), waiting = this.people.filter((o) => !this.picks.has(o.name));
      going.forEach((o, k) => {
        const sp = (this.detail(o) || {}).sprite, g = sp && sp.frames && sp.frames[0]; if (!g) return;
        const cx = 184 + (k % 5) * 28, base = 70 + Math.floor(k / 5) * 36;
        p.rect(cx - 8, base, 16, 1, 'v'); p.stamp(g, cx - (g[0].length >> 1), base - g.length + 1, { map: sp.map });
      });
      HM.divider(p, 170, 310, 116);
      HM.text(p, `${waiting.length} wait`, 170, 122, 's');
      const names = waiting.map((o) => o.name.replace(/^(Sir|Brother|Old|Sergeant|Captain|Lamp Warden|Master|Princess|Dame) /, '').split(' ')[0]).join(', ');
      let line = '', y = 133; for (const w of names.split(' ')) { const t = line ? `${line} ${w}` : w; if (Wd(t) > 140 && line) { HM.text(p, line, 170, y, 'I'); y += 10; line = w; } else line = t; }
      if (line) HM.text(p, line, 170, y, 'I');
    }
    p.draw(c, 0, 0);
  }
}
