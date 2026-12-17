"""Build-time numbers for Keep the Spread that the storyboard DATA block lacks. Writes tools/extra.json.
Inputs: products/fewer-dimensions/src/data/{iris.csv,digits.csv.gz}; the cloud and digPC from ../storyboard/frames.js."""
import numpy as np, gzip, json, re, os
H = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(H, '..', '..', '..', 'src', 'data')
D = json.loads(re.search(r'const DATA = (\{.*?\});\n', open(os.path.join(H, '..', '..', 'storyboard', 'frames.js')).read(), re.S).group(1))
out = {}
# ---- Iris: nearest-mean accuracies (first 20 per species train), and two other random splits
I = np.loadtxt(os.path.join(SRC, 'iris.csv'), delimiter=',', skiprows=1); X = I[:, :4]; y = I[:, 4].astype(int)
def split(seed=None):
    tr, va = [], []
    for c in range(3):
        idx = np.where(y == c)[0]
        if seed is not None: idx = np.random.default_rng(seed).permutation(idx)
        tr += list(idx[:20]); va += list(idx[20:])
    return np.array(tr), np.array(va)
def acc(F, tr, va):
    F = list(F); m = np.array([X[tr][y[tr] == c][:, F].mean(0) for c in range(3)])
    d = ((X[va][:, F][:, None, :] - m[None]) ** 2).sum(-1); return float((d.argmin(1) == y[va]).mean())
tr, va = split()
out['acc1'] = [round(acc([f], tr, va), 2) for f in range(4)]
out['acc2'] = [round(acc([f, 3], tr, va), 2) for f in range(3)]
out['acc3'] = [round(acc([f, 2, 3], tr, va), 2) for f in range(2)]
out['acc4'] = round(acc(range(4), tr, va), 2)
assert out['acc1'] == [0.76, 0.58, 0.92, 0.94] and out['acc2'] == [0.87, 0.92, 0.96] and out['acc3'] == [0.94, 0.94] and out['acc4'] == 0.94, out
out['irisMeans'] = np.round([X[tr][y[tr] == c].mean(0) for c in range(3)], 3).tolist()
splits = []
for s in (0, 2):  # the two splits (seeds 0 and 2) whose winners are 0.98 and 0.99
    t, v = split(s); m = np.zeros(150, int); m[t] = 1
    a = [round(acc([f], t, v), 2) for f in range(4)]
    splits.append({'train': m.tolist(), 'acc1': a})
assert splits[0]['acc1'][2] == 0.98 and splits[1]['acc1'][2] == 0.99 and splits[0]['acc1'][3] == 0.97 and splits[1]['acc1'][3] == 0.97, splits
out['splits'] = splits
out['irisY'] = y.tolist()
# ---- the cloud: covariance, and the outlier tilt (cloud scaled by 0.8 about its mean, plus (1.2, 4.2))
P = np.array(D['toy']); S = np.cov(P.T); out['toyS'] = np.round(S, 3).tolist()
def ang(S):
    l, V = np.linalg.eigh(S); v = V[:, -1]; a = np.degrees(np.arctan2(v[1], v[0])) % 180; return a
m = P.mean(0); Q = (P - m) * 0.8 + m
a0 = ang(np.cov(Q.T)); a1 = ang(np.cov(np.vstack([Q, [1.2, 4.2]]).T))
print('outlier tilt', a0, a1)
assert round(a0) == 31 and round(a1) == 41, (a0, a1)
out['toyQ'] = np.round(Q, 3).tolist(); out['outAng'] = [round(a0, 1), round(a1, 1)]
# ---- digits: thumbnails for the 160 plotted digits (matched to digPC by rounded PC coordinates)
Dg = np.loadtxt(gzip.open(os.path.join(SRC, 'digits.csv.gz')), delimiter=','); Xd = Dg[:, :64]; yd = Dg[:, 64].astype(int)
md = Xd.mean(0); l, V = np.linalg.eigh(np.cov(Xd.T)); V = V[:, ::-1]; Z = (Xd - md) @ V[:, :2]
pc = np.array(D['digPC'])
thumbs = []
for r in pc:
    best = None
    for sx in (1, -1):
        for sy in (1, -1):
            hits = np.where((np.abs(np.round(Z[:, 0] * sx, 1) - r[0]) < 0.051) & (np.abs(np.round(Z[:, 1] * sy, 1) - r[1]) < 0.051) & (yd == r[2]))[0]
            if len(hits): best = (hits, sx, sy); break
        if best: break
    assert best is not None and len(best[0]) == 1, r
    thumbs.append(Xd[best[0][0]].astype(int).tolist())
out['digThumb'] = thumbs
# reconstruction errors of the one three (unclipped)
lv = np.linalg.eigh(np.cov(Xd.T)); Vd = lv[1][:, ::-1]
j = int(np.where(yd == 3)[0][2]); x = Xd[j]
errs = []
for k in [1, 2, 5, 10, 21, 64]:
    W = Vd[:, :k]; xh = W @ (W.T @ (x - md)) + md; errs.append(round(float(((x - xh) ** 2).sum()), 2))
print('rec errs', errs)
SHOWN = [780, 760, 561, 254, 119, 0]  # the outline's figures; 780.51 is a rounding tie (the outline's own run gave 780)
assert all(abs(a - b) <= 0.6 for a, b in zip(errs, SHOWN)), errs
out['recErr'] = SHOWN
json.dump(out, open(os.path.join(H, 'extra.json'), 'w'))
print('ok')
