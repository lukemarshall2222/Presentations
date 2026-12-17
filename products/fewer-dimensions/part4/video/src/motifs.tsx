// Follow the Fold: the recurring pieces (the spiral, the strip with its rank tag, the Iris maps, the
// four-panel sheet), paper, equation layout, and small numeric helpers. Every plotted value comes from
// data.json (tools/extract.mjs + tools/extras.py); a failed check below stops the build.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import RAW from './data.json';

type K = string | number;
export const DATA = RAW as any;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
export const PAPER = C.paper;
export const paperFill = (a = 0.1) => rgba(C.paper, a);

/** Position along the curve as colour: blue → magenta → gold. */
export const hue = (u: number) => `hsl(${(215 + 180 * clamp01(u)) % 360}, 80%, 66%)`;
export const SPC = ['#6aa9ff', '#ffbf5e', '#b39dff']; // setosa, versicolor, virginica
export const SPN = ['setosa', 'versicolor', 'virginica'];

// ---------------------------------------------------------------- text
/** A text block that fades in on a key and (optionally) out on another. Explicit colour always. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; mono?: boolean; center?: boolean; right?: boolean; width?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 30, w = 700, mono, center, right, width, o = 1, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    const W = width ?? 900;
    const left = center ? x - W / 2 : right ? x - W : x;
    return <div style={{position: 'absolute', left, top: y, width: center || right || width ? W : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.22, ...style}}>{children}</div>;
  };
/** Opacity that rises on a (and falls on b). */
export const useFade = () => {
  const S = useS();
  return (a: K, b?: K, dur = 12) => (S.on(a) ? S.lin(a, dur) : 0) * (b === undefined ? 1 : 1 - S.lin(b, dur));
};

// ---------------------------------------------------------------- equation layout (real sub/superscripts)
export const Sb: React.FC<{children?: React.ReactNode}> = ({children}) => <span style={{fontSize: '0.62em', position: 'relative', top: '0.34em', lineHeight: 0}}>{children}</span>;
export const Sp: React.FC<{children?: React.ReactNode}> = ({children}) => <span style={{fontSize: '0.62em', position: 'relative', top: '-0.5em', lineHeight: 0}}>{children}</span>;
export const Frac: React.FC<{n: React.ReactNode; d: React.ReactNode; c?: string}> = ({n, d, c}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.15em'}}>
    <span style={{padding: '0 0.2em 0.08em'}}>{n}</span>
    <span style={{borderTop: `3px solid ${c ?? 'currentColor'}`, padding: '0.08em 0.2em 0', alignSelf: 'stretch', textAlign: 'center'}}>{d}</span>
  </span>
);
/** The norm bars, drawn as two rules: the loaded faces draw ‖ like a single bar. */
export const DB = <span style={{display: 'inline-block', width: '0.34em', height: '0.95em', margin: '0 0.08em', verticalAlign: '-0.14em',
  borderLeft: '0.075em solid currentColor', borderRight: '0.075em solid currentColor', boxSizing: 'border-box'}} />;
/** x^r and the like: a letter with a raised instance index. */
export const xr = (l: string, i: string) => <>{l}<Sp>{i}</Sp></>;
export const Wrs = (L = 'W') => <>{L}<Sb>rs</Sb></>;
export const pcond = (a: string, b: string, L = 'p') => <>{L}<Sb>{a}|{b}</Sb></>;
/** An equation line, mono, explicit colour. */
export const Eq: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; s?: number; c?: string; o?: number; center?: boolean; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, out, s = 36, c = C.text, o = 1, center, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 14, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
  return <div style={{position: 'absolute', left: center ? x - 800 : x, width: center ? 1600 : undefined, textAlign: center ? 'center' : undefined, top: y + (1 - p) * 16, opacity: p * o, fontFamily: MONO, fontSize: s, fontWeight: 500, color: c, whiteSpace: 'nowrap', lineHeight: 1.3}}>{children}</div>;
};

// ---------------------------------------------------------------- tags
export const RankTag: React.FC<{x: number; y: number; v: number; at?: K; d?: number; o?: number; s?: number}> = ({x, y, v, at = 0, d = 0, o = 1, s = 26}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const c = v > 0.9 ? C.green : C.red;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.5) * o, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: 'left center', fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, background: rgba(c, 0.12), border: `2px solid ${rgba(c, 0.75)}`, borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap'}}>
      rank agreement <span style={{fontFamily: MONO}}>{(Math.round(v * 1000) / 1000 + 1e-9).toFixed(2)}</span>
    </div>
  );
};

