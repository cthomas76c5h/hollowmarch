# The battlefield expansion's check (docs/EXPANSION.md): open an Act I battle the way the game does, photograph it, and
# play it bot against bot on the expanded field and on the original, to compare.
#
# Run: python -I tools/fieldcheck.py <out_dir> <battle> [--seeds N] [--old] [--shots-only] [--sims-only]
#   <battle>: prologue | smoke | greywater | crownfall | band:<id> (b1, b3..b12) | <chapter>@<field> (any chapter, e.g. cassiel@cassiel)
#   --level=N: the company's named members at level N with expected growth (tools/routes.py's 'measured'), for late chapters
#   --flags=a,b,c: save flags to set first (what the chapter expects to have happened), for <chapter>@<field>
#   --turns=N: the sims only, N more turns on the limit (a diagnostic: the chapter's data is untouched)
#   --old: also play it on the original field (<id>16), for the regression comparison
#   --empty: photograph the whole field with every unit taken off it (the environment as a place: DIRECTION.md, Dec 14)
# Writes <out_dir>/<battle>-opening.png (the opening view, the standard 400×225), -field.png (the whole field, units on,
# 1:1), -overview.png (key 0), and <battle>.json: per field and bot style, wins, turns, first contact, casualties,
# visits made, razes, and the turns the company spent before its first blow (walking).
# Serves the files itself (no dev server needed).
import sys, json, pathlib, mimetypes, io
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
out, battle = pathlib.Path(args[0]), args[1]
out.mkdir(parents=True, exist_ok=True)
opt = lambda k, d: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
SEEDS, OLD = int(opt('seeds', '12')), '--old' in sys.argv
SHOTS, SIMS = '--sims-only' not in sys.argv, '--shots-only' not in sys.argv
FIELD = {'prologue': 'saltmere', 'smoke': 'ford', 'greywater': 'greywater', 'crownfall': 'crownfall'}
STAGE = {'prologue': {}, 'smoke': {}, 'greywater': {'smoke': True}, 'crownfall': {'smoke': True, 'greywater': True}}

def serve(route):
    path = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0] or 'index.html'; f = ROOT / path
    if not f.is_file(): return route.fulfill(status=404, body='')
    route.fulfill(status=200, body=f.read_bytes(), headers={'content-type': 'text/javascript' if f.suffix in ('.js', '.mjs') else (mimetypes.guess_type(str(f))[0] or 'application/octet-stream')})

# open the battle as the game does (the muster marched with its defaults); fieldId: swap FIELDS[base] for another first
OPEN = r"""
async ({ battle, field, swap, flags, level }) => {
  const G = window.hollowmarch, { FIELDS } = await import('/fields.js');
  const ids = field === 'camp' ? ['camp-day', 'camp-dusk', 'camp-deep'] : [field], keep = ids.map((id) => FIELDS[id]);
  if (swap) ids.forEach((id) => { FIELDS[id] = FIELDS[id + '16']; });
  Object.assign(G.save.flags, flags);
  if (level && battle.includes('@')) { // the company at a campaign strength: expected growth for its levels
    const E = await import('/rules/engine.js'), id = battle.split('@')[0], specs = (await import('/rules/campaign.js')).CHAPTERS.find((c) => c.id === id).blue;
    G.save.roster = G.save.roster || {};
    for (const sp of specs) if (sp.name) { const g = E.GROWTH[sp.cls], n = level - (sp.level || 1); if (n > 0) G.save.roster[sp.name] = { level, xp: 0, gains: Object.fromEntries(E.STATS.map((k) => [k, Math.round(g[k] * n / 100)])) }; }
  }
  try {
    if (battle === 'prologue') G.startPrologue();
    else if (battle.startsWith('band:')) G.startBand({ id: battle.slice(5) });
    else G.startChapter(battle.split('@')[0], field);
    let s = G.screen; if (s.picks) { s.march(); s = G.screen; }
    return s.B ? { ok: true, field: s.field.name, W: s.field.W || 320, H: s.field.H || 180, T: s.field.T || 16, tiles: [s.B.M.w, s.B.M.h], blue: s.B.units.filter((u) => u.side === 'blue').length, red: s.B.units.filter((u) => u.side === 'red').length } : { ok: false, err: s.constructor.name };
  } finally { ids.forEach((id, i) => { FIELDS[id] = keep[i]; }); }
}
"""
SIM = r"""
async ({ seeds, extra }) => {
  const E = await import('/rules/engine.js'), T = window.hollowmarch.screen, out = [];
  for (const pol of ['cautious', 'tactician', 'aggressive']) for (let k = 1; k <= seeds; k++) {
    const t = new T.constructor({ field: T.field, map: T.B.M.id, chapter: T.ch, seed: k, onEnd: () => {} });
    const B = t.B; if (extra) B.R = { ...B.R, turnLimit: B.R.turnLimit + extra }; B.rng = E.makeRng((k * 7919 + 17) >>> 0);
    let n = 0, contact = null, visits = [], razes = 0, carries = 0;
    const note = (ev) => { for (const e of ev || []) {
      if (e.type === 'strike' && contact == null) contact = B.turn;
      if (e.type === 'visit') visits.push(e.title || '?');
      if (e.type === 'raze') razes++;
    } };
    while (!B.over && n++ < 20000) {
      const lift = E.carryPlan && E.carryPlan(B); if (lift) { note(E.apply(B, lift)); carries++; continue; }
      const a = E.aiAction(B, B.side === 'blue' ? E.POLICIES[pol] : t.policy);
      if (a) note(E.apply(B, a)); else note(E.endPhase(B));
    }
    const blue = B.units.filter((u) => u.side === 'blue' && !u.guest), red = B.units.filter((u) => u.side === 'red');
    out.push({ pol, seed: k, result: B.over, reason: B.reason, turns: B.turn, contact, walked: contact == null ? B.turn : contact - 1,
      blueDown: blue.filter((u) => u.dead).length, blue: blue.length, redDown: red.filter((u) => u.dead).length, red: red.length, visits, razes });
  }
  return out;
}
"""
def summary(runs):
    s = {}
    for pol in ['cautious', 'tactician', 'aggressive', 'all']:
        r = [x for x in runs if pol == 'all' or x['pol'] == pol]
        if not r: continue
        n = len(r); avg = lambda k: round(sum((x[k] or 0) for x in r) / n, 2)
        s[pol] = {'n': n, 'won': sum(x['result'] == 'blue' for x in r), 'turns': avg('turns'), 'contact': avg('contact'), 'walked': avg('walked'),
                  'blueDown': avg('blueDown'), 'redDown': avg('redDown'), 'visits': round(sum(len(x['visits']) for x in r) / n, 2), 'razes': avg('razes'),
                  'reasons': {k: sum(x['reason'] == k for x in r) for k in sorted({str(x['reason']) for x in r})}}
    return s

