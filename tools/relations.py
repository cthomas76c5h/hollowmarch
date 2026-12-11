"""The narrative relationship test (DIRECTION.md, "The fifth pass: shared life").

Reads play-through transcripts (`*.talk.json`, from tools/campaign.py) and asks two questions per act:
  1. Which companions share a scene with each other without Wren speaking in it?
  2. Which companions who have joined go quiet: no line and no mention for a whole act?

A pair "talk" in a scene if both of them speak in it and Wren does not. A scene is one talk event (battle talk excluded).
A companion is "heard" in an act if they speak or the narration names them anywhere in it.

  python -I tools/relations.py <transcript or folder> [...]
"""
import itertools
import json
import os
import re
import sys

COMPANIONS = {
    'garran': 'Garran', 'maud': 'Maud', 'ansel': 'Ansel', 'tamsin': 'Tamsin', 'corlis': 'Corlis',
    'seraphine': 'Seraphine', 'rook': 'Rook', 'merrin': 'Merrin',
    'Bryony Marrow': 'Bryony', 'Odile Pennywort': 'Odile', 'Kit Sallow': 'Kit',
}
WEAK = ['Tamsin', 'Merrin', 'Corlis', 'Rook', 'Bryony', 'Odile']  # the fifth pass's six
ACT = {'prologue': 'I', 'stage1': 'I', 'stage2': 'I', 'stage3': 'I',
       'hollowwood': 'II', 'cassiel': 'II', 'avel': 'II', 'exile': 'II', 'capital': 'III'}
NAMED = {short: re.compile(r'\b%s\b' % short) for short in COMPANIONS.values()}


def speakers(event):
    return {COMPANIONS[p['who']] for p in event.get('pages', []) if p.get('who') in COMPANIONS}


def present(event):
    who = set()
    for p in event.get('pages', []):
        if p.get('who') in COMPANIONS:
            who.add(COMPANIONS[p['who']])
        elif p.get('who') is None:
            who.update(s for s, rx in NAMED.items() if rx.search(p.get('text', '')))
    return who


def read(path):
    events = json.load(open(path, encoding='utf-8'))
    pairs, seen = {}, {}
    for e in events:
        act = ACT.get(e.get('seg'), '?')
        here = present(e)
        for s in here:
            seen.setdefault(s, set()).add(act)
        wren = any(p.get('who') == 'wren' for p in e.get('pages', []))
        if wren or e.get('where', '').startswith('battle'):
            continue
        for a, b in itertools.combinations(sorted(speakers(e)), 2):
            pairs.setdefault((a, b), {}).setdefault(act, set()).add(e.get('where'))
    return pairs, seen


def main(args):
    paths = []
    for a in args:
        if os.path.isdir(a):
            for root, _, files in os.walk(a):
                paths += [os.path.join(root, f) for f in files if f.endswith('.talk.json')]
        else:
            paths.append(a)
    total = {}
    for path in sorted(paths):
        pairs, seen = read(path)
        print('\n' + os.path.basename(os.path.dirname(path)) + '/' + os.path.basename(path))
        for w in WEAK:
            mine = sorted((p, v) for p, v in pairs.items() if w in p)
            acts = {act: sorted({(set(p) - {w}).pop() for p, v in mine if act in v}) for act in ('I', 'II', 'III')}
            quiet = [act for act in ('II', 'III') if w in seen and act not in seen[w]]
            line = '  %-8s ' % w + '  '.join('%s: %s' % (act, ', '.join(o) or '-') for act, o in acts.items())
            if w not in seen:
                line += '   (never in the company)'
            elif quiet:
                line += '   QUIET in ' + ', '.join(quiet)
            print(line)
            for act, o in acts.items():
                total.setdefault(w, {}).setdefault(act, 0)
                total[w][act] += bool(o)
    print('\nruns with at least one scene shared away from Wren, per act (of %d):' % len(paths))
    for w in WEAK:
        print('  %-8s ' % w + '  '.join('%s %d' % (a, n) for a, n in total.get(w, {}).items()))


if __name__ == '__main__':
    main(sys.argv[1:] or ['.'])