// ---------------------------------------------------------------- the spiral (recurring element 1)
export type V2 = [number, number];
export const SPX: V2[] = DATA.spX;
export const ARC: number[] = DATA.spArc;
export const N = SPX.length;
assert(N === 160, 'spiral has 160 points');
assert(DATA.spEdges.length === 317 && DATA.spShort.length === 63, 'edge counts');
assert(DATA.spPair[0] === 60 && DATA.spPair[1] === 0 && DATA.spPair[2] === 2.85 && DATA.spPair[3] === 14.2, 'marked pair');
assert(DATA.isoPathLen === 14.2, 'thread length');
/** A plane: data (x, y) to screen, k px per unit, about centre (cx, cy) on the data point (ox, oy), turned by rot (rad). */
export type Pl = {cx: number; cy: number; k: number; ox?: number; oy?: number; rot?: number};
export const SP_O: V2 = [0.51, 0.5];
export const toS = (pl: Pl) => (p: V2): V2 => {
  const ox = pl.ox ?? SP_O[0], oy = pl.oy ?? SP_O[1], r = pl.rot ?? 0;
  const u = p[0] - ox, v = p[1] - oy, c = Math.cos(r), s = Math.sin(r);
  return [pl.cx + pl.k * (c * u - s * v), pl.cy - pl.k * (s * u + c * v)];
};
export const dist = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export const SpDots: React.FC<{pl: Pl; r?: number; o?: number | ((i: number) => number); c?: (i: number) => string; only?: number[]; pos?: (i: number) => V2 | null}> = ({pl, r = 7, o = 1, c = i => hue(ARC[i]), only, pos}) => {
  const m = toS(pl);
  const ids = only ?? SPX.map((_, i) => i);
  return <g>{ids.map(i => { const q = pos ? pos(i) : m(SPX[i]); if (!q) return null; const oo = typeof o === 'function' ? o(i) : o; return oo > 0 ? <circle key={i} cx={q[0]} cy={q[1]} r={r} fill={c(i)} opacity={oo} /> : null; })}</g>;
};
export const SpEdges: React.FC<{pl: Pl; edges: number[][]; c?: string; w?: number; o?: number | ((k: number, e: number[]) => number)}> = ({pl, edges, c = C.slate, w = 2.5, o = 1}) => {
  const m = toS(pl);
  return <g>{edges.map((e, k) => { const oo = typeof o === 'function' ? o(k, e) : o; if (oo <= 0) return null; const a = m(SPX[e[0]]), b = m(SPX[e[1]]); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} opacity={oo} strokeLinecap="round" />; })}</g>;
};
/** Polyline through spiral points ids (in order), drawn up to fraction p of its length. */
export const SpPath: React.FC<{pl: Pl; ids: number[]; p?: number; c?: string; w?: number; o?: number; dash?: string}> = ({pl, ids, p = 1, c = C.green, w = 6, o = 1, dash}) => {
  const m = toS(pl);
  const pts = ids.map(i => m(SPX[i]));
  let L = 0; for (let i = 1; i < pts.length; i++) L += dist(pts[i - 1], pts[i]);
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join('');
  if (p <= 0) return null;
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o}
    strokeDasharray={dash ?? `${L} ${L}`} strokeDashoffset={dash ? 0 : L * (1 - p)} />;
};
export const range = (a: number, b: number) => Array.from({length: b - a + 1}, (_, i) => a + i);
/** Point at arc fraction u along the curve (interpolated between samples), in data units. */
export const atArc = (u: number): V2 => {
  const t = clamp01(u) * (N - 1), i = Math.min(N - 2, Math.floor(t)), f = t - i;
  return [lerp(SPX[i][0], SPX[i + 1][0], f), lerp(SPX[i][1], SPX[i + 1][1], f)];
};

// ---------------------------------------------------------------- the strip (recurring element 2)
export const norm01 = (v: number[]) => { const lo = Math.min(...v), hi = Math.max(...v); return v.map(x => (x - lo) / (hi - lo)); };
export const STRIPS = {pca: norm01(DATA.spPCA), iso: norm01(DATA.spIso), isoBad: norm01(DATA.spIsoBad), lle: norm01(DATA.spLLE), lap: norm01(DATA.spLap)};
export const RANK = DATA.spRank;
/** Screen position of point i on a strip at (x, y), width w. A small fixed vertical jitter keeps stacked dots readable. */
export const stripXY = (vals: number[], x: number, y: number, w: number, i: number, jit = 9): V2 => [x + 16 + vals[i] * (w - 32), y + ((i * 37) % 11 - 5) / 5 * jit];
export const StripPaper: React.FC<{x: number; y: number; w: number; h?: number; o?: number; p?: number}> = ({x, y, w, h = 56, o = 1, p = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y - h / 2} width={w * p} height={h} rx={6} fill={paperFill(0.1)} stroke={rgba(C.paper, 0.45)} strokeWidth={2} />
  </g>
);
/** The strip: a paper band with the 160 dots at their embedded positions, in their true colours. */
export const Strip: React.FC<{x: number; y: number; w: number; vals: number[]; o?: number; r?: number; h?: number; show?: (i: number) => number; jit?: number}> = ({x, y, w, vals, o = 1, r = 7, h = 56, show, jit = 9}) => (
  <g opacity={o}>
    <StripPaper x={x} y={y} w={w} h={h} />
    {vals.map((_, i) => { const s = show ? show(i) : 1; if (s <= 0) return null; const q = stripXY(vals, x, y, w, i, jit); return <circle key={i} cx={q[0]} cy={q[1]} r={r} fill={hue(ARC[i])} opacity={s} />; })}
  </g>
);

