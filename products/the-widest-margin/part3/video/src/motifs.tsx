// The pieces of One Recipe, Five Jobs (Part 3): every number the scenes show comes from calc.mjs and is checked here with asserts.
import React from 'react';
import {HtmlInCanvas, random} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';

type K = string | number;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };
const near = (a: number, b: number, e = 1e-9) => Math.abs(a - b) < e;

// ---------------------------------------------------------------- palette
export const P = {
  raw: '#dfe5f5', pos: C.teal, neg: C.amber, road: C.gold, margin: C.slate, alpha: C.violet, slack: C.red, grey: '#8a93b0', sv: '#ffffff',
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (s: string | number) => random(s);
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ck = (o: number, c: string = C.green, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✓</span>;
export const xx = (o: number, c: string = C.red, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✗</span>;

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; style?: React.CSSProperties; children: React.ReactNode}> = ({x = 0, y = 0, w, h, effects, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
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



// ---------------------------------------------------------------- Part 3 data (computed in calc.mjs) and the checks against the outline's Appendix A
// @ts-ignore: plain JS module
import * as K from './calc.mjs';
export const {PLANE, TUBE, OUTL, RANK, PAUSE7, PAUSE8, CLOUD, PAUSE9, LMNN, KPCA, epsLoss, dot, mdist} = K as any;

// the running plane: g = wᵀx + w₀ is ±1 on the support vectors, beyond elsewhere
{
  const g = (x: number[]) => PLANE.w[0] * x[0] + PLANE.w[1] * x[1] + PLANE.b;
  assert(PLANE.pos.every((x: number[]) => g(x) >= 1 - 1e-12) && PLANE.neg.every((x: number[]) => g(x) <= -1 + 1e-12), 'plane separates with margin');
  assert(near(g([2, 2]), 1) && near(g([4, 4]), -1), 'plane support vectors at ±1');
}
// pause 7 (A.17)
export const P7_EPS = PAUSE7.res.map((e: number) => epsLoss(e, PAUSE7.eps));
export const P7_SQ = PAUSE7.res.map((e: number) => e * e);
[0, 0, 0.35, 0.75].forEach((v, i) => assert(near(P7_EPS[i], v), 'pause 7 eps-loss ' + i));
[0.01, 0.0625, 0.36, 1].forEach((v, i) => assert(near(P7_SQ[i], v), 'pause 7 squared ' + i));
// the tube: the primal search and the dual agree, and there are points of all three kinds
assert(near(TUBE.lin.w, TUBE.linD.beta.reduce((s: number, b: number, j: number) => s + b * TUBE.xs[j], 0), 1e-4), 'tube: dual w = primal w');
assert(near(TUBE.lin.b, TUBE.linD.b, 1e-4), 'tube: dual bias = primal bias');
assert(TUBE.kind.join() === TUBE.linD.kind.join(), 'tube: dual kinds = primal kinds');
assert(TUBE.kind.filter((k: string) => k === 'edge').length === 2 && TUBE.kind.filter((k: string) => k === 'out').length === 3, 'tube: 2 on the edge, 3 outside');
TUBE.res.forEach((e: number, i: number) => assert((TUBE.kind[i] === 'out') === Math.abs(e) > TUBE.eps + 1e-6, 'tube: outside means beyond ε ' + i));
assert(TUBE.poly.kind.join() !== TUBE.kind.join() && TUBE.gaus.kind.join() !== TUBE.poly.kind.join(), 'tube: marks reassign with each kernel');
// the outlier demo: least squares tilts hard, the ε-insensitive fit swings most of the way back
assert(Math.abs(OUTL.ls.w - OUTL.clean.w) > 0.25 && Math.abs(OUTL.sv.w - OUTL.clean.w) < 0.25 * Math.abs(OUTL.ls.w - OUTL.clean.w), 'outlier demo');
// ranking (A.19 and the five-item plane)
export const RDIFF = RANK.pairs.map(([u, v]: [string, string]) => [RANK.items[u][0] - RANK.items[v][0], RANK.items[u][1] - RANK.items[v][1]]);
export const RSCORE = RDIFF.map((z: number[]) => dot(RANK.w, z));
[2.2, 1.9, 0.5].forEach((v, i) => assert(near(RSCORE[i], v, 1e-9), 'ranking score ' + i));
export const P8 = {su: dot(PAUSE8.w, PAUSE8.u), sv: dot(PAUSE8.w, PAUSE8.v), z: [PAUSE8.u[0] - PAUSE8.v[0], PAUSE8.u[1] - PAUSE8.v[1]]};
assert(near(P8.su, 4) && near(P8.sv, 3.4) && near(P8.su - P8.sv, 0.6) && near(1 - (P8.su - P8.sv), 0.4) && near(P8.z[0], 1) && near(P8.z[1], -0.2) && near(dot(PAUSE8.w, P8.z), 0.6), 'pause 8');
// one class: the dual's centre and radius match the direct search; two strays outside
{
  const a = [0, 1].map(k => CLOUD.lin.al.reduce((s: number, x: number, i: number) => s + x * CLOUD.pts[i][k], 0));
  assert(near(a[0], CLOUD.fit.a[0], 1e-3) && near(a[1], CLOUD.fit.a[1], 1e-3) && near(CLOUD.lin.R2, CLOUD.fit.R2, 1e-3), 'one class: dual = search');
  assert(near(CLOUD.lin.al.reduce((s: number, x: number) => s + x, 0), 1, 1e-9), 'one class: multipliers sum to 1');
  assert(CLOUD.fit.kind.slice(-2).every((k: string) => k === 'out') && CLOUD.fit.kind.filter((k: string) => k === 'out').length === 2, 'one class: the two strays are the outliers');
  assert(CLOUD.fit.kind.filter((k: string) => k === 'edge').length >= 2, 'one class: points on the sphere');
  assert(CLOUD.gaus.d2(CLOUD.newPt) > CLOUD.gaus.R2 && CLOUD.gaus.kind.slice(-2).every((k: string) => k === 'out'), 'one class, Gaussian: new point and strays are outliers');
}
export const P9 = PAUSE9.pts.map((p: number[]) => p[0] ** 2 + p[1] ** 2);
assert(P9.join() === '2,5,4' && PAUSE9.R ** 2 === 4, 'pause 9');
// LMNN toy (A.22)
export const LM = {
  dj0: mdist(LMNN.xi, LMNN.xj, [1, 1]), dl0: mdist(LMNN.xi, LMNN.xl, [1, 1]),
  dj1: mdist(LMNN.xi, LMNN.xj, LMNN.M), dl1: mdist(LMNN.xi, LMNN.xl, LMNN.M),
};
assert(near(LM.dj0, 1) && near(LM.dl0, 0.64) && LM.dl0 < LM.dj0 + 1, 'LMNN: violated before');
assert(near(LM.dj1, 1) && near(LM.dl1, 2.56) && LM.dl1 >= LM.dj1 + 1, 'LMNN: satisfied after');
// kernel PCA: 5 positive eigenvalues, the top two keep about 79 %, and the classes separate there
assert(KPCA.eig.length === 5, 'kPCA: five dimensions');
assert(near(KPCA.frac, 0.7919, 5e-4), 'kPCA: top two share');
assert(KPCA.sep.m > 3, 'kPCA: separable in the top two');
assert(KPCA.gfrac[0] + KPCA.gfrac[1] < 0.4, 'kPCA: Gaussian spectrum is flat');
export const KPCA_PCT = Math.round(KPCA.frac * 100);
assert(KPCA_PCT === 79, 'kPCA percent label');

// ---------------------------------------------------------------- drawing helpers for Part 3
/** ξ with a + or − subscript, for HTML. */
export const Xi: React.FC<{s: '+' | '−'}> = ({s}) => <span>ξ<sub style={{fontSize: '0.65em'}}>{s}</sub></span>;
/** A support-vector mark: a white ring on the edge, a white square beyond it. p animates it in. */
export const Mark: React.FC<{x: number; y: number; kind: string; p?: number; r?: number}> = ({x, y, kind, p = 1, r = 20}) => {
  if (p <= 0 || kind === 'in') return null;
  const s = 0.4 + 0.6 * p;
  return kind === 'edge'
    ? <circle cx={x} cy={y} r={r * (1.6 - 0.6 * p)} fill="none" stroke={P.sv} strokeWidth={3.5} opacity={p} />
    : <rect x={x - r * s} y={y - r * s} width={2 * r * s} height={2 * r * s} fill="none" stroke={P.sv} strokeWidth={3.5} opacity={p} transform={`rotate(${(1 - p) * 90} ${x} ${y})`} />;
};
/** Class shapes: +1 teal square, −1 amber triangle. */
export const Pt: React.FC<{x: number; y: number; cls: 1 | -1 | 0; s?: number; o?: number; c?: string}> = ({x, y, cls, s = 13, o = 1, c}) =>
  cls === 1 ? <rect x={x - s} y={y - s} width={2 * s} height={2 * s} rx={3} fill={c || P.pos} opacity={o} />
    : cls === -1 ? <polygon points={`${x},${y - s * 1.25} ${x + s * 1.15},${y + s * 0.85} ${x - s * 1.15},${y + s * 0.85}`} fill={c || P.neg} opacity={o} />
      : <circle cx={x} cy={y} r={s * 0.8} fill={c || P.raw} opacity={o} />;
/** A grid of unit lines for a plane frame. */
export const Grid: React.FC<{pl: Pl; x0: number; x1: number; y0: number; y1: number; o?: number; axes?: boolean; step?: number}> = ({pl, x0, x1, y0, y1, o = 1, axes = true, step = 1}) => {
  const m = toS(pl), L: React.ReactNode[] = [];
  for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) { const [a, b] = m([v, y0]), [, d] = m([v, y1]); L.push(<line key={'x' + v} x1={a} y1={b} x2={a} y2={d} stroke={v === 0 && axes ? C.dim : C.line} strokeWidth={v === 0 && axes ? 2.5 : 1.5} opacity={v === 0 && axes ? 0.8 : 0.55} />); }
  for (let v = Math.ceil(y0 / step) * step; v <= y1 + 1e-9; v += step) { const [a, b] = m([x0, v]), [c] = m([x1, v]); L.push(<line key={'y' + v} x1={a} y1={b} x2={c} y2={b} stroke={v === 0 && axes ? C.dim : C.line} strokeWidth={v === 0 && axes ? 2.5 : 1.5} opacity={v === 0 && axes ? 0.8 : 0.55} />); }
  return <g opacity={o}>{L}</g>;
};
/** Marching squares: segments of the level set f = lvl inside box [x0, y0, x1, y1]. */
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
export const segsPath = (segs: [V2, V2][], m: (p: V2) => V2) => segs.map(([a, b]) => { const p = m(a), q = m(b); return `M${p[0].toFixed(1)},${p[1].toFixed(1)}L${q[0].toFixed(1)},${q[1].toFixed(1)}`; }).join('');

// ---------------------------------------------------------------- the recipe card (recurring element 5)
export const RECIPE = ['margin', 'slack', '‖w‖² / 2'];
/**
 * The recipe card. `swap` rewrites line i to `to` on cue `at`: the old words are struck and slide out,
 * the new ones spring in gold. `flicker` makes the middle line flicker from a cue on.
 */
export const Recipe: React.FC<{x: number; y: number; w?: number; s?: number; at?: K; swap?: {i: number; to: string; at: K}; flicker?: K; o?: number; lines?: string[]; title?: boolean}> =
  ({x, y, w = 400, s = 30, at = 0, swap, flicker, o = 1, lines = RECIPE, title = true}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const pin = S.sp(at);
    const strike = swap ? S.ease(swap.at, 12) : 0, slide = swap ? S.ease(swap.at, 14, 10) : 0, inP = swap ? S.sp(swap.at, 16) : 0;
    const fl = flicker !== undefined && S.on(flicker) ? 0.55 + 0.45 * Math.abs(Math.cos((S.f - S.at(flicker)) * 0.45)) : 1;
    const lh = s * 1.55;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, pin * 1.5) * o, transform: `translateY(${(1 - pin) * 24}px)`, boxSizing: 'border-box', borderRadius: 18, padding: `${s * 0.5}px ${s * 0.8}px`,
        background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.45)}`, borderTop: `5px solid ${C.gold}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', color: C.text}}>
        {title ? <div style={{fontFamily: FONT, fontSize: s * 0.58, fontWeight: 800, letterSpacing: 2.5, color: C.gold, marginBottom: s * 0.2}}>THE RECIPE</div> : null}
        {lines.map((t, i) => {
          const sw = swap && swap.i === i;
          const fli = i === 1 ? fl : 1;
          return (
            <div key={i} style={{position: 'relative', height: lh, display: 'flex', alignItems: 'center', gap: s * 0.45, opacity: fli}}>
              <div style={{width: s * 0.3, height: s * 0.3, borderRadius: 99, background: sw && inP > 0 ? C.gold : C.slate, flex: 'none'}} />
              <div style={{position: 'relative', flex: 1, height: lh}}>
                <div style={{position: 'absolute', left: 0, top: 0, height: lh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, fontWeight: 600, color: C.text, whiteSpace: 'nowrap',
                  opacity: sw ? 1 - slide : 1, transform: sw ? `translateX(${-slide * 40}px)` : undefined}}>
                  {t}
                  {sw && strike > 0 ? <div style={{position: 'absolute', left: 0, top: lh / 2, height: 3, width: `${strike * 100}%`, background: C.red}} /> : null}
                </div>
                {sw && inP > 0 ? (
                  <div style={{position: 'absolute', left: 0, top: 0, height: lh, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap',
                    opacity: Math.min(1, inP * 1.4), transform: `translateX(${(1 - inP) * 50}px)`}}>{swap!.to}</div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    );
  };
/** Where the small recipe card sits in a job scene: top right, clear of the headline. */
export const RCARD = {x: 1440, y: 56, w: 400, s: 26};
