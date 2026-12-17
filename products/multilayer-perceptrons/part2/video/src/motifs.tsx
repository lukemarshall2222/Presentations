// Errors Flow Backward: maths typesetting, the pipe schematic (taps, chambers, pipes, valves, flows),
// the exclusive-or square, the sin 6x panel, the update card, and plot helpers. Every number comes from data.json.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import DATA from './data.json';

export const D = DATA as any;
type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const sig = (a: number) => 1 / (1 + Math.exp(-a));
export const ease = (t: number) => Easing.bezier(0.2, 0.7, 0.2, 1)(cl01(t));
export const PIPE = C.pipe;

// ---------------------------------------------------------------- maths: real sub/superscripts, stacked fractions, colour
// '_h', '_hj', '_{1h}' set a subscript; '^t', '^{d}' a superscript; ᵀ ᵗ ᵈ become superscripts and ₀ ₁ ₂ subscripts.
// '\frac{a}{b}' stacks a fraction. '⟦r|…⟧' colours a run (b blue, v violet, g gold, c cyan, r rose, G green, s slate, d dim, t text).
const COL: Record<string, string> = {b: C.blue, v: C.violet, g: C.gold, c: C.cyan, r: C.rose, G: C.green, s: C.slate, d: C.dim, t: C.text};
const SUP: Record<string, string> = {'ᵀ': 'T', 'ᵗ': 't', 'ᵈ': 'd'};
const SUB: Record<string, string> = {'₀': '0', '₁': '1', '₂': '2', '₃': '3', 'ₖ': 'k', 'ᵢ': 'i'};
const subS: React.CSSProperties = {fontSize: '0.66em', verticalAlign: '-0.32em', lineHeight: 0};
const supS: React.CSSProperties = {fontSize: '0.66em', verticalAlign: '0.62em', lineHeight: 0};
const group = (s: string, i: number): [string, number] => {
  // s[i] is the char after _ or ^
  if (s[i] === '{') {
    let dep = 1, j = i + 1;
    while (j < s.length && dep) { if (s[j] === '{') dep++; else if (s[j] === '}') dep--; j++; }
    return [s.slice(i + 1, j - 1), j];
  }
  let j = i;
  while (j < s.length && /[A-Za-z0-9]/.test(s[j])) j++;
  if (j === i) j = i + 1;
  return [s.slice(i, j), j];
};
export const tex = (s: string, kp = 'k'): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let buf = '', i = 0, n = 0;
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  while (i < s.length) {
    const ch = s[i];
    if (s.startsWith('\\frac{', i)) {
      flush();
      const [a, j] = group(s, i + 5);
      const [b, j2] = group(s, j);
      out.push(<Frac key={kp + n++} a={tex(a, kp + n + 'a')} b={tex(b, kp + n + 'b')} />);
      i = j2; continue;
    }
    if (ch === '⟦') {
      flush();
      const bar = s.indexOf('|', i);
      let dep = 1, j = bar + 1;
      while (j < s.length && dep) { if (s[j] === '⟦') dep++; else if (s[j] === '⟧') dep--; j++; }
      const key = s.slice(i + 1, bar);
      out.push(<span key={kp + n++} style={{color: COL[key] || key}}>{tex(s.slice(bar + 1, j - 1), kp + n + 'c')}</span>);
      i = j; continue;
    }
    if ((ch === '_' || ch === '^') && i + 1 < s.length && s[i + 1] !== ' ') {
      flush();
      const [g, j] = group(s, i + 1);
      out.push(<span key={kp + n++} style={ch === '_' ? subS : supS}>{tex(g, kp + n + 's')}</span>);
      i = j; continue;
    }
    if (SUP[ch]) { flush(); out.push(<span key={kp + n++} style={supS}>{SUP[ch]}</span>); i++; continue; }
    if (SUB[ch]) {
      flush();
      let g = '';
      while (i < s.length && SUB[s[i]]) { g += SUB[s[i]]; i++; }
      out.push(<span key={kp + n++} style={subS}>{g}</span>);
      continue;
    }
    buf += ch; i++;
  }
  flush();
  return out;
};
export const Frac: React.FC<{a: React.ReactNode; b: React.ReactNode}> = ({a, b}) => (
  <span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.15em', fontSize: '0.86em', lineHeight: 1.05}}>
    <span style={{padding: '0 0.2em 0.08em'}}>{a}</span>
    <span style={{alignSelf: 'stretch', borderTop: '0.07em solid currentColor'}} />
    <span style={{padding: '0.08em 0.2em 0'}}>{b}</span>
  </span>
);
/** Inline maths in MONO (or FONT with sans). */
export const Mx: React.FC<{t: string; s?: number; c?: string; sans?: boolean; w?: number; style?: React.CSSProperties}> = ({t, s, c = C.text, sans, w = 500, style}) => (
  <span style={{fontFamily: sans ? FONT : MONO, fontSize: s, color: c, fontWeight: w, whiteSpace: 'nowrap', ...style}}>{tex(t)}</span>
);

