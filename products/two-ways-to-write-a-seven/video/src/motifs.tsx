// The recurring pieces of Two Ways to Write a Seven: the sevens, the seascape, the four groups, the rings and the
// triangles, and every number the scenes show, computed here and checked with asserts (a failed check stops the build).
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


// ---------------------------------------------------------------- generic clustering helpers
const d2 = (a: V2, b: V2) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
export type KM = {m: V2[]; lab: number[]; err: number};
/** k-means from given centres; returns every round (the assignment made from the round's start centres). */
export const kmeansRuns = (X: V2[], m0: V2[], maxIt = 50): KM[] => {
  const out: KM[] = []; let m = m0.map(p => [...p] as V2);
  for (let it = 0; it < maxIt; it++) {
    const lab = X.map(x => { let b = 0; m.forEach((c, j) => { if (d2(x, c) < d2(x, m[b])) b = j; }); return b; });
    const nm = m.map((c, j) => { const pts = X.filter((_, t) => lab[t] === j); return pts.length ? meanOf(pts) : c; });
    const err = X.reduce((s, x, t) => s + d2(x, nm[lab[t]]), 0);
    out.push({m: nm, lab, err});
    if (nm.every((c, j) => near(c[0], m[j][0], 1e-12) && near(c[1], m[j][1], 1e-12))) break;
    m = nm;
  }
  return out;
};
export const kmeansFinal = (X: V2[], k: number, seed: string) => {
  const idx: number[] = []; let i = 0;
  while (idx.length < k) { const c = Math.floor(random(seed + i++) * X.length); if (!idx.includes(c)) idx.push(c); }
  const r = kmeansRuns(X, idx.map(j => X[j]), 100); return {start: idx.map(j => X[j]), runs: r, last: r[r.length - 1]};
};
export const gpdf = (x: V2, m: V2, S: M2) => Math.exp(-0.5 * maha2(x, m, inv2(S))) / (2 * Math.PI * Math.sqrt(det2(S)));
export type EMS = {pi: number[]; m: V2[]; S: M2[]; h: number[][]; ll: number};
export const emRuns = (X: V2[], pi0: number[], m0: V2[], S0: M2[], n: number): EMS[] => {
  const out: EMS[] = []; let pi = pi0, m = m0, S = S0;
  for (let it = 0; it < n; it++) {
    const h = X.map(x => { const v = pi.map((p, i) => p * gpdf(x, m[i], S[i])); const s = v.reduce((a, b) => a + b, 0); return v.map(u => u / s); });
    const ll = X.reduce((s, x) => s + Math.log(pi.reduce((a, p, i) => a + p * gpdf(x, m[i], S[i]), 0)), 0);
    const K = pi.length, N = X.length;
    const npi = Array.from({length: K}, (_, i) => h.reduce((s, r) => s + r[i], 0) / N);
    const nm = Array.from({length: K}, (_, i) => { const w = h.reduce((s, r) => s + r[i], 0); return [X.reduce((s, x, t) => s + h[t][i] * x[0], 0) / w, X.reduce((s, x, t) => s + h[t][i] * x[1], 0) / w] as V2; });
    const nS = Array.from({length: K}, (_, i) => {
      const w = h.reduce((s, r) => s + r[i], 0); let a = 0, b = 0, d = 0;
      X.forEach((x, t) => { const u = x[0] - nm[i][0], v = x[1] - nm[i][1]; a += h[t][i] * u * u; b += h[t][i] * u * v; d += h[t][i] * v * v; });
      return [[a / w + 1e-6, b / w], [b / w, d / w + 1e-6]] as M2;
    });
    out.push({pi, m, S, h, ll});
    pi = npi; m = nm; S = nS;
  }
  return out;
};

