// Part 1 numbers: every dataset and every value a scene shows, computed here and checked with asserts
// against the outline's Appendix A. Pure TypeScript (no React), so it can be run on its own:
//   npx esbuild src/svm.ts --bundle --platform=node --outfile=/tmp/svm.cjs && node /tmp/svm.cjs
import CSOLJ from './csol.json';
export type V2 = [number, number];
const assert = (c: boolean, m: string) => { if (!c) throw new Error('svm check failed: ' + m); };
const near = (a: number, b: number, e = 1e-9) => Math.abs(a - b) < e;
const nearV = (a: V2, b: V2, e = 1e-9) => near(a[0], b[0], e) && near(a[1], b[1], e);

// ---------------------------------------------------------------- deterministic randomness
const mulberry = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const normals = (seed: number) => { const u = mulberry(seed); return () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u()); };

// ---------------------------------------------------------------- basics
export const dot = (a: V2, b: V2) => a[0] * b[0] + a[1] * b[1];
export const gOf = (w: V2, b: number) => (x: V2) => dot(w, x) + b;
export const norm = (a: V2) => Math.hypot(a[0], a[1]);

export type Sol = {a: number[]; w: V2; b: number; g: number[]; rg: number[]; xi: number[]; C: number};

/** Check a soft-margin solution against the KKT conditions (hard margin: C = Infinity). */
export const kkt = (X: V2[], r: number[], s: Sol, tol = 1e-3) => {
  const {a, w, b, C} = s;
  const sumAR = a.reduce((t, v, i) => t + v * r[i], 0);
  assert(Math.abs(sumAR) < tol, `sum a r = ${sumAR}`);
  const wa: V2 = [0, 0];
  a.forEach((v, i) => { wa[0] += v * r[i] * X[i][0]; wa[1] += v * r[i] * X[i][1]; });
  assert(nearV(wa, w, tol), 'w = sum a r x');
  X.forEach((x, i) => {
    const m = r[i] * (dot(w, x) + b);
    assert(a[i] >= -tol && a[i] <= C + tol, `0 <= a <= C at ${i}`);
    if (a[i] < tol * Math.min(1, C)) assert(m >= 1 - tol, `a=0 needs rg >= 1 at ${i} (${m})`);
    else if (a[i] > C - tol * Math.min(1, C)) assert(m <= 1 + tol, `a=C needs rg <= 1 at ${i} (${m})`);
    else assert(Math.abs(m - 1) < tol, `0<a<C needs rg = 1 at ${i} (${m})`);
  });
};

