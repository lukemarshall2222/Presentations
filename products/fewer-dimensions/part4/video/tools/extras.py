# Adds values computed at build time to src/data.json (run after tools/extract.mjs), with numpy, following
# products/fewer-dimensions/src/p4data.py (same neighbour counts, regulariser and kernels).
import json, os, numpy as np
here = os.path.dirname(os.path.abspath(__file__)); fn = os.path.join(here, '..', 'src', 'data.json')
src = os.path.join(here, '..', '..', '..', 'src', 'data', 'iris.csv')
D0 = json.load(open(fn)); out = {}
R = lambda a, n=3: np.round(np.asarray(a, float), n).tolist()
# the spiral at full precision, regenerated exactly as p4data.py does (spX in data.json is rounded to 3 places)
rng = np.random.default_rng(4); a_, b_ = 0.6, 0.32; th = np.linspace(1.2 * np.pi, 4.6 * np.pi, 4000)
P_ = np.c_[(a_ + b_ * th) * np.cos(th), (a_ + b_ * th) * np.sin(th)]
seg = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P_, axis=0), axis=1))]
N = 160; idx = np.searchsorted(seg, np.linspace(0, seg[-1], N)).clip(0, len(P_) - 1)
X = P_[idx] + rng.normal(scale=0.03, size=(N, 2)); arc = np.array(D0['spArc'])
assert np.abs(X - np.array(D0['spX'])).max() < 6e-4
D = np.sqrt(((X[:, None] - X[None]) ** 2).sum(-1))
def spear(u, v):
    ru = np.argsort(np.argsort(u)); rv = np.argsort(np.argsort(v)); return abs(np.corrcoef(ru, rv)[0, 1])
# --- Isomap graph at eps 0.6: check the edge count, then the shortest path of the marked pair (Dijkstra)
E = [[i, j] for i in range(N) for j in range(i + 1, N) if D[i, j] <= 0.6]
assert len(E) == len(D0['spEdges']) == 317, len(E)
i0, j0 = D0['spPair'][0], D0['spPair'][1]
def dijkstra(eps, a):
    dist = np.full(N, np.inf); prev = -np.ones(N, int); dist[a] = 0; done = np.zeros(N, bool)
    for _ in range(N):
        u = int(np.argmin(np.where(done, np.inf, dist)));
        if not np.isfinite(dist[u]): break
        done[u] = True
        for v in np.where(D[u] <= eps)[0]:
            if v != u and dist[u] + D[u, v] < dist[v]: dist[v] = dist[u] + D[u, v]; prev[v] = u
    return dist, prev
dist, prev = dijkstra(0.6, j0); path = [i0]
while path[-1] != j0: path.append(int(prev[path[-1]]))
out['isoPath'] = path[::-1]; out['isoPathLen'] = round(float(dist[i0]), 2); print('path', len(path), 'len', out['isoPathLen'])
distB, prevB = dijkstra(2.2, j0); pb = [i0]
while pb[-1] != j0: pb.append(int(prevB[pb[-1]]))
out['isoPathBad'] = pb[::-1]; out['isoPathBadLen'] = round(float(distB[i0]), 2); print('bad path', out['isoPathBad'], out['isoPathBadLen'])
# --- eps 0.3: connected components
A3 = (D <= 0.3); comp = -np.ones(N, int); c = 0
for s in range(N):
    if comp[s] >= 0: continue
    st = [s]; comp[s] = c
    while st:
        u = st.pop()
        for v in np.where(A3[u])[0]:
            if comp[v] < 0: comp[v] = c; st.append(v)
    c += 1
out['eps03Comp'] = comp.tolist(); out['eps03Edges'] = [[i, j] for i in range(N) for j in range(i + 1, N) if D[i, j] <= 0.3]
print('eps 0.3 components', c, 'edges', len(out['eps03Edges']))
# --- PCA axis of the spiral (mean and first direction), checked against spPCA
mu = X.mean(0); l, V = np.linalg.eigh((X - mu).T @ (X - mu)); v = V[:, -1]
zp = (X - mu) @ v
if np.corrcoef(zp, D0['spPCA'])[0, 1] < 0: v = -v; zp = -zp
assert np.abs(zp - np.array(D0['spPCA'])).max() < 0.01
out['pcaMu'] = R(mu, 4); out['pcaDir'] = R(v, 4)
# --- LLE, k = 8, as p4data.py: weights of point 80 (checked) and the four smallest eigenvectors of M
k = 8; W = np.zeros((N, N))
def lw(x, nb):
    Z = X[nb] - x; Cm = Z @ Z.T; Cm += np.eye(len(nb)) * 1e-3 * np.trace(Cm); w = np.linalg.solve(Cm, np.ones(len(nb))); return w / w.sum()
