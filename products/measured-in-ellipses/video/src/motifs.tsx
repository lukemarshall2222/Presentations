// The recurring pieces of Measured in Ellipses: the car-buyer cloud with customers A and B, the covariance tiles,
// the three car-type classes, the ladder, and every number the scenes show, computed here and checked with asserts
// (a failed check stops the build).
import React from 'react';
import {HtmlInCanvas, random} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';

type K = string | number;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };
const near = (a: number, b: number, e = 1e-9) => Math.abs(a - b) < e;

// ---------------------------------------------------------------- palette
export const P = {
  raw: '#dfe5f5', c1: C.amber, c2: C.teal, c3: C.green, shape: C.violet, bad: C.red, tile: C.slate, grey: '#5d6684', up: C.green,
};
export const CLS = [P.c1, P.c2, P.c3];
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

// ---------------------------------------------------------------- recurring element 1: the car-buyer cloud, A and B
export const RHO = 0.8;
export const SIG: M2 = [[1, RHO], [RHO, 1]];                    // standardised age and income
export const SIG_I = inv2(SIG);
export const CLOUD: V2[] = sampleN(200, [0, 0], SIG, 'cloud');
export const A_PT: V2 = [Math.SQRT2, Math.SQRT2], B_PT: V2 = [Math.SQRT2, -Math.SQRT2];
export const DA = Math.sqrt(maha2(A_PT, [0, 0], SIG_I)), DB = Math.sqrt(maha2(B_PT, [0, 0], SIG_I));
assert(near(Math.hypot(...A_PT), 2) && near(Math.hypot(...B_PT), 2), 'A and B are both 2 by ruler');
assert(near(DA, Math.sqrt(4 / 1.8)) && near(DB, Math.sqrt(4 / 0.2)), 'Mahalanobis 1.49 and 4.47');
assert(near(DB / DA, 3), 'exactly three times as far');
assert(Math.abs(covOf(CLOUD)[0][1] / Math.sqrt(covOf(CLOUD)[0][0] * covOf(CLOUD)[1][1]) - RHO) < 0.06, 'the drawn cloud has sample correlation near 0.8');
export const NEAR_A = CLOUD.filter(p => Math.hypot(p[0] - A_PT[0], p[1] - A_PT[1]) < 0.6).length;
export const NEAR_B = CLOUD.filter(p => Math.hypot(p[0] - B_PT[0], p[1] - B_PT[1]) < 0.6).length;
assert(NEAR_A >= 8 && NEAR_B <= 1, 'A sits among buyers, B among none');
// Display units (for example): age = 42 + 12 z, income (thousands) = 60 + 18 z.
export const AGE = {m: 42, s: 12}, INC = {m: 60, s: 18};
export const VAR_AGE = AGE.s ** 2, VAR_INC = INC.s ** 2, COV_AI = RHO * AGE.s * INC.s;
assert(near(VAR_AGE, 144) && near(VAR_INC, 324) && near(COV_AI, 172.8), 'S0204 tiles: 144, 324, 172.8');

// ---------------------------------------------------------------- pause 1: five points on a parabola
export const PARA: V2[] = [-2, -1, 0, 1, 2].map(x => [x, x * x] as V2);
export const PARA_COV = (() => { const m = meanOf(PARA); return PARA.reduce((s, p) => s + (p[0] - m[0]) * (p[1] - m[1]), 0) / 5; })();
assert(near(PARA_COV, 0), 'parabola: covariance exactly 0');

