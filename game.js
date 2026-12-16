// Hollowmarch: the open-world game. Screens: the title, the prologue at Saltmere, and the march itself.
// The rules are rules/engine.js; the chapters and cast are rules/campaign.js; the art is art/ (painted in code).
import * as E from './rules/engine.js';
import { CHAPTERS, chapterLabel } from './rules/campaign.js';
import { PLACES, BANDS, regionOf } from './world.js';
import { FIELDS, registerField } from './fields.js';
import { relocate } from './rules/wide.js';
import { Tactics } from './tactics.js';
import { fordPrototype } from './prototype.js';
import { Dialogue, setAbsent } from './dialogue.js';
import { Overworld } from './overworld.js';
import { Gestures } from './stage/gesture.js';
import { wheelIntent } from './stage/view.js';
import { sfx } from './stage/audio.js';
import { music } from './stage/music.js';
import { placeLines, stageOf } from './march.js';
import { PEOPLE, GONE, PEACE, bandArmy, BOUGHT, ysoldePrice } from './bands.js';
import { freshChronicle, battleLog, observe, commit } from './chronicle.js';
import { available, nextTalk } from './company.js';
import { earn as earnSupport } from './supports.js';
import { Afterwards } from './afterwards.js'; // what became of each of the company
import { Campfire } from './campfire.js';
import { SIEGE } from './siege.js';
import { VALE, RIDERS, withDeserters } from './vale.js';
import { fnv } from './rules/record.js';
import { hiddenLines, visit, goatLines, earlyLines, PASSES } from './explore.js';
import { Interior } from './interior.js';
import { ROOMS } from './rooms.js';
import { fielded, keep, spoils, giftsAt, stow, grant, initKit, note, share, SHARE, artCues, rearm, iconOf } from './progress.js';
import { spriteOf } from './sprites.js';
const chapterOf = (id) => CHAPTERS.find((c) => c.id === id);
import { CompanyView } from './companyview.js';
import { GOD, GodPanel, drawGodMark } from './god.js'; // playtesting: the backquote key
import { Shop } from './shop.js';
import { MODES, isClassic, absent, fieldable, bury, lost, LAST_WORDS } from './classic.js';
import { joinedSpecs, join, hasJoined, MEETINGS, kitFinds } from './recruits.js';
import { Muster, CITY, capOf, choose, arrange, remember as rememberMuster } from './muster.js';
import { DEEP } from './deep.js';
import { Landing } from './landing.js';
import { ROOM as HW_ROOM, OUTRIDERS, dress as hwDress, outcome as hwOutcome, afterLines as hwAfter, letter as hwLetter, wayDress, wayOutcome, wayAfter } from './hollowfolk.js';
// Act II's first region (docs/ACT_II_PLAN.md): the forty-seventh village's hub, and the outriders on its road
ROOMS.hollowwood = HW_ROOM;
PEOPLE.b8 = OUTRIDERS;
import { ROOM as CS_ROOM, SELLSWORDS, dress as csDress, outcome as csOutcome, afterLines as csAfter, chainCast, chainDress, chainOutcome, chainAfter, letter as csLetter, YSOLDE, HESPER } from './morna.js';
// Act II's second region: Cassiel's moneychangers' quarter, and Corlis's old company on the strand road
ROOMS.cassiel = CS_ROOM;
import { ROOM as AV_ROOM, GUIDES, dress as avDress, outcome as avOutcome, afterLines as avAfter, lampsDress, lampsOutcome, lampsAfter, letter as avLetter, MERRIN, MARKS } from './charter.js';
// Act II's third region: the College at Avel, and the guides on the Avel road
ROOMS.avel = AV_ROOM;
PEOPLE.b9 = SELLSWORDS;
PEOPLE.b11 = GUIDES;
import { ROOM as CAP_ROOM, open as capitalOpen, dress as capDress, outcome as capOutcome, afterLines as capAfter, letter as capLetter } from './capital.js';
// Act II's last chapter: the capital, and the Throne Below
import { dress as sqDress, outcome as sqOutcome, afterLines as sqAfter, fieldFor as sqField } from './square.js'; // Act III opens in the square
import { ROOM as CITY_LEFT } from './cityleft.js'; // Act III, depth 3: no battle
import { dress as pwDress, outcome as pwOutcome, afterLines as pwAfter } from './processional.js'; // depth 4: the kings in stone
import { ROOM as BEFORE_CROWN } from './beforecrown.js'; // depth 5: the Age of Banners, no battle
import { dress as shDress, outcome as shOutcome, afterLines as shAfter, fieldFor as shField } from './shaft.js'; // depth 6: the King's Star
import { COUNCIL, SPRING, EndCard, endingOf } from './endings.js'; // the council under the Star, the five endings, the spring
import { dress as ceDress, outcome as ceOutcome, afterLines as ceAfter } from './genealogist.js'; // and goes down into the cellars
ROOMS.capital = CAP_ROOM;
ROOMS.citythatleft = CITY_LEFT;
ROOMS.beforethecrown = BEFORE_CROWN;
ROOMS.starnight = COUNCIL;
ROOMS.spring = SPRING;
import { ROOM as EX_ROOM, BOUNTY, dress as exDress, outcome as exOutcome, meeting as exMeeting, evening as exEvening, letter as exLetter, clue } from './exile.js';
// Act II's fourth region: Thale's exile at the upper ferry, and the bounty men on the bank road
ROOMS.exile = EX_ROOM;
PEOPLE.b12 = BOUNTY;
import { ROOM as LOCK_ROOM, addRumours, ENCOUNTER, LOCKKEEPERS, CREW, lock2Lines, lock2Open, TANSY, STAIR_FIELD } from './lockhouse.js';
// the first optional adventure (docs/ADVENTURE_REVIEW.md): three leads at home, the lock-house under the cliff, Bryony Marrow
ROOMS.lockhouse = LOCK_ROOM;
addRumours(ROOMS.hollowmarch);
PEOPLE.b10 = LOCKKEEPERS;

const HM = window.HM;
const cv = document.getElementById('screen'), ctx = cv.getContext('2d');
ctx.imageSmoothingEnabled = false;

// whole-number scaling to the window. The canvas is drawn at the screen's own resolution (BACK device px to each of
// the picture's px), so a camera zoom between whole numbers stays crisp; every screen still draws in 320×180.
let BACK = 1;
function fit() {
  const s = Math.max(1, Math.floor(Math.min(innerWidth / 320, innerHeight / 180)));
  cv.style.width = 320 * s + 'px'; cv.style.height = 180 * s + 'px';
  BACK = Math.max(1, Math.min(8, Math.round(s * (devicePixelRatio || 1))));
  if (cv.width !== 320 * BACK) { cv.width = 320 * BACK; cv.height = 180 * BACK; }
  ctx.imageSmoothingEnabled = false; // a resized canvas forgets this
}
addEventListener('resize', fit); fit();

// ---------------------------------------------------------------- the prologue, on the painted harbour
function prologue() {
  const ch = CHAPTERS.find((c) => c.id === 'prologue'), f = FIELDS.saltmere, was = f.old || f;
  const visits = ch.scenario.visits.map((v) => ({ ...v, at: was.visitAt[v.title] || v.at }));
  return relocate({ // written on the old harbour: carried onto the town as it is now (rules/wide.js)
    ...ch,
    scenario: { ...ch.scenario, visits },
    rules: { ...ch.rules },
  }, f);
}

// ---------------------------------------------------------------- screens
let screen = null;
const title = {
  t: 0,
  update(dt) { this.t += dt; },
  draw(c, now) {
    HM.drawField(c, now, 2);
    HM.drawFront(c, 2);
    c.fillStyle = HM.P.K; c.globalAlpha = 0.55; c.fillRect(0, 0, 320, 180); c.globalAlpha = 1;
    const p = new HM.Pix(320, 180);
    const big = 'HOLLOWMARCH';
    // the title in doubled letters: each font pixel drawn as 2×2
    let x = 160 - HM.textWidth(big); const tp = new HM.Pix(160, 12); HM.text(tp, big, 0, 0, 'w');
    for (let j = 0; j < 12; j++) for (let i = 0; i < 160; i++) if (tp.get(i, j)) { p.rect(x + i * 2 + 1, 52 + j * 2 + 1, 2, 2, 'K'); p.rect(x + i * 2, 52 + j * 2, 2, 2, 'w'); }
    const sub = 'the ash crown'; HM.text(p, sub, 160 - HM.textWidth(sub) / 2, 74, 'a', 'K');
    if (hasSave || readSuspend()) { // resume a suspended battle, continue the march, or begin again from Saltmere
      this.items().forEach(([s], i) => {
        const x = 160 - HM.textWidth(s) / 2, y = 112 + i * 13;
        HM.text(p, s, x, y, i === this.i ? 'w' : 'L', 'K');
        if (i === this.i && Math.floor(now / 400) % 2) { HM.text(p, '>', x - 10, y, 'V', 'K'); }
      });
    } else if (Math.floor(now / 500) % 2) { const s = 'press z or click'; HM.text(p, s, 160 - HM.textWidth(s) / 2, 120, 'V', 'K'); }
    const k = 'arrows move  z confirm  x back'; HM.text(p, k, 160 - HM.textWidth(k) / 2, 166, 'L', 'K');
    p.draw(c, 0, 0);
  },
  i: 0,
  items() {
    const sus = readSuspend();
    return [...(sus ? [['resume the battle', () => resumeBattle(sus)]] : []),
      ['continue', () => { clearSuspend(); return save.flags.ending ? enterRoom('spring') : startWorld(resumeLines()); }], ['new game', () => { screen = modeSelect(); }],
      ...(readRecords().length || readNotes().length ? [['export playtest record', () => { exportRecordings(); }]] : [])];
  },
  confirm() { if (hasSave || readSuspend()) this.items()[this.i][1](); else screen = modeSelect(); },
  cancel() {},
  move(dx, dy) { const n = this.items().length; if ((hasSave || readSuspend()) && dy) this.i = (this.i + dy + n) % n; },
  point(x, y) { if (hasSave || readSuspend()) { const k = Math.floor((y - 110) / 13); if (k >= 0 && k < this.items().length) this.i = k; } },
};
/** a new march: classic or casual, chosen once (classic.js). The harness picks by setting i before it confirms. */
function modeSelect() {
  return {
    i: 0, t: 0, modes: MODES,
    items() { return MODES.map((m) => [m.name, () => { resetSave(); save.mode = m.id; startPrologue(); }]); },
    update(dt) { this.t += dt; },
    draw(c, now) {
      title.draw.call({ ...title, items: () => [] }, c, now); // the harbour and the name, without the menu
      const p = new HM.Pix(320, 180);
      HM.panel(p, 60, 98, 200, 62);
      HM.text(p, 'how will you march?', 70, 104, 'K');
      MODES.forEach((m, k) => {
        const x = 78 + k * 90, on = k === this.i;
        HM.text(p, m.name, x, 118, on ? 'K' : 'x');
        if (on) { p.hline(x, x + HM.textWidth(m.name), 127, 'K'); if (Math.floor(now / 400) % 2) HM.text(p, '>', x - 8, 118, 'K'); }
      });
      const ls = []; let line = '';
      for (const w of MODES[this.i].says.split(' ')) { const t = line ? `${line} ${w}` : w; if (HM.textWidth(t) > 180 && line) { ls.push(line); line = w; } else line = t; }
      ls.push(line); ls.forEach((l, k) => HM.text(p, l, 70, 134 + k * 10, 'k'));
      p.draw(c, 0, 0);
    },
    confirm() { sfx.play('ui-ok'); this.items()[this.i][1](); },
    cancel() { screen = title; },
    move(dx, dy) { const d = dx || dy; if (d) { this.i = (this.i + d + MODES.length) % MODES.length; sfx.play('ui-move'); } },
    point(x, y) { if (y > 112 && y < 130) this.i = x < 160 ? 0 : 1; },
  };
}
/** a line to come back to: where the company stands, and what is still ahead */
function resumeLines() {
  const next = ['smoke', 'greywater', 'crownfall'].find((id) => !save.flags[id]);
  const ahead = { smoke: 'The Twin Fords are still held by the Grey Pennants.', greywater: "Greywater still flies its false king's banner.", crownfall: 'Over the Spine, Veyr is marching on Crownfall vale.' };
  return [[null, next ? ahead[next] : 'Act I is done. The march is quiet, for now.']];
}

/** A battle's opening talk is told in full once a session; begun again (lost, or 'begin again'), it opens on its first
 *  line and the goal panel says the rest (docs/ACT_I_REVIEW_5.md: retries replayed every opening in full). */
const toldIntro = new Set();
function retold(id, intro) {
  if (!toldIntro.has(id)) { toldIntro.add(id); return intro; }
  return intro.slice(0, 1);
}

function startPrologue() {
  const map = registerField('saltmere');
  const pre = snapSave(), pro = prologue(); pro.intro = retold('prologue', pro.intro);
  screen = battle({ field: FIELDS.saltmere, map, chapter: pro, seed: 7, onEnd: (who) => {
    if (who === 'blue') screen = interlude([[null, 'Twelve years later.']], () => enterRoom('hollowmarch'));
    else startPrologue();
  } }, { fn: 'prologue' }, pre);
}

// ---------------------------------------------------------------- the march: one save, kept across battles
// roster: each company member's own level-ups ({ level, xp, gains }), earned in any battle and carried into every next one.
// bands: where each roaming band is, and whether it has been beaten.
// It lives in the browser's storage: written whenever the company stands on the map (after every step and every battle),
// so a reload, or a battle abandoned halfway, picks the march up where the company last stood.
/** which build this is: 'dev' here; tools/build_playtest.py stamps a frozen copy (shown in the tab title, kept in the save) */
const BUILD = 'dev';
if (BUILD !== 'dev') document.title = `Hollowmarch · ${BUILD}`;
const SAVE_KEY = 'hollowmarch-world/save', SAVE_V = 1;
const fresh = () => ({ at: [9, 5], flags: {}, seen: {}, roster: {}, bands: {}, steps: 0, chron: freshChronicle(), talks: {}, stores: 6, supplied: {}, mapped: '', found: {}, packs: [], record: {}, got: {}, campAt: 0, coin: 300, bought: {}, mode: 'casual' });
const save = fresh();
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY); if (!raw) return false;
    const d = JSON.parse(raw.replaceAll('Tansy Marrow', 'Bryony Marrow')); // renamed after the third blind read (Tamsin/Tansy); recruit names are save keys
    if (!d || d.v !== SAVE_V || !Array.isArray(d.at) || d.at.length !== 2) return false;
    const f = fresh();
    for (const k of Object.keys(f)) if (d[k] != null && typeof d[k] === typeof f[k]) save[k] = d[k];
    setAbsent(absent(save)); return true;
  } catch { return false; } // storage blocked, or a save from something else: start afresh
}
function writeSave() {
  setAbsent(absent(save));
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({ v: SAVE_V, build: BUILD, ...save })); } catch { /* private mode: the march just isn't kept */ }
}
/** Forget the march in memory (the stored save is only replaced once the new one reaches the map). */
function resetSave() { for (const k of Object.keys(save)) delete save[k]; Object.assign(save, fresh()); setAbsent([]); }
let hasSave = loadSave();

