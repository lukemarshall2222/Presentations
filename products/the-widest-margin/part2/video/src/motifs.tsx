// The pieces of Similar Enough (Part 2): drawing helpers, the recurring elements, and the data the scenes show.
// The maths and its asserts live in svm.mjs (plain JS, so Node can check it too); this file adds the screen side.
import React from 'react';
import {HtmlInCanvas, random} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';
import {contour, runs, kLin} from './svm.mjs';
export * from './svm.mjs';

type K = string | number;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };
const near = (a: number, b: number, e = 1e-9) => Math.abs(a - b) < e;

// ---------------------------------------------------------------- palette: +1 teal, -1 amber, support vectors ringed white
export const P = {pos: C.teal, neg: C.amber, q: '#8a93ad', sv: '#ffffff', alpha: C.violet, bound: C.gold, bad: C.red, grey: '#5d6684'};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (s: string | number) => random(s);
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const xx = (o: number, c: string = C.red, s = 40) => <span style={{color: c, fontWeight: 800, fontSize: s, opacity: o, fontFamily: FONT}}>✗</span>;

/** Applies @remotion/effects to a block of HTML; pass [] to render it plainly. */
export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w: w0, h: h0, effects, children, style}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  // an invisible canvas has no paint record, so effects run only while the block can be seen
  const visible = style?.opacity === undefined || Number(style.opacity) > 0.002;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, color: C.text, ...style}}>
      {effects.length && visible ? (
        <HtmlInCanvas width={w} height={h} effects={effects}>
          <div style={{position: 'relative', width: w, height: h, color: C.text}}>{children}</div>
        </HtmlInCanvas>
      ) : <div style={{position: 'relative', width: w, height: h, color: C.text}}>{children}</div>}
    </div>
  );
};
/** Badge for anything drawn for the video rather than taken from the source. */
export const Illus: React.FC<{x: number; y: number; t?: string; at?: K; d?: number}> = ({x, y, t = 'illustration', at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>;
};
/** A label that fades in on a cue (and out on another). */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; mono?: boolean; o?: number; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, out, c = C.text, s = 28, w = 700, center, right, mono, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: center ? x - 600 : right ? x - 1200 : x, top: y, width: center || right ? 1200 : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap'}}>{children}</div>;
};
/** Plain text with an explicit colour (raw divs default to black). */
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.text, s = 28, w = 700, mono, o = 1, center, width, style, children}) => (
  <div style={{position: 'absolute', left: center ? x - (width || 600) / 2 : x, top: y, width: center ? width || 600 : width, textAlign: center ? 'center' : undefined, opacity: o, color: c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, ...style}}>{children}</div>
);

// ---------------------------------------------------------------- planes: units to screen, y up
export type V2 = [number, number];
export type Pl = {cx: number; cy: number; k: number};
export const toS = (pl: Pl) => (p: V2 | number[]): V2 => [pl.cx + pl.k * p[0], pl.cy - pl.k * p[1]];
export const polyD = (pts: (V2 | number[])[], map: (p: any) => V2, close = false) => pts.map((p, i) => { const q = map(p); return `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`; }).join('') + (close ? 'Z' : '');
/** Contour lines of g (units) as one SVG path in screen space. */
export const contourD = (lines: number[][][], map: (p: any) => V2) => lines.map(l => polyD(l, map)).join('');
/** Cell runs (units) as one SVG path in screen space, for fills and clips. */
export const runsD = (rs: number[][], map: (p: any) => V2) => rs.map(([x, y, w, h]) => { const a = map([x, y + h]), b = map([x + w, y]); return `M${a[0].toFixed(1)},${a[1].toFixed(1)}H${b[0].toFixed(1)}V${b[1].toFixed(1)}H${a[0].toFixed(1)}Z`; }).join('');
/** Shift a screen-space path's numbers so it can clip a box placed at (ox, oy). */
export const shiftD = (d: string, ox: number, oy: number) => d.replace(/([MLHV])(-?[\d.]+)(?:,(-?[\d.]+))?/g, (_m, c, a, b) => c === 'H' ? `H${(+a - ox).toFixed(1)}` : c === 'V' ? `V${(+a - oy).toFixed(1)}` : `${c}${(+a - ox).toFixed(1)},${(+b - oy).toFixed(1)}`);

