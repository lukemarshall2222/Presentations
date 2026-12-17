// Few Points Decide's own pieces:
//   Fx, Illus, Lab, Src      effect wrapper, "illustration" tag, small labels, source tag (bottom left)
//   geometry                 half-plane clipping, line segments in a box, convex intersection, polar morphs
//   Map, Grass, Dot, SvRing   the pasture and its points (recurring: "the field")
//   Fence, Band              a line w.p = c, and the strip between two such lines
//   Pen                      hurdle panels round a hull, with an optional hedge
//   EarTags                  the rail of three tags: MARGINS, DUALITY, KERNELS (recurring)
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';
import {G, monoStack} from './palette';
import type {Pt} from './values';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode}> = ({x = 0, y = 0, w: w0, h: h0, effects, children}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
    <HtmlInCanvas width={w} height={h} effects={effects}>
      <div style={{position: 'relative', width: w, height: h}}>{children}</div>
    </HtmlInCanvas>
  </div>;
};
export const Illus: React.FC<{x?: number; y?: number; t?: string; o?: number}> = ({x = 0, y = 0, t = 'illustration', o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.55)}}>{t}</div>
);
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.dim, s = 26, w, center, right, o = 1, mono, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : right ? 'right' : undefined, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
/** Who measured what: a small tag at the bottom left. */
export const Src: React.FC<{at?: K; d?: number; children: React.ReactNode; x?: number; y?: number}> = ({at = 0, d = 0, children, x = 100, y = 984}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: S.lin(at, 12, d), fontFamily: FONT, fontSize: 21, fontWeight: 600, fontStyle: 'italic', color: rgba(C.dim, 0.9), whiteSpace: 'nowrap'}}>
    <span style={{fontStyle: 'normal', fontWeight: 800, color: rgba(C.brass, 0.85), marginRight: 10, letterSpacing: 1.5, fontSize: 17}}>SOURCE</span>{children}
  </div>;
};

// ---------------------------------------------------------------- geometry (data coordinates)
export const dot = (a: Pt, b: Pt) => a[0] * b[0] + a[1] * b[1];
export const norm = (a: Pt) => Math.hypot(a[0], a[1]);
export const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + k * b[0], a[1] + k * b[1]];
export const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const unit = (deg: number): Pt => [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)];
export const box = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const SQ = box(0, 0, 10, 10);
/** Keep the part of a convex polygon where n.p - c >= 0 (sign = 1) or <= 0 (sign = -1). */
export const clipHalf = (poly: Pt[], n: Pt, c: number, sign = 1): Pt[] => {
  const out: Pt[] = [];
  const v = (p: Pt) => sign * (dot(n, p) - c);
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const va = v(a), vb = v(b);
    if (va >= 0) out.push(a);
    if ((va >= 0) !== (vb >= 0)) { const t = va / (va - vb); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
  }
  return out;
};
/** The part of the line n.p = c inside a convex box. */
export const seg = (n: Pt, c: number, bx: Pt[] = SQ): [Pt, Pt] | null => {
  const pts: Pt[] = [];
  for (let i = 0; i < bx.length; i++) {
    const a = bx[i], b = bx[(i + 1) % bx.length];
    const va = dot(n, a) - c, vb = dot(n, b) - c;
    if (va === 0) pts.push(a);
    if ((va < 0 && vb > 0) || (va > 0 && vb < 0)) { const t = va / (va - vb); pts.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
  }
  return pts.length >= 2 ? [pts[0], pts[1]] : null;
};
/** Intersection of two convex polygons (both counterclockwise). */
export const intersect = (A: Pt[], B: Pt[]): Pt[] => {
  let P = A;
  for (let i = 0; i < B.length && P.length; i++) {
    const a = B[i], b = B[(i + 1) % B.length];
    const n: Pt = [-(b[1] - a[1]), b[0] - a[0]];            // left normal: inside for ccw
    P = clipHalf(P, n, dot(n, a), 1);
  }
  return P;
};
export const area = (P: Pt[]) => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
/** Radial distance from o to a convex polygon along a direction. */
const rayHit = (P: Pt[], o: Pt, u: Pt) => {
  let best = Infinity;
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length];
    const e: Pt = [b[0] - a[0], b[1] - a[1]];
    const den = u[0] * e[1] - u[1] * e[0];
    if (Math.abs(den) < 1e-12) continue;
    const w: Pt = [a[0] - o[0], a[1] - o[1]];
    const t = (w[0] * e[1] - w[1] * e[0]) / den, s = (w[0] * u[1] - w[1] * u[0]) / den;
    if (t > 0 && s >= -1e-9 && s <= 1 + 1e-9) best = Math.min(best, t);
  }
  return best;
};
/** Morph between two convex polygons around a common inside point, by polar resampling. */
export const morph = (A: Pt[], B: Pt[], t: number, o: Pt, N = 180): Pt[] =>
  Array.from({length: N}, (_, k) => { const u = unit((360 * k) / N); const r = lerp(rayHit(A, o, u), rayHit(B, o, u), t); return [o[0] + r * u[0], o[1] + r * u[1]] as Pt; });

