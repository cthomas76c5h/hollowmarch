# Narrative invariants over simulated campaigns (docs/DIRECTION.md, the fourth pass): what the story says must agree
# with what the save holds, on every route the sims take. The third blind read found the sceptre bug by reading; these
# checks read every transcript the same way, mechanically.
# Run: python -I tools/invariants.py <run_dir> [<run_dir> ...]   (reads the *.talk.json the campaign sims write)
#   1. the fallen don't speak: no page is spoken by someone already dead when it is said (classic mode; needs the
#      harness's `gone` list on each talk, tools/playthrough-harness.js)
#   2. Morvane's "... I found myself" names only regalia the company never received
#   3. no page is spoken by a raw, unnamed speaker key (a typo shows the key on screen)
# Exit status 1 if any route breaks one; each finding names the file, the scene and the line.
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / 'rules' / 'campaign.js').read_text(encoding='utf-8')
cast_block = src[src.index('export const CAST = {'):]
CAST = dict(re.findall(r"^  (\w+): \{ name: '([^']*)'", cast_block[:cast_block.index('\n};')], re.M))
REGALIA = {'crown': 'Crown of Avarre', 'sceptre': 'Sceptre of Avarre', 'ring': 'The Hollow Ring'}
SAID = {'crown': 'the crown', 'sceptre': 'the sceptre', 'ring': 'the ring'}

def name_of(who):
    return CAST.get(who, who)

def check(path):
    found = []
    talk = json.loads(path.read_text(encoding='utf-8'))
    received = set()
    for i, e in enumerate(talk):
        gone = set(e.get('gone') or [])
        for p in e.get('pages', []):
            who, text = p.get('who'), p.get('text') or ''
            for rid, rname in REGALIA.items():
                if f'Received: {rname}' in text: received.add(rid)
            received |= set(e.get('regalia') or [])  # what the save held as this was said (the harness's snapshot)
            if who and name_of(who) in gone and e.get('where') not in ('battle-end',):
                found.append(f'{path.name} #{i} {e.get("where")}: {name_of(who)} speaks after falling: "{text[:70]}"')
            if who == 'chancellor' and 'I found myself' in text:
                claimed = [rid for rid, said in SAID.items() if said in text.lower().split('i found myself')[0]]
                for rid in claimed:
                    if rid in received:
                        found.append(f'{path.name} #{i}: Morvane says he found {SAID[rid]}, but the company received it')
            if who and re.fullmatch(r'[a-z][A-Za-z]*', who) and who not in CAST:
                found.append(f'{path.name} #{i} {e.get("where")}: unknown speaker key "{who}"')
    return found

if __name__ == '__main__':
    files = [f for d in sys.argv[1:] for f in sorted(pathlib.Path(d).glob('*.talk.json'))]
    bad = [x for f in files for x in check(f)]
    for x in bad: print(x)
    print(f'{len(files)} routes, {len(bad)} findings')
    sys.exit(1 if bad else 0)