// ---------------------------------------------------------------- recurring element 1: the sevens (slant across, bar length up), illustration
export const SEV_A = sampleN(40, [-0.3, -1.1], [[0.32, 0.05], [0.05, 0.1]], 'sevA');   // plain 7
export const SEV_B = sampleN(40, [0.35, 1.15], [[0.3, -0.04], [-0.04, 0.12]], 'sevB');  // European 7, with a bar
export const ONES = sampleN(30, [2.3, -1.2], [[0.08, 0], [0, 0.06]], 'ones');           // a 1, one style
export const SEVENS = [...SEV_A, ...SEV_B];
export const SEV_M = meanOf(SEVENS), SEV_S = covOf(SEVENS);
assert(Math.abs(SEV_M[1]) < 0.3 && SEVENS.filter(p => Math.hypot(p[0] - SEV_M[0], p[1] - SEV_M[1]) < 0.45).length <= 2, 'the single bell centres in the empty gap');
export const SEV_EM = emRuns(SEVENS, [0.5, 0.5], [[-0.5, -0.5], [0.5, 0.5]], [[[1, 0], [0, 1]], [[1, 0], [0, 1]]], 12);
{
  const last = SEV_EM[SEV_EM.length - 1];
  const okA = SEV_A.filter((_, t) => last.h[t][0] > 0.5).length, okB = SEV_B.filter((_, t) => last.h[40 + t][1] > 0.5).length;
  assert(okA === 40 && okB === 40, 'EM finds the two styles without labels');
}

// ---------------------------------------------------------------- the mixture (S1.2), for example
export const MIX = [{pi: 0.6, m: -1.2, s: 0.8}, {pi: 0.4, m: 1.6, s: 0.6}];
export const mixAt = (x: number) => MIX.reduce((s, c) => s + c.pi * npdf(x, c.m, c.s), 0);

// ---------------------------------------------------------------- recurring element 2: the seascape (illustration), its k-means palette
export const IMG_W = 96, IMG_H = 64;
const clamp255 = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
export const SEA: number[][] = (() => {
  const px: number[][] = [];
  for (let y = 0; y < IMG_H; y++) for (let x = 0; x < IMG_W; x++) {
    const n = (random(`sea${x}_${y}`) - 0.5) * 14;
    let c: number[];
    const sun = Math.hypot(x - 70, y - 27) < 6;
    if (y < 28) { const t = y / 28; c = sun ? [255, 196 - 20 * t, 90] : [120 + 60 * t, 170 + 40 * t, 230 + 10 * t]; }
    else if (y < 50) { const t = (y - 28) / 22, w = Math.sin(x / 4 + y * 1.3) * 10; c = [20 + 30 * t + w * 0.3, 80 + 50 * t + w, 140 + 40 * t + w]; }
    else { const t = (y - 50) / 14; c = [214 + 10 * t, 190 + 8 * t, 140 + 6 * t]; }
    px.push(c.map(v => clamp255(v + n)));
  }
  return px;
})();
const rgbD = (a: number[], b: number[]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
export const PALETTE: number[][] = (() => {
  const K = 256; let m = Array.from({length: K}, (_, j) => SEA[Math.floor(random('pal' + j) * SEA.length)].slice());
  for (let it = 0; it < 6; it++) {
    const sum = m.map(() => [0, 0, 0, 0]);
    SEA.forEach(p => { let b = 0, bd = Infinity; for (let j = 0; j < K; j++) { const d = rgbD(p, m[j]); if (d < bd) { bd = d; b = j; } } sum[b][0] += p[0]; sum[b][1] += p[1]; sum[b][2] += p[2]; sum[b][3]++; });
    m = m.map((c, j) => (sum[j][3] ? [sum[j][0] / sum[j][3], sum[j][1] / sum[j][3], sum[j][2] / sum[j][3]] : c));
  }
  return m.map(c => c.map(clamp255));
})();
export const QUANT: number[][] = SEA.map(p => { let b = 0, bd = Infinity; PALETTE.forEach((c, j) => { const d = rgbD(p, c); if (d < bd) { bd = d; b = j; } }); return PALETTE[b]; });
export const ERRIMG: number[][] = SEA.map((p, i) => [0, 1, 2].map(k => Math.abs(p[k] - QUANT[i][k])));
export const RAW_BITS = 640 * 480 * 24, Q_BITS = 640 * 480 * 8 + 256 * 24, RATIO = RAW_BITS / Q_BITS;
assert(RAW_BITS === 7372800 && Q_BITS === 2463744 && Math.abs(RATIO - 2.99) < 0.005, 'compression 2.99');
/** Hue (0..360) and lightness (0..1) of an RGB colour, for the colour plane. */
export const hueLight = (c: number[]): [number, number] => {
  const [r, g, b] = c.map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, l];
  const d = mx - mn; let h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, l];
};
export const SEA_HL = SEA.filter((_, i) => i % 3 === 0).map(hueLight);
export const PAL_HL = PALETTE.map(hueLight);
export const GRID_WASTED = (() => {
  let wasted = 0;
  for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) {
    const h = (i + 0.5) * 22.5, l = (j + 0.5) / 16;
    if (!SEA_HL.some(([hh, ll]) => Math.min(Math.abs(hh - h), 360 - Math.abs(hh - h)) < 11.25 && Math.abs(ll - l) < 1 / 32)) wasted++;
  }
  return wasted;
})();
assert(GRID_WASTED > 180, 'most of an even 16 x 16 palette falls where the image has no colours');
assert(PAL_HL.filter(([h]) => h > 180 && h < 250).length > 150, 'the k-means palette crowds into the blues');
/** A 24-bit BMP data URL for an image given as [r, g, b] rows. */
export const bmpURL = (px: number[][], w = IMG_W, h = IMG_H) => {
  const row = Math.ceil((w * 3) / 4) * 4, size = 54 + row * h, buf = new Uint8Array(size), dv = new DataView(buf.buffer);
  buf[0] = 66; buf[1] = 77; dv.setUint32(2, size, true); dv.setUint32(10, 54, true); dv.setUint32(14, 40, true);
  dv.setInt32(18, w, true); dv.setInt32(22, h, true); dv.setUint16(26, 1, true); dv.setUint16(28, 24, true); dv.setUint32(34, row * h, true);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = px[(h - 1 - y) * w + x], o = 54 + y * row + x * 3; buf[o] = p[2]; buf[o + 1] = p[1]; buf[o + 2] = p[0]; }
  let s = ''; for (let i = 0; i < buf.length; i++) s += String.fromCharCode(buf[i]);
  return 'data:image/bmp;base64,' + btoa(s);
};