// ---------------------------------------------------------------- suspend and resume a battle
// A battle is its entry (which chapter, who was mustered) plus the march as it stood before it began, plus the list of
// commands played so far (tactics.js command). It is written at each quiet moment of the player's phase and cleared when
// the battle ends. Resuming restores that march, enters the same battle, and replays the commands without animation.
const SUSPEND_KEY = SAVE_KEY + '/battle';
const readSuspend = () => { try { const d = JSON.parse(localStorage.getItem(SUSPEND_KEY) || 'null'); return d && d.v === 1 && d.entry && Array.isArray(d.log) ? d : null; } catch { return null; } };
const clearSuspend = () => { try { localStorage.removeItem(SUSPEND_KEY); } catch {} };
const snapSave = () => JSON.parse(JSON.stringify(save));
/** an entry is resumable only if it is plain data (a story band with its own ending can only be begun again) */
const plain = (x) => { try { JSON.stringify(x, (k, v) => { if (typeof v === 'function') throw 0; return v; }); return true; } catch { return false; } };
let resuming = null; // the commands to replay into the next battle that starts
// ---------------------------------------------------------------- playtest recordings (rules/record.js)
// Every battle is recorded as it is played: kept at each quiet moment and at its end, the last RECORDS_MAX of them, and
// exported from the title (or window.hollowmarch.exportRecordings()) as one file, with the save, for the playtest's
// report (tools/replay.mjs checks each replays exactly; tools/playtest_report.mjs reads them). A battle begun again is a
// new recording; the one left behind stays, unfinished.
const RECORDS_KEY = SAVE_KEY + '/recordings', RECORDS_MAX = 60;
let ENGINE = null; // the rules' fingerprint (rules/record.js fnv of rules/engine.js), so a replay knows it has the same rules
fetch(new URL('./rules/engine.js', import.meta.url)).then((r) => r.text()).then((s) => { ENGINE = fnv(s); }).catch(() => {});
const readRecords = () => { try { const d = JSON.parse(localStorage.getItem(RECORDS_KEY) || '[]'); return Array.isArray(d) ? d : []; } catch { return []; } };
function keepRecord(rec) {
  const all = readRecords().filter((r) => r.id !== rec.id); all.push(rec);
  while (all.length > RECORDS_MAX) all.shift();
  for (;;) { try { localStorage.setItem(RECORDS_KEY, JSON.stringify(all)); return; } catch { if (all.length <= 1) return; all.shift(); } } // full: the oldest go first
}
function exportRecordings() {
  const blob = new Blob([JSON.stringify({ v: 1, build: BUILD, engine: ENGINE, at: new Date().toISOString(), save, recordings: readRecords(), notes: readNotes() })], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `hollowmarch-playtest-${String(BUILD).replace(/[^\w-]+/g, '_')}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.json`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
// ---------------------------------------------------------------- playtest notes (the director, Dec 16: playtesting phase)
// J, anywhere: jot an observation. The player picks its kind and types a line; where it was made (the battle and its
// turn, or the screen and the last battle fought) is stamped on, and it goes out with the recordings
// (tools/playtest_report.mjs groups them by chapter and kind). Kinds kept apart so one note is never mistaken for a ruling.
const NOTES_KEY = SAVE_KEY + '/notes', NOTE_KINDS = [['bug', 'it broke'], ['balance', 'too hard, too easy, unfair'], ['usability', 'hard to read or do'], ['design', 'how it felt']];
const readNotes = () => { try { const d = JSON.parse(localStorage.getItem(NOTES_KEY) || '[]'); return Array.isArray(d) ? d : []; } catch { return []; } };
let here = { battle: null, last: null }, noteBox = null; // the battle being fought, the last one fought; the note form while open
function noteContext() {
  const name = screen && screen.constructor ? screen.constructor.name : '?', inBattle = !!(screen && screen.B && screen.recorder);
  return { at: new Date().toISOString(), build: BUILD, screen: name, battle: inBattle ? here.battle : null, turn: inBattle ? screen.B.turn : null,
    after: here.last, battles: (save.chron || {}).battles || 0, place: save.at ? [...save.at] : null };
}
function openNote() {
  const ctx = noteContext(), box = document.createElement('form');
  box.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:#ede3cc;color:#1f1c2a;border:3px solid #1f1c2a;padding:14px 16px;font:15px/1.4 Georgia,serif;width:min(520px,90vw);z-index:9;box-shadow:0 0 0 4px #b98f4a';
  const where = ctx.battle ? `${ctx.battle}, turn ${ctx.turn}` : `${ctx.screen}${ctx.after ? `, after ${ctx.after}` : ''}`;
  box.innerHTML = `<div style="font-weight:bold;margin-bottom:6px">Note <span style="font-weight:normal;color:#5f5a75">— ${where}</span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${NOTE_KINDS.map(([k, d], i) => `<label style="border:1px solid #5f5a75;padding:2px 8px;cursor:pointer"><input type="radio" name="k" value="${k}" ${i === 3 ? 'checked' : ''}> ${i + 1} ${k} <span style="color:#5f5a75;font-size:12px">${d}</span></label>`).join('')}</div>
    <textarea name="t" rows="3" style="width:100%;box-sizing:border-box;font:15px Georgia,serif" placeholder="What happened, what you expected"></textarea>
    <div style="color:#5f5a75;font-size:12px;margin-top:4px">Enter saves · Shift+Enter new line · Esc cancels · 1–4 kind (in the empty box) · ${readNotes().length} notes kept</div>`;
  const close = () => { box.remove(); noteBox = null; };
  const ta = box.querySelector('textarea');
  box.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const text = ta.value.trim(); if (text) { const all = readNotes(); all.push({ ...ctx, kind: box.querySelector('input[name=k]:checked').value, text }); try { localStorage.setItem(NOTES_KEY, JSON.stringify(all)); } catch {} } close(); }
    else if (!ta.value && /^[1-4]$/.test(e.key)) { e.preventDefault(); box.querySelectorAll('input[name=k]')[+e.key - 1].checked = true; }
  });
  box.addEventListener('submit', (e) => e.preventDefault());
  document.body.appendChild(box); noteBox = box; held = null; setTimeout(() => ta.focus(), 0);
}

