# Combat reel: short recordings of representative exchanges, performed by the real stage (stage/choreo.js) on a real
# field, for judging the on-map combat presentation by eye (DIRECTION.md, "On-map combat presentation").
#   python -I tools/combat_reel.py <out_dir> [clip ...] [--field=smoke@ford]
# Each clip is a list of hand-made engine events (strike, die, level, promote, heal) staged on two or three units set
# face to face. Nothing reaches the rules: the battle is only a cast and a floor. Each clip becomes <clip>.mp4 (and a
# contact sheet <clip>.png), at most 10 seconds, cropped to the game screen.
import sys, json, pathlib, mimetypes, time, subprocess, shutil
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
out = pathlib.Path(args[0]); out.mkdir(parents=True, exist_ok=True)
opt = lambda k, d: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
FIELD = opt('field', 'smoke@ford')

# a clip: the cast (slot: [dx, dy] from the anchor, cls, weapon kind or item, side) and the events, by slot name
S = lambda src, dst, **k: {'type': 'strike', 'src': src, 'dst': dst, 'hit': k.get('hit', True), 'crit': k.get('crit', False), 'dmg': k.get('dmg', 6), 'hp': k.get('hp'), 'kind': k.get('kind'), 'elem': k.get('elem'), 'magic': k.get('magic', False)}
CLIPS = {
  # the three melee families, each answered: sword (quick), lance (reach), axe (weight)
  'melee': {'cast': {'a': [0, 0, 'duelist', 'sword', 'blue'], 'b': [1, 0, 'warden', 'lance', 'red'], 'c': [0, 1, 'reaver', 'axe', 'blue']},
    'evs': [S('a', 'b', kind='sword', dmg=5), S('b', 'a', kind='lance', dmg=4), 'pause', S('c', 'b', kind='axe', dmg=8), S('b', 'c', kind='lance', hit=False)]},
  # bow, tome and staff: draw and loose, gather and cast, mend
  'ranged': {'cast': {'a': [0, 0, 'archer', 'bow', 'blue'], 'b': [2, 0, 'duelist', 'sword', 'red'], 'm': [0, 1, 'arcanist', 'tome', 'blue'], 'h': [-1, 0, 'mender', 'staff', 'blue']},
    'evs': [S('a', 'b', kind='bow', dmg=6), 'pause', S('m', 'b', kind='tome', elem='ember', magic=True, dmg=7), 'pause', {'type': 'heal', 'src': 'h', 'dst': 'a', 'amt': 8}]},
  # a miss, then a critical that kills, then the level-up
  'crit': {'cast': {'a': [0, 0, 'duelist', 'sword', 'blue'], 'b': [1, 0, 'reaver', 'axe', 'red']},
    'evs': [S('a', 'b', kind='sword', hit=False), S('b', 'a', kind='axe', dmg=7), 'pause', S('a', 'b', kind='sword', crit=True, dmg=18), {'type': 'die', 'uid': 'b'}, {'type': 'level', 'uid': 'a', 'level': 6, 'gains': {'hp': 1, 'str': 1, 'spd': 1}}]},
  # promotion
  'promote': {'cast': {'a': [0, 0, 'duelist', 'sword', 'blue']},
    'evs': [{'type': 'promote', 'uid': 'a', 'from': 'duelist', 'to': 'blademaster'}]},
}
want = args[1:] or list(CLIPS)

def serve(route):
    path = route.request.url.split('://', 1)[1].split('/', 1)[1].split('?')[0] or 'index.html'; f = ROOT / path
    if not f.is_file(): return route.fulfill(status=404, body='')
    route.fulfill(status=200, body=f.read_bytes(), headers={'content-type': 'text/javascript' if f.suffix in ('.js', '.mjs') else (mimetypes.guess_type(str(f))[0] or 'application/octet-stream')})

