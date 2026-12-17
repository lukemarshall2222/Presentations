// The recurring pieces of A Bell for Every Patch: the shore and its lamps, the probe, the rule card, harbour lights,
// the beacon and its scale; maths text with real sub/superscripts; and every number the scenes show, computed here
// from data.json (the old storyboard's DATA block plus the fresh points) and checked with asserts.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import data from './data.json';

type K = string | number;
export const D = data as any;
const assert = (c: boolean, m: string) => { if (!c) throw new Error('motifs check failed: ' + m); };
const near = (a: number, b: number, e = 0.0015) => Math.abs(a - b) <= e;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const bell = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s));
export const sig = (x: number, c: number, k = 2.5) => 1 / (1 + Math.exp(-k * (x - c)));
/** Unit colours, cycling blue, violet, cyan, green (the old deck's KC). */
export const KC = [C.blue, C.violet, C.cyan, C.green];
export const kc = (h: number) => KC[h % 4];
export const LAMP = '#ffd58a';

// ---------------------------------------------------------------- least squares (normal equations, small systems)
export const lstsq = (A: number[][], y: number[]) => {
  const n = A[0].length;
  const M = Array.from({length: n}, (_, i) => Array.from({length: n + 1}, (_, j) => (j < n ? A.reduce((s, r) => s + r[i] * r[j], 0) : A.reduce((s, r, t) => s + r[i] * y[t], 0))));
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r;
    [M[i], M[p]] = [M[p], M[i]];
    for (let r = 0; r < n; r++) if (r !== i) { const f = M[r][i] / M[i][i]; for (let c = i; c <= n; c++) M[r][c] -= f * M[i][c]; }
  }
  return M.map((r, i) => r[n] / r[i]);
};
const rmse = (a: number[], b: number[]) => Math.sqrt(a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0) / a.length);

// ---------------------------------------------------------------- the 60-point sample and its 8 bells
export const XS: number[] = D.xs, YS: number[] = D.ys, XV: number[] = D.xv, YV: number[] = D.yv;
export const M6: number[] = D.m6, S6: number[] = D.s6, W6: number[] = D.w6.slice(0, 8), W0: number = D.w6[8];
export const GRID: number[] = D.grid;
export const fit8 = (x: number, sf = 1, w = W6, w0 = W0) => w.reduce((s, wh, h) => s + wh * bell(x, M6[h], S6[h] * sf), w0);
/** Nearest-center group of each training input, and the farthest point each group covers. */
export const GROUP = XS.map(x => M6.reduce((b, m, h) => (Math.abs(x - m) < Math.abs(x - M6[b]) ? h : b), 0));
export const FAR = M6.map((m, h) => XS.reduce((b, x, t) => (GROUP[t] === h && Math.abs(x - m) > Math.abs(XS[b] - m) ? t : b), XS.findIndex((_, t) => GROUP[t] === h)));
M6.forEach((m, h) => assert(near(Math.abs(XS[FAR[h]] - m), S6[h], 0.006), `spread ${h} = full distance to farthest point`));
assert(near(rmse(XS.map(x => fit8(x)), YS), 0.198, 0.002), 'rmse train 0.198');
assert(near(rmse(XV.map(x => fit8(x)), YV), 0.190, 0.002), 'rmse fresh 0.190');
// half spreads, refit
const design = (sf: number) => XS.map(x => [...M6.map((m, h) => bell(x, m, S6[h] * sf)), 1]);
export const WN = lstsq(design(0.5), YS);
export const fitHalf = (x: number) => fit8(x, 0.5, WN.slice(0, 8), WN[8]);
assert(near(rmse(XS.map(fitHalf), YS), 0.333, 0.003), 'rmse half 0.333');
assert(near(rmse(XV.map(fitHalf), YV), 0.345, 0.003), 'rmse half fresh 0.345');
GRID.forEach((g, i) => assert(near(fitHalf(g), D.ynarrow[i], 0.02), 'ynarrow (inputs rounded in data.json)'));
GRID.forEach((g, i) => assert(near(fit8(g), D.yhat[i], 0.01), 'yhat'));
// hard 0/1 units: one constant per region
export const BOUND = M6.slice(0, 7).map((m, h) => (m + M6[h + 1]) / 2);
export const HARD = M6.map(m => D.yhard[GRID.findIndex(g => Math.abs(g - m) < 0.021)]);
export const hard = (x: number) => HARD[BOUND.filter(b => x > b).length];
// at x = 0.4
export const P04 = M6.map((m, h) => bell(0.4, m, S6[h]));
assert(near(P04[4], 0.461) && near(P04[5], 0.388) && near(P04[3], 0.006), 'p at 0.4');