/** start a battle screen: the Tactics, with its record kept and cleared */
function battle(opts, entry, pre) {
  const ok = entry && plain(entry), end = opts.onEnd;
  here.battle = (entry && entry.id) || (opts.chapter && opts.chapter.title) || opts.map || 'battle';
  clearSuspend(); // a new battle (or one begun again) replaces whatever was suspended
  const id = `${Date.now().toString(36)}-${Math.floor(Math.random() * 1296).toString(36)}`; // not the battle's dice: Math.random never reaches the rules
  const kept = (t, B) => keepRecord({ id, build: BUILD, engine: ENGINE, entry: ok ? entry : { fn: entry && entry.fn, id: entry && entry.id }, mode: save.mode || null,
    battles: (save.chron || {}).battles || 0, ...(B ? t.recorder.finish(B) : t.recorder.rec) });
  const t = new Tactics({ ...opts,
    onSuspend: (log) => { if (ok) try { localStorage.setItem(SUSPEND_KEY, JSON.stringify({ v: 1, build: BUILD, entry, save: pre, log })); } catch {} kept(t); },
    onEnd: (who, B) => { clearSuspend(); kept(t, B); here.last = here.battle; end && end(who, B); } });
  if (resuming) { const log = resuming; resuming = null; t.resume(log); }
  return t;
}
/** back into the suspended battle: the march as it was before it, the same entry, the commands replayed */
function resumeBattle(d) {
  for (const k of Object.keys(save)) delete save[k]; Object.assign(save, fresh(), d.save); setAbsent(absent(save));
  resuming = d.log;
  const e = d.entry;
  if (e.fn === 'chapter') fightChapter(e.id, e.field, e.specs, e.way);
  else if (e.fn === 'band') fightBand({ id: e.id }, e.opts || {}, e.specs);
  else if (e.fn === 'wick') fightWick(e.specs);
  else if (e.fn === 'chamber') chamber(e.level, e.specs, e.carry);
  else if (e.fn === 'prologue') startPrologue();
  resuming = null;
}
// the fords, as the company comes down to them from the hearing (the village itself has already said who they are)
const FORDS_INTRO = [[null, 'The Twin Fords. On the east bank the mill is burning, and grey rags are moving between the smoke and the water.']];
// The fords' second problem (DIRECTION.md, the twelfth pass): the mill's people are still on the east bank, in two
// cottages the Pennants will fire from the fourth turn. Winning is the fords; winning and getting to them first means
// sending someone across, away from the line. Whoever is saved is standing in Hollowmarch when the company comes home.
const MILL = {
  raze: 4,
  visits: [
    { at: [8, 0], key: 'miller', title: "The miller's cottage", item: 'vulnerary', cry: true, text: 'Cobb Hesketh, the miller, and his two girls are under the floorboards, where they have been since the first torch. "Is it them or you?" he says, and only comes up when he hears a Hollowmarch voice. He presses his medicine box on whoever came.' },
    { at: [9, 9], key: 'ferry', title: 'The ferry-house', item: 'javelin', cry: true, text: `Agna Reed, who keeps the ferry, has barred her door with the boat and is sitting behind it with an eel-spear. "Took you long enough," she says. Then: "Here. You throw it. I've no arm left for it today."` },
  ],
  intro: [
    [null, "Across the water, a cloth is waving from the window of the miller's cottage. Downstream, the ferry-house door is barred from the inside."],
    ['maud', "Cobb and his girls are still in there. And Agna, at the ferry. They'll burn the cottages next."],
    ['garran', "Not straight away. They'll want us first. You have till they stop wanting us."],
  ],
  goal: " The mill's people are in the two cottages on the east bank: from the fourth turn the Pennants will fire them. Reach them first.",
  /** after the fords: who came out, and what Hollowmarch will remember */
  after(log) {
    const got = new Set(log.visits.map(([t]) => t)), fd = (save.found = save.found || {}), out = [];
    for (const v of MILL.visits) fd[v.key] = got.has(v.title) ? 'saved' : 'burned';
    if (fd.miller === 'saved' && fd.ferry === 'saved') out.push([null, "Cobb Hesketh, his girls and Agna Reed walk home to Hollowmarch with the company, the girls on Tobin's horse."]);
    else if (fd.miller === 'saved') out.push([null, "Cobb Hesketh and his girls walk home with the company. Agna Reed's ferry-house is a black square on the bank. Nobody finds her."]);
    else if (fd.ferry === 'saved') out.push([null, "Agna Reed walks home with the company, carrying her boat-pole. The miller's cottage is a black square on the bank, and she won't look at it."]);
    else out.push([null, `The miller's cottage and the ferry-house are black squares on the bank. ${lost(save, 'Maud Fenner') ? 'Wren' : 'Maud'} goes down to look, alone, and comes back and says nothing.`]);
    return out;
  },
};
// what a battle place says once its battle is won (everything else speaks from march.js)
const LINES = {
  fords: () => [[null, "The Twin Fords. Odo Brask's grey rag is gone from the fort. The road south is open."],
    [null, "Without the Pennants in it, the fort shows what it was lashed to: the stumps of a bridgehead tower in squared stone, at the far end of the old bridge. The step up into the stockade is a block cut with an eagle, laid face down in the mud."]],
  crownfall: () => [[null, 'Crownfall Vale. The great stone head lies where it fell, and someone has hung a Mist pennant from its crown.'],
    [null, "The old watchtower over the bridge has an eagle over its door, and on the stair a soldier's tally of days, in strokes and crosses, that stops at two hundred and six. The border runs past its foot and it pays no attention: it has arrow-slits on the Avarran bank and the Veyrian bank alike. It was built before there were two kingdoms to watch each other."]],
  greywater: () => [[null, 'Greywater. The grey banner is down from the keep, and the tenants are taking the old coin back out of the furnace.'],
    (save.found || {}).ledgers === 'saved' ? [null, "Pim Asher has nailed the rolls to the counting-house door, a page a day. There is always a crowd."]
      : (save.found || {}).ledgers === 'burned' ? [null, 'The counting-house is still a shell. The tenants have started a roll of their own, from memory, and it disagrees with itself.'] : null].filter(Boolean),
};
const BATTLES = {
  smoke: { field: 'ford', march: 'march on the fords', after: [[null, 'The fords are held. The road south is open.'], [null, "Odo's strongbox is full of bright new coin, still sharp at the edges. Greywater coin: Vantry has been paying the Pennants to hold the fords."], [null, 'The company turns for home at dusk, carrying its wounded.']] },
  greywater: { field: 'greywater', march: 'lay siege to greywater', after: [[null, 'Greywater has fallen. The Spine checkpoint stands unguarded, and beyond it, Crownfall vale.']] },
  crownfall: { field: 'crownfall', march: 'hold the vale', after: [[null, "Crownfall is held. The violet banners are gone over the border, and the King's Star stands a little higher every night. One more night in Hollowmarch, then the road to the capital."]] },
};
const places = {
  band: (b) => startBand(b),
  bandLines: (b) => PEOPLE[b.id].meet(marchCtx()).filter(Boolean),
  bandChoices: (b) => bandChoices(b),
  bandTitle: (b) => `${PEOPLE[b.id].title}  ${b.size} strong`,
  arrive: (pl) => arrive(pl),
  /** what the map remembers as seen: a place's id, and the version of what it has to say */
  seenKey: (pl) => {
    if (pl.id === 'lockdoor') return `lockdoor@${(save.found.leads || {}).lock ? 1 : 0}${save.found.lockdoor ? 1 : 0}`; // the pedlar's map changes what the cliff is
    if (pl.id === 'capital') return `capital@${capitalOpen(save) ? 1 : 0}${save.flags.throne ? 1 : 0}`;
    if (pl.id === 'exile') return `exile@${(save.found.leads || {}).thale ? 1 : 0}${save.flags.exile ? 1 : 0}`;
    if (pl.id === 'lock2') return `lock2@${save.found.lock2Open ? 'open' : carries('tidekey') ? 'key' : 'shut'}`; // come back with the key
    if (pl.hidden) return `${pl.id}@${(save.found || {})[pl.secret || pl.id] ? 1 : 0}`;
    const m = placeLines(pl.id, save); return m ? `${pl.id}@${m.key}${pl.id === 'shrine-hill' && !(save.found || {}).goat ? '+goat' : ''}${pl.id === 'mill' && (save.found || {}).millTurning ? '+turning' : ''}` : pl.id;
  },
  /** a battle is offered only in story order: the land opens out of order, the story doesn't */
  has: (pl) => !!BATTLES[pl.chapter] && pl.chapter === (['smoke', 'greywater', 'crownfall'].find((id) => !save.flags[id]) || null),
  early: (pl) => earlyLines(pl),
  /** Merrin reads the lamplighters' marks on the lantern's roads (docs/DIRECTION.md, Avel decision a), once a road */
  underfoot: (x, y) => {
    const ps = save.found.lamp && hasJoined(save, MERRIN) && !lost(save, MERRIN) && PASSES.find((p) => p.lamp && p.tiles.some(([a, b]) => a === x && b === y));
    if (!ps || save.seen[`marks@${ps.id}`]) return null;
    save.seen[`marks@${ps.id}`] = 1;
    return MARKS[ps.id] || null;
  },
  /** the hidden places you can walk into: what to call going in, or null if it won't have you */
  inside: (pl) => (pl.id === 'capital' ? (capitalOpen(save) ? 'walk into the capital' : null) : pl.id === 'exile' ? (((save.found.leads || {}).thale && !save.flags.exile) ? 'knock at the ferry-house' : null) : pl.id === 'lockdoor' ? ((save.found.leads || {}).lock || save.found.lockdoor ? 'go down the cliff stair' : null) : pl.id === 'cassiel' ? ((save.found || {}).departed ? 'take the packet to cassiel' : null) : pl.id === 'avel' ? ((save.found || {}).departed ? 'walk into the college' : null) : pl.id === 'hollowwood' ? ((save.found || {}).departed ? 'walk into the hollowwood' : null) : pl.id === 'wellcity' ? 'walk into the city' : pl.id === 'court' && fate('b5') === 'beaten' ? 'go down the stair' : pl.id === 'hollowmarch' ? 'walk into hollowmarch' : null),
  enter: (pl) => enterRoom(pl.id === 'capital' ? (save.flags.shaft && !save.flags.ending ? 'starnight' : 'capital') : pl.id === 'exile' ? 'exile' : pl.id === 'lockdoor' ? 'lockhouse' : pl.id === 'cassiel' ? 'cassiel' : pl.id === 'avel' ? 'avel' : pl.id === 'hollowwood' ? (((save.found.hwVia = save.found.hwVia || 'road')), 'hollowwood') : pl.id === 'wellcity' ? 'city' : pl.id === 'hollowmarch' ? 'hollowmarch' : 'court'),
  /** what the march gives here, now (asked before the company's arrival changes what it has found) */
  gifts: (pl) => giftsAt(save, pl.id, { ...marchCtx(), fate, found: save.found || {}, flags: save.flags, revisit: !!(save.found || {})[pl.secret || pl.id] }),
  /** said once at a battle place before the march menu */
  preBattle: (pl) => (pl.id === 'crownfall' && save.flags.greywater && !save.seen['head@word'] ? (save.seen['head@word'] = 1, headLines()) : null),
  run: (pl) => startChapter(pl.chapter, BATTLES[pl.chapter].field),
  /** what the company has found that bears on this battle, a few words each, listed under the march menu */
  known: (pl) => known(pl.chapter),
  /** other ways into a battle: the Imperial Survey's roads */
  ways: (pl) => { const fid = BATTLES[pl.chapter] && BATTLES[pl.chapter].field; return save.record && save.record.survey && SURVEY[fid] ? [[SURVEY[fid].march, () => startChapter(pl.chapter, fid, 'survey')]] : []; },
  lines: (pl) => {
    if (pl.id === 'lockdoor') return (save.found.leads || {}).lock || save.found.lockdoor ? [[null, 'The cliffs above the strand. Where the pedlar\'s map put a door, there is ivy; behind the ivy, a door, standing a hand\'s width open.']] : [[null, 'Sheer cliffs above the strand, white with gulls. The tide comes right up to them.']];
    if (pl.id === 'lock2') return lock2Here();
    if (pl.id === 'capital') return save.flags.throne ? [[null, 'The King\'s Road north, to the capital. Veyr\'s violet on its walls now.']] : capitalOpen(save) ? [[null, 'The King\'s Road north, to the capital. The Star stands over it every night now.']] : [[null, 'The King\'s Road north, to the capital. Not yet: there is more of the march to see first.']];
    if (pl.id === 'exile') return save.flags.exile ? [[null, 'The upper ferry. The rope is down, the house shut, the coat gone from the line.']] : (save.found.leads || {}).thale ? [[null, 'A ferry-house on the Hollow, under the mountains. Smoke from the chimney, and an oxblood coat on the line.']] : [[null, 'A shuttered ferry-house on the Hollow. The rope runs out over the water to nothing.']];
    if (pl.hidden) return hiddenLines(pl.id, { ...marchCtx(), fate, found: save.found || {}, flags: save.flags });
    if (pl.id === 'hollowmarch') return [[null, 'Hollowmarch. The wisteria over the gate, and the smoke of a dozen chimneys.']];
    if (pl.id === 'cassiel') return (save.found || {}).departed ? [[null, 'A Morna packet-boat lies off the strand, taking passengers for Cassiel at the turn of the tide.']] : [[null, 'An empty jetty on the strand. Morna\'s packet-boats put in here, the fishermen say, when there is anyone to take.']];
    if (pl.id === 'avel') return (save.found || {}).departed ? [[null, 'The Avel road goes east past the old stone, into the hills. Smoke on the far side of them.']] : [[null, 'A road east, past an old boundary stone. Nobody in the vale goes that way.']];
    if (pl.id === 'hollowwood') return (save.found || {}).departed ? [[null, 'The old forest road ends at a brook, and the wood beyond it is on no map.']] : [[null, 'The old forest goes on west, thicker than anywhere in the march, and there is no path into it.']];
    const fd = (save.found = save.found || {});
    if (pl.id === 'mill' && fd.wheel != null && fd.wheel !== save.steps) fd.millTurning = 1; // come back another day: it turns
    const m = placeLines(pl.id, save);
    if (pl.id === 'mill' && marchCtx().w.has('corlis') && fd.wheel == null) fd.wheel = save.steps; // the wheel goes back up
    if (m && pl.id === 'hamlet-east' && save.flags.greywater) fd.thursdays = 1; // the girl and her washing day (endings.js)
    if (m && pl.id === 'shrine-hill') return [...m.lines, ...goatLines({ found: save.found || {} })];
    if (m) return m.lines;
    if (LINES[pl.id]) return LINES[pl.id]();
    return [[null, `${pl.name}. There is nothing here yet: this part of the march is still being built.`]];
  },
};
/** the fallen head of Crownfall, close to: the word round its crown (the nameless city's word, if the company saw it) */
function headLines() {
  const w = marchCtx().w, plate = (save.record || {}).plate;
  const out = [
    [null, 'Close to, the fallen head of Crownfall is not a king anyone remembers. Round the band of its crown runs a single word, cut deep, in letters older than any alphabet in Avarre.'],
    w.has('tamsin') && !plate ? ['tamsin', "The coronation rite's word for king. Built backwards: passive. 'The one who is answered'."] : w.has('tamsin') ? null : ['maud', 'Whoever cut that meant it to be read from the far side of the vale.'],
    plate ? ['wren', "That's the word on the plate. In the city with no name."] : null,
    plate ? ['tamsin', "Then this wasn't a king of Avarre, or of Veyr. It's older than both. Somebody carved a giant of the one who was answered, and we've been fighting over the vale it fell in."] : null,
    w.has('tamsin') && !plate ? ['tamsin', "Not a name. A title, from before there were kings. Somebody was answered, once, and the realm cut him in stone to say so."] : null,
  ].filter(Boolean);
  if (w.has('tamsin')) { const n = note(save, 'head'); if (n) out.push(n); }
  return out;
}
for (const k of Object.keys(BATTLES)) { const pl = Object.values(PLACES).find((p) => p.chapter === k); if (pl) pl.march = BATTLES[k].march; }

// ---------------------------------------------------------------- the company, as it stands now
/** Everyone who could go into a battle written with `blue`, as written (before the company's own history raises them:
 *  what keep() reads as issued): the battle's own people, the old road guard's sergeant if he came over, and whoever
 *  has joined since (recruits.js), in the order they came. Not the dead, and not anyone sitting out a wound. */
function raw(blue) {
  const list = blue.filter((sp) => !sp.optional);
  if (save.bands.b4 && save.bands.b4.fate === 'joined' && !list.some((sp) => sp.name === TOLLEY.name)) list.push(TOLLEY);
  for (const sp of joinedSpecs(save)) if (!list.some((o) => o.name === sp.name)) list.push(sp);
  return list.filter(fieldable(save));
}
/** specs, each raised by the level-ups they have earned so far */
const raise = (list) => list.map((sp) => fielded(sp, save.roster[sp.name], save));
/** A chapter's whole company (bench and all), each member raised by what they have earned. */
function veterans(blue) { return raise(raw(blue)); }
/** Who goes into a battle written with `blue` on a field with `slots` places (muster.js). If the company has more people
 *  than the battle has room for, the player chooses (the last choice preselected); otherwise everyone goes.
 *  go(specs): fight with these raw specs, in field order. back: to the map, or null. */
function muster(blue, slots, title, go, back) {
  const written = blue.filter((sp) => !sp.optional), all = raw(blue);
  const people = all.filter((sp) => !CITY.has(sp.name)), names = people.map((sp) => sp.name);
  const cap = capOf(written, slots);
  const fight = (chosen) => go(arrange(written.filter(fieldable(save)), all, chosen));
  if (people.length <= cap) return fight(names);
  const lv = (sp) => (save.roster[sp.name] && save.roster[sp.name].level) || sp.level || 1;
  const strength = (n) => { const sp = people.find((o) => o.name === n), r = save.roster[n] || {}; return lv(sp) + (E.CLASSES[r.cls || sp.cls].tier ? E.LEVEL.tier : 0); }; // a promoted level 1 is above an unpromoted 20
  const writtenNames = written.map((sp) => sp.name);
  screen = new Muster({ people: raise(people), cap, chosen: choose(names, cap, save.muster, writtenNames, strength), title, back,
    tag: (sp) => `${E.CLASSES[sp.cls].name.toLowerCase()} ${lv(sp)}`,
    // the one under the cursor, as the roll of arms shows them (muster.js): their stats as they'd take the field, their kit
    detail: (sp) => { const c = E.CLASSES[sp.cls], b = sp.boost || {}, own = (E.PERSONAL[sp.name] || {}).base || {}, st = (k) => Math.min((c[k] || 0) + (b[k] || 0) + (own[k] || 0), k === 'con' ? 99 : E.capOf(sp.cls, k));
      const kit = ((save.roster[sp.name] || {}).items || (sp.items || []).map((id) => ({ id, uses: E.fullUses(id) })));
      return { name: sp.name, cls: c.name.toLowerCase(), level: lv(sp), mov: c.mov, sprite: spriteOf({ ...sp, side: 'blue' }), key: `${sp.name}|${sp.cls}`,
        stats: Object.fromEntries(['hp', 'str', 'mag', 'skl', 'spd', 'lck', 'def', 'res', 'con'].map((k) => [k, st(k)])),
        kit: kit.slice(0, 5).map((it) => ({ icon: iconOf(it.id), name: (E.itemInfo(it.id) || {}).name || it.id, uses: it.uses != null ? it.uses : null })) }; },
    // custom: the player has chosen a team themselves at least once; from then on their choice is what's remembered
    go: (chosen, changed) => { save.muster = rememberMuster(save.muster, names, chosen, changed); writeSave(); fight(chosen); } });
}
// ---------------------------------------------------------------- the twelfth pass: discoveries that change the battle
// The Old Marching Horn (Hob gives it once anyone on the road owes the company a kindness): blown once a battle, it
// calls them. Earned help as the difficulty the player chooses (the eleventh pass): kindness is help you can take or leave.
const FRIENDS = [
  { band: 'b1', fate: 'fed', spec: { cls: 'duelist', name: 'Jory Pask', look: 'militia', guest: true, level: 3, items: ['sword', 'vulnerary'] } },
  { band: 'b3', fate: 'spared', spec: { cls: 'warden', name: 'Ide Carrow', look: 'militia', guest: true, level: 4, items: ['lance', 'javelin'] } },
  { band: 'b5', fate: 'beaten', when: () => !(save.found || {}).cartLost, spec: { cls: 'archer', name: 'Hollow Folk archer', look: 'militia', guest: true, level: 4, items: ['bow'] } },
  { band: 'b6', fate: 'sent', spec: { cls: 'rider', name: 'Marta Quell', look: 'militia', guest: true, level: 4, items: ['lance', 'vulnerary'] } },
];
const HORN_AT = { greywater: [0, 9], crownfall: [1, 7] }; // the road behind the company; the sheep-track behind the castle
/** whoever answers the horn now, at the strength of the chapter they come to */
/** does the company carry this (in the packs, or on anyone)? */
const carries = (id) => (save.packs || []).some((i) => i.id === id) || Object.values(save.roster || {}).some((r) => (r.items || []).some((i) => i.id === id));
/** What the march has given the company for a chapter battle, said where the player chooses how to march in
 *  (docs/ACT_I_REVIEW_6.md, weakness 1: finds that change a battle went unused because nothing named them there). */
