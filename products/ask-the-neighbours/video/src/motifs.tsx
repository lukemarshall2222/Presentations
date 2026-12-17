// The recurring pieces of Ask the Neighbours: the street, the 1-D sample, the two-class plane, the noisy curve, and
// every number the scenes show, computed here and checked with asserts (a failed check stops the build).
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


// ================================================================ Ask the Neighbours: data and checks
const dist = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const argsortBy = <T,>(xs: T[], f: (x: T) => number) => xs.map((x, i) => ({i, v: f(x)})).sort((a, b) => a.v - b.v || a.i - b.i).map(o => o.i);

// ---------------------------------------------------------------- 1. the street (illustration)
export type House = {p: V2; size: number; price: number};
/** About thirty houses on a map box (screen px); price grows with size and is higher toward the park (left). */
export const STREET: House[] = (() => {
  const out: House[] = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    if ((r === 2 && c === 3)) continue; // the empty plot
    const p: V2 = [200 + c * 150 + (rnd(`hx${r}${c}`) - 0.5) * 40, 300 + r * 135 + (rnd(`hy${r}${c}`) - 0.5) * 30];
    const size = Math.round(70 + rnd(`hs${r}${c}`) * 110);
    const price = Math.round(size * (2.4 + 1.4 * (1 - (p[0] - 200) / 750)) + (rnd(`hp${r}${c}`) - 0.5) * 40);
    out.push({p, size, price});
  }
  return out;
})();
export const NEW_HOUSE: House = {p: [650, 570], size: 118, price: 0};
const simH = (h: House) => Math.hypot((h.p[0] - NEW_HOUSE.p[0]) / 150, (h.p[1] - NEW_HOUSE.p[1]) / 150, (h.size - NEW_HOUSE.size) / 25);
export const NEAR5: number[] = argsortBy(STREET, simH).slice(0, 5);
export const NEW_PRICE = Math.round(NEAR5.reduce((s, i) => s + STREET[i].price, 0) / 5);
/** The map-nearest house that is skipped because its size is too different. */
export const SKIPPED: number = argsortBy(STREET, h => dist(h.p, NEW_HOUSE.p)).find(i => !NEAR5.includes(i) && dist(STREET[i].p, NEW_HOUSE.p) < Math.max(...NEAR5.map(j => dist(STREET[j].p, NEW_HOUSE.p))))!;
assert(SKIPPED !== undefined, 'a nearer house is skipped for its size');

// ---------------------------------------------------------------- 2. the 1-D sample
export const S1D: number[] = (() => {
  const g = (n: number, m: number, s: number, t: string) => Array.from({length: n}, (_, i) => m + s * nrm(t + i));
  return [...g(8, 1.5, 0.35, 'da'), ...g(5, 3.3, 0.3, 'db'), ...g(6, 6.3, 0.45, 'dc'), 7.7].map(v => Math.round(Math.min(7.9, Math.max(0.1, v)) * 100) / 100).sort((a, b) => a - b);
})();
export const N1 = S1D.length;
export const cdf1 = (x: number) => S1D.filter(v => v <= x).length / N1;
export const hist1 = (x: number, h: number, x0 = 0) => { const b = Math.floor((x - x0) / h); return S1D.filter(v => Math.floor((v - x0) / h) === b).length / (N1 * h); };
export const naive1 = (x: number, h: number, D = S1D) => D.filter(v => x - h / 2 < v && v <= x + h / 2).length / (D.length * h);
export const kde1 = (x: number, h: number) => S1D.reduce((s, v) => s + npdf((x - v) / h, 0, 1), 0) / (N1 * h);
export const dk1 = (x: number, k: number) => S1D.map(v => Math.abs(x - v)).sort((a, b) => a - b)[k - 1];
export const knn1 = (x: number, k: number) => k / (2 * N1 * dk1(x, k));
assert(N1 === 20, '20 points in the 1-D sample');
{ // the kernel estimate integrates to about 1; the k-nn one keeps growing with the range
  let a = 0; for (let x = -6; x <= 14; x += 0.01) a += kde1(x, 0.5) * 0.01; assert(Math.abs(a - 1) < 1e-3, 'kernel estimate area 1');
  let b1 = 0, b2 = 0; for (let x = -10; x <= 18; x += 0.01) b1 += knn1(x, 3) * 0.01; for (let x = -100; x <= 108; x += 0.01) b2 += knn1(x, 3) * 0.01;
  assert(b2 > b1 + 0.1, 'k-nn area grows with the range');
}