/** Platt's SMO for the linear soft-margin SVM. Deterministic: i in order, j by largest |Ei - Ej| first. */
export const smo = (X: V2[], r: number[], C: number, tol = 1e-7): Sol => {
  const N = X.length, a = new Array(N).fill(0);
  let b = 0;
  const K = (i: number, j: number) => dot(X[i], X[j]);
  const f = (i: number) => { let s = b; for (let j = 0; j < N; j++) if (a[j]) s += a[j] * r[j] * K(i, j); return s; };
  const step = (i: number, j: number, Ei: number) => {
    const Ej = f(j) - r[j], ai = a[i], aj = a[j];
    const L = r[i] !== r[j] ? Math.max(0, aj - ai) : Math.max(0, ai + aj - C);
    const H = r[i] !== r[j] ? Math.min(C, C + aj - ai) : Math.min(C, ai + aj);
    if (H - L < 1e-14) return false;
    const eta = 2 * K(i, j) - K(i, i) - K(j, j);
    if (eta >= -1e-12) return false;
    let nj = aj - (r[j] * (Ei - Ej)) / eta;
    nj = Math.min(H, Math.max(L, nj));
    if (Math.abs(nj - aj) < 1e-13 * (1 + nj + aj)) return false;
    const ni = ai + r[i] * r[j] * (aj - nj);
    const b1 = b - Ei - r[i] * (ni - ai) * K(i, i) - r[j] * (nj - aj) * K(i, j);
    const b2 = b - Ej - r[i] * (ni - ai) * K(i, j) - r[j] * (nj - aj) * K(j, j);
    a[i] = ni; a[j] = nj;
    b = ni > 0 && ni < C ? b1 : nj > 0 && nj < C ? b2 : (b1 + b2) / 2;
    return true;
  };
  for (let pass = 0; pass < 20000; pass++) {
    let changed = 0;
    for (let i = 0; i < N; i++) {
      const Ei = f(i) - r[i];
      if ((r[i] * Ei < -tol && a[i] < C) || (r[i] * Ei > tol && a[i] > 0)) {
        const js = [...Array(N).keys()].filter(j => j !== i).sort((p, q) => Math.abs(Ei - (f(q) - r[q])) - Math.abs(Ei - (f(p) - r[p])) || p - q);
        for (const j of js) if (step(i, j, Ei)) { changed++; break; }
      }
    }
    if (!changed) break;
  }
  const w: V2 = [0, 0];
  a.forEach((v, i) => { w[0] += v * r[i] * X[i][0]; w[1] += v * r[i] * X[i][1]; });
  // the bias from the free support vectors, averaged
  const free = a.map((v, i) => i).filter(i => a[i] > 1e-9 * Math.max(1, C) && a[i] < C * (1 - 1e-9));
  if (free.length) b = free.reduce((t, i) => t + r[i] - dot(w, X[i]), 0) / free.length;
  else {
    // every alpha is at a bound: any bias in the interval the KKT conditions allow is optimal; take its middle
    let lo = -Infinity, hi = Infinity;
    X.forEach((x, i) => {
      const atC = a[i] >= C * (1 - 1e-9), v = r[i] - dot(w, x);
      if ((atC && r[i] > 0) || (!atC && r[i] < 0)) hi = Math.min(hi, v); else lo = Math.max(lo, v);
    });
    b = isFinite(lo) && isFinite(hi) ? (lo + hi) / 2 : isFinite(lo) ? lo : hi;
  }
  const g = X.map(x => dot(w, x) + b), rg = g.map((v, i) => v * r[i]);
  return {a, w, b, g, rg, xi: rg.map(v => Math.max(0, 1 - v)), C};
};

// ---------------------------------------------------------------- hulls
/** Convex hull, counter-clockwise (monotone chain). */
export const hull = (pts: V2[]): V2[] => {
  const p = [...pts].sort((u, v) => u[0] - v[0] || u[1] - v[1]);
  const cr = (o: V2, a: V2, b: V2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: V2[] = [], up: V2[] = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...p].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};
const proj = (p: V2, a: V2, b: V2): V2 => {
  const d: V2 = [b[0] - a[0], b[1] - a[1]], dd = dot(d, d);
  const t = dd === 0 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / dd));
  return [a[0] + t * d[0], a[1] + t * d[1]];
};
/** Closest points of the two hulls, by brute force over point-segment pairs. [dist, on P's hull, on Q's hull] */
export const closestHulls = (P: V2[], Q: V2[]): [number, V2, V2] => {
  const segs = (S: V2[]) => S.flatMap((u, i) => S.map(v => [u, v] as [V2, V2]));
  let best: [number, V2, V2] = [Infinity, [0, 0], [0, 0]];
  for (const p of P) for (const [u, v] of segs(Q)) { const q = proj(p, u, v), d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < best[0] - 1e-12) best = [d, p, q]; }
  for (const q of Q) for (const [u, v] of segs(P)) { const p = proj(q, u, v), d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < best[0] - 1e-12) best = [d, p, q]; }
  return best;
};
/** The hard-margin SVM from the hulls: g = +1 at c (class +1), g = -1 at e (class -1). */
export const svmFromHulls = (P: V2[], Q: V2[]) => {
  const [d, c, e] = closestHulls(P, Q);
  const diff: V2 = [c[0] - e[0], c[1] - e[1]], s = 2 / dot(diff, diff);
  const w: V2 = [diff[0] * s, diff[1] * s];
  return {d, c, e, w, b: 1 - dot(w, c)};
};