function known(id) {
  const out = [], horn = HORN_AT[id] && carries('horn') ? friends(id).length : 0, found = save.found || {};
  if (id === 'greywater') {
    if (!lost(save, 'Tamsin Hale')) out.push('Tamsin could talk to Dunmore');
    if (carries('lantern')) out.push('the lantern may show another way in');
    if (carries('armorslayer')) out.push("the Armorslayer: for Vantry's Wardens");
  }
  if (id === 'crownfall') {
    if (found.weir) out.push('the weir holds the ford 2 turns longer');
    if (carries('mercy')) out.push('the Mercy wounds Seraphine, never kills');
    if (carries('horseslayer')) out.push("the Horseslayer: for Veyr's riders");
  }
  if (horn) out.push(`the horn: ${horn} ${horn === 1 ? 'friend' : 'friends'} will come`);
  return out;
}
function friends(id) {
  const up = id === 'crownfall' ? 2 : 0;
  return FRIENDS.filter((f) => fate(f.band) === f.fate && (!f.when || f.when())).slice(0, 3).map((f) => ({ ...f.spec, level: f.spec.level + up })); // three at most: help, not an army
}
const andList = (names) => names.join(', ').replace(/, ([^,]*)$/, ' and $1');
const hornNote = (units) => `The horn goes out over the march. ${andList(units.map((u) => u.name))} ${units.length > 1 ? 'answer' : 'answers'} it.`;
// The Imperial Survey (in the palm of the Sunken Hand, after the fords): the old empire's roads, which no lord has kept
// and no garrison watches. Where a field has one, the company may march in by it, and some of them start somewhere else.
const SURVEY = {
  greywater: { march: 'march in by the sea road', n: 4, foot: true, slots: [[17, 8], [16, 9], [16, 10], [16, 8]],
    lines: (who) => [[null, `By the survey's sea road, under the cliff where Vantry keeps no watch, ${who} come out on the strand by the sluice-gate. The rest of the company takes the road.`],
      ['garran', "The empire put a road where nobody would think to guard one. It's the only thing the empire and I agree on."]] },
  crownfall: { march: 'march in by the old watch road', n: 3, slots: [[9, 3], [7, 2], [10, 3]],
    lines: (who) => [[null, `By the survey's watch road, ${who} reach the old watchtower before dawn. It looks over the imperial bridge and the shepherds' road both.`]] },
};
/** who takes the surveyed road: never Wren (the company's colours stay with the column), the best suited first */
const SURVEY_FIRST = ['archer', 'marksman', 'duelist', 'blademaster', 'reaver', 'ravager', 'arcanist', 'magister', 'warden', 'bastion', 'rider', 'paladin', 'keeper', 'mender', 'hierarch'];
function surveyMap(fieldId, blue) {
  const f = FIELDS[fieldId], sv0 = SURVEY[fieldId], base = E.MAPS['field-' + fieldId];
  const sv = { ...sv0, slots: (f.moved && f.moved.survey) || (f.remap ? sv0.slots.map(([x, y]) => f.remap(x, y)) : sv0.slots) }; // onto an expanded field
  const ok = blue.map((sp, i) => [sp, i]).filter(([sp, i]) => i > 0 && i < f.deploy.blue.length && sp.name && !sp.guest && !CITY.has(sp.name) && (!sv.foot || E.CLASSES[sp.cls].move === 'foot'));
  ok.sort((a, b) => SURVEY_FIRST.indexOf(a[0].cls) - SURVEY_FIRST.indexOf(b[0].cls) || a[1] - b[1]);
  const picked = new Set(ok.slice(0, sv.n).map(([, i]) => i));
  const road = f.deploy.blue.filter(([x, y]) => !sv.slots.some(([a, b]) => a === x && b === y));
  let r = 0, k = 0; const deploy = blue.slice(0, f.deploy.blue.length).map((sp, i) => (picked.has(i) ? sv.slots[k++] : road[r++])).filter(Boolean);
  const id = `field-${fieldId}-survey`; E.MAPS[id] = { ...base, deploy: { ...base.deploy, blue: deploy } };
  return { id, who: andList([...picked].map((i) => blue[i].name.replace(/^(Sir|Brother|Old|Captain|Sergeant) /, '').split(' ')[0])) };
}

const STORY = { levels: true, promoteAt: Infinity }; // rank is the company's to give (progress.js), never automatic
const TOLLEY = { cls: 'warden', name: 'Sergeant Bram Tolley', look: 'guard', items: ['lance', 'javelin', 'vulnerary'], boost: { hp: 4, def: 1, skl: 2 }, level: 4 };
/** Remember what the company earned in a battle it won; in classic, what it lost in it. Returns the lines that say so. */
let fought = null; // the id of the battle being fought (set where its log is opened)
function remember(B, specs) {
  keep(save, B, specs); earnSupport(save, B); const before = new Set(save.lost || []); const gone = bury(save, B, specs);
  for (const n of save.lost || []) if (!before.has(n)) save.roster[n].fellAt = fought; // for their card (afterwards.js) setAbsent(absent(save));
  const found = kitFinds(B); // recruits.js: Kit Sallow finds things
  if (found) { // the same line five times a game was wallpaper by the fifth (fifth blind read): it changes as the habit does
    save.coin = (save.coin || 0) + found; const f = (save.found = save.found || {}), n = (f.kitPurses = (f.kitPurses || 0) + 1);
    gone.push([null, `${KIT_PURSE[n === 1 ? 0 : 1 + ((n - 2) % (KIT_PURSE.length - 1))]} (+${found} coin.)`]);
  }
  return gone;
}
const KIT_PURSE = [
  'Kit Sallow comes off the field with a purse he says he found. Nobody asks where.',
  'Kit has found another purse. Maud counts it, and says nothing, which is new.',
  'Another purse. Kit says the field was full of them, and somebody ought to pick them up.',
  'Kit hands Maud a purse before anyone asks. Everyone is a little alarmed.',
  'Kit tips a purse out on the drum-head and sorts it by country. He is getting quicker.',
];
/** in classic, what someone says as they fall (classic.js) */
const lastWords = (u) => (isClassic(save) && u.side === 'blue' && u.name && !u.guest && u.name !== 'Wren' ? LAST_WORDS[u.name] || null : null);
/** the company as it stands, for a share: named, not guests */
const statsOf = (sp) => (sp.maxhp != null ? { ...Object.fromEntries(E.STATS.map((k) => [k, sp[k]])), hp: sp.maxhp } // a unit, as the battle left it
  : Object.fromEntries(E.STATS.map((k) => [k, E.CLASSES[sp.cls][k] + ((sp.boost || {})[k] || 0)]))); // a spec, as the next battle fields it
const sharers = (list) => list.filter((sp) => sp.name && !sp.guest && !lost(save, sp.name)).map((sp) => ({ name: sp.name, cls: sp.cls, look: sp.look, level: sp.level, stats: statsOf(sp) }));
/** coin: what a victory pays (the quartermaster's only currency; nothing repeatable pays it) */
const CHAPTER_COIN = { hollowwood: [300, "the torch-captain's purse"], smoke: [400, "Odo's strongbox"], greywater: [800, "Vantry's treasury, in the old coin"], crownfall: [500, "the Veyrian paymaster's chest"],
  // Act II and III pay too (docs/DESIGN_BIBLE.md, 9: scarcity, then expansion, then specialised equipment): the armourers
  // of Cassiel and the capital sell what the late chapters need
  hollowway: [300, "the Hand's strongbox"], harbour: [500, "the harbour-master's tolls"], avel: [600, "the College's thanks"], lamps: [300, 'the lamp-house poor box'],
  exile: [400, "Thale's purse"], throne: [800, "the night clerk's float"], square: [600, "the guard-captain's chest"], genealogist: [700, "the cellar-reeve's keys"], processional: [700, 'a rear-guard paychest'] };
/** coin won; where to spend it is said once, with the first purse */
function earn(n, from) { save.coin = (save.coin || 0) + n; const f = (save.found = save.found || {}), first = !f.qmHint; f.qmHint = 1; return [[null, `(+${n} coin, from ${from}.${first ? ' The quartermaster in Hollowmarch will take it.' : ''})`]]; }
const chapterCoin = (id) => (CHAPTER_COIN[id] ? earn(...CHAPTER_COIN[id]) : []);
const CHAPTER_SHARE = { shaft: 'Everyone who went down to the floor of the shaft', processional: 'Everyone who went down the processional way', genealogist: 'Everyone who went down into the cellars', square: 'Everyone who went into the square', throne: 'Everyone who went down under the capital', exile: 'Everyone who walked Thale down the river', avel: 'Everyone who stood with the College', lamps: 'Everyone who lit the lamps', cassiel: 'Everyone who went up to the vault', harbour: 'Everyone who held the harbour chain', hollowway: 'Everyone who walked the way west', hollowwood: 'Everyone who stood with the village', smoke: 'Everyone who held the fords', greywater: 'Everyone who took Greywater', crownfall: 'Everyone who held the vale' };
/** a chapter won: everyone it deployed shares in it, fallen or not (after remember(), which writes their levels) */
function chapterShare(id, B, specs) {
  if (!CHAPTER_SHARE[id]) return [];
  const there = B.units.filter((u) => u.side === 'blue' && u.name && !u.guest && specs.some((s) => s.name === u.name));
  const bench = company().filter((sp) => sp.name && !sp.guest && !there.some((u) => u.name === sp.name)); // who stayed back
  return [...share(save, sharers(there), SHARE.chapter, CHAPTER_SHARE[id]), ...(bench.length ? share(save, sharers(bench), SHARE.bench, 'Those who kept the camp') : []),
    ...chapterCoin(id), ...spoils(save, `chapter:${id}`)]; // what the chapter pays, and what it leaves in the packs
}
/** a band answered without a fight: the whole company as it stands */
const bandShare = () => share(save, sharers(company()), SHARE.band, 'Settled without a blow');
/** the chronicle listens to the rules; so do the packs (something found with full hands goes into them) */
function listen(log) { return (B, ev) => { observe(log, B, ev); for (const e of ev) if (e.type === 'visit' && e.full && e.item) stow(save, e.item); }; }
/** Who walks the road between chapters: the company the next chapter will field. */
/** who walks with Wren between battles: the fords' company until Greywater, then the one that marches on Crownfall
 *  (Greywater's own roster lends the siege its allies: Ree and the Hollow Shield stay with their city) */
function standing() { return CHAPTERS.find((c) => c.id === (save.flags.greywater ? 'crownfall' : 'smoke')); }
function company() { return veterans(standing().blue); }

// ---------------------------------------------------------------- the roaming bands of Grey Pennants
const BAND_MOOD = { north: 'day', south: 'dusk', forest: 'deep', vale: 'day', hollow: 'deep', coast: 'dusk', lock: 'dusk', avel: 'dusk', exile: 'dusk' };
/** what the bands, the places and the camp need to know about the march so far */
function marchCtx() {
  const s = stageOf(save.flags), beaten = Object.values(save.bands).filter((b) => b && b.beaten).length;
  const gone = absent(save);
  return { s, w: new Set(['wren', 'garran', 'maud', 'ansel', ...(s >= 2 ? ['tamsin', 'corlis'] : [])].filter((k) => !gone.has(k))), beaten,
    record: beaten + (save.flags.smoke ? 1 : 0) + (save.flags.greywater ? 1 : 0), stores: save.stores };
}
/** settle a band without a battle (or after one): where it goes, what the road looks like after */
function settle(id, fate) {
  const b = save.bands[id]; b.fate = fate;
  if (GONE.has(fate)) b.gone = true;
  if (PEACE.has(fate)) b.peace = true;
  if (fate === 'beaten') b.beaten = true;
}
/** the company's answers to a band on the road: the band's own, a fight, or slipping away */
function bandChoices(d) {
  const P = PEOPLE[d.id], c = marchCtx(), b = save.bands[d.id], out = [];
  const bought = BOUGHT.has(P.kind) && hasJoined(save, YSOLDE) && !lost(save, YSOLDE) ? [ysoldePrice(P)] : []; // she knows who is bought
  for (const o of [...P.options, ...bought]) {
    if (o.when && !o.when(c)) continue;
    const short = o.cost > save.stores, poor = (o.coin || 0) > (save.coin || 0); // an answer can cost stores, or coin
    out.push([o.cost ? `${o.label}  (${o.cost} stores)` : o.coin ? `${o.label}  (${o.coin} coin)` : o.label, () => {
      const ow = screen;
      if (short) { ow.say([['maud', "We haven't got it to give. Not unless we stop eating."]], () => ow.meetAgain(d)); return; }
      if (poor) { ow.say([['maud', `We haven't ${o.coin} coin, Wren. Not unless Hob gives it back.`]], () => ow.meetAgain(d)); return; }
      save.stores -= o.cost || 0; save.coin = (save.coin || 0) - (o.coin || 0); settle(d.id, o.fate); const got = [...spoils(save, `band:${d.id}:${o.fate}`), ...bandShare()]; writeSave();
      ow.say([...o.lines(c), ...got]);
    }]);
  }
  if (!P.peaceful) out.push(['fight', () => startBand(d)]);
  // slipped away from, a band stops hunting the company and keeps to its camp: the fight is there to take, not forced
  out.push([P.peaceful ? 'walk on' : 'slip away', () => { b.rest = 6; if (!P.peaceful) b.wary = 1; writeSave(); }]);
  return out;
}