// ---------------------------------------------------------------- the customer table (S0101, S0301), for example
export const TABLE = [
  ['34', 'married', '52,000'], ['51', 'single', '78,000'], ['27', 'single', '31,000'], ['45', 'married', '66,000'],
  ['38', 'divorced', '49,000'], ['60', 'married', '91,000'], ['29', 'married', '40,000'], ['47', 'single', '71,000'],
];
export const HOLES: [number, number][] = [[1, 2], [3, 1], [6, 0], [6, 2]]; // [row, col]; rows 1, 3, 6 have holes
export const HOLE_ROWS = [...new Set(HOLES.map(h => h[0]))];
assert(HOLE_ROWS.length === 3, '3 of 8 rows lost');
const numCol = (c: number) => TABLE.map((r, i) => ({v: parseFloat(r[c].replace(',', '')), i})).filter(o => !HOLES.some(h => h[0] === o.i && h[1] === c));
export const MEAN_AGE = numCol(0).reduce((s, o) => s + o.v, 0) / numCol(0).length;
export const MEAN_INC = numCol(2).reduce((s, o) => s + o.v, 0) / numCol(2).length;
export const MODE_MS = 'married';
assert(TABLE.filter((r, i) => r[1] === 'married' && !HOLES.some(h => h[0] === i && h[1] === 1)).length >= 3, 'married is the most common status');
export const fmtK = (v: number) => Math.round(v / 1000).toLocaleString('en-US') + ',000';
// The Jane table (the source's Exercise 3 solution), illustration
export const JANE = [['male', 'Jane'], ['male', 'Tom'], ['female', 'Jane'], ['male', 'Raj'], ['male', 'Ali'], ['female', 'Jane'], ['?', '?']];
assert(JANE.filter(r => r[0] === 'male').length > JANE.filter(r => r[0] === 'female').length, 'more men than women');
assert(JANE.filter(r => r[1] === 'Jane').length === 3, 'the most common name is Jane');

// ---------------------------------------------------------------- recurring element 3: three car-type classes (for example)
export const TRUE3: {m: V2; S: M2}[] = [
  {m: [-1.5, -0.8], S: [[0.42, 0.22], [0.22, 0.45]]},
  {m: [1.3, -1.0], S: [[0.55, -0.24], [-0.24, 0.32]]},
  {m: [0.1, 1.45], S: [[0.95, 0.34], [0.34, 0.36]]},
];
export const PTS3: V2[][] = TRUE3.map((c, i) => sampleN(36, c.m, c.S, 'car' + i));
export const M3 = PTS3.map(meanOf), S3 = PTS3.map(covOf);
export const PRI3 = [1 / 3, 1 / 3, 1 / 3];
export type Model = 'quad' | 'lin' | 'diag' | 'sph';
export const pooled = (Ss: M2[], pr: number[]): M2 => { let a = 0, b = 0, d = 0; Ss.forEach((S, i) => { a += pr[i] * S[0][0]; b += pr[i] * S[0][1]; d += pr[i] * S[1][1]; }); return [[a, b], [b, d]]; };
export const modelCovs = (Ss: M2[], pr: number[], model: Model): M2[] => {
  const Sp = pooled(Ss, pr);
  if (model === 'quad') return Ss;
  if (model === 'lin') return Ss.map(() => Sp);
  if (model === 'diag') return Ss.map(() => [[Sp[0][0], 0], [0, Sp[1][1]]] as M2);
  const s2 = (Sp[0][0] + Sp[1][1]) / 2; return Ss.map(() => [[s2, 0], [0, s2]] as M2);
};
/** Gaussian discriminant g_i(x) = -1/2 log|S_i| - 1/2 maha + log P(C_i). */
export const gauss2 = (x: V2, m: V2, S: M2, prior: number) => -0.5 * Math.log(det2(S)) - 0.5 * maha2(x, m, inv2(S)) + Math.log(prior);
export const scorer = (ms: V2[], Ss: M2[], pr: number[]) => { const Si = Ss.map(inv2), ld = Ss.map(det2).map(Math.log); return (x: V2) => ms.map((m, i) => -0.5 * ld[i] - 0.5 * maha2(x, m, Si[i]) + Math.log(pr[i])); };
// training accuracy is high, and the pooled model's boundaries are exactly linear
{
  const g = scorer(M3, S3, PRI3);
  const ok = PTS3.reduce((s, pts, i) => s + pts.filter(p => { const v = g(p); return v.indexOf(Math.max(...v)) === i; }).length, 0);
  assert(ok / 108 > 0.9, 'quadratic model separates the three car types well');
  const L = modelCovs(S3, PRI3, 'lin'), gl = scorer(M3, L, PRI3);
  const f = (x: V2) => gl(x)[0] - gl(x)[1];
  const p0: V2 = [0, 0], p1: V2 = [1, 0], p2: V2 = [0, 1], p3: V2 = [1, 1];
  assert(near(f(p3) - f(p1) - f(p2) + f(p0), 0, 1e-9), 'pooled covariance: the difference of scores is linear');
}

