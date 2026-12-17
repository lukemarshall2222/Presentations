// The recurring pieces of Draw the Line: the odd-shaped classes, the three-class plane, the 1-D sample, and every
// number the scenes show, computed here and checked with asserts (a failed check stops the build).
import React from 'react';
import {HtmlInCanvas, random} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';

type K = string | number;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };
const near = (a: number, b: number, e = 1e-9) => Math.abs(a - b) < e;

// ---------------------------------------------------------------- palette
export const P = {
  raw: '#dfe5f5', c1: C.amber, c2: C.teal, c3: C.green, c4: C.violet, guess: C.gold, bad: C.red, struct: C.slate, grey: '#5d6684',
};
export const CLS = [P.c1, P.c2, P.c3, P.c4];
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (s: string | number) => random(s);
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ck = (o: number, c: string = C.green, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✓</span>;
export const xx = (o: number, c: string = C.red, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✗</span>;

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);
/** "Illustration" badge. Never place it at a plot's top-left, where the y-label and arrow sit. */
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; s?: number; w?: number; center?: boolean; mono?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, c = C.text, s = 28, w = 700, center, mono, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, 10, d);
  return <div style={{position: 'absolute', left: center ? x - 450 : x, top: y, width: center ? 900 : undefined, textAlign: center ? 'center' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap'}}>{children}</div>;
};
/** Plain text block with an explicit colour (raw divs default to black). */
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; width?: number; children?: React.ReactNode}> = ({x, y, c = C.text, s = 28, w = 700, mono, o = 1, center, width, children}) => (
  <div style={{position: 'absolute', left: center ? x - (width || 600) / 2 : x, top: y, width: center ? width || 600 : width, textAlign: center ? 'center' : undefined, opacity: o, color: c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2}}>{children}</div>
);

// ---------------------------------------------------------------- 1D plots (x in units, y 0..1)
export type Plot = {x: number; y: number; w: number; h: number};
export const sx_ = (p: Plot, v: number, lo = 0, hi = 100) => p.x + ((v - lo) / (hi - lo)) * p.w;
export const sy_ = (p: Plot, v: number, lo = 0, hi = 1) => p.y + p.h - ((v - lo) / (hi - lo)) * p.h;
export const Axes: React.FC<{p: Plot; xl?: string; yl?: string; o?: number; s?: number}> = ({p, xl = '', yl = '', o = 1, s = 26}) => (
  <g opacity={o}>
    <line x1={p.x} y1={p.y + p.h} x2={p.x + p.w + 18} y2={p.y + p.h} stroke={C.dim} strokeWidth={4} />
    <line x1={p.x} y1={p.y + p.h} x2={p.x} y2={p.y - 18} stroke={C.dim} strokeWidth={4} />
    <polygon points={`${p.x + p.w + 32},${p.y + p.h} ${p.x + p.w + 14},${p.y + p.h - 9} ${p.x + p.w + 14},${p.y + p.h + 9}`} fill={C.dim} />
    <polygon points={`${p.x},${p.y - 32} ${p.x - 9},${p.y - 14} ${p.x + 9},${p.y - 14}`} fill={C.dim} />
    {xl ? <text x={p.x + p.w} y={p.y + p.h + 44} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={s}>{xl}</text> : null}
    {yl ? <text x={p.x + 16} y={p.y - 24} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={s}>{yl}</text> : null}
  </g>
);
export const pathOf = (p: Plot, f: (v: number) => number, lo = 0, hi = 100, ylo = 0, yhi = 1, n = 160, xlo = 0, xhi = 100) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const v = lo + ((hi - lo) * i) / n;
    d += `${i ? 'L' : 'M'}${sx_(p, v, xlo, xhi).toFixed(1)},${sy_(p, f(v), ylo, yhi).toFixed(1)}`;
  }
  return d;
};
export const npdf = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

