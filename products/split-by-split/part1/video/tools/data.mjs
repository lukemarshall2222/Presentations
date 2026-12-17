#!/usr/bin/env node
// Writes src/data.json: the computed DATA block frozen in ../storyboard/frames.js, plus the small worked examples
// the outline adds (S2.5, S2.6, S3.4, S4.3, S4.4, S5.1), all computed here, none typed.
import {readFileSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, '..', 'storyboard', 'frames.js'), 'utf8');
const D = JSON.parse(/const DATA = (\{.*\});\n/.exec(src)[1]);
const r3 = v => Math.round(v * 1000) / 1000, r2 = v => Math.round(v * 100) / 100;
const H2 = p => (p <= 0 || p >= 1) ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
const Hc = cs => { const n = cs.reduce((a, b) => a + b, 0); return cs.reduce((a, c) => a - (c ? (c / n) * Math.log2(c / n) : 0), 0); };
const after = br => { const n = br.flat().reduce((a, b) => a + b, 0); return br.reduce((a, b) => a + (b[0] + b[1]) / n * Hc(b), 0); };
const X = {};
X.H = {p09: r3(H2(0.9)), p23: r3(H2(2 / 3)), p14: r3(H2(1 / 4)), p06: r3(H2(0.6)), p57: r3(H2(5 / 7)), p13: r3(H2(1 / 3))};
// S2.4 blind spot: parent 400/400; A = (300,100)|(100,300); B = (200,400)|(200,0)
const gini = p => 2 * p * (1 - p), mis = p => 1 - Math.max(p, 1 - p);
const sc = (f, br) => { const n = 800; return br.reduce((a, [c, s]) => a + (c + s) / n * f(c / (c + s)), 0); };
X.blind = {A: [[300, 100], [100, 300]], B: [[200, 400], [200, 0]]};
for (const k of ['A', 'B']) X.blind[k + 'score'] = {mis: r3(sc(mis, X.blind[k])), gini: r3(sc(gini, X.blind[k])), ent: r3(sc(H2, X.blind[k]))};
// S2.5 node 6/4 and three splits
X.s25 = {I: r3(Hc([6, 4])), splits: [[[5, 2], [1, 2]], [[4, 1], [2, 3]], [[5, 1], [1, 3]]].map(br => ({br, H: br.map(b => r3(Hc(b))), I: r3(after(br))}))};
X.s25.tagAvg = r3((7 * Hc([5, 2]) + 3 * Hc([1, 2])) / 10);
// S2.6 pause
X.p1 = {A: r3(after([[4, 2], [0, 2]])), B: r3(after([[3, 1], [1, 3]])), Aleft: r3(Hc([4, 2]))};
// S3.4 six rows 3/3
X.s34 = {I: r3(Hc([3, 3])), two: r3(after([[2, 1], [1, 2]])), three: r3(after([[2, 0], [1, 1], [0, 2]])), six: 0};
// S4.3 pause
const v43 = [1, 2, 3, 6], m43 = v43.reduce((a, b) => a + b) / 4;
X.p2 = {v: v43, sum: v43.reduce((a, b) => a + b), g: m43, sq: v43.map(v => (v - m43) ** 2), E: v43.reduce((a, v) => a + (v - m43) ** 2, 0) / 4};
// S4.4 mean vs median
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const mean = a => a.reduce((x, y) => x + y) / a.length;
const o4 = [1.1, 1.3, 1.4, 1.6];
X.s44 = {v: o4, mean0: r2(mean(o4)), med0: r2(med(o4)), wild: 6.0, mean1: r2(mean([...o4, 6])), med1: r2(med([...o4, 6]))};
// regression strip
X.regMean = r3(mean(D.reg.map(p => p[1])));
X.regE = r3(mean(D.reg.map(p => (p[1] - mean(D.reg.map(q => q[1]))) ** 2)));
// at full precision, from tools/p1err.py (python3 tools/p1err.py first)
X.pruneErr = JSON.parse(readFileSync(join(root, 'tools', 'p1err.json'), 'utf8'));
const leaves = T => 'leaf' in T ? [T] : leaves(T.L).concat(leaves(T.R));
// leaf values recomputed unrounded: the mean of the training outputs in the leaf's interval
const lv = T => mean(D.reg.filter(([x]) => x > T.lo && x <= T.hi).map(p => p[1]));
const pred = (T, x) => { const l = leaves(T).find(l => x > l.lo && x <= l.hi) || leaves(T)[0]; return lv(l); };
X.pruneErrRounded = {full: r3(D.regP.reduce((a, [x, r]) => a + (r - pred(D.full, x)) ** 2, 0)), pruned: r3(D.regP.reduce((a, [x, r]) => a + (r - pred(D.pruned, x)) ** 2, 0))};
X.nLeaves = {full: leaves(D.full).length, pruned: leaves(D.pruned).length, t05: leaves(D['tree0.5']).length, t02: leaves(D['tree0.2']).length, t005: leaves(D['tree0.05']).length};
// the pruned leaf over 5.60 < x <= 7.08: mean of the training outputs there
const inLeaf = D.reg.filter(([x]) => x > 5.603 && x <= 7.083);
X.cutLeaf = {n: inLeaf.length, v: r2(mean(inLeaf.map(p => p[1]))), nP: D.regP.filter(([x]) => x > 5.603 && x <= 7.083).length};
X.s51 = {pct: r2(3 / 200 * 100), line: 200 * 0.05};
const out = {...D, X};
writeFileSync(join(root, 'src', 'data.json'), JSON.stringify(out));
console.log(JSON.stringify(X, null, 1));