/** a band, fought. opts: { intro, goal, then(lines) } for a band met in the story rather than on the road (Jory's ambush) */
function startBand(band, opts = {}) {
  const def = BANDS.find((b) => b.id === band.id), f = FIELDS['camp-' + BAND_MOOD[def.home]];
  // a band met on the road can still be walked away from; one met in the story (Jory's ambush) can't
  muster(standing().blue, f.deploy.blue.length, PEOPLE[def.id].leader.name, (specs) => fightBand(band, opts, specs), opts.then ? null : () => startWorld());
}
/** what only the Lamplighter's Lantern shows on a field: hidden until a bearer comes within 3 tiles (engine.js lampReveal) */
const lampCaches = (f) => (f.caches || []).map((c) => ({ ...c, hidden: true }));
function fightBand(band, opts, specs) {
  const pre = snapSave();
  const def = BANDS.find((b) => b.id === band.id), P = PEOPLE[def.id], id = 'camp-' + BAND_MOOD[def.home], f = FIELDS[id], map = registerField(id);
  const army = bandArmy(def.id, regionOf(def.at[0], def.at[1]).level), arm = rearm(save, specs);
  save.bands[def.id] = save.bands[def.id] || { x: def.at[0], y: def.at[1] };
  const talker = P.talk && specs.some((sp) => sp.name === P.talk.by); // only someone on the field can talk the leader down
  let chapter = {
    id: `band:${def.id}`, blue: raise(specs), red: army.red, foeLevel: army.foeLevel, foe: army.foe || undefined,
    rules: { seize: 0, commander: true, economy: false, turnLimit: 20 },
    scenario: { promoteAt: Infinity, visits: P.cart ? [{ at: P.cart.at, title: P.cart.title, text: P.cart.text }] : [] },
    goal: opts.goal || (P.cart && P.cart.goal) || `Fell ${P.leader.name}, or rout the band.${talker ? ` ${P.talk.by === 'Sir Garran Vale' ? 'Garran' : P.talk.by.split(' ')[0]} could talk ${P.leader.name} down${P.talk.wounded ? ', once they are losing' : ''}.` : ''} Wren commands: if Wren falls, the company falls back.`,
    intro: opts.intro || (P.cart && P.cart.intro) || [['wren', 'Shields up. Nobody chases them into the trees.']],
    win: [], lose: [[null, 'The company falls back up the road, carrying its wounded.']], fall: lastWords, restart: () => startBand(band, opts),
  };
  chapter.intro = [...chapter.intro, ...artCues(save, chapter.blue)]; // the newly promoted say what's changed
  fought = 'band'; const log = battleLog('band', def.id), then = opts.then || ((lines) => startWorld(afterBattle(lines)));
  if (arm.length) chapter.intro = [...arm, ...(chapter.intro || [])];
  chapter = relocate(chapter, f); // onto the expanded camp ground (rules/wide.js)
  chapter.scenario.visits = [...chapter.scenario.visits, ...lampCaches(f)];
  screen = battle({ field: f, map, chapter, seed: 23 + BANDS.indexOf(def), onEvents: listen(log), onEnd: (who, B) => {
    const s = save.bands[def.id];
    commit(save.chron, log, who === 'blue', B);
    if (who !== 'blue') { s.rest = 8; then([]); return; }
    const gone = remember(B, specs);
    if (B.reason === 'talk' && P.talk) { settle(def.id, P.talk.fate); then([...gone, ...TALKED[P.talk.fate](P), ...spoils(save, `band:${def.id}:${P.talk.fate}`), ...bandShare()]); return; }
    settle(def.id, 'beaten');
    const loot = P.loot || 1; save.stores = Math.min(STORES_MAX, save.stores + loot);
    const opened = P.cart && log.visits.some(([t]) => t === P.cart.title);
    if (P.cart) save.found[opened ? 'cartOpened' : 'cartLost'] = 1;
    const cart = P.cart ? (opened ? [...P.cart.opened, [null, P.cart.won]] : P.cart.shut) : [];
    then([...cart, [null, P.win], ...gone, [null, `The band's stores go into the company's packs (+${loot}).`], ...earn(P.coin || 200, `${P.leader.name}'s purse`), ...spoils(save, `band:${def.id}:beaten`)]);
  } }, { fn: 'band', id: band.id, opts, specs }, pre);
}
/** The wick-room under the lamp-house (the city with no name): the Zelda slice's optional guardian. The keepers are not
 *  evil (DIRECTION.md, Act III: the imperial guardians); light the three wicks and they stand down, or break them. Either
 *  way the city gives the company its old rank-badge, and the city remembers which. Back into the city after. */
const WICK = {
  red: [
    { cls: 'warden', name: 'The wick-warden', look: 'bronzewarden', boss: true, items: ['lance', 'javelin'], boost: { hp: 14, str: 3, skl: 4, def: 4, res: 3 } },
    { cls: 'warden', name: 'Bronze keeper', look: 'bronze', items: ['lance'], boost: { spd: 2, str: 2, skl: 2 } },
    { cls: 'warden', name: 'Bronze keeper', look: 'bronze', items: ['lance'], boost: { spd: 2, str: 2, skl: 2 } },
    { cls: 'warden', name: 'Bronze keeper', look: 'bronze', items: ['lance'], boost: { spd: 2, str: 2, skl: 2 } },
  ],
  wicks: [
    { at: [7, 1], title: 'The north wick', kindle: true, text: 'A bronze lamp as tall as a child, its wick dry and whole. It takes a spark from the lantern-flint and burns up gold.' },
    { at: [7, 7], title: 'The south wick', kindle: true, text: 'The south lamp catches with a small sound, like somebody remembering a name.' },
    { at: [13, 4], title: 'The great wick', kindle: true, text: 'The great lamp at the end of the room. When it catches, every lamp in the city above flickers once, together.' },
  ],
  // on the third turn two more keepers step out of the walls by the great wick: the room is waking up
  wake: [1, 7].map((y, k) => ({ turn: 3, side: 'red', at: [13, y], ...(k ? {} : { note: 'Two more keepers step out of the walls by the great wick. The room is waking up.' }),
    units: [{ cls: 'warden', name: 'Bronze keeper', look: 'bronze', items: ['lance'], boost: { spd: 2, str: 2, skl: 2 } }] })),
  goal: 'Light the three wicks (stop a unit on each), or break every keeper. Nobody commands the keepers. Wren commands the company: if Wren falls, it goes back up the stair.',
  intro: [
    [null, 'The stair comes down into a long low room cut in the mountain. Three bronze lamps stand cold in their alcoves. Among them, the keepers.'],
    [null, 'As the company comes off the stair, the keepers turn their heads, all at once, with a sound like a bell that has forgotten how to ring.'],
    ['garran', "They're not angry. They're doing their job. That's worse."],
    ['wren', 'Then we give them a reason to stop. Light the lamps.'],
  ],
  lit: [
    [null, 'The great wick catches. Above, every lamp in the city flickers once, together.'],
    [null, 'The keepers lower their lances. One by one they walk back into their alcoves, and as Wren passes, each of them bows.'],
    [null, "In the warden's alcove, on a hook where a lamp should hang, there is a badge of green bronze: a lamp, and a word in the old letters. It is the city's own rank, and the warden holds it out."],
  ],
  broken: [
    [null, 'The last keeper falls with a sound like a cracked bell.'],
    [null, 'The company lights the wicks anyway. It is very quiet in the wick-room afterwards.'],
    [null, "On the warden's hook hangs a badge of green bronze: a lamp, and a word nobody can read. Nobody holds it out. Wren takes it."],
  ],
  lose: [[null, 'The company falls back up the stair. Below, the keepers turn back to their lamps, as if nothing had happened at all.']],
};
function wickRoom() {
  const f = FIELDS.lamphouse;
  muster(standing().blue, f.deploy.blue.length, 'The wick-room', (specs) => fightWick(specs), () => enterRoom('city'));
}
function fightWick(specs) {
  const pre = snapSave();
  const f = FIELDS.lamphouse, map = registerField('lamphouse'); rearm(save, specs);
  const chapter = {
    id: 'wick', blue: raise(specs), red: WICK.red, foeLevel: 3,
    rules: { seize: 0, commander: true, economy: false, turnLimit: 15 },
    scenario: { promoteAt: Infinity, leaderless: ['red'], reinforce: WICK.wake, visits: [...WICK.wicks, ...lampCaches(f)] }, // no keeper commands the others
    goal: WICK.goal, intro: [...WICK.intro, ...artCues(save, raise(specs))], win: [], lose: WICK.lose, fall: lastWords, restart: () => wickRoom(),
  };
  fought = 'wick'; const log = battleLog('band', 'wick');
  screen = battle({ field: f, map, chapter, seed: 71, onEvents: listen(log), onEnd: (who, B) => {
    commit(save.chron, log, who === 'blue', B);
    if (who !== 'blue') { enterRoom('city', WICK.lose); return; }
    const gone = remember(B, specs), how = B.reason === 'kindle' ? 'lit' : 'broken';
    save.found.wick = how; writeSave();
    landing(0, specs, carried(B, specs, null), [...WICK[how], stow(save, 'insignia'), ...gone, ...DEEP.landing[0]]);
  } }, { fn: 'wick', specs }, pre);
}

// ---------------------------------------------------------------- the descent (deep.js; DIRECTION.md, fourteenth pass)
// Below the wick-room: the cistern and the foot of the well, fought one after another by the company that came down,
// carrying its wounds. A landing between: go on, rest (a store), or climb out. The wick-room stays done; the cistern
// fills again if the company climbs out above it; the well-foot, once won, is done.
/** how deep the company has made it stick: 0 nothing, 1 the wick-room, 3 the well-foot (the cistern never sticks) */
const deepDone = () => Math.max((save.found && save.found.deep) || 0, save.found && save.found.wick ? 1 : 0);
/** the stair-head in the lamp-house: what the company can do there (null: nothing to go down for) */
function descentChoices() {
  const d = deepDone();
  if (d >= 3) return null;
  return [[d ? 'go down past the wick-room, to the cistern' : 'go down to the wick-room', () => goDown(d)], ['not yet', () => {}]];
}
function goDown(level) {
  if (level === 0) return wickRoom();
  const f = FIELDS[DEEP.fields[level]];
  muster(standing().blue, f.deploy.blue.length, DEEP.names[level], (specs) => chamber(level, specs, { wounds: {}, out: [] }), () => enterRoom('city'));
}
/** what the company carries out of a won chamber: everyone's wounds, and who has fallen (carried from here on) */
function carried(B, specs, was) {
  const out = new Set((was && was.out) || []), wounds = {};
  for (const u of B.units) {
    if (u.side !== 'blue' || !u.name || u.guest || !specs.some((sp) => sp.name === u.name)) continue;
    if (u.dead) out.add(u.name); else wounds[u.name] = u.maxhp - u.hp;
  }
  return { wounds, out: [...out], rested: false };
}
/** a chamber below the wick-room, fought by whoever is still standing, as hurt as they are */
function chamber(level, specs, carry) {
  const pre = snapSave();
  const name = DEEP.fields[level], f = FIELDS[name], map = registerField(name);
  const going = specs.filter((sp) => !carry.out.includes(sp.name) && !lost(save, sp.name)); rearm(save, going);
  const blue = raise(going).map((sp) => (carry.wounds[sp.name] ? { ...sp, wound: carry.wounds[sp.name] } : sp));
  const chapter = {
    id: 'deep' + level, blue, red: DEEP.red[level], foeLevel: DEEP.foeLevel[level],
    rules: { seize: DEEP.seize[level], commander: true, economy: false, turnLimit: DEEP.turns[level] },
    scenario: { promoteAt: Infinity, leaderless: ['red'], seizers: ['blue'], anySeize: ['blue'], reinforce: DEEP.wake[level], visits: DEEP.visits[level] },
    goal: DEEP.goal[level], intro: DEEP.intro[level], win: [], lose: [], fall: lastWords, restart: () => chamber(level, specs, carry),
  };
  fought = 'deep' + level; const log = battleLog('band', 'deep' + level);
  screen = battle({ field: f, map, chapter, seed: 71 + level, onEvents: listen(log), onEnd: (who, B) => {
    commit(save.chron, log, who === 'blue', B);
    if (who !== 'blue') { enterRoom('city', DEEP.lose[level]); return; }
    const gone = remember(B, going), next = carried(B, going, carry), lines = [...DEEP.won[level], ...gone];
    save.got = save.got || {};
    const sp = DEEP.spoils[level];
    if (sp && !save.got['deep' + level]) { save.got['deep' + level] = 1; lines.push(stow(save, sp.item), ...earn(sp.coin, sp.from)); }
    if (level === DEEP.fields.length - 1) { save.found.deep = 3; writeSave(); enterRoom('city', lines); return; }
    writeSave();
    landing(level, specs, next, [...lines, ...DEEP.landing[level]]);
  } }, { fn: 'chamber', level, specs, carry }, pre);
}
/** the landing under chamber `level`, just won: go on, rest, or climb out */
function landing(level, specs, carry, lines) {
  const f = FIELDS[DEEP.fields[level]];
  const people = () => raise(specs.filter((sp) => sp.name && !sp.guest && !lost(save, sp.name))).map((sp) => {
    const max = E.CLASSES[sp.cls].hp + ((sp.boost || {}).hp || 0), w = carry.wounds[sp.name] || 0;
    return { name: sp.name, maxhp: max, hp: Math.max(1, max - w), out: carry.out.includes(sp.name) };
  });
  const L = new Landing({ field: f, title: `the stair below ${DEEP.names[level]}`, lines, people, options: () => [
    [`go on down to ${DEEP.names[level + 1]}`, () => chamber(level + 1, specs, carry)],
    [carry.rested ? 'rest (done)' : `rest on the stair  (1 store, ${save.stores || 0} left)`, () => {
      if (carry.rested) return;
      if (!(save.stores > 0)) { L.say(DEEP.restNone); return; }
      save.stores -= 1; carry.rested = true;
      for (const k of Object.keys(carry.wounds)) carry.wounds[k] = 0;
      writeSave(); L.say(DEEP.rest);
    }],
    ['climb back up', () => enterRoom('city', DEEP.climb[level])],
  ] });
  screen = L;
}

/** the road home from the fords: Odo's last foragers, frightened, between the company and Hollowmarch. The first
 *  fight the company can end without winning it (DIRECTION.md, second pass: teach restraint before Crownfall). */
