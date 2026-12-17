// The pieces of Built for the Data (Long and Thin, Part 2): every number the scenes show, computed here and checked with asserts.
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



// ================================================================ Built for the Data: data and checks
export const sig = (a: number) => 1 / (1 + Math.exp(-a));
export const relu = (a: number) => Math.max(0, a);

/** A greyscale (or colour) image as a BMP data URL, so <img> can show computed pixels. */
export const bmpURL = (w: number, h: number, px: (x: number, y: number) => [number, number, number]) => {
  const row = Math.ceil((w * 3) / 4) * 4, size = 54 + row * h, b = new Uint8Array(size), dv = new DataView(b.buffer);
  b[0] = 66; b[1] = 77; dv.setUint32(2, size, true); dv.setUint32(10, 54, true); dv.setUint32(14, 40, true);
  dv.setInt32(18, w, true); dv.setInt32(22, -h, true); dv.setUint16(26, 1, true); dv.setUint16(28, 24, true); dv.setUint32(34, row * h, true);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const [r, g, bl] = px(x, y), o = 54 + y * row + x * 3; b[o] = bl; b[o + 1] = g; b[o + 2] = r; }
  let s = ''; for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return 'data:image/bmp;base64,' + btoa(s);
};
const clampv = (v: number) => Math.max(0, Math.min(1, v));
const grey = (v: number): [number, number, number] => { const g = Math.round(clampv(v) * 255); return [g, g, g]; };

// ---------------------------------------------------------------- 1. the 8: a 100 x 100 handwritten eight (illustration)
export const N8 = 100;
const loopD = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) => Math.abs(Math.hypot((x - cx) / rx, (y - cy) / ry) - 1) * Math.min(rx, ry);
export const EIGHT: number[][] = Array.from({length: N8}, (_, y) => Array.from({length: N8}, (_, x) => {
  const xs = x - (y - 50) * 0.18; // a slight slant
  const d = Math.min(loopD(xs, y, 51, 31, 17, 15), loopD(xs, y, 49, 68, 22, 19));
  return clampv(1 - (d - 3.2) / 2);
}));
export const EIGHT_URL = bmpURL(N8, N8, (x, y) => grey(EIGHT[y][x]));

// ---------------------------------------------------------------- 2. the vertical-edge filter and its map
export const KV = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]];
const at8 = (x: number, y: number) => (x < 0 || y < 0 || x >= N8 || y >= N8 ? 0 : EIGHT[y][x]);
/** Zero-padded 3 x 3 convolution (correlation), bias 0, then ReLU: a 100 x 100 feature map. */
export const EDGE: number[][] = Array.from({length: N8}, (_, y) => Array.from({length: N8}, (_, x) => {
  let s = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) s += KV[j][i] * at8(x + i - 1, y + j - 1);
  return relu(s);
}));
export const EDGE_MAX = Math.max(...EDGE.flat());
/** The map as an image with alpha-like black background: bright where the filter fires. */
export const EDGE_URL = bmpURL(N8, N8, (x, y) => { const v = clampv(EDGE[y][x] / EDGE_MAX); return [Math.round(240 * v), Math.round(200 * v), Math.round(80 * v)]; });
export const UNPADDED = N8 - 3 + 1;
assert(UNPADDED === 98 && UNPADDED * UNPADDED === 9604, 'pause 4: 98 x 98 = 9,604 positions');
export const FILTER_PARAMS = 3 * 3 + 1;
assert(FILTER_PARAMS === 10, 'pause 4: ten parameters');
assert(N8 * N8 * 10 === 100000, 'padded: 10,000 units x 10 = 100,000 connections');
// channels: 3 -> 6 with 3 x 3 kernels
export const CH_SHARED = 6 * (9 + 1), CH_SEPARATE = 6 * (3 * 9 + 1);
assert(CH_SHARED === 60 && CH_SEPARATE === 168, 'channels 60 / 168');

