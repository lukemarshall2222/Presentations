import json, sys
t = json.load(open(__file__.rsplit('/', 2)[0] + '/timing.json'))
for fid in sys.argv[1:]:
    f = t[fid]
    print(fid, f['duration'], f['cues'], f['gaps'])
    print(' '.join(f"{w['w']}@{w['s']:.2f}" for w in f['words']))
