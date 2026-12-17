# Build-time numbers for S2.2 and S2.3 (Appendix A.6), from the 1,797 8x8 digits, written into ../src/data.json.
# Same LDA as the series' p3data.py: PCA to the nonzero-variance directions, then S_W^-1 S_B, 2-D coordinates standardised.
import numpy as np, json, gzip, os, sys
here = os.path.dirname(os.path.abspath(__file__))
D = np.loadtxt(gzip.open(os.path.join(here, '../../../src/data/digits.csv.gz')), delimiter=',')
Xd = D[:, :64]; yd = D[:, 64].astype(int)
md = Xd.mean(0)
Sw = sum((Xd[yd == k] - Xd[yd == k].mean(0)).T @ (Xd[yd == k] - Xd[yd == k].mean(0)) for k in range(10))
Sb = sum((yd == k).sum() * np.outer(Xd[yd == k].mean(0) - md, Xd[yd == k].mean(0) - md) for k in range(10))
rk = np.linalg.matrix_rank(Sw); assert rk == 61, rk
blank = [int(i) for i in np.where(Xd.max(0) == 0)[0]]; assert blank == [0, 32, 39], blank
l, V = np.linalg.eigh(np.cov(Xd.T)); V = V[:, ::-1]; kp = int((l > 1e-8).sum()); P = V[:, :kp]; Xp = (Xd - md) @ P
ev, W = np.linalg.eig(np.linalg.solve(P.T @ Sw @ P, P.T @ Sb @ P)); o = np.argsort(ev.real)[::-1]; ev = ev.real[o]; W = W.real[:, o]
assert np.allclose(ev[:10].round(3), [7.585, 4.791, 4.45, 3.062, 2.178, 1.722, 1.131, 0.769, 0.546, 0.0], atol=1e-3), ev[:10]
Zl = Xp @ W[:, :2]; Zl = (Zl - Zl.mean(0)) / Zl.std(0)
N = [int((yd == k).sum()) for k in range(10)]
M = np.array([Zl[yd == k].mean(0) for k in range(10)])
wo = np.array(N)[:, None] * M
assert np.abs(wo.sum(0)).max() < 1e-8
out_p = os.path.join(here, '../src/data.json')
d = json.load(open(out_p)) if os.path.exists(out_p) else {}
d['digN'] = N
d['digMeanLDA'] = np.round(M, 4).tolist()          # class means in the 2 LDA dims (overall mean is 0)
d['digAvg'] = np.round(md, 3).tolist()               # average image, 64 pixels, 0..16
d['digBlank'] = blank
json.dump(d, open(out_p, 'w'))
print('N', N, 'blank', blank, 'means', np.round(M, 2).tolist())