// ---------------------------------------------------------------- pause 1: k-means by hand
export const LINE4 = [0, 2, 10, 12];
export const LINE_RUNS = (() => {
  let c = [0, 2]; const out: {lab: number[]; c: number[]; err: number}[] = [];
  for (let it = 0; it < 5; it++) {
    const lab = LINE4.map(x => (Math.abs(x - c[0]) <= Math.abs(x - c[1]) ? 0 : 1));
    const nc = [0, 1].map(j => { const p = LINE4.filter((_, t) => lab[t] === j); return p.reduce((a, b) => a + b, 0) / p.length; });
    const err = LINE4.reduce((s, x, t) => s + (x - nc[lab[t]]) ** 2, 0);
    out.push({lab, c: nc, err});
    if (nc[0] === c[0] && nc[1] === c[1]) break;
    c = nc;
  }
  return out;
})();
assert(LINE_RUNS.length === 3 && LINE_RUNS[0].c[1] === 8 && LINE_RUNS[0].err === 56 && LINE_RUNS[1].c[0] === 1 && LINE_RUNS[1].c[1] === 11 && LINE_RUNS[1].err === 4, 'pause 1: 8, then 1 and 11; error 56 then 4');

// ---------------------------------------------------------------- soft labels in 1-D (S3.2)
export const soft1 = (x: number) => { const a = npdf(x, 0, 1), b = npdf(x, 4, 1); return a / (a + b); };
assert(Math.abs(soft1(1) - 0.982) < 0.001 && near(soft1(2), 0.5) && Math.abs(soft1(3) - 0.018) < 0.001, 'soft labels 0.98, 0.50, 0.02');