// ---------------------------------------------------------------- cold open (for example): x = 0.4
export const C3 = [-1.5, 0, 1.5];
export const SIG04 = C3.map(c => sig(0.4, c));
export const BELL04 = C3.map(c => bell(0.4, c, 0.55));
assert(near(SIG04[0], 0.991) && near(SIG04[1], 0.731) && near(SIG04[2], 0.060), 'sigmoids at 0.4');
assert(near(BELL04[0], 0.003) && near(BELL04[1], 0.768) && near(BELL04[2], 0.135), 'bells at 0.4');

// ---------------------------------------------------------------- the bell's values
assert(near(Math.exp(-0.5), 0.607) && near(Math.exp(-2), 0.135) && near(Math.exp(-4.5), 0.011), 'bell values');
assert(near(Math.exp(-8), 0.00034, 0.000005) && near(Math.exp(-12.5), 0.0000037, 0.0000001), 'tail values');
assert(near(Math.sqrt(2 * Math.PI), 2.51, 0.005), 'area');

// ---------------------------------------------------------------- the supervised run (one run)
export const SUP = D.sup;
// ---------------------------------------------------------------- rule plus exception
export const RULE = D.rule;
const RA = (RULE.x as number[]).map((x: number) => [bell(x, 1.2, 0.3), 1]);
export const BIASONLY = lstsq(RA, RULE.y);   // one bell and a bias, no line: the bias it settles on
const RL = lstsq((RULE.x as number[]).map((x: number) => [bell(x, 1.2, 0.3), x, 1]), RULE.y);
assert(near(RL[0], 1.185, 0.006) && near(RL[1], 0.501, 0.002) && near(RL[2], 0.401, 0.002), 'rule weights (inputs rounded in data.json)');
// ---------------------------------------------------------------- normalised bells
export const NC = [1, 2, 3.5], NS = 0.4;
export const raw3 = (x: number, c = NC) => c.map(m => bell(x, m, NS));
export const g3 = (x: number, c = NC) => { const p = raw3(x, c); const t = p.reduce((a, b) => a + b, 0); return p.map(v => v / t); };
assert(near(raw3(1.5)[0], 0.458) && near(g3(1.5)[0], 0.5) && near(g3(0.5)[0], 0.998), 'normalised at 1.5, 0.5');
assert(near(raw3(5)[2], 0.00088, 0.000006) && near(g3(5)[2], 1.0), 'normalised at 5');
export const NCOL = [C.blue, C.violet, C.cyan];
const npdf = (x: number, s: number) => Math.exp(-(x * x) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
assert(near(npdf(0, 0.4), 0.997) && near(npdf(0, 0.8), 0.499), 'densities 0.4 / 0.8');
// sweep
export const SWEEP: [number, number, number][] = D.sweep;

// ---------------------------------------------------------------- maths text
/** Parses 'p_h = exp(−‖x − m_h‖² / 2s_h^2)': _x or _{..} lowers, ^x or ^{..} raises (real sub/superscripts). */
export const mx = (s: string, key = 'm'): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, buf = '', k = 0;
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  while (i < s.length) {
    const ch = s[i];
    if ((ch === '_' || ch === '^') && i + 1 < s.length) {
      flush();
      let t = '';
      if (s[i + 1] === '{') { const j = s.indexOf('}', i + 2); t = s.slice(i + 2, j); i = j + 1; } else { t = s[i + 1]; i += 2; }
      out.push(<span key={key + k++} style={{fontSize: '0.66em', position: 'relative', top: ch === '_' ? '0.34em' : '-0.52em', marginLeft: '0.02em'}}>{t}</span>);
    } else if (ch === '‖') { flush(); out.push(<span key={key + k++} style={{display: 'inline-block', width: '0.18em', height: '0.95em', margin: '0 0.12em', verticalAlign: '-0.12em', borderLeft: '0.07em solid currentColor', borderRight: '0.07em solid currentColor'}} />); i++; }
    else { buf += ch; i++; }
  }
  flush();
  return out;
};
/** SVG text with real sub/superscripts. */
export const ST: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; mono?: boolean; o?: number; children: string}> = ({x, y, s = 26, c = C.text, w = 600, a = 'start', mono, o = 1, children}) => {
  const parts: React.ReactNode[] = [];
  const re = /([_^])(\{[^}]*\}|.)/g; let last = 0, m: RegExpExecArray | null, k = 0, shift = 0;
  while ((m = re.exec(children))) {
    if (m.index > last) { parts.push(<tspan key={k++} dy={-shift}>{children.slice(last, m.index)}</tspan>); shift = 0; }
    const t = m[2].startsWith('{') ? m[2].slice(1, -1) : m[2];
    const d = m[1] === '_' ? s * 0.3 : -s * 0.45;
    parts.push(<tspan key={k++} dy={d - shift} fontSize={s * 0.66}>{t}</tspan>);
    shift = d; last = m.index + m[0].length;
  }
  if (last < children.length) parts.push(<tspan key={k++} dy={-shift}>{children.slice(last)}</tspan>);
  return <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontWeight={w} fontSize={s} textAnchor={a} opacity={o}>{parts}</text>;
};
/** A stacked fraction (inline). */
export const Fr: React.FC<{n: React.ReactNode; d: React.ReactNode; c?: string}> = ({n, d, c = C.text}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.15em', lineHeight: 1.15}}>
    <span style={{padding: '0 0.2em 0.08em'}}>{n}</span>
    <span style={{alignSelf: 'stretch', height: 0, borderTop: `2.5px solid ${c}`}} />
    <span style={{padding: '0.12em 0.2em 0'}}>{d}</span>
  </span>
);
/** Placed text that fades in on a key (explicit colour), optionally fading out or dimming. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; dim?: K; c?: string; s?: number; w?: number; mono?: boolean; center?: boolean; right?: boolean; o?: number; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, dim, c = C.text, s = 28, w = 600, mono, center, right, o = 1, width, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * (dim === undefined ? 1 : 1 - 0.6 * S.lin(dim, 12));
    if (p <= 0) return null;
    const W = width || 900;
    const left = center ? x - W / 2 : right ? x - W : x;
    return <div style={{position: 'absolute', left, top: y, width: center || right || width ? W : undefined, textAlign: center ? 'center' : right ? 'right' : undefined, opacity: p * o, color: c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, ...style}}>{children}</div>;
  };

// ---------------------------------------------------------------- the coast
/** A plot frame: units lo..hi across x0..x1; value 0 (the shoreline) at screen y base; k px per unit up. */
export type Ax = {x0: number; x1: number; lo: number; hi: number; base: number; k: number};
export const X = (a: Ax, v: number) => a.x0 + ((v - a.lo) / (a.hi - a.lo)) * (a.x1 - a.x0);
export const Y = (a: Ax, v: number) => a.base - v * a.k;
export const fpath = (a: Ax, f: (x: number) => number, lo = a.lo, hi = a.hi, n = 240, clipT = -1e9, clipB = 1e9) => {
  let d = '';
  for (let i = 0; i <= n; i++) { const v = lo + ((hi - lo) * i) / n; d += `${i ? 'L' : 'M'}${X(a, v).toFixed(1)},${Math.max(clipT, Math.min(clipB, Y(a, f(v)))).toFixed(1)}`; }
  return d;
};
/** Closed area between f and the shoreline. */
export const apath = (a: Ax, f: (x: number) => number, lo = a.lo, hi = a.hi, n = 240) => `${fpath(a, f, lo, hi, n)}L${X(a, hi).toFixed(1)},${a.base}L${X(a, lo).toFixed(1)},${a.base}Z`;
/** Polyline through arrays, drawn up to fraction p of its x range. */
export const arrPath = (a: Ax, xs: number[], ys: number[], p = 1) => {
  const xe = xs[0] + (xs[xs.length - 1] - xs[0]) * p;
  let d = '';
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] > xe) { if (i > 0) { const t = (xe - xs[i - 1]) / (xs[i] - xs[i - 1]); d += `L${X(a, xe).toFixed(1)},${Y(a, lerp(ys[i - 1], ys[i], t)).toFixed(1)}`; } break; }
    d += `${i ? 'L' : 'M'}${X(a, xs[i]).toFixed(1)},${Y(a, ys[i]).toFixed(1)}`;
  }
  return d;
};
/** The shoreline: pale sand line at value 0, a darker band of water below, optional ticks. */
export const Shore: React.FC<{a: Ax; o?: number; water?: number; ticks?: number[]; tickY?: number; dp?: number; x1?: number}> = ({a, o = 1, water = 70, ticks = [], tickY, dp = 0, x1}) => {
  const xe = x1 ?? a.x1;
  return (
    <g opacity={o}>
      <rect x={a.x0 - 20} y={a.base} width={xe - a.x0 + 40} height={water} fill={rgba('#0c2a45', 0.55)} />
      <line x1={a.x0 - 20} y1={a.base} x2={xe + 20} y2={a.base} stroke="#d9cfb8" strokeWidth={4} strokeLinecap="round" />
      {ticks.map(t => (
        <g key={t}>
          <line x1={X(a, t)} y1={a.base} x2={X(a, t)} y2={a.base + 10} stroke={C.dim} strokeWidth={2.5} />
          <text x={X(a, t)} y={tickY ?? a.base + water + 32} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{t.toFixed(dp).replace('-', '−')}</text>
        </g>
      ))}
    </g>
  );
};
/** A lamp post at center m on the shoreline; lit 0..1 lights the head; flame scales the flame. */
export const Lamp: React.FC<{a: Ax; m: number; c?: string; lit?: number; flame?: number; h?: number; o?: number; rise?: number}> = ({a, m, c = LAMP, lit = 1, flame = 1, h = 46, o = 1, rise = 1}) => {
  const x = X(a, m), y = a.base, hh = h * rise;
  if (rise <= 0) return null;
  return (
    <g opacity={o}>
      <rect x={x - 3.5} y={y - hh} width={7} height={hh} rx={2} fill="#6b7180" />
      <rect x={x - 9} y={y - hh - 14} width={18} height={14} rx={4} fill={lit > 0 ? interpolateHex('#3a3f4b', LAMP, lit) : '#3a3f4b'} stroke="#2a2e36" strokeWidth={1.5} />
      {lit > 0 ? <>
        <circle cx={x} cy={y - hh - 7} r={22 * flame} fill={rgba(c, 0.22 * lit)} />
        <ellipse cx={x} cy={y - hh - 20 - 6 * flame} rx={4.5 * Math.max(0.3, flame)} ry={9 * flame} fill={LAMP} opacity={lit} />
      </> : null}
    </g>
  );
};
const interpolateHex = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, clamp01(t)));
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};
/** A lamp's pool of light: the bell h·exp(−(x−m)²/2s²) over the shore, filled softly in its colour. */
export const Pool: React.FC<{a: Ax; m: number; s: number; h?: number; c?: string; fill?: number; stroke?: number; o?: number; dash?: boolean; lo?: number; hi?: number}> = ({a, m, s, h = 1, c = C.blue, fill = 0.16, stroke = 3, o = 1, dash, lo, hi}) => {
  const L = lo ?? Math.max(a.lo, m - 4.2 * s), R = hi ?? Math.min(a.hi, m + 4.2 * s);
  const f = (x: number) => h * bell(x, m, s);
  return (
    <g opacity={o}>
      {fill > 0 ? <path d={apath(a, f, L, R, 120)} fill={rgba(c, fill)} /> : null}
      {stroke > 0 ? <path d={fpath(a, f, L, R, 120)} fill="none" stroke={c} strokeWidth={stroke} strokeDasharray={dash ? '10 8' : undefined} /> : null}
    </g>
  );
};
/** The probe: a ring on the shore at x with a dashed vertical up to y top. */
export const Probe: React.FC<{a: Ax; x: number; top: number; bottom?: number; o?: number; drop?: number; c?: string}> = ({a, x, top, bottom, o = 1, drop = 1, c = C.text}) => {
  const px = X(a, x), by = bottom ?? a.base;
  const ry = lerp(top - 40, by, drop);
  return (
    <g opacity={o}>
      <line x1={px} y1={top} x2={px} y2={lerp(top, by, drop)} stroke={rgba(c, 0.75)} strokeWidth={2.5} strokeDasharray="8 7" />
      <circle cx={px} cy={ry} r={12} fill={C.bg} stroke={c} strokeWidth={4} />
    </g>
  );
};
/** A dot where the probe meets a curve, and its reading. */
export const Read: React.FC<{x: number; y: number; v: string; c: string; o?: number; dx?: number; dy?: number; s?: number; a?: 'start' | 'end'}> = ({x, y, v, c, o = 1, dx = 16, dy = 9, s = 28, a = 'start'}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={7} fill={c} stroke={C.bg} strokeWidth={2} />
    <text x={x + (a === 'end' ? -dx : dx)} y={y + dy} fill={c} fontFamily={MONO} fontWeight={700} fontSize={s} textAnchor={a} paintOrder="stroke" stroke={C.bg} strokeWidth={6}>{v}</text>
  </g>
);