OPEN = r"""
async ({ battle, field }) => {
  const G = window.hollowmarch; G.save.flags.smoke = true;
  G.startChapter(battle, field); let s = G.screen; if (s.picks) { s.march(); s = G.screen; }
  return !!s.B;
}
"""
# set the cast on the field (swapping out whoever stands there), the camera on them, the interface quiet
STAGE = r"""
async ({ cast }) => {
  const t = window.hollowmarch.screen, B = t.B, S = t.S, E = await import('/rules/engine.js');
  t.talk = null; t.mode = 'anim'; t.banner = null; t.note = null; t.inspect = null; t.sel = null;
  const blue = B.units.filter((u) => u.side === 'blue' && !u.dead), red = B.units.filter((u) => u.side === 'red' && !u.dead && !u.boss);
  const [ax, ay] = blue[0].post || [blue[0].x, blue[0].y], ids = {}, used = new Set();
  // the stage: a clear patch of passable ground near the company, wide enough for the cast
  const free = (x, y) => B.M.tiles ? true : true;
  let anchor = null;
  for (let r = 0; r < 12 && !anchor; r++) for (let dy = -r; dy <= r && !anchor; dy++) for (let dx = -r; dx <= r && !anchor; dx++) {
    const ox = ax + dx, oy = ay + dy;
    if (Object.values(cast).every(([cx, cy]) => { const x = ox + cx, y = oy + cy; const c = (B.M.rows || [])[y]?.[x]; return x >= 0 && y >= 0 && x < B.M.w && y < B.M.h && Number.isFinite(E.COST.foot[E.tileAt ? E.tileAt(B, x, y) : c]); })) anchor = [ox, oy];
  }
  anchor = anchor || [ax, ay];
  const pool = { blue: [...blue], red: [...red] };
  for (const [k, [dx, dy, cls, w, side]] of Object.entries(cast)) {
    const u = pool[side].shift(); const x = anchor[0] + dx, y = anchor[1] + dy;
    for (const o of B.units) if (o !== u && o.x === x && o.y === y) { o.x = -5; o.y = -5; const oa = S.actor(o.id); oa.x = oa.y = -100; oa.hidden = true; }
    u.cls = cls; u.x = x; u.y = y; u.hp = u.maxhp = 30; ids[k] = u.id;
    const a = S.actor(u.id); a.x = x * S.T; a.y = y * S.T; a.hp = 30; a.face = side === 'red' ? -1 : 1; a.rest(); a.hidden = false; a.fade = 0;
  }
  // everyone else steps off the stage, so the exchange is all there is to see
  for (const o of B.units) if (!Object.values(ids).includes(o.id)) { const oa = S.actor(o.id); oa.hidden = true; }
  const c = Object.values(cast).reduce((m, [dx, dy]) => [m[0] + dx, m[1] + dy], [0, 0]).map((v, i) => anchor[i] + v / Object.keys(cast).length);
  t.view.centerOn(t.wx(c[0]) + S.T / 2, t.wy(c[1]) + S.T / 2, true);
  t.cursor = [Math.round(c[0]), Math.round(c[1])]; t.miniOn = false; t.hideCursor = true;
  window.__ids = ids; window.__mid = c; return { anchor, ids };
}
"""
PLAY = r"""
window.__play = async ({ evs }) => {
  const t = window.hollowmarch.screen, B = t.B, S = t.S, ids = window.__ids;
  const hp = {}; for (const k in ids) hp[k] = 30;
  const go = (list) => new Promise((res) => t.play(list, res));
  let batch = [];
  for (const e of evs) {
    if (e === 'pause') { await go(batch); batch = []; await new Promise((r) => setTimeout(r, 350)); continue; }
    const ev = { ...e };
    for (const k of ['src', 'dst', 'uid']) if (ev[k] != null) ev[k] = ids[ev[k]];
    if (ev.type === 'strike') {
      const u = B.units[ev.dst], s = B.units[ev.src]; ev.from = [s.x, s.y]; ev.to = [u.x, u.y];
      if (ev.hit) { u.hp = Math.max(0, u.hp - ev.dmg); } ev.hp = u.hp;
    }
    if (ev.type === 'die') B.units[ev.uid].dead = true;
    if (ev.type === 'heal') { const u = B.units[ev.dst]; u.hp = Math.min(u.maxhp, u.hp + ev.amt); ev.hp = u.hp; }
    if (ev.type === 'promote') B.units[ev.uid].cls = ev.to;
    batch.push(ev);
  }
  await go(batch);
  await new Promise((r) => setTimeout(r, 500));
  return true;
}
"""