// ---------------------------------------------------------------- recurring element 3: the four groups (illustration)
export const FOUR_TRUE: {n: number; m: V2; S: M2}[] = [
  {n: 55, m: [-1.6, -1.2], S: [[0.42, 0.22], [0.22, 0.3]]},
  {n: 40, m: [1.5, -1.4], S: [[0.12, 0], [0, 0.12]]},
  {n: 35, m: [-1.4, 1.55], S: [[0.1, -0.05], [-0.05, 0.22]]},
  {n: 30, m: [1.6, 1.4], S: [[0.32, -0.16], [-0.16, 0.18]]},
];
export const FOUR: V2[] = FOUR_TRUE.flatMap((g, i) => sampleN(g.n, g.m, g.S, 'four' + i));
export const FOUR_LAB: number[] = FOUR_TRUE.flatMap((g, i) => Array(g.n).fill(i));
export const KM_START: V2[] = [FOUR[3], FOUR[97], FOUR[104], FOUR[32]]; // two centres in each of two groups: they must migrate
export const KM_HIST: KM[] = kmeansRuns(FOUR, KM_START);
export const KM_LAST = KM_HIST[KM_HIST.length - 1];
export const KM_ROUNDS = KM_HIST.length;
assert(KM_ROUNDS === 5 && KM_LAST.err < 73, 'the demo start takes 5 rounds and reaches the best error');
export const ELBOW: number[] = [1, 2, 3, 4, 5, 6, 7].map(k => Math.min(...Array.from({length: 10}, (_, s) => kmeansFinal(FOUR, k, `el${k}_${s}`).last.err)));
assert(ELBOW.every((e, i) => i === 0 || e < ELBOW[i - 1] + 1e-9), 'the error falls with k');
assert(ELBOW[2] - ELBOW[3] > 3 * (ELBOW[3] - ELBOW[4]), 'the elbow is at 4');
export const LOCAL: number[] = Array.from({length: 50}, (_, s) => kmeansFinal(FOUR, 4, `loc${s}`).last.err);
export const LOCAL_BEST = Math.min(...LOCAL), LOCAL_WORST = Math.max(...LOCAL);
assert(LOCAL_WORST > 1.5 * LOCAL_BEST, 'some starts end in a worse valley');
// EM starts from k-means' centres with equal shares and equal round covariances, so the ellipses visibly grow, tilt and re-share
export const EM_HIST: EMS[] = emRuns(FOUR, [0.25, 0.25, 0.25, 0.25], KM_LAST.m, KM_LAST.m.map(() => [[0.25, 0], [0, 0.25]] as M2), 30);
export const EM_LAST = EM_HIST[EM_HIST.length - 1];
assert(EM_LAST.ll - EM_HIST[0].ll > 20, 'EM raises the log likelihood well above the round start');
assert(EM_HIST.every((e, i) => i === 0 || e.ll >= EM_HIST[i - 1].ll - 1e-6), 'EM: the log likelihood never goes down');
// k = 7 on the four groups (S8.1)
export const KM7 = kmeansFinal(FOUR, 7, 'k7').last;

// ---------------------------------------------------------------- recurring element 4a: the two rings and spectral clustering
export const RING_IN: V2[] = Array.from({length: 80}, (_, i) => { const t = 2 * Math.PI * random('ri' + i); return [Math.cos(t) * 1 + 0.08 * nrm('rix' + i), Math.sin(t) * 1 + 0.08 * nrm('riy' + i)] as V2; });
export const RING_OUT: V2[] = Array.from({length: 80}, (_, i) => { const t = 2 * Math.PI * random('ro' + i); return [Math.cos(t) * 3 + 0.08 * nrm('rox' + i), Math.sin(t) * 3 + 0.08 * nrm('roy' + i)] as V2; });
export const RINGS = [...RING_IN, ...RING_OUT];
const RN = RINGS.length;
export const KNN: number[][] = RINGS.map((p, i) => RINGS.map((q, j) => ({j, d: d2(p, q)})).filter(o => o.j !== i).sort((a, b) => a.d - b.d).slice(0, 8).map(o => o.j));
/** Cyclic Jacobi eigen-decomposition of a symmetric matrix: eigenvalues and column eigenvectors. */
const jacobi = (A0: number[][]) => {
  const n = A0.length, A = A0.map(r => r.slice()), V = A0.map((_, i) => A0.map((__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 30; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2;
    if (off < 1e-18) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-14) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
    }
  }
  return {vals: A.map((r, i) => r[i]), V};
};
export const SPEC = (() => {
  const B = RINGS.map(() => new Array(RN).fill(0));
  KNN.forEach((nb, i) => nb.forEach(j => { const w = Math.exp(-d2(RINGS[i], RINGS[j]) / (2 * 0.5 * 0.5)); B[i][j] = Math.max(B[i][j], w); B[j][i] = Math.max(B[j][i], w); }));
  const deg = B.map(r => r.reduce((a, b) => a + b, 0));
  const L = B.map((r, i) => r.map((b, j) => (i === j ? 1 : 0) - b / Math.sqrt(deg[i] * deg[j])));
  const {vals, V} = jacobi(L);
  const ord = vals.map((v, i) => ({v, i})).sort((a, b) => a.v - b.v);
  const U: V2[] = RINGS.map((_, r) => { const a = V[r][ord[0].i], b = V[r][ord[1].i], n = Math.hypot(a, b) || 1; return [a / n, b / n] as V2; });
  return {vals: ord.slice(0, 4).map(o => o.v), U};
})();
const ringAcc = (lab: number[]) => { const a = lab.filter((l, i) => l === (i < 80 ? 0 : 1)).length / RN; return Math.max(a, 1 - a); };
export const RING_KM = (() => { let best: KM | null = null; for (let s = 0; s < 20; s++) { const r = kmeansFinal(RINGS, 2, 'rk' + s).last; if (!best || r.err < best.err) best = r; } return best as KM; })();
export const RING_SP = (() => { let best: KM | null = null; for (let s = 0; s < 20; s++) { const r = kmeansFinal(SPEC.U, 2, 'rs' + s).last; if (!best || r.err < best.err) best = r; } return best as KM; })();
export const ACC_KM = ringAcc(RING_KM.lab), ACC_SP = ringAcc(RING_SP.lab);
assert(ACC_KM < 0.65 && ACC_SP === 1, 'k-means fails on the rings, spectral clustering separates them');
assert(Math.abs(SPEC.vals[0]) < 1e-6 && Math.abs(SPEC.vals[1]) < 1e-6, 'two zero eigenvalues: the graph splits into the two rings');