for i in range(N):
    nb = np.argsort(D[i])[1:k + 1]; W[i, nb] = lw(X[i], nb)
assert np.allclose(np.round(W[80, D0['lleW']], 3), D0['lleWv'])
M = (np.eye(N) - W).T @ (np.eye(N) - W); ev, U = np.linalg.eigh(M)
print('LLE eig', ev[:4].round(6), 'v0 ptp', np.ptp(U[:, 0]))
out['lleEig'] = R(ev[:4], 6)
vecs = []
for q in range(4):
    u = U[:, q] * (np.sign(np.corrcoef(U[:, q], arc)[0, 1]) if np.ptp(U[:, q]) > 1e-6 else np.sign(U[0, q])); vecs.append(R(u / np.abs(u).max(), 3))
out['lleVecs'] = vecs
rec = W[80] @ X; out['lleRec80'] = R(rec, 4); print('LLE rebuild of 80 error', np.linalg.norm(rec - X[80]))
# a new point beside the curve (illustration): its 8 neighbours, weights, and placed coordinate
xn = (X[110] + X[111]) / 2 + 0.08 * (X[110] + X[111]) / np.linalg.norm(X[110] + X[111])
dn = np.linalg.norm(X - xn, axis=1); nbn = np.argsort(dn)[:k]; wn = lw(xn, nbn)
zl = np.array(D0['spLLE']); out['lleNew'] = {'x': R(xn, 3), 'nb': nbn.tolist(), 'w': R(wn, 3), 'z': round(float(wn @ zl[nbn]), 3)}
print('new point', out['lleNew'])
# --- Laplacian on the spiral: the kernel width, for the S3-1 tabs
A = np.zeros((N, N))
for i in range(N): A[i, np.argsort(D[i])[1:9]] = 1
A = np.maximum(A, A.T); sig = float(np.median(D[A > 0])); out['lapSig'] = round(sig, 4); print('lap sigma', sig)
# --- Iris: standardised, the 10-neighbour graph (symmetrised), cross-species links
I = np.loadtxt(src, delimiter=',', skiprows=1, usecols=(0, 1, 2, 3)); y = np.loadtxt(src, delimiter=',', skiprows=1, usecols=4).astype(int)
assert (y == np.array([p[2] for p in D0['irisPCA']])).all()
Is = (I - I.mean(0)) / I.std(0); DI = np.sqrt(((Is[:, None] - Is[None]) ** 2).sum(-1)); n = len(I)
AI = np.zeros((n, n))
for i in range(n): AI[i, np.argsort(DI[i])[1:11]] = 1
AI = np.maximum(AI, AI.T); EI = [[i, j] for i in range(n) for j in range(i + 1, n) if AI[i, j]]
cross = [e for e in EI if (y[e[0]] == 0) != (y[e[1]] == 0)]
out['irisEdges'] = EI; out['irisCross'] = cross; print('iris edges', len(EI), 'setosa-vs-rest links', len(cross))
# --- t-SNE starting clouds: the first draw of default_rng(seed), as tsne() in p4data.py; normalised for drawing
for sd in (0, 1):
    Y0 = np.random.default_rng(sd).normal(scale=1e-2, size=(n, 2)); Y0 -= Y0.mean(0); out[f'tsneStart{sd}'] = R(Y0 / np.abs(Y0).max(), 3)
# --- S4-5: one flower and its five nearest flowers on run 1's map, and where they sit in four dimensions
T0 = np.array([p[:2] for p in D0['tsne0']]); DT = np.sqrt(((T0[:, None] - T0[None]) ** 2).sum(-1))
best = None
for r in range(50, 100):  # a versicolor flower, whose map neighbours are also among its nearest in 4-D
    nb5 = np.argsort(DT[r])[1:6]; rank4 = np.argsort(np.argsort(DI[r]))[nb5]
    sc = rank4.max()
    if best is None or sc < best[0]: best = (sc, r, nb5.tolist(), rank4.tolist())
print('S4-5 flower', best)
out['mapPick'] = {'r': best[1], 'nb': best[2], 'rank4': best[3]}
D0.update(out); json.dump(D0, open(fn, 'w')); print('wrote', fn)
