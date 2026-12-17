// The pieces of The Widest Margin (Part 1): every dataset and number the scenes show, computed here and checked with asserts.
import React from 'react';
import {HtmlInCanvas, random} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';

type K = string | number;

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
  <div style={{color: C.text, position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{color: C.text, position: 'relative', width: w, height: h}}>{children}</div>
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



// ---------------------------------------------------------------- this part's data (computed and checked in svm.ts)
export * from './svm';
import {gOf} from './svm';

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
export type Box4 = [number, number, number, number];
export const boxPoly = ([x0, y0, x1, y1]: Box4): V2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const polyPath = (poly: V2[], m: (p: V2) => V2) => (poly.length ? 'M' + poly.map(p => m(p).map(v => v.toFixed(1)).join(',')).join('L') + 'Z' : '');
/** The part of the line w·x + b = c inside a box, or null. */
export const lineInBox = (w: V2, b: number, c: number, box: Box4): [V2, V2] | null => {
  const n2 = w[0] * w[0] + w[1] * w[1];
  if (n2 < 1e-12) return null;
  const p0: V2 = [((c - b) * w[0]) / n2, ((c - b) * w[1]) / n2], d: V2 = [-w[1], w[0]];
  let t0 = -1e9, t1 = 1e9;
  const lim = (p: number, dd: number, lo: number, hi: number) => {
    if (Math.abs(dd) < 1e-12) { if (p < lo || p > hi) { t0 = 1; t1 = 0; } return; }
    const a = (lo - p) / dd, bb = (hi - p) / dd;
    t0 = Math.max(t0, Math.min(a, bb)); t1 = Math.min(t1, Math.max(a, bb));
  };
  lim(p0[0], d[0], box[0], box[2]); lim(p0[1], d[1], box[1], box[3]);
  if (t1 <= t0) return null;
  return [[p0[0] + t0 * d[0], p0[1] + t0 * d[1]], [p0[0] + t1 * d[0], p0[1] + t1 * d[1]]];
};
/** Grow a segment from a point on it (default its middle) outward, p from 0 to 1. */
const growSeg = (s: [V2, V2], p: number, from?: V2): [V2, V2] => {
  const [A, B] = s;
  let t = 0.5;
  if (from) { const dx = B[0] - A[0], dy = B[1] - A[1]; t = Math.max(0, Math.min(1, ((from[0] - A[0]) * dx + (from[1] - A[1]) * dy) / (dx * dx + dy * dy))); }
  const M: V2 = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
  return [[M[0] + (A[0] - M[0]) * p, M[1] + (A[1] - M[1]) * p], [M[0] + (B[0] - M[0]) * p, M[1] + (B[1] - M[1]) * p]];
};

// ---------------------------------------------------------------- the plane, its grid and marks
export const BOX: Box4 = [0, 0, 7, 7];
/** A light grid with axes, in plane units. */
export const Grid: React.FC<{pl: Pl; lo?: number; hi?: number; ylo?: number; yhi?: number; o?: number; step?: number; labels?: boolean; xl?: string; yl?: string}> = ({pl, lo = 0, hi = 7, ylo, yhi, o = 1, step = 1, labels = true, xl = 'x₁', yl = 'x₂'}) => {
  const m = toS(pl), Y0 = ylo ?? lo, Y1 = yhi ?? hi, xs: number[] = [], ys: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += step) xs.push(v);
  for (let v = Y0; v <= Y1 + 1e-9; v += step) ys.push(v);
  const [ax, ay] = m([lo, Y0]), [bx, by] = m([hi, Y1]);
  return (
    <g opacity={o}>
      {xs.map(v => <line key={'x' + v} x1={m([v, Y0])[0]} y1={ay} x2={m([v, Y0])[0]} y2={by} stroke={rgba(C.line, 0.7)} strokeWidth={1.5} />)}
      {ys.map(v => <line key={'y' + v} x1={ax} y1={m([lo, v])[1]} x2={bx} y2={m([lo, v])[1]} stroke={rgba(C.line, 0.7)} strokeWidth={1.5} />)}
      <line x1={ax} y1={ay} x2={bx + 16} y2={ay} stroke={C.dim} strokeWidth={3} />
      <line x1={ax} y1={ay} x2={ax} y2={by - 16} stroke={C.dim} strokeWidth={3} />
      {labels ? xs.filter(v => Math.abs(v - Math.round(v)) < 1e-9).map(v => <text key={'tx' + v} x={m([v, Y0])[0]} y={ay + 32} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={21}>{v}</text>) : null}
      {labels ? ys.filter(v => Math.abs(v - Math.round(v)) < 1e-9 && v !== Y0).map(v => <text key={'ty' + v} x={ax - 14} y={m([lo, v])[1] + 7} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={21}>{v}</text>) : null}
      <text x={bx + 30} y={ay + 8} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>{xl}</text>
      <text x={ax - 12} y={by - 26} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>{yl}</text>
    </g>
  );
};
/** Class +1: a teal square. */
export const Sq: React.FC<{x: V2; pl: Pl; s?: number; o?: number; c?: string; sc?: number}> = ({x, pl, s = 26, o = 1, c = C.teal, sc = 1}) => {
  const [X, Y] = toS(pl)(x), h = (s * sc) / 2;
  return <rect x={X - h} y={Y - h} width={2 * h} height={2 * h} rx={4} fill={c} stroke={rgba('#000000', 0.35)} strokeWidth={2} opacity={o} />;
};
/** Class -1: an amber triangle. */
export const Tri: React.FC<{x: V2; pl: Pl; s?: number; o?: number; c?: string; sc?: number}> = ({x, pl, s = 30, o = 1, c = C.amber, sc = 1}) => {
  const [X, Y] = toS(pl)(x), h = (s * sc) / 2;
  return <polygon points={`${X},${Y - h * 1.1} ${X + h},${Y + h * 0.8} ${X - h},${Y + h * 0.8}`} fill={c} stroke={rgba('#000000', 0.35)} strokeWidth={2} strokeLinejoin="round" opacity={o} />;
};
/** A labelled example: r = +1 square, r = -1 triangle. */
export const Mark: React.FC<{x: V2; r: number; pl: Pl; o?: number; c?: string; sc?: number}> = ({x, r, pl, o, c, sc}) => (r > 0 ? <Sq x={x} pl={pl} o={o} c={c} sc={sc} /> : <Tri x={x} pl={pl} o={o} c={c} sc={sc} />);
/** A support-vector ring: settles from wide and faint (p 0 → 1). */
export const SVR: React.FC<{x: V2; pl: Pl; p?: number; r?: number; c?: string}> = ({x, pl, p = 1, r = 24, c = '#ffffff'}) => {
  if (p <= 0) return null;
  const [X, Y] = toS(pl)(x);
  return <circle cx={X} cy={Y} r={r * (1 + 0.8 * (1 - p))} fill="none" stroke={c} strokeWidth={4} opacity={Math.min(1, p * 1.2)} />;
};

