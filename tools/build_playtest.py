# Freeze a playtest build: copy exactly what the game loads into builds/<name>/, stamp the build name into it, and
# write a manifest of every file's hash. The copy never changes once made: between participants, test the same bytes.
# Run: python -I tools/build_playtest.py playtest-2          (then serve builds/<name>/ and open index.html)
#      ... playtest-5 --start=avel=<save.json> --baseline=<notes.md>
# --start=<place>=<save.json> puts a chapter-start save in the build (tools/make_start.py), offered on playtest.html.
# --baseline=<file> copies a reproducibility note (commit, seeds, balance as measured) in as BASELINE.md.
# Every build since playtest-5 has play.py / play.cmd: serve the folder and open playtest.html, nothing to type.
# (playtest-1 was made before the game was self-contained; it lives in ../builds/playtest-1 with the old two-folder layout.)
import sys, shutil, hashlib, pathlib, datetime, re

args = [a for a in sys.argv[1:] if not a.startswith('--')]
name = args[0] if args else 'playtest-1'
STARTS = dict(a[len('--start='):].split('=', 1) for a in sys.argv if a.startswith('--start='))
BASELINE = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--baseline=')), None)
HERE = pathlib.Path(__file__).resolve().parent
GAME = HERE.parent                      # the game's own folder
OUT = GAME / 'builds' / name
if OUT.exists(): sys.exit(f'{OUT} already exists: a build is never rebuilt. Name a new one.')

def copy(src, dst, pattern='*'):
    for f in sorted(src.glob(pattern)):
        if f.is_file():
            (dst / f.relative_to(src)).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(f, dst / f.relative_to(src))

g = OUT
copy(GAME, g, '*.js'); copy(GAME, g, 'index.html')
for d in ('stage', 'rules', 'art'): copy(GAME / d, g / d, '**/*')
shutil.copy2(GAME / 'docs' / 'PLAYTEST_GUIDE.md', OUT / 'PLAYTEST_GUIDE.md')

# the launcher: double-click play.cmd (Windows) or run `python play.py`; it serves this folder and opens the start page
(OUT / 'play.py').write_text('''# Serve this build and open it in the browser. Ctrl+C (or close the window) to stop.
import http.server, socketserver, functools, pathlib, webbrowser, threading
here = pathlib.Path(__file__).resolve().parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
for port in range(8095, 8120):
    try: srv = socketserver.TCPServer(('127.0.0.1', port), functools.partial(Quiet, directory=str(here))); break
    except OSError: continue
url = f'http://127.0.0.1:{port}/playtest.html'
print('Hollowmarch is at', url, '(leave this window open while playing)')
threading.Timer(0.5, lambda: webbrowser.open(url)).start()
srv.serve_forever()
''', encoding='utf-8')
(OUT / 'play.cmd').write_text('@echo off\r\ncd /d "%~dp0"\r\npython play.py\r\npause\r\n', encoding='utf-8')
for place, f in STARTS.items():
    (OUT / 'starts').mkdir(exist_ok=True); shutil.copy2(f, OUT / 'starts' / f'{place}.json')
if BASELINE: shutil.copy2(BASELINE, OUT / 'BASELINE.md')
starts = ''.join(f'<button onclick="go(\'{p}\')">Start at {p.title()}</button>' for p in STARTS)
(OUT / 'playtest.html').write_text(f'''<!DOCTYPE html><meta charset="utf-8"><title>Hollowmarch {name}</title>
<style>body{{background:#1f1c2a;color:#f3ebd7;font:16px Georgia,serif;max-width:40em;margin:4em auto;line-height:1.5}}
button{{font:inherit;padding:.5em 1.2em;margin:.3em .5em .3em 0;background:#3a3550;color:inherit;border:1px solid #8a7f9e;cursor:pointer}}</style>
<h1>Hollowmarch &middot; {name}</h1>
<p>Arrow keys or WASD to move, <b>z</b> to choose, <b>x</b> to go back.</p>
<p><button onclick="location='index.html'">Continue</button> the march kept in this browser, if there is one.</p>
<p><button onclick="go(null)">New game</button>{starts}</p>
<p><small>Starting afresh replaces this browser's march and its battle recordings: <b>export playtest record</b> from the title first if they matter.</small></p>
<script>
const K = 'hollowmarch-world/save';
async function go(place) {{
  if ((localStorage.getItem(K) || localStorage.getItem(K + '/recordings')) && !confirm('Replace the march and recordings kept in this browser?')) return;
  for (const k of [K, K + '/battle', K + '/recordings']) localStorage.removeItem(k);
  if (place) localStorage.setItem(K, await (await fetch('starts/' + place + '.json')).text());
  location = 'index.html';
}}
</script>
''', encoding='utf-8')

stamp = f'{name} ({datetime.date.today().isoformat()})'
gj = g / 'game.js'; src = gj.read_text(encoding='utf-8')
assert "const BUILD = 'dev';" in src, 'game.js has no BUILD line to stamp'
gj.write_text(src.replace("const BUILD = 'dev';", f"const BUILD = {stamp!r};"), encoding='utf-8')

lines = [f'Hollowmarch {stamp}', 'Double-click play.cmd (or run python play.py): it serves this folder and opens playtest.html.', '']
for f in sorted(OUT.rglob('*')):
    if f.is_file() and f.name != 'BUILD.txt':
        lines.append(f'{hashlib.sha256(f.read_bytes()).hexdigest()[:16]}  {f.relative_to(OUT).as_posix()}')
(OUT / 'BUILD.txt').write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(f'built {OUT} ({len(lines) - 3} files)')
