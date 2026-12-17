// Pull Apart, Line Up: the recurring pieces (two-class cloud, needle, rail, canonical scatter), formula
// layout with real sub- and superscripts, and every number the scenes show, computed here from data.json
// and checked with asserts (a failed check stops the build).
import React from 'react';
import {random} from 'remotion';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import data from './data.json';

type K = string | number;
export const D = data as any;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };
const near = (a: number, b: number, e: number) => Math.abs(a - b) <= e;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const rnd = (s: string | number) => random(s);
export const DEG = Math.PI / 180;

// ---------------------------------------------------------------- formulas
/** Formula markup: _x or _{xy} lowered subscript, ^x or ^{−1} raised superscript, *m* bold (a vector). */
export const mx = (s: string, key = 'm'): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, buf = '';
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  const grp = () => {
    if (s[i] === '{') { const j = s.indexOf('}', i); const g = s.slice(i + 1, j); i = j + 1; return g; }
    const g = s[i]; i++; return g;
  };
  while (i < s.length) {
    const ch = s[i];
    if (ch === '_' || ch === '^') {
      i++; flush();
      const g = grp();
      const k = key + '.' + out.length;
      out.push(<span key={k} style={{fontSize: '0.64em', position: 'relative', top: ch === '_' ? '0.36em' : '-0.62em', lineHeight: 0, marginLeft: '0.02em', marginRight: '0.04em'}}>{mx(g, k)}</span>);
    } else if (ch === '*') {
      const j = s.indexOf('*', i + 1); flush();
      const k = key + '.' + out.length;
      out.push(<b key={k} style={{fontWeight: 800, fontFamily: FONT, fontSize: '1.08em'}}>{mx(s.slice(i + 1, j), k)}</b>);
      i = j + 1;
    } else { buf += ch; i++; }
  }
  flush();
  return out;
};
/** Inline formula span. */
export const Mx: React.FC<{t: string; c?: string; s?: number; w?: number; sans?: boolean; style?: React.CSSProperties}> = ({t, c, s, w, sans, style}) => (
  <span style={{fontFamily: sans ? FONT : MONO, color: c, fontSize: s, fontWeight: w, whiteSpace: 'nowrap', ...style}}>{mx(t)}</span>
);
/** A positioned text block that fades in on a key (and out on another). Strings use formula markup when mono. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; mono?: boolean; center?: boolean; right?: boolean; o?: number; width?: number; lh?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 30, w = 600, mono, center, right, o = 1, width, lh = 1.2, children, style}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    const W = width || 1200;
    const left = center ? x - W / 2 : right ? x - W : x;
    const body = typeof children === 'string' && mono ? mx(children) : children;
    return <div style={{position: 'absolute', left, top: y, width: center || right || width ? W : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: lh, ...style}}>{body}</div>;
  };
/** Plain positioned text with an explicit colour. */
export const Txt: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; center?: boolean; right?: boolean; width?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, c = C.text, s = 30, w = 600, mono, o = 1, center, right, width, children, style}) => {
    const W = width || 1200;
    const left = center ? x - W / 2 : right ? x - W : x;
    const body = typeof children === 'string' && mono ? mx(children) : children;
    return <div style={{position: 'absolute', left, top: y, width: center || right || width ? W : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: o, color: c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, ...style}}>{body}</div>;
  };
/** Stacked fraction (HTML): numerator over a bar over denominator. */
export const Frac: React.FC<{n: React.ReactNode; d: React.ReactNode; bar?: number; c?: string; gap?: number}> = ({n, d, bar = 1, c = C.text, gap = 8}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle'}}>
    <span style={{paddingBottom: gap}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: 3, background: c, transformOrigin: 'center', transform: `scaleX(${bar})`, borderRadius: 2}} />
    <span style={{paddingTop: gap}}>{d}</span>
  </span>
);