// ---------------------------------------------------------------- the road
/** The gold boundary g = 0, slate dashed margins at g = ±1 and the lit band between. p draws it out from `from`. */
export const Road: React.FC<{pl: Pl; w: V2; b: number; box?: Box4; p?: number; band?: number; o?: number; margins?: number; from?: V2; gold?: string; lw?: number; level?: number}> =
  ({pl, w, b, box = BOX, p = 1, band = 1, o = 1, margins = 1, from, gold = C.gold, lw = 6, level = 1}) => {
    if (p <= 0) return null;
    const m = toS(pl);
    const strip = clipPoly(clipPoly(boxPoly(box), w[0], w[1], b + level), -w[0], -w[1], level - b);
    const seg = (c: number, k: string, st: React.SVGProps<SVGLineElement>) => {
      const s = lineInBox(w, b, c, box);
      if (!s) return null;
      const [A, B] = growSeg(s, p, from ? (c === 0 ? from : undefined) : undefined);
      const a = m(A), bb = m(B);
      return <line key={k} x1={a[0]} y1={a[1]} x2={bb[0]} y2={bb[1]} {...st} />;
    };
    return (
      <g opacity={o}>
        {band > 0 ? <path d={polyPath(strip, m)} fill={rgba(C.gold, 0.1 * band * p)} /> : null}
        {margins > 0 ? seg(level, 'm1', {stroke: C.slate, strokeWidth: 3.5, strokeDasharray: '14 11', opacity: margins}) : null}
        {margins > 0 ? seg(-level, 'm2', {stroke: C.slate, strokeWidth: 3.5, strokeDasharray: '14 11', opacity: margins}) : null}
        {seg(0, 'g', {stroke: gold, strokeWidth: lw, strokeLinecap: 'round'})}
      </g>
    );
  };
/** A thin straight trace (a separating line without margins). */
export const Trace: React.FC<{pl: Pl; w: V2; b: number; box?: Box4; p?: number; c?: string; o?: number; lw?: number}> = ({pl, w, b, box = BOX, p = 1, c = C.slate, o = 1, lw = 3}) => {
  const s = lineInBox(w, b, 0, box);
  if (!s || p <= 0) return null;
  const m = toS(pl), [A, B] = s, E: V2 = [A[0] + (B[0] - A[0]) * p, A[1] + (B[1] - A[1]) * p];
  const a = m(A), e = m(E);
  return <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={c} strokeWidth={lw} strokeLinecap="round" opacity={o} />;
};
/** Where an example's own kerb is: the point g = r along the normal. */
export const kerbOf = (x: V2, r: number, w: V2, b: number): V2 => {
  const n2 = w[0] * w[0] + w[1] * w[1], g = gOf(w, b)(x), t = (r - g) / n2;
  return [x[0] + t * w[0], x[1] + t * w[1]];
};
/** A slack rod: rose, from the example to its own kerb, p grows it. */
export const Rod: React.FC<{x: V2; r: number; w: V2; b: number; pl: Pl; p?: number; o?: number; lw?: number}> = ({x, r, w, b, pl, p = 1, o = 1, lw = 8}) => {
  if (p <= 0) return null;
  const m = toS(pl), K = kerbOf(x, r, w, b), A = m(x), B = m(K);
  return <line x1={A[0]} y1={A[1]} x2={A[0] + (B[0] - A[0]) * p} y2={A[1] + (B[1] - A[1]) * p} stroke={C.red} strokeWidth={lw} strokeLinecap="round" opacity={o} />;
};
/** Hull outline as a path. */
export const hullPath = (H: V2[], pl: Pl) => polyPath(H, toS(pl));
/** Marching squares: segments of the level set f = lvl inside a box. */
export const contourSegs = (f: (p: V2) => number, lvl: number, box: Box4, n = 80): [V2, V2][] => {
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
