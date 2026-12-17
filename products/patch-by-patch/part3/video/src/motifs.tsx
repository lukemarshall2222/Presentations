// Ask the Expert: plot primitives, equation layout and the recurring elements (triage desk + share bar,
// consulting-room cards, the kinked line). Every number comes from data.json (computed) or is derived here.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import DATA from './data.json';

export const D: any = DATA;
type K = string | number;

export const U = [C.blue, C.violet, C.cyan];
export const WH = '#ffffff';
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const fmt = (v: number, dp = 2) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(dp);
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };

// ---------------------------------------------------------------- text
/** Positioned text that fades in on a key (and can fade out / dim). Explicit colour always. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; w?: number; mono?: boolean; center?: boolean; right?: boolean; width?: number; o?: number; lh?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, c = C.text, s = 30, w = 600, mono, center, right, width, o = 1, lh = 1.25, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
    if (p <= 0) return null;
    const wd = width ?? (center || right ? 900 : undefined);
    const left = center ? x - (wd as number) / 2 : right ? x - (wd as number) : x;
    return <div style={{position: 'absolute', left, top: y, width: wd, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: p * o, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: lh, ...style}}>{children}</div>;
  };
/** Subscript / superscript as real lowered / raised glyphs. */
export const sb = (b: React.ReactNode, s: React.ReactNode, sup?: React.ReactNode) => (
  <span style={{whiteSpace: 'nowrap'}}>{b}<span style={{display: 'inline-flex', flexDirection: 'column', verticalAlign: sup ? '0.42em' : '-0.32em', lineHeight: 1, fontSize: '0.64em', marginLeft: '0.04em'}}>
    {sup ? <span style={{marginBottom: '0.1em'}}>{sup}</span> : null}<span>{s}</span></span></span>
);
export const sp = (b: React.ReactNode, s: React.ReactNode) => <span style={{whiteSpace: 'nowrap'}}>{b}<span style={{fontSize: '0.64em', verticalAlign: '0.62em', lineHeight: 0, marginLeft: '0.04em'}}>{s}</span></span>;
export const Frac: React.FC<{n: React.ReactNode; d: React.ReactNode}> = ({n, d}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.15em', lineHeight: 1.15}}>
    <span style={{padding: '0 0.15em 0.08em'}}>{n}</span>
    <span style={{borderTop: '0.07em solid currentColor', padding: '0.08em 0.15em 0', alignSelf: 'stretch', textAlign: 'center'}}>{d}</span>
  </span>
);
export const gc = (t: React.ReactNode) => <span style={{color: C.gold}}>{t}</span>;
// common symbols
export const gh = sb('g', 'h'), fh = sb('f', 'h'), wh = sb('w', 'h'), mh = sb('m', 'h'), sh = sb('s', 'h'), vh = sb('v', 'h');
export const Sh = sb('Σ', 'h'), St = sb('Σ', 't');