/** A placed label that fades in on a key, and out on another. a: anchor l / c / r. t is parsed as maths. */
export const Lb: React.FC<{x: number; y: number; a?: 'l' | 'c' | 'r'; at?: K; d?: number; out?: K; od?: number; s?: number; c?: string; w?: number; mono?: boolean; o?: number; t?: string; width?: number; lh?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, a = 'l', at = 0, d = 0, out, od = 0, s = 30, c = C.text, w = 600, mono, o = 1, t, width, lh = 1.2, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const p = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10, od));
    if (p <= 0) return null;
    const tx = a === 'c' ? 'translateX(-50%)' : a === 'r' ? 'translateX(-100%)' : 'none';
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: tx, width, opacity: p * o, color: c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: lh, textAlign: a === 'c' ? 'center' : a === 'r' ? 'right' : 'left', ...style}}>
        {t !== undefined ? tex(t) : children}
      </div>
    );
  };
/** A static positioned text (no timing). */
export const Tx: React.FC<{x: number; y: number; a?: 'l' | 'c' | 'r'; s?: number; c?: string; w?: number; mono?: boolean; o?: number; t?: string; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, a = 'l', s = 30, c = C.text, w = 600, mono, o = 1, t, width, style, children}) => {
    if (o <= 0) return null;
    const tx = a === 'c' ? 'translateX(-50%)' : a === 'r' ? 'translateX(-100%)' : 'none';
    return <div style={{position: 'absolute', left: x, top: y, transform: tx, width, opacity: o, color: c, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, whiteSpace: width ? 'normal' : 'nowrap', lineHeight: 1.2, textAlign: a === 'c' ? 'center' : a === 'r' ? 'right' : 'left', ...style}}>{t !== undefined ? tex(t) : children}</div>;
  };
