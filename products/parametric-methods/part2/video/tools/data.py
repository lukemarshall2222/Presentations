# Writes src/data.json for "Just Wiggly Enough": the stored SIM block of ../storyboard/frames.js plus what the
# remake computes new (OUTLINE.md Appendix A / C.6). Every number on screen is read from data.json.
# Run from the video folder:  python3 tools/data.py
import json, re, math
import numpy as np

ROOT = __file__.rsplit('/tools/', 1)[0]
src = open(ROOT + '/../storyboard/frames.js').read()
SIM = json.loads(re.search(r'const SIM = (\{.*?\});\n', src).group(1))
f = lambda x: 2 * np.sin(1.5 * x)
G = np.linspace(0, 5, 41)
r3 = lambda a: np.round(np.asarray(a, float), 3).tolist()
def chk(c, m):
    if not c: raise SystemExit('check failed: ' + m)

out = {'sim': SIM}

# ---- the twenty points (SIM.cold) and their fits
cx, cr = np.array(SIM['cold']['x']), np.array(SIM['cold']['r'])
w1 = np.polyfit(cx, cr, 1); w3 = np.polyfit(cx, cr, 3); w8 = np.polyfit(cx, cr, 8)
chk(np.abs(np.polyval(w1, G) - SIM['cold']['line']).max() < 2e-3, 'line')
chk(np.abs(np.polyval(w3, G) - SIM['cold']['p3']).max() < 2e-3, 'p3')
chk(np.abs(np.clip(np.polyval(w8, G), -8, 8) - SIM['cold']['p8']).max() < 0.02, 'p8')
FX = np.linspace(-0.4, 5.4, 233)  # fine grid, wider than the data, for S0-1
A = [[len(cx), cx.sum()], [cx.sum(), (cx ** 2).sum()]]
y = [cr.sum(), (cr * cx).sum()]
rbar = cr.mean(); sst = ((cr - rbar) ** 2).sum()
sse = lambda w: ((cr - np.polyval(w, cx)) ** 2).sum()
out['cold'] = {
    'fx': r3(FX), 'line': r3(np.polyval(w1, FX)), 'p3': r3(np.polyval(w3, FX)), 'p8': r3(np.polyval(w8, FX)),
    'w1': r3(w1[::-1]), 'w3': r3(w3[::-1]), 'A': r3(A), 'y': r3(y), 'rbar': round(rbar, 3), 'sst': round(sst, 2),
    'sse1': round(sse(w1), 2), 'sse3': round(sse(w3), 2), 'rse1': round(sse(w1) / sst, 3), 'rse3': round(sse(w3) / sst, 3),
    'w8': [float('%.10g' % v) for v in w8[::-1]],
    'p8_m02': round(float(np.polyval(w8, -0.2)), 2), 'p8_52': round(float(np.polyval(w8, 5.2)), 2),
    # order-3 pieces w_j x^j on [0, 5]
    'pieces': [r3(w3[::-1][j] * G ** j) for j in range(4)],
}
chk(abs(out['cold']['rse1'] - 0.953) < 1e-3 and abs(out['cold']['rse3'] - 0.393) < 1e-3, 'E_RSE')
chk(abs(out['cold']['p8_m02'] - 7.55) < 0.01 and abs(out['cold']['p8_52'] + 4.22) < 0.01, 'p8 beyond')

# ---- S3-2 / S3-3: the five samples (seed 5, as data2.py), order-5 fits for the tissues
rng = np.random.default_rng(11); _ = rng.uniform(0, 5, 20); _ = rng.normal(0, 1, 20)
rng = np.random.default_rng(5)
DS = []
for i in range(5):
    xx = rng.uniform(0, 5, 20); rr = f(xx) + rng.normal(0, 1, 20); DS.append((xx, rr))
chk(np.abs(np.round(DS[0][0], 3) - SIM['ds0']['x']).max() < 1e-9, 'ds0 regenerated')
for k in ('1', '3', '5'):
    for i, (xx, rr) in enumerate(DS):
        chk(np.abs(np.clip(np.polyval(np.polyfit(xx, rr, int(k)), G), -6, 6) - SIM['fits'][k]['fits'][i]).max() < 0.02, f'fit {k}/{i}')
