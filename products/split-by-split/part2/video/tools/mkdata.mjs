#!/usr/bin/env node
// Builds src/data.json from the deck's computed DATA block (../storyboard/frames.js) and adds the few values the
// remake computes itself: the univariate tree's cuts (from its leaves), the S3-2 distinct-value example set and its
// thresholds, the LDA line on the diagonal set, and the S3-4 network boundary. Every value is checked here.
import {readFileSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, '..', 'storyboard', 'frames.js'), 'utf8');
const m = /const DATA = (\{.*?\});\n/.exec(src);
const D = JSON.parse(m[1]);
const ok = (c, msg) => { if (!c) throw new Error('check failed: ' + msg); };
const near = (a, b, e = 0.006) => Math.abs(a - b) < e;

// ---- renewal tree (A.1, A.2)
ok(D.rules.map(r => r.n).join() === '39,54,29,28,50', 'rule counts');
ok(D.rules.reduce((a, r) => a + r.n, 0) === 200, '200 customers');
ok(near(D.rules.reduce((a, r) => a + r.support, 0), 1), 'supports add to 1');
ok(D.planA.all_n === 64 && D.planA.new_n === 25 && D.planA.all_y === 0.73 && D.planA.new_y === 0.68, 'plan A');

// ---- 17-point set (A.3)
const cls = D.cls;
ok(cls.length === 17 && cls.filter(p => p[2] === 0).length === 11, '17 points, 11 circles');
for (const [a, b, k] of cls) ok((a <= 4.2 || b <= 4.55) === (k === 0), 'two-question tree is pure');

// ---- covering set (A.4, A.5)
ok(D.pos.length === 20 && D.neg.length === 50, '70 points');
const test = ([i, op, t], p) => op === '<=' ? p[i] <= t : p[i] > t;
let P = D.pos.slice(), N = D.neg.slice();
const gains = [];
D.cover.forEach((r, ri) => {
  let p = P.slice(), n = N.slice();
  r.steps.forEach(st => {
    const N0 = p.length + n.length, P0 = p.length;
    p = p.filter(q => test(st.cond, q)); n = n.filter(q => test(st.cond, q));
    ok(p.length === st.p && n.length === st.n, `rule ${ri + 1} step counts`);
    const g = p.length * (Math.log2(p.length / (p.length + n.length)) - Math.log2(P0 / N0));
    ok(near(g, st.gain, 0.006), `gain ${st.gain} vs ${g}`);
    gains.push({rule: ri, before: [N0, P0], after: [p.length + n.length, p.length], gain: +g.toFixed(2),
      bits0: -Math.log2(P0 / N0), bits1: -Math.log2(p.length / (p.length + n.length))});
  });
  ok(n.length === 0 && p.length === r.covered, 'rule covers no negatives');
  const inBox = q => r.rule.every(c => test(c, q));
  P = P.filter(q => !inBox(q));
});
ok(P.length === 0, 'all positives covered');
ok(near(-Math.log2(20 / 70), 1.807, 0.0005) && near(-Math.log2(14 / 32), 1.193, 0.0005) && near(-Math.log2(14 / 17), 0.280, 0.0005), 'gauge levels');
ok(near(14 * 0.615, 8.61, 0.006) && near(14 * 0.913, 12.78, 0.006) && near(14 * 0.280, 3.92, 0.006), 'rectangles');
// pauses
ok(near(4 * (0 - -1), 4.0) && near(6 * (Math.log2(0.75) + 1), 3.51) && near(Math.log2(0.75), -0.415, 0.0005), 'pause 1');
ok(near((6 - 2) / 8, 0.5) && near((10 - 2) / 12, 0.67), 'pause 2');

// ---- diagonal set (A.8) and the univariate tree's cuts, read off its leaves
const ob = D.ob;
ok(ob.length === 100 && ob.filter(p => p[2] === 0).length === 51, '100 points, 51 circles');
for (const [a, b, k] of ob) ok((b - a - 0.3 > 0) === (k === 1), 'linear node: 0 errors');
const L = D.obLeaves;
ok(L.length === 9, '9 leaves');
for (const [a, b, k] of ob) {
  const lf = L.filter(l => a >= l.lo[0] && a <= l.hi[0] && b >= l.lo[1] && b <= l.hi[1]);
  ok(lf.length >= 1 && lf.every(l => l.k === k), 'leaves are pure');
}
// the 8 questions, in growth order (each a segment inside the region it splits): [axis, value, lo, hi]
const cuts = [
  [0, 3.58, 0, 10], [1, 3.21, 0, 3.58], [0, 2.63, 0, 3.21], [1, 0.745, 0, 2.63],
  [1, 7.795, 3.58, 10], [0, 5.605, 0, 7.795], [1, 4.975, 3.58, 5.605], [0, 8.745, 7.795, 10],
];
// every leaf edge that is not the plane's border lies on one of the cuts
for (const l of L) for (const [ax, v] of [[0, l.lo[0]], [0, l.hi[0]], [1, l.lo[1]], [1, l.hi[1]]])
  if (v > 0 && v < 10) ok(cuts.some(c => c[0] === ax && Math.abs(c[1] - v) < 1e-9), 'cut ' + v);
ok(cuts.length === 8, '8 questions');