// ---------------------------------------------------------------- the field
/** Data-to-screen map: a square of `span` data units, top-left at (x, y), s pixels wide. */
export type Map = {x: number; y: number; s: number; u0?: number; v0?: number; span?: number};
export const px = (m: Map, p: Pt): Pt => {
  const span = m.span ?? 10, u0 = m.u0 ?? 0, v0 = m.v0 ?? 0;
  return [m.x + ((p[0] - u0) / span) * m.s, m.y + (1 - (p[1] - v0) / span) * m.s];
};
export const unitPx = (m: Map) => m.s / (m.span ?? 10);
export const path = (m: Map, P: Pt[], close = true) => P.map((p, i) => { const [a, b] = px(m, p); return `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`; }).join(' ') + (close ? ' Z' : '');
/** The standard field: 10 × 10 units on the left of the frame. */
export const FM: Map = {x: 100, y: 226, s: 700};

/** The pasture: a rounded square of grass with faint mower stripes, and a clip path id for what's drawn on it. */
export const Grass: React.FC<{m?: Map; id?: string; o?: number; r?: number}> = ({m = FM, id = 'fieldclip', o = 1, r = 26}) => (
  <g opacity={o}>
    <defs>
      <clipPath id={id}><rect x={m.x} y={m.y} width={m.s} height={m.s} rx={r} /></clipPath>
      <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={G.grass2} /><stop offset="1" stopColor={G.grass} /></linearGradient>
      <pattern id={id + 'p'} width={64} height={64} patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><rect width={32} height={64} fill={rgba('#ffffff', 0.025)} /></pattern>
    </defs>
    <rect x={m.x} y={m.y} width={m.s} height={m.s} rx={r} fill={`url(#${id}g)`} />
    <rect x={m.x} y={m.y} width={m.s} height={m.s} rx={r} fill={`url(#${id}p)`} />
    <rect x={m.x} y={m.y} width={m.s} height={m.s} rx={r} fill="none" stroke={rgba('#000000', 0.35)} strokeWidth={3} />
  </g>
);

/** One data point: an orange circle (+1) or a black square (−1), as the source draws them. */
export const Dot: React.FC<{m?: Map; p: Pt; y: number; r?: number; o?: number; fill?: string; edge?: string; dx?: number; dy?: number; sc?: number}> = ({m = FM, p, y, r = 13, o = 1, fill, edge, dx = 0, dy = 0, sc = 1}) => {
  const [a, b] = px(m, p);
  const R = r * sc;
  if (o <= 0) return null;
  return y > 0
    ? <circle cx={a + dx} cy={b + dy} r={R} fill={fill || G.circle} stroke={edge || G.circleEdge} strokeWidth={2.5} opacity={o} />
    : <rect x={a + dx - R} y={b + dy - R} width={2 * R} height={2 * R} rx={2} fill={fill || G.square} stroke={edge || G.squareEdge} strokeWidth={2.5} opacity={o} />;
};
/** A support vector's bold ring (a thick dark ring with a light halo, so it reads on grass). */
export const SvRing: React.FC<{m?: Map; p: Pt; p0?: number; r?: number; o?: number}> = ({m = FM, p, p0 = 1, r = 25, o = 1}) => {
  const [a, b] = px(m, p);
  const L = 2 * Math.PI * r;
  if (p0 <= 0) return null;
  return <g opacity={o} transform={`rotate(-90 ${a} ${b})`}>
    <circle cx={a} cy={b} r={r} fill="none" stroke={rgba(G.ringHalo, 0.85)} strokeWidth={10} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p0)} />
    <circle cx={a} cy={b} r={r} fill="none" stroke={G.ring} strokeWidth={6} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p0)} />
  </g>;
};
/** The line n.p = c across the field. */
export const Fence: React.FC<{m?: Map; n: Pt; c: number; color?: string; w?: number; dash?: string; o?: number; p0?: number; bx?: Pt[]}> = ({m = FM, n, c, color = G.fence, w = 7, dash, o = 1, p0 = 1, bx}) => {
  const s = seg(n, c, bx || box((m.u0 ?? 0), (m.v0 ?? 0), (m.u0 ?? 0) + (m.span ?? 10), (m.v0 ?? 0) + (m.span ?? 10)));
  if (!s || o <= 0) return null;
  const [a, b] = [px(m, s[0]), px(m, s[1])];
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const e = [lerp(mx, a[0], p0), lerp(my, a[1], p0), lerp(mx, b[0], p0), lerp(my, b[1], p0)];
  return <line x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} opacity={o} />;
};
/** The strip lo <= n.p <= hi across the field, optionally mown (stripes). */
export const Band: React.FC<{m?: Map; n: Pt; lo: number; hi: number; fill?: string; o?: number; mown?: boolean; id?: string}> = ({m = FM, n, lo, hi, fill = G.mown, o = 1, mown, id = 'band'}) => {
  const bx = box((m.u0 ?? 0), (m.v0 ?? 0), (m.u0 ?? 0) + (m.span ?? 10), (m.v0 ?? 0) + (m.span ?? 10));
  const P = clipHalf(clipHalf(bx, n, lo, 1), n, hi, -1);
  if (P.length < 3 || o <= 0) return null;
  const ang = Math.atan2(-n[0], -n[1]) * 180 / Math.PI;    // stripes run along the strip (screen y is flipped)
  return <g opacity={o}>
    {mown ? <defs><pattern id={id} width={30} height={30} patternUnits="userSpaceOnUse" patternTransform={`rotate(${ang})`}><rect width={30} height={15} fill={G.mownStripe} /><rect y={15} width={30} height={15} fill={G.mown} /></pattern></defs> : null}
    <path d={path(m, P)} fill={mown ? `url(#${id})` : fill} />
  </g>;
};