out['samples'] = [{'x': r3(xx), 'r': r3(rr)} for xx, rr in DS]
spread = {}
for k in ('1', '3', '5'):
    F = np.array(SIM['fits'][k]['fits'])
    spread[k] = [round(float(F[:, j].max() - F[:, j].min()), 2) for j in (0, 20, 40)]
out['spread'] = spread
F5 = np.array(SIM['fits']['5']['fits'])
out['pair'] = [round(float(abs(F5[1, 20] - F5[4, 20])), 2), round(float(abs(F5[1, 40] - F5[4, 40])), 2)]
chk(spread['5'] == [3.86, 1.36, 6.09] and spread['1'] == [1.61, 0.64, 1.92], 'spread gauges')
chk(out['pair'] == [0.57, 6.09], 'picked pair')
out['ftrue'] = r3(f(G))

# ---- S4-1: the validation run (seed 0, as data2.py)
rng = np.random.default_rng(0)
x = rng.uniform(0, 5, 50); r = f(x) + rng.normal(0, 1, 50); xv = rng.uniform(0, 5, 50); rv = f(xv) + rng.normal(0, 1, 50)
tr, va, cvfits = [], [], []
for k in range(1, 9):
    w = np.polyfit(x, r, k)
    tr.append(round(float(np.mean((np.polyval(w, x) - r) ** 2)), 2)); va.append(round(float(np.mean((np.polyval(w, xv) - rv) ** 2)), 2))
    cvfits.append(r3(np.clip(np.polyval(w, G), -5, 5)))
chk(tr == SIM['cv']['tr'] and va == SIM['cv']['va'], 'cv regenerated')
out['cv'] = {'x': r3(x), 'r': r3(r), 'xv': r3(xv), 'rv': r3(rv), 'fits': cvfits, 'tr': tr, 'va': va}

# ---- S4-2 / S4-3: ridge, order 5
rx, rr = np.array(SIM['ridgeData']['x']), np.array(SIM['ridgeData']['r'])
D = np.vander(rx, 6, increasing=True)
wraw = np.linalg.lstsq(D, rr, rcond=None)[0]
chk(abs(abs(wraw[1:]).max() - SIM['ridge']['0']['maxw']) < 0.01, 'raw max |w|')
def ridge(xx, rr_, lam, k=5):
    # inputs rescaled to [0, 1] (x / 5); intercept not penalised
    Dz = np.vander(xx / 5, k + 1, increasing=True)
    P = lam * np.eye(k + 1); P[0, 0] = 0
    w = np.linalg.solve(Dz.T @ Dz + P, Dz.T @ rr_)
    return w, np.vander(G / 5, k + 1, increasing=True) @ w, float(np.mean((Dz @ w - rr_) ** 2))
rid = {}
for lam, key in ((0, '0'), (1e-3, '1e-3'), (1000, '1000')):
    w, c, mse = ridge(rx, rr, lam)
    rid[key] = {'curve': r3(c), 'w': r3(w), 'mse': round(mse, 2)}
chk(abs(rid['0']['curve'][0] + 2.56) < 0.01 and abs(rid['0']['curve'][-1] - 1.68) < 0.01, 'ridge 0')
chk(abs(rid['1e-3']['curve'][0] + 1.18) < 0.01 and abs(rid['1e-3']['curve'][-1] - 2.56) < 0.01 and rid['1e-3']['mse'] == 1.01, 'ridge 1e-3')
c1000 = np.array(rid['1000']['curve'])
chk(abs(c1000.mean() + 0.31) < 0.01 and c1000.max() - c1000.min() < 0.05, 'ridge 1000 flat')
out['ridge'] = {'x': SIM['ridgeData']['x'], 'r': SIM['ridgeData']['r'], 'mean': round(float(rr.mean()), 2),
                'wraw': r3(wraw), 'curves': rid,
                'srcmax': [0.08, 0.67, 3.47, 6.05]}  # the source's least-squares fits, orders 1-4 (Appendix A.7)
# S4-3: three samples' order-5 fits at small, moderate and large lambda
three = [(cx, cr), (rx, rr), (np.array(SIM['ds0']['x']), np.array(SIM['ds0']['r']))]
bundle = {}
for lam, key in ((0, 'small'), (1e-3, 'mod'), (1000, 'large')):
    bundle[key] = [r3(np.clip(ridge(a, b, lam)[1], -4.5, 4.5)) for a, b in three]