function joryAmbush(before) {
  const P = PEOPLE.b1, def = BANDS.find((b) => b.id === 'b1');
  // classic: if Maud fell at the fords, it is Wren who knows him, and he has nobody's name to plead with
  const intro = lost(save, 'Maud Fenner') ? P.ambush.intro.map(([who, t]) => (who === 'maud' ? ['wren', "That's Jory Pask. Weaver's son, from the ford hamlet."] : [who, t.replace(" Don't make me, Maud.", '')])) : P.ambush.intro;
  const home = (lines) => enterRoom('hollowmarch', lines);
  const feed = (lines) => { if (fate('b1') === 'fed') { const n = Math.min(2, save.stores); save.stores -= n; lines.push([null, `Wren gives them ${n ? "two days' meal" : 'what the company has, which is nothing'} for the road.`]); } home(lines); };
  // the fight is optional (docs/ACT_I_REVIEW_5.md, the director: "make the band fights optional"): the company can
  // answer him with food before anyone draws, or fight, and talk him down once he is losing
  screen = new Landing({ field: FIELDS['camp-' + BAND_MOOD[def.home]], title: `${P.leader.name}, on the road home`, lines: [...before, ...intro], people: () => [], options: () => [
    ['give them food, send them home', () => {
      const n = Math.min(2, save.stores || 0); save.stores = (save.stores || 0) - n;
      save.bands.b1 = save.bands.b1 || { x: def.at[0], y: def.at[1] }; settle('b1', 'fed');
      const got = [...spoils(save, 'band:b1:fed'), ...bandShare()]; writeSave();
      home([...P.options[0].lines(), ...(n ? [] : [[null, 'The company has nothing left to give but the road home. Jory takes that.']]), ...got]);
    }],
    ['fight', () => startBand({ id: 'b1' }, { intro: [], goal: P.ambush.goal, then: feed })],
  ] });
}
// ---------------------------------------------------------------- the lock-house's far door (lockhouse.js): Bryony Marrow
/** the smugglers on the water-stair: show them the wheel, let Maud talk, pay for passage, or fight */
function lockEncounter() {
  const c = marchCtx(), f = save.found, P = PEOPLE.b10, def = BANDS.find((b) => b.id === 'b10');
  const back = (lines) => { writeSave(); startWorld(lines); };
  const joins = (how, lines) => {
    f.lockMet = how; f.waterroad = 1; if (how === 'wheel' && !save.flags.greywater) f.lockCrew = 1;
    save.bands.b10 = save.bands.b10 || { x: def.at[0], y: def.at[1] }; settle('b10', 'joined');
    back([...lines, ...join(save, TANSY), ...ENCOUNTER.joins(f.lockCrew), ...bandShare()]);
  };
  const paid = f.lockMet === 'paid';
  // the backdrop is the water-stair itself, not a camp (lockhouse.js STAIR_FIELD)
  screen = new Landing({ field: STAIR_FIELD, title: ENCOUNTER.title, lines: paid ? [[null, 'Bryony Marrow is on the water-stair again, mending a net. "Back. Did you find a wheel?"']] : ENCOUNTER.meet(c).filter(Boolean), people: () => [], options: () => [
    ...(carries('cog') ? [['show her the bronze wheel', () => { save.packs = save.packs.filter((i) => i.id !== 'cog'); joins('wheel', ENCOUNTER.wheel()); }]] : []),
    ...(c.w.has('maud') ? [['Maud talks to her', () => joins('maud', ENCOUNTER.maud())]] : []),
    ...(!paid && (save.coin || 0) >= 40 ? [['pay for passage (40 coin)', () => { save.coin -= 40; f.lockMet = 'paid'; back(ENCOUNTER.paid()); }]] : []),
    ...(!paid ? [['fight', () => startBand({ id: 'b10' }, { intro: [['wren', 'Nobody drowns. Shields up.']], goal: 'Fell Bryony Marrow, or rout the smugglers. Maud could talk her down, once she is losing. Wren commands: if Wren falls, the company falls back.',
      then: (lines) => { const fb = fate('b10'); if (fb === 'joined') { joins('maud', lines); return; } if (fb === 'beaten') { f.lockMet = 'beaten'; back([...ENCOUNTER.beaten(), ...lines]); return; } back(lines); } })]] : []),
    ['go back up the stair', () => back(null)],
  ] });
}
/** the second lock-house: what it says, and (with the tide-key) what it gives */
function lock2Here() {
  const c = { ...marchCtx(), found: save.found, flags: save.flags, save }, opening = lock2Open(c), lines = lock2Lines(c);
  save.found.lock2 = 1;
  if (opening) { save.found.lock2Open = 1; save.packs = save.packs.filter((i) => i.id !== 'tidekey'); lines.push(stow(save, 'tidepike')); writeSave(); }
  return lines.filter(Boolean);
}
// what a band talked down mid-battle does next
const TALKED = {
  fed: (P) => [[null, `${P.leader.name}'s people throw down their spears and their grey rags in the road.`]],
  spared: (P) => [[null, `${P.leader.name}'s band goes back to keeping its road. They give the company a wide berth, and a nod.`]],
  joined: (P) => [[null, P.joinedLine || `${P.leader.name} and what is left of the road guard fall in behind the company.`]],
  sent: (P) => [[null, `${P.leader.name}'s carts turn east, for Wennick.`]],
  turned: (P) => [[null, `${P.leader.name} and his riders put out their lanterns and go home.`]],
};

// ---------------------------------------------------------------- provisions: what the company carries to give away
// Nobody starves on the road: there is no food clock. Provisions are what the company can share:
// with Jory's hungry farmers, with the Ferrier's carts, with whoever asks. Villages and the court refill them.
const STORES_MAX = 8;
/** villages feed the company: home fills the packs, the hamlets spare what they can once each stage */
const SUPPLY = { hollowmarch: 'all', 'hamlet-east': 2, 'hamlet-vale': 2, 'hamlet-coast': 2 };
const fate = (id) => (save.bands[id] && save.bands[id].fate) || null;
function arrive(pl) {
  visit(pl.id, save, fate); // a hidden place found, a secret way opened
  const give = SUPPLY[pl.id]; if (!give || save.stores >= STORES_MAX) return null;
  const st = stageOf(save.flags), key = `${pl.id}@${st}`;
  save.supplied = save.supplied || {};
  if (give === 'all') { const n = STORES_MAX - save.stores; save.stores = STORES_MAX; return [[null, `Hollowmarch fills the company's packs (+${n} stores).`]]; }
  if (save.supplied[key]) return null;
  if (pl.id === 'hamlet-coast' && fate('b3') === 'driven') return [[null, 'Greywater Point has nothing to spare. The raiders saw to that.']];
  save.supplied[key] = 1; const n = Math.min(give, STORES_MAX - save.stores); save.stores += n;
  return [[null, `${pl.name} spares what it can (+${n} stores).`]];
}

/** Greywater as a siege: the bridge up, three ways in, Vantry's hired Pennants on the road behind (siege.js) */
function siege(ch) {
  const red = ch.red.map((sp, k) => (k === 8 ? SIEGE.turncoat : sp)); // the captain at the bridge foot
  const at = ch.intro.findIndex(([who, text]) => who === 'wren' && /from Hollowmarch/.test(text));
  const intro = at < 0 ? [...ch.intro, ...SIEGE.intro] : [...ch.intro.slice(0, at + 1), ...SIEGE.intro, ...ch.intro.slice(at + 1)];
  const s = ch.scenario;
  return { ...ch, red, intro: [...intro, ...SIEGE.countingIntro], goal: SIEGE.goal + SIEGE.countingGoal, rules: { ...ch.rules, turnLimit: SIEGE.turnLimit },
    scenario: { ...s, visits: [...SIEGE.visits, SIEGE.postern, SIEGE.counting, ...s.visits], shifts: [...(s.shifts || []), ...SIEGE.shifts], reinforce: [...s.reinforce, ...SIEGE.reinforce] } };
}

/** Crownfall as Act I's close: a parley first, three ways to end it, the sisters after (vale.js) */
function vale(ch) {
  const red = ch.red.map((sp, k) => (k === 0 ? { ...sp, talk: VALE.talk } : sp)); // the princess will listen to Wren, once she's losing
  const intro = save.flags.riders ? [VALE.intro[0], ...RIDERS.smoke, ...VALE.intro.slice(1)] : VALE.intro; // the upper folds, if Garran was warned
  // Vantry's horse, and the farms they burn (the second problem): only they burn, Veyr never does
  const raiders = save.flags.riders ? { ...VALE.raiders, note: VALE.warned } : VALE.raiders, sc = ch.scenario;
  const weir = !!(save.found && save.found.weir); // the meltwater, and the old weir that holds some of it back
  const scenario = { ...sc, homes: VALE.homes, raze: 1, razeLook: 'vantry', reinforce: [...(sc.reinforce || []), raiders], shifts: [...(sc.shifts || []), VALE.flood(weir)] };
  return { ...ch, red, intro: [...intro, ...VALE.floodIntro(weir)], scenario, goal: VALE.goal + VALE.homesGoal + VALE.floodGoal(weir), win: (B) => [...VALE.win[VALE.how(B.reason)], ...VALE.winTail] };
}
// the fallen head of Crownfall, for the sisters' scene: Wren west of the head, Seraphine east, the others behind
const HEAD_SEATS = [[12.2, 7.2, 1], [15.4, 7.0, -1], [11.6, 8.3, 1], [12.4, 8.6, 1], [15.8, 8.2, -1]];
const HEAD_VIEW = [136, 60];