// ---------------------------------------------------------------- boundaries by marching squares
export type Seg = [V2, V2];
/** Zero-crossing polylines of the top-two ties of a K-class scorer over a box. */
export const boundaries = (g: (x: V2) => number[], box: [number, number, number, number], n = 90): V2[][] => {
  const [x0, x1, y0, y1] = box, K = g([x0, y0]).length;
  const X = (i: number) => x0 + ((x1 - x0) * i) / n, Y = (j: number) => y0 + ((y1 - y0) * j) / n;
  const G: number[][][] = [];
  for (let i = 0; i <= n; i++) { G[i] = []; for (let j = 0; j <= n; j++) G[i][j] = g([X(i), Y(j)]); }
  const segs: Seg[] = [];
  for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) {
    const f = (i: number, j: number) => G[i][j][a] - G[i][j][b];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([u, v]) => ({u, v, f: f(u, v)}));
      const pts: V2[] = [];
      for (let e = 0; e < 4; e++) {
        const p = c[e], q = c[(e + 1) % 4];
        if ((p.f > 0) !== (q.f > 0)) { const t = p.f / (p.f - q.f); pts.push([X(p.u + (q.u - p.u) * t), Y(p.v + (q.v - p.v) * t)]); }
      }
      if (pts.length < 2) continue;
      const mid: V2 = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2];
      const v = g(mid), top = Math.max(v[a], v[b]);
      if (v.some((w, k) => k !== a && k !== b && w > top)) continue;
      segs.push([pts[0], pts[1]]);
      if (pts.length === 4) segs.push([pts[2], pts[3]]);
    }
  }
  // chain segments into polylines
  const key = (p: V2) => `${p[0].toFixed(5)},${p[1].toFixed(5)}`;
  const used = new Array(segs.length).fill(false);
  const ends = new Map<string, number[]>();
  segs.forEach((s, i) => { for (const p of s) { const k = key(p); ends.set(k, [...(ends.get(k) || []), i]); } });
  const lines: V2[][] = [];
  for (let s0 = 0; s0 < segs.length; s0++) {
    if (used[s0]) continue;
    used[s0] = true;
    const line: V2[] = [segs[s0][0], segs[s0][1]];
    for (const dir of [1, -1]) {
      for (;;) {
        const tip = dir === 1 ? line[line.length - 1] : line[0];
        const nx = (ends.get(key(tip)) || []).find(i => !used[i]);
        if (nx === undefined) break;
        used[nx] = true;
        const s = segs[nx], other = key(s[0]) === key(tip) ? s[1] : s[0];
        if (dir === 1) line.push(other); else line.unshift(other);
      }
    }
    if (line.length > 3) lines.push(line);
  }
  return lines.sort((p, q) => q.length - p.length);
};
export const polyD = (line: V2[], map: (p: V2) => V2) => line.map((p, i) => { const q = map(p); return `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`; }).join('');
export const BOX3: [number, number, number, number] = [-3.6, 3.6, -3, 3.2];
export const B3 = {
  quad: boundaries(scorer(M3, modelCovs(S3, PRI3, 'quad'), PRI3), BOX3),
  lin: boundaries(scorer(M3, modelCovs(S3, PRI3, 'lin'), PRI3), BOX3),
  diag: boundaries(scorer(M3, modelCovs(S3, PRI3, 'diag'), PRI3), BOX3),
  sph: boundaries(scorer(M3, modelCovs(S3, PRI3, 'sph'), PRI3), BOX3),
};
assert(B3.quad.length >= 2 && B3.lin.length >= 2, 'boundaries found');
// unequal priors: the amber class (0) becomes more likely; the linear boundaries move away from it
export const PRI3B = [0.6, 0.2, 0.2];
export const B3_LIN_PRIOR = boundaries(scorer(M3, modelCovs(S3, PRI3, 'lin'), PRI3B), BOX3);
{
  const g1 = scorer(M3, modelCovs(S3, PRI3, 'lin'), PRI3), g2 = scorer(M3, modelCovs(S3, PRI3, 'lin'), PRI3B);
  const mid: V2 = [(M3[0][0] + M3[1][0]) / 2, (M3[0][1] + M3[1][1]) / 2];
  const w = (g: (x: V2) => number[]) => { const v = g(mid); return v.indexOf(Math.max(...v)); };
  assert(w(g2) === 0, 'with a larger prior, amber wins the midpoint between amber and teal (the boundary moved toward teal)');
  void g1;
}
// S0502: a dragged point swings the boundary (a small class re-estimated after one point moves)
export const DRAG = {cls: 0, idx: (() => { let best = 0, bd = -1; PTS3[0].forEach((p, i) => { const d = Math.hypot(p[0] - M3[0][0], p[1] - M3[0][1]); if (d > bd) { bd = d; best = i; } }); return best; })()};