out['bundle'] = bundle
out['bundleMeans'] = [round(float(b.mean()), 2) for a, b in three]
chk(out['bundleMeans'] == [-0.4, -0.3, -0.2], 'sample means')
# five weight bars for S4-3 (the ridge sample, rescaled, lambda = 0 -> large): w1..w5
out['ridgeW'] = {'small': rid['0']['w'][1:], 'large': rid['1000']['w'][1:]}

# ---- S1 numbers
inc = {1: [22, 28, 31, 35, 38, 41, 44, 30, 47, 33], 2: [48, 55, 59, 62, 66, 71, 57], 3: [80, 86, 93, 99, 104]}
N = sum(len(v) for v in inc.values())
est = {}
for k, v in inc.items():
    a = np.array(v, float); m = a.mean(); s2 = ((a - m) ** 2).mean()
    est[k] = {'x': v, 'm': round(m, 2), 's2': round(s2, 2), 's': round(math.sqrt(s2), 2), 'n': len(v), 'p': round(len(v) / N, 3)}
out['cars'] = {'inc': est, 'N': N}
out['bars3'] = {'h': [0.012, 0.020, 0.006], 'log': [round(math.log(v), 2) for v in (0.012, 0.020, 0.006)]}
chk(out['bars3']['log'] == [-4.42, -3.91, -5.12], 'logs')
# pause 1
out['pause1'] = {'mid': 40, 'shift': round(100 * math.log(3) / 20, 2), 'xs': round(40 + 100 * math.log(3) / 20, 2)}
# S1-6: narrow N(0,1) vs wide N(1, 3^2), equal priors
g1 = lambda z: -0.5 * np.log(2 * np.pi) - 0 - z ** 2 / 2
g2 = lambda z: -0.5 * np.log(2 * np.pi) - np.log(3) - (z - 1) ** 2 / 18
roots = np.sort(np.roots([8, 2, -(1 + 18 * np.log(3))]).real)
chk(abs(g1(roots[0]) - g2(roots[0])) < 1e-9, 'roots')
PX = np.linspace(-8, 9, 171)
out['twoT'] = {'roots': [round(float(v), 2) for v in roots], 'px': r3(PX), 'diff': r3(g1(PX) - g2(PX))}
# S1-7 histograms: expected bin heights (for example): one hump N(0, 1.2); two humps at +-2, spread 0.7
from math import erf
Phi = lambda z: 0.5 * (1 + erf(z / math.sqrt(2)))
edges = np.arange(-4.5, 4.51, 0.5)
one = [Phi((b) / 1.2) - Phi((a) / 1.2) for a, b in zip(edges[:-1], edges[1:])]
two = [0.5 * (Phi((b - 2) / 0.7) - Phi((a - 2) / 0.7)) + 0.5 * (Phi((b + 2) / 0.7) - Phi((a + 2) / 0.7)) for a, b in zip(edges[:-1], edges[1:])]
s2two = 4 + 0.49
out['hist'] = {'edges': r3(edges), 'one': r3(np.array(one) / 0.5), 'two': r3(np.array(two) / 0.5), 'twoS': round(math.sqrt(s2two), 2)}
chk(out['hist']['twoS'] == 2.12, 'two-hump s')
# S4-5: -log p(w) for a prior N(0, 1/lambda), lambda = 1, twenty points on [-2, 2]
wl = np.linspace(-2, 2, 20)
out['prior'] = {'w': r3(wl), 'p': r3(np.sqrt(1 / (2 * np.pi)) * np.exp(-wl ** 2 / 2)), 'nl': r3(0.5 * wl ** 2 + 0.5 * np.log(2 * np.pi))}

json.dump(out, open(ROOT + '/src/data.json', 'w'), separators=(',', ':'))
print('ok', {k: out['cold'][k] for k in ('w1', 'A', 'y', 'rbar', 'sst', 'sse1', 'sse3', 'rse1', 'rse3')})
print('ridge', {k: (v['curve'][0], v['curve'][-1], v['mse']) for k, v in rid.items()}, 'wraw', out['ridge']['wraw'])
print('cars', {k: (v['m'], v['s'], v['p']) for k, v in est.items()}, 'roots', out['twoT']['roots'], 'pause', out['pause1'])
b = np.array(bundle['mod']); print('bundle mod spread', np.round(b.max(0) - b.min(0), 2)[::5]); print('small', np.round(np.array(bundle['small']).max(0)-np.array(bundle['small']).min(0),2)[::5])
