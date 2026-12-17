#!/usr/bin/env python3
"""Writes src/data.json: the DATA block of ../storyboard/frames.js, plus the build-time numbers of
OUTLINE.md Appendix A.13, recomputed with the same code, seeds and inputs as ../../src/data.py and verify3.py.
Run from part3/video:  python3 tools/data.py"""
import json, gzip, re, os
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, '..', '..')
DIG = os.path.join(P, '..', '..', 'fewer-dimensions', 'src', 'data', 'digits.csv.gz')
src = open(os.path.join(P, 'storyboard', 'frames.js')).read()
DATA = json.loads(re.search(r'const DATA = (\{.*?\});\n', src).group(1))
sig = lambda a: 1 / (1 + np.exp(-np.clip(a, -50, 50)))
r3 = lambda a: np.round(np.asarray(a, float), 3).tolist()
f = lambda x: np.sin(6 * x)

# S0.1: the 300 fresh points (data.py run_mom, seeds 23, 24)
xv = np.random.default_rng(23).uniform(-.5, .5, 300); rv = f(xv) + np.random.default_rng(24).normal(0, 0.3, 300)
DATA['fresh'] = {'x': r3(xv), 'r': r3(rv)}

# digits, as data.py
D = np.loadtxt(gzip.open(DIG), delimiter=','); Xd = D[:, :64] / 16.0; yd = D[:, 64].astype(int)
rng = np.random.default_rng(41); perm = rng.permutation(len(Xd)); tr_i, te_i = perm[:1200], perm[1200:]
mu, sd = Xd[tr_i].mean(0), Xd[tr_i].std(0) + 1e-9
Xn = (Xd - mu) / sd

def train_cls(Xn, y, H, epochs, eta, seed):
    rng = np.random.default_rng(seed); d = Xn.shape[1]; K = 10
    W = rng.uniform(-0.1, 0.1, (H, d + 1)); V = rng.uniform(-0.1, 0.1, (K, H + 1))
    W0 = W.copy()
    Rm = np.eye(K)[y]
    for ep in range(epochs):
        p = rng.permutation(len(Xn))
        for b in range(0, len(Xn), 32):
            i = p[b:b + 32]; xa = np.c_[np.ones(len(i)), Xn[i]]
            Z = sig(xa @ W.T); Za = np.c_[np.ones(len(i)), Z]; O = Za @ V.T
            O -= O.max(1, keepdims=True); Y = np.exp(O); Y /= Y.sum(1, keepdims=True)
            E = Rm[i] - Y
            back = (E @ V[:, 1:]) * Z * (1 - Z)
            V += eta * E.T @ Za / len(i); W += eta * back.T @ xa / len(i)
    return W, V, W0

W, V, W0 = train_cls(Xn[tr_i], yd[tr_i], 2, 3000, 0.1, 2)
templ = [r3(W[h, 1:].reshape(8, 8)) for h in range(2)]
assert templ == DATA['digits']['templ'], 'retrained templates differ from DATA'
Z = sig(np.c_[np.ones(len(Xn)), Xn] @ W.T)
# S2.4: two held-out digits laid over unit 1: the one that matches it best and one that matches it least,
# among held-out images of different classes (first by index order among ties)
te = np.array(sorted(te_i))
hi = te[np.argmax(Z[te, 0])]
lo_c = [i for i in te if yd[i] != yd[hi]]
lo = lo_c[int(np.argmin(Z[lo_c, 0]))]
DATA['templ'] = {
    'init': [r3(W0[h, 1:].reshape(8, 8)) for h in range(2)],
    'probe': [{'img': r3(Xd[i].reshape(8, 8)), 'cls': int(yd[i]), 'z1': round(float(Z[i, 0]), 3), 'w': r3(Xn[i].reshape(8, 8))} for i in (hi, lo)],
}
print('S2.4 probes', [(int(yd[i]), round(float(Z[i, 0]), 3)) for i in (hi, lo)])

