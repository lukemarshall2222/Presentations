#!/usr/bin/env python3
"""Writes ../src/data.json for 'One Neuron, One Line': the 50-point sample (same seeds as
products/multilayer-perceptrons/src/data.py, Part 1) and all 1,500 online-update weight vectors."""
import json, os
import numpy as np
sig = lambda a: 1 / (1 + np.exp(-np.clip(a, -50, 50)))
rng = np.random.default_rng(3)
A = rng.normal([-1.0, -0.6], 0.55, (25, 2)); B = rng.normal([1.0, 0.8], 0.55, (25, 2))  # A = C2 (r=0), B = C1 (r=1)
X = np.vstack([A, B]); r = np.r_[np.zeros(25), np.ones(25)]
Xa = np.c_[np.ones(50), X]
w = np.array([0.0, 0.3, -0.6]); eta = 0.1
W = [w.tolist()]; pts = []
for ep in range(30):
    for t in np.random.default_rng(100 + ep).permutation(50):
        y = sig(Xa[t] @ w)
        w = w + eta * (r[t] - y) * Xa[t]
        W.append(w.tolist()); pts.append(int(t))
acc = float(((sig(Xa @ w) > 0.5) == r).mean())
snap = {k: np.round(W[k], 3).tolist() for k in (0, 5, 20, 100, 1500)}
print('snaps', snap, 'acc', acc)
exp = {0: [0, 0.3, -0.6], 5: [0.05, 0.401, -0.45], 20: [0.012, 0.972, -0.074], 100: [0.005, 1.947, 0.71], 1500: [0.473, 4.395, 2.928]}
for k, v in exp.items(): assert np.allclose(snap[k], v, atol=1e-3), (k, snap[k], v)
wrong = [int(((sig(Xa @ np.array(W[k])) > 0.5) != r).sum()) for k in range(1501)]
out = dict(C2=np.round(A, 3).tolist(), C1=np.round(B, 3).tolist(), W=np.round(W, 4).tolist(), pt=pts, wrong=wrong, acc=acc)
json.dump(out, open(os.path.join(os.path.dirname(__file__), '..', 'src', 'data.json'), 'w'), separators=(',', ':'))
print('wrong at 0,5,20,100,1500:', [wrong[k] for k in (0, 5, 20, 100, 1500)])