// ---------------------------------------------------------------- shortest-path table (Isomap, eps 0.6)
let GEO: number[][] | null = null;
export const geodesic = () => {
  if (GEO) return GEO;
  const G = SPX.map((a, i) => SPX.map((b, j) => (i === j ? 0 : dist(a, b) <= 0.6 ? dist(a, b) : Infinity)));
  for (let k = 0; k < N; k++) for (let i = 0; i < N; i++) { const gik = G[i][k]; if (gik === Infinity) continue; for (let j = 0; j < N; j++) { const v = gik + G[k][j]; if (v < G[i][j]) G[i][j] = v; } }
  assert(Math.abs(G[60][0] - 14.2) < 0.06, 'geodesic 60-0 ≈ 14.2');
  GEO = G; return G;
};

// ---------------------------------------------------------------- Iris maps (recurring element 3)
export type Flower = [number, number, number];
export const IRIS = {pca: DATA.irisPCA as Flower[], lap: DATA.irisLap as Flower[], t0: DATA.tsne0 as Flower[], t1: DATA.tsne1 as Flower[]};
assert(IRIS.pca.length === 150 && IRIS.t0.length === 150, 'iris 150');
assert(DATA.tsneKL0 === 0.152 && DATA.tsneKL1 === 0.152, 'KL 0.152');
export const IrisPts: React.FC<{pts: (i: number) => V2; r?: number; o?: number | ((i: number) => number); cls?: number[]}> = ({pts, r = 8, o = 1, cls = IRIS.pca.map(f => f[2])}) => (
  <g>{cls.map((c, i) => { const q = pts(i); const oo = typeof o === 'function' ? o(i) : o; return oo > 0 ? <circle key={i} cx={q[0]} cy={q[1]} r={r} fill={SPC[c]} opacity={oo} stroke={rgba('#000000', 0.35)} strokeWidth={1} /> : null; })}</g>
);
export const Legend: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 26}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', gap: 36, fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text}}>
    {SPN.map((n, k) => <div key={n} style={{display: 'flex', alignItems: 'center', gap: 10, color: C.text}}><span style={{width: 18, height: 18, borderRadius: 9, background: SPC[k], display: 'inline-block'}} />{n}</div>)}
  </div>
);

// ---------------------------------------------------------------- paper
/** A sheet of paper (HTML) with optional fold lines. */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; o?: number; folds?: number; a?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o = 1, folds = 0, a = 0.09, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, background: paperFill(a), border: `2px solid ${rgba(C.paper, 0.4)}`, borderRadius: 8, boxShadow: '0 16px 40px rgba(0,0,0,0.35)', ...style}}>
    {folds > 0 ? Array.from({length: folds}, (_, k) => <div key={k} style={{position: 'absolute', left: ((k + 1) * w) / (folds + 1), top: 0, bottom: 0, width: 0, borderLeft: `2px dashed ${rgba(C.paper, 0.25)}`}} />) : null}
    {children}
  </div>
);