// ---------------------------------------------------------------- the rule card
export const RULE_PARTS = ['IF (', 'x_1 ≈ a', ' AND ', 'x_2 ≈ b', ') OR ', 'x_3 ≈ c', ' THEN ', 'y = 0.1'];
/** The rule card: hl lists the part indices underlined (with progress), prime rewrites a, b, c as a′, b′, c′. */
export const RuleCard: React.FC<{x: number; y: number; s?: number; hl?: Record<number, number>; glow?: Record<number, number>; prime?: number; o?: number; hideApprox?: number}> = ({x, y, s = 34, hl = {}, glow = {}, prime = 0, o = 1, hideApprox = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: `${s * 0.42}px ${s * 0.8}px`, borderRadius: 14, background: C.panel2, border: `2px solid ${rgba(C.gold, 0.55)}`, borderLeft: `8px solid ${C.gold}`, fontFamily: MONO, fontSize: s, fontWeight: 500, color: C.text, whiteSpace: 'nowrap', boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
    {RULE_PARTS.map((p, i) => {
      const u = hl[i] || 0, g = glow[i] || 0;
      let body: React.ReactNode[] = mx(p, 'r' + i);
      if (/≈ [abc]$/.test(p)) {
        const letter = p.slice(-1), head = p.slice(0, -4);
        body = [...mx(head, 'r' + i), <span key="ap" style={{opacity: 1 - hideApprox}}> ≈ </span>, <span key="l" style={{color: prime > 0 ? interpolateHex('#ebe7e0', C.gold, prime) : C.text}}>{letter}{prime > 0.5 ? '′' : ''}</span>];
      }
      return (
        <span key={i} style={{position: 'relative', color: C.text, background: g > 0 ? rgba(C.gold, 0.22 * g) : undefined, borderRadius: 6}}>
          {body}
          {u > 0 ? <span style={{position: 'absolute', left: 0, bottom: -6, height: 4, width: `${u * 100}%`, background: C.gold, borderRadius: 2}} /> : null}
        </span>
      );
    })}
  </div>
);

// ---------------------------------------------------------------- harbour lights (S0-2, S6-1)
export const Harbour: React.FC<{x: number; y: number; lit?: number; sc?: number; c?: string; o?: number}> = ({x, y, lit = 0, sc = 1, c = C.gold, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${sc})`} opacity={o}>
    {lit > 0 ? <circle cx={0} cy={-92} r={58} fill={rgba(c, 0.16 * lit)} /> : null}
    {lit > 0 ? <circle cx={0} cy={-92} r={30} fill={rgba(c, 0.22 * lit)} /> : null}
    <polygon points="-20,0 20,0 12,-74 -12,-74" fill="#4a505d" stroke="#2c3039" strokeWidth={2} />
    <rect x={-16} y={-104} width={32} height={30} rx={5} fill={lit > 0 ? interpolateHex('#3a3f4b', c, lit) : '#3a3f4b'} stroke="#2c3039" strokeWidth={2} />
    <polygon points="-20,-104 20,-104 0,-122" fill="#5b6170" />
    <rect x={-26} y={-2} width={52} height={8} rx={3} fill="#5b6170" />
  </g>
);

// ---------------------------------------------------------------- the beacon and its scale (S4-3, S5-2)
/** Beacon at (x, y) (base), with a vertical scale 0..0.3 at its right; level is the scale's reading; flash 0..1. */
export const Beacon: React.FC<{x: number; y: number; level: number; flash?: number; half?: boolean; mark?: number; over?: number; o?: number; H?: number}> = ({x, y, level, flash = 0, mark = 0.5, over = 0, o = 1, H = 300}) => {
  const sx = x + 110, sy = (v: number) => y - (v / 0.3) * H;
  return (
    <g opacity={o}>
      {flash > 0 ? <circle cx={x} cy={y - 120} r={30 + 70 * flash} fill={rgba(C.gold, 0.45 * flash)} /> : null}
      <polygon points={`${x - 26},${y} ${x + 26},${y} ${x + 15},${y - 96} ${x - 15},${y - 96}`} fill="#4a505d" stroke="#2c3039" strokeWidth={2} />
      <rect x={x - 21} y={y - 136} width={42} height={40} rx={6} fill={flash > 0 ? interpolateHex('#3a3f4b', C.gold, flash) : '#3a3f4b'} stroke="#2c3039" strokeWidth={2} />
      <polygon points={`${x - 26},${y - 136} ${x + 26},${y - 136} ${x},${y - 158}`} fill="#5b6170" />
      <text x={x} y={y + 40} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>y</text>
      {/* scale */}
      <line x1={sx} y1={y} x2={sx} y2={sy(0.3)} stroke={C.dim} strokeWidth={3} />
      {[0, 0.1, 0.2, 0.3].map(v => (
        <g key={v}>
          <line x1={sx - 8} y1={sy(v)} x2={sx + 8} y2={sy(v)} stroke={C.dim} strokeWidth={2.5} />
          <text x={sx + 18} y={sy(v) + 8} fill={C.dim} fontFamily={MONO} fontSize={24}>{v.toFixed(1)}</text>
        </g>
      ))}
      <rect x={sx - 14} y={sy(Math.min(level, 0.1))} width={28} height={sy(0) - sy(Math.min(level, 0.1))} rx={4} fill={rgba(C.gold, 0.75)} />
      {level > 0.1 ? <rect x={sx - 14} y={sy(level)} width={28} height={sy(0.1) - sy(level)} rx={4} fill={over > 0 ? interpolateHex(C.gold, C.rose, over) : rgba(C.gold, 0.75)} opacity={0.85} /> : null}
      <line x1={sx - 60} y1={sy(0.1)} x2={sx + 80} y2={sy(0.1)} stroke={rgba(C.text, mark)} strokeWidth={3} strokeDasharray="8 7" />
    </g>
  );
};

/** Brace (square bracket) under a span, opening upward. */
export const Brace: React.FC<{x1: number; x2: number; y: number; c?: string; o?: number; h?: number; up?: boolean}> = ({x1, x2, y, c = C.text, o = 1, h = 14, up}) => {
  const s = up ? -1 : 1;
  return <path d={`M${x1},${y - s * h} L${x1},${y} L${x2},${y} L${x2},${y - s * h}`} fill="none" stroke={c} strokeWidth={3} opacity={o} />;
};
export {interpolate, CL};