/** Hurdle panels round a convex hull, unfolding one panel at a time (p0: 0 → 1), with posts at the corners. */
export const Pen: React.FC<{m?: Map; P: Pt[]; p0?: number; color?: string; o?: number; w?: number}> = ({m = FM, P, p0 = 1, color = G.wood, o = 1, w = 9}) => {
  const n = P.length;
  const k = p0 * n;
  if (o <= 0 || p0 <= 0) return null;
  return <g opacity={o}>
    {P.map((a, i) => {
      const f = clamp01(k - i);
      if (f <= 0) return null;
      const b = P[(i + 1) % n];
      const [x1, y1] = px(m, a), [x2, y2] = px(m, b);
      const ex = lerp(x1, x2, f), ey = lerp(y1, y2, f);
      return <g key={i}>
        <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={G.woodDark} strokeWidth={w + 4} strokeLinecap="round" />
        <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray="22 6" />
      </g>;
    })}
    {P.map((a, i) => { if (clamp01(k - i) <= 0) return null; const [x, y] = px(m, a); return <rect key={'p' + i} x={x - 6} y={y - 6} width={12} height={12} rx={2} fill={G.woodDark} stroke={color} strokeWidth={2} />; })}
  </g>;
};
/** A hedge grown evenly outward round a polygon to a radius of r data units (masked so it grows only outside the pen). */
export const Hedge: React.FC<{m?: Map; P: Pt[]; r: number; o?: number; id: string}> = ({m = FM, P, r, o = 1, id}) => {
  if (r <= 0 || o <= 0) return null;
  const d = path(m, P);
  const W = 2 * r * unitPx(m);
  return <g opacity={o}>
    <defs><mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><rect width={1920} height={1080} fill="#fff" /><path d={d} fill="#000" /></mask></defs>
    <g mask={`url(#${id})`}>
      <path d={d} fill="none" stroke={G.hedgeEdge} strokeWidth={W + 6} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={G.hedge} strokeWidth={W} strokeLinejoin="round" />
    </g>
  </g>;
};

