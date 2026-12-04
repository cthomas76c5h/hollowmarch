# Targeted route simulations: does each intended way through a chapter actually work, when somebody means to take it?
# Run: python -I tools/routes.py [seeds] [--patient]   (needs the dev server on :8091). Prints one line per (chapter, company, route).
#
# The general-purpose AI plays the company, but each route gives it one intention it would not form on its own:
#   Greywater  sortie   everyone holds the near ground until Vantry's riders come out (turn 7), then attacks
#              sluice   whoever starts nearest the sluice-wheel goes for it, only through ground no foe can strike;
#                       the rest fight carefully (the cautious policy) until the moat drains, then attack
#              turncoat Tamsin goes to Captain Dunmore at the bridge foot the same careful way and talks; the rest
#                       fight carefully until the bridge drops, then attack
#              In all three Wren keeps her post until the way in is open, as a player keeps a commander back.
#   Crownfall  held     everyone holds the castle ground and only strikes what comes into reach
#              fell     the company attacks from the start
#              parley   the company attacks, never lands a blow that could kill Seraphine; Wren keeps her post until
#                       Seraphine is below half, then goes to her (through safe ground) and talks
# The company is staged at two strengths: 'issue' (the chapter's own levels, no experience) and 'measured' (about the
# levels the campaign runs in docs/ACT_I_REVIEW_3.md reach by that chapter). No route is ever forced: a win is a win.
import sys, json
from playwright.sync_api import sync_playwright