// ---------------------------------------------------------------- S0701, S0702: one simulated two-class set (the source's four-panel picture)
export const TRUE2: {m: V2; S: M2}[] = [{m: [-0.85, 0.55], S: [[0.16, -0.1], [-0.1, 0.62]]}, {m: [0.95, -0.45], S: [[0.55, 0.22], [0.22, 0.28]]}];
export const PRI2 = [0.5, 0.5];
export const BOX2: [number, number, number, number] = [-2.6, 2.6, -2.2, 2.4];
export const TRUE_LINE = boundaries(scorer(TRUE2.map(c => c.m), TRUE2.map(c => c.S), PRI2), BOX2)[0];
export const SAMPLE2 = TRUE2.map((c, i) => sampleN(22, c.m, c.S, 'two' + i));
const fit2 = (pts: V2[][]) => ({ms: pts.map(meanOf), Ss: pts.map(covOf)});
export const FANS: Record<Model, V2[][]> = (() => {
  const out: any = {quad: [], lin: [], diag: [], sph: []};
  for (let r = 0; r < 8; r++) {
    const pts = TRUE2.map((c, i) => sampleN(22, c.m, c.S, `rs${r}_${i}`));
    const f = fit2(pts);
    for (const m of ['quad', 'lin', 'diag', 'sph'] as Model[]) {
      const b = boundaries(scorer(f.ms, modelCovs(f.Ss, PRI2, m), PRI2), BOX2, 60)[0];
      if (b) out[m].push(b);
    }
  }
  return out;
})();
assert((['quad', 'lin', 'diag', 'sph'] as Model[]).every(m => FANS[m].length >= 6), 'eight resamples give fans');
// RDA on the one sample: S_i' = a s^2 I + b S + (1 - a - b) S_i, validation error on a large held-out set
export const FIT2 = fit2(SAMPLE2);
export const rdaCovs = (a: number, b: number): M2[] => {
  const Sp = pooled(FIT2.Ss, PRI2), s2 = (Sp[0][0] + Sp[1][1]) / 2;
  return FIT2.Ss.map(Si => [0, 1].map(r => [0, 1].map(c => a * (r === c ? s2 : 0) + b * Sp[r][c] + (1 - a - b) * Si[r][c])) as M2);
};
const TEST2 = TRUE2.map((c, i) => sampleN(300, c.m, c.S, 'test' + i));
export const rdaErr = (a: number, b: number) => {
  const g = scorer(FIT2.ms, rdaCovs(a, b), PRI2);
  let e = 0; TEST2.forEach((pts, i) => pts.forEach(p => { const v = g(p); if (v.indexOf(Math.max(...v)) !== i) e++; }));
  return e / 600;
};
export const RDA_GRID: {a: number; b: number; e: number}[] = (() => {
  const o = []; for (let i = 0; i <= 10; i++) for (let j = 0; i + j <= 10; j++) o.push({a: i / 10, b: j / 10, e: rdaErr(i / 10, j / 10)}); return o;
})();
export const RDA_BEST = RDA_GRID.reduce((p, q) => (q.e < p.e ? q : p));
assert(RDA_GRID.length === 66, 'triangle grid of 66 points');