const RECRUIT_HOME = { Rook: ['hollowwood', 'hollowway'], 'Dame Ysolde Marr': ['cassiel', 'harbour'], 'Master Merrin Lisle': ['avel', 'lamps'] };
function startChapter(id, fieldId, way = null) {
  const ch = CHAPTERS.find((c) => c.id === id), f = FIELDS[fieldId];
  // Act II's regions come in any order: each recruit fights in their own region before joining, and anywhere else only once joined
  const home = (sp) => !RECRUIT_HOME[sp.name] || RECRUIT_HOME[sp.name].includes(id) || hasJoined(save, sp.name);
  const blue = (id === 'harbour' ? chainCast(ch.blue, save) : ch.blue).filter(home); // Ysolde stands on the mole only if Garran reached her
  muster(blue, f.deploy.blue.length, `${chapterLabel(id, save.flags)} · ${ch.title}`, (specs) => fightChapter(id, fieldId, specs, way), () => startWorld());
}
// ---------------------------------------------------------------- each chapter's own steps (the chapter registry)
// fightChapter() fights every chapter the same way: the chapter as written, dressed from the march by its own
// prepare(chapter, ch); then, won, its own conclude(B, log, specs, chapter, id) says what the march keeps and where
// the story goes next. A chapter with neither is fought as written and ends on BATTLES[id].after. Adding a chapter
// adds an entry here; fightChapter() itself does not change.
const CHAPTER_STEPS = {
  smoke: {
    prepare: (chapter, ch) => {
      const rest = ch.intro.slice(2), odo = rest.findIndex(([who]) => who === 'odo'); // Odo's 'burn the rest of it' lands on the cottages
      chapter.intro = [...FORDS_INTRO, ...rest.slice(0, odo), ...MILL.intro, ...rest.slice(odo)];
      chapter.goal = ch.goal + MILL.goal;
      chapter.scenario = { ...chapter.scenario, raze: MILL.raze, visits: [...chapter.scenario.visits, ...MILL.visits] };
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      const gone = remember(B, specs); save.flags[id] = true; save.at = [9, 5]; joryAmbush([...BATTLES.smoke.after, ...MILL.after(log), ...gone, ...chapterShare(id, B, specs)]); return;
    },
  },
  greywater: {
    prepare: (chapter) => {
      chapter = siege(chapter);
      if (save.found.lockCrew) chapter.scenario = { ...chapter.scenario, reinforce: [...chapter.scenario.reinforce, CREW] }; // Bryony's smugglers, up the sluice
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the march remembers how the company got in
      const how = SIEGE.how(log.shifts); save.flags.greywaterHow = how;
      const gone = remember(B, specs); save.flags[id] = true; const warned = !lost(save, 'Corlis') && !lost(save, 'Sir Garran Vale');
      // Dunmore joins if Tamsin won her over at all, whatever opened the castle first; in classic, not if she fell after
      const dun = B.units.find((u) => u.name === 'Captain Edda Dunmore'), dunmoreJoins = log.talked.includes('Captain Edda Dunmore') && !(isClassic(save) && dun && dun.dead); if (warned) save.flags.riders = 1; // Corlis warns, and Garran won't listen
      const ch0 = chapter.scenario.visits.find((v) => v.title === SIEGE.counting.title) || SIEGE.counting, burned = (B.razedAt || []).includes(ch0.at[1] * B.M.w + ch0.at[0]); save.found = save.found || {}; save.found.ledgers = burned ? 'burned' : 'saved';
      const ledgers = [...SIEGE.countingAfter[save.found.ledgers], ...(burned ? [] : earn(600, 'the counting-house, in the old coin'))];
      startWorld(afterBattle([...SIEGE.after[how], ...ledgers, ...(warned ? RIDERS.warn : []), ...(dunmoreJoins ? [...(how === 'turncoat' ? MEETINGS.dunmore() : MEETINGS.dunmoreLate()), ...join(save, 'Captain Edda Dunmore')] : []), ...gone, ...BATTLES[id].after, ...chapterShare(id, B, specs)])); return;
    },
  },
  crownfall: {
    prepare: (chapter) => {
      chapter = vale(chapter);
      if (fate('b7') === 'hired') chapter.scenario = withDeserters(chapter.scenario); // the deserters the company paid on the vale road (bands.js b7): down a sheep-track behind the castle on the third turn
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the sisters, after: at the fallen head of Crownfall
      const how = VALE.how(B.reason); save.flags.crownfallHow = how;
      const standing = Object.keys(B.homes || {}).length; save.found = save.found || {}; save.found.valeFarms = standing; // the vale's farms the raiders didn't reach
      const gone = remember(B, specs); const shared = [...VALE.homesAfter(standing, VALE.homes.length), ...gone, ...chapterShare(id, B, specs)]; save.flags[id] = true; writeSave();
      screen = new Campfire({ lines: VALE.after[how], field: 'crownfall', seats: HEAD_SEATS, view: HEAD_VIEW, done: () => startWorld(afterBattle([...BATTLES[id].after, ...shared])) });
      return;
    },
  },
  hollowwood: {
    prepare: (chapter) => {
      chapter = hwDress(chapter, save); // the sluice, the counters' word, the outriders (hollowfolk.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the forty-seventh village: what stood, the count, Rook, the ring; then Rook's way west
      const hw = hwOutcome(B, log, save), gone = remember(B, specs); save.flags[id] = true; save.at = [4, 21];
      const lines = [...hwAfter(hw), ...grant(save, chapterOf(id)), ...join(save, 'Rook'), ...gone, ...chapterShare(id, B, specs)];
      writeSave(); screen = interlude(lines, () => startChapter('hollowway', 'hollowway')); return;
    },
  },
  hollowway: {
    prepare: (chapter) => {
      chapter = wayDress(chapter, save); // whoever came out of the village walks west with the company
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the way under the leaves: who got out, and a letter home
      const way = wayOutcome(B, save), gone = remember(B, specs); save.flags[id] = true; save.at = [4, 21];
      startWorld(afterBattle([...wayAfter(way), ...gone, ...chapterShare(id, B, specs), ...hwLetter(save.found.hw || {}, way), ...clue(save, 'hw', hasJoined(save, 'Rook') && !lost(save, 'Rook'))])); return;
    },
  },
  cassiel: {
    prepare: (chapter) => {
      chapter = csDress(chapter, save); // coin changed, the watch paid, Kester's word, the Hollowwood's leverage (morna.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the vault: the strongroom, Ysolde, the purse; then the harbour, the same night
      const cs = csOutcome(B, log, save), gone = remember(B, specs); save.flags[id] = true; save.at = [20, 35];
      const lines = [...csAfter(cs, save), ...grant(save, chapterOf(id)), ...gone, ...chapterShare(id, B, specs)];
      writeSave(); screen = interlude(lines, () => startChapter('harbour', 'harbour')); return;
    },
  },
  harbour: {
    prepare: (chapter) => {
      chapter = chainDress(chapter, save); // the purse, the strongroom and Ysolde, from the vault
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the chain: Ysolde joins if she held it with them; a letter home
      const chain = chainOutcome(B, save), gone = remember(B, specs); save.flags[id] = true; save.at = [20, 35];
      startWorld(afterBattle([...chainAfter(chain), ...(chain.ysolde ? join(save, YSOLDE) : []), ...(chain.hesper ? join(save, HESPER) : []), ...gone, ...chapterShare(id, B, specs), ...csLetter(save.found.cs || {}, chain), ...clue(save, 'cs')])); return;
    },
  },
  avel: {
    prepare: (chapter) => {
      chapter = avDress(chapter, save); // the cistern, the charter table, Wenna's bar, the guides, Bain's ledgers (charter.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the College: which accounts came out; then the lamps, the next night
      const a = avOutcome(B, log, save), gone = remember(B, specs); save.flags[id] = true; save.at = [55, 23];
      const lines = [...avAfter(a, save), ...gone, ...chapterShare(id, B, specs)];
      writeSave(); screen = interlude(lines, () => startChapter('lamps', 'lamps')); return;
    },
  },
  shaft: {
    prepare: (chapter) => {
      chapter = shDress(chapter, save); // the way unbroken, Morvane's page, Penn's word, the regalia Wren bears (shaft.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the floor of the shaft, the Star overhead, and Morvane
      const res = shOutcome(B, log, save), gone = remember(B, specs); save.flags[id] = true; save.at = [28, 1];
      // the experience is earned now, but its pages wait: straight from the floor to the council, and the level-ups are
      // read when the company leaves the square (or never, if Wren answers first: the spring is no place for them)
      save.found.councilShare = chapterShare(id, B, specs);
      enterRoom('starnight', afterBattle([...shAfter(res, save), ...gone])); return; // up into the square, under the Star
    },
  },
  processional: {
    prepare: (chapter) => {
      chapter = pwDress(chapter, save); // the Hollow Folk's custom, the city's people (processional.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // down the way between the kings, and what the company did to them
      const res = pwOutcome(B, log, save), gone = remember(B, specs); save.flags[id] = true; save.at = [28, 1];
      enterRoom('beforethecrown', afterBattle([...pwAfter(res, save), ...gone, ...chapterShare(id, B, specs)])); return; // straight on down
    },
  },
  genealogist: {
    prepare: (chapter) => {
      chapter = ceDress(chapter, save); // the lamps, the water-road, Edric's knots, Avel's shelves (genealogist.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // out of the cellars, with whatever the fire didn't take
      const res = ceOutcome(B, log, save), gone = remember(B, specs); save.flags[id] = true; save.at = [28, 1];
      const sword = res.sword && !log.visits.some(([t]) => t === 'A sword with no grip-wrap') ? [stow(save, 'refusal')] : [];
      startWorld(afterBattle([...ceAfter(res, save), ...sword, ...gone, ...chapterShare(id, B, specs)])); return;
    },
  },
  square: {
    prepare: (chapter) => {
      chapter = sqDress(chapter, save); // what Act II taught: the water-road, Saltmere, the oath, the founding, Avel (square.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // Seraphine out of the square: Act III's first chapter
      const res = sqOutcome(B, log, save), gone = remember(B, specs); save.flags[id] = true; save.at = [28, 1];
      startWorld(afterBattle([...sqAfter(res), ...gone, ...chapterShare(id, B, specs)])); return;
    },
  },
  throne: {
    prepare: (chapter) => {
      chapter = capDress(chapter, save); // every region's leverage, and the square's finds (capital.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the crown, the regalia, the horns above: the end of Act II
      const res = capOutcome(B, log, save), gone = remember(B, specs); save.flags[id] = true; save.at = [28, 1];
      save.campAt = save.steps || 0; // the act ends on its last line: no camp talk after it
      startWorld([...grant(save, chapterOf(id)), ...capAfter(res, save), ...gone, ...chapterShare(id, B, specs), ...capLetter(save), [null, 'End of Act II.']]); return;
    },
  },
  exile: {
    prepare: (chapter) => {
      chapter = exDress(chapter, save); // Nell's rope, Amos's beacon, the mule, the bounty men (exile.js)
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the upper ferry: Thale down the river, then Garran and Thale; a letter home
      exOutcome(B, save); const gone = remember(B, specs); save.flags[id] = true; save.at = [46, 17];
      startWorld(afterBattle([...gone, ...chapterShare(id, B, specs), ...exMeeting({ ...marchCtx(), save }), ...exEvening({ ...marchCtx(), save }), ...exLetter(marchCtx())])); return;
    },
  },
  lamps: {
    prepare: (chapter) => {
      chapter = lampsDress(chapter, save); // the accounts carried out, the Inquisitor, from the first night
      return chapter;
    },
    conclude: (B, log, specs, chapter, id) => {
      // the lamps: Merrin joins if he came through the night; a letter home
      const res = lampsOutcome(B, save), gone = remember(B, specs); save.flags[id] = true; save.at = [55, 23];
      startWorld(afterBattle([...lampsAfter(res), ...(res.merrin ? join(save, MERRIN) : []), ...gone, ...chapterShare(id, B, specs), ...avLetter(save.found.av || {}, res), ...clue(save, 'av', res.merrin)])); return;
    },
  },
};

function fightChapter(id, fieldId, specs, way = null) {
  const pre = snapSave();
  const ch = CHAPTERS.find((c) => c.id === id), f = FIELDS[fieldId], was = f.old || f; let map = registerField(fieldId);
  // the chapter's visits, moved onto this field's own doors (in the coordinates it was written in: an expanded field
  // relocates the whole chapter onto its new ground below, once it is dressed, and adds its own caches after)
  const visits = (ch.scenario.visits || []).map((v) => ({ ...v, at: was.visitAt[v.title] || v.at }));
  // and its columns, onto this field's own passes and roads
  const reinforce = (ch.scenario.reinforce || []).map((r, k) => ({ ...r, at: (was.reinforceAt || [])[k] || r.at }));
  fought = id; const log = battleLog('chapter', id), arm = rearm(save, specs);
  let chapter = { ...ch, fall: lastWords, restart: () => startChapter(id, fieldId), blue: raise(specs), scenario: { ...ch.scenario, visits, reinforce, promoteAt: Infinity }, rules: { ...ch.rules } };
  const steps = CHAPTER_STEPS[id] || {};
  if (steps.prepare) chapter = steps.prepare(chapter, ch); // the march's mark on this chapter: its own dressing
  chapter.intro = retold(id, chapter.intro); // a battle begun again doesn't tell its whole opening twice
  chapter.intro = [...chapter.intro, ...artCues(save, chapter.blue)]; // the newly promoted say what's changed
  // the Imperial Survey: some of the company come in by a road nobody guards
  if (way === 'survey' && SURVEY[fieldId]) { const sv = surveyMap(fieldId, chapter.blue); map = sv.id; chapter.intro = [...chapter.intro, ...SURVEY[fieldId].lines(sv.who)]; }
  // the Old Marching Horn: whoever the company was kind to, if anyone is owed (the horn itself must be carried: engine canHorn)
  { const units = HORN_AT[id] ? friends(id) : []; if (units.length) chapter.scenario = { ...chapter.scenario, horn: { at: HORN_AT[id], units, note: hornNote(units) } }; }
  if (arm.length) chapter.intro = [...arm, ...(chapter.intro || [])];
  chapter = relocate(chapter, f); // onto the expanded field, if it is one (rules/wide.js)
  chapter.scenario = { ...chapter.scenario, visits: [...(chapter.scenario.visits || []), ...lampCaches(f)] };
  screen = battle({ field: f, map, chapter, seed: 11, onEvents: listen(log), onEnd: (who, B) => {
    commit(save.chron, log, who === 'blue', B);
    if (who === 'blue' && steps.conclude) return steps.conclude(B, log, specs, chapter, id);
    if (who === 'blue') { const gone = remember(B, specs); save.flags[id] = true; startWorld(afterBattle([...gone, ...BATTLES[id].after])); }
    else startChapter(id, fieldId);
  } }, { fn: 'chapter', id, field: fieldId, specs, way }, pre);
}

/** the road straight after a battle: what it left behind, then the one thing the company most needs to say about it */
function afterBattle(lines = []) {
  save.campAt = save.steps || 0;
  const t = nextTalk(save, { onlyAfter: true });
  const all = [...lines, ...(t || [])];
  return all.length ? all : null;
}
/** making camp: the next thing the company has to say to itself */
const DAY = 20; // steps: a day's walk
const rested = () => (save.steps || 0) - (save.campAt || 0) >= DAY;
const camp = {
  waiting: () => (rested() ? available(save).length : 0),
  run: () => {
    const lines = nextTalk(save); if (!lines) return;
    save.campAt = save.steps || 0;
    const mood = regionOf(save.at[0], save.at[1]).name === 'the old forest' ? 'deep' : 'dusk';
    screen = new Campfire({ lines, mood, done: () => startWorld() });
  },
  company: () => { screen = new CompanyView({ save, members: company, done: () => startWorld() }); },
};

function enterRoom(id, before = null) {
  initKit(save); writeSave();
  const ctx = { ...marchCtx(), fate, found: save.found, flags: save.flags, save, before, place: () => placeLines('hollowmarch', save), guardian: () => wickRoom(), descent: () => descentChoices(), deepDone, go: (to) => enterRoom(to),
    choose: (lines, items) => { const s = screen; s.say(lines, () => { s.menu = { i: 0, items }; }); }, // a choice of more than two (the endings)
    ending: (key) => { const e = endingOf(key), s = screen; save.flags.ending = key; delete save.found.councilShare; writeSave(); s.say(e.lines(save), () => enterRoom('spring')); },
    shop: (at = null) => { const back = screen; screen = new Shop({ save, stage: stageOf(save.flags), members: company, at, done: () => { writeSave(); screen = back; } }); } };
  screen = new Interior({ room: ROOMS[id], ctx, onExit: (lines, how) => {
    if (id === 'hollowmarch' && !save.flags.smoke) { startChapter('smoke', 'ford'); return; } // the hearing is over: the smoke
    if (id === 'lockhouse') { save.at = [16, 35]; if (save.found.lockFar) { delete save.found.lockFar; lockEncounter(); return; } startWorld(lines); return; } // out by the far door, or back up the stair
    if (id === 'cassiel') { // the quarter: go up to the vault tonight, or back out on the strand road first
      save.at = [20, 35];
      if (!save.flags.cassiel && how !== 'away') { startChapter('cassiel', 'cassiel'); return; }
      if (save.flags.cassiel && !save.flags.harbour) { startChapter('harbour', 'harbour'); return; } // the boats are still coming
      startWorld(lines); return;
    }
    if (id === 'avel') { // the College: stand with it tonight, or back out on the Avel road first
      save.at = [55, 23];
      if (!save.flags.avel && how !== 'away') { startChapter('avel', 'avel'); return; }
      if (save.flags.avel && !save.flags.lamps) { startChapter('lamps', 'lamps'); return; } // the Ashen Hand come back the next night
      startWorld(lines); return;
    }
    if (id === 'citythatleft') { // on down the processional way, or back up the stair and out into the square
      save.at = [28, 1];
      if (save.flags.citythatleft && !save.flags.processional && how !== 'away') { startChapter('processional', 'processional'); return; }
      startWorld(lines); return;
    }
    if (id === 'starnight') { // the Star stands all its season: there is time. The shaft's level-ups, held till now
      const held = save.found.councilShare || []; delete save.found.councilShare;
      save.at = [28, 1]; startWorld([...(lines || []), ...held].length ? [...(lines || []), ...held] : lines); return; }
    if (id === 'spring') { // the roll of the company, then the end card
      writeSave(); const end = () => { screen = new EndCard({ ending: endingOf(save.flags.ending), done: () => { screen = title; } }); };
      screen = new Afterwards({ save, next: end }); if (!screen.cards.length) end(); return; }
    if (id === 'beforethecrown') { // down the shaft to the floor, or back up every stair and out into the square
      save.at = [28, 1];
      if (save.flags.beforethecrown && !save.flags.shaft && how !== 'away') { startChapter('shaft', shField(save)); return; }
      startWorld(lines); return;
    }
    if (id === 'capital') { // the square: go down tonight, or back out to the road first
      save.at = [28, 1];
      if (!save.flags.throne && how !== 'away') { startChapter('throne', 'throne'); return; }
      if (save.flags.throne && !save.flags.square && how !== 'away') { startChapter('square', sqField(save)); return; } // Seraphine, on the palace steps
      if (save.flags.square && !save.flags.genealogist && how !== 'away') { startChapter('genealogist', 'genealogist'); return; } // down into the cellars
      if (save.flags.genealogist && how !== 'away' && !save.flags.citythatleft) { enterRoom('citythatleft'); return; } // on down, into the city that left
      if (save.flags.citythatleft && how !== 'away' && !save.flags.processional) { startChapter('processional', 'processional'); return; } // the kings in stone
      if (save.flags.processional && how !== 'away' && !save.flags.beforethecrown) { enterRoom('beforethecrown'); return; } // before the crown
      if (save.flags.beforethecrown && how !== 'away' && !save.flags.shaft) { startChapter('shaft', shField(save)); return; } // the King's Star
      startWorld(lines); return;
    }
    if (id === 'exile') { // the ferry-house: walk him down the river tonight, or back out first
      save.at = [46, 17];
      if (!save.flags.exile && how !== 'away') { startChapter('exile', 'exile'); return; }
      startWorld(lines); return;
    }
    if (id === 'hollowwood') { // the forty-seventh village: stand with it tonight, or go out to the road first
      save.at = [4, 21];
      if (!save.flags.hollowwood && how !== 'away') { startChapter('hollowwood', 'hollowwood'); return; }
      if (save.flags.hollowwood && !save.flags.hollowway) { startChapter('hollowway', 'hollowway'); return; } // the Folk are still waiting to go west
      startWorld(lines); return;
    }
    if (id === 'hollowmarch' && save.found.departed && !save.found.act2) { save.found.act2 = 1; startWorld([...(lines || []), ...ACT_II_OPENS]); return; } // Act II: the first road
    startWorld(id === 'hollowmarch' && before ? afterBattle(lines || []) : lines); // home from the road: the night's talk waits outside
  } });
}