SEEDS = next((int(a) for a in sys.argv[1:] if a.isdigit()), 20)
JS = r"""
async ({ chapter, company, route, seeds, patient }) => {
  const E = await import('/rules/engine.js'), G = window.hollowmarch;
  // stage the march: earlier chapters won, the company at a given strength (expected growth for its levels)
  const LV = { issue: {}, measured: chapter === 'greywater'
    ? { 'Wren': 4, 'Sir Garran Vale': 4, 'Maud Fenner': 3, 'Brother Ansel': 3 }
    : { 'Wren': 5, 'Sir Garran Vale': 6, 'Maud Fenner': 4, 'Brother Ansel': 4, 'Tamsin Hale': 3, 'Corlis': 3 } }[company];
  G.save.flags = chapter === 'greywater' ? { smoke: true } : { smoke: true, greywater: true }; G.save.roster = {}; G.save.bands = {};
  G.startChapter(chapter, chapter);
  const T = G.screen;
  for (const sp of T.ch.blue) if (LV[sp.name]) {
    const g = E.GROWTH[sp.cls], n = LV[sp.name] - (sp.level || 1); if (n <= 0) continue;
    G.save.roster[sp.name] = { level: LV[sp.name], xp: 0, gains: Object.fromEntries(E.STATS.map((k) => [k, Math.round(g[k] * n / 100)])) };
  }
  G.startChapter(chapter, chapter);
  const ch = G.screen.ch, spec = { map: G.screen.B.M.id, blue: ch.blue, red: ch.red, rules: ch.rules, scenario: { ...ch.scenario, levels: true, foeLevel: ch.foeLevel || 1 } };
  const SL = (ch.scenario.visits.find((v) => v.title === 'The sluice-gate') || { at: [18, 7] }).at, W = G.screen.B.M.w, d = (u, x, y) => Math.abs(u.x - x) + Math.abs(u.y - y);
  /** tiles some foe could strike next phase */
  const danger = (B, side) => { const m = new Uint8Array(B.M.w * B.M.h); for (const r of B.units) if (!r.dead && r.side !== side && !r.bound) { const c = E.attackCover(B, r); for (let i = 0; i < m.length; i++) if (c[i]) m[i] = 1; } return m; };
  /** the reachable tile that brings u nearest (x, y), as the crow flies; careful: never onto a tile a foe can strike,
   *  unless it is the goal itself (or beside it, for a talk). A player escorts the one who matters; this is the escort's half. */
  const toward = (B, u, x, y, careful = false, reachGoal = 0) => { const r = E.reach(B, u), dz = careful ? danger(B, u.side) : null; let best = u.y * W + u.x, bd = d(u, x, y);
    for (const i of r.tiles) { if (B.units.some((v) => !v.dead && v !== u && v.y * W + v.x === i)) continue;
      const gd = Math.abs(i % W - x) + Math.abs(((i / W) | 0) - y); if (dz && dz[i] && gd > reachGoal) continue; const dd = Math.abs(i % W - x) + Math.abs(((i / W) | 0) - y); if (dd < bd) { bd = dd; best = i; } }
    return best; };
  const openAt = [];
  const out = { win: 0, lose: 0, draw: 0, why: {}, routeFirst: {}, turns: 0, lost: 0, keyDead: 0 };
  for (let s = 1; s <= seeds; s++) {
    const B = E.newBattle({ ...spec, seed: s * 7919 }), shifts = [];
    const wren = B.units.find((u) => u.name === 'Wren'), sera = B.units.find((u) => u.side === 'red' && u.talk && u.talk.by === 'Wren');
    const dun = B.units.find((u) => u.name === 'Captain Edda Dunmore'), tam = B.units.find((u) => u.name === 'Tamsin Hale');
    // the sluice runner: whoever of the company starts nearest the wheel, but never Wren
    const runner = chapter === 'greywater' ? B.units.filter((u) => u.side === 'blue' && u !== wren).sort((a, b) => d(a, SL[0], SL[1]) - d(b, SL[0], SL[1]))[0] : null;
    const key = route === 'sluice' ? runner : route === 'turncoat' ? tam : wren;
    let n = 0, closest = 99, keyDiedAt = null;
    const open = () => shifts.length > 0, red0 = B.units.filter((u) => u.side === 'red').length;
    const thin = () => B.units.filter((u) => u.side === 'red' && !u.dead).length <= red0 * 0.4;
    let halfSeen = false;
    while (!B.over && n++ < 30000) {
      let a = null;
      if (B.side === 'blue') {
        const holding = chapter === 'greywater' ? (route === 'sortie' ? B.turn < 7 : false) : route === 'held';
        for (const u of B.units) if (u.side === 'blue') u.stay = holding;
        // a player keeps the commander back: Wren holds her post until the parley needs her
        //   (at Greywater, until the way in is open: only she can take the keep)
        if (wren && !(route === 'parley' && sera && !sera.dead && E.willListen(sera)) && route !== 'fell' && !(chapter === 'greywater' && (open() || (route === 'sortie' && B.turn >= 7)) && (!patient || thin()))) wren.stay = true;
        const pol = E.POLICIES[route === 'held' || ((route === 'sluice' || route === 'turncoat') && !open()) || (patient && chapter === 'greywater') ? 'cautious' : 'aggressive'];
        // the one intention the route adds
        if (route === 'sluice' && !open() && runner && !runner.dead && !runner.moved) a = { uid: runner.id, to: toward(B, runner, SL[0], SL[1], true, 0), kind: 'wait' };
        if (route === 'turncoat' && dun && dun.side === 'red' && tam && !tam.dead && !tam.moved) {
          a = E.canTalk({ ...tam }, dun) ? { uid: tam.id, to: tam.y * W + tam.x, kind: 'talk', target: dun.id } : null;
          if (!a) { const t = toward(B, tam, dun.x, dun.y, true, 1), tx = t % W, ty = (t / W) | 0;
            a = Math.abs(tx - dun.x) + Math.abs(ty - dun.y) === 1 ? { uid: tam.id, to: t, kind: 'talk', target: dun.id } : { uid: tam.id, to: t, kind: 'wait' }; }
        }
        if (route === 'parley' && sera && !sera.dead && sera.side === 'red' && E.willListen(sera) && !wren.moved) {
          // anywhere Wren can stand this phase and still be heard (the engine's own rule, talk.reach), the farthest first
          const dS = (i) => Math.abs(i % W - sera.x) + Math.abs(((i / W) | 0) - sera.y);
          const spots = E.reach(B, wren).tiles.filter((i) => E.talkTargets(B, wren, i % W, (i / W) | 0).some((t) => t.id === sera.id)).sort((p, q) => dS(q) - dS(p));
          if (spots.length) a = { uid: wren.id, to: spots[0], kind: 'talk', target: sera.id };
        }
        if (!a) { a = E.aiAction(B, pol);
          // the parley never lands a blow that could kill her
          if (a && route === 'parley' && a.kind === 'attack' && sera && a.target === sera.id) {
            const u = B.units[a.uid]; const eq = u.eq; if (a.weapon != null) u.eq = a.weapon;
            const f = E.forecast(B, u, a.to % W, (a.to / W) | 0, sera); u.eq = eq;
            if (f.A.dmg * f.A.n >= sera.hp) a = { ...a, kind: 'wait', target: null };
          }
        }
      } else a = E.aiAction(B, E.POLICIES[ch.foe || 'tactician']);
      if (key && !key.dead) closest = Math.min(closest, route === 'sluice' ? d(key, SL[0], SL[1]) : route === 'turncoat' && dun ? d(key, dun.x, dun.y) : sera ? d(key, sera.x, sera.y) : 99);
      if (key && key.dead && keyDiedAt == null) keyDiedAt = B.turn;
      if (sera && !sera.dead && E.willListen(sera)) halfSeen = true;
      for (const e of a ? E.apply(B, a) : E.endPhase(B)) if (e && e.type === 'shift' && e.id) { if (!shifts.length) openAt.push(B.turn); shifts.push(e.id); }
    }
    const first = shifts.find((id) => ['sluice', 'turncoat', 'sortie'].includes(id)) || (chapter === 'greywater' ? 'none' : '-');
    out[B.over === 'blue' ? 'win' : B.over === 'red' ? 'lose' : 'draw']++;
    out.why[B.reason] = (out.why[B.reason] || 0) + 1; out.routeFirst[first] = (out.routeFirst[first] || 0) + 1;
    out.turns += B.turn / seeds; out.lost += B.units.filter((u) => u.side === 'blue' && u.dead && !u.talk).length / seeds;
    if (key && key.dead) out.keyDead++;
    if (halfSeen) out.seraBelowHalf = (out.seraBelowHalf || 0) + 1;
    (out.trace = out.trace || []).push(`${key ? key.name.split(' ')[0] : '-'}:near${closest}${keyDiedAt ? ':died@' + keyDiedAt : ''}`);
  }
  out.levels = Object.fromEntries(spec.blue.filter((s) => s.name && !s.guest).map((s) => [s.name.split(' ').at(-1), s.level || 1])); out.sluiceAt = SL;
  out.openedAt = openAt.length ? +(openAt.reduce((a, b) => a + b, 0) / openAt.length).toFixed(1) : null;
  out.turns = +out.turns.toFixed(1); out.lost = +out.lost.toFixed(1);
  return JSON.stringify(out);
}
"""
ROUTES = {'greywater': ['sortie', 'sluice', 'turncoat'], 'crownfall': ['held', 'fell', 'parley']}
PATIENT = '--patient' in sys.argv  # Greywater: after the way opens, keep fighting carefully; Wren goes in when the garrison is thin
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8091/index.html'); pg.wait_for_function('window.ready === true', timeout=10000)
    for chapter, routes in ROUTES.items():
        for company in ['issue', 'measured']:
            for route in routes:
                print(chapter, company, route + (' patient' if PATIENT and chapter == 'greywater' else ''), pg.evaluate(JS, {'chapter': chapter, 'company': company, 'route': route, 'seeds': SEEDS, 'patient': PATIENT}), flush=True)
    if errs: print('errors', errs[:5])
    b.close()
