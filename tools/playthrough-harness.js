// Playthrough harness (tools/playthrough.py injects it into the running game). Plays Act I like a curious player and logs what is read.
window.H = (() => {
  const G = window.hollowmarch;
  const log = []; let E = null, POLICY = null, P = null, SHOP = null;
  // a doctrine is a kind of player. policy: the AI the company plays with (null: rotate on retries); hold: turns it
  // keeps its ground before advancing; talk: false strips every talk from the field; spare: the largest kill chance it
  // will accept against someone who could be talked down (null: any); tries: attempts before a chapter ends the
  // campaign (or a band is given up); force: diagnostic only, win anyway after the tries run out.
  let D = { name: 'curious', policy: null, hold: 0, talk: true, spare: null, tries: 3, bandTries: 3, force: true, seed: 1, mode: 'casual' };
  let failed = null, firstPromotable = null;
  const hashOf = (s) => { let k = 7; for (const ch of String(s)) k = (k * 31 + ch.charCodeAt(0)) >>> 0; return k; };
  const S = () => G.screen;
  const seenTalk = new WeakSet();
  let segment = 'boot';
  const ev = (type, data = {}) => log.push({ seg: segment, steps: G.save.steps || 0, stage: stageOf(), type, ...data });
  const stageOf = () => { const f = G.save.flags || {}; return f.crownfall ? 3 : f.greywater ? 2 : f.smoke ? 1 : 0; };
  const kind = (s) => s.ending !== undefined && s.done ? 'end' : s.options && s.field ? 'choice' : s.B ? 'battle' : s.picks ? 'muster' : s.room ? 'interior' : s.seat ? 'camp' : s.fog ? 'world' : s.wares ? 'shop' : s.items ? 'title' : 'interlude';

  // ---- highlights (campaign.py --shots): the screen as a player would see it at the moments that matter. Off unless
  // the doctrine asks (D.shots), so ordinary sims are untouched. Each is { label, tag, seg, png } (a data URL, 320x180).
  const shots = []; let Dlg = null;
  const artActs = {}; // every action taken by one of the promoted six, by art and kind ('sanctuary:heal')
  const arts = {}; // the company's arts used (engine.js ARTS): rally, mark, breach, and the extra heals of sanctuary
  let snapshot = null; // the save as it stood when D.snapshot's battle first began (tools/experiment.py replays from it)
  const HIGHLIGHT = /Received:|into the packs|coin, from|lost for good|buried/; // items, coin, the dead: not the routine experience lines
  function sync(s) { // the battle is played in the engine alone: put the stage's figures where the engine has them
    if (!s.S || !s.B) return;
    for (const u of s.B.units) { const a = s.S.actor(u.id); a.x = u.x * (s.T || 16); a.y = u.y * (s.T || 16); a.hp = u.hp; a.fade = u.dead ? 1 : 0; a.flash = 0; a.walk = 0; a.rest(); }
  }
  function snap(label, tag, overlay = null) {
    if (!D.shots) return;
    const cv = document.getElementById('screen'), cx = cv.getContext('2d'), s = S(), now = performance.now();
    try { sync(s); s.draw(cx, now); if (overlay) overlay.draw(cx, now); } catch (e) { ev('shot-error', { label, error: String(e) }); return; }
    shots.push({ label, tag, seg: segment, steps: G.save.steps || 0, png: cv.toDataURL('image/png') });
  }
  const panel = (page) => { if (!Dlg) return null; const d = new Dlg([page], { dim: 0.2 }); d.t = 1e6; return d; };

  function recordTalk(d, where) {
    if (!d || seenTalk.has(d)) return; seenTalk.add(d);
    const pages = d.pages.map((p) => ({ who: p.who, text: p.lines.join(' ') }));
    // who is dead as this is said: tools/invariants.py checks that the fallen don't speak after (DIRECTION.md, the fourth pass)
    const gone = Object.entries(G.save.roster || {}).filter(([, r]) => r && r.fallen).map(([n]) => n);
    const sv = G.save, holds = (id) => (sv.packs || []).some((i) => i.id === id) || Object.values(sv.roster || {}).some((r) => (r.items || []).some((i) => (i.id || i) === id));
    if (pages.length) ev('talk', { where, pages, gone, regalia: ['crown', 'sceptre', 'ring'].filter(holds) });
  }
  function drainTalk(s, where) {
    let n = 0;
    let first = true;
    while (s.talk && !s.talk.done && n++ < 2000) {
      recordTalk(s.talk, where); s.talk.t = 1e9;
      const pg = s.talk.page;
      if (D.shots && pg && (pg.joined || pg.promotion || (pg.lines && HIGHLIGHT.test(pg.lines.join(' '))) || (first && kind(s) === 'camp' && pg.who)))
        snap(pg.joined ? `${pg.joined.name} joins` : pg.promotion ? `${pg.promotion.name} promoted` : (pg.lines || []).join(' ').slice(0, 70), pg.joined ? 'join' : kind(s) === 'camp' ? 'camp' : 'reward');
      first = false;
      s.confirm(); if (G.screen !== s) return;
    }
  }
  // menu choice policy: regexes tried in order against item labels
  let PREF = [];
  function choose(m) {
    const labels = m.items.map((x) => x[0]);
    let k = -1;
    for (const re of PREF) { k = labels.findIndex((l) => re.test(l)); if (k >= 0) break; }
    if (k < 0) k = labels.length - 1; // the cautious default: not yet / keep walking / slip away
    ev('menu', { title: m.title, options: labels, chose: labels[k] });
    m.i = k;
  }

  function autoBattle(s) {
    const B = s.B;
    recordTalk(s.talk, 'battle-intro'); s.talk = null; s.after = null;
    const name = s.ch.id || s.ch.goal?.slice(0, 40);
    const notes = [];
    const rule = s.rule.bind(s);
    s.rule = (evs) => { for (const e of evs) { if (e.type === 'visit') notes.push(['visit', `${e.title}. ${e.text}`]); if (e.type === 'talk') notes.push(['talk', (e.lines || []).map((l) => l.join(': ')).join(' / ')]); if (e.type === 'raze') notes.push(['raze', e.title]); if (e.type === 'shift' && e.note) notes.push(['shift', e.note]); if (e.type === 'arrive' && e.note) notes.push(['arrive', e.note]); } return rule(evs); };
    let n = 0; const blue0 = B.units.filter((u) => u.side === 'blue' && u.tag !== 'folk').map((u) => u.name || u.cls);
    const tries = (autoBattle.tries[name] = (autoBattle.tries[name] || 0) + 1);
    const breaks = [];
    // the matchup as the battle opens (the progression curve, docs/TACTICS_III.md): the share of a foe's health one of the company's
    // attacks takes off on open ground, on average over every pairing, and the same the other way; and each side's mean numbers
    const matchup = (() => {
      const fighters = (side) => B.units.filter((u) => !u.dead && u.side === side && u.tag !== 'folk' && !u.stone && !E.weaponOf(u).heal && E.weaponOf(u).mt > 0);
      const blow = (as, ds) => { let t = 0, n = 0; for (const a of as) for (const d of ds) { const f = E.forecastAt(B, a, '.', d, '.', E.weaponOf(a).rng[0]).A; t += Math.min(1, (f.dmg * f.n * f.hit) / 100 / d.maxhp); n++; } return n ? +(t / n).toFixed(3) : null; };
      const mean = (us, f) => (us.length ? +(us.reduce((n, u) => n + f(u), 0) / us.length).toFixed(1) : null);
      const side = (us) => ({ n: us.length, level: mean(us, (u) => u.level || 1), hp: mean(us, (u) => u.maxhp), atk: mean(us, (u) => (E.weaponOf(u).magic ? u.mag : u.str) + E.weaponOf(u).mt), def: mean(us, (u) => u.def), res: mean(us, (u) => u.res), spd: mean(us, (u) => u.spd), mov: mean(us, (u) => u.mov), tier2: mean(us, (u) => (E.CLASSES[u.cls].tier ? 1 : 0)) });
      const bl = fighters('blue'), rd = fighters('red');
      return { blue: side(bl), red: side(rd), dealt: blow(bl, rd), taken: blow(rd, bl) };
    })();
    if (D.snapshot === name && tries === 1) snapshot = JSON.parse(JSON.stringify(G.save));
    // the prologue is Garran's night, not the company's: every kind of player plays it the same way, until it is won
    const pro = name === 'prologue', pol = (!pro && D.policy) || ['tactician', 'aggressive', 'cautious'][(tries - 1) % 3];
    const band = String(name).startsWith('band:'), cap = pro ? Infinity : band ? D.bandTries : D.tries, hold = pro ? 0 : D.hold, spare = pro ? null : D.spare;
    B.rng = E.makeRng((D.seed * 7919 + tries * 104729 + hashOf(name)) >>> 0); // a new attempt is a new battle
    if (!D.talk) for (const u of B.units) if (u.side === 'red') delete u.talk;
    for (const u of B.units) u._stay = !!u.stay;
    if (tries > cap) {
      if (D.force) { B.over = 'blue'; B.reason = 'forced-by-harness'; }
      else if (band) { B.over = 'red'; B.reason = 'given-up'; const id = name.slice(5); G.save.bands[id].rest = 9999; ev('band-avoided', { name }); }
      else { failed = name; ev('campaign-failed', { name, attempts: tries - 1 }); return; }
    }
    const kills = { red: 0 }; let acts = 0, bossFell = null;
    // Milestone 1.5 telemetry: the company and its means as the battle opens, then who acts, with what, and to what effect
    const lvOf = (u) => (u.level || 1) + (E.CLASSES[u.cls].tier ? E.LEVEL.tier : 0); // a promoted 1 counts as 21
    const tel = { start: { coin: G.save.coin || 0, packs: (G.save.packs || []).length, stores: G.save.stores || 0,
        roster: B.units.filter((u) => u.side === 'blue' && u.name && !u.guest && u.tag !== 'folk').map((u) => [u.name, u.cls, lvOf(u)]) },
      acts: {}, waits: 0, attacks: 0, weapons: {}, dmg: {}, dmgCls: {}, kills: {}, killsCls: {}, killsEP: {}, actsCls: {}, combatsCls: {}, xpCls: {}, fielded: {}, downCls: {}, heals: 0, visits: 0, trades: 0 };
    const title = `${String(name).replace('band:', 'band ')}${tries > 1 ? ` (attempt ${tries})` : ''}`;
    snap(`${title}: the field`, 'battle');
    let midTurn = 0; const midShots = [];
    while (!B.over && n++ < 20000) {
      // holding: everyone keeps their post for the first turns, except whoever the player has sent on an errand (engine.js errandOf)
      const sent = (u) => (D.errands || !!B.escort) && !!E.errandOf(B, u); // in an escort, the Folk and the wayfinder always go
      if (B.side === 'blue') for (const u of B.units) if (u.side === 'blue') u.stay = u._stay || (B.turn <= hold && !B.escort && B.timeWin !== 'red' && !sent(u)); // nobody holds a post in an escort (the post is the Folk) or a race against the clock (the Throne Below)
      if (D.shots && tries === 1 && B.side === 'blue' && B.turn !== midTurn) { /* the user: each chapter in the middle. Shot every turn; the middle one is kept */
        midTurn = B.turn; const mine = B.units.filter((u) => u.side === 'blue' && !u.dead);
        if (mine.length && s.view) { const cx = mine.reduce((n, u) => n + u.x, 0) / mine.length, cy = mine.reduce((n, u) => n + u.y, 0) / mine.length; s.cursor = [Math.round(cx), Math.round(cy)]; s.view.centerOn(cx * (s.T || 16) + s.x0 + (s.T || 16) / 2, cy * (s.T || 16) + s.y0 + (s.T || 16) / 2, true); }
        const k = shots.length; snap(`${title}: turn ${B.turn}`, 'mid'); if (shots.length > k) midShots.push(shots.pop()); }
      if (D.carry !== false && B.side === 'blue' && B.escort && B.escort.carry && carryEscort(B)) tel.carries = (tel.carries || 0) + 1; /* Phase 3 audit: a player lifts Oswin onto a horse */
      if (D.trade && B.side === 'blue') for (const u of B.units) if (u.side === 'blue' && !u.dead && !u.moved && !(u._traded === B.turn)) { /* M1.5 --trade: the bot passes spare weapons and vulneraries before it moves (engine.js tradePlan) */
        const t = E.tradePlan(B, u); u._traded = B.turn; if (t) { E.runCommand(B, { t }); tel.trades++; } }
      let a = E.aiAction(B, B.side === 'blue' ? { ...E.POLICIES[pol], errands: !!D.errands } : s.policy); // errands: sends whoever the goal names (engine.js errandOf)
      if (a && spare != null && B.side === 'blue' && a.kind === 'attack' && B.units[a.target].talk && B.units.some((v) => !v.dead && v.side === 'blue' && v.name === B.units[a.target].talk.by) && killChance(B, a) > spare) a = { ...a, kind: 'wait' }; // hold back, if the one it would listen to is here to talk
      if (a && B.side === 'blue') acts++; // one of the player's own moves: a decision
      if (a && B.side === 'blue' && B.units[a.uid]) { const u = B.units[a.uid], k = u.name || u.cls; tel.acts[k] = (tel.acts[k] || 0) + 1; { const c = E.baseClass(u.cls); tel.actsCls[c] = (tel.actsCls[c] || 0) + 1; }
        if (a.kind === 'wait') tel.waits++;
        if (a.kind === 'attack') { tel.attacks++; const it = u.items[a.weapon != null ? a.weapon : u.eq]; const id = it ? it.id : 'bare'; tel.weapons[id] = (tel.weapons[id] || 0) + 1; } }
      if (a && a.kind === 'attack' && B.units[a.target]) { const u = B.side === 'blue' ? B.units[a.uid] : B.units[a.target]; /* a combat the company was in, either phase */ if (u && u.side === 'blue') { const c = E.baseClass(u.cls); tel.combatsCls[c] = (tel.combatsCls[c] || 0) + 1; } }
      const evs = a ? E.apply(B, a) : E.endPhase(B);
      for (const e of evs) {
        const src = e.src != null ? B.units[e.src] : null;
        if (e.type === 'strike' && e.hit && src && src.side === 'blue') { const k = src.name || src.cls, c = E.baseClass(src.cls); tel.dmg[k] = (tel.dmg[k] || 0) + e.dmg; tel.dmgCls[c] = (tel.dmgCls[c] || 0) + e.dmg; }
        if (e.type === 'die' && B.units[e.uid].side === 'red' && a) { const u = B.side === 'blue' ? B.units[a.uid] : a.target != null ? B.units[a.target] : null; /* a counter's kill goes to whoever was struck */ if (u && u.side === 'blue') { const k = u.name || u.cls, c = E.baseClass(u.cls); tel.kills[k] = (tel.kills[k] || 0) + 1; tel.killsCls[c] = (tel.killsCls[c] || 0) + 1; if (B.side !== 'blue') tel.killsEP[c] = (tel.killsEP[c] || 0) + 1; /* an enemy-phase kill: a counter */ } }
        if (e.type === 'heal' && a && B.side === 'blue') tel.heals++;
        if (e.type === 'xp' && B.units[e.uid] && B.units[e.uid].side === 'blue') { const c = E.baseClass(B.units[e.uid].cls); tel.xpCls[c] = (tel.xpCls[c] || 0) + e.amt; }
        if (e.type === 'visit') tel.visits++;
      }
      for (const e of evs) if (e.type === 'break' && B.units[e.uid].side === 'blue') breaks.push([B.units[e.uid].name || B.units[e.uid].cls, e.item, e.next]); // weapons worn out (engine.js wear)
      if (a && B.side === 'blue' && E.artOf(B.units[a.uid])) { const k = `${E.artOf(B.units[a.uid])}:${a.kind}`; artActs[k] = (artActs[k] || 0) + 1; } // what the promoted six actually do
      for (const e of evs) { const k = e.type === 'heal' && e.by === 'sanctuary' ? 'sanctuary' : ['rally', 'mark', 'breach', 'pull', 'horn'].includes(e.type) ? e.type : null; if (k) arts[k] = (arts[k] || 0) + 1; }
      for (const e of evs) if (e.type === 'die' && B.units[e.uid].side === 'red') { kills.red++; if (B.units[e.uid].boss) { bossFell = { phase: B.side, turn: B.turn, by: a ? (B.units[a.uid] || {}).name || null : null }; snap(`${title}: ${B.units[e.uid].name || 'their captain'} falls, turn ${B.turn}${bossFell.by ? `, to ${bossFell.by}` : ''}`, 'boss'); } }
      if (D.shots) for (const e of evs) {
        const u = B.units[e.uid];
        if (e.type === 'die' && u && u.side === 'blue') snap(`${title}: ${u.name || E.CLASSES[u.cls].name} falls, turn ${B.turn}`, 'fall');
        if (e.type === 'talk') snap(`${title}: ${(B.units[e.dst] || {}).name || 'a foe'} is talked down`, 'talk');
        if (e.type === 'level' && u && u.side === 'blue' && u.name) snap(`${title}: ${u.name} reaches level ${e.level}`, 'level', panel({ levelup: { name: u.name, cls: u.cls, look: u.look, level: e.level,
          stats: { ...Object.fromEntries(E.STATS.map((k) => [k, u[k]])), hp: u.maxhp }, gains: e.gains } }));
      }
      s.rule(evs);
    }
    if (midShots.length) shots.push(midShots[Math.floor((midShots.length - 1) / 2)]); /* the middle of the battle as it went */
    const blue = B.units.filter((u) => u.side === 'blue' && u.tag !== 'folk'), red = B.units.filter((u) => u.side === 'red');
    for (const u of blue) { const c = E.baseClass(u.cls); tel.fielded[c] = (tel.fielded[c] || 0) + 1; if (u.dead) tel.downCls[c] = (tel.downCls[c] || 0) + 1; } /* Phase 3: who is deployed, and who falls, by class */
    ev('battle', { name, attempt: tries, policy: pol, goal: s.ch.goal, result: B.over, reason: B.reason, turns: B.turn, limit: B.R.turnLimit,
      blueStart: blue0.length, blueDown: blue.filter((u) => u.dead).map((u) => u.name || u.cls), redTotal: red.length, redDown: red.filter((u) => u.dead).length,
      lowHp: blue.filter((u) => !u.dead && u.hp * 3 <= u.maxhp).map((u) => u.name || u.cls), notes, redKilled: kills.red,
      talked: notes.filter(([k]) => k === 'talk').length, blueActs: acts, tel, blueNames: blue0, bossFell, matchup, breaks, coin: G.save.coin || 0,
      levels: Object.fromEntries(blue.filter((u) => u.name).map((u) => [u.name.split(' ').slice(-1)[0], u.level])), // as the battle ends
      // the company as a whole as the battle ends (recovery, the death spiral): who has joined, who is gone for good, and the levels of the living
      roster: (() => { const R = G.save.roster || {}, live = Object.entries(R).filter(([, r]) => r && !r.fallen && r.level); return { alive: live.length, fallen: Object.values(R).filter((r) => r && r.fallen).length, levels: live.reduce((n, [, r]) => n + (r.level || 1) + (r.cls ? 4 : 0), 0) }; })() });
    s.finish(); s.update(5000); // the victory banner, then the closing lines
    if (s.talk) s.talk.t = 1e9; // the closing line, typed out
    snap(`${title}: ${B.over === 'blue' ? 'won' : 'lost'} (${B.reason}), turn ${B.turn}`, B.over === 'blue' ? 'won' : 'lost');
    drainTalk(s, 'battle-end');
  }

  autoBattle.tries = {};
  function killChance(B, a) {
    const u = B.units[a.uid], t = B.units[a.target], w = B.M.w, ux = u.x, uy = u.y, eq = u.eq;
    u.x = a.to % w; u.y = (a.to / w) | 0; if (a.weapon != null) u.eq = a.weapon;
    const k = E.odds(B, E.forecast(B, u, u.x, u.y, t), u.hp, t.hp).kill;
    u.x = ux; u.y = uy; u.eq = eq; return k;
  }
  function doInterior(s) {
    drainTalk(s, 'interior');
    const passes = 3;
    // whatever ends the room (Hollowmarch's hearing: the bell rings, and the company goes) is talked to last
    const all = () => { const xs = [...s.npcs, ...s.room.things]; return [...xs.filter((it) => !(it.ends && it.ends(s.ctx))), ...xs.filter((it) => it.ends && it.ends(s.ctx))]; };
    for (let p = 0; p < passes; p++) {
      for (const it of all()) {
        if (G.screen !== s) return;
        if (it.when && !it.when(s.ctx)) continue;
        if (!it.lines) continue;
        const lines = s.news ? s.news(it) : it.lines(s.ctx).filter(Boolean); // as a player would see it: only what is new
        if (lines.stale) continue;
        const key = it.id + '#' + JSON.stringify(lines).length;
        if (doInterior.seen.has(key)) continue; doInterior.seen.add(key);
        s.say(lines, () => { if (it.after) it.after(s.ctx, s); });
        drainTalk(s, 'interior:' + it.id);
        // a menu the thing opens (the pedlar's map, the moneychanger): answered only if the doctrine names an answer,
        // so a run that does not ask for it leaves the room as it always did
        if (G.screen === s && s.menu && !s.talk) { const labels = s.menu.items.map((x) => x[0]), want = PREF.find((re) => labels.some((l) => re.test(l)));
          if (want) { choose(s.menu); s.confirm(); drainTalk(s, 'interior:' + it.id); } }
      }
    }
    if (G.screen === s) s.leave();
    if (G.screen === s && s.menu) { s.menu.i = 0; s.confirm(); drainTalk(s, 'interior:farewell'); } // the last night's gate: take the road
  }
  doInterior.seen = new Set();

  /** resolve whatever is on screen until the company stands idle on the map */
  function settle() {
    for (let guard = 0; guard < 500; guard++) {
      if (failed) return 'failed';
      const s = S(), k = kind(s);
      if (k === 'world') {
        if (s.mapOpen) { s.mapOpen = false; continue; }
        if (s.walk) { s.update(1000); continue; }
        if (s.talk) { drainTalk(s, 'world'); continue; }
        if (s.menu) { choose(s.menu); s.confirm(); continue; }
        if (!firstPromotable && G.company().some((sp) => P.canPromote(G.save, sp.name, sp.cls).ok)) { firstPromotable = { steps: G.save.steps, stage: stageOf(), won: (G.save.chron || {}).wins, who: G.company().filter((sp) => P.canPromote(G.save, sp.name, sp.cls).ok).map((sp) => sp.name) }; ev('promotable', firstPromotable); }
        if (D.promote !== false) promoteReady(); // a player looks at the company screen when the badge shows
        kitUp(); arm();
        return 'idle';
      }
      if (k === 'battle') { autoBattle(s); continue; }
      if (k === 'muster') { ev('muster', { cap: s.cap, people: s.people.length, went: [...s.picks] }); snap(`${s.title || 'who goes'}: ${s.picks.size} of ${s.people.length}`, 'muster'); s.march(); continue; } // keeps the last choice (muster.js)
      if (k === 'camp') { drainTalk(s, 'camp'); continue; }
      if (k === 'choice') { // a landing-style choice (the descent's stairs, Jory on the road home): the doctrine's preference, else the first
        if (s.talk) { drainTalk(s, 'choice'); continue; }
        const labels = s.options().map((o) => o[0]); let i = -1;
        for (const re of PREF) { i = labels.findIndex((l) => re.test(l)); if (i >= 0) break; }
        s.i = Math.max(0, i); ev('menu', { title: s.title, options: labels, chose: labels[s.i] }); s.confirm(); continue;
      }
      if (s.cards && s.next) { ev('afterwards', { cards: s.cards.map((c) => [c.title, c.fell || null, c.text]) }); while (G.screen === s) { s.update(1); s.confirm(); } continue; } // afterwards.js
      if (k === 'end') { ev('end', { ending: (G.save.flags || {}).ending }); return 'ended'; } // the end card: the game is over
      if (k === 'interior') { doInterior(s); continue; }
      if (k === 'shop') { // looks at the wall; buys a pavise before Greywater if it can (the tenth pass's one purchase)
        const has = (id) => (G.save.packs || []).some((i) => i.id === id) || Object.values(G.save.roster || {}).some((r) => (r.items || []).some((i) => i.id === id));
        const w = s.wares().find((x) => x.id === 'pavise');
        if (w && !has('pavise') && (G.save.coin || 0) >= w.price) { G.save.coin -= w.price; P.stow(G.save, 'pavise'); ev('buy', { id: 'pavise', coin: G.save.coin }); }
        ev('shop', { coin: G.save.coin }); s.talk = null; s.cancel(); continue;
      }
      if (k === 'interlude' || k === 'title') { s.update && s.update(5000); s.confirm(); continue; }
    }
    return 'stuck';
  }

  /** walk to (tx, ty) by the shortest open way, one step at a time, settling whatever happens on the road */
  function walkTo(tx, ty, maxSteps = 400) {
    let taken = 0;
    for (let tries = 0; tries < 60; tries++) {
      if (settle() !== 'idle') return 'stuck';
      const w = S();
      if (w.wren.x === tx && w.wren.y === ty) return 'arrived';
      const path = bfs(w, tx, ty); if (!path) { ev('blocked', { to: [tx, ty], at: [w.wren.x, w.wren.y] }); return 'blocked'; }
      for (const [nx, ny] of path) {
        const s = S(); if (kind(s) !== 'world' || s.talk || s.menu) break;
        if (!s.tryStep(nx - s.wren.x, ny - s.wren.y)) break;
        s.update(1000); taken++;
        if (taken > maxSteps) return 'far';
        const t = S(); if (kind(t) !== 'world' || t.talk || t.menu) break;
      }
    }
    settle();
    const w = S(); return w.wren && w.wren.x === tx && w.wren.y === ty ? 'arrived' : 'gave-up';
  }
  function bfs(w, tx, ty) {
    const WW = 56, WH = 40, k = (x, y) => y * WW + x, prev = new Map([[k(w.wren.x, w.wren.y), -1]]), q = [[w.wren.x, w.wren.y]];
    const D = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    // a band slipped away from is walked round, the way a player would: keep a tile clear of it (not of the goal)
    const shy = Object.values(w.state.bands || {}).filter((b) => b && b.wary && !b.gone && !b.beaten && !b.peace && b.x != null);
    const near = (x, y) => !(x === tx && y === ty) && shy.some((b) => Math.abs(b.x - x) + Math.abs(b.y - y) <= 1);
    while (q.length) {
      const [x, y] = q.shift(); if (x === tx && y === ty) break;
      for (const [dx, dy] of D) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= WW || ny >= WH || prev.has(k(nx, ny)) || !w.open(nx, ny) || near(nx, ny)) continue; prev.set(k(nx, ny), k(x, y)); q.push([nx, ny]); }
    }
    if (!prev.has(k(tx, ty))) return null;
    const out = []; for (let c = k(tx, ty); c !== k(w.wren.x, w.wren.y); c = prev.get(c)) out.unshift([c % WW, (c / WW) | 0]);
    return out;
  }
  /** make camp, as many times as there is something to say (or n times) */
  function camp(n = 99) {
    let heard = 0;
    while (heard < n && G.camp.waiting() > 0) { G.camp.run(); settle(); heard++; }
    ev('camp', { heard, left: G.camp.waiting() });
    return heard;
  }
  /** the march's own menu at a battle place */
  function marchIn(tx, ty, pref) { PREF = pref; const r = walkTo(tx, ty); return r; }

  /** what a player does at the company screen: pin an insignia on whoever is ready, the captain first */
  function promoteReady() {
    const six = ['Wren', 'Sir Garran Vale', 'Maud Fenner', 'Brother Ansel', 'Tamsin Hale', 'Corlis'], out = [];
    const lv = (n) => ((G.save.roster || {})[n] || {}).level || 0;
    const order = [...six, ...G.company().map((s) => s.name).filter((n) => n && !six.includes(n)).sort((a, b) => lv(b) - lv(a))];
    for (const name of order) {
      const sp = G.company().find((s) => s.name === name); if (!sp || sp.guest) continue;
      if (!P.canPromote(G.save, name, sp.cls).ok) continue;
      // which branch: a player's taste, which the seed stands in for (D.branch: 'first' | 'second' | 'seed')
      const ranks = P.ranksFor(G.save, name, sp.cls), pick = D.branch === 'first' ? 0 : D.branch === 'second' ? 1 : (D.seed + order.indexOf(name)) % 2;
      const to = P.promote(G.save, name, sp.cls, (sp.items || []).map((it) => (typeof it === 'object' ? it : { id: it, uses: null })), ranks[Math.min(pick, ranks.length - 1)]);
      if (to) { out.push([name, to]); ev('promote', { name, to });
        const st = (cls) => Object.fromEntries(E.STATS.map((k) => [k, E.CLASSES[cls][k] + ((sp.boost || {})[k] || 0)]));
        snap(`${name} promoted: ${E.CLASSES[to].name}`, 'promote', panel({ promotion: { name, look: sp.look, from: sp.cls, to, before: st(sp.cls), after: st(to) } })); }
    }
    return out;
  }
  /** a weapon's worth to its bearer, for choosing what to carry: damage it adds, less what its weight costs in speed */
  const worth = (sp, id) => { const w = E.WEAPONS[id]; if (!w || w.heal) return w && w.heal ? (w.pow || 10) : -1; if (w.eff || w.mercy) return -1; /* a slayer (or a mercy) is for its target, not for every blow */ const con = (E.CLASSES[sp.cls].con || 0) + (((E.PERSONAL[sp.name] || {}).base || {}).con || 0); return w.mt * (w.quick ? 1.8 : 1) + w.crit / 10 + (w.hit - 80) / 10 - Math.max(0, (w.wt || 0) - con) * 0.6; };
  const recOf = (sp) => (G.save.roster[sp.name] = G.save.roster[sp.name] || { level: sp.level || 1, xp: 0, gains: {} });
  const wexpOf = (sp) => recOf(sp).wexp || sp.wexp || E.startWexp(sp.cls, sp.level || 1, sp.items || []);
  const kitOf = (sp) => (recOf(sp).items || (sp.items || []).map((it) => (typeof it === 'object' ? { ...it } : { id: it, uses: E.fullUses(it) }))).map((it) => ({ ...it }));
  const setKit = (sp, kit) => { const r = recOf(sp); r.items = kit; r.issued = [...new Set([...(r.issued || []), ...(sp.items || []).map((i) => (typeof i === 'object' ? i.id : i))])]; };
  /** the best weapon sp carries of a kind it can use now */
  const bestHeld = (sp, kit, kind) => Math.max(-1, ...kit.filter((it) => E.WEAPONS[it.id] && E.WEAPONS[it.id].kind === kind && P.canWield(sp.cls, wexpOf(sp), it.id) && (it.uses == null || it.uses > 4)).map((it) => worth(sp, it.id)));
  /** give sp a weapon (from the packs, or bought): into a free slot, or in place of the worst weapon of that kind */
  function hand(sp, it) {
    const kit = kitOf(sp), w = E.WEAPONS[it.id];
    if (kit.length >= P.CARRY) {
      const worst = kit.map((x, k) => [x, k]).filter(([x]) => E.WEAPONS[x.id] && E.WEAPONS[x.id].kind === w.kind).sort((a, b) => worth(sp, a[0].id) - worth(sp, b[0].id))[0];
      if (!worst || worth(sp, worst[0].id) >= worth(sp, it.id)) return false;
      G.save.packs.push(kit.splice(worst[1], 1)[0]);
    }
    kit.unshift(it); setKit(sp, kit); return true; // the new weapon first: it is what they take up
  }
  /** what a player does between battles about weapons: hand out the packs' weapons to whoever gains most by them, and
   *  buy an upgrade or a replacement at whatever armoury the march has reached (Hob's wall; Cassiel; the capital) */
  /** in an escort the company may carry (Exile): lift him (engine.js carryPlan). Once a phase */
  function carryEscort(B) { const a = E.carryPlan(B); if (!a) return false; const u = B.units[a.uid]; E.runCommand(B, { a }); ev('carry', { name: u.name || u.cls, turn: B.turn }); return true; }
  function arm() {
    const sv = G.save, people = G.company().filter((sp) => sp.name && !sp.guest);
    for (let k = sv.packs.length - 1; k >= 0; k--) {
      const it = sv.packs[k], w = E.WEAPONS[it.id]; if (!w || it.id === 'bare') continue;
      if (w.eff) { // a slayer goes to the back of a kit with room, a spare the AI takes up against its target
        const sp = people.find((p) => P.canWield(p.cls, wexpOf(p), it.id) && kitOf(p).length < P.CARRY - 1 && !kitOf(p).some((x) => E.WEAPONS[x.id] && E.WEAPONS[x.id].eff));
        if (sp) { const kit = kitOf(sp); kit.push(sv.packs.splice(k, 1)[0]); setKit(sp, kit); ev('kit', { name: sp.name, id: it.id }); }
        continue;
      }
      const best = people.filter((sp) => P.canWield(sp.cls, wexpOf(sp), it.id)).map((sp) => [sp, worth(sp, it.id) - bestHeld(sp, kitOf(sp), w.kind)]).filter(([, g]) => g > 0.5).sort((a, b) => b[1] - a[1])[0];
      if (best && hand(best[0], sv.packs[k])) { sv.packs.splice(k, 1); ev('kit', { name: best[0].name, id: it.id }); }
    }
    if (D.shop === false) return;
    const f = sv.flags || {}, found = sv.found || {}, st = stageOf();
    const hob = st < 3 ? SHOP.WARES.filter((w) => w.at <= st && !w.one) : [], walls = [hob, /* Hob while the march is near home (Act I) */ ...(found.csIn ? [SHOP.ARMOURY.cassiel.wares] : []), ...(found.capitalIn ? [SHOP.ARMOURY.capital.wares] : [])];
    const wares = new Map(); for (const wall of walls) for (const w of wall) if (!wares.has(w.id) || wares.get(w.id).price > w.price) wares.set(w.id, w);
    const reserve = 400;
    // Phase 3: mend before buying. A weapon nobody sells (the Oathblade) as soon as it is below three-fifths; anything else
    // once a third or less is left. D.repair === false turns it off, for a matched comparison
    if (D.repair !== false && SHOP.repairCost) for (const sp of people) {
      const kit = kitOf(sp); let changed = false;
      for (const it of kit) {
        const cost = SHOP.repairCost(it), full = E.fullUses(it.id); if (!cost) continue;
        const unique = !SHOP.WARES.some((w) => w.id === it.id) && !Object.values(SHOP.ARMOURY).some((a) => a.wares.some((w) => w.id === it.id));
        if ((unique ? it.uses < full * 0.6 : it.uses * 3 <= full) && (sv.coin || 0) - cost >= reserve) { sv.coin -= cost; it.uses = full; changed = true; ev('repair', { name: sp.name, id: it.id, cost, coin: sv.coin }); }
      }
      if (changed) setKit(sp, kit);
    }
    for (const sp of people) {
      const kit = kitOf(sp), kinds = E.WIELD[sp.cls].filter((k) => k !== 'bare'), main = kinds[0];
      const now = bestHeld(sp, kit, main);
      const buy = [...wares.values()].filter((w) => E.WEAPONS[w.id] && E.WEAPONS[w.id].kind === main && !E.WEAPONS[w.id].eff && P.canWield(sp.cls, wexpOf(sp), w.id) && (sv.coin || 0) - w.price >= reserve)
        .sort((a, b) => worth(sp, b.id) - worth(sp, a.id))[0];
      if (buy && worth(sp, buy.id) > now + 0.5) { if (hand(sp, { id: buy.id, uses: E.fullUses(buy.id) })) { sv.coin -= buy.price; ev('buy', { name: sp.name, id: buy.id, coin: sv.coin }); } }
    }
    const ins = wares.get('insignia'), ready = people.some((sp) => !E.CLASSES[sp.cls].tier && (recOf(sp).level || 1) >= P.PROMOTE_LEVEL) && !sv.packs.some((p) => p.id === 'insignia');
    if (ins && ready && (sv.coin || 0) - ins.price >= reserve) { sv.coin -= ins.price; sv.packs.push({ id: 'insignia', uses: null }); ev('buy', { id: 'insignia', coin: sv.coin }); }
    // Phase 3: boosters are the late sink. Only out of a surplus (400 kept back, as for weapons), one a visit, to the highest-level
    // person least boosted so far: magic for those who cast, speed or strength for the rest. D.boost === false turns it off
    if (D.boost !== false && P.useBooster) {
      const surplus = 400, /* the weapons' own reserve: at 1,500 the bot never reached a booster (p3b) */ best = people.map((sp) => [sp, recOf(sp)]).sort((a, b) => Object.keys(a[1].boosted || {}).length - Object.keys(b[1].boosted || {}).length || (b[1].level || 1) - (a[1].level || 1))[0];
      if (best) {
        const [sp] = best, magic = E.WIELD[sp.cls].some((k) => /tome|anima|light|staff|magic/.test(k)), want = magic ? ['starwort', 'hareleaf'] : ['hareleaf', 'oxgall', 'oakbark'];
        const b = want.map((id) => wares.get(id)).find((w) => w && (sv.coin || 0) - w.price >= surplus);
        if (b) { sv.coin -= b.price; sv.packs.push({ id: b.id, uses: 1 }); P.useBooster(sv, sp.name, b.id); ev('boost', { name: sp.name, id: b.id, cost: b.price, coin: sv.coin }); }
      }
    }
  }
  /** what a player does with a new find: hand it to someone who can use it (the tenth pass's items with verbs) */
  function kitUp() {
    const WANT = { boathook: ['Sir Garran Vale', 'Tobin the Drover', 'Hollow Shield'], pavise: ['Wren', 'Maud Fenner', 'Sir Garran Vale'], horn: ['Wren', 'Brother Ansel', 'Maud Fenner'] }, sv = G.save;
    for (const [id, names] of Object.entries(WANT)) {
      const k = (sv.packs || []).findIndex((it) => it.id === id); if (k < 0) continue;
      for (const n of names) {
        const sp = G.company().find((x) => x.name === n); if (!sp) continue;
        const kit = (sp.items || []).map((it) => (typeof it === 'object' ? { ...it } : { id: it, uses: E.fullUses(it) }));
        if (kit.length >= P.CARRY || (E.WEAPONS[id] && !E.WIELD[sp.cls].includes(E.WEAPONS[id].kind))) continue;
        kit.push(sv.packs.splice(k, 1)[0]);
        const r = (sv.roster[n] = sv.roster[n] || { level: sp.level || 1, xp: 0, gains: {} });
        r.items = kit; r.issued = [...new Set([...(r.issued || []), ...(sp.items || []).map((i) => (typeof i === 'object' ? i.id : i))])];
        ev('kit', { name: n, id }); break;
      }
    }
  }
  async function init() {
    E = await import('/rules/engine.js');
    P = await import('/progress.js');
    Dlg = (await import('/dialogue.js')).Dialogue;
    POLICY = E.POLICIES.tactician;
    SHOP = await import('/shop.js');
    localStorage.clear();
    return 'ok';
  }
  function start() {
    segment = 'prologue';
    G.screen.confirm(); // title -> the choice of march
    if (S().modes) { S().i = Math.max(0, S().modes.findIndex((m) => m.id === (D.mode || 'casual'))); S().confirm(); } // -> prologue battle
    settle();
    return kind(S());
  }
  /** the campaign as it stands: what a strategy comparison reads */
  function metrics() {
    const sv = G.save, chron = sv.chron || {}, R = sv.roster || {};
    const core = ['Wren', 'Sir Garran Vale', 'Maud Fenner', 'Brother Ansel', ...(stageOf() >= 2 ? ['Tamsin Hale', 'Corlis'] : [])];
    const xpOf = (n) => (R[n] ? ((R[n].level || 1) - 1) * 100 + (R[n].xp || 0) : 0);
    const battles = log.filter((e) => e.type === 'battle');
    const carried = Object.values(R).flatMap((r) => (r.items || []).map((i) => i.id));
    const KEY = ['unsaid', 'saved', 'close', 'hew', 'guard', 'wheel', 'cards', 'cards-again', 'start', 'first', 'street', 'forty', 'jory', 'tolley', 'carrow', 'carrow-broken', 'ferrier', 'carts', 'carts-sent', 'dunmore', 'sluice', 'waited', 'odile', 'folds', 'veyr'];
    return {
      doctrine: D.name, seed: D.seed, failed, bonds: sv.bonds || {}, packs: (sv.packs || []).map((i) => i.id), arts: { ...arts }, artActs: { ...artActs }, completed: !!(sv.flags || {}).crownfall, act2: !!(sv.flags || {}).hollowwood, way: (sv.found || {}).hwWay || null, hw: (sv.found || {}).hw || null, b8: ((sv.bands || {}).b8 || {}).fate || null, cassiel: (sv.flags || {}).cassiel ? { ...((sv.found || {}).cs || {}), chain: (sv.found || {}).csChain || null, changed: (sv.found || {}).csChanged ?? null, watch: !!(sv.found || {}).csWatch, pell: !!(sv.found || {}).csPell, b9: ((sv.bands || {}).b9 || {}).fate || null, coinAfter: sv.coin } : null, avel: (sv.flags || {}).avel ? { ...((sv.found || {}).av || {}), lamps: (sv.found || {}).avLamps || null, cistern: !!(sv.found || {}).avCistern, truce: !!(sv.found || {}).avTruce, bar: !!(sv.found || {}).avBar, b11: ((sv.bands || {}).b11 || {}).fate || null, merrin: !!(sv.joined || {})['Master Merrin Lisle'] } : null, square: (sv.flags || {}).square ? { ...((sv.found || {}).square || {}) } : null, genealogist: (sv.flags || {}).genealogist ? { ...((sv.found || {}).genealogist || {}) } : null, city: !!(sv.flags || {}).citythatleft, processional: (sv.flags || {}).processional ? { ...((sv.found || {}).processional || {}) } : null, banners: !!(sv.flags || {}).beforethecrown, ending: (sv.flags || {}).ending || null, father: !!(sv.found || {}).father, shaft: (sv.flags || {}).shaft ? { ...((sv.found || {}).shaft || {}) } : null, record: Object.keys(sv.record || {}), garran: ((sv.roster || {})['Sir Garran Vale'] || {}).cls || null, throne: (sv.flags || {}).throne ? { ...((sv.found || {}).throne || {}), hour: !!(sv.found || {}).tbHour, survey: !!(sv.found || {}).tbSurvey, chapel: !!(sv.found || {}).tbChapel, leverage: sv.leverage || {}, tries: null } : null, exile: { lead: !!((sv.found || {}).leads || {}).thale, clues: Object.keys((sv.found || {}).thClues || {}), done: (sv.found || {}).exile || null, rope: !!(sv.found || {}).thRope, beacon: !!(sv.found || {}).thBeacon, mule: !!(sv.found || {}).thMule, b12: ((sv.bands || {}).b12 || {}).fate || null }, stage: stageOf(), steps: sv.steps,
      attempts: battles.length, won: battles.filter((b) => b.result === 'blue').length, lost: battles.filter((b) => b.result !== 'blue').length,
      forced: battles.filter((b) => b.reason === 'forced-by-harness').length,
      perBattle: Object.fromEntries(Object.entries(autoBattle.tries)),
      killed: Object.values(chron.kills || {}).reduce((a, b) => a + b, 0), talkedDown: battles.reduce((a, b) => a + (b.talked || 0), 0),
      casualties: battles.reduce((a, b) => a + b.blueDown.length, 0), casualtiesInWins: battles.filter((b) => b.result === 'blue').reduce((a, b) => a + b.blueDown.length, 0),
      xpCore: core.reduce((a, n) => a + xpOf(n), 0), levels: Object.fromEntries(core.map((n) => [n.split(' ').slice(-1)[0], (R[n] || {}).level || 1])),
      avgLevel: +(core.reduce((a, n) => a + ((R[n] || {}).level || 1), 0) / core.length).toFixed(2),
      promoted: Object.entries(R).filter(([, r]) => r.cls).map(([n, r]) => `${n}:${r.cls}`), firstPromotable,
      ranks: Object.fromEntries(Object.entries(R).filter(([, r]) => r.wexp).map(([n, r]) => [n, Object.entries(r.wexp).map(([k, v]) => `${k}${E.rankOfPoints(v)}`).join(' ')])), // Milestone 1: weapon ranks reached
      levels2: Object.fromEntries(Object.entries(R).map(([n, r]) => [n, r.cls ? `${r.ranked || '?'}+${r.level}` : `${r.level}`])), // base level, or ranked-at + promoted level
      buys: log.filter((e) => e.type === 'buy').map((e) => e.id), repairs: log.filter((e) => e.type === 'repair').map((e) => [e.id, e.cost]), boosts: log.filter((e) => e.type === 'boost').map((e) => [e.name, e.id]), coinEnd: sv.coin,
      insignia: (sv.packs || []).filter((i) => i.id === 'insignia').length,
      items: [...new Set([...(sv.packs || []).map((i) => i.id), ...carried])].filter((i) => !['sword', 'lance', 'bow', 'tome', 'staff', 'vulnerary', 'axe', 'oathblade', 'insignia'].includes(i)),
      record: Object.keys(sv.record || {}), talks: Object.keys(sv.talks || {}).length, keyScenes: KEY.filter((k) => (sv.talks || {})[k]),
      found: Object.keys(sv.found || {}).length, fates: Object.fromEntries(Object.entries(sv.bands || {}).map(([k, b]) => [k, b.fate || (b.rest > 999 ? 'avoided' : null)])),
      mill: { miller: (sv.found || {}).miller || null, ferry: (sv.found || {}).ferry || null, ledgers: (sv.found || {}).ledgers || null, valeFarms: (sv.found || {}).valeFarms ?? null }, // the second problems (DIRECTION.md, twelfth pass)
      mode: sv.mode, lost: sv.lost || [],
      greywaterHow: (sv.flags || {}).greywaterHow || null, riders: !!(sv.flags || {}).riders, // Corlis warned Garran after Greywater (vale.js RIDERS)
      crownfallHow: (sv.flags || {}).crownfallHow || null,
      adventure: { leads: Object.keys((sv.found || {}).leads || {}), lockdoor: !!(sv.found || {}).lockdoor, met: (sv.found || {}).lockMet || null, // Lock-Keeper's Key (lockhouse.js)
        tidekey: !!(sv.found || {}).tidekey, lock2: !!(sv.found || {}).lock2, tidepike: !!(sv.found || {}).lock2Open, crew: !!(sv.found || {}).lockCrew, tansy: !!(sv.roster || {})['Bryony Marrow'] || G.company().some((x) => x.name === 'Bryony Marrow') },
      fun: fun(),
    };
  }
  /** The fun regression measures a simulation can see (docs/DIRECTION.md, seventh pass). The march is read as a run of
   *  events: choices (a map menu with two or more options; the "who goes" screen), reading (pages of dialogue the player
   *  has to page through), walking (steps), and battles (a dense run of the player's own moves). Exploration, attachment,
   *  replay and guide dependence are for people; the deployment spread here is only a stand-in for attachment. */
  function fun() {
    const CITY = new Set(['Lamp Warden Ree', 'Hollow Shield']);
    let pages = 0, sincePages = 0, lastStep = 0, choices = 0, musters = 0, acts = 0, fights = 0, drought = null, where = [];
    const pageGaps = [], stepGaps = [], fielded = {}, byWhere = {}, byScene = {}; // byWhere: pages by source, to aim cuts at (ACT_I_REVIEW_5.md)
    const cut = (e) => { if (!drought || sincePages > drought.pages) drought = { pages: sincePages, from: where[0] || null, to: e.type === 'battle' ? `battle ${e.name}` : e.type === 'muster' ? 'who goes' : `menu ${e.title}`, stage: e.stage, read: [...new Set(where)].slice(0, 12) }; where = []; pageGaps.push(sincePages); stepGaps.push((e.steps || 0) - lastStep); sincePages = 0; lastStep = e.steps || 0; };
    for (const e of log) {
      if (e.type === 'talk') { const n = (e.pages || []).length; pages += n; sincePages += n; where.push(e.where); byWhere[e.where || '?'] = (byWhere[e.where || '?'] || 0) + n; const k = `${e.where}|${e.stage}|${((e.pages[0] || {}).text || '').slice(0, 60)}`; byScene[k] = (byScene[k] || 0) + n; }
      else if (e.type === 'menu' && (e.options || []).length >= 2) { choices++; cut(e); }
      else if (e.type === 'muster') { choices++; musters++; cut(e); }
      else if (e.type === 'battle') {
        fights++; acts += e.blueActs || 0; cut(e);
        for (const n of e.blueNames || []) if (n && !CITY.has(n) && !/^(Guardsman|Archivist|Dame)/.test(n) && e.name !== 'prologue') fielded[n] = (fielded[n] || 0) + 1;
      }
    }
    const sorted = (a) => [...a].sort((x, y) => x - y), med = (a) => (a.length ? sorted(a)[a.length >> 1] : 0);
    const counts = sorted(Object.values(fielded)).reverse(), slots = counts.reduce((a, b) => a + b, 0);
    return {
      choicesOutsideBattle: choices, battles: fights, movesPerBattle: fights ? +(acts / fights).toFixed(1) : 0,
      pagesRead: pages, pagesByWhere: Object.fromEntries(Object.entries(byWhere).sort((x, y) => y[1] - x[1])), pagesByScene: Object.fromEntries(Object.entries(byScene).sort((x, y) => y[1] - x[1])), pagesBetweenChoices: { median: med(pageGaps), longest: Math.max(0, ...pageGaps) },
      stepsBetweenChoices: { median: med(stepGaps), longest: Math.max(0, ...stepGaps) },
      longestDrought: drought,
      musterScreens: musters, // administration: the one menu a player must pass that a smaller company never shows
      peopleFielded: Object.keys(fielded).length, fieldedCounts: fielded,
      topSixShare: slots ? +(counts.slice(0, 6).reduce((a, b) => a + b, 0) / slots).toFixed(2) : 0, // how much of the fighting the same six do
    };
  }
  return { init, start, walkTo, camp, settle, promoteReady, metrics, failed: () => failed, shots: () => shots.splice(0), snapshot: () => snapshot,
    setDoctrine: (d) => { D = { ...D, ...d }; if (d.foe) Object.assign(E.FOE, d.foe); if (d.catchUp != null) E.TUNE.catchUp = d.catchUp; /* campaign.py --catchup: M1.5 experiment */ /* campaign.py --foe: the enemy's growth curve, for matched comparisons */ if (d.pref) PREF = d.pref.map((s) => new RegExp(s, 'i')); return D; }, kit: () => ({ packs: G.save.packs, record: Object.keys(G.save.record || {}), got: Object.keys(G.save.got || {}) }), setPref: (a) => { PREF = a.map((s) => new RegExp(s, 'i')); }, seg: (s) => { segment = s; }, log, G, at: () => [S().wren?.x, S().wren?.y], kind: () => kind(S()), save: () => G.save };
})();