// ---------------------------------------------------------------- the running plane (P1-S0, S2, S3.1, S4)
export const RPOS: V2[] = [[2, 2], [0, 3], [1, 0], [0, 1]];
export const RNEG: V2[] = [[4, 4], [6, 4], [4, 6], [6, 6]];
export const RX: V2[] = [...RPOS, ...RNEG];
export const RR = [1, 1, 1, 1, -1, -1, -1, -1];
export const RW: V2 = [-0.5, -0.5];
export const RB = 3;
export const RG = RX.map(gOf(RW, RB));
export const RA = [0.25, 0, 0, 0, 0.25, 0, 0, 0];
export const RMARGIN = 2 / norm(RW);
{
  const h = svmFromHulls(RPOS, RNEG);
  assert(near(h.d, 2 * Math.SQRT2) && nearV(h.c, [2, 2]) && nearV(h.e, [4, 4]), 'running plane: closest hull points (2,2)-(4,4)');
  assert(nearV(h.w, RW) && near(h.b, RB), 'running plane: w = (-1/2,-1/2), w0 = 3');
  [1, 1.5, 2.5, 2.5, -1, -2, -2, -3].forEach((v, i) => assert(near(RG[i], v), `running plane: g at point ${i}`));
  assert(near(RMARGIN, 2.8284271247, 1e-9), 'running plane: margin 2.83');
  kkt(RX, RR, {a: RA, w: RW, b: RB, g: RG, rg: [], xi: [], C: Infinity}, 1e-12);
  const s = smo(RX, RR, 1e4);
  kkt(RX, RR, s, 1e-5);
  assert(nearV(s.w, RW, 1e-5) && near(s.b, RB, 1e-5) && s.a.every((v, i) => near(v, RA[i], 1e-5)), 'running plane: SMO agrees (alpha 1/4 on two SVs)');
  [0, 4].forEach(i => assert(near(RR[i] - dot(RW, RX[i]), RB), 'w0 = r - w.x from each SV'));
}
/** Without (6, 6): the same machine. Without (4, 4): a wider one. */
export const DROP66 = svmFromHulls(RPOS, RNEG.filter(p => !(p[0] === 6 && p[1] === 6)));
export const DROP44 = svmFromHulls(RPOS, RNEG.filter(p => !(p[0] === 4 && p[1] === 4)));
export const DROP44_SV: V2[] = [[6, 4], [4, 6]];
{
  assert(nearV(DROP66.w, RW) && near(DROP66.b, RB), 'without (6,6): unchanged');
  assert(nearV(DROP44.c, [2, 2]) && nearV(DROP44.e, [5, 5]), 'without (4,4): closest (2,2)-(5,5)');
  assert(nearV(DROP44.w, [-1 / 3, -1 / 3]) && near(DROP44.b, 7 / 3), 'without (4,4): w = (-1/3,-1/3), w0 = 7/3');
  assert(near(2 / norm(DROP44.w), 3 * Math.SQRT2), 'without (4,4): margin 4.24');
  DROP44_SV.forEach(p => assert(near(dot(DROP44.w, p) + DROP44.b, -1), 'without (4,4): new SVs on the margin'));
}
/** The narrow trace from the cold open, reused in P1-2-1: x1 + x2 = 4.6, grazing (2, 2). */
export const NARROW = {w: [-1, -1] as V2, b: 4.6};
export const TESTPT: V2 = [2.3, 2.1];
{
  assert(near(gOf(RW, RB)(TESTPT), 0.8), 'test point g = 0.8 on the wide road');
  assert(gOf(NARROW.w, NARROW.b)(TESTPT) > 0 && gOf(NARROW.w, NARROW.b)(TESTPT) < 0.25, 'test point just inside the narrow trace');
  RX.forEach((x, i) => assert(RR[i] * gOf(NARROW.w, NARROW.b)(x) > 0, 'the narrow trace still separates'));
}
/** The cold open's six separating traces (each a line a1 x1 + a2 x2 = c). */
export const TRACES: {w: V2; b: number}[] = [
  {w: [-1, -1], b: 4.6}, {w: [-1, -0.35], b: 3.75}, {w: [-0.3, -1], b: 3.9}, {w: [-1, -1], b: 7.6}, {w: [-1, -0.6], b: 5.2}, {w: [-0.55, -1], b: 5.0},
];
TRACES.forEach((t, k) => RX.forEach((x, i) => assert(RR[i] * (dot(t.w, x) + t.b) > 0, `trace ${k} separates point ${i}`)));
/** The test point of P1-4-3: sign(g) = +. */
export const TEST2: V2 = [2.6, 1.0];
assert(near(dot(RW, TEST2) + RB, 1.2), 'test point: g = 1.2, classified +');