// ---------------------------------------------------------------- pause 3: same mean (the source's Exercise 7)
export const R_SAME = Math.sqrt((4 / 3) * Math.log(4));
{
  const g = (r: number) => (-0.5 * Math.log(0.25) - (r * r) / (2 * 0.5)) - (-0.5 * Math.log(4) - (r * r) / (2 * 2));
  assert(Math.abs(g(R_SAME)) < 1e-9 && g(R_SAME * 0.9) > 0 && g(R_SAME * 1.1) < 0, 'tight class wins inside r = 1.36');
  assert(Math.abs(R_SAME - 1.3596) < 1e-3, 'r = 1.36');
  const h = (x: number, y: number) => -(x * x / 2 + 2 * y * y) / 2 + (2 * x * x + y * y / 2) / 2;
  assert(near(h(1, 1), 0) && near(h(1, -1), 0) && h(2, 0.5) > 0 && h(0.5, 2) < 0, 'crossed classes: wedges along y = +-x');
}

// ---------------------------------------------------------------- S0801: words, for example
export const WORDS = ['missile', 'athlete', 'couture', 'model', 'runway'];
export const TOPICS = ['politics', 'sports', 'fashion'];
export const PW = [[0.41, 0.03, 0.01], [0.04, 0.58, 0.06], [0.01, 0.02, 0.44], [0.2, 0.17, 0.23], [0.12, 0.09, 0.16]];
export const informative = (w: number[]) => Math.max(...w) / Math.min(...w) > 3;
assert(informative(PW[0]) && informative(PW[1]) && informative(PW[2]) && !informative(PW[3]) && !informative(PW[4]), 'three useful words, two ambiguous');
export const SENTENCE = ['the', 'athlete', 'wore', 'couture', 'on', 'the', 'runway'];
export const FLAGS = WORDS.map(w => (SENTENCE.includes(w) ? 1 : 0));
// S0802: colour by car type, tallies (for example)
export const COLOURS = ['red', 'blue', 'green', 'black'];
export const TALLY = [[7, 2, 1, 2], [2, 4, 2, 4]];
assert(TALLY.every(r => r.reduce((a, b) => a + b, 0) === 12), '12 examples per class');

