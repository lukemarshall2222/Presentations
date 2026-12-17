# Writes src/data.json: DATA from ../storyboard/frames.js unchanged, plus the Iris MDS and PCA coordinates
# (computed by the same lines as products/fewer-dimensions/src/p2data.py) for S4-5.
# Run: python3 tools/mkdata.py   (from part2/video)
import json, re, os, numpy as np
here = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(here, '..')
src = open(os.path.join(P, '..', 'storyboard', 'frames.js')).read()
D = json.loads(re.search(r'const DATA = (\{.*?\});\n', src).group(1))
I = np.loadtxt(os.path.join(P, '..', '..', 'src', 'data', 'iris.csv'), delimiter=',', skiprows=1)
sp = I[:, 4].astype(int).tolist(); Xi = I[:, :4] - I[:, :4].mean(0)
Dm = np.sqrt(((Xi[:, None] - Xi[None]) ** 2).sum(-1)); Ni = len(Xi); Ji = np.eye(Ni) - 1 / Ni
Bi = -0.5 * Ji @ (Dm ** 2) @ Ji; ev, Vb = np.linalg.eigh(Bi); o = np.argsort(ev)[::-1][:2]; Zm = Vb[:, o] * np.sqrt(ev[o])
w, Wv = np.linalg.eigh(Xi.T @ Xi); Zp = Xi @ Wv[:, ::-1][:, :2]
sg = [1 if np.abs(Zm[:, k] - Zp[:, k]).max() < np.abs(Zm[:, k] + Zp[:, k]).max() else -1 for k in range(2)]
dif = max(np.abs(Zm[:, k] - sg[k] * Zp[:, k]).max() for k in range(2))
D['irisMDS'] = np.round(Zm, 3).tolist(); D['irisPCA'] = np.round(Zp, 3).tolist(); D['irisSp'] = sp
D['irisSign'] = sg; D['irisDiff'] = float(dif)
# squared city distances (millions of km^2) and their margins, for the double-centring table (S4-2)
Dc = np.array(D['D'], float); D2 = Dc ** 2 / 1e6
D['D2'] = np.round(D2, 2).tolist(); D['D2row'] = np.round(D2.mean(1), 2).tolist(); D['D2all'] = round(float(D2.mean()), 2)
json.dump(D, open(os.path.join(P, 'src', 'data.json'), 'w'))
print('sign MDS vs PCA', sg, 'max diff', dif, 'keys', list(D.keys()))
