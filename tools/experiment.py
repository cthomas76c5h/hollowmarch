# Controlled battle experiments (DIRECTION.md, the ninth pass): replay one battle from a real campaign's save, many
# seeds and three play styles, changing one thing at a time, and track the quality of a win as well as the win.
#
# Run: python -I tools/experiment.py <out.json> <battle> <save.json>... [--seeds N] [--variants a,b,c]
#   <save.json>: from tools/campaign.py --snapshot=<battle> (the game as that battle first began in a real campaign).
#   Needs the dev server on :8091 (or a wrapper that serves the files).
# Variants (each against the same save):
#   default     the default muster, exactly as the game would pick it
#   recruits    every recruit who has joined forced in, in place of the weakest of the rest (Wren always goes)
#   unpromoted  the same team, with every promotion undone (the class each was before the insignia)
#   rookies     the same team at the levels they had when they joined (no experience since): is growth perceptible?
#   nobonds     the same team with no supports heard (supports.js)
# Grades (the ninth pass's proposal, by how much of the company is standing at the end):
#   extraordinary: won by talk, 85%+ standing; decisive: 2/3+; narrow: 1/3+; pyrrhic: less; lost.
import sys, json, pathlib
from playwright.sync_api import sync_playwright

URL = 'http://127.0.0.1:8091/index.html'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
out, battle, saves = pathlib.Path(args[0]), args[1], [pathlib.Path(a) for a in args[2:]]
opt = lambda k, d: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
SEEDS, VARIANTS = int(opt('seeds', '50')), opt('variants', 'default,recruits,unpromoted,rookies').split(',')
FIELD = {'crownfall': 'crownfall', 'greywater': 'greywater', 'smoke': 'ford'}

JS = r"""
async ({ snap, battle, field, variant, seeds }) => {
  const E = await import('/rules/engine.js'), G = window.hollowmarch, M = await import('/muster.js');
  const save = JSON.parse(JSON.stringify(snap));
  if (variant === 'unpromoted') for (const r of Object.values(save.roster || {})) if (r && r.cls) delete r.cls;
  if (variant === 'nobonds') delete save.bonds; // supports unheard: the same company without what they know of each other
  if (variant === 'rookies') for (const r of Object.values(save.roster || {})) if (r) { delete r.level; delete r.xp; delete r.gains; delete r.cls; }
  for (const k of Object.keys(G.save)) delete G.save[k];
  Object.assign(G.save, save);
  G.startChapter(battle, field);
  let s = G.screen;
  const RECRUITS = ['Kit Sallow', 'Odile Pennywort', 'Captain Edda Dunmore'];
  if (s.picks) {
    if (variant === 'recruits') {
      const lv = (n) => ((G.save.roster[n] || {}).level || 1) + ((G.save.roster[n] || {}).cls ? 5 : 0);
      const want = s.people.map((p) => p.name).filter((n) => RECRUITS.includes(n));
      const keep = [...s.picks].filter((n) => !RECRUITS.includes(n)).sort((a, b) => (a === 'Wren' ? -1 : b === 'Wren' ? 1 : lv(b) - lv(a)));
      s.picks = new Set([...keep.slice(0, Math.max(1, s.cap - want.length)), ...want].slice(0, s.cap));
    }
    s.march(); s = G.screen;
  }
  if (!s.B) return { err: 'no battle: ' + s.constructor.name };
  const T = s, fielded = T.B.units.filter((u) => u.side === 'blue' && u.name && !u.guest && !M.CITY.has(u.name)).map((u) => u.name);
  const out = { fielded, levels: Object.fromEntries(T.B.units.filter((u) => u.side === 'blue' && u.name).map((u) => [u.name, `${u.cls} ${u.level || ''}`.trim()])), runs: [] };
  for (const pol of ['cautious', 'tactician', 'aggressive']) for (let k = 1; k <= seeds; k++) {
    const t = new T.constructor({ field: T.field, map: T.B.M.id || ('field-' + field), chapter: T.ch, seed: k, onEnd: () => {} });
    const B = t.B; B.rng = E.makeRng((k * 7919 + 17) >>> 0); let n = 0, carries = 0;
    while (!B.over && n++ < 20000) { const lift = E.carryPlan && E.carryPlan(B); if (lift) { E.apply(B, lift); carries++; continue; } const a = E.aiAction(B, B.side === 'blue' ? E.POLICIES[pol] : t.policy); if (a) E.apply(B, a); else E.endPhase(B); }
    const mine = B.units.filter((u) => u.side === 'blue' && fielded.includes(u.name)), up = mine.filter((u) => !u.dead).length;
    out.runs.push({ pol, seed: k, carries, result: B.over, reason: B.reason, turns: B.turn, standing: up, of: mine.length, down: mine.filter((u) => u.dead).map((u) => u.name), killed: B.units.filter((u) => u.side === 'red' && u.dead).length, foes: B.units.filter((u) => u.side === 'red').length, wren: !(B.units.find((u) => u.name === 'Wren') || {}).dead });
  }
  return out;
}
"""

def grade(r):
    if r['result'] != 'blue': return 'lost'
    f = r['standing'] / max(1, r['of'])
    if r['reason'] == 'talk' and f >= 0.85: return 'extraordinary'
    return 'decisive' if f >= 2 / 3 else 'narrow' if f >= 1 / 3 else 'pyrrhic'

results = {}
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(URL); pg.wait_for_function('window.ready === true', timeout=15000)
    for sv in saves:
        snap = json.loads(sv.read_text(encoding='utf-8'))
        for v in VARIANTS:
            r = pg.evaluate(JS, {'snap': snap, 'battle': battle, 'field': FIELD.get(battle, battle), 'variant': v, 'seeds': SEEDS})
            if 'err' in r: print(sv.stem, v, r['err']); continue
            key = f'{sv.stem}/{v}'; results[key] = r
            line = []
            for pol in ('cautious', 'tactician', 'aggressive'):
                runs = [x for x in r['runs'] if x['pol'] == pol]; won = [x for x in runs if x['result'] == 'blue']
                g = {k: sum(grade(x) == k for x in runs) for k in ('extraordinary', 'decisive', 'narrow', 'pyrrhic', 'lost')}
                stand = sum(x['standing'] for x in won) / max(1, sum(x['of'] for x in won))
                how = {}; [how.__setitem__(x['reason'], how.get(x['reason'], 0) + 1) for x in won]
                kill = sum(x['killed'] for x in runs) / max(1, len(runs)); wren = sum(not x['wren'] for x in runs)
                line.append(f"  {pol:10} won {len(won):3}/{len(runs)}  standing {100 * stand:3.0f}%  {how}  killed {kill:4.1f}  Wren fell {wren}  grades {g}")
            print(f"{key}  fielded: {', '.join(n.split()[0] + ' ' + r['levels'].get(n, '') for n in r['fielded'])}"); print('\n'.join(line))
    b.close()
out.parent.mkdir(parents=True, exist_ok=True); out.write_text(json.dumps({'battle': battle, 'seeds': SEEDS, 'results': results, 'errors': errs[:10]}, indent=1), encoding='utf-8')
if errs: print('page errors:', errs[:3])