// ---------------------------------------------------------------- plots
export type Pm = {x: number; y: number; w: number; h: number; xr: [number, number]; yr: [number, number]; X: (v: number) => number; Y: (v: number) => number};
export const mk = (x: number, y: number, w: number, h: number, xr: [number, number], yr: [number, number]): Pm => ({
  x, y, w, h, xr, yr, X: v => x + ((v - xr[0]) / (xr[1] - xr[0])) * w, Y: v => y + h - ((v - yr[0]) / (yr[1] - yr[0])) * h,
});
export const pathXY = (P: Pm, xs: number[], ys: number[]) => xs.map((x, i) => `${i ? 'L' : 'M'}${P.X(x).toFixed(1)},${P.Y(ys[i]).toFixed(1)}`).join('');
export const pathF = (P: Pm, f: (v: number) => number, lo = P.xr[0], hi = P.xr[1], n = 160) => {
  let d = '';
  for (let i = 0; i <= n; i++) { const v = lo + ((hi - lo) * i) / n; d += `${i ? 'L' : 'M'}${P.X(v).toFixed(1)},${P.Y(f(v)).toFixed(1)}`; }
  return d;
};
/** x axis at the plot's bottom (or at y = 0 if inside) with optional ticks; a short y axis. */
export const Axes: React.FC<{P: Pm; xt?: number[]; yt?: number[]; xl?: string; yl?: string; o?: number; yAxis?: boolean; at0?: number; dp?: number}> = ({P, xt = [], yt = [], xl, yl, o = 1, yAxis = true, at0, dp = 0}) => {
  const yb = at0 !== undefined ? P.Y(at0) : P.y + P.h;
  return (
    <g opacity={o}>
      <line x1={P.x} y1={yb} x2={P.x + P.w} y2={yb} stroke={C.slate} strokeWidth={3} />
      {yAxis ? <line x1={P.x} y1={P.y + P.h} x2={P.x} y2={P.y} stroke={C.slate} strokeWidth={3} /> : null}
      {xt.map(t => <g key={'x' + t}><line x1={P.X(t)} y1={yb - 7} x2={P.X(t)} y2={yb + 7} stroke={C.slate} strokeWidth={2.5} />
        <text x={P.X(t)} y={yb + 36} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{fmt(t, dp)}</text></g>)}
      {yt.map(t => <g key={'y' + t}><line x1={P.x - 7} y1={P.Y(t)} x2={P.x + 7} y2={P.Y(t)} stroke={C.slate} strokeWidth={2.5} />
        <text x={P.x - 14} y={P.Y(t) + 8} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">{fmt(t, dp)}</text></g>)}
      {xl ? <text x={P.x + P.w} y={yb + 40} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26} textAnchor="end">{xl}</text> : null}
      {yl ? <text x={P.x + 12} y={P.y - 10} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>{yl}</text> : null}
    </g>
  );
};
export const bell = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s));

// ---------------------------------------------------------------- recurring 3: the kinked line
export const KX: number[] = D.xs, KY: number[] = D.ys, GRID: number[] = D.grid;
assert(KX.length === 120 && KY.length === 120, 'kinked line has 120 points');
export const KinkDots: React.FC<{P: Pm; r?: number; o?: number | ((i: number) => number); c?: string | ((i: number) => string)}> = ({P, r = 6, o = 1, c = C.slate}) => (
  <g>{KX.map((x, i) => {
    const op = typeof o === 'function' ? o(i) : o;
    if (op <= 0) return null;
    return <circle key={i} cx={P.X(x)} cy={P.Y(KY[i])} r={r} fill={typeof c === 'function' ? c(i) : c} opacity={op} />;
  })}</g>
);
/** Least-squares line through the kinked-line points with x in [lo, hi). */
export const lsq = (lo: number, hi: number) => {
  const id = KX.map((x, i) => i).filter(i => KX[i] >= lo && KX[i] < hi);
  const n = id.length, mx = id.reduce((s, i) => s + KX[i], 0) / n, my = id.reduce((s, i) => s + KY[i], 0) / n;
  const b = id.reduce((s, i) => s + (KX[i] - mx) * (KY[i] - my), 0) / id.reduce((s, i) => s + (KX[i] - mx) ** 2, 0);
  return {mean: my, slope: b, at: (x: number) => my + b * (x - mx), n};
};
/** Three patches of the cold open (illustration): [-3,-1), [-1,1), [1,3]. */
export const PATCH: [number, number][] = [[-3, -1], [-1, 1], [1, 3.01]];
export const PFIT = PATCH.map(([a, b]) => lsq(a, b));

// ---------------------------------------------------------------- recurring 1: triage desk + share bar
/** The gold desk glyph (a counter with a bell), drawn at (x, y) top-left, about 70 x 56. */
export const DeskGlyph: React.FC<{x: number; y: number; k?: number; o?: number; lit?: number}> = ({x, y, k = 1, o = 1, lit = 1}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    <rect x={0} y={24} width={72} height={30} rx={6} fill={rgba(C.gold, 0.18 + 0.2 * lit)} stroke={C.gold} strokeWidth={3} />
    <rect x={-6} y={18} width={84} height={9} rx={4} fill={C.gold} />
    <path d="M28,16 a8,8 0 0 1 16,0 z" fill={C.gold} />
    <circle cx={36} cy={6} r={3} fill={C.gold} />
  </g>
);
/** The share bar: unit-coloured segments whose lengths are gate values, numbers printed inside. Solid border for g, dashed for f.
    split: optional override of segment lengths (for animation); show numbers with dp digits. */