// ---------------------------------------------------------------- 2x2 linear algebra
export type V2 = [number, number];
export type M2 = [[number, number], [number, number]];
export const det2 = (S: M2) => S[0][0] * S[1][1] - S[0][1] * S[1][0];
export const inv2 = (S: M2): M2 => { const d = det2(S); return [[S[1][1] / d, -S[0][1] / d], [-S[1][0] / d, S[0][0] / d]]; };
export const maha2 = (x: V2, m: V2, Si: M2) => { const a = x[0] - m[0], b = x[1] - m[1]; return a * (Si[0][0] * a + Si[0][1] * b) + b * (Si[1][0] * a + Si[1][1] * b); };
/** Eigen-decomposition of a symmetric 2x2: [l1 >= l2, angle of the first eigenvector in radians]. */
export const eig2 = (S: M2) => {
  const a = S[0][0], b = S[0][1], d = S[1][1];
  const t = (a + d) / 2, q = Math.sqrt(((a - d) / 2) ** 2 + b * b);
  return {l1: t + q, l2: t - q, ang: 0.5 * Math.atan2(2 * b, a - d)};
};
const chol2 = (S: M2) => { const l11 = Math.sqrt(S[0][0]), l21 = S[1][0] / l11, l22 = Math.sqrt(S[1][1] - l21 * l21); return [l11, l21, l22]; };
/** A deterministic standard normal (Box-Muller). */
export const nrm = (seed: string) => Math.sqrt(-2 * Math.log(1 - random(seed + 'u'))) * Math.cos(2 * Math.PI * random(seed + 'v'));
export const sampleN = (n: number, m: V2, S: M2, tag: string): V2[] => {
  const [l11, l21, l22] = chol2(S);
  return Array.from({length: n}, (_, i) => { const a = nrm(`${tag}a${i}`), b = nrm(`${tag}b${i}`); return [m[0] + l11 * a, m[1] + l21 * a + l22 * b] as V2; });
};
export const meanOf = (pts: V2[]): V2 => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
export const covOf = (pts: V2[]): M2 => {
  const m = meanOf(pts); let a = 0, b = 0, d = 0;
  for (const p of pts) { const u = p[0] - m[0], v = p[1] - m[1]; a += u * u; b += u * v; d += v * v; }
  const n = pts.length; return [[a / n, b / n], [b / n, d / n]];
};
/** Ellipse (x-m)' S^-1 (x-m) = c^2 as an SVG path, with a mapping from units to screen. */
export const ellipsePath = (m: V2, S: M2, c: number, map: (p: V2) => V2, n = 72) => {
  const e = eig2(S), r1 = Math.sqrt(e.l1) * c, r2 = Math.sqrt(e.l2) * c, co = Math.cos(e.ang), si = Math.sin(e.ang);
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n, u = r1 * Math.cos(t), v = r2 * Math.sin(t);
    const q = map([m[0] + co * u - si * v, m[1] + si * u + co * v]);
    d += `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`;
  }
  return d + 'Z';
};
/** A screen frame for a 2D plane: centre (cx, cy), k px per unit, y up. */
export type Pl = {cx: number; cy: number; k: number};
export const toS = (pl: Pl) => (p: V2): V2 => [pl.cx + pl.k * p[0], pl.cy - pl.k * p[1]];


// ================================================================ Draw the Line: data and checks
const dist = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const sig = (a: number) => 1 / (1 + Math.exp(-a));
type Lin = {w: V2; b: number};
/** Batch logistic regression on z-normalized inputs; returns the line in the original coordinates. */
export const logistic2 = (X: V2[], R: number[], iters = 3000, eta = 0.01): Lin => {
  const n = X.length, mu = meanOf(X), sd: V2 = [Math.sqrt(X.reduce((s, p) => s + (p[0] - mu[0]) ** 2, 0) / n), Math.sqrt(X.reduce((s, p) => s + (p[1] - mu[1]) ** 2, 0) / n)];
  const Z = X.map(p => [(p[0] - mu[0]) / sd[0], (p[1] - mu[1]) / sd[1]]);
  let w0 = 0, w1 = 0, b = 0;
  for (let it = 0; it < iters; it++) {
    let g0 = 0, g1 = 0, gb = 0;
    for (let t = 0; t < n; t++) { const e = R[t] - sig(w0 * Z[t][0] + w1 * Z[t][1] + b); g0 += e * Z[t][0]; g1 += e * Z[t][1]; gb += e; }
    w0 += eta * g0; w1 += eta * g1; b += eta * gb;
  }
  const w: V2 = [w0 / sd[0], w1 / sd[1]];
  return {w, b: b - w[0] * mu[0] - w[1] * mu[1]};
};
export const gLin = (L: Lin, p: V2) => L.w[0] * p[0] + L.w[1] * p[1] + L.b;
const acc = (L: Lin, X: V2[], R: number[]) => X.filter((p, i) => (gLin(L, p) > 0 ? 1 : 0) === R[i]).length / X.length;
export const angDeg = (w: V2) => (Math.atan2(w[1], w[0]) * 180) / Math.PI;

// ---------------------------------------------------------------- 1. the two odd-shaped classes (illustration)
export const ODD_A: V2[] = [...sampleN(22, [-1.7, 1.25], [[0.09, 0.01], [0.01, 0.07]], 'oa0'), ...sampleN(22, [-1.5, -1.3], [[0.08, -0.01], [-0.01, 0.08]], 'oa1')];
export const ODD_B: V2[] = Array.from({length: 44}, (_, i) => { const a = (-38 + (76 * i) / 43) * Math.PI / 180, r = 4 + 0.12 * nrm('ob' + i); return [-3.4 + r * Math.cos(a), r * Math.sin(a) * 0.75] as V2; });
export const ODD_LINE: Lin = logistic2([...ODD_A, ...ODD_B], [...ODD_A.map(() => 1), ...ODD_B.map(() => 0)]);
assert(acc(ODD_LINE, [...ODD_A, ...ODD_B], [...ODD_A.map(() => 1), ...ODD_B.map(() => 0)]) === 1, 'one line separates the odd-shaped classes');