// ---------------------------------------------------------------- S0901: price paid from age and income (for example)
export const CARS = Array.from({length: 12}, (_, i) => {
  const age = 26 + ((i * 7) % 36) + 4 * random('ca' + i), inc = 30 + 60 * random('ci' + i);
  return {age, inc, price: 6 + 0.12 * age + 0.3 * inc + 2.2 * nrm('cp' + i)};
});
const solve3 = (A: number[][], b: number[]) => {
  const M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < 3; c++) { const p = M.slice(c).reduce((bi, r, k) => (Math.abs(r[c]) > Math.abs(M[bi][c]) ? k + c : bi), c); [M[c], M[p]] = [M[p], M[c]]; for (let r = 0; r < 3; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k < 4; k++) M[r][k] -= f * M[c][k]; } }
  return M.map((r, i) => r[3] / r[i]);
};
const fitLS = (X: number[][], r: number[]) => {
  const A = [0, 1, 2].map(i => [0, 1, 2].map(j => X.reduce((s, x) => s + x[i] * x[j], 0)));
  const b = [0, 1, 2].map(i => X.reduce((s, x, t) => s + x[i] * r[t], 0));
  return solve3(A, b);
};
export const XR = CARS.map(c => [1, c.age, c.inc]), RR = CARS.map(c => c.price);
export const W_FIT = fitLS(XR, RR);
export const W0 = [RR.reduce((a, b) => a + b, 0) / 12, 0, 0]; // start: the mean, no slopes
export const sse = (w: number[]) => XR.reduce((s, x, t) => s + (x[0] * w[0] + x[1] * w[1] + x[2] * w[2] - RR[t]) ** 2, 0);
assert([0, 0.25, 0.5, 0.75].every(t => sse(W0.map((v, i) => lerp(v, W_FIT[i], t))) > sse(W0.map((v, i) => lerp(v, W_FIT[i], t + 0.25))) - 1e-9), 'SSE falls along the path to the fit');
assert(W_FIT[2] > 0 && W_FIT[1] > 0, 'both weights positive in the car example');
// S0903: a sign flip with correlated inputs (illustration)
export const FLIP = (() => {
  const n = 200, x1 = Array.from({length: n}, (_, i) => nrm('f1' + i)), x2 = x1.map((v, i) => v + 0.3 * nrm('f2' + i));
  const r = x1.map((v, i) => 3 * v - x2[i] + 0.5 * nrm('fr' + i));
  const w = fitLS(x1.map((v, i) => [1, v, x2[i]]), r);
  const m2 = x2.reduce((a, b) => a + b, 0) / n, mr = r.reduce((a, b) => a + b, 0) / n;
  const cov = x2.reduce((s, v, i) => s + (v - m2) * (r[i] - mr), 0), v2 = x2.reduce((s, v) => s + (v - m2) ** 2, 0), vr = r.reduce((s, v) => s + (v - mr) ** 2, 0);
  return {corr: cov / Math.sqrt(v2 * vr), w2: w[2]};
})();
assert(FLIP.corr > 0.5 && FLIP.w2 < -0.5, 'x2 correlates positively with r, yet its weight is negative');
// S0902: lifting onto a parabola
export const LIFT = [-1.9, -1.6, -1.35, -0.7, -0.4, -0.1, 0.25, 0.55, 0.8, 1.3, 1.55, 1.85].map(x => ({x, k: Math.abs(x) < 1 ? 0 : 1}));
assert(LIFT.every(p => (p.x * p.x < 1) === (p.k === 0)), 'the line x^2 = 1 separates the lifted points');