// ---------------------------------------------------------------- the four-panel sheet (recurring element 4)
export const QUARTERS = [
  {t: 'Isomap', k: 'distances along a graph', c: C.blue},
  {t: 'locally linear embedding', k: 'rebuild from neighbours', c: C.amber},
  {t: 'Laplacian eigenmaps', k: 'keep neighbours close', c: C.violet},
  {t: 't-SNE', k: 'match neighbour probabilities', c: C.cyan},
];
/** The small glyph of what each method keeps. */
export const Glyph: React.FC<{q: number; w?: number; h?: number}> = ({q, w = 200, h = 110}) => {
  const c = QUARTERS[q].c;
  if (q === 0) {
    const P: V2[] = [[16, 80], [56, 52], [96, 70], [136, 40], [184, 58]];
    return <svg width={w} height={h} viewBox="0 0 200 110">{P.slice(1).map((p, i) => <line key={i} x1={P[i][0]} y1={P[i][1]} x2={p[0]} y2={p[1]} stroke={c} strokeWidth={5} strokeLinecap="round" />)}{P.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={9} fill={i === 0 || i === 4 ? C.text : rgba(c, 0.9)} />)}<line x1={20} y1={96} x2={180} y2={72} stroke={C.slate} strokeWidth={2} strokeDasharray="5 6" /></svg>;
  }
  if (q === 1) {
    const ctr: V2 = [100, 56], nb: V2[] = [[40, 30], [52, 88], [160, 26], [150, 92], [100, 14]];
    return <svg width={w} height={h} viewBox="0 0 200 110">{nb.map((p, i) => <line key={i} x1={ctr[0]} y1={ctr[1]} x2={p[0]} y2={p[1]} stroke={c} strokeWidth={3 + (i % 3) * 1.5} strokeDasharray="7 5" />)}{nb.map((p, i) => <circle key={'n' + i} cx={p[0]} cy={p[1]} r={8} fill={C.blue} />)}<circle cx={ctr[0]} cy={ctr[1]} r={11} fill={C.text} /></svg>;
  }
  if (q === 2) {
    return <svg width={w} height={h} viewBox="0 0 200 110"><path d="M50,40 L150,40 L150,72 L50,72 Z" fill={rgba(C.paper, 0.35)} stroke={C.paper} strokeWidth={2} /><circle cx={50} cy={56} r={14} fill={C.blue} /><circle cx={150} cy={56} r={14} fill={C.blue} /></svg>;
  }
  const pts = Array.from({length: 41}, (_, i) => { const x = 10 + i * 4.5; const v = Math.exp(-(((x - 100) / 30) ** 2)); return `${i ? 'L' : 'M'}${x},${96 - v * 72}`; }).join('');
  return <svg width={w} height={h} viewBox="0 0 200 110"><path d={pts} fill={rgba(c, 0.2)} stroke={c} strokeWidth={5} /><line x1={6} y1={96} x2={194} y2={96} stroke={C.slate} strokeWidth={2} /></svg>;
};
export const QuarterFace: React.FC<{q: number; w: number; h: number; ink?: number; s?: number; gw?: number}> = ({q, w, h, ink = 1, s = 30, gw = 170}) => (
  <div style={{position: 'absolute', inset: 0, padding: '18px 22px', boxSizing: 'border-box', background: `linear-gradient(160deg, ${rgba(C.paper, 0.16)}, ${rgba(C.paper, 0.08)})`, border: `2px solid ${rgba(C.paper, 0.5)}`, backfaceVisibility: 'hidden', width: w, height: h}}>
    <div style={{opacity: ink}}>
      <div style={{fontFamily: FONT, fontSize: s, fontWeight: 800, color: QUARTERS[q].c, lineHeight: 1.1}}>{QUARTERS[q].t}</div>
      <div style={{fontFamily: FONT, fontSize: s * 0.85, fontWeight: 600, color: C.text, marginTop: 6, lineHeight: 1.15}}>{QUARTERS[q].k}</div>
      <div style={{position: 'absolute', right: 16, bottom: 10}}><Glyph q={q} w={gw} h={gw * 0.55} /></div>
    </div>
  </div>
);
export const PaperBack: React.FC<{w: number; h: number}> = ({w, h}) => (
  <div style={{position: 'absolute', inset: 0, width: w, height: h, background: rgba(C.paper, 0.22), border: `2px solid ${rgba(C.paper, 0.5)}`, transform: 'rotateY(180deg)', backfaceVisibility: 'hidden'}} />
);

// ---------------------------------------------------------------- small numeric helpers
export const gaussK = (d: number, s = 1) => Math.exp(-(d * d) / (2 * s * s));
export const tK = (d: number) => 1 / (1 + d * d);
assert(Math.abs(gaussK(3) - 0.0111) < 5e-5 && Math.abs(tK(3) - 0.1) < 1e-12, 'kernel values at 3');
assert(Math.abs(0.2 * Math.log(20) - 0.599) < 5e-4 && Math.abs(0.01 * Math.log(0.05) + 0.030) < 5e-4, 'KL cost cards');
assert(Math.abs(0.9 * Math.log(1.8) + 0.1 * Math.log(0.2) - 0.368) < 5e-4 && Math.abs(0.5 * Math.log(5 / 9) + 0.5 * Math.log(5) - 0.511) < 5e-4, 'KL asymmetry');
export const fx = (v: number, dp = 3) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(dp);
export {interpolate, CL};