// ---------------------------------------------------------------- pause 1: rescale
export const P1W: V2 = [6, 8];
export const P1B = -20;
export const P1NEAR: {x: V2; g: number}[] = [{x: [1.5, 2], g: 5}, {x: [0.5, 1.5], g: -5}];
export const P1OTHER: {x: V2; r: number}[] = [{x: [3, 2], r: 1}, {x: [2.5, 3], r: 1}, {x: [0.4, 0.3], r: -1}, {x: [1, 0.4], r: -1}];
{
  P1NEAR.forEach(p => assert(near(dot(P1W, p.x) + P1B, p.g), 'pause 1: nearest points at +-5'));
  P1OTHER.forEach(p => assert(p.r * (dot(P1W, p.x) + P1B) > 5, 'pause 1: others beyond'));
  const w: V2 = [P1W[0] / 5, P1W[1] / 5], b = P1B / 5;
  assert(nearV(w, [1.2, 1.6]) && near(b, -4) && near(norm(w), 2) && near(2 / norm(w), 1), 'pause 1: (1.2, 1.6, -4), |w| = 2, margin 1');
}

// ---------------------------------------------------------------- pause 2: three support vectors
export const QPOS: V2[] = [[1, 5], [5, 1], [1, 1]];
export const QNEG: V2[] = [[6, 6], [8, 7], [7, 9]];
export const QX: V2[] = [...QPOS, ...QNEG];
export const QR = [1, 1, 1, -1, -1, -1];
export const QA = [1 / 18, 1 / 18, 0, 1 / 9, 0, 0];
export const QH = svmFromHulls(QPOS, QNEG);
{
  assert(near(QH.d, 3 * Math.SQRT2) && nearV(QH.c, [3, 3]) && nearV(QH.e, [6, 6]), 'pause 2: closest (3,3) mid-edge and (6,6)');
  assert(nearV(QH.w, [-1 / 3, -1 / 3]) && near(QH.b, 3), 'pause 2: w = (-1/3,-1/3), w0 = 3');
  const rg = QX.map((x, i) => QR[i] * (dot(QH.w, x) + QH.b));
  [1, 1, 7 / 3, 1, 2, 7 / 3].forEach((v, i) => assert(near(rg[i], v), `pause 2: r g at ${i}`));
  kkt(QX, QR, {a: QA, w: QH.w, b: QH.b, g: [], rg, xi: [], C: Infinity}, 1e-12);
  const s = smo(QX, QR, 1e4);
  assert(s.a.every((v, i) => near(v, QA[i], 1e-5)), 'pause 2: SMO gives alpha 1/18, 1/18, 1/9');
}

// ---------------------------------------------------------------- pause 3: which case?
export const C3 = [4, 3, 2.5, 1].map(x1 => ({x1, g: x1 - 2, xi: Math.max(0, 1 - (x1 - 2))}));
{
  [[2, 0], [1, 0], [0.5, 0.5], [-1, 2]].forEach(([g, xi], i) => assert(near(C3[i].g, g) && near(C3[i].xi, xi), `pause 3 at ${i}`));
}