// ---------------------------------------------------------------- S1001: a 4x4 scatter-plot matrix (illustration)
export const R4 = [[1, 0.6, 0.3, -0.4], [0.6, 1, 0.5, -0.2], [0.3, 0.5, 1, 0.1], [-0.4, -0.2, 0.1, 1]];
export const PTS4: number[][] = (() => {
  const L = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  for (let i = 0; i < 4; i++) for (let j = 0; j <= i; j++) { let s = R4[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(s) : s / L[j][j]; }
  return Array.from({length: 90}, (_, t) => { const z = [0, 1, 2, 3].map(k => nrm(`m4_${t}_${k}`)); return [0, 1, 2, 3].map(i => L[i].reduce((s, l, k) => s + l * z[k], 0)); });
})();

// ---------------------------------------------------------------- recurring element 2: the covariance tiles
/** A 2x2 grid of tiles. vals: [[a, b], [c, d]] as strings; o per tile; colour per grid. */
export const Tiles: React.FC<{x: number; y: number; s?: number; vals: string[][]; c?: string; o?: number[][]; labels?: string[][]; fs?: number; erase?: number; sans?: boolean}> = ({x, y, s = 150, vals, c = P.tile, o = [[1, 1], [1, 1]], labels, fs = 34, erase = 0, sans}) => (
  <>
    {[0, 1].map(r => [0, 1].map(k => (
      <div key={`${r}${k}`} style={{position: 'absolute', left: x + k * (s + 12), top: y + r * (s + 12), width: s, height: s, boxSizing: 'border-box', borderRadius: 16,
        background: rgba(c, r === k ? 0.22 : 0.12), border: `3px solid ${rgba(c, r === k ? 0.85 : 0.6)}`, opacity: o[r][k], display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
        <div style={{fontFamily: sans ? FONT : MONO, fontSize: fs, fontWeight: 700, color: C.text}}>{r !== k && erase > 0 ? (erase >= 1 ? '0' : vals[r][k]) : vals[r][k]}</div>
        {labels ? <div style={{fontFamily: FONT, fontSize: 19, fontWeight: 600, color: C.dim, marginTop: 6, textAlign: 'center', lineHeight: 1.1, padding: '0 6px'}}>{labels[r][k]}</div> : null}
        {r !== k && erase > 0 && erase < 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: `${erase * 100}%`, height: '100%', background: rgba(C.bg, 0.92), borderRadius: 14}} /> : null}
      </div>
    )))}
  </>
);

// ---------------------------------------------------------------- recurring element 4: the ladder
export const RUNGS = [
  {k: 'quad', t: 'each class its own', n: 'K · d(d + 1)/2', v: 165},
  {k: 'lin', t: 'shared', n: 'd(d + 1)/2', v: 55},
  {k: 'diag', t: 'shared, axis-aligned', n: 'd', v: 10},
  {k: 'sph', t: 'shared, one variance', n: '1', v: 1},
];
assert(RUNGS[0].v === 3 * 10 * 11 / 2 && RUNGS[1].v === 10 * 11 / 2 && RUNGS[2].v === 10 && RUNGS[3].v === 1, 'ladder counts at d = 10, K = 3');
/** Ladder: rails and four rungs, top = quadratic. lit: how many rungs are lit from the top (0..4), or an explicit array. */
export const Ladder: React.FC<{x: number; y: number; w?: number; h?: number; lit?: number[]; labels?: boolean; s?: number; bow?: number[]}> = ({x, y, w = 300, h = 520, lit = [], labels = true, s = 1, bow = [0, 0, 0, 0]}) => {
  const gap = h / 4.4;
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={w} height={h}>
      <g transform={`scale(${s})`}>
        <line x1={20} y1={0} x2={20} y2={h} stroke={P.tile} strokeWidth={8} strokeLinecap="round" />
        <line x1={w - 20} y1={0} x2={w - 20} y2={h} stroke={P.tile} strokeWidth={8} strokeLinecap="round" />
        {RUNGS.map((r, i) => {
          const yy = gap * (i + 0.7), on = lit[i] || 0;
          return (
            <g key={r.k}>
              <path d={`M20,${yy} Q${w / 2},${yy + bow[i]} ${w - 20},${yy}`} fill="none" stroke={on ? C.gold : rgba(P.tile, 0.6)} strokeWidth={on ? 12 : 9} strokeLinecap="round" opacity={0.4 + 0.6 * Math.max(on, 0.0)} />
              {labels ? <text x={w + 18} y={yy - 2} fill={on ? C.text : C.dim} fontFamily={FONT} fontWeight={700} fontSize={24} opacity={0.35 + 0.65 * on}>{r.t}</text> : null}
              {labels ? <text x={w + 18} y={yy + 28} fill={on ? C.gold : C.dim} fontFamily={MONO} fontWeight={700} fontSize={22} opacity={0.35 + 0.65 * on}>{r.n}</text> : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- small drawings
export const CarIcon: React.FC<{x: number; y: number; c: string; s?: number; o?: number}> = ({x, y, c, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-34,6 L-30,-6 Q-24,-18 -10,-18 L12,-18 Q22,-18 28,-6 L36,-2 Q40,0 40,8 L40,12 L-36,12 Z" fill={rgba(c, 0.35)} stroke={c} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={-20} cy={13} r={7} fill={C.bg} stroke={c} strokeWidth={3.5} />
    <circle cx={22} cy={13} r={7} fill={C.bg} stroke={c} strokeWidth={3.5} />
  </g>
);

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