// ---------------------------------------------------------------- 2. pause 1: geometry
export const P1W: V2 = [3, 4], P1B = -10, P1X: V2 = [4, 3];
assert(Math.abs(Math.abs(P1B) / Math.hypot(...P1W) - 2) < 1e-12 && Math.abs((P1W[0] * 4 + P1W[1] * 3 + P1B) / 5 - 2.8) < 1e-12, 'pause 1: 2 and 2.8');

// ---------------------------------------------------------------- 3. the three-class plane
export const TRI_M: V2[] = [[0, 1.9], [-1.9, -1], [1.9, -1]];
export const TRI_X: V2[][] = TRI_M.map((m, k) => sampleN(30, m, [[0.25, 0], [0, 0.25]], 'tri' + k));
export const TRI_ALL: V2[] = TRI_X.flat();
export const TRI_LAB: number[] = TRI_X.flatMap((g, k) => g.map(() => k));
export const OVR: Lin[] = [0, 1, 2].map(k => logistic2(TRI_ALL, TRI_LAB.map(l => (l === k ? 1 : 0))));
assert(OVR.every((L, k) => acc(L, TRI_ALL, TRI_LAB.map(l => (l === k ? 1 : 0))) === 1), 'each class separable from the rest');
export const ovrArg = (p: V2) => { const g = OVR.map(L => gLin(L, p)); return g.indexOf(Math.max(...g)); };
// pairwise set: the amber class sits between the other two
export const PW_X: V2[][] = [sampleN(28, [0, 0], [[0.18, 0.05], [0.05, 0.3]], 'pw0'), sampleN(28, [-2.1, 0.5], [[0.2, 0], [0, 0.3]], 'pw1'), sampleN(28, [2.1, -0.4], [[0.2, 0], [0, 0.3]], 'pw2')];
export const PW_ALL: V2[] = PW_X.flat();
export const PW_LAB: number[] = PW_X.flatMap((g, k) => g.map(() => k));
export const PW_REST: Lin = logistic2(PW_ALL, PW_LAB.map(l => (l === 0 ? 1 : 0)));
export const PW_REST_ACC = acc(PW_REST, PW_ALL, PW_LAB.map(l => (l === 0 ? 1 : 0)));
assert(PW_REST_ACC < 0.9, 'amber is not separable from the rest');
export const PAIRS: {i: number; j: number; L: Lin}[] = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => {
  const X = [...PW_X[i], ...PW_X[j]], R = [...PW_X[i].map(() => 1), ...PW_X[j].map(() => 0)];
  return {i, j, L: logistic2(X, R)};
});
assert(PAIRS.every(p => acc(p.L, [...PW_X[p.i], ...PW_X[p.j]], [...PW_X[p.i].map(() => 1), ...PW_X[p.j].map(() => 0)]) === 1), 'every pair separable');
export const gPair = (i: number, j: number, p: V2) => { const q = PAIRS.find(o => (o.i === i && o.j === j) || (o.i === j && o.j === i))!; const v = gLin(q.L, p); return q.i === i ? v : -v; };
export const pairArg = (p: V2) => { const all = [0, 1, 2].find(i => [0, 1, 2].filter(j => j !== i).every(j => gPair(i, j, p) > 0)); if (all !== undefined) return all; const s = [0, 1, 2].map(i => [0, 1, 2].filter(j => j !== i).reduce((a, j) => a + gPair(i, j, p), 0)); return s.indexOf(Math.max(...s)); };
assert(PW_ALL.every((p, t) => pairArg(p) === PW_LAB[t]), 'pairwise classifier gets every training point right');

// ---------------------------------------------------------------- 4. the ring (basis functions)
export const RING_I: V2[] = Array.from({length: 30}, (_, i) => { const a = random('rgi' + i) * 2 * Math.PI, r = 0.75 * Math.sqrt(random('rgr' + i)); return [r * Math.cos(a), r * Math.sin(a)] as V2; });
export const RING_O: V2[] = Array.from({length: 40}, (_, i) => { const a = random('rgo' + i) * 2 * Math.PI, r = 1.7 + 0.25 * random('rgs' + i); return [r * Math.cos(a), r * Math.sin(a)] as V2; });
const zf = (p: V2) => [p[0], p[1], p[0] * p[0], p[1] * p[1], p[0] * p[1]];
export const QUAD: number[] = (() => { // logistic on the five features
  const X = [...RING_I, ...RING_O].map(zf), R = [...RING_I.map(() => 1), ...RING_O.map(() => 0)], w = [0, 0, 0, 0, 0, 0];
  for (let it = 0; it < 4000; it++) { const g = [0, 0, 0, 0, 0, 0]; X.forEach((z, t) => { const e = R[t] - sig(w[5] + z.reduce((s, v, j) => s + w[j] * v, 0)); z.forEach((v, j) => (g[j] += e * v)); g[5] += e; }); w.forEach((_, j) => (w[j] += 0.02 * g[j])); }
  return w;
})();
export const gQuad = (p: V2) => QUAD[5] + zf(p).reduce((s, v, j) => s + QUAD[j] * v, 0);
assert([...RING_I].every(p => gQuad(p) > 0) && RING_O.every(p => gQuad(p) < 0), 'the quadratic boundary separates the ring');