// ---------------------------------------------------------------- P1-5-2: four cases on the running road (illustration)
export const CASES: {x: V2; g: number; xi: number; t: string; a: string}[] = [
  {x: [0.8, 1.2], g: 0, xi: 0, t: '(a)', a: 'α = 0'},
  {x: [2.5, 1.5], g: 0, xi: 0, t: '(b)', a: '0 ≤ α ≤ C'},
  {x: [2.9, 2.3], g: 0, xi: 0, t: '(c)', a: 'α = C'},
  {x: [3.6, 3.8], g: 0, xi: 0, t: '(d)', a: 'α = C'},
];
CASES.forEach(c => { c.g = dot(RW, c.x) + RB; c.xi = Math.max(0, 1 - c.g); });
{
  const gs = CASES.map(c => c.g);
  assert(gs[0] > 1 && near(gs[1], 1) && gs[2] > 0 && gs[2] < 1 && gs[3] < 0, 'four cases fall in (a) (b) (c) (d)');
}

// ---------------------------------------------------------------- P1-5-3: losses at five outputs (r = +1)
export const LY = [-2, 0, 0.5, 1, 2];
export const L01 = (y: number) => (y <= 0 ? 1 : 0);
export const LHINGE = (y: number) => Math.max(0, 1 - y);
export const LSQ = (y: number) => (1 - y) ** 2;
export const LXENT = (y: number) => Math.log(1 + Math.exp(-y));
export const LOSSES = [
  {name: '0/1', f: L01, vals: [1, 1, 0, 0, 0]},
  {name: 'hinge', f: LHINGE, vals: [3, 1, 0.5, 0, 0]},
  {name: 'squared', f: LSQ, vals: [9, 1, 0.25, 0, 1]},
  {name: 'cross-entropy', f: LXENT, vals: [2.13, 0.69, 0.47, 0.31, 0.13]},
];
LOSSES.forEach(L => LY.forEach((y, i) => assert(near(L.f(y), L.vals[i], 0.005), `loss ${L.name} at ${y}`)));

// ---------------------------------------------------------------- P1-S5, S6: overlapping classes (illustration)
// Two elongated Gaussian classes, 12 each, tilted so the best boundary isn't the line between the means.
const SIG = [[0.84, 0.44], [0.44, 0.52]];
const L11 = Math.sqrt(SIG[0][0]), L21 = SIG[1][0] / L11, L22 = Math.sqrt(SIG[1][1] - L21 * L21);
const draw = (n: number, m: V2, seed: number): V2[] => {
  const z = normals(seed);
  return Array.from({length: n}, () => { const a = z(), b = z(); return [m[0] + L11 * a, m[1] + L21 * a + L22 * b] as V2; });
};
export const OSEED = 229;
export const OPOS = draw(12, [2.0, 1.8], OSEED);
export const ONEG = draw(12, [4.6, 4.8], OSEED + 100);
export const OX: V2[] = [...OPOS, ...ONEG];
export const OR = [...OPOS.map(() => 1), ...ONEG.map(() => -1)];
export const VPOS = draw(150, [2.0, 1.8], 9001);
export const VNEG = draw(150, [4.6, 4.8], 9002);
const acc = (s: {w: V2; b: number}) => (VPOS.filter(x => dot(s.w, x) + s.b > 0).length + VNEG.filter(x => dot(s.w, x) + s.b < 0).length) / (VPOS.length + VNEG.length);
/** The C grid: 10^-3 .. 10^3 in quarter decades. Solving it takes seconds, so the solutions are frozen in
 *  csol.json (regenerate with: node tools/csol.mjs) and re-checked here against the KKT conditions, which prove each optimal. */