/** Corner badge: illustration / for example / one simulation. */
export const Badge: React.FC<{x: number; y: number; t?: string; o?: number; a?: 'l' | 'r'}> = ({x, y, t = 'illustration', o = 1, a = 'l'}) => (
  o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, transform: a === 'r' ? 'translateX(-100%)' : undefined, opacity: o, fontFamily: FONT, fontSize: 22, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.55)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>
);
/** A boxed card placed absolutely, fading in on a key. */
export const Panel: React.FC<{x: number; y: number; w: number; h?: number; c?: string; at?: K; d?: number; out?: K; o?: number; pad?: string | number; soft?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, h, c = C.gold, at = 0, d = 0, out, o = 1, pad = '18px 26px', soft, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const s = S.sp(at, d);
    const p = Math.min(1, s * 1.6) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
    if (p <= 0) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: pad, borderRadius: 18, opacity: p, transform: `translateY(${(1 - s) * 24}px)`,
        background: soft ? rgba(c, 0.09) : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.6)}`, borderLeft: `8px solid ${c}`, color: C.text, fontFamily: FONT, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', ...style}}>
        {children}
      </div>
    );
  };

// ---------------------------------------------------------------- the pipe schematic (recurring element 1)
export type Pt = [number, number];
export const along = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Shorten a segment by r1 at a and r2 at b. */
export const trim = (a: Pt, b: Pt, r1: number, r2: number): [Pt, Pt] => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
  return [[a[0] + ux * r1, a[1] + uy * r1], [b[0] - ux * r2, b[1] - uy * r2]];
};
/** A pipe: a clean double-line schematic (outer wall, dark bore). p draws it on; tint colours the walls. */
export const Pipe: React.FC<{a: Pt; b: Pt; p?: number; o?: number; w?: number; tint?: string; bore?: string}> = ({a, b, p = 1, o = 1, w = 16, tint, bore}) => {
  if (p <= 0 || o <= 0) return null;
  const e = along(a, b, p);
  return (
    <g opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={tint || PIPE} strokeWidth={w} strokeLinecap="butt" />
      <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={bore || C.bg} strokeWidth={w - 6} strokeLinecap="butt" />
    </g>
  );
};
/** Water in a pipe's bore from fraction t0 to t1 (forward cyan, backward rose). */
export const Water: React.FC<{a: Pt; b: Pt; t0: number; t1: number; c?: string; w?: number; o?: number}> = ({a, b, t0, t1, c = C.cyan, w = 9, o = 1}) => {
  const u0 = cl01(Math.min(t0, t1)), u1 = cl01(Math.max(t0, t1));
  if (u1 - u0 <= 0.001 || o <= 0) return null;
  const p = along(a, b, u0), q = along(a, b, u1);
  return <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />;
};
/** A slug of water travelling a pipe: head at fraction h (0..1+len), a tail len behind. dir 1 forward a→b, -1 backward. */
export const Slug: React.FC<{a: Pt; b: Pt; h: number; len?: number; c?: string; w?: number; o?: number}> = ({a, b, h, len = 0.35, c = C.cyan, w = 9, o = 1}) =>
  <Water a={a} b={b} t0={h - len} t1={h} c={c} w={w} o={o} />;
/** A gold valve on the pipe a→b at fraction t: a bow-tie body and a handle; open 0 = shut (handle across the pipe), 1 = fully open (along it). */
export const Valve: React.FC<{a: Pt; b: Pt; t?: number; open?: number; o?: number; r?: number; c?: string}> = ({a, b, t = 0.5, open = 1, o = 1, r = 13, c = C.gold}) => {
  if (o <= 0) return null;
  const [x, y] = along(a, b, t);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  const h = ang - 90 + 90 * cl01(open);
  return (
    <g opacity={o} transform={`translate(${x},${y})`}>
      <g transform={`rotate(${ang})`}>
        <polygon points={`${-r},${-r * 0.85} 0,0 ${-r},${r * 0.85}`} fill={c} />
        <polygon points={`${r},${-r * 0.85} 0,0 ${r},${r * 0.85}`} fill={c} />
      </g>
      <g transform={`rotate(${h})`}>
        <line x1={0} y1={0} x2={0} y2={-r * 2.1} stroke={c} strokeWidth={4} strokeLinecap="round" transform="rotate(90)" />
        <circle cx={r * 2.1} cy={0} r={4.5} fill={c} />
      </g>
      <circle r={5} fill={C.bg} stroke={c} strokeWidth={2.5} />
    </g>
  );
};
/** A round chamber (hidden unit or output): violet wall, fill level 0 hollow .. 1 solid. */
export const Chamber: React.FC<{x: number; y: number; r?: number; fill?: number; c?: string; o?: number; ring?: string; sc?: number}> = ({x, y, r = 34, fill = 0, c = C.violet, o = 1, ring, sc = 1}) => {
  if (o <= 0) return null;
  return (
    <g opacity={o} transform={`translate(${x},${y}) scale(${sc})`}>
      <circle r={r} fill={C.bg} stroke={c} strokeWidth={5} />
      {fill > 0 ? <circle r={r - 6} fill={c} opacity={0.15 + 0.85 * cl01(fill)} /> : null}
      {ring ? <circle r={r + 9} fill="none" stroke={ring} strokeWidth={4} /> : null}
    </g>
  );
};
/** A blue inlet tap: a short spout with a T handle; open lights the bore. */
export const Tap: React.FC<{x: number; y: number; open?: number; c?: string; o?: number; s?: number}> = ({x, y, open = 0, c = C.blue, o = 1, s = 1}) => {
  if (o <= 0) return null;
  return (
    <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-30} y={-18} width={52} height={36} rx={8} fill={C.bg} stroke={c} strokeWidth={5} />
      <rect x={-24} y={-12} width={40} height={24} rx={5} fill={c} opacity={0.15 + 0.85 * cl01(open)} />
      <line x1={-4} y1={-18} x2={-4} y2={-34} stroke={c} strokeWidth={5} />
      <line x1={-18} y1={-36} x2={10} y2={-36} stroke={c} strokeWidth={6} strokeLinecap="round" transform={`rotate(${90 * cl01(open)} -4 -36)`} />
    </g>
  );
};
/** The slate constant unit +1: a square chamber. */
export const Konst: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 26}) => (
  o <= 0 ? null : <g opacity={o}><rect x={x - s} y={y - s} width={2 * s} height={2 * s} rx={8} fill={C.bg} stroke={C.slate} strokeWidth={4} /><text x={x} y={y + 10} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={28}>+1</text></g>
);
/** A reducer fitting (the sigmoid) seated on a chamber's top: a tapered collar. */
export const Reducer: React.FC<{x: number; y: number; c?: string; o?: number; rot?: number}> = ({x, y, c = C.cyan, o = 1, rot = 0}) => (
  o <= 0 ? null : <g opacity={o} transform={`translate(${x},${y}) rotate(${rot})`}>
    <polygon points="-24,0 24,0 14,-22 -14,-22" fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-10,-6 C-3,-6 -3,-17 10,-17" fill="none" stroke={c} strokeWidth={3} />
  </g>
);

// ---------------------------------------------------------------- the exclusive-or square (recurring element 2)
export type Sq = {x: number; y: number; s: number};
/** unit coords (0..1, y up) to screen */
export const sq = (q: Sq, u: number, v: number): Pt => [q.x + u * q.s, q.y + q.s - v * q.s];
export const XOR_PTS: [number, number, number][] = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
export const XorSq: React.FC<{q: Sq; o?: number; xl?: string; yl?: string; pts?: boolean; ptO?: (i: number) => number; r?: number; labels?: boolean}> = ({q, o = 1, xl = 'x₁', yl = 'x₂', pts = true, ptO, r = 15, labels = true}) => {
  if (o <= 0) return null;
  const [x0, y0] = sq(q, 0, 0), [x1, y1] = sq(q, 1, 1);
  return (
    <g opacity={o}>
      <rect x={x0} y={y1} width={x1 - x0} height={y0 - y1} fill={rgba(C.panel2, 0.6)} stroke={C.line} strokeWidth={3} />
      {pts ? XOR_PTS.map(([u, v, c], i) => {
        const [px, py] = sq(q, u, v);
        const po = ptO ? ptO(i) : 1;
        return po > 0 ? <circle key={i} cx={px} cy={py} r={r} fill={c ? C.green : C.bg} stroke={c ? C.green : C.paper} strokeWidth={4} opacity={po} /> : null;
      }) : null}
    </g>
  );
};
/** HTML corner labels for an XOR square: the four coordinates and axis names. */
export const XorLabels: React.FC<{q: Sq; o?: number; s?: number; axes?: [string, string]}> = ({q, o = 1, s = 24, axes = ['x₁', 'x₂']}) => {
  if (o <= 0) return null;
  const [x0, y0] = sq(q, 0, 0), [x1, y1] = sq(q, 1, 1);
  return (
    <>
      <Tx x={x0} y={y0 + 22} a="c" s={s} c={C.dim} mono o={o}>0</Tx>
      <Tx x={x1} y={y0 + 22} a="c" s={s} c={C.dim} mono o={o}>1</Tx>
      <Tx x={x0 - 28} y={y0 - 16} a="r" s={s} c={C.dim} mono o={o}>0</Tx>
      <Tx x={x0 - 28} y={y1 - 16} a="r" s={s} c={C.dim} mono o={o}>1</Tx>
      <Tx x={(x0 + x1) / 2} y={y0 + 22} a="c" s={s + 2} c={C.blue} mono o={o} t={axes[0]} />
      <Tx x={x0 - 30} y={(y0 + y1) / 2 - 18} a="r" s={s + 2} c={C.blue} mono o={o} t={axes[1]} />
    </>
  );
};
/** The line w0 + w1 u + w2 v = 0 clipped to the unit square, as screen points (or null). */
export const clipLine = (w: [number, number, number]): [number, number][] | null => {
  const pts: [number, number][] = [];
  if (Math.abs(w[2]) > 1e-9) for (const u of [0, 1]) { const v = -(w[0] + w[1] * u) / w[2]; if (v >= -1e-9 && v <= 1 + 1e-9) pts.push([u, v]); }
  if (Math.abs(w[1]) > 1e-9) for (const v of [0, 1]) { const u = -(w[0] + w[2] * v) / w[1]; if (u > 1e-9 && u < 1 - 1e-9) pts.push([u, v]); }
  return pts.length >= 2 ? pts.slice(0, 2) : null;
};

// ---------------------------------------------------------------- plots
export type Pl = {x: number; y: number; w: number; h: number; x0: number; x1: number; y0: number; y1: number};
export const px = (p: Pl, v: number) => p.x + ((v - p.x0) / (p.x1 - p.x0)) * p.w;
export const py = (p: Pl, v: number) => p.y + p.h - ((v - p.y0) / (p.y1 - p.y0)) * p.h;
export const path = (p: Pl, xs: number[], ys: number[], upto = 1) => {
  const n = Math.max(2, Math.round(xs.length * cl01(upto)));
  let d = '';
  for (let i = 0; i < Math.min(n, xs.length); i++) d += `${i ? 'L' : 'M'}${px(p, xs[i]).toFixed(1)},${py(p, ys[i]).toFixed(1)}`;
  return d;
};
export const fpath = (p: Pl, f: (x: number) => number, a = p.x0, b = p.x1, n = 200, upto = 1) => {
  const xs: number[] = [], ys: number[] = [];
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; xs.push(x); ys.push(f(x)); }
  return path(p, xs, ys, upto);
};
/** Axes for a plot: a baseline at y = base (default y0) and the left axis, with arrowheads. */
export const Axes: React.FC<{p: Pl; o?: number; base?: number; left?: number}> = ({p, o = 1, base, left}) => {
  if (o <= 0) return null;
  const by = py(p, base ?? p.y0), lx = left === undefined ? p.x : px(p, left);
  return (
    <g opacity={o}>
      <line x1={p.x - 6} y1={by} x2={p.x + p.w + 16} y2={by} stroke={C.dim} strokeWidth={3} />
      <polygon points={`${p.x + p.w + 30},${by} ${p.x + p.w + 14},${by - 8} ${p.x + p.w + 14},${by + 8}`} fill={C.dim} />
      <line x1={lx} y1={p.y + p.h + 6} x2={lx} y2={p.y - 16} stroke={C.dim} strokeWidth={3} />
      <polygon points={`${lx},${p.y - 30} ${lx - 8},${p.y - 14} ${lx + 8},${p.y - 14}`} fill={C.dim} />
    </g>
  );
};
/** The sin 6x panel (recurring element 3): x −0.5..0.5, the dashed sin 6x, the twenty training points. */
export const SIN = D.sin;
export const SinPanel: React.FC<{p: Pl; o?: number; ptsO?: number; dashO?: number; pts?: boolean; r?: number}> = ({p, o = 1, ptsO = 1, dashO = 1, pts = true, r = 9}) => {
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      <rect x={p.x} y={p.y} width={p.w} height={p.h} fill={rgba(C.panel, 0.55)} stroke={C.line} strokeWidth={2} rx={6} />
      <line x1={p.x} y1={py(p, 0)} x2={p.x + p.w} y2={py(p, 0)} stroke={rgba(C.dim, 0.35)} strokeWidth={2} />
      <line x1={px(p, 0)} y1={p.y} x2={px(p, 0)} y2={p.y + p.h} stroke={rgba(C.dim, 0.25)} strokeWidth={2} />
      <path d={path(p, SIN.grid, SIN.f)} fill="none" stroke={rgba(C.paper, 0.45)} strokeWidth={3} strokeDasharray="10 9" opacity={dashO} />
      {pts && ptsO > 0 ? SIN.xt.map((x: number, i: number) => <circle key={i} cx={px(p, x)} cy={py(p, SIN.rt[i])} r={r} fill={C.blue} stroke={C.bg} strokeWidth={2} opacity={ptsO} />) : null}
    </g>
  );
};
/** Tick labels for the sin panel (HTML). */
export const SinTicks: React.FC<{p: Pl; o?: number; s?: number}> = ({p, o = 1, s = 24}) => (
  o <= 0 ? null : <>
    {[-0.5, 0, 0.5].map(v => <Tx key={v} x={px(p, v)} y={p.y + p.h + 10} a="c" s={s} c={C.dim} mono o={o}>{v === 0 ? '0' : v.toFixed(1).replace('-', '−')}</Tx>)}
    {[-1, 1].map(v => <Tx key={v} x={p.x - 12} y={py(p, v) - 15} a="r" s={s} c={C.dim} mono o={o}>{v < 0 ? '−1' : '1'}</Tx>)}
    <Tx x={p.x + p.w + 14} y={py(p, 0) - 16} s={s + 2} c={C.dim} mono o={o}>x</Tx>
  </>
);

// ---------------------------------------------------------------- the update card (recurring element 4)
/** A green card: the update formula on top, then three slots learning factor · error received · input. */
export const UCard: React.FC<{x: number; y: number; w: number; f?: string; fs?: number; slots?: [React.ReactNode, React.ReactNode, React.ReactNode]; slotO?: [number, number, number]; o?: number; c?: string; labels?: [string, string, string]; ls?: number; emptyErr?: boolean; title?: string; hl?: number}> =
  ({x, y, w, f, fs = 34, slots, slotO = [1, 1, 1], o = 1, c = C.green, labels = ['learning factor', 'error received', 'input'], ls = 24, emptyErr, title, hl = -1}) => {
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '16px 22px 18px', borderRadius: 18, opacity: o, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.6)}`, borderTop: `6px solid ${c}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', fontFamily: FONT, color: C.text}}>
        {title ? <div style={{fontSize: 24, fontWeight: 700, color: c, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8}}>{title}</div> : null}
        {f ? <div style={{fontFamily: MONO, fontSize: fs, color: C.text, whiteSpace: 'nowrap', marginBottom: 14}}>{tex(f)}</div> : null}
        <div style={{display: 'flex', gap: 14}}>
          {labels.map((l, i) => (
            <div key={i} style={{flex: 1, borderRadius: 12, border: `2px ${i === 1 && emptyErr ? 'dashed' : 'solid'} ${rgba(i === hl ? C.gold : c, i === hl ? 0.9 : 0.45)}`, background: rgba(i === hl ? C.gold : c, 0.07), padding: '8px 12px', minHeight: 84, boxSizing: 'border-box'}}>
              <div style={{fontSize: ls, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{l}</div>
              <div style={{fontFamily: MONO, fontSize: 30, color: C.text, marginTop: 4, opacity: slotO[i], whiteSpace: 'nowrap'}}>{slots ? slots[i] : null}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

// ---------------------------------------------------------------- small helpers
/** Progress of a window [k0, k0+dur) as 0..1, eased. */
export const useP = () => {
  const S = useS();
  return (k: K, dur = 18, d = 0) => S.ease(k, dur, d);
};
/** Interpolate along a list of points (polyline) by fraction t. */
export const onPoly = (pts: Pt[], t: number): Pt => {
  const L: number[] = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const T = L[L.length - 1] * cl01(t);
  for (let i = 1; i < pts.length; i++) if (T <= L[i]) { const u = (T - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return along(pts[i - 1], pts[i], u); }
  return pts[pts.length - 1];
};
export const ip = (f: number, a: number[], b: number[]) => interpolate(f, a, b, CL);