// ---------------------------------------------------------------- 5. pause 2: a class in the middle
export const P2IN = [2.3, 2.7, 3.0, 3.4, 3.7], P2OUT = [0.5, 1.0, 1.5, 4.5, 5.0, 5.5];
export const g2 = (x: number) => -x * x + 6 * x - 8;
assert(P2IN.every(x => g2(x) > 0) && P2OUT.every(x => g2(x) < 0), 'pause 2: x squared separates');

// ---------------------------------------------------------------- 6. probability
assert(Math.abs(sig(2) - 0.881) < 0.001 && Math.abs(Math.exp(2) - 7.389) < 0.001, 'log odds 2: 0.88, 7.4');
export const SHARED: M2 = [[0.6, 0.35], [0.35, 0.5]];
export const G_MU: V2[] = [[0.9, 0.6], [-0.9, -0.5]];
export const PLUG: Lin = (() => { const Si = inv2(SHARED), d: V2 = [G_MU[0][0] - G_MU[1][0], G_MU[0][1] - G_MU[1][1]]; const w: V2 = [Si[0][0] * d[0] + Si[0][1] * d[1], Si[1][0] * d[0] + Si[1][1] * d[1]]; const s: V2 = [G_MU[0][0] + G_MU[1][0], G_MU[0][1] + G_MU[1][1]]; return {w, b: -0.5 * (s[0] * w[0] + s[1] * w[1])}; })();

// ---------------------------------------------------------------- 7. gradient descent
export const bowl = (p: V2) => (p[0] - 3) ** 2 + 4 * (p[1] - 1) ** 2;
export const GD2: V2[] = (() => { const out: V2[] = [[-2.2, 2.8]]; for (let k = 0; k < 12; k++) { const p = out[out.length - 1]; out.push([p[0] - 0.2 * 2 * (p[0] - 3), p[1] - 0.2 * 8 * (p[1] - 1)]); } return out; })();
export const GD1 = [0.05, 0.45, 1.05].map(eta => { const tr = [0]; for (let k = 0; k < 8; k++) tr.push(tr[k] - eta * 2 * (tr[k] - 3)); return tr; });
assert(Math.abs(GD1[0][8] - 1.71) < 0.01 && Math.abs(GD1[1][4] - 3) < 0.01 && Math.abs(GD1[2][8] + 3.43) < 0.01, 'step sizes: crawl, converge, diverge');

// ---------------------------------------------------------------- 8. the 1-D sample and the hardening sigmoid (numpy seed 10)
export const X1: number[] = [0.5262, 0.5583, 0.6984, 1.0117, 1.2212, 1.4307, 1.8537, 2.1808, 2.1883, 2.2202, 2.4944, 2.4966, 3.1648, 3.1755, 3.3296, 3.482, 3.9939, 4.3166, 4.3313, 4.4715, 4.5212, 4.6224, 4.6735, 4.7427];
export const INIT1: [number, number] = [0.000357, -0.003551];
export const R1: number[] = X1.map((_, i) => (i < 12 ? 1 : 0));
export type L1 = {w: number; b: number; ce: number; err: number};
export const RUN1: L1[] = (() => { let w = INIT1[0], b = INIT1[1]; const out: L1[] = [];
  const snap = () => { let ce = 0, err = 0; X1.forEach((x, t) => { const y = sig(w * x + b); ce -= R1[t] ? Math.log(y) : Math.log(1 - y); if ((y > 0.5 ? 1 : 0) !== R1[t]) err++; }); out.push({w, b, ce, err}); };
  snap();
  for (let it = 1; it <= 1000; it++) { let gw = 0, gb = 0; X1.forEach((x, t) => { const e = R1[t] - sig(w * x + b); gw += e * x; gb += e; }); w += 0.1 * gw; b += 0.1 * gb; if (it === 10 || it === 100 || it === 1000) snap(); }
  return out; })();
assert(RUN1[1].err === 5 && RUN1[2].err === 0 && RUN1[3].err === 0, 'hardening: 5, 0, 0 errors');
assert(Math.abs(RUN1[1].ce - 8.16) < 0.01 && Math.abs(RUN1[2].ce - 2.05) < 0.01 && Math.abs(RUN1[3].ce - 0.50) < 0.01, 'hardening: cross-entropy');
assert(Math.abs(RUN1[1].w + 1.91) < 0.01 && Math.abs(RUN1[2].w + 3.14) < 0.01 && Math.abs(RUN1[3].w + 6.69) < 0.01, 'hardening: weights');
// pause 3: one step
export const STEP = (() => { const y = sig(0), dw = 0.5 * (1 - y) * 2, db = 0.5 * (1 - y); return {y, dw, db, after: sig(dw * 2 + db)}; })();
assert(STEP.dw === 0.5 && STEP.db === 0.25 && Math.abs(STEP.after - 0.777) < 0.001, 'pause 3: 0.5, 0.25, 0.78');
assert(Math.abs(sig(5) * (1 - sig(5)) - 0.0066) < 0.0001, 'saturation slope');

