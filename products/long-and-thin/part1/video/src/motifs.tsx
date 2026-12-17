// The pieces of Long and Thin (Part 1): every number the scenes show, computed here and checked with asserts.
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



// ================================================================ Long and Thin: data and checks
export const sig = (a: number) => 1 / (1 + Math.exp(-a));
export const dsig = (a: number) => sig(a) * (1 - sig(a));
export const relu = (a: number) => Math.max(0, a);

// ---------------------------------------------------------------- 1. short and fat against long and thin (illustration)
const mlpCount = (sizes: number[]) => sizes.slice(1).reduce((s, n, k) => s + n * sizes[k] + n, 0);
export const FAT = [784, 2000, 10], THIN = [784, 100, 100, 100, 100, 100, 10];
export const FAT_W = mlpCount(FAT), THIN_W = mlpCount(THIN);
assert(FAT_W === 1590010 && THIN_W === 119910, 'weight counts');

// ---------------------------------------------------------------- 2. a handwritten 7 as a 28 x 28 grid (illustration)
export const SEVEN28: number[][] = (() => {
  const g = Array.from({length: 28}, () => new Array(28).fill(0));
  const ink = (x: number, y: number) => { for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const X = Math.round(x) + dx, Y = Math.round(y) + dy; if (X >= 0 && X < 28 && Y >= 0 && Y < 28) g[Y][X] = Math.max(g[Y][X], dx === 0 && dy === 0 ? 1 : 0.55); } };
  for (let t = 0; t <= 1; t += 0.01) ink(6 + 16 * t, 6 + 1.2 * Math.sin(t * 3));            // top bar
  for (let t = 0; t <= 1; t += 0.01) ink(22 - 9 * t, 7 + 16 * t);                            // stem
  return g;
})();

// ---------------------------------------------------------------- 3. vanishing gradients
export const VANISH = Array.from({length: 11}, (_, k) => 0.25 ** k);
assert(Math.abs(VANISH[10] - 9.5367431640625e-7) < 1e-15, 'pause 1: 0.25^10');
assert(Math.abs(dsig(0) - 0.25) < 1e-12 && Math.abs(dsig(5) - 0.0066) < 1e-4, 'sigmoid slopes');

// ---------------------------------------------------------------- 4. ReLU sparsity and fan-in (illustration, seeded)
export const RELU_SUMS = Array.from({length: 12}, (_, i) => nrm('rs' + i) * 1.2);
export const RELU_ZERO = RELU_SUMS.filter(a => a <= 0).length;
assert(RELU_ZERO >= 4 && RELU_ZERO <= 8, 'about half the ReLU units are zero');
const fanSums = (n: number, range: number) => Array.from({length: 300}, (_, s) => { let a = 0; for (let j = 0; j < n; j++) a += (2 * random(`fw${n}_${s}_${j}`) - 1) * range * random(`fx${n}_${s}_${j}`); return a; });
export const FAN10 = fanSums(10, 1), FAN1000 = fanSums(1000, 1), FAN1000S = fanSums(1000, Math.sqrt(10 / 1000));
const sd = (v: number[]) => { const m = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length); };
export const FAN_SD = [sd(FAN10), sd(FAN1000), sd(FAN1000S)];
assert(FAN_SD[1] > 4 * FAN_SD[0] && Math.abs(FAN_SD[2] / FAN_SD[0] - 1) < 0.25, 'fan-in: spread grows with sqrt(n); scaling the range fixes it');

// ---------------------------------------------------------------- 5. momentum in a narrow valley
export const valleyE = (p: V2) => 0.5 * (p[0] * p[0] / 16 + 9 * p[1] * p[1]);
const vGrad = (p: V2): V2 => [p[0] / 16, 9 * p[1]];
export const GD_PLAIN: V2[] = (() => { const out: V2[] = [[-7, 1.1]]; for (let k = 0; k < 16; k++) { const p = out[out.length - 1], g = vGrad(p); out.push([p[0] - 0.2 * g[0], p[1] - 0.2 * g[1]]); } return out; })();
export const GD_MOM: V2[] = (() => { const out: V2[] = [[-7, 1.1]]; let s: V2 = [0, 0]; for (let k = 0; k < 16; k++) { const p = out[out.length - 1], g = vGrad(p); s = [0.9 * s[0] + 0.1 * g[0], 0.9 * s[1] + 0.1 * g[1]]; out.push([p[0] - 0.6 * s[0], p[1] - 0.6 * s[1]]); } return out; })();
{
  const flips = (P: V2[]) => P.slice(1).filter((p, k) => Math.sign(p[1]) !== Math.sign(P[k][1])).length;
  assert(flips(GD_PLAIN) >= 10, 'plain descent zigzags');
  assert(Math.abs(GD_MOM[16][0]) < Math.abs(GD_PLAIN[16][0]), 'momentum gets further along the valley');
  assert(Math.max(...GD_MOM.slice(1).map(p => Math.abs(p[1]))) < 1.1, 'momentum swings less than the start');
}
// pause 2
export const MOM_ALT = (() => { let s = 0; return [1, -1, 1, -1].map(g => (s = 0.9 * s + 0.1 * g)); })();
export const MOM_STEADY = (() => { let s = 0; return [1, 1, 1, 1].map(g => (s = 0.9 * s + 0.1 * g)); })();
assert(MOM_ALT.map(v => v.toFixed(3)).join() === '0.100,-0.010,0.091,-0.018' && MOM_STEADY.map(v => v.toFixed(3)).join() === '0.100,0.190,0.271,0.344', 'pause 2 numbers');

// ---------------------------------------------------------------- 6. adaptive rates (illustration, seeded)
export const GRADMAG = Array.from({length: 12}, (_, i) => 0.05 + 2 * random('gm' + i) ** 2);
export const RATES = GRADMAG.map(g => 1 / Math.sqrt(g * g + 1e-3));

// ---------------------------------------------------------------- 7. batch normalization (illustration, seeded)
export const BN_RAW = Array.from({length: 64}, (_, i) => 3.6 + 0.35 * nrm('bn' + i));
export const BN_M = BN_RAW.reduce((a, b) => a + b, 0) / BN_RAW.length, BN_S = sd(BN_RAW);
export const BN_Z = BN_RAW.map(v => (v - BN_M) / BN_S);
assert(Math.abs(BN_Z.reduce((a, b) => a + b, 0) / 64) < 1e-9 && Math.abs(sd(BN_Z) - 1) < 1e-9, 'batch norm: mean 0, sd 1');

// ---------------------------------------------------------------- 8. weight decay (illustration, seeded)
export const WD0 = Array.from({length: 20}, (_, i) => nrm('wd' + i) * 0.9);
export const WD_NEEDED = WD0.map((_, i) => i % 5 === 1);
/** Weights after k steps of decay (λη = 0.06); needed weights are held up by the error gradient. */
export const wdAt = (k: number) => WD0.map((w, i) => (WD_NEEDED[i] ? w * (1 + 0.6 * (1 - 0.94 ** k)) : w * 0.94 ** k));
assert(Math.abs(0.99 ** 100 - 0.366) < 0.001, 'decay arithmetic');

// ---------------------------------------------------------------- 9. dropout: pause 3
assert(6 / 0.75 === 8, 'pause 3: 6 / 0.75 = 8');
export const DROP_MASKS = [0, 1, 2].map(b => Array.from({length: 24}, (_, i) => random(`dm${b}_${i}`) < 0.25));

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