/** A boundary picture for g: tinted halves, gold zero contour, dashed margins at plus and minus one. */
export type Road = {zero: string; pos: string; neg: string; mPos: string; mNeg: string};
export const roadOf = (g: (x: number[]) => number, box: number[], map: (p: any) => V2, n = 90, cells = 64): Road => ({
  zero: contourD(contour(g, box, n, 0), map), mPos: contourD(contour(g, box, n, 1), map), mNeg: contourD(contour(g, box, n, -1), map),
  pos: runsD(runs(g, box, cells, (v: number) => v > 0), map), neg: runsD(runs(g, box, cells, (v: number) => v <= 0), map),
});
export const RoadG: React.FC<{r: Road; o?: number; tint?: number; margins?: boolean; w?: number}> = ({r, o = 1, tint = 0.1, margins = true, w = 6}) => (
  <g opacity={o}>
    <path d={r.pos} fill={rgba(P.pos, tint)} />
    <path d={r.neg} fill={rgba(P.neg, tint)} />
    {margins ? <path d={r.mPos} fill="none" stroke={rgba(P.pos, 0.85)} strokeWidth={3} strokeDasharray="12 10" /> : null}
    {margins ? <path d={r.mNeg} fill="none" stroke={rgba(P.neg, 0.85)} strokeWidth={3} strokeDasharray="12 10" /> : null}
    <path d={r.zero} fill="none" stroke={P.bound} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** A class point; ringed white when it is a support vector (recurring element 2). */
export const Dot: React.FC<{p: V2; r?: number; c: string; sv?: boolean; o?: number; ring?: number}> = ({p, r = 13, c, sv, o = 1, ring = 1}) => (
  <g opacity={o}>
    {sv ? <circle cx={p[0]} cy={p[1]} r={r + 9} fill="none" stroke={P.sv} strokeWidth={3.5} opacity={ring} /> : null}
    <circle cx={p[0]} cy={p[1]} r={r} fill={c} stroke={C.bg} strokeWidth={2.5} />
  </g>
);
export const Frame: React.FC<{map: (p: any) => V2; box: number[]; o?: number; axes?: boolean}> = ({map, box, o = 1, axes = true}) => {
  const a = map([box[0], box[3]]), b = map([box[1], box[2]]), z = map([0, 0]);
  return (
    <g opacity={o}>
      <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={14} fill={rgba(C.panel, 0.55)} stroke={C.line} strokeWidth={2} />
      {axes && z[0] > a[0] && z[0] < b[0] ? <line x1={z[0]} y1={a[1]} x2={z[0]} y2={b[1]} stroke={rgba(C.dim, 0.35)} strokeWidth={2} /> : null}
      {axes && z[1] > a[1] && z[1] < b[1] ? <line x1={a[0]} y1={z[1]} x2={b[0]} y2={z[1]} stroke={rgba(C.dim, 0.35)} strokeWidth={2} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the swap chip (recurring element 5)
/** A chip with faces; k is the face position (fractional while flipping, the chip squashes edge-on halfway). */
export const Swap: React.FC<{faces: React.ReactNode[]; k: number; s?: number; tag?: React.ReactNode; tagO?: number; style?: React.CSSProperties}> = ({faces, k, s = 40, tag, tagO = 0, style}) => {
  const kk = Math.max(0, Math.min(faces.length - 1, k));
  const i0 = Math.floor(kk), t = kk - i0;
  const face = t < 0.5 ? faces[i0] : faces[Math.min(faces.length - 1, i0 + 1)];
  const sc = Math.max(0.04, Math.abs(Math.cos(Math.PI * t)));
  const lit = Math.round(kk) > 0;
  return (
    <span style={{display: 'inline-block', position: 'relative', verticalAlign: 'middle', margin: '0 6px', ...style}}>
      <span style={{display: 'inline-flex', alignItems: 'center', gap: 10, padding: '4px 16px 6px 12px', borderRadius: 14, background: lit ? rgba(C.gold, 0.16) : C.panel2,
        border: `3px solid ${lit ? C.gold : C.slate}`, transform: `scaleY(${sc})`, fontFamily: MONO, fontSize: s, color: lit ? C.gold : C.text, whiteSpace: 'nowrap', boxShadow: '0 8px 22px rgba(0,0,0,0.35)'}}>
        <span style={{fontSize: s * 0.55, color: C.dim, fontFamily: FONT}}>⇄</span>{face}
      </span>
      {tag ? <span style={{position: 'absolute', left: '50%', top: '100%', transform: 'translate(-50%, 12px)', opacity: tagO, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap'}}>{tag}</span> : null}
    </span>
  );
};
export const DOTF = <span>(xᵗ)ᵀx</span>;
export const KF = <span>K(xᵗ, x)</span>;

// ---------------------------------------------------------------- the refresher's road (recurring element 1)
import {LIN, XOR, xorG, GP, GP_BOX, GP_FIT, PQ, PQ_BOX, PQ_FIT} from './svm.mjs';
export const LIN_BOX = [0, 10.5, 0, 10.5];
export const LIN_G = (x: number[]) => LIN.w[0] * x[0] + LIN.w[1] * x[1] + LIN.b;
export const XOR_BOX = [-2, 2, -1.75, 1.75];

// ---------------------------------------------------------------- one against the rest: three clusters (illustration)
export const MC3 = {mu: [[-2.1, 1.2], [2.1, 1.3], [0, -1.9]] as V2[], c: [C.teal, C.amber, C.violet], name: ['teal', 'amber', 'violet']};
export const MC3_X = MC3.mu.map((m, k) => Array.from({length: 11}, (_, i) => {
  const u = (random(`mc${k}a${i}`) + random(`mc${k}b${i}`) + random(`mc${k}c${i}`) - 1.5) * 1.5, v = (random(`mc${k}d${i}`) + random(`mc${k}e${i}`) + random(`mc${k}f${i}`) - 1.5) * 1.5;
  return [m[0] + u, m[1] + v] as V2;
}));
const mean2 = (ps: V2[]): V2 => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
/** Machine k: w = (own mean − mean of the rest), unit length, threshold halfway between the two means. */
export const MC3_M = MC3_X.map((own, k) => {
  const rest = MC3_X.filter((_, j) => j !== k).flat();
  const a = mean2(own), b = mean2(rest), w0 = [a[0] - b[0], a[1] - b[1]], L = Math.hypot(w0[0], w0[1]), w = [w0[0] / L, w0[1] / L];
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return {w, b: -kLin(w, mid), g: (x: number[]) => kLin(w, x) - kLin(w, mid)};
});
MC3_X.forEach((pts, k) => { const ok = pts.filter(p => MC3_M[k].g(p) > 0).length; assert(ok >= pts.length - 1, `one-vs-rest machine ${k} keeps its class`); });
export const mcArg = (x: number[]) => { let b = 0; MC3_M.forEach((m, k) => { if (m.g(x) > MC3_M[b].g(x)) b = k; }); return b; };
export const MC3_Q: V2 = [0.4, 0.5];
export const MC3_OUT = MC3_M.map(m => m.g(MC3_Q));
export const MC3_SOFT = (() => { const e = MC3_OUT.map(v => Math.exp(2 * v)); const s = e.reduce((a, b) => a + b, 0); return e.map(v => v / s); })();
assert(near(MC3_SOFT.reduce((a, b) => a + b, 0), 1), 'softmax sums to one');

// ---------------------------------------------------------------- learning the weights: colour mixing for the hue effect
export const hexRgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const rgbHex = (c: number[]) => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
export const mixRgb = (cols: string[], w: number[]) => { const s = w.reduce((a, b) => a + b, 0) || 1; const rgb = cols.map(hexRgb); return [0, 1, 2].map(i => rgb.reduce((a, c, k) => a + (c[i] * w[k]) / s, 0)); };
export const hueOf = (c: number[]) => {
  const [r, g, b] = c.map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d < 1e-9) return 0;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};

// ---------------------------------------------------------------- precomputed pictures
export const PLANES = {
  gauss: GP_FIT.map(m => ({g: m.g, sv: m.sv})),
  gp: GP, gpBox: GP_BOX, pq: PQ, pqBox: PQ_BOX, pqFit: PQ_FIT, xor: XOR, xorG,
};