// ---------------------------------------------------------------- recurring element 4b: the two triangles and their dendrograms
export const TRI: Record<string, V2> = {a: [0, 0], b: [0, 1], c: [1, 0], d: [4, 0], e: [4, 1], f: [5, 0.5]};
export const TRI_G: V2 = [2.5, 0];
export type Merge = {h: number; a: string; b: string};
export const linkage = (P: Record<string, V2>, kind: 'single' | 'complete'): Merge[] => {
  let G = Object.keys(P).map(k => [k]); const out: Merge[] = [];
  const d = (u: string, v: string) => Math.hypot(P[u][0] - P[v][0], P[u][1] - P[v][1]);
  while (G.length > 1) {
    let best = {D: Infinity, i: 0, j: 0};
    for (let i = 0; i < G.length; i++) for (let j = i + 1; j < G.length; j++) {
      const ds = G[i].flatMap(u => G[j].map(v => d(u, v))), D = kind === 'single' ? Math.min(...ds) : Math.max(...ds);
      if (D < best.D - 1e-12) best = {D, i, j};
    }
    out.push({h: best.D, a: G[best.i].join(''), b: G[best.j].join('')});
    G[best.i] = [...G[best.i], ...G[best.j]]; G = G.filter((_, k) => k !== best.j);
  }
  return out;
};
export const SL = linkage(TRI, 'single'), CL = linkage(TRI, 'complete');
export const SLG = linkage({...TRI, g: TRI_G}, 'single'), CLG = linkage({...TRI, g: TRI_G}, 'complete');
assert(near(SL[SL.length - 1].h, 3) && Math.abs(CL[CL.length - 1].h - 5.025) < 0.001, 'top merges at 3 and 5.03');
assert(near(SLG[SLG.length - 1].h, 1.5) && Math.abs(CLG.find(m => m.b === 'g' || m.a === 'g')!.h - 2.55) < 0.01, 'bridge: single-link at 1.5, g joins at 2.55 in complete-link');

// ---------------------------------------------------------------- customers (S5), long thin clusters (S4), illustration
export const CUST: V2[][] = [sampleN(40, [-1.6, 1.3], [[0.12, 0.02], [0.02, 0.1]], 'cu0'), sampleN(40, [1.4, 1.6], [[0.14, -0.03], [-0.03, 0.08]], 'cu1'), sampleN(40, [0, -1.3], [[0.2, 0.05], [0.05, 0.1]], 'cu2')];
export const CUST_OUT: V2[] = [[2.6, -1.9], [-2.7, -1.8], [2.8, 0.1], [-0.4, 2.3], [-2.9, 0.2]];
export const THIN: V2[][] = [sampleN(50, [-1.5, 0.2], [[0.9, 0.62], [0.62, 0.46]], 'th0'), sampleN(50, [1.6, -0.2], [[0.5, -0.55], [-0.55, 0.7]], 'th1')];
export const COUNT_FULL = (50 * 51) / 2, COUNT_FA = 50 * 2 + 50;
assert(COUNT_FULL === 1275 && COUNT_FA === 150, '1,275 against 150');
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