export const ShareBar: React.FC<{x: number; y: number; w: number; h?: number; vals: number[]; cols?: string[]; dashed?: boolean; fill?: number; o?: number; dp?: number; nums?: (string | null)[]; ns?: number}> =
  ({x, y, w, h = 56, vals, cols = U, dashed, fill = 1, o = 1, dp = 2, nums, ns = 26}) => {
    let cx = x;
    const tot = vals.reduce((s, v) => s + v, 0) || 1;
    return (
      <g opacity={o}>
        <rect x={x} y={y} width={w} height={h} rx={10} fill={rgba(C.gold, 0.06)} />
        <clipPath id={`sb${x}${y}`}><rect x={x} y={y} width={w * fill} height={h} rx={10} /></clipPath>
        <g clipPath={`url(#sb${x}${y})`}>
          {vals.map((v, i) => {
            const sw = (v / tot) * w, x0 = cx; cx += sw;
            const t = nums ? nums[i] : v.toFixed(dp);
            return <g key={i}>
              <rect x={x0} y={y} width={Math.max(0, sw)} height={h} fill={rgba(cols[i], 0.85)} />
              {i > 0 ? <line x1={x0} y1={y} x2={x0} y2={y + h} stroke={C.bg} strokeWidth={4} /> : null}
              {t && sw > ns * 2.6 ? <text x={x0 + sw / 2} y={y + h / 2 + ns * 0.36} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={ns}>{t}</text> : null}
            </g>;
          })}
        </g>
        <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray={dashed ? '14 9' : undefined} />
      </g>
    );
  };

// ---------------------------------------------------------------- recurring 2: consulting-room cards
/** A room card: nameplate in the unit's colour, and what the specialist answers. lit 0..1 dims it. */
export const Room: React.FC<{x: number; y: number; w: number; h: number; c: string; name: React.ReactNode; lit?: number; o?: number; ns?: number; children?: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, h, c, name, lit = 1, o = 1, ns = 24, children, style}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o * (0.32 + 0.68 * lit), boxSizing: 'border-box', borderRadius: 16,
      background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${rgba(c, 0.35 + 0.5 * lit)}`, boxShadow: '0 14px 34px rgba(0,0,0,0.4)', overflow: 'hidden', ...style}}>
      <div style={{background: rgba(c, 0.9), color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: ns, padding: '3px 14px', lineHeight: 1.25, whiteSpace: 'nowrap'}}>{name}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: ns * 1.25 + 6, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text, fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{children}</div>
    </div>
  );
/** A small line glyph (an expert that answers with a line), or a flat dash (a constant). */
export const Glyph: React.FC<{kind: 'line' | 'dash'; c: string; w?: number; tilt?: number}> = ({kind, c, w = 90, tilt = 1}) => (
  <svg width={w} height={44} style={{overflow: 'visible'}}>
    {kind === 'dash' ? <line x1={8} y1={22} x2={w - 8} y2={22} stroke={c} strokeWidth={6} strokeLinecap="round" />
      : <line x1={8} y1={22 + 15 * tilt} x2={w - 8} y2={22 - 15 * tilt} stroke={c} strokeWidth={6} strokeLinecap="round" />}
  </svg>
);

// ---------------------------------------------------------------- the two-unit example (S1-2 .. S1-4)
export const FG = D.fg as {m: number[]; w: number[]; x: number; r: number; g: number[]; f: number[]; dm: number[]};
(() => {
  const p = FG.m.map(m => bell(FG.x, m, 1)), g = p.map(v => v / (p[0] + p[1]));
  const l = FG.w.map(w => Math.exp(-((FG.r - w) ** 2) / 2)), f = g.map((v, i) => v * l[i]), fs = f[0] + f[1];
  assert(Math.abs(g[0] - FG.g[0]) < 0.005 && Math.abs(f[0] / fs - FG.f[0]) < 0.001, 'f and g of the two-unit example');
  const dm = g.map((v, i) => (f[i] / fs - v) * (FG.x - FG.m[i]));
  assert(Math.abs(dm[0] - FG.dm[0]) < 0.002 && Math.abs(dm[1] - FG.dm[1]) < 0.002, 'center moves');
})();
/** One evaluation of a spring-free ease between two keys' values: v0 before k, v1 after (dur frames). */
export const useTween = () => {
  const S = useS();
  return (k: K, dur: number, v0: number, v1: number, d = 0) => lerp(v0, v1, S.ease(k, dur, d));
};
export {CL, interpolate};
