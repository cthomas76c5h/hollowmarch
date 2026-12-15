# The Twin Fords prototype (index.html?proto=ford), checked the way the sixth review asked (docs/PLAYTEST_FORDS.md):
#   1. the objectives do what they say: the mill falls on turn 5 if nobody reaches it, the columns arrive on turns 4 and 6
#      where they are telegraphed, the farms burn from turn 4, felling Odo wins, the turn limit (18) loses;
#   2. four ways to play it, each played by the general AI with one intention it would not form on its own:
#        baseline  no intention: the AI's own game
#        north     the whole company crosses at the stone bridge (the mill, the prisoner), then goes for Odo
#        centre    the whole company crosses at the timber bridge, straight at Odo's line
#        south     the whole company crosses at the southern shallows and the farms, then turns north on Odo
#        split     the quick (rider, fenwing, duelist, blademaster) go south for the farms; the rest go north
#      The intention only steers a unit's moves: any strike, heal, visit or rescue the AI wants, it still takes.
#   3. per run: won, reason, turns, first contact, casualties, the mill, the prisoner, the farms, items used, when Odo
#      fell, and the company's idle turns (a blue phase with no strike, heal, visit, rescue or item: nothing decided).
# Run: python -I tools/fordroutes.py <out.json> [--seeds=N]. Serves the files itself.
import sys, json, pathlib, mimetypes
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = pathlib.Path([a for a in sys.argv[1:] if not a.startswith('--')][0])
SEEDS = int(next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--seeds=')), '12'))

def serve(route):
    path = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0] or 'index.html'; f = ROOT / path
    if not f.is_file(): return route.fulfill(status=404, body='')
    route.fulfill(status=200, body=f.read_bytes(), headers={'content-type': 'text/javascript' if f.suffix in ('.js', '.mjs') else (mimetypes.guess_type(str(f))[0] or 'application/octet-stream')})