/** the first road of Act II: where the Hollowwood is (docs/ACT_II_PLAN.md: through the NOT YET door, or overland) */
const ACT_II_OPENS = [
  [null, 'Act II. The Throne Below.'],
  // docs/screenplay, Act II scene 1: evidence before names, and the first thing she does with her choice is turn aside
  [null, 'At the first milestone past the gate, a Hollow Folk child is waiting. She holds out a twist of reed.'],
  [null, 'Wren takes it. One end is burnt.'],
  [null, '"There are torches in our wood," the child says. "Men in white coats. They burn what isn\'t counted."'],
  [null, '"The Ashen Hand. Their Inquisitor is called Calder. He said it to us twice, so we\'d have it right."'],
  [null, '"The green door in the court says NOW. Or there\'s the long way, by the forest road past the Sunken Hand."'],
  [null, 'Wren looks north. The King\'s Road runs straight to the capital. She has been on it a quarter of an hour.'],
  ['wren', 'The capital can wait a night.'],
  [null, 'She puts the reed in her pocket, with the wire, and turns off the road.'],
  [null, '(The Hollowwood, the Morna packet on the strand and the Avel road east are all open now, in any order.)'],
  [null, '(Any two regions open the King\'s Road north, to the capital.)'],
];
function startWorld(intro = null) {
  sfx.ambience(['wind']);
  writeSave(); hasSave = true;
  screen = new Overworld({ state: save, onPlace: places, intro, onStep: writeSave, camp });
}

function interlude(lines, then) {
  const d = new Dialogue(lines, { dim: 1 });
  return {
    update(dt) { d.update(dt); },
    draw(c, now) { c.fillStyle = HM.P.K; c.fillRect(0, 0, 320, 180); d.draw(c, now); },
    confirm() { d.confirm(); if (d.done) { if (then) then(); else screen = title; } }, cancel() {}, move() {},
  };
}

screen = title;
// the bigger-maps prototype (prototype.js): index.html?proto=ford
if (typeof location !== 'undefined' && new URLSearchParams(location.search).get('proto') === 'ford') screen = fordPrototype(() => { screen = title; }, (() => { const q = new URLSearchParams(location.search); return { tile: +q.get('tile') || 20, res: +q.get('res') || null }; })());

// ---------------------------------------------------------------- god mode, for playtesting (god.js)
let godPanel = null;
const onOff = (b) => (b ? 'on' : 'off');
function godItems() {
  const B = screen && screen.B, inBattle = !!(B && !B.over && screen.godWin);
  return [
    [`god mode: ${onOff(GOD.on)}`, () => { GOD.on = !GOD.on; return GOD.on ? 'On. The company takes no harm.' : 'Off. Battles count again.'; }],
    ...(GOD.on ? [
      [`company takes no harm: ${onOff(GOD.guard)}`, () => { GOD.guard = !GOD.guard; }],
      [`every blow lands and kills: ${onOff(GOD.smite)}`, () => { GOD.smite = !GOD.smite; }],
      ...(inBattle ? [['win this battle now', () => { godPanel = null; screen.godWin(); }]] : []),
      ['+1000 coin', () => { save.coin = (save.coin || 0) + 1000; writeSave(); return `Coin: ${save.coin}.`; }],
      ['everyone up a level', () => { const c = company(); share(save, c, E.LEVEL.per, 'god mode'); writeSave(); return inBattle ? 'From the next battle on.' : `${c.length} people, one level each.`; }],
      ['heal everyone on the field', () => { if (!B) return 'Only in a battle.'; for (const u of B.units) if (u.side === 'blue' && !u.dead) u.hp = u.maxhp; return 'Healed.'; }],
    ] : []),
    ['close', () => { godPanel = null; }],
  ];
}

// ---------------------------------------------------------------- input
const KEYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
const CONFIRM = ['z', 'Z', 'Enter', ' '];
const REPEAT = [170, 55]; let held = null; // a direction held on a cursor screen: when it next steps
addEventListener('blur', () => { held = null; });
addEventListener('keydown', (e) => {
  if (noteBox) return; // the note form has the keys
  if ((e.key === 'j' || e.key === 'J') && !e.repeat) { held = null; openNote(); e.preventDefault(); return; } // a playtest note
  sfx.unlock(); // the browser lets sound start only from a key or a click
  if (e.key === '`') { godPanel = godPanel ? null : new GodPanel(godItems, () => { godPanel = null; }); e.preventDefault(); return; }
  if (godPanel) { // the god panel takes every key while it is open
    if (KEYS[e.key]) godPanel.move(...KEYS[e.key]);
    else if (CONFIRM.includes(e.key) && !e.repeat) godPanel.confirm();
    else if (['x', 'X', 'Escape', 'Backspace'].includes(e.key)) godPanel.cancel();
    e.preventDefault(); return;
  }
  // the battlefield's camera (tactics.js, stage/view.js): shift+arrows look around, +/- zoom, 0 the whole field,
  // c centres, v looks round without moving the cursor, Tab goes to the next of the company still to act, t shows every foe's reach, e edge scrolling, m the minimap, h hp bars under the units
  if (screen.view) {
    const cam = { '+': () => screen.zoomStep(1), '=': () => screen.zoomStep(1), '-': () => screen.zoomStep(-1), '_': () => screen.zoomStep(-1),
      '0': () => screen.fitView(), c: () => screen.centerView(), C: () => screen.centerView(), t: () => screen.toggleThreat(), T: () => screen.toggleThreat(),
      v: () => screen.toggleSurvey && screen.toggleSurvey(), V: () => screen.toggleSurvey && screen.toggleSurvey(), e: () => screen.toggleEdge(), E: () => screen.toggleEdge(), m: () => screen.toggleMinimap && screen.toggleMinimap(), M: () => screen.toggleMinimap && screen.toggleMinimap(), h: () => screen.toggleHpBars && screen.toggleHpBars(), H: () => screen.toggleHpBars && screen.toggleHpBars(), Tab: () => screen.nextUnit(e.shiftKey ? -1 : 1) }[e.key];
    if (e.shiftKey && KEYS[e.key] && e.key.startsWith('Arrow')) { screen.panView(...KEYS[e.key]); e.preventDefault(); return; }
    if (cam) { cam(); e.preventDefault(); return; }
  }
  if (KEYS[e.key]) {
    e.preventDefault();
    // the cursor and the menus repeat on the game's own clock, not the system's (a half-second wait before the first
    // repeat on most machines): a step at once, then after 170 ms a step every 55 ms (the interface pass, Dec 16).
    // Screens that walk a figure (screen.release) keep the keys as they were
    if (!screen.release) { if (e.repeat) return; held = { key: e.key, d: KEYS[e.key], next: performance.now() + REPEAT[0], screen }; }
    screen.move(...KEYS[e.key]);
  }
  else if (CONFIRM.includes(e.key)) { if (!e.repeat) screen.confirm(); screen.hold && screen.hold(true); e.preventDefault(); }
  else if (['x', 'X', 'Escape', 'Backspace'].includes(e.key)) { screen.cancel(); e.preventDefault(); }
  else if (e.key === 'f' || e.key === 'F') { screen.cycleSpeed && screen.cycleSpeed(); }      // battle animation: normal, fast, instant
  else if (e.key === 'r' || e.key === 'R') { screen.replay && screen.replay(); }              // watch the last action again
  else if (e.key === 'm' || e.key === 'M') { sfx.unlock(); sfx.toggle(); }                    // sound on and off
  else if (e.key === 'n' || e.key === 'N') { sfx.unlock(); music.toggle(); }                  // music on and off
});
addEventListener('keyup', (e) => {
  if (held && held.key === e.key) held = null;
  if (KEYS[e.key] && screen.release) screen.release(...KEYS[e.key]);
  if (CONFIRM.includes(e.key) && screen.hold) screen.hold(false);
});
// Pointers: mouse, pen and touch alike. Off the battlefield a press acts at once, as it always has. On it, a press is
// only a tap if it neither travelled nor met a second finger (stage/gesture.js): a drag pans the camera, two fingers
// pinch-zoom it, the wheel zooms about the mouse, and none of these can select, move or strike.
const toScreen = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 320, ((e.clientY - r.top) / r.height) * 180]; };
function tapAt(x, y, button) {
  if (button === 2) { screen.cancel(); return; }
  if (screen.pointMenu && screen.pointMenu(x, y)) { screen.confirm(); return; }
  screen.point && screen.point(x, y);
  if (screen.click && screen.click()) return;
  screen.confirm();
}
const gest = new Gestures({
  tap: (x, y, b) => { if (screen.view) tapAt(x, y, b); },
  pan: (dx, dy) => { if (screen.view) screen.view.panBy(dx, dy); },
  pinch: (x, y, f) => { if (screen.view) screen.view.zoomAt(x, y, f, true); },
  hover: (x, y) => { screen.point && screen.point(x, y); },
}, () => 5 * 320 / cv.getBoundingClientRect().width); // five CSS pixels of wander still counts as a tap
cv.addEventListener('pointerdown', (e) => {
  if (godPanel) return; // the god panel is worked from the keys
  sfx.unlock(); screen.hold && screen.hold(true); // a held button hurries a performance along
  const [x, y] = toScreen(e);
  if (!screen.view) { tapAt(x, y, e.button); return; }
  if (e.pointerType !== 'mouse') screen.hover && screen.hover(null); // a finger doesn't rest anywhere
  try { cv.setPointerCapture(e.pointerId); } catch {}
  gest.down(e.pointerId, x, y, e.button);
});
cv.addEventListener('pointermove', (e) => {
  const [x, y] = toScreen(e);
  if (!screen.view) { screen.point && screen.point(x, y); return; }
  if (e.pointerType === 'mouse' && screen.hover) screen.hover(x, y);
  gest.move(e.pointerId, x, y);
});
cv.addEventListener('pointerup', (e) => { screen.hold && screen.hold(false); if (screen.view) gest.up(e.pointerId, ...toScreen(e)); });
cv.addEventListener('pointercancel', (e) => { screen.hold && screen.hold(false); gest.cancel(e.pointerId); });
cv.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && screen.hover) screen.hover(null); });
cv.addEventListener('wheel', (e) => {
  e.preventDefault(); // the page itself never scrolls or zooms under the game
  if (!screen.view || godPanel) return;
  const [x, y] = toScreen(e), w = wheelIntent(e);
  if (w.zoom) screen.view.zoomAt(x, y, w.zoom, e.ctrlKey); else screen.view.panBy(...w.pan);
}, { passive: false });
cv.addEventListener('contextmenu', (e) => e.preventDefault());

// ---------------------------------------------------------------- the music (stage/music.js)
// What plays is decided by what is on screen: home in Hollowmarch, the road on the map, the fire at camp, the battle in a
// battle (its brass on the company's turn, its drone on the enemy's), bells under the ground. Each milestone of Act I
// adds a voice to home and the road. Screens that are a pause (the muster, the shop, the company, a black interlude)
// keep whatever was playing.
let stung = null;
function scoreFor(s) {
  const st = stageOf(save.flags || {}), grown = { v1: st >= 1, v2: st >= 2, v3: st >= 3 };
  if (s === title || s.modes || s instanceof EndCard) return ['camp', {}]; // the end card: the home tune on a lone harp
  if (s.B) {
    if (s.B.over) { if (stung !== s.B) { stung = s.B; music.sting(s.B.over === 'blue' ? 'victory' : 'defeat'); } return null; }
    return ['battle', { player: s.B.side === 'blue', enemy: s.B.side !== 'blue' }];
  }
  if (s.room && s.room.id === 'spring') return ['home', { v1: true, v2: true, v3: true }]; // home, the next spring
  if (s.room) return s.room.id === 'hollowmarch' ? [st >= 3 ? 'night' : 'home', grown] : ['city', {}];
  if (s.seat) return ['camp', {}];
  if (s.fog) return ['road', grown];
  return null;
}

// ---------------------------------------------------------------- the clock
let last = performance.now();
function frame(now) {
  const dt = Math.min(100, now - last); last = now;
  if (held) { if (held.screen !== screen || godPanel) held = null; else { if (now - held.next > 200) held.next = now; /* a stalled frame doesn't fling the cursor */ while (now >= held.next) { screen.move(...held.d); held.next += REPEAT[1]; } } }
  screen.update(dt);
  const sc = scoreFor(screen); if (sc) music.want(...sc);
  ctx.setTransform(BACK, 0, 0, BACK, 0, 0);
  screen.draw(ctx, now);
  drawGodMark(ctx);
  if (godPanel) godPanel.draw(ctx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.hollowmarch = { get screen() { return screen; }, set screen(v) { screen = v; }, exportRecordings, readRecords, readNotes, startPrologue, enterRoom, wickRoom, goDown, startChapter, siege, vale, HEAD_SEATS, HEAD_VIEW, startWorld, startBand, joryAmbush, company, save, writeSave, SAVE_KEY, camp, Campfire, CompanyView, music };
window.ready = true;