with sync_playwright() as p:
    b = p.chromium.launch(); errs = []
    for name in want:
        clip = CLIPS[name]; vids = out / f'.{name}'; shutil.rmtree(vids, ignore_errors=True)
        ctx = b.new_context(viewport={'width': 1280, 'height': 720}, record_video_dir=str(vids), record_video_size={'width': 1280, 'height': 720})
        t0 = time.time(); pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('http://game.local/**', serve); pg.goto('http://game.local/index.html'); pg.wait_for_function('window.ready === true', timeout=30000)
        battle, field = FIELD.split('@')
        pg.evaluate(OPEN, {'battle': battle, 'field': field})
        for _ in range(200):
            if pg.evaluate('!window.hollowmarch.screen.talk && window.hollowmarch.screen.mode === "idle"'): break
            pg.keyboard.press('z'); pg.wait_for_timeout(120)
        pg.evaluate('() => { ' + PLAY + ' }'); pg.evaluate(STAGE, {'cast': clip['cast']}); pg.wait_for_timeout(700)
        box = pg.query_selector('#screen').bounding_box()
        pg.wait_for_timeout(600)  # the view settles on the cast
        mid = pg.evaluate('(() => { const t = window.hollowmarch.screen, [x, y, z] = t.tileScreen(...window.__mid), cv = document.querySelector("#screen"); return [(x + z / 2) / 320, (y + z / 2) / 180]; })()')
        start = time.time() - t0 - 0.4
        pg.evaluate('(a) => { window.__done = false; window.__play(a).then(() => { window.__done = true; }); }', {'evs': clip['evs']})
        held = None  # a panel that waits to be read (the level-up): read for 1.6 s, then pressed on, as a player would
        for _ in range(400):
            if pg.evaluate('window.__done'): break
            if pg.evaluate('!!window.hollowmarch.screen.talk'):
                held = held or time.time()
                if time.time() - held > 1.6: pg.keyboard.press('z'); held = None
            pg.wait_for_timeout(50)
        end = time.time() - t0
        ctx.close(); src = next(vids.glob('*.webm'))
        dur = min(10.0, end - start)
        crop = f"crop={int(box['width'])//2*2}:{int(box['height'])//2*2}:{int(box['x'])}:{int(box['y'])}"
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{start:.2f}', '-i', str(src), '-t', f'{dur:.2f}', '-vf', crop, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', str(out / f'{name}.mp4')], check=True)
        # a contact sheet: a frame every 1/3 s, so the rhythm can be read without playing it
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(out / f'{name}.mp4'), '-vf', 'fps=3,scale=320:-1,tile=6x4', '-frames:v', '1', str(out / f'{name}.png')], check=True)
        # and close up: the cast at twice the size, ten frames a second, for the quick parts (a blow is 80 ms)
        cw, ch = int(box['width'] * 0.3) // 2 * 2, int(box['height'] * 0.3) // 2 * 2
        cx, cy = int(box['width'] * mid[0] - cw / 2), int(box['height'] * mid[1] - ch / 2)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(out / f'{name}.mp4'), '-vf', f'crop={cw}:{ch}:{max(0, cx)}:{max(0, cy)},fps=10,scale=240:-1,tile=8x6', '-frames:v', '1', str(out / f'{name}-close.png')], check=True)
        shutil.rmtree(vids, ignore_errors=True)
        print(name, f'{dur:.1f}s')
    b.close()
print('errors', errs[:5])
