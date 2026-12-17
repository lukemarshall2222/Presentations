# Recomputes the 60 fresh (held-out) points of the 60-point sample: same seed and draw order as src/p2data.py.
import json, sys, numpy as np
rng = np.random.default_rng(11)
f = lambda x: np.sin(2 * x) + 0.3 * x
xs = np.sort(rng.uniform(-3, 3, 60)); ys = f(xs) + rng.normal(0, 0.15, 60)
xv = np.sort(rng.uniform(-3, 3, 60)); yv = f(xv) + rng.normal(0, 0.15, 60)
json.dump({'xs': np.round(xs, 2).tolist(), 'xv': np.round(xv, 2).tolist(), 'yv': np.round(yv, 3).tolist()}, open(sys.argv[1], 'w'))