// ---------------------------------------------------------------- 9. Gaussian plug-in versus logistic (numpy seed 10)
export const GA: V2[] = [[0.86, 1.874], [-0.167, 0.463], [2.129, 0.284], [0.941, 0.765], [0.162, 1.705], [0.703, 0.979], [0.604, 0.348], [1.944, 1.207], [0.084, 0.588], [0.848, 2.0], [1.51, 0.17], [0.545, 0.406], [1.893, 2.409], [1.495, 1.102], [1.585, -0.607], [2.318, 1.894], [1.117, 0.452], [2.389, 1.337], [0.764, 1.439], [3.296, 1.216], [1.449, 1.067], [1.481, 2.093], [0.585, 0.021], [1.013, 1.583], [2.073, 0.67], [1.511, 0.606], [0.971, 0.466], [0.904, 1.424], [1.425, 0.791], [1.011, 2.732], [0.793, -0.71], [1.619, 2.203], [1.502, 1.517], [0.231, 0.359], [1.349, 0.875], [0.882, 1.268], [-1.035, 0.03], [0.714, 1.631], [1.639, 0.158], [0.595, 1.59], [1.048, 1.984], [1.252, 1.279], [0.996, 3.067], [0.103, 1.112], [2.124, 0.66], [0.307, -0.405], [-0.345, -0.516], [-0.042, -0.771], [2.179, 2.877], [1.06, 1.058], [0.533, -0.349], [2.705, 1.537], [3.361, 1.552], [2.6, 1.626], [2.005, 0.79], [0.764, 1.495], [1.028, 1.408], [1.711, 1.948], [1.009, 0.291], [2.54, 2.257], [0.451, 1.753], [0.727, 2.213], [3.434, 2.967], [1.846, 1.291], [1.729, 1.496], [-0.077, -0.417], [0.288, 0.001], [2.346, -0.198], [0.892, 1.296], [2.543, 1.743], [0.955, 2.85], [2.469, 1.556], [4.378, 2.615], [1.736, 0.267], [3.79, 3.292], [1.072, 1.122], [1.278, 0.463], [-0.825, -1.589], [1.543, 0.075], [2.579, 0.857], [1.307, 0.698], [3.139, 0.947], [0.416, 1.011], [0.616, 0.321], [0.237, 0.934], [0.127, 1.346], [1.296, 1.312], [1.514, 3.402], [1.714, 1.868], [1.081, 0.121], [0.904, 1.435], [1.427, 0.985], [1.81, 0.973], [1.145, 1.376], [0.243, 1.199], [1.374, 0.748], [0.263, 0.496], [0.199, 0.277], [0.492, 0.777], [0.994, -0.069], [1.134, 1.215], [-0.303, -0.469], [0.824, 0.554], [2.28, 3.418], [-0.07, 1.071], [2.152, 2.339], [1.751, 0.109], [1.028, 0.334], [1.526, -0.208], [2.232, 1.438], [2.404, 2.367], [0.013, -0.098], [-0.143, 1.222], [0.833, 0.374], [2.592, 2.851], [1.628, 1.087], [0.225, 0.68], [2.343, 2.497], [0.972, 1.732], [0.676, 1.508], [1.881, 1.402], [1.67, 1.406], [0.733, 1.827], [1.916, 1.915], [2.83, 1.317], [2.371, 0.794], [1.327, 0.517], [1.347, 1.712], [0.042, -0.567], [2.989, 2.513], [0.552, 1.598], [1.579, 0.628], [-0.232, 0.772], [1.112, 1.333], [-0.507, 1.996], [1.796, 1.333], [0.798, 1.461], [1.066, 1.528], [-0.692, 1.224], [1.342, 0.994], [2.257, 0.38], [1.988, 2.1], [-0.364, 2.166], [-0.399, 0.332], [0.106, -0.57], [1.905, 1.129], [0.116, 2.218], [1.59, 0.92], [0.592, 1.391], [0.204, 1.024], [2.5, 1.616], [1.184, 1.254], [0.486, -0.792], [0.588, 0.341], [0.823, 0.154], [1.635, 2.791], [1.736, -0.209], [0.922, -0.093], [1.121, 1.088], [1.632, 2.716], [0.667, 2.266], [0.353, 0.845], [-0.186, 1.756], [2.292, 1.499], [1.019, 2.147], [0.072, 0.144], [1.608, -0.045], [-0.152, -0.385], [1.062, 0.75], [0.558, 0.333], [0.865, 0.945], [1.754, 1.137], [0.479, 0.855], [-0.35, 1.091], [2.991, 1.15], [0.722, 1.986], [1.952, 0.132], [-0.621, -0.125], [2.711, 1.879], [1.196, 0.639], [0.863, 1.377], [0.305, 1.691], [0.425, 1.91], [2.092, 0.924], [3.248, 2.379], [0.447, 1.4], [3.994, 3.949], [1.494, 2.195], [1.301, 1.595], [-0.606, -0.501], [0.665, 1.638], [0.856, 0.649], [2.573, 2.212], [2.35, 2.541], [0.489, 0.539], [-0.006, -1.155], [0.645, 0.671], [1.787, 2.271], [-0.253, 0.85], [0.847, 1.466]], GB: V2[] = [[-1.153, 0.814], [-2.61, -1.963], [-0.656, -1.221], [-0.831, -0.701], [-0.493, -1.395], [-2.619, -1.93], [-2.182, -1.188], [-1.713, 0.703], [-1.229, -2.201], [-0.873, -0.598], [-1.392, 1.264], [-0.715, 1.306], [-0.21, 1.659], [0.561, -1.164], [-1.487, -0.498], [-0.77, 0.819], [-0.128, 1.508], [-2.419, -0.12], [-1.119, 0.275], [-0.933, 0.406], [-1.642, -0.322], [-0.17, 0.841], [-2.1, -0.077], [-0.652, -0.307], [-1.852, -0.802], [1.281, 1.524], [-1.594, -1.425], [0.744, 0.917], [-0.519, -0.965], [-0.539, -1.122], [-0.882, -0.296], [-2.711, -1.856], [-2.209, -1.489], [0.551, -0.097], [-0.886, -1.978], [-0.075, 1.323], [0.278, -0.369], [-1.982, -2.354], [-1.502, -1.041], [-1.128, -0.591], [-2.595, -0.629], [-0.945, 1.065], [-0.718, -0.396], [-1.307, -1.356], [-0.945, 1.051], [0.563, -1.053], [1.687, 2.496], [-1.715, 0.492], [0.623, -0.094], [-1.68, 0.138], [-2.22, -1.693], [-0.504, 0.124], [-2.264, -1.847], [-0.834, 0.108], [-1.228, -0.616], [-3.124, -1.956], [-0.935, -0.775], [-1.031, -0.018], [-1.324, -1.44], [-0.43, -0.188], [-0.754, 0.846], [-0.32, 0.345], [-1.377, -1.841], [-0.215, 0.159], [-1.544, -0.847], [-1.686, 0.072], [-0.193, -0.35], [-1.64, -1.007], [-2.375, -0.783], [0.957, -0.601], [-1.479, -1.005], [-0.817, -1.197], [-1.598, -1.307], [-1.95, -0.527], [-1.075, -0.646], [-1.767, 1.425], [-0.2, 1.019], [0.679, 0.378], [-1.871, -2.081], [-1.746, -1.609], [-1.075, -1.966], [-0.766, 1.196], [-0.786, -1.306], [0.79, -1.471], [-0.063, -0.885], [-0.906, 1.083], [-0.206, -0.338], [-0.358, 0.795], [-1.035, -1.39], [0.563, 0.831], [-0.091, -1.591], [-1.499, -1.934], [-0.658, -0.964], [-0.761, 0.633], [-0.283, -1.326], [-1.663, -0.373], [-1.345, 0.196], [-0.629, 0.784], [-1.227, -0.594], [-2.487, -1.323], [-0.937, 0.036], [-0.627, 0.347], [-2.698, -1.018], [-0.231, 0.001], [-1.804, -0.751], [-0.419, 0.264], [-2.051, -0.063], [-1.119, -0.732], [0.664, -0.239], [-1.785, -1.249], [-1.052, 0.385], [-1.318, -0.958], [-1.372, -1.312], [-1.768, -0.918], [-0.396, -0.314], [-0.774, 0.591], [-0.34, -0.883], [-1.825, -0.871], [-1.081, -0.394], [-0.352, -0.466], [-1.139, -1.79], [1.033, 0.171], [-1.16, -1.764], [-0.342, -0.606], [0.028, 0.31], [-1.796, 0.597], [-0.77, -0.061], [-3.382, -1.515], [-1.934, -0.571], [-1.347, -0.046], [-0.794, -1.132], [-2.462, -1.985], [-1.218, -1.238], [0.939, -0.329], [1.566, 2.646], [0.798, 0.744], [-0.221, -1.229], [-0.698, 0.144], [-1.034, 0.003], [1.039, 2.091], [-1.025, -1.893], [-1.42, -1.344], [-1.018, 0.003], [-0.086, 1.202], [-0.721, 0.524], [-1.03, -0.285], [-0.228, 0.202], [0.389, 0.171], [0.292, 0.69], [-1.261, 1.535], [0.889, -0.807], [-1.72, -1.628], [-1.395, -0.88], [0.036, -0.103], [-0.711, 1.153], [-0.846, -1.704], [-2.066, -1.035], [0.884, 0.515], [-1.411, -0.686], [-2.69, -2.25], [-1.497, -1.539], [-0.823, -0.377], [-0.965, -0.323], [-0.174, -1.362], [-0.947, -1.645], [-1.944, -0.865], [-1.218, -1.371], [-1.527, -0.367], [0.272, -0.756], [-2.296, -2.083], [-0.005, -0.552], [1.472, -0.754], [0.539, -0.093], [-1.148, 1.24], [-0.646, -0.579], [-0.628, -0.937], [-2.7, -0.992], [-0.812, 0.659], [-2.96, 0.175], [-1.382, -2.281], [-1.051, 0.257], [-2.125, -0.372], [-1.014, -0.252], [-2.578, -1.474], [-2.181, 0.716], [-1.032, -0.353], [-0.413, 0.372], [-0.3, 1.756], [0.458, 1.845], [-0.457, 0.408], [-2.321, -1.809], [-1.118, -1.255], [-1.344, 0.376], [-0.804, 0.574], [-0.966, -0.868], [-1.356, -1.803], [-0.624, -1.448], [-0.135, -0.922], [-1.602, -0.207], [-2.082, -1.153]];
const covS = (P: V2[]) => { const m = meanOf(P), n = P.length; let a = 0, b = 0, d = 0; for (const p of P) { const u = p[0] - m[0], v = p[1] - m[1]; a += u * u; b += u * v; d += v * v; } return [[a / (n - 1), b / (n - 1)], [b / (n - 1), d / (n - 1)]] as M2; };
export const LDA: Lin = (() => { const Sa = covS(GA), Sb = covS(GB); const Sp: M2 = [[(Sa[0][0] + Sb[0][0]) / 2, (Sa[0][1] + Sb[0][1]) / 2], [(Sa[1][0] + Sb[1][0]) / 2, (Sa[1][1] + Sb[1][1]) / 2]]; const Si = inv2(Sp), ma = meanOf(GA), mb = meanOf(GB), d: V2 = [ma[0] - mb[0], ma[1] - mb[1]]; const w: V2 = [Si[0][0] * d[0] + Si[0][1] * d[1], Si[1][0] * d[0] + Si[1][1] * d[1]]; return {w, b: -0.5 * ((ma[0] + mb[0]) * w[0] + (ma[1] + mb[1]) * w[1])}; })();
export const LOGI: Lin = logistic2([...GA, ...GB], [...GA.map(() => 1), ...GB.map(() => 0)]);
export const G_ACC = [acc(LDA, [...GA, ...GB], [...GA.map(() => 1), ...GB.map(() => 0)]), acc(LOGI, [...GA, ...GB], [...GA.map(() => 1), ...GB.map(() => 0)])];
assert(Math.abs(angDeg(LDA.w) - 20.0) < 0.05 && Math.abs(angDeg(LOGI.w) - 20.2) < 0.1 && Math.abs(G_ACC[0] - 0.875) < 0.003 && Math.abs(G_ACC[1] - 0.877) < 0.004, 'plug-in 20.0°, logistic 20.2°, ~88 %');