export const CGRID = Array.from({length: 25}, (_, k) => -3 + 0.25 * k);
export const solveGrid = () => CGRID.map(l => { const s = smo(OX, OR, 10 ** l); return {l, a: s.a, b: s.b}; });
const SKIP = !!(globalThis as any).CSOL_SKIP; // set only by tools/csol.mjs, while it regenerates csol.json
export const CSOL = (SKIP ? [] : CSOLJ as {l: number; a: number[]; b: number}[]).map((j, k) => {
  assert(near(j.l, CGRID[k]), 'csol.json matches the C grid');
  const C = 10 ** j.l, a = j.a, w: V2 = [0, 0];
  a.forEach((v, i) => { w[0] += v * OR[i] * OX[i][0]; w[1] += v * OR[i] * OX[i][1]; });
  const g = OX.map(x => dot(w, x) + j.b), rg = g.map((v, i) => v * OR[i]);
  const s: Sol = {a, w, b: j.b, g, rg, xi: rg.map(v => Math.max(0, 1 - v)), C};
  kkt(OX, OR, s, 2e-3);
  return {...s, l: j.l, nsv: a.filter(v => v > 1e-6 * Math.min(1, C)).length, nme: s.xi.filter(v => v > 1e-6).length, acc: acc(s)};
});
export const OSOL = CSOL[CGRID.indexOf(0)]; // C = 1
export const CBEST = CSOL.reduce((bi, s, i) => (s.acc > CSOL[bi].acc + 1e-12 ? i : bi), 0);
const inHull = (p: V2, H: V2[]) => H.every((u, i) => { const v = H[(i + 1) % H.length]; return (v[0] - u[0]) * (p[1] - u[1]) - (v[1] - u[1]) * (p[0] - u[0]) > 0; });
if (!SKIP) {
  // the classes overlap: a triangle sits inside the squares' hull, so no line separates them
  assert(ONEG.some(p => inHull(p, hull(OPOS))), 'overlapping set is not separable');
  assert(OSOL.xi.filter(v => v > 1e-6).length >= 2, 'C = 1 leaves at least two examples with slack');
  assert(CSOL[0].nsv > CSOL[CSOL.length - 1].nsv, 'small C has more support vectors');
  assert(norm(CSOL[0].w) < norm(CSOL[CSOL.length - 1].w), 'small C has a wider margin');
  assert(CBEST > 0 && CBEST < CSOL.length - 1 && CSOL[CBEST].acc > CSOL[0].acc && CSOL[CBEST].acc > CSOL[CSOL.length - 1].acc, 'validation accuracy peaks inside the range');
}
/** nu picks: a grid solution whose fraction of margin errors <= nu <= fraction of SVs. */
export const NUS = [0.1, 0.3, 0.5];
export const NUPICK = SKIP ? [] : NUS.map(nu => {
  const N = OX.length;
  const ok = CSOL.map((s, i) => ({i, me: s.xi.filter(v => v > 1e-6).length / N, sv: s.nsv / N})).filter(o => o.me <= nu + 1e-12 && nu <= o.sv + 1e-12);
  assert(ok.length > 0, `nu = ${nu}: some C matches`);
  return ok.reduce((p, q) => (q.sv - nu < p.sv - nu ? q : p));
});

if ((globalThis as any).process?.argv?.[1]?.endsWith('svm.cjs')) {
  const f = (v: number) => v.toFixed(3);
  console.log('OPOS', JSON.stringify(OPOS.map(p => p.map(f))));
  console.log('ONEG', JSON.stringify(ONEG.map(p => p.map(f))));
  console.log('C=1 w', OSOL.w.map(f), 'b', f(OSOL.b), 'xi>0', OSOL.xi.map((v, i) => [i, f(v)]).filter(p => +p[1] > 0));
  CSOL.forEach(s => console.log('logC', s.l.toFixed(2), 'w', s.w.map(f), 'b', f(s.b), 'nsv', s.nsv, 'me', s.xi.filter(v => v > 1e-6).length, 'acc', s.acc.toFixed(3), 'margin', f(2 / norm(s.w))));
  console.log('best', CBEST, CGRID[CBEST], 'nu', JSON.stringify(NUPICK));
  console.log('cases', JSON.stringify(CASES));
}
