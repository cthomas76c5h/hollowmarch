# Summarise a campaign sweep (tools/campaign.py output) as the Milestone 1.5 tables: difficulty and cost by chapter,
# the company's strength as each chapter opens (to see snowballing and survivor bias), roster use, weapons, damage and
# kills by class, waiting, gold, and completion by style.
# usage: python -I tools/sweep_report.py <sweep_dir> [--json <out.json>] [--compare <baseline.json>]
import sys, json, glob, os, collections, statistics as st

ORDER = ['prologue', 'smoke', 'band', 'greywater', 'crownfall', 'hollowwood', 'hollowway', 'cassiel', 'harbour', 'avel', 'lamps',
         'exile', 'throne', 'square', 'genealogist', 'processional', 'shaft']
mean = lambda v: round(st.mean(v), 2) if v else None

def summarise(d):
    runs = sorted(glob.glob(os.path.join(d, '*-[0-9]*.json')))
    runs = [r for r in runs if not r.endswith('.talk.json') and '.save.' not in r]
    ch = collections.defaultdict(lambda: collections.defaultdict(list))
    style = collections.defaultdict(lambda: [0, 0])
    acts_all, dmg_cls, kill_cls, weapons, buys = collections.Counter(), collections.Counter(), collections.Counter(), collections.Counter(), collections.Counter()
    waits = attacks = acts_n = 0; coin_end = []; fails = collections.Counter(); top6 = []; breaks, repairs = collections.Counter(), collections.Counter(); repair_coin = 0; boosts = collections.Counter()
    for f in runs:
        dd = json.load(open(f)); m = dd['metrics']; doc = m.get('doctrine') or os.path.basename(f).split('-')[0]
        style[doc][1] += 1; style[doc][0] += 1 if m.get('completed') else 0
        if not m.get('completed'): fails[m.get('failed')] += 1
        else: coin_end.append(m.get('coinEnd'))
        for b in (m.get('buys') or []): buys[b if isinstance(b, str) else json.dumps(b)[:40]] += 1
        for r in (m.get('repairs') or []): repairs[r[0]] += 1; repair_coin += r[1]
        for b in (m.get('boosts') or []): boosts[b[1]] += 1
        run_acts = collections.Counter()
        for e in dd['log']:
            if e.get('type') != 'battle': continue
            n = 'band' if str(e['name']).startswith('band') else e['name']
            c = ch[n]
            for br in (e.get('breaks') or []): breaks[br[1]] += 1
            c['won'].append(e['result'] == 'blue'); c['turns'].append(e['turns']); c['down'].append(len(e.get('blueDown') or []))
            if e.get('attempt') == 1: c['first'].append(e['result'] == 'blue')
            mu = e.get('matchup') or {}
            if mu.get('dealt') is not None: c['dealt'].append(mu['dealt']); c['taken'].append(mu.get('taken') or 0)
            if (mu.get('blue') or {}).get('level') is not None: c['blv'].append(mu['blue']['level']); c['rlv'].append((mu.get('red') or {}).get('level') or 0)
            t = e.get('tel')
            if not t: continue
            if e.get('attempt') == 1:
                lv = [r[2] for r in t['start']['roster']]
                if lv: c['lvmean'].append(st.mean(lv)); c['lvtop'].append(st.mean(sorted(lv)[-6:])); c['lvspread'].append(max(lv) - min(lv))
                c['coin'].append(t['start']['coin'])
            acts_all.update(t['acts']); run_acts.update(t['acts']); dmg_cls.update(t['dmgCls']); kill_cls.update(t['killsCls']); weapons.update(t['weapons'])
            waits += t['waits']; attacks += t['attacks']; acts_n += sum(t['acts'].values()); c['visits'].append(t['visits'])
        if run_acts: tot = sum(run_acts.values()); top6.append(sum(v for _, v in run_acts.most_common(6)) / tot)
    chapters = {}
    for n in sorted(ch, key=lambda k: ORDER.index(k) if k in ORDER else 99):
        c = ch[n]
        chapters[n] = dict(attempts=len(c['won']), win=mean([1 if x else 0 for x in c['won']]), firstTry=mean([1 if x else 0 for x in c['first']]), turns=mean(c['turns']), down=mean(c['down']),
                           dealt=mean(c['dealt']), taken=mean(c['taken']), blueLv=mean(c['blv']), redLv=mean(c['rlv']), lvMean=mean(c['lvmean']), lvTop6=mean(c['lvtop']), lvSpread=mean(c['lvspread']), coin=mean(c['coin']), visits=mean(c['visits']))
    tot_d, tot_k = sum(dmg_cls.values()) or 1, sum(kill_cls.values()) or 1
    return dict(runs=len(runs), finished=sum(v[0] for v in style.values()), byStyle={k: f'{v[0]}/{v[1]}' for k, v in style.items()}, fails=dict(fails), chapters=chapters,
                top6Share=mean(top6), waitShare=round(waits / acts_n, 3) if acts_n else None, attackShare=round(attacks / acts_n, 3) if acts_n else None,
                acts=dict(acts_all.most_common()), dmgByClass={k: round(v / tot_d, 3) for k, v in dmg_cls.most_common()}, killsByClass={k: round(v / tot_k, 3) for k, v in kill_cls.most_common()},
                weapons=dict(weapons.most_common(20)), buys=dict(buys.most_common(20)), coinEnd=sorted(coin_end), breaks=dict(breaks.most_common(10)), repairs=dict(repairs.most_common(10)), repairCoin=repair_coin, boosts=dict(boosts))

def show(S, base=None):
    print(f"runs {S['runs']}, finished {S['finished']}  {S['byStyle']}  fails {S['fails']}")
    hdr = f"{'chapter':13} {'att':>4} {'win':>5} {'1st':>5} {'turns':>6} {'down':>5} {'dealt':>6} {'taken':>6} {'bLv':>5} {'rLv':>5} {'lvTop6':>6} {'coin':>6}"
    print(hdr)
    for n, c in S['chapters'].items():
        b = (base or {}).get('chapters', {}).get(n)
        f = lambda k, p=2: '-' if c[k] is None else f'{c[k]:.{p}f}'
        line = f"{n:13} {c['attempts']:4} {f('win'):>5} {f('firstTry'):>5} {f('turns',1):>6} {f('down'):>5} {f('dealt'):>6} {f('taken'):>6} {f('blueLv',1):>5} {f('redLv',1):>5} {f('lvTop6',1):>6} {f('coin',0):>6}"
        if b and b.get('win') is not None and c.get('win') is not None: line += f"   (win {b['win']:.2f}, down {b['down']:.2f})"
        print(line)
    print('top-6 share of actions', S['top6Share'], '  waits', S['waitShare'], '  attacks', S['attackShare'])
    print('damage by class', S['dmgByClass']); print('kills by class', S['killsByClass'])
    print('weapons used', S['weapons']); print('buys', S['buys']); print('coin at end', S['coinEnd'])
    print('breaks', S.get('breaks')); print('repairs', S.get('repairs'), 'coin spent mending', S.get('repairCoin')); print('boosters used', S.get('boosts'))

if __name__ == '__main__':
    a = sys.argv[1:]; d = a[0]
    S = summarise(d)
    base = json.load(open(a[a.index('--compare') + 1])) if '--compare' in a else None
    show(S, base)
    if '--json' in a: json.dump(S, open(a[a.index('--json') + 1], 'w'), indent=1)