// ---------------------------------------------------------------- 3. pooling: 2 x 2 max, stride 2
export const POOL: number[][] = Array.from({length: 50}, (_, y) => Array.from({length: 50}, (_, x) => Math.max(EDGE[2 * y][2 * x], EDGE[2 * y][2 * x + 1], EDGE[2 * y + 1][2 * x], EDGE[2 * y + 1][2 * x + 1])));
export const SLABS = [{c: 6, n: 50}, {c: 16, n: 25}, {c: 12, n: 10}];
export const FLAT = 12 * 10 * 10;
assert(FLAT === 1200, 'flatten 1,200');
// where the work and the parameters are, for this example stack (illustration):
// conv 1->6 3x3 on 100x100, pool; conv 6->16 3x3 on 50x50, pool; conv 16->12 6x6 unpadded 25->20, pool -> 12x10x10; fc 1,200 -> 512
export const CONV_MACS = 6 * 9 * 100 * 100 + 16 * 6 * 9 * 50 * 50 + 12 * 16 * 36 * 20 * 20;
export const CONV_PARAMS = 6 * (9 + 1) + 16 * (6 * 9 + 1) + 12 * (16 * 36 + 1);
export const FC_MACS = FLAT * 512, FC_PARAMS = FLAT * 512 + 512;
assert(CONV_MACS > 5 * FC_MACS && FC_PARAMS > 50 * CONV_PARAMS, 'computation in the convolutions, parameters in the fully connected layer');

// ---------------------------------------------------------------- 4. LeNet-5 (checked)
export const LENET = [
  {name: 'input', shape: '32 × 32', p: 0},
  {name: 'C1', shape: '6 @ 28 × 28', p: 6 * 26},
  {name: 'S2', shape: '6 @ 14 × 14', p: 6 * 2},
  {name: 'C3', shape: '16 @ 10 × 10', p: 1516},
  {name: 'S4', shape: '16 @ 5 × 5', p: 16 * 2},
  {name: 'C5', shape: '120', p: 400 * 120 + 120},
  {name: 'F6', shape: '84', p: 120 * 84 + 84},
  {name: 'out', shape: '10', p: 84 * 10 + 10},
];
export const LENET_C1_CONN = 28 * 28 * 6 * 26;
export const LENET_TOTAL = LENET.reduce((s, l) => s + l.p, 0);
assert(LENET_C1_CONN === 122304 && LENET[1].p === 156, 'LeNet C1: 122,304 connections, 156 parameters');
assert(LENET[5].p === 48120 && LENET[6].p === 10164, 'LeNet 48,120 and 10,164');
assert(LENET_TOTAL > 55000 && LENET_TOTAL < 65000, 'LeNet about 60,000 parameters');

// ---------------------------------------------------------------- 5. recurrent unfolding: 0.5^20 and 1.5^20
export const RNN_STEPS = 20;
export const RNN_SHRINK = Array.from({length: RNN_STEPS + 1}, (_, k) => 0.5 ** k);
export const RNN_GROW = Array.from({length: RNN_STEPS + 1}, (_, k) => 1.5 ** k);
assert(near(RNN_SHRINK[20], 9.5367431640625e-7) && Math.round(RNN_GROW[20]) === 3325, '0.5^20 ~ 1e-6, 1.5^20 ~ 3,325');

// ---------------------------------------------------------------- 6. LSTM and GRU
export const LSTM_HOLD = 0.73;
const gated = (d: number, h: number, g: number) => g * h * (d + h + 1);
export const LSTM_P = gated(100, 100, 4), GRU_P = gated(100, 100, 3);
assert(LSTM_P === 80400 && GRU_P === 60300, 'LSTM 80,400 vs GRU 60,300 for 100 inputs, 100 units');
/** A plain recurrent unit holding "man": the trace decays by 0.6 a word after the subject (illustration). */
export const SENT = ['The', 'man', 'who', 'entered', 'the', 'house', 'was', 'in', 'his', 'thirties'];
export const PLAIN_MEM = SENT.map((_, k) => (k < 1 ? 0 : 0.6 ** (k - 1)));

// ---------------------------------------------------------------- 7. sequences (illustration)
export const TEMPS = [14, 16, 15, 18, 19, 17, 20];
export const STREAM = Array.from({length: 40}, (_, i) => Math.sin(i * 0.55) * 0.6 + Math.sin(i * 1.7 + 1) * 0.25);

// ---------------------------------------------------------------- 8. GAN faces (illustration): simple shapes
export type Face = {w: number; eye: number; mouth: number; brow: number; hue: number};
export const FACES: Face[] = Array.from({length: 9}, (_, i) => ({w: 0.8 + 0.2 * random('fw' + i), eye: 0.28 + 0.12 * random('fe' + i), mouth: -0.6 + 1.4 * random('fm' + i), brow: random('fb' + i), hue: random('fh' + i)}));
export const GAN_Z = Array.from({length: 8}, (_, i) => nrm('gz' + i));
export const WASS_REAL = Array.from({length: 7}, (_, i) => 1.6 + 0.4 * nrm('wr' + i));
export const WASS_FAKE = Array.from({length: 7}, (_, i) => -1.2 + 0.4 * nrm('wf' + i));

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