// ---------------------------------------------------------------- 10. softmax
export const softmax = (a: number[]) => { const m = Math.max(...a), e = a.map(v => Math.exp(v - m)), s = e.reduce((x, y) => x + y, 0); return e.map(v => v / s); };
assert(softmax([2, 1, 0]).map(v => v.toFixed(3)).join() === '0.665,0.245,0.090', 'softmax(2,1,0)');
export const SM: {W: number[][]} = (() => { const W = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let it = 0; it < 2000; it++) { const G = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; TRI_ALL.forEach((p, t) => { const x = [1, p[0], p[1]], y = softmax(W.map(w => w[0] + w[1] * p[0] + w[2] * p[1])); for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) G[k][j] += ((TRI_LAB[t] === k ? 1 : 0) - y[k]) * x[j]; }); for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) W[k][j] += 0.01 * G[k][j]; }
  return {W}; })();
export const smPost = (p: V2) => softmax(SM.W.map(w => w[0] + w[1] * p[0] + w[2] * p[1]));
assert(TRI_ALL.every((p, t) => { const y = smPost(p); return y.indexOf(Math.max(...y)) === TRI_LAB[t]; }), 'softmax separates the three classes');

// ---------------------------------------------------------------- 11. ranking
export const MOV: V2[] = [[2.0, 1.0], [1.5, 2.5], [0.5, 0.8], [3.0, 2.8], [0.8, 2.2], [2.6, 0.4]];
export const HIDDEN: V2 = [0.8, 0.6];
export const RANK: number[] = (() => { const s = MOV.map(m => m[0] * HIDDEN[0] + m[1] * HIDDEN[1]); const o = s.map((v, i) => ({v, i})).sort((a, b) => b.v - a.v); const r = new Array(6).fill(0); o.forEach((e, k) => (r[e.i] = k + 1)); return r; })();
export const RPAIRS: [number, number][] = []; for (let u = 0; u < 6; u++) for (let v = 0; v < 6; v++) if (RANK[u] < RANK[v]) RPAIRS.push([u, v]);
const sc = (w: V2, i: number) => w[0] * MOV[i][0] + w[1] * MOV[i][1];
export const violated = (w: V2) => RPAIRS.filter(([u, v]) => sc(w, v) > sc(w, u));
export const RANK_W: V2[] = (() => { let w: V2 = [1, -1]; const out: V2[] = [w];
  for (let ep = 0; ep < 50; ep++) { let ch = 0; for (const [u, v] of RPAIRS) if (sc(w, v) > sc(w, u)) { w = [w[0] - 0.05 * (MOV[v][0] - MOV[u][0]), w[1] - 0.05 * (MOV[v][1] - MOV[u][1])]; ch++; } out.push(w); if (!ch) break; }
  return out; })();
