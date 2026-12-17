// The recurring pieces of Between S and G: the car plane (a fixed point set, with S, G and the halfway
// rectangle computed from it), the four-handled rectangle, the three sockets, and the computed data for
// shattering, PAC, regression, the error curves and the Boolean cards.
import React from 'react';
import {HtmlInCanvas, interpolate, Easing, random} from 'remotion';
import {C, FONT, MONO, T, rgba, useS, CL} from './kit';

type K = string | number;

// ---------------------------------------------------------------- palette
export const P = {
  raw: '#dfe5f5', pos: C.green, neg: C.red, hyp: C.teal, par: C.amber, prob: C.violet, hum: C.blue, truth: '#8b93b0',
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (s: string | number) => random(s);
export const ck = (o: number, c = P.pos, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✓</span>;
export const xx = (o: number, c = P.neg, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✗</span>;

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>
);
export const Illus: React.FC<{x: number; y: number; t?: string; o?: number}> = ({x, y, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; c?: string; s?: number; w?: number; center?: boolean; mono?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, c = C.text, s = 28, w = 700, center, mono, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, 10, d);
  return <div style={{position: 'absolute', left: center ? x - 450 : x, top: y, width: center ? 900 : undefined, textAlign: center ? 'center' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap'}}>{children}</div>;
};

// ---------------------------------------------------------------- plots (0..100 units on both axes)
export type Plot = {x: number; y: number; w: number; h: number};
export const PLANE: Plot = {x: 250, y: 250, w: 620, h: 620};
export const px = (p: Plot, v: number) => p.x + (v / 100) * p.w;
export const py = (p: Plot, v: number) => p.y + p.h - (v / 100) * p.h;
export type Rect = [number, number, number, number]; // x0, x1, y0, y1 in units
export const Axes: React.FC<{p: Plot; xl?: string; yl?: string; o?: number; s?: number}> = ({p, xl = 'x₁: price', yl = 'x₂: engine power', o = 1, s = 26}) => (
  <g opacity={o}>
    <line x1={p.x} y1={p.y + p.h} x2={p.x + p.w + 18} y2={p.y + p.h} stroke={C.dim} strokeWidth={4} />
    <line x1={p.x} y1={p.y + p.h} x2={p.x} y2={p.y - 18} stroke={C.dim} strokeWidth={4} />
    <polygon points={`${p.x + p.w + 32},${p.y + p.h} ${p.x + p.w + 14},${p.y + p.h - 9} ${p.x + p.w + 14},${p.y + p.h + 9}`} fill={C.dim} />
    <polygon points={`${p.x},${p.y - 32} ${p.x - 9},${p.y - 14} ${p.x + 9},${p.y - 14}`} fill={C.dim} />
    {xl ? <text x={p.x + p.w} y={p.y + p.h + 44} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={s}>{xl}</text> : null}
    {yl ? <text x={p.x + 16} y={p.y - 24} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={s}>{yl}</text> : null}
  </g>
);
/** A plus or minus mark. */
export const Mark: React.FC<{x: number; y: number; pos: boolean; s?: number; o?: number; c?: string}> = ({x, y, pos, s = 1, o = 1, c}) => {
  const col = c || (pos ? P.pos : P.neg), r = 15 * s;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill={rgba(col, 0.18)} stroke={col} strokeWidth={3} />
      <line x1={x - r * 0.55} y1={y} x2={x + r * 0.55} y2={y} stroke={col} strokeWidth={3.5} strokeLinecap="round" />
      {pos ? <line x1={x} y1={y - r * 0.55} x2={x} y2={y + r * 0.55} stroke={col} strokeWidth={3.5} strokeLinecap="round" /> : null}
    </g>
  );
};
/** A rectangle in plot units. dash: G-style; hatch: version-space fill. */
export const RectU: React.FC<{p: Plot; r: Rect; c?: string; dash?: boolean; fill?: number; w?: number; o?: number}> = ({p, r, c = P.hyp, dash, fill = 0, w = 4, o = 1}) => (
  <rect x={px(p, r[0])} y={py(p, r[3])} width={px(p, r[1]) - px(p, r[0])} height={py(p, r[2]) - py(p, r[3])} fill={rgba(c, fill)} stroke={c} strokeWidth={w} strokeDasharray={dash ? '14 10' : undefined} opacity={o} rx={4} />
);
/** The rectangle with four amber handles (recurring element 2). */
export const Handled: React.FC<{p: Plot; r: Rect; o?: number; labels?: boolean; fill?: number}> = ({p, r, o = 1, labels = true, fill = 0.1}) => {
  const [x0, x1, y0, y1] = [px(p, r[0]), px(p, r[1]), py(p, r[2]), py(p, r[3])];
  const hs = [[x0, (y0 + y1) / 2, 'p₁', -38, 8], [x1, (y0 + y1) / 2, 'p₂', 14, 8], [(x0 + x1) / 2, y0, 'e₁', -12, 38], [(x0 + x1) / 2, y1, 'e₂', -12, -18]] as const;
  return (
    <g opacity={o}>
      <rect x={x0} y={y1} width={x1 - x0} height={y0 - y1} fill={rgba(P.hyp, fill)} stroke={P.hyp} strokeWidth={4} rx={4} />
      {hs.map(([x, y, t, dx, dy]) => (
        <g key={t}>
          <rect x={x - 9} y={y - 9} width={18} height={18} rx={4} fill={P.par} stroke={C.bg} strokeWidth={2} />
          {labels ? <text x={x + dx} y={y + dy} fill={P.par} fontFamily={MONO} fontWeight={700} fontSize={24}>{t}</text> : null}
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- the car plane data (illustrative values)
export const CARS: {x: number; y: number; pos: boolean}[] = [
  {x: 40, y: 45, pos: true}, {x: 48, y: 58, pos: true}, {x: 55, y: 50, pos: true}, {x: 62, y: 62, pos: true},
  {x: 45, y: 53, pos: true}, {x: 58, y: 42, pos: true}, {x: 52, y: 66, pos: true}, {x: 65, y: 54, pos: true},
  {x: 28, y: 55, pos: false}, {x: 78, y: 50, pos: false}, {x: 52, y: 30, pos: false}, {x: 50, y: 80, pos: false},
  {x: 15, y: 20, pos: false}, {x: 20, y: 85, pos: false}, {x: 86, y: 86, pos: false}, {x: 88, y: 15, pos: false},
  {x: 32, y: 24, pos: false}, {x: 75, y: 84, pos: false}, {x: 84, y: 70, pos: false}, {x: 18, y: 62, pos: false},
];
const posPts = CARS.filter(c => c.pos), negPts = CARS.filter(c => !c.pos);
/** S: the tightest rectangle around the positives. */
export const S_RECT: Rect = [Math.min(...posPts.map(c => c.x)), Math.max(...posPts.map(c => c.x)), Math.min(...posPts.map(c => c.y)), Math.max(...posPts.map(c => c.y))];
/** G: grow each side of S outward until it meets a negative that lies within the rectangle's span (repeated until stable). */
const growG = (): Rect => {
  let [x0, x1, y0, y1] = S_RECT;
  for (let it = 0; it < 6; it++) {
    const inY = (n: {y: number}) => n.y > y0 && n.y < y1, inX = (n: {x: number}) => n.x > x0 && n.x < x1;
    x0 = Math.max(0, ...negPts.filter(n => inY(n) && n.x <= S_RECT[0]).map(n => n.x));
    x1 = Math.min(100, ...negPts.filter(n => inY(n) && n.x >= S_RECT[1]).map(n => n.x));
    y0 = Math.max(0, ...negPts.filter(n => n.x > x0 && n.x < x1 && n.y <= S_RECT[2]).map(n => n.y));
    y1 = Math.min(100, ...negPts.filter(n => n.x > x0 && n.x < x1 && n.y >= S_RECT[3]).map(n => n.y));
    void inX;
  }
  return [x0, x1, y0, y1];
};
export const G_RECT: Rect = growG();
for (const n of negPts) if (n.x > G_RECT[0] && n.x < G_RECT[1] && n.y > G_RECT[2] && n.y < G_RECT[3]) throw new Error('G contains a negative');
for (const q of posPts) if (!(q.x >= G_RECT[0] && q.x <= G_RECT[1] && q.y >= G_RECT[2] && q.y <= G_RECT[3])) throw new Error('G misses a positive');
export const H_RECT: Rect = [(S_RECT[0] + G_RECT[0]) / 2, (S_RECT[1] + G_RECT[1]) / 2, (S_RECT[2] + G_RECT[2]) / 2, (S_RECT[3] + G_RECT[3]) / 2];
/** S1-3: an illustrative true class C and a hypothesis h with one false negative and one false positive. */
export const C_TRUE: Rect = [36, 70, 38, 70];
export const H_MISS: Rect = [44, 80, 40, 68];
export const PlanePts: React.FC<{p?: Plot; o?: number; s?: number; only?: (c: {x: number; y: number; pos: boolean}, i: number) => number}> = ({p = PLANE, o = 1, s = 1, only}) => (
  <g>{CARS.map((c, i) => <Mark key={i} x={px(p, c.x)} y={py(p, c.y)} pos={c.pos} s={s} o={o * (only ? only(c, i) : 1)} />)}</g>
);

// ---------------------------------------------------------------- shattering
export type Pt = [number, number];
export const bbox = (pts: Pt[]): Rect => [Math.min(...pts.map(p => p[0])), Math.max(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[1]))];
export const rectSeparates = (pts: Pt[], lab: boolean[]) => {
  const pos = pts.filter((_, i) => lab[i]);
  if (!pos.length) return true;
  const [x0, x1, y0, y1] = bbox(pos);
  return pts.every((q, i) => lab[i] || !(q[0] >= x0 && q[0] <= x1 && q[1] >= y0 && q[1] <= y1));
};
export const labellings = (n: number) => Array.from({length: 2 ** n}, (_, k) => Array.from({length: n}, (_, i) => ((k >> (n - 1 - i)) & 1) === 1));
export const TRI: Pt[] = [[50, 80], [22, 28], [78, 28]];
export const DIAMOND: Pt[] = [[50, 85], [85, 50], [50, 15], [15, 50]];
export const ROW: Pt[] = [[15, 50], [38, 50], [62, 50], [85, 50]];
export const FIVE: Pt[] = [[50, 88], [88, 50], [50, 12], [12, 50], [52, 46]];
if (!labellings(4).every(l => rectSeparates(DIAMOND, l))) throw new Error('diamond not shattered');
if (rectSeparates(ROW, [true, false, false, true])) throw new Error('row unexpectedly separated');
if (rectSeparates(FIVE, [true, true, true, true, false])) throw new Error('five unexpectedly separated');
if (!labellings(3).every(l => rectSeparates(TRI, l))) throw new Error('triangle not shattered');

// ---------------------------------------------------------------- PAC
export const pacN = (eps: number, del: number) => Math.ceil((4 / eps) * Math.log(4 / del));
export const PAC_BARS = [{t: 'ε = 0.1, δ = 0.05', n: pacN(0.1, 0.05)}, {t: 'halve ε', n: pacN(0.05, 0.05)}, {t: 'halve δ', n: pacN(0.1, 0.025)}];
if (PAC_BARS[0].n !== 176 || PAC_BARS[1].n !== 351 || PAC_BARS[2].n !== 204) throw new Error('PAC numbers changed');
/** The illustrative true rectangle for the strip picture, and seeded uniform samples. */
export const PAC_C: Rect = [25, 75, 25, 75];
export const PAC_SAMPLES: Pt[] = Array.from({length: 70}, (_, k) => [4 + rnd('pacx' + k) * 92, 4 + rnd('pacy' + k) * 92]);

// ---------------------------------------------------------------- regression data and fits
/** Solves the normal equations for a polynomial of the given order (x scaled to [-1, 1] for conditioning). */
export const polyfit = (xs: number[], ys: number[], order: number) => {
  const n = order + 1, A = Array.from({length: n}, () => Array(n + 1).fill(0));
  xs.forEach((x, k) => { for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += x ** (i + j); A[i][n] += ys[k] * x ** i; } });
  for (let i = 0; i < n; i++) {
    let m = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r; [A[i], A[m]] = [A[m], A[i]];
    for (let r = 0; r < n; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c]; }
  }
  return A.map((row, i) => row[n] / row[i]);
};
export const polyval = (w: number[], x: number) => w.reduce((a, c, i) => a + c * x ** i, 0);
/** The hidden function: a cubic on [-1, 1]. */
export const TRUEF = (x: number) => 0.5 + 0.9 * x - 0.4 * x * x - 0.8 * x ** 3;
const gauss = (s: string) => (rnd(s + 'a') + rnd(s + 'b') + rnd(s + 'c') + rnd(s + 'd') - 2) / 0.58;
/** Seven noisy points (order 6 interpolates them exactly). */
export const REG_X = [-0.9, -0.62, -0.33, -0.05, 0.25, 0.55, 0.85];
export const REG_Y = REG_X.map((x, i) => TRUEF(x) + 0.16 * gauss('ry' + i));
export const FITS = [1, 2, 6].map(o => polyfit(REG_X, REG_Y, o));
/** U-curves: train and validation error by order, for 12 and 40 training points (validation: 200 points). */
const sample = (n: number, tag: string) => { const xs = Array.from({length: n}, (_, i) => -1 + 2 * rnd(tag + 'x' + i)); return {xs, ys: xs.map((x, i) => TRUEF(x) + 0.16 * gauss(tag + 'y' + i))}; };
const VAL = sample(200, 'val');
const mse = (w: number[], d: {xs: number[]; ys: number[]}) => d.xs.reduce((a, x, i) => a + (polyval(w, x) - d.ys[i]) ** 2, 0) / d.xs.length;
export const UCURVES = [12, 40].map(n => {
  const tr = sample(n, 'tr' + n);
  return [1, 2, 3, 4, 5, 6, 7, 8].map(o => { const w = polyfit(tr.xs, tr.ys, o); return {o, train: mse(w, tr), val: mse(w, VAL)}; });
});

// ---------------------------------------------------------------- Boolean functions (Table 2.1)
/** Card k (1..16): its outputs for inputs 00, 01, 10, 11 are the bits of k - 1, most significant first. */
export const CARD_BITS = Array.from({length: 16}, (_, k) => [3, 2, 1, 0].map(b => ((k >> b) & 1)));
export const INPUTS = ['00', '01', '10', '11'];
const removed = CARD_BITS.map((b, i) => (b[1] === 1 ? i + 1 : 0)).filter(Boolean);
if (removed.join(',') !== '5,6,7,8,13,14,15,16') throw new Error('Table 2.1 check failed');
export const BIG = (2n ** 1024n).toString();
if (BIG.length !== 309) throw new Error('2^1024 digits');

// ---------------------------------------------------------------- the three sockets (recurring element 3)
export const SOCKETS = ['model', 'loss', 'optimization'];
export const Sockets: React.FC<{x: number; y: number; w?: number; fill?: React.ReactNode[]; lit?: number[]; o?: number; locks?: number[]}> = ({x, y, w = 1360, fill = [], lit = [], o = 1, locks}) => {
  const sw = (w - 2 * 30) / 3;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, display: 'flex', gap: 30}}>
      {SOCKETS.map((t, i) => (
        <div key={t} style={{width: sw, position: 'relative'}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 24, letterSpacing: 3, textTransform: 'uppercase', color: lit.includes(i) ? P.hyp : C.dim, marginBottom: 8}}>{t}</div>
          <div style={{height: 300, borderRadius: 22, background: '#0d1328', border: `3px solid ${lit.includes(i) ? P.hyp : C.line}`, boxShadow: lit.includes(i) ? `0 0 0 4px ${rgba(P.hyp, 0.15)} inset` : 'inset 0 8px 30px rgba(0,0,0,0.6)', overflow: 'hidden', position: 'relative'}}>{fill[i] ?? null}</div>
          {locks && locks[i] !== undefined ? (
            <svg width={70} height={80} style={{position: 'absolute', right: -14, top: 20}}>
              <path d={`M18,38 L18,${26 - 14 * locks[i]} Q18,6 35,6 Q52,6 52,24 L52,38`} fill="none" stroke={locks[i] >= 1 ? P.pos : C.gold} strokeWidth={6} transform={locks[i] >= 1 ? 'translate(14 -6)' : undefined} />
              <rect x={10} y={36} width={50} height={38} rx={8} fill={locks[i] >= 1 ? P.pos : C.gold} />
            </svg>
          ) : null}
        </div>
      ))}
    </div>
  );
};

export const ease = Easing.bezier(0.2, 0.7, 0.2, 1);
export {CL, interpolate, useS};
export type {K};