JS = r"""
async ({ seeds }) => {
  const E = await import('/rules/engine.js'), { fordPrototype } = await import('/prototype.js');
  const T0 = fordPrototype(() => {});
  const fresh = (seed) => new T0.constructor({ field: T0.field, map: T0.B.M.id, chapter: T0.ch, seed, onEnd: () => {} }).B;
  const sc = T0.ch.scenario, W = T0.B.M.w, H = T0.B.M.h;
  const MILL = sc.visits.find((v) => v.title === 'The mill').at, FARMS = sc.visits.filter((v) => v.title === 'A farmstead').map((v) => v.at);
  const STONE = [17, 7], TIMBER = [16, 12], SHALLOWS = [15, 22];
  const tileKey = (x, y) => y * W + x;

  // ---- 1. the objectives, scripted: nobody moves (blue ends every phase), the enemy plays its own game ----
  const check = {};
  { const B = fresh(1), log = [];
    for (const u of B.units) if (u.side === 'blue') u.stay = true;
    let n = 0;
    while (!B.over && n++ < 4000) {
      const ev = B.side === 'blue' ? E.endPhase(B) : (() => { const a = E.aiAction(B, T0.policy || E.POLICIES.tactician); return a ? E.apply(B, a) : E.endPhase(B); })();
      for (const e of ev || []) if (['lost', 'arrive', 'raze', 'die'].includes(e.type)) log.push({ turn: B.turn, side: B.side, type: e.type, title: e.title, at: e.at, n: e.units ? e.units.length : undefined });
    }
    check.idle = { over: B.over, reason: B.reason, turn: B.turn, events: log.filter((e) => e.type !== 'die') };
  }
  // the commander: Odo felled on the spot ends it
  { const B = fresh(1), odo = B.units.find((u) => u.name === 'Odo Brask'), pal = B.units.find((u) => u.side === 'blue' && u.lead);
    odo.hp = 1; const [x, y] = [odo.x - 1, odo.y]; const blk = E.unitAt(B, x, y); if (blk) blk.dead = true; pal.x = x; pal.y = y; pal.hp = pal.maxhp = 99; pal.skl = 99; pal.str = 99;
    for (let k = 0; k < 30 && !B.over; k++) { pal.moved = false; B.side = 'blue'; E.apply(B, { uid: pal.id, to: tileKey(x, y), kind: 'attack', target: odo.id, weapon: pal.eq }); } // until a blow lands
    check.commander = { over: B.over, reason: B.reason, odoDead: odo.dead };
  }
  // the turn limit: hold out to it with an untouchable company
  { const B = fresh(1); for (const u of B.units) if (u.side === 'blue') { u.stay = true; u.hp = u.maxhp = 999; u.def = 99; u.res = 99; }
    let n = 0; while (!B.over && n++ < 6000) { const ev = B.side === 'blue' ? E.endPhase(B) : (() => { const a = E.aiAction(B, E.POLICIES.tactician); return a ? E.apply(B, a) : E.endPhase(B); })(); }
    check.turnLimit = { over: B.over, reason: B.reason, turn: B.turn };
  }

  // ---- 2. the strategies ----
  // terrain distance from a goal for a unit's movement type, units ignored (so steering goes round the river, not into it)
  const fields = new Map();
  const distFrom = (B, u, [gx, gy]) => { const cost = E.costOf(u), key = gx + ',' + gy + ':' + E.CLASSES[u.cls].move; let d = fields.get(key); if (d) return d;
    d = new Float32Array(W * H).fill(1e9); const q = [tileKey(gx, gy)]; d[q[0]] = 0;
    for (let k = 0; k < q.length; k++) { const c = q[k], cx = c % W, cy = (c / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = tileKey(nx, ny), w = cost[B.M.t[n]]; if (!(w < 50)) continue; if (d[c] + w < d[n]) { d[n] = d[c] + w; q.push(n); } } }
    fields.set(key, d); return d; };
  const toward = (B, u, goal) => { const r = E.reach(B, u), d = distFrom(B, u, goal); let best = tileKey(u.x, u.y), bd = d[best];
    for (const i of r.tiles) { if (B.units.some((v) => !v.dead && v !== u && tileKey(v.x, v.y) === i)) continue; if (d[i] < bd) { bd = d[i]; best = i; } } return best; };
  const QUICK = ['rider', 'fenwing', 'duelist', 'blademaster'];
  const ODO = (() => { const o = T0.B.units.find((u) => u.name === 'Odo Brask'); return [o.x, o.y]; })();
  const plan = (strat, u) => { const odo = ODO;
    if (strat === 'north') return [STONE, MILL, odo];
    if (strat === 'centre') return [TIMBER, odo];
    if (strat === 'south') return [SHALLOWS, ...FARMS.slice().reverse(), odo];
    if (strat === 'split') return QUICK.includes(u.cls) ? [SHALLOWS, ...FARMS.slice().reverse(), odo] : [STONE, MILL, odo];
    return []; };

  const runs = [];
  for (const strat of ['baseline', 'north', 'centre', 'south', 'split']) for (let s = 1; s <= seeds; s++) {
    const B = fresh(s); B.rng = E.makeRng((s * 7919 + 17) >>> 0);
    // a player keeps the commander back: the paladin is never steered, the AI minds it as it would
    const way = new Map(B.units.filter((u) => u.side === 'blue' && !u.lead).map((u) => [u.id, plan(strat, u).map((p) => p.slice())]));
    const odo = B.units.find((u) => u.name === 'Odo Brask'), lead = B.units.find((u) => u.side === 'blue' && u.lead);
    let leadDied = null, lastHit = null;
    let n = 0, contact = null, odoAt = null, freedAt = null, mill = null, items = 0, decided = new Set(), farmsBurnt = 0, farmsVisited = 0;
    while (!B.over && n++ < 30000) {
      let a = null;
      if (B.side === 'blue') {
        a = E.carryPlan && E.carryPlan(B);
        if (!a) { a = E.aiAction(B, E.POLICIES.tactician);
          if (a && a.kind === 'wait') { const u = B.units[a.uid], w = way.get(u.id) || [];
            while (w.length && Math.abs(u.x - w[0][0]) + Math.abs(u.y - w[0][1]) <= 1) w.shift();
            const tx = a.to % W, ty = (a.to / W) | 0, there = sc.visits.some((v) => v.at[0] === tx && v.at[1] === ty && B.visits && B.visits[tileKey(tx, ty)] !== undefined) || B.units.some((v) => v.bound && !v.dead && Math.abs(v.x - tx) + Math.abs(v.y - ty) === 1);
            if (w.length && !there) { const to = toward(B, u, w[0]); a = { ...a, to }; if (Math.abs((to % W) - w[0][0]) + Math.abs(((to / W) | 0) - w[0][1]) <= 1) w.shift(); } } }
      } else a = E.aiAction(B, T0.policy || E.POLICIES.tactician);
      const side = B.side;
      for (const e of a ? E.apply(B, a) : E.endPhase(B)) {
        if (e.type === 'strike' && contact == null) contact = B.turn;
        if (e.type === 'strike' && e.dst === lead.id) lastHit = { by: B.units[e.src].cls, src: e.src, dmg: e.dmg, side };
        if (e.type === 'die' && e.uid === lead.id) leadDied = { turn: B.turn, at: [lead.x, lead.y], ...lastHit, foesInReach: B.units.filter((v) => v.side === 'red' && !v.dead && E.attackCover(B, v)[tileKey(lead.x, lead.y)]).length };
        if (side === 'blue' && ['strike', 'heal', 'visit', 'free', 'item', 'rescue', 'trade'].includes(e.type)) decided.add(B.turn);
        if (e.type === 'item' && side === 'blue') items++;
        if (e.type === 'die' && e.uid === odo.id) odoAt = B.turn;
        if (e.type === 'free') freedAt = freedAt ?? B.turn;
        if (e.type === 'visit' && e.title === 'The mill') mill = 'saved@' + B.turn;
        if (e.type === 'visit' && (e.title === 'A farmstead' || e.title === 'The ferry-house')) farmsVisited++;
        if (e.type === 'lost' && e.title === 'The mill') mill = 'lost@' + B.turn;
        if ((e.type === 'lost' || e.type === 'raze') && (e.title === 'A farmstead' || e.title === 'The ferry-house')) farmsBurnt++;
      }
    }
    const blue = B.units.filter((u) => u.side === 'blue' && !u.guest);
    let idle = 0; for (let t = 1; t <= B.turn; t++) if (!decided.has(t)) idle++;
    runs.push({ strat, seed: s, result: B.over, reason: B.reason, turns: B.turn, contact, blueDown: blue.filter((u) => u.dead).length, redDown: B.units.filter((u) => u.side === 'red' && u.dead).length,
      mill, freedAt, farmsVisited, farmsBurnt, items, odoAt, idle, leadDied });
  }
  return { check, runs };
}
"""

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('http://game.local/**', serve); pg.goto('http://game.local/index.html'); pg.wait_for_function('window.ready === true', timeout=30000)
    res = pg.evaluate(JS, {'seeds': SEEDS}); b.close()
summ = {}
for st in ['baseline', 'north', 'centre', 'south', 'split']:
    r = [x for x in res['runs'] if x['strat'] == st]; n = len(r); avg = lambda k: round(sum((x[k] or 0) for x in r) / n, 2)
    summ[st] = {'n': n, 'won': sum(x['result'] == 'blue' for x in r), 'turns': avg('turns'), 'contact': avg('contact'), 'blueDown': avg('blueDown'), 'redDown': avg('redDown'),
                'millSaved': sum(bool(x['mill'] and x['mill'].startswith('saved')) for x in r), 'freed': sum(x['freedAt'] is not None for x in r),
                'farmsVisited': avg('farmsVisited'), 'farmsBurnt': avg('farmsBurnt'), 'items': avg('items'), 'idle': avg('idle'),
                'odoAt': sorted(x['odoAt'] for x in r if x['odoAt']), 'reasons': {k: sum(str(x['reason']) == k for x in r) for k in sorted({str(x['reason']) for x in r})}}
res['summary'] = summ; res['errors'] = errs[:10]
OUT.write_text(json.dumps(res, indent=1))
print(json.dumps({'check': res['check'], 'summary': summ, 'errors': errs[:5]}, indent=1))