// ---------------------------------------------------------------- 2x2 algebra
export type V2 = [number, number];
export type M2 = [[number, number], [number, number]];
export const det2 = (S: M2) => S[0][0] * S[1][1] - S[0][1] * S[1][0];
export const inv2 = (S: M2): M2 => { const d = det2(S); return [[S[1][1] / d, -S[0][1] / d], [-S[1][0] / d, S[0][0] / d]]; };
export const mv = (S: M2, v: V2): V2 => [S[0][0] * v[0] + S[0][1] * v[1], S[1][0] * v[0] + S[1][1] * v[1]];
export const eig2 = (S: M2) => {
  const a = S[0][0], b = S[0][1], d = S[1][1];
  const t = (a + d) / 2, q = Math.sqrt(((a - d) / 2) ** 2 + b * b);
  return {l1: t + q, l2: t - q, ang: 0.5 * Math.atan2(2 * b, a - d)};
};
export const meanOf = (p: V2[]): V2 => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
const scatterOf = (p: V2[], m: V2): M2 => {
  let a = 0, b = 0, d = 0;
  for (const q of p) { const u = q[0] - m[0], v = q[1] - m[1]; a += u * u; b += u * v; d += v * v; }
  return [[a, b], [b, d]];
};
export const unit = (v: V2): V2 => { const n = Math.hypot(v[0], v[1]); return [v[0] / n, v[1] / n]; };
export const dir = (deg: number): V2 => [Math.cos(deg * DEG), Math.sin(deg * DEG)];
export const angOf = (v: V2) => Math.atan2(v[1], v[0]) / DEG;
export const dot = (a: V2, b: V2) => a[0] * b[0] + a[1] * b[1];

// ---------------------------------------------------------------- recurring element 1: the two-class cloud (A.2, A.3, A.4)
export const CA: V2[] = D.ldaA, CB: V2[] = D.ldaB;
export const MU: V2 = D.ldaMu;
export const WP: V2 = D.wPCA, WL: V2 = D.wLDA;
export const M1 = meanOf(CA), M2v = meanOf(CB);
export const S1 = scatterOf(CA, M1), S2 = scatterOf(CB, M2v);
export const SW: M2 = [[S1[0][0] + S2[0][0], S1[0][1] + S2[0][1]], [S1[1][0] + S2[1][0], S1[1][1] + S2[1][1]]];
export const DM: V2 = [M1[0] - M2v[0], M1[1] - M2v[1]];
export const SB: M2 = [[DM[0] * DM[0], DM[0] * DM[1]], [DM[1] * DM[0], DM[1] * DM[1]]];
export const SWE = eig2(SW);
export const WSOL = unit(mv(inv2(SW), DM));
export const ANG_P = angOf(WP), ANG_L = angOf(WL);
const projJ = (w: V2) => {
  const z1 = CA.map(p => dot(p, w)), z2 = CB.map(p => dot(p, w));
  const a = z1.reduce((s, v) => s + v, 0) / z1.length, b = z2.reduce((s, v) => s + v, 0) / z2.length;
  const s1 = z1.reduce((s, v) => s + (v - a) ** 2, 0), s2 = z2.reduce((s, v) => s + (v - b) ** 2, 0);
  return {z1, z2, m1: a, m2: b, s1, s2, J: (a - b) ** 2 / (s1 + s2), sd1: Math.sqrt(s1 / z1.length), sd2: Math.sqrt(s2 / z2.length)};
};
export const proj = projJ;
/** Share correct with a threshold t on the projection (class 1 on the side of its mean). */
export const shareAt = (w: V2, t: number) => {
  const P = projJ(w); const s = Math.sign(P.m1 - P.m2);
  const ok = P.z1.filter(v => s * (v - t) > 0).length + P.z2.filter(v => s * (v - t) < 0).length;
  return ok / (P.z1.length + P.z2.length);
};
export const midT = (w: V2) => { const P = projJ(w); return (P.m1 + P.m2) / 2; };
assert(near(M1[0], D.m1[0], 0.006) && near(M1[1], D.m1[1], 0.006) && near(M2v[0], D.m2[0], 0.006) && near(M2v[1], D.m2[1], 0.006), 'class means (A.3)');
assert(near(DM[0], -0.92, 0.006) && near(DM[1], 1.24, 0.006), 'm1 - m2 = (-0.92, 1.24)');
assert(near(SB[0][0], 0.85, 0.006) && near(SB[0][1], -1.14, 0.006) && near(SB[1][1], 1.53, 0.006), 'S_B (A.3)');
assert(near(S1[0][0], 125.36, 0.06) && near(S1[0][1], 73.76, 0.06) && near(S1[1][1], 49.73, 0.06), 'S1 (A.3)');
assert(near(S2[0][0], 173.50, 0.06) && near(S2[0][1], 97.06, 0.06) && near(S2[1][1], 60.59, 0.06), 'S2 (A.3)');
assert(near(SW[0][0], 298.86, 0.1) && near(SW[0][1], 170.82, 0.1) && near(SW[1][1], 110.32, 0.1), 'S_W (A.3)');
assert(near(SWE.l1, 399.7, 0.1) && near(SWE.l2, 9.48, 0.02) && near(SWE.ang / DEG, 30.6, 0.1), 'S_W ellipse (A.4)');
assert(near(Math.abs(dot(WSOL, WL)), 1, 1e-3), 'S_W^-1 (m1 - m2) is the LDA direction');
assert(near(projJ(WP).J, D.ldaJ[0], 0.0001) && near(projJ(WL).J, D.ldaJ[1], 0.0006), 'J along PCA and LDA');
assert(near(shareAt(WP, midT(WP)), 0.4917, 0.001) && shareAt(WL, midT(WL)) === 1, '49 % and 100 %');
assert(near(ANG_P, 29, 0.6) && near(ANG_L, -59, 0.6), 'PCA 29 deg, LDA -59 deg');