# S2.3: class outlines: the central 80 % of each class's shown points (nearest to the class median), as a convex hull
def hull(pts):
    pts = sorted(map(tuple, pts))
    if len(pts) < 3: return pts
    cr = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo_, up = [], []
    for p in pts:
        while len(lo_) >= 2 and cr(lo_[-2], lo_[-1], p) <= 0: lo_.pop()
        lo_.append(p)
    for p in reversed(pts):
        while len(up) >= 2 and cr(up[-2], up[-1], p) <= 0: up.pop()
        up.append(p)
    return lo_[:-1] + up[:-1]
pts = np.array(DATA['digits']['pts'])
outl = {}
for k in range(10):
    q = pts[pts[:, 2] == k][:, :2]
    m = np.median(q, 0); dd = np.linalg.norm(q - m, axis=1)
    keep = q[dd <= np.quantile(dd, 0.8)]
    outl[k] = {'hull': r3(hull(keep)), 'c': r3(m), 'n': int(len(q))}
DATA['outlines'] = outl

# S3.1-S3.3: the linear autoencoder (data.py / verify3.py, seed 51)
mean = Xd[tr_i].mean(0)
Xc = Xd[tr_i] - mean
C = np.cov(Xc.T); lam, U = np.linalg.eigh(C); U2 = U[:, ::-1][:, :2]
rng = np.random.default_rng(51); We = rng.normal(0, 0.01, (2, 64)); Wd_ = rng.normal(0, 0.01, (64, 2))
for it in range(6000):
    Zc = Xc @ We.T; Xh = Zc @ Wd_.T; E = Xh - Xc
    gWd = E.T @ Zc / len(Xc); gWe = (E @ Wd_).T @ Xc / len(Xc)
    Wd_ -= 0.01 * gWd; We -= 0.01 * gWe
ae_err = np.mean(np.sum((Xc @ We.T @ Wd_.T - Xc) ** 2, 1))
assert round(float(ae_err), 3) == DATA['ae']['ae']
# one held-out digit (the first held-out 3) and its reconstruction
i3 = [i for i in te_i if yd[i] == 3][0]
x = Xd[i3] - mean; xh = Wd_ @ (We @ x) + mean
DATA['aeimg'] = {'x': r3(Xd[i3].reshape(8, 8)), 'xh': r3(np.clip(xh, 0, 1).reshape(8, 8)), 'diff': r3(np.abs(Xd[i3] - xh).reshape(8, 8)),
                 'err': round(float(np.sum((Xd[i3] - xh) ** 2)), 3), 'code': r3(We @ x)}
# the decoder's two columns in the principal plane's coordinates (PC1, PC2), unit length; their angles to PC1
cols = []
for k in range(2):
    c = Wd_[:, k] / np.linalg.norm(Wd_[:, k]); v = U2.T @ c
    cols.append({'v': r3(v / np.linalg.norm(v)), 'deg_pc1': round(float(np.degrees(np.arccos(abs(c @ U2[:, 0])))), 1),
                 'deg_pc2': round(float(np.degrees(np.arccos(abs(c @ U2[:, 1])))), 1)})
c0 = Wd_[:, 0] / np.linalg.norm(Wd_[:, 0]); c1 = Wd_[:, 1] / np.linalg.norm(Wd_[:, 1])
DATA['aeaxes'] = {'cols': cols, 'between': round(float(np.degrees(np.arccos(abs(c0 @ c1)))), 1)}
print('AE axes', DATA['aeaxes'], 'img err', DATA['aeimg']['err'])
# S3.4: the denoising card shows a held-out digit (the first held-out 2)
i2 = [i for i in te_i if yd[i] == 2][0]
DATA['dn'] = {'x': r3(Xd[i2].reshape(8, 8))}
json.dump(DATA, open(os.path.join(HERE, '..', 'src', 'data.json'), 'w'))
print('wrote src/data.json')