with sync_playwright() as p:
    b = p.chromium.launch(); errs = []; result = {}
    base = battle.split('@')[1] if '@' in battle else FIELD.get(battle, 'camp')
    for label, swap in [('wide', None)] + ([('old', True)] if OLD else []):
        pg = b.new_page(viewport={'width': 1280, 'height': 720}); pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
        pg.route('http://game.local/**', serve); pg.goto('http://game.local/index.html'); pg.wait_for_function('window.ready === true', timeout=30000)
        flags = {k: True for k in opt('flags', '').split(',') if k} if '@' in battle else STAGE.get(battle, {'smoke': True})
        info = pg.evaluate(OPEN, {'battle': battle, 'field': base, 'swap': swap, 'flags': flags, 'level': int(opt('level', '0'))})
        result[label] = {'info': info}
        if not info.get('ok'): pg.close(); continue
        S = 'window.hollowmarch.screen'
        if SHOTS:
            for _ in range(300):
                if pg.evaluate(f'!{S}.talk && {S}.mode === "idle"'): break
                pg.keyboard.press('z'); pg.wait_for_timeout(250)
            pg.wait_for_timeout(900)
            pg.query_selector('#screen').screenshot(path=str(out / f'{battle}-{label}-opening.png'))
            W, H = info['W'], info['H']
            if W > 320 or H > 180:  # the whole field 1:1, units on, interface off
                pg.evaluate(f'(() => {{ const t = {S}; t.mode = "anim"; t.miniOn = false; t.view.anchor = null; t.view.z = t.view.tz = 1; }})()')
                if '--empty' in sys.argv: pg.evaluate(f'(() => {{ const t = {S}; t.__units = t.B.units; t.B.units = []; }})()'); pg.wait_for_timeout(300)
                im = Image.new('RGB', (W, H))
                for ty in sorted(set(list(range(0, max(1, H - 180), 180)) + [max(0, H - 180)])):
                    for tx in sorted(set(list(range(0, max(1, W - 320), 320)) + [max(0, W - 320)])):
                        pg.evaluate(f'(() => {{ const v = {S}.view; v.x = v.tx = {tx}; v.y = v.ty = {ty}; }})()'); pg.wait_for_timeout(200)
                        im.paste(Image.open(io.BytesIO(pg.query_selector('#screen').screenshot())).convert('RGB').resize((320, 180), Image.NEAREST), (tx, ty))
                im.save(out / f'{battle}-{label}-field{"-empty" if "--empty" in sys.argv else ""}.png')
                if '--empty' in sys.argv: pg.evaluate(f'(() => {{ const t = {S}; t.B.units = t.__units; }})()')
                pg.evaluate(f'(() => {{ const t = {S}; t.mode = "idle"; t.view.fit(); }})()'); pg.wait_for_timeout(900)
                pg.query_selector('#screen').screenshot(path=str(out / f'{battle}-{label}-overview.png'))
        if SIMS:
            runs = pg.evaluate(SIM, {'seeds': SEEDS, 'extra': int(opt('turns', '0'))})
            result[label]['summary'] = summary(runs); result[label]['runs'] = runs
        pg.close()
    b.close()
result['errors'] = errs[:10]
(out / f'{battle.replace(":", "-")}.json').write_text(json.dumps(result, indent=1))
print(json.dumps({k: (v.get('info'), v.get('summary', {}).get('all')) if isinstance(v, dict) else v for k, v in result.items()}, indent=1))