assert(RANK.join() === '4,2,6,1,5,3' && RPAIRS.length === 15 && violated(RANK_W[0]).length === 6, 'ranking: 6 of 15 wrong at the start');
assert(violated(RANK_W[RANK_W.length - 1]).length === 0 && Math.abs(angDeg(RANK_W[RANK_W.length - 1]) - 35.0) < 0.1 && RANK_W.length - 1 === 7, 'ranking: fixed after 7 passes, 35°');

// ---------------------------------------------------------------- 12. age and salary (illustration)
export const AGESAL: V2[] = Array.from({length: 50}, (_, i) => { const age = 24 + 38 * random('ag' + i); return [age, Math.round(22000 + 1500 * (age - 24) + 18000 * nrm('sl' + i))] as V2; });

// ---------------------------------------------------------------- plane helpers
/** Axes for a plane: x axis through the bottom of the box, y axis at the left, labels outside the corners. */
export const PlaneAxes: React.FC<{box: [number, number, number, number]; xl?: string; yl?: string; o?: number}> = ({box, xl, yl, o = 1}) => {
  const [x0, y0, x1, y1] = box;
  return (
    <g opacity={o}>
      <line x1={x0} y1={y1} x2={x1 + 16} y2={y1} stroke={C.dim} strokeWidth={3.5} />
      <line x1={x0} y1={y1} x2={x0} y2={y0 - 16} stroke={C.dim} strokeWidth={3.5} />
      <polygon points={`${x1 + 30},${y1} ${x1 + 12},${y1 - 8} ${x1 + 12},${y1 + 8}`} fill={C.dim} />
      <polygon points={`${x0},${y0 - 30} ${x0 - 8},${y0 - 12} ${x0 + 8},${y0 - 12}`} fill={C.dim} />
      {xl ? <text x={x1} y={y1 + 40} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>{xl}</text> : null}
      {yl ? <text x={x0 + 16} y={y0 - 20} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>{yl}</text> : null}
    </g>
  );
};
/** Dots for a list of points on a plane. o may be a function of the index. */
export const Dots: React.FC<{pts: V2[]; pl: Pl; r?: number; c?: string; o?: number | ((i: number) => number); show?: number}> = ({pts, pl, r = 5, c = P.raw, o = 1, show}) => {
  const m = toS(pl);
  return <g>{pts.slice(0, show ?? pts.length).map((p, i) => { const q = m(p); return <circle key={i} cx={q[0]} cy={q[1]} r={r} fill={c} opacity={typeof o === 'function' ? o(i) : o} />; })}</g>;
};