// LDA on the diagonal set (shown in S3-2 as the line fitted between the two groups)
const mean = pts => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
const c0 = ob.filter(p => p[2] === 0), c1 = ob.filter(p => p[2] === 1);
const m0 = mean(c0), m1 = mean(c1);
const Sw = [[0, 0], [0, 0]];
for (const [pts, mu] of [[c0, m0], [c1, m1]]) for (const p of pts) {
  const d = [p[0] - mu[0], p[1] - mu[1]];
  Sw[0][0] += d[0] * d[0]; Sw[0][1] += d[0] * d[1]; Sw[1][0] += d[1] * d[0]; Sw[1][1] += d[1] * d[1];
}
const det = Sw[0][0] * Sw[1][1] - Sw[0][1] * Sw[1][0];
const Si = [[Sw[1][1] / det, -Sw[0][1] / det], [-Sw[1][0] / det, Sw[0][0] / det]];
const dm = [m1[0] - m0[0], m1[1] - m0[1]];
const w = [Si[0][0] * dm[0] + Si[0][1] * dm[1], Si[1][0] * dm[0] + Si[1][1] * dm[1]];
const mid = [(m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2];
const w0 = -(w[0] * mid[0] + w[1] * mid[1]);
const ldaErr = ob.filter(p => ((w[0] * p[0] + w[1] * p[1] + w0) > 0) !== (p[2] === 1)).length;
ok(ldaErr === D.lin.lda_errors, `LDA errors ${ldaErr}`);

// ---- S3-2: a seeded 100-point set with all values distinct (for example)
let seed = 20261209;
const rand = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const used = [new Set(), new Set()];
const dist = [];
while (dist.length < 100) {
  const a = Math.round((0.2 + 9.6 * rand()) * 100) / 100, b = Math.round((0.2 + 9.6 * rand()) * 100) / 100;
  if (used[0].has(a) || used[1].has(b)) continue;
  used[0].add(a); used[1].add(b); dist.push([a, b]);
}
const thr = ax => { const v = dist.map(p => p[ax]).sort((x, y) => x - y); return v.slice(1).map((x, i) => +((x + v[i]) / 2).toFixed(3)); };
const thrX = thr(0), thrY = thr(1);
ok(thrX.length === 99 && thrY.length === 99, '99 thresholds each');
const choose = (n, k) => { let r = 1n; for (let i = 0n; i < BigInt(k); i++) r = r * (BigInt(n) - i) / (i + 1n); return r; };
ok(2 * 99 === D.space.d2[0] && 4n * choose(100, 2) === BigInt(D.space.d2[1]), 'd = 2 counts');
ok(10 * 99 === D.space.d10[0] && (1024n * choose(100, 10)).toString() === '17725756883394560', 'd = 10 counts');
ok(5 * 99 === D.space.p3, 'pause 3');
// pairs for the tangle of slanted candidate lines
const pairs = [];
for (let i = 0; i < 140; i++) { const a = Math.floor(rand() * 100); let b = Math.floor(rand() * 100); if (b === a) b = (b + 1) % 100; pairs.push([a, b]); }

// ---- S3-4: conics (A.10) and a small network's boundary (for example)
// f(x) = sum_i a_i tanh(k (u_i . x + b_i)) + c on [0,10]^2; each u_i has a positive x2 part, so f rises with x2 and
// the boundary f = 0 is one curve x2 = g(x1).
const net = {u: [[-0.9, 1], [1.1, 1], [-1.6, 1]], b: [-1.2, -11.2, 9.4], a: [1, 1, 1], k: 0.75, c: -0.4};
const f = (x1, x2) => net.u.reduce((s, u, i) => s + net.a[i] * Math.tanh(net.k * (u[0] * x1 + u[1] * x2 + net.b[i])), net.c);
const bound = [];
for (let i = 0; i <= 120; i++) {
  const x1 = (10 * i) / 120;
  let lo = -20, hi = 30;
  ok(f(x1, lo) < 0 && f(x1, hi) > 0, 'net brackets');
  for (let j = 0; j < 60; j++) { const md = (lo + hi) / 2; if (f(x1, md) > 0) hi = md; else lo = md; }
  bound.push([+x1.toFixed(3), +((lo + hi) / 2).toFixed(3)]);
}
// ridges: each hidden unit's own line u . x + b = 0
const ridges = net.u.map((u, i) => ({u, b: net.b[i]}));
ok(near(0.7 * 0.2 + 0.3 * 0.9, 0.41), 'soft node');

const out = {
  rules: D.rules, planA: D.planA, pos: D.pos, neg: D.neg, cover: D.cover, coverBoxes: D.coverBoxes, gains,
  ob, obLeaves: L, cuts, lin: D.lin, lda: {w, w0, errors: ldaErr, m0, m1},
  cls, W: D.W, space: {d2: D.space.d2, d10: ['990', '17725756883394560'], p3: D.space.p3},
  dist, thrX, thrY, pairs, net, bound, ridges,
};
writeFileSync(join(root, 'src', 'data.json'), JSON.stringify(out));
console.log('wrote data.json; LDA w', w.map(v => v.toFixed(3)), 'w0', w0.toFixed(3), 'errors', ldaErr,
  'boundary range', Math.min(...bound.map(p => p[1])).toFixed(2), Math.max(...bound.map(p => p[1])).toFixed(2));
