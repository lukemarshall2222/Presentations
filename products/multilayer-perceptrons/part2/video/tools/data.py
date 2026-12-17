#!/usr/bin/env python3
"""Writes src/data.json for Errors Flow Backward.

Takes the computed DATA block of ../storyboard/frames.js (from products/multilayer-perceptrons/src/data.py:
xor restarts, the sin 6x run, the worked step) and adds what the outline says to compute at build time:
the 20-epoch running mean of the training error (S4.2), the five-bump sum (S4.4), the illustrative smooth
function and its compartment levels (S2.2), and checks of every number quoted on screen.
Run from anywhere: python3 tools/data.py
"""
import json, math, re
from pathlib import Path
import numpy as np

here = Path(__file__).resolve().parent
src = (here / '..' / '..' / 'storyboard' / 'frames.js').read_text()
m = re.search(r'const DATA = (\{.*?\});\n', src)
D = json.loads(m.group(1))

def near(a, b, e=5e-4):
    assert abs(a - b) <= e, (a, b)

sig = lambda a: 1.0 / (1.0 + np.exp(-a))

# ---- worked step (S3.4, Appendix A.5)
x, r, w0, w1, v0, v1, eta = 1.0, 1.0, 0.0, 0.5, 0.1, 0.8, 1.0
z = sig(w0 + w1 * x); y = v0 + v1 * z; err = r - y
dv1 = eta * err * z; dw1 = eta * err * v1 * z * (1 - z) * x
near(round(z, 3), 0.622); near(round(y, 3), 0.598); near(round(err, 3), 0.402)
near(round(dv1, 3), 0.250, 1e-3); near(round(dw1, 3), 0.076, 1e-3)
near(round(v1 + dv1, 3), 1.050, 1e-3); near(round(w1 + dw1, 3), 0.576, 1e-3)
near(1 - round(z, 3), 0.378)
W = D['worked']
near(W['z'], 0.622); near(W['y'], 0.598); near(W['err'], 0.402); near(W['dv'], 0.25); near(W['dw'], 0.076)

# ---- sin 6x run (S4.1-S4.3)
S = D['sin']
assert len(S['xt']) == 20 and len(S['xv']) == 20
curve = np.array(S['curve'])  # curve[i] = (training, validation) MSE after epoch i + 1
assert curve.shape == (300, 2)
near(curve[99, 0], 0.103); near(curve[99, 1], 0.164)
near(curve[199, 0], 0.118); near(curve[199, 1], 0.172)
near(curve[299, 0], 0.020); near(curve[299, 1], 0.056)
assert int(np.argmax(curve[:, 0])) == 1 and curve[:, 1].max() < 1.2
above = int((curve[:, 1] > curve[:, 0]).sum())
assert above >= 296, above  # 297 in the unrounded run; one tie after rounding
tr = curve[:, 0]
run = [float(np.mean(tr[max(0, i - 19):i + 1])) for i in range(300)]  # trailing 20-epoch running mean
S['run20'] = [round(v, 4) for v in run]
Wf = S['W']; Vf = S['V'][0]
near(Wf[0][1], 11.787); near(Wf[0][0], -0.37); near(Wf[1][1], 3.833); near(Wf[1][0], -1.424)
near(Vf[0], -0.647); near(Vf[1], 3.100); near(Vf[2], -3.441)
S['step1'] = round(-Wf[0][0] / Wf[0][1], 3)  # 0.031
S['step2'] = round(-Wf[1][0] / Wf[1][1], 3)  # 0.372
near(S['step1'], 0.031); near(S['step2'], 0.372)
g = np.array(S['grid'])
fit = Vf[0] + Vf[1] * sig(Wf[0][0] + Wf[0][1] * g) + Vf[2] * sig(Wf[1][0] + Wf[1][1] * g)
assert np.max(np.abs(fit - np.array(S["out"]))) < 1e-2, np.max(np.abs(fit - np.array(S["out"])))  # W, V stored to 3 dp
lo = int(np.argmin(fit)); hi = int(np.argmax(fit))
S['minAt'] = [round(float(g[lo]), 3), round(float(fit[lo]), 3)]
S['maxAt'] = [round(float(g[hi]), 3), round(float(fit[hi]), 3)]
near(min(S['xt']), -0.471)

# ---- exclusive or restarts (S6.2)
X = D['xor']
assert sum(X['ok']) == 26 and X['fails'] == 14
assert [i for i, o in enumerate(X['ok']) if not o] == [1, 6, 8, 10, 15, 16, 20, 21, 23, 31, 32, 35, 38, 39]
Wx = X['W']
X['cut1'] = round(-Wx[0][0] / Wx[0][1], 2)  # z1 fires when x1 + x2 < 0.42
X['cut2'] = round(-Wx[1][0] / Wx[1][1], 2)  # z2 fires when x1 + x2 > 1.54
near(X['cut1'], 0.42, 6e-3); near(X['cut2'], 1.54, 6e-3)

# ---- five bumps (S4.4): sigmoid(k(x - a)) - sigmoid(k(x - b)), five over [-0.5, 0.5], height sin 6x at the centre
gx = np.linspace(-0.5, 0.5, 201)
k = 60.0
cent = [-0.4, -0.2, 0.0, 0.2, 0.4]
bumps = []
for c in cent:
    h = math.sin(6 * c)
    bumps.append({'c': c, 'h': round(h, 4), 'y': [round(float(v), 4) for v in h * (sig(k * (gx - c + 0.1)) - sig(k * (gx - c - 0.1)))]})
tot = np.sum([b['y'] for b in bumps], axis=0)
D['bumps'] = {'x': [round(float(v), 4) for v in gx], 'k': k, 'list': bumps, 'sum': [round(float(v), 4) for v in tot]}

# ---- the illustrative smooth function of S2.2 and its compartments
f = lambda t: 0.5 + 0.28 * np.sin(2 * np.pi * (t - 0.1)) + 0.08 * np.sin(6 * np.pi * t)
fx = np.linspace(0, 1, 241)
comp = {}
for n in (6, 12, 24):
    c = (np.arange(n) + 0.5) / n
    comp[str(n)] = [round(float(v), 4) for v in f(c)]
D['smooth'] = {'x': [round(float(v), 4) for v in fx], 'y': [round(float(v), 4) for v in f(fx)], 'comp': comp}

# ---- the four-sigmoid step plot of S4.4 is drawn from its formula; the hand-made XOR net from Appendix A.9
out = here / '..' / 'src' / 'data.json'
out.write_text(json.dumps(D, separators=(',', ':')))
print('wrote', out.resolve(), 'bytes', out.stat().st_size, 'minAt', S['minAt'], 'maxAt', S['maxAt'])