// ---------------------------------------------------------------- 3. pause 1
export const P1PTS = [1, 2, 2.5, 3, 6, 7];
assert(near(naive1(2.5, 2, P1PTS), 0.25) && near(naive1(5, 2, P1PTS), 1 / 12), 'pause 1: 0.25 and 1/12');

// ---------------------------------------------------------------- 4. the curse: nearest / farthest distance ratio
export const CURSE: {d: number; ratio: number}[] = [2, 8, 50].map(d => {
  const pts = Array.from({length: 200}, (_, i) => Array.from({length: d}, (_, j) => random(`cu${d}_${i}_${j}`)));
  const q = Array.from({length: d}, (_, j) => random(`cq${d}_${j}`));
  const ds = pts.map(p => Math.sqrt(p.reduce((s, v, j) => s + (v - q[j]) ** 2, 0)));
  return {d, ratio: Math.min(...ds) / Math.max(...ds)};
});
assert(CURSE[0].ratio < CURSE[1].ratio && CURSE[1].ratio < CURSE[2].ratio && CURSE[2].ratio > 0.5, 'nearest/farthest ratio rises toward 1');
export const TILT = sampleN(60, [0, 0], [[1, 0.75], [0.75, 0.9]], 'tilt');

// ---------------------------------------------------------------- 5. the two-class plane
const sub = (n: number, m: V2, S: M2, t: string) => sampleN(n, m, S, t);
export const TC_SUB: V2[][] = [
  sub(16, [-1.7, 0.9], [[0.28, 0.05], [0.05, 0.2]], 'ta0'), sub(16, [-0.6, -0.8], [[0.25, -0.04], [-0.04, 0.22]], 'ta1'),
  sub(16, [1.5, 0.7], [[0.26, 0.04], [0.04, 0.25]], 'tb0'), sub(16, [0.5, -1.3], [[0.3, 0.05], [0.05, 0.16]], 'tb1'),
];
export const TC: V2[] = TC_SUB.flat();
export const TCL: number[] = TC_SUB.flatMap((g, i) => g.map(() => (i < 2 ? 0 : 1)));
export const TC_BOX = [-3.4, -2.4, 3.4, 2.4];
export const TC_MEANS: V2[] = [meanOf(TC.filter((_, i) => TCL[i] === 0)), meanOf(TC.filter((_, i) => TCL[i] === 1))];
export const TC_COVS: M2[] = [covOf(TC.filter((_, i) => TCL[i] === 0)), covOf(TC.filter((_, i) => TCL[i] === 1))];
export const TC_CENTRES: V2[] = TC_SUB.map(meanOf);
export const KV_Q: V2 = [0.15, -0.1], KV_H = 0.7;
export const KV_W: number[] = TC.map(p => Math.exp(-0.5 * (dist(p, KV_Q) / KV_H) ** 2));
export const KV_TOT = [0, 1].map(c => KV_W.reduce((s, w, i) => s + (TCL[i] === c ? w : 0), 0));
export const KV_WIN = KV_TOT[0] > KV_TOT[1] ? 0 : 1;
/** A query whose five nearest are three amber and two teal. */
export const KNN_Q: V2 = (() => {
  let best: V2 | null = null, bd = Infinity;
  for (let gx = -2.5; gx <= 2.5; gx += 0.05) for (let gy = -1.8; gy <= 1.8; gy += 0.05) {
    const q: V2 = [gx, gy], o = argsortBy(TC, p => dist(p, q)).slice(0, 5);
    const a = o.filter(i => TCL[i] === 0).length;
    const dd = dist(q, [-0.3, 0.1]);
    if (a === 3 && dd < bd) { bd = dd; best = q; }
  }
  return best!;
})();
export const KNN5 = argsortBy(TC, p => dist(p, KNN_Q)).slice(0, 5);
assert(KNN5.filter(i => TCL[i] === 0).length === 3, 'k-nn: three of five amber');
// Voronoi cells (clipped to the box) with the neighbour that made each edge
export type VEdge = {a: V2; b: V2; nb: number};
const vcell = (i: number, pts: V2[]): VEdge[] => {
  let poly: {v: V2; l: number}[] = [[TC_BOX[0], TC_BOX[1]], [TC_BOX[2], TC_BOX[1]], [TC_BOX[2], TC_BOX[3]], [TC_BOX[0], TC_BOX[3]]].map(v => ({v: v as V2, l: -1}));
  const pi = pts[i];
  pts.forEach((pj, j) => {
    if (j === i) return;
    const n: V2 = [pj[0] - pi[0], pj[1] - pi[1]], c = (n[0] * (pi[0] + pj[0]) + n[1] * (pi[1] + pj[1])) / 2;
    const ins = (v: V2) => n[0] * v[0] + n[1] * v[1] <= c + 1e-12;
    const cut = (A: V2, B: V2): V2 => { const fa = n[0] * A[0] + n[1] * A[1] - c, fb = n[0] * B[0] + n[1] * B[1] - c, t = fa / (fa - fb); return [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; };
    const out: {v: V2; l: number}[] = [];
    poly.forEach((A, k) => {
      const B = poly[(k + 1) % poly.length];
      const ia = ins(A.v), ib = ins(B.v);
      if (ia && ib) out.push(A);
      else if (ia && !ib) { out.push(A); out.push({v: cut(A.v, B.v), l: j}); }
      else if (!ia && ib) out.push({v: cut(A.v, B.v), l: A.l});
    });
    poly = out;
  });
  return poly.map((A, k) => ({a: A.v, b: poly[(k + 1) % poly.length].v, nb: A.l})).filter(e => dist(e.a, e.b) > 1e-9);
};
export const VOR: VEdge[][] = TC.map((_, i) => vcell(i, TC));
/** Voronoi cells of a subset of the plane's points (indices into TC); neighbours are indices into TC too. */
export const vorSub = (idx: number[]): VEdge[][] => { const pts = idx.map(i => TC[i]); return idx.map((_, k) => vcell(k, pts).map(e => ({...e, nb: e.nb >= 0 ? idx[e.nb] : -1}))); };
export const cellPath = (es: VEdge[], m: (p: V2) => V2) => es.length ? 'M' + es.map(e => m(e.a).map(v => v.toFixed(1)).join(',')).join('L') + 'Z' : '';
export const VOR_NB: number[][] = VOR.map(es => [...new Set(es.filter(e => e.nb >= 0).map(e => e.nb))]);
export const BOUNDARY: boolean[] = TC.map((_, i) => VOR_NB[i].some(j => TCL[j] !== TCL[i]));
export const KEPT = BOUNDARY.filter(Boolean).length;
{ // removing the interior points leaves the 1-nn decision unchanged
  const keep = TC.map((_, i) => i).filter(i => BOUNDARY[i]);
  const nn = (q: V2, idx: number[]) => TCL[idx.reduce((b, i) => (dist(TC[i], q) < dist(TC[b], q) ? i : b), idx[0])];
  const all = TC.map((_, i) => i);
  let bad = 0;
  for (let gx = TC_BOX[0]; gx <= TC_BOX[2]; gx += 0.07) for (let gy = TC_BOX[1]; gy <= TC_BOX[3]; gy += 0.07) if (nn([gx, gy], all) !== nn([gx, gy], keep)) bad++;
  assert(bad === 0, 'Voronoi editing keeps the 1-nn boundary');
  assert(KEPT > 6 && KEPT < TC.length * 0.6, 'a minority of points is kept');
}
// condensed nearest neighbour on the plane
export const CNN_ORDER: number[] = argsortBy(TC.map((_, i) => i), i => random('cnn' + i));
export const CNN_PASSES: {added: number[]}[] = (() => {
  const Z: number[] = [], passes: {added: number[]}[] = [];
  for (let p = 0; p < 10; p++) {
    const added: number[] = [];
    for (const i of CNN_ORDER) {
      if (Z.includes(i)) continue;
      if (!Z.length) { Z.push(i); added.push(i); continue; }
      const nb = Z.reduce((b, j) => (dist(TC[j], TC[i]) < dist(TC[b], TC[i]) ? j : b), Z[0]);
      if (TCL[nb] !== TCL[i]) { Z.push(i); added.push(i); }
    }
    passes.push({added});
    if (!added.length) break;
  }
  return passes;
})();
export const CNN_STORE: number[] = CNN_PASSES.flatMap(p => p.added);
assert(CNN_PASSES[CNN_PASSES.length - 1].added.length === 0 && CNN_PASSES.length >= 2, 'condensed NN converges');

// ---------------------------------------------------------------- 6. pause 2: the vote
export const P2Q: V2 = [0, 0];
export const P2NB: {c: 'x' | 'o'; p: V2}[] = [{c: 'x', p: [0.6, 0.3]}, {c: 'o', p: [-0.5, 0.75]}, {c: 'o', p: [0.2, -0.95]}, {c: 'x', p: [1.1, 0.55]}, {c: 'x', p: [-1.0, -0.9]}];
export const P2D = P2NB.map(n => dist(n.p, P2Q));
{
  const vote = (k: number) => { const a = P2NB.slice(0, k).filter(n => n.c === 'x').length; return a * 2 > k ? 'x' : 'o'; };
  assert(P2D.every((d, i) => i === 0 || d > P2D[i - 1]), 'pause 2: sorted by distance');
  assert(vote(1) === 'x' && vote(3) === 'o' && vote(5) === 'x', 'pause 2: x, o, x');
}

// ---------------------------------------------------------------- 7. pause 3: condensed NN on a line
export const P3PTS: {v: number; c: 'A' | 'B'}[] = [{v: 1, c: 'A'}, {v: 2, c: 'A'}, {v: 3, c: 'A'}, {v: 5, c: 'B'}, {v: 6, c: 'B'}, {v: 8, c: 'B'}];
export const P3ORDER = [3, 8, 1, 5, 2, 6];
const cls3 = (v: number) => P3PTS.find(p => p.v === v)!.c;
export const P3RUN: {v: number; nn: number | null; stored: boolean}[] = (() => {
  const Z: number[] = [], out: {v: number; nn: number | null; stored: boolean}[] = [];
  for (const v of P3ORDER) {
    if (!Z.length) { Z.push(v); out.push({v, nn: null, stored: true}); continue; }
    const nn = Z.reduce((b, z) => (Math.abs(z - v) < Math.abs(b - v) ? z : b), Z[0]);
    const st = cls3(nn) !== cls3(v); if (st) Z.push(v);
    out.push({v, nn, stored: st});
  }
  return out;
})();
{
  const Z = P3RUN.filter(r => r.stored).map(r => r.v);
  assert(Z.join() === '3,8,5', 'pause 3: stores 3, 8, 5');
  const ok = (S: number[]) => P3PTS.every(p => cls3(S.reduce((b, z) => (Math.abs(z - p.v) < Math.abs(b - p.v) ? z : b), S[0])) === p.c);
  assert(P3PTS.every(p => { const nn = Z.reduce((b, z) => (Math.abs(z - p.v) < Math.abs(b - p.v) ? z : b), Z[0]); return cls3(nn) === p.c; }), 'pause 3: second pass adds nothing');
  assert(ok([3, 5]) && ![1, 2, 3, 5, 6, 8].some(v => ok([v])), 'pause 3: {3, 5} is a smallest consistent subset');
}

// ---------------------------------------------------------------- 8. the stretched class (Mahalanobis vs Euclidean)
const U: V2 = [Math.SQRT1_2, Math.SQRT1_2], W: V2 = [Math.SQRT1_2, -Math.SQRT1_2];
const at = (a: number, b: number): V2 => [a * U[0] + b * W[0], a * U[1] + b * W[1]];
export const ST_X: V2[] = [at(1.4, 0), at(-1.3, 0), at(2.6, 0), at(-2.5, 0)];
export const ST_O: V2[] = [at(0.1, 0.9), at(-0.2, -0.95), at(1.6, 1.1)];
export const ST_PTS = [...ST_X.map(p => ({p, c: 'x' as const})), ...ST_O.map(p => ({p, c: 'o' as const}))];
export const ST_S: M2 = [[2.4 ** 2 * 0.5 + 0.25 * 0.5, 2.4 ** 2 * 0.5 - 0.25 * 0.5], [2.4 ** 2 * 0.5 - 0.25 * 0.5, 2.4 ** 2 * 0.5 + 0.25 * 0.5]];
export const ST_EU = argsortBy(ST_PTS, o => dist(o.p, [0, 0])).slice(0, 3);
export const ST_MA = argsortBy(ST_PTS, o => maha2(o.p, [0, 0], inv2(ST_S))).slice(0, 3);
export const ST_PROJ = ST_PTS.map(o => o.p[0] * W[0] + o.p[1] * W[1]);
export const ST_W = W;
assert(ST_EU.map(i => ST_PTS[i].c).join('') === 'oox', 'Euclidean 3-nn: o, o, x');
assert(ST_MA.map(i => ST_PTS[i].c).join('') === 'xxx', 'Mahalanobis 3-nn: x, x, x');
assert(ST_PROJ.every((v, i) => (ST_PTS[i].c === 'x' ? Math.abs(v) < 1e-9 : Math.abs(v) > 0.85)), 'projection separates');

// ---------------------------------------------------------------- 9. outliers
export const OUT30: V2[] = [[3.262, 3.663], [3.639, 4.648], [2.687, 4.811], [4.043, 5.894], [5.957, 6.392], [5.767, 4.947], [5.86, 6.505], [4.346, 5.61], [4.957, 6.44], [4.163, 4.698], [5.362, 5.258], [3.361, 5.36], [4.882, 4.76], [4.845, 5.219], [3.184, 6.552], [4.139, 2.759], [4.918, 6.457], [4.481, 6.551], [6.557, 4.137], [2.535, 3.765], [6.187, 4.183], [3.489, 3.662], [5.0, 4.974], [5.872, 5.989], [4.068, 4.843], [3.866, 5.072], [3.849, 3.8], [7.123, 5.032], [5.643, 7.538], [5.786, 4.886]];
export const XS: number[] = [0.104, 0.519, 0.559, 0.736, 0.792, 1.207, 1.262, 1.36, 1.473, 1.479, 1.503, 1.621, 1.73, 2.031, 2.053, 2.054, 2.254, 2.357, 2.452, 2.488, 2.551, 2.725, 2.979, 3.09, 3.23, 3.474, 3.534, 3.545, 3.595, 3.733, 3.822, 3.91, 4.119, 4.251, 4.468, 4.809, 4.882, 4.916, 5.035, 5.058, 5.103, 5.227, 5.269, 5.493, 5.581, 5.706, 5.715, 5.725, 5.917, 6.257, 6.468, 6.553, 6.659, 7.123, 7.131, 7.414, 7.586, 7.739, 7.796, 7.918];
export const RS: number[] = [0.027, 1.095, 0.323, 0.99, 1.031, 1.65, 1.436, 1.293, 1.652, 1.045, 1.733, 1.25, 1.188, 1.377, 1.518, 1.75, 1.377, 1.671, 1.713, 1.318, 0.978, 1.544, 1.152, 0.239, 0.535, 0.766, 0.198, 0.433, 0.041, 0.703, 0.602, 0.54, 0.913, 0.256, 0.269, 1.154, 0.024, 0.751, 0.102, 0.659, 1.346, 0.792, 0.462, 1.772, 0.838, 1.094, 1.283, 0.718, 1.807, 2.417, 2.39, 2.348, 2.313, 3.192, 1.787, 3.085, 3.33, 2.62, 3.486, 3.329];
export const VA: number[] = [2, 3, 12, 15, 19, 24, 25, 27, 29, 33, 34, 35, 41, 45, 47, 48, 49, 50, 54, 57];
export const OUT_PT: V2 = [25, 25];
const stats = (pts: V2[]) => { const m = meanOf(pts), n = pts.length; let a = 0, b = 0, d = 0; for (const p of pts) { const u = p[0] - m[0], v = p[1] - m[1]; a += u * u; b += u * v; d += v * v; } a /= n - 1; b /= n - 1; d /= n - 1; return {m, sd: Math.sqrt(a), corr: b / Math.sqrt(a * d), S: [[a, b], [b, d]] as M2}; };
export const OUT_BEFORE = stats(OUT30), OUT_AFTER = stats([...OUT30, OUT_PT]);
assert(Math.abs(OUT_BEFORE.corr - 0.28) < 0.005 && Math.abs(OUT_AFTER.corr - 0.94) < 0.005, 'outlier: corr 0.28 -> 0.94');
assert(Math.abs(OUT_BEFORE.sd - 1.18) < 0.005 && Math.abs(OUT_AFTER.sd - 3.83) < 0.005 && OUT_AFTER.sd / OUT_BEFORE.sd > 3, 'outlier: sd 1.18 -> 3.83');
// LOF with k = 3 (the source's simplified ratio)
export const LOF_T: V2[] = [[3, 1], [4, 1], [3.5, 2], [4.5, 2.6], [3, 3]];
export const dkT = (x: V2, k = 3, excl = -1) => LOF_T.map((p, j) => (j === excl ? Infinity : dist(p, x))).sort((a, b) => a - b)[k - 1];
export const lofOf = (x: V2) => { const nb = argsortBy(LOF_T, p => dist(p, x)).slice(0, 3); return dkT(x) / (nb.reduce((s, j) => s + dkT(LOF_T[j], 3, j), 0) / 3); };
export const LOF_Q: V2[] = [[4.8, 0.6], [2.5, 8.0]];
export const LOF_V = LOF_Q.map(lofOf);
assert(Math.abs(LOF_V[0] - 1.2) < 0.01 && Math.abs(LOF_V[1] - 3.81) < 0.01, 'LOF 1.2 and 3.8');

// ---------------------------------------------------------------- 10. the noisy curve and its smoothers
export const TRUE_G = (x: number) => Math.sin(x) + 0.3 * x;
export const TR: number[] = XS.map((_, i) => i).filter(i => !VA.includes(i));
const wsum = (x: number, w: (xt: number) => number, idx: number[]) => { let a = 0, b = 0; for (const i of idx) { const k = w(XS[i]); a += k * RS[i]; b += k; } return b > 0 ? a / b : NaN; };
const ALL = XS.map((_, i) => i);
export const regressogram = (x: number, h: number, x0 = 0) => { const b = Math.floor((x - x0) / h); return wsum(x, xt => (Math.floor((xt - x0) / h) === b ? 1 : 0), ALL); };
export const runMean = (x: number, h: number) => wsum(x, xt => (Math.abs(x - xt) < h ? 1 : 0), ALL);
export const kSmooth = (x: number, h: number, idx = ALL) => wsum(x, xt => Math.exp(-0.5 * ((x - xt) / h) ** 2), idx);
export const knnSmooth = (x: number, k: number) => { const o = argsortBy(ALL, i => Math.abs(XS[i] - x)).slice(0, k); return o.reduce((s, i) => s + RS[i], 0) / k; };
export const knnReach = (x: number, k: number) => ALL.map(i => Math.abs(XS[i] - x)).sort((a, b) => a - b)[k - 1];
/** Local least-squares line at x with weights w; returns [value at x, slope]. */
export const localLine = (x: number, w: (xt: number) => number): [number, number] => {
  let s0 = 0, s1 = 0, s2 = 0, t0 = 0, t1 = 0;
  for (const i of ALL) { const k = w(XS[i]), u = XS[i] - x; s0 += k; s1 += k * u; s2 += k * u * u; t0 += k * RS[i]; t1 += k * u * RS[i]; }
  const det = s0 * s2 - s1 * s1; return [(s2 * t0 - s1 * t1) / det, (s0 * t1 - s1 * t0) / det];
};
export const runLine = (x: number, h: number) => localLine(x, xt => (Math.abs(x - xt) < h ? 1 : 0));
export const loess = (x: number, h: number) => localLine(x, xt => Math.exp(-0.5 * ((x - xt) / h) ** 2));
export const LINE_FIT: [number, number] = (() => { const n = XS.length, mx = XS.reduce((a, b) => a + b) / n, my = RS.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0; XS.forEach((x, i) => { sxy += (x - mx) * (RS[i] - my); sxx += (x - mx) ** 2; }); const b = sxy / sxx; return [my - b * mx, b]; })();
const mse = (idx: number[], h: number) => idx.reduce((s, i) => s + (kSmooth(XS[i], h, TR) - RS[i]) ** 2, 0) / idx.length;
export const HS = [0.05, 0.1, 0.2, 0.3, 0.5, 0.8, 1.2, 2.0];
export const VAL = HS.map(h => ({h, tr: mse(TR, h), va: mse(VA, h)}));
export const HGRID = Array.from({length: 41}, (_, i) => 0.05 * Math.pow(40, i / 40));
export const VAL_CURVE = HGRID.map(h => ({h, tr: mse(TR, h), va: mse(VA, h)}));
{
  const best = VAL.reduce((b, r) => (r.va < b.va ? r : b));
  assert(best.h === 0.5 && Math.abs(best.va - 0.197) < 0.002 && Math.abs(VAL[0].tr - 0.025) < 0.002, 'validation minimum at h = 0.5');
  assert(VAL.every((r, i) => i === 0 || r.tr > VAL[i - 1].tr), 'training error rises with the width');
}
/** Discrete smoothing spline (Whittaker): minimise Σ w (r − g)² + λ Σ (second difference of g)² on a grid. */
export const SPL_X = Array.from({length: 81}, (_, i) => i * 0.1);
export const spline = (lam: number): number[] => {
  const n = SPL_X.length, wt = new Array(n).fill(0), wr = new Array(n).fill(0);
  XS.forEach((x, i) => { const j = Math.round(x / 0.1); wt[j] += 1; wr[j] += RS[i]; });
  const A = Array.from({length: n}, (_, i) => Array.from({length: n}, (_, j) => (i === j ? wt[i] : 0)));
  const s = lam / 0.1 ** 3; // per unit length, so λ is on the scale of the integral
  for (let k = 1; k < n - 1; k++) { const idx = [k - 1, k, k + 1], c = [1, -2, 1]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) A[idx[a]][idx[b]] += s * c[a] * c[b]; }
  const bvec = wr.slice();
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; [bvec[c], bvec[p]] = [bvec[p], bvec[c]]; for (let r = c + 1; r < n; r++) { const f = A[r][c] / A[c][c]; if (!f) continue; for (let k = c; k < n; k++) A[r][k] -= f * A[c][k]; bvec[r] -= f * bvec[c]; } }
  const g = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) { let s2 = bvec[r]; for (let k = r + 1; k < n; k++) s2 -= A[r][k] * g[k]; g[r] = s2 / A[r][r]; }
  return g;
};
export const SPL_LAMS = [0.001, 0.05, 2];
export const SPLINES = SPL_LAMS.map(spline);
export const curv = (g: number[]) => g.map((_, i) => (i === 0 || i === g.length - 1 ? 0 : (g[i - 1] - 2 * g[i] + g[i + 1]) / 0.01));
{
  const tot = SPLINES.map(g => curv(g).reduce((s, v) => s + v * v, 0));
  assert(tot[0] > tot[1] && tot[1] > tot[2], 'larger λ, less curvature');
}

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
