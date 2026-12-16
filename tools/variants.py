# Variant runner (a diagnostic, not part of the game): one battle from a real save, the chapter patched one way per
# variant, N seeds x three bot styles. Reports wins, objectives secured/lost, clean wins, and when each objective was lost.
# A variant may set: patch (JS run with ch, field, E), found, errands, holdLast, record (keep every action), replay (apply a
# recorded action list instead of bots, with seed: the seed it was recorded on; each company action is checked: its phase, not moved, the tile in reach as the
# player sees it, the target in range of the weapon chosen). docs/evidence/*.json are replays (docs/REFINEMENT_1.md).
# Usage: python -I tools/disk_run.py <game> tools/variants.py <out.json> <battle> <field> <save.json> <variants.json> [--seeds=N] [--pols=a,b]
import sys, json, pathlib
from playwright.sync_api import sync_playwright
URL = 'http://127.0.0.1:8091/index.html'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
out, battle, field, save, var = pathlib.Path(args[0]), args[1], args[2], pathlib.Path(args[3]), pathlib.Path(args[4])
SEEDS = int(next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--seeds=')), '12'))
POLS = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--pols=')), 'cautious,tactician,aggressive').split(',')
JS = r"""
async ({ snap, battle, field, patch, found, seeds, pols, errands, holdLast, record, replay, only }) => {
  const E = await import('/rules/engine.js'), G = window.hollowmarch, C = await import('/rules/campaign.js'), F = await import('/fields.js');
  const ch = C.CHAPTERS.find((c) => c.id === battle);
  window.__orig = window.__orig || {}; if (!window.__orig[battle]) window.__orig[battle] = { ch: JSON.parse(JSON.stringify(ch)), dep: JSON.parse(JSON.stringify(F.FIELDS[field].deploy)) };
  const o = window.__orig[battle]; for (const k of Object.keys(ch)) delete ch[k]; Object.assign(ch, JSON.parse(JSON.stringify(o.ch)));
  F.FIELDS[field].deploy = JSON.parse(JSON.stringify(o.dep));
  // keep functions the JSON clone dropped? chapters are data; scenario reinforce/visits are plain
  (new Function('ch', 'field', 'E', patch))(ch, F.FIELDS[field], E); if (window.__setup) window.__setup();
  if (errands) for (const v of ch.scenario.visits || []) if (!v.kindle) v.errand = true;
  const save = JSON.parse(JSON.stringify(snap)); save.found = { ...(save.found || {}), ...found };
  for (const k of Object.keys(G.save)) delete G.save[k]; Object.assign(G.save, save);
  G.startChapter(battle, field); let s = G.screen; if (s.picks) { s.march(); s = G.screen; }
  if (!s.B) return { err: 'no battle: ' + s.constructor.name };
  const T = s, res = [];
  for (const pol of pols) for (let k = only || 1; k <= (only || seeds); k++) { // seed: one seed only (a replay's own)
    const t = new T.constructor({ field: T.field, map: T.B.M.id || ('field-' + field), chapter: T.ch, seed: k, onEnd: () => {} });
    const B = t.B; B.rng = E.makeRng((k * 7919 + 17) >>> 0); let n = 0; if (window.__init) window.__init(B); const company = new Set(B.units.filter((u) => u.side === 'blue' && u.name && !u.guest).map((u) => u.id));
    const goals = Object.values(B.visits).filter((v) => !v.hidden && !v.kindle).map((v) => v.title), lostAt = {};
    const lampKeys = Object.entries(B.visits).filter(([k, v]) => v.kindle).map(([k]) => k);
    const hold = () => { if (!holdLast) return; const hidesLeft = Object.values(B.visits).some((v) => v.cry && !v.kindle);
      const unlit = lampKeys.filter((k) => B.visits[k]); for (const k of unlit) { const v = B.visits[k]; if (v.__only === undefined) v.__only = v.only || null; v.only = (hidesLeft && unlit.length === 1) ? ['nobody'] : (v.__only || undefined); if (!v.only) delete v.only; } };
    const acts = [], illegal = []; let ri = 0;
    if (replay) { // apply a recorded sequence: every company action checked against the rules (reach, range, turn order)
      while (!B.over && ri < replay.length) { const a = replay[ri++];
        if (a.end) { const evs = E.endPhase(B) || []; for (const e of evs) if ((e.type === 'raze' || e.type === 'lost') && e.title && !(e.title in lostAt)) lostAt[e.title] = `${B.turn}x`; continue; }
        const u = B.units[a.uid];
        if (u.side === 'blue') { const V = E.darkFor(B, 'blue') ? E.view(B, 'blue') : B, r = E.reach(V, u), /* as the player sees it (tactics.js dangerOf) */ here = u.y * B.M.w + u.x;
          const why = u.dead ? 'dead' : B.side !== 'blue' ? 'not blue phase' : u.moved ? 'already moved' : (a.to !== here && !r.tiles.includes(a.to)) ? 'out of reach' : null;
          if (why) illegal.push({ i: ri - 1, turn: B.turn, name: u.name, why });
          if (a.target != null) { const d = B.units[a.target], tx = a.to % B.M.w, ty = (a.to / B.M.w) | 0, dist = Math.abs(d.x - tx) + Math.abs(d.y - ty);
            if (a.kind === 'attack' && (d.dead || d.side === 'blue' || !(a.weapon != null ? E.armsFor(B, u, dist).includes(a.weapon) : E.canHit(B, u, dist)))) illegal.push({ i: ri - 1, turn: B.turn, name: u.name, why: 'target not in range' }); } }
        const evs = E.apply(B, a) || []; for (const e of evs) if ((e.type === 'raze' || e.type === 'lost') && e.title && !(e.title in lostAt)) lostAt[e.title] = `${B.turn}x`; }
    }
    while (!replay && !B.over && n++ < 20000) { hold(); if (window.__tick) window.__tick(B);
      if (B.side === 'blue' && window.__courier) { let did = false;
        for (const c of window.__courier) { const u = B.units.find((v) => v.name === c.name && !v.dead && !v.moved); const key = c.at[1] * B.M.w + c.at[0];
          if (!u || !B.visits[key]) continue;
          const cost = E.costOf(u), W = B.M.w, H = B.M.h, D = new Array(W * H).fill(Infinity); D[key] = 0; const q = [key];
          while (q.length) { q.sort((a, b) => D[a] - D[b]); const i = q.shift(); const x = i % W, y = (i / W) | 0;
            for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx, k = cost[B.M.t[i]]; if (D[i] + k < D[n]) { D[n] = D[i] + k; q.push(n); } } }
          const r = E.reach(B, u); const to = r.tiles.reduce((a, i) => (D[i] < D[a] ? i : a), r.tiles[0]);
          const ca = { uid: u.id, to, kind: 'wait' }; if (record) acts.push(ca); E.apply(B, ca); did = true; break; }
        if (did) continue; }
      const lift = E.carryPlan && E.carryPlan(B); if (lift) { if (record) acts.push(lift); E.apply(B, lift); continue; }
      const a = E.aiAction(B, B.side === 'blue' ? { ...E.POLICIES[pol], errands: !!errands } : t.policy); const side = B.side, turn = B.turn; if (record) acts.push(a ? JSON.parse(JSON.stringify(a)) : { end: 1 }); const evs = (a ? E.apply(B, a) : E.endPhase(B)) || [];
      for (const e of evs) if ((e.type === 'raze' || e.type === 'lost') && e.title && !(e.title in lostAt)) lostAt[e.title] = `${turn}${side[0]}${e.type === 'raze' ? 'T' : (e.by || '?')[0]}`; }
    const trace = window.__trace ? window.__trace(B) : null;
    const left = new Set(Object.values(B.visits).map((v) => v.title));
    const secured = goals.filter((g) => !left.has(g) && !(B.gone || []).includes(g)), lost = goals.filter((g) => (B.gone || []).includes(g));
    res.push({ acts: record ? acts : undefined, illegal: replay ? illegal : undefined, trace: window.__log ? window.__log.splice(0) : null, pol, seed: k, result: B.over, reason: B.reason, turn: B.turn, secured, lost, lostAt, down: B.units.filter((u) => company.has(u.id) && u.dead).length, downNames: B.units.filter((u) => company.has(u.id) && u.dead).map((u) => u.name) });
  }
  return { fielded: T.B.units.filter((u) => u.side === 'blue').map((u) => `${u.name} ${u.cls} ${u.level}`), goals: Object.values(T.B.visits).filter((v) => !v.hidden && !v.kindle).map((v) => v.title), res };
}
"""
V = json.loads(var.read_text(encoding='utf-8')); snap = json.loads(save.read_text(encoding='utf-8')); results = {}
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(URL); pg.wait_for_function('window.ready === true', timeout=20000)
    for name, v in V.items():
        r = pg.evaluate(JS, {'snap': snap, 'battle': battle, 'field': field, 'patch': v.get('patch', ''), 'found': v.get('found', {}), 'seeds': SEEDS, 'pols': POLS, 'errands': v.get('errands', False), 'holdLast': v.get('holdLast', False), 'record': v.get('record', False), 'replay': v.get('replay', None), 'only': v.get('seed', None)})
        if 'err' in r: print(name, r['err']); continue
        results[name] = r
        print(f'== {name}  goals: {r["goals"]}')
        for pol in POLS:
            rs = [x for x in r['res'] if x['pol'] == pol]; won = [x for x in rs if x['result'] == 'blue']
            sec = sum(len(x['secured']) for x in rs) / len(rs); clean = sum(1 for x in won if not x['lost'] and len(x['secured']) == len(r['goals']))
            lostT = {}
            for x in rs:
                for g, t in x['lostAt'].items(): lostT.setdefault(g, []).append(str(t))
            print(f'  {pol:10} won {len(won)}/{len(rs)} draws {sum(x["result"] is None for x in rs)} secured {sec:.1f}/{len(r["goals"])} clean {clean} down {sum(x["down"] for x in rs)/len(rs):.1f}  lost@turn ' + ', '.join(f'{g[:12]}:' + ','.join(sorted(set(t))) for g, t in lostT.items()))
    b.close()
out.write_text(json.dumps({'results': results, 'errors': errs[:5]}, indent=1), encoding='utf-8')
if errs: print('page errors', errs[:3])