// ---------------------------------------------------------------- ear tags
const TAGS = ['MARGINS', 'DUALITY', 'KERNELS'];
/** The rail of three ear tags, top right. lit: per tag, 0 (outline) to 1 (lit yellow). in: 0 → 1 clips them on. */
export const EarTags: React.FC<{lit?: number[]; inP?: number[]; x?: number; y?: number; sc?: number; wink?: number}> = ({lit = [0, 0, 0], inP = [1, 1, 1], x = 1250, y = 46, sc = 1, wink = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 600 * sc, height: 130 * sc, transform: `scale(${sc})`, transformOrigin: '0 0'}}>
    <div style={{position: 'absolute', left: 0, top: 10, width: 600, height: 10, borderRadius: 5, background: '#7a7f86', boxShadow: '0 3px 0 rgba(0,0,0,0.4)'}} />
    {TAGS.map((t, i) => {
      const p = clamp01(inP[i]);
      if (p <= 0) return null;
      const l = clamp01(lit[i]) * (i === 0 && wink ? 1 - 0.6 * Math.sin(Math.PI * clamp01(wink)) : 1);
      const swing = (1 - p) * -30;
      return <div key={t} style={{position: 'absolute', left: 30 + i * 195, top: 4, width: 170, transformOrigin: '85px 10px', transform: `translateY(${(1 - p) * -40}px) rotate(${swing}deg)`, opacity: Math.min(1, p * 1.5)}}>
        <div style={{width: 22, height: 22, margin: '0 auto', borderRadius: 11, border: '5px solid #c9ccd1', background: C.bg}} />
        <div style={{marginTop: -4, height: 74, borderRadius: '14px 14px 30px 30px', border: `3px solid ${l > 0.5 ? G.tagEdge : rgba(G.tag, 0.7)}`,
          background: l > 0 ? rgba(G.tag, 0.15 + 0.85 * l) : rgba(G.tag, 0.06), display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: l > 0.5 ? '#2a2005' : rgba(G.tag, 0.9), boxShadow: l > 0.5 ? `0 0 ${24 * l}px ${rgba(G.tag, 0.45)}` : undefined}}>{t}</div>
      </div>;
    })}
  </div>
);

/** A small formula/text card on the right of the frame. */
export const Side: React.FC<{x?: number; y?: number; w?: number; children?: React.ReactNode; o?: number}> = ({x = 1000, y = 230, w = 820, children, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: FONT, color: C.text}}>{children}</div>
);

/** The field's points; per-point opacity, offset and fill overrides by index. */
export const Pts: React.FC<{m?: Map; P: Pt[]; Y: number[]; o?: (i: number) => number; off?: (i: number) => [number, number]; fill?: (i: number) => string | undefined; r?: number; skip?: (i: number) => boolean}> = ({m = FM, P, Y, o, off, fill, r = 13, skip}) => (
  <g>{P.map((p, i) => {
    if (skip && skip(i)) return null;
    const [dx, dy] = off ? off(i) : [0, 0];
    return <Dot key={i} m={m} p={p} y={Y[i]} r={r} o={o ? o(i) : 1} dx={dx} dy={dy} fill={fill ? fill(i) : undefined} />;
  })}</g>
);
/** A strip w.x in [b-1, b+1]: mown band, dotted edges, the fence down the middle. sc (0..1) widens it from the fence. */
export const Strip: React.FC<{m?: Map; w: Pt; b: number; sc?: number; o?: number; fence?: boolean; id?: string; edgeC?: string; fenceO?: number}> = ({m = FM, w, b, sc = 1, o = 1, fence = true, id = 'mow', edgeC = G.ringHalo, fenceO = 1}) => {
  if (o <= 0) return null;
  return <g opacity={o}>
    {sc > 0.001 ? <Band m={m} n={w} lo={b - sc} hi={b + sc} mown id={id} /> : null}
    {sc > 0.001 ? <Fence m={m} n={w} c={b - sc} color={edgeC} w={5} dash="1 13" /> : null}
    {sc > 0.001 ? <Fence m={m} n={w} c={b + sc} color={edgeC} w={5} dash="1 13" /> : null}
    {fence ? <Fence m={m} n={w} c={b} o={fenceO} /> : null}
  </g>;
};
/** Score shading: warm where w.x - b > 0 (circles), cool where < 0, fading to nothing at the line. */
export const Shade: React.FC<{m?: Map; w: Pt; b: number; o?: number; clip?: string}> = ({m = FM, w, b, o = 1, clip = 'fieldclip'}) => {
  if (o <= 0) return null;
  const bx = box((m.u0 ?? 0) - 1, (m.v0 ?? 0) - 1, (m.u0 ?? 0) + (m.span ?? 10) + 1, (m.v0 ?? 0) + (m.span ?? 10) + 1);
  const L = norm(w);
  const bands: React.ReactNode[] = [];
  for (let k = -16; k < 16; k++) {
    const lo = k * 0.5 * L, hi = (k + 1) * 0.5 * L;      // half-unit-wide bands in data distance
    const P = clipHalf(clipHalf(bx, w, b + lo, 1), w, b + hi, -1);
    if (P.length < 3) continue;
    const mid = Math.abs(k + 0.5) * 0.5;
    const a = Math.min(1, mid / 3.2) * 0.5;
    bands.push(<path key={k} d={path(m, P)} fill={rgba(k >= 0 ? G.warm : G.cool, a)} />);
  }
  return <g clipPath={`url(#${clip})`} opacity={o}>{bands}</g>;
};