// ---------------------------------------------------------------- geometry helpers
/** Clip a convex polygon to the half-plane a·x + b·y + c ≥ 0 (Sutherland–Hodgman). */
export const clipPoly = (poly: V2[], a: number, b: number, c: number): V2[] => {
  const out: V2[] = [], f = (p: V2) => a * p[0] + b * p[1] + c;
  poly.forEach((A, k) => {
    const B = poly[(k + 1) % poly.length], fa = f(A), fb = f(B);
    if (fa >= 0) out.push(A);
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]); }
  });
  return out;
};
export const boxPoly = (x0: number, y0: number, x1: number, y1: number): V2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const polyPath = (poly: V2[], m: (p: V2) => V2) => (poly.length ? 'M' + poly.map(p => m(p).map(v => v.toFixed(1)).join(',')).join('L') + 'Z' : '');
/** Marching squares: segments of the level set f = lvl inside a box. */
export const contourSegs = (f: (p: V2) => number, lvl: number, box: [number, number, number, number], n = 80): [V2, V2][] => {
  const [x0, y0, x1, y1] = box, dx = (x1 - x0) / n, dy = (y1 - y0) / n;
  const v = Array.from({length: n + 1}, (_, i) => Array.from({length: n + 1}, (_, j) => f([x0 + i * dx, y0 + j * dy]) - lvl));
  const segs: [V2, V2][] = [];
  const ip = (a: V2, b: V2, va: number, vb: number): V2 => { const t = va / (va - vb); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const P0: V2 = [x0 + i * dx, y0 + j * dy], P1: V2 = [P0[0] + dx, P0[1]], P2: V2 = [P0[0] + dx, P0[1] + dy], P3: V2 = [P0[0], P0[1] + dy];
    const a = v[i][j], b = v[i + 1][j], c = v[i + 1][j + 1], d = v[i][j + 1], pts: V2[] = [];
    if ((a > 0) !== (b > 0)) pts.push(ip(P0, P1, a, b));
    if ((b > 0) !== (c > 0)) pts.push(ip(P1, P2, b, c));
    if ((c > 0) !== (d > 0)) pts.push(ip(P2, P3, c, d));
    if ((d > 0) !== (a > 0)) pts.push(ip(P3, P0, d, a));
    if (pts.length >= 2) segs.push([pts[0], pts[1]]);
    if (pts.length === 4) segs.push([pts[2], pts[3]]);
  }
  return segs;
};