/** A screen frame for a 2-D plane: centre (cx, cy) for data (0, 0), k px per unit, y up. */
export type Pl = {cx: number; cy: number; k: number};
export const toS = (pl: Pl, p: V2): V2 => [pl.cx + pl.k * p[0], pl.cy - pl.k * p[1]];
/** The two-class cloud as SVG dots. o(i, cls) gives per-point opacity (cls 0 blue, 1 gold). */
export const Cloud: React.FC<{pl: Pl; o?: (i: number, cls: number) => number; r?: number; op?: number}> = ({pl, o = () => 1, r = 6.5, op = 1}) => (
  <g opacity={op}>
    {CA.map((p, i) => { const q = toS(pl, p); const a = o(i, 0); return a > 0 ? <circle key={'a' + i} cx={q[0]} cy={q[1]} r={r} fill={C.blue} opacity={a} /> : null; })}
    {CB.map((p, i) => { const q = toS(pl, p); const a = o(i, 1); return a > 0 ? <circle key={'b' + i} cx={q[0]} cy={q[1]} r={r} fill={C.gold} opacity={a} /> : null; })}
  </g>
);

// ---------------------------------------------------------------- recurring element 2: the needle
/** A compass needle on a pivot: the coloured half points along ang (degrees, counter-clockwise, y up). */
export const Needle: React.FC<{x: number; y: number; ang: number; L?: number; c?: string; o?: number; w?: number; tail?: string; tl?: number}> = ({x, y, ang, L = 150, c = C.text, o = 1, w = 22, tail, tl}) => {
  const r = -ang * DEG, ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux;
  const T = tl ?? L;
  const tip = [x + L * ux, y + L * uy], end = [x - T * ux, y - T * uy];
  const s1 = [x + px * w / 2, y + py * w / 2], s2 = [x - px * w / 2, y - py * w / 2];
  return (
    <g opacity={o}>
      <polygon points={`${tip[0]},${tip[1]} ${s1[0]},${s1[1]} ${s2[0]},${s2[1]}`} fill={c} stroke={rgba('#000000', 0.35)} strokeWidth={1.5} />
      <polygon points={`${end[0]},${end[1]} ${s1[0]},${s1[1]} ${s2[0]},${s2[1]}`} fill={tail || '#4b5160'} stroke={rgba('#000000', 0.35)} strokeWidth={1.5} />
      <circle cx={x} cy={y} r={10} fill={C.bg} stroke={c} strokeWidth={4} />
    </g>
  );
};
/** A damped swing (a needle let go): angle at frame f, released at f0, about 1.2 s to settle. */
export const damp = (f: number, f0: number, from: number, to: number, freq = 1.25, decay = 3.4) => {
  if (f <= f0) return from;
  const t = (f - f0) / 30;
  return to + (from - to) * Math.exp(-decay * t) * Math.cos(2 * Math.PI * freq * t);
};
/** A ring of bearings round a pivot (a compass card), drawing in with p. Labels every 30 degrees. */
export const Bearings: React.FC<{x: number; y: number; r: number; p: number; c?: string}> = ({x, y, r, p, c = C.dim}) => {
  const ticks = Array.from({length: 72}, (_, i) => i * 5).filter(a => a / 360 <= p);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={rgba(c, 0.6)} strokeWidth={2} strokeDasharray={`${2 * Math.PI * r * p} ${2 * Math.PI * r}`} transform={`rotate(0 ${x} ${y})`} />
      {ticks.map(a => {
        const big = a % 30 === 0, rr = -a * DEG;
        return <line key={a} x1={x + Math.cos(rr) * r} y1={y + Math.sin(rr) * r} x2={x + Math.cos(rr) * (r - (big ? 18 : 9))} y2={y + Math.sin(rr) * (r - (big ? 18 : 9))} stroke={c} strokeWidth={big ? 3 : 1.5} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- recurring element 3: the rail
/** A number line with the blue strip above and the gold strip below. zs1/zs2 are projected values; k px per unit. */
export const Rail: React.FC<{x0: number; x1: number; y: number; cx: number; k: number; z1?: number[]; z2?: number[]; o?: number; po?: number; r?: number}> = ({x0, x1, y, cx, k, z1 = [], z2 = [], o = 1, po = 1, r = 6}) => (
  <g opacity={o}>
    <line x1={x0} y1={y} x2={x1} y2={y} stroke={C.slate} strokeWidth={3} strokeLinecap="round" />
    <g opacity={po}>
      {z1.map((z, i) => <circle key={'a' + i} cx={cx + k * z} cy={y - 14} r={r} fill={C.blue} opacity={0.85} />)}
      {z2.map((z, i) => <circle key={'b' + i} cx={cx + k * z} cy={y + 14} r={r} fill={C.gold} opacity={0.85} />)}
    </g>
  </g>
);

// ---------------------------------------------------------------- recurring element 4: the canonical scatter (A.7)
export const AB: V2[] = D.ccaAB;
export type Box = {x: number; y: number; w: number; h: number};
const corr = (p: V2[]) => {
  const m = meanOf(p); let a = 0, b = 0, c = 0;
  for (const q of p) { const u = q[0] - m[0], v = q[1] - m[1]; a += u * v; b += u * u; c += v * v; }
  return a / Math.sqrt(b * c);
};
export const AB_R = corr(AB);
assert(AB.length === 150 && AB_R > 0.6 && AB_R < 0.85, 'the 150 shown points form a band');
assert(near(Math.sqrt(D.ccaEig[0]), D.ccaRho[0], 0.001), 'rho = sqrt(lambda): 0.721');
export const abXY = (b: Box, p: V2): V2 => [b.x + b.w / 2 + (p[0] / 3) * (b.w / 2), b.y + b.h / 2 - (p[1] / 3) * (b.h / 2)];
/** The canonical scatter: axes (a₁ along the bottom, b₁ up the side) and points; o per point. */
export const CanonAxes: React.FC<{b: Box; o?: number}> = ({b, o = 1}) => (
  <g opacity={o}>
    <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={12} fill={rgba(C.panel, 0.7)} stroke={C.line} strokeWidth={2} />
    <line x1={b.x + 20} y1={b.y + b.h / 2} x2={b.x + b.w - 20} y2={b.y + b.h / 2} stroke={rgba(C.blue, 0.55)} strokeWidth={2} />
    <line x1={b.x + b.w / 2} y1={b.y + 20} x2={b.x + b.w / 2} y2={b.y + b.h - 20} stroke={rgba(C.lilac, 0.55)} strokeWidth={2} />
  </g>
);
export const CanonPts: React.FC<{b: Box; o?: (i: number, p: V2) => number; r?: number}> = ({b, o = () => 1, r = 6}) => (
  <g>{AB.map((p, i) => { const q = abXY(b, p); const a = o(i, p); return a > 0 ? <circle key={i} cx={q[0]} cy={q[1]} r={r} fill={C.cyan} opacity={0.85 * a} /> : null; })}</g>
);

// ---------------------------------------------------------------- matrices as tiles
/** A 2x2 (or n x m) matrix in brackets, HTML. vals as strings; col(i,j) colours a cell; fill(i,j) 0..1 shows it. */
export const Mat: React.FC<{vals: string[][]; s?: number; cw?: number; ch?: number; col?: (i: number, j: number) => string; fill?: (i: number, j: number) => number; bg?: (i: number, j: number) => string; bc?: string}> =
  ({vals, s = 30, cw = 130, ch = 60, col = () => C.text, fill = () => 1, bg, bc = C.dim}) => (
    <div style={{display: 'inline-flex', alignItems: 'stretch', verticalAlign: 'middle'}}>
      <div style={{width: 12, border: `3px solid ${bc}`, borderRight: 'none', borderRadius: '6px 0 0 6px'}} />
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${vals[0].length}, ${cw}px)`, gridAutoRows: `${ch}px`}}>
        {vals.flatMap((r, i) => r.map((v, j) => (
          <div key={i + '_' + j} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 500, color: col(i, j), opacity: fill(i, j), background: bg ? bg(i, j) : undefined, borderRadius: 8, margin: 3}}>{v}</div>
        )))}
      </div>
      <div style={{width: 12, border: `3px solid ${bc}`, borderLeft: 'none', borderRadius: '0 6px 6px 0'}} />
    </div>
  );
export const f2 = (v: number, dp = 2) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(dp);
export const mat2 = (S: M2, dp = 2) => S.map(r => r.map(v => f2(v, dp)));

// ---------------------------------------------------------------- bar magnets
/** A bar magnet: N half coloured, S half slate, centred at (x, y), rotated ang degrees (screen, clockwise). */
export const Magnet: React.FC<{x: number; y: number; w?: number; h?: number; ang?: number; c?: string; o?: number; label?: React.ReactNode; ls?: number; flip?: boolean}> = ({x, y, w = 160, h = 50, ang = 0, c = C.red, o = 1, label, ls = 26, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w / 2} height={h} rx={8} fill={flip ? '#5a6070' : c} />
    <rect x={0} y={-h / 2} width={w / 2} height={h} rx={8} fill={flip ? c : '#5a6070'} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="none" stroke={rgba('#000000', 0.4)} strokeWidth={2} />
    <text x={-w / 2 + 16} y={9} fill={C.bg} fontFamily={FONT} fontWeight={800} fontSize={26}>{flip ? 'S' : 'N'}</text>
    <text x={w / 2 - 16} y={9} textAnchor="end" fill={flip ? C.bg : '#c9ced6'} fontFamily={FONT} fontWeight={800} fontSize={26}>{flip ? 'N' : 'S'}</text>
    {label ? <text x={0} y={h / 2 + ls + 8} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={ls}>{label}</text> : null}
  </g>
);

// ---------------------------------------------------------------- misc
/** Draw a path progressively (stroke-dash), p 0..1. len is an upper bound on the path length. */
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; len?: number; o?: number; dash?: string; cap?: 'round' | 'butt'}> = ({d, p, c, w = 4, len = 3000, o = 1, dash, cap = 'round'}) =>
  p <= 0 ? null : <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" opacity={o} strokeDasharray={dash || `${len * p} ${len}`} />;
/** A short horizontal bracket (SVG), ticks pointing down (or up). */
export const Bracket: React.FC<{x0: number; x1: number; y: number; c: string; up?: boolean; o?: number; w?: number}> = ({x0, x1, y, c, up, o = 1, w = 3}) => {
  const t = up ? 12 : -12;
  return <path d={`M${x0},${y + t} L${x0},${y} L${x1},${y} L${x1},${y + t}`} fill="none" stroke={c} strokeWidth={w} opacity={o} strokeLinejoin="round" />;
};
export const ellipseD = (cx: number, cy: number, a: number, b: number, angDeg: number, n = 72) => {
  const r = -angDeg * DEG, co = Math.cos(r), si = Math.sin(r);
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n, u = a * Math.cos(t), v = b * Math.sin(t);
    d += `${i ? 'L' : 'M'}${(cx + co * u - si * v).toFixed(1)},${(cy + si * u + co * v).toFixed(1)}`;
  }
  return d + 'Z';
};
export const useFade = () => {
  const S = useS();
  return (k: K, dur = 10, d = 0) => S.lin(k, dur, d);
};
export {interpolate, CL};
