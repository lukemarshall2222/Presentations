// Part 10's world: an open-air lido. Each idea has one prop at the pool (the wristband basket, the water slide, the
// lane-plan board on its hook, the chain of rubber rings, the high-board ladder, the lockers and terrace, the pace clock
// with its number card). Swimmers are small coloured caps; cream is main, orange and blue are threads A and B.
import React from 'react';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
import {monoStack} from './palette';
import {TH, Illus} from './series';

export {C, FONT, MONO, rgba, useS, monoStack, Illus};
export type K = string | number;
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number) => cl01((p - a) / (b - a));
export const sm = (v: number) => { const x = cl01(v); return x * x * (3 - 2 * x); };
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/** The lido's colours (outline palette). */
export const L = {
  deep: '#2f8fa3', shallow: '#7cc6cf', tile: '#e8eef0', grout: '#b9c6ca', ropeR: '#d9534f', ropeW: '#f4f1ea',
  concrete: '#c9c2b4', concreteD: '#9b9486', iron: '#3f5a63', ironL: '#5f7c86', coral: '#ff8a7a', card: '#f4f1ea',
  ink: '#22262d', skin: '#d9a77f', skinD: '#b9845e', night: '#141a22',
};
/** Thread colours for caps. */
export const CAP = {main: TH.main, A: TH.A, B: TH.B, other: TH.C, other2: TH.D};
/** Orderings (as in the rest of the series). */
export const O = {rlx: '#9aa3b5', rel: '#ffbf5e', acq: '#5fd99a'};
export const MEAS = 'measured on one ARM64 laptop, rustc 1.98.1';

/** The frame with every pause countdown taken out, for continuous motion that must hold still during a pause. */
export const calmF = (S: {f: number; fps: number; gaps: {at: number; d: number}[]}) =>
  S.gaps.reduce((f, g) => { const g0 = Math.round((g.at + 0.2) * S.fps), g1 = g0 + Math.round(g.d * S.fps); return f - Math.max(0, Math.min(S.f, g1) - g0); }, S.f);

// ------------------------------------------------------------------ SVG and HTML basics
export const Sv: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; f?: string; i?: boolean; o?: number; ls?: number; rot?: number; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, a = 'middle', f = FONT, i, o = 1, ls, rot, children}) => (
    <text x={x} y={y} fontFamily={f} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontStyle={i ? 'italic' : undefined} opacity={o} letterSpacing={ls} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
  );
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string; fill?: string}> = ({d, p, c, w = 5, o = 1, dash, fill = 'none'}) =>
  p <= 0 ? null : <path d={d} pathLength={1000} fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash ?? '1000 1000'} strokeDashoffset={dash ? 0 : 1000 * (1 - Math.min(1, p))} />;
export const Lbl: React.FC<{x: number; y: number; w?: number; s?: number; c?: string; wt?: number; o?: number; center?: boolean; right?: boolean; mono?: boolean; i?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s = 30, c = C.text, wt = 600, o = 1, center, right, mono, i, style, children}) => o <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: mono ? monoStack(MONO) : FONT, fontSize: s, fontWeight: wt, color: c, opacity: o, lineHeight: 1.25,
      textAlign: center ? 'center' : right ? 'right' : undefined, fontStyle: i ? 'italic' : undefined, ...style}}>{children}</div>
  );
/** Inline code in running text. */
export const Cd: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: monoStack(MONO), color: c, fontSize: '0.92em'}}>{children}</span>;

/** A row of short facts that appear one per cue. */
export const Facts: React.FC<{x: number; y: number; w: number; rows: {t: React.ReactNode; at: K; d?: number; c?: string}[]; s?: number; gap?: number; dot?: string}> = ({x, y, w, rows, s = 32, gap = 18, dot = C.gold}) => {
  const S = useS();
  return <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap}}>
    {rows.map((r, i) => {
      if (!S.on(r.at, r.d ?? 0)) return <div key={i} style={{height: s * 1.3, visibility: 'hidden'}} />;
      const p = S.sp(r.at, r.d ?? 0);
      return <div key={i} style={{display: 'flex', gap: 16, alignItems: 'baseline', opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 30}px)`}}>
        <div style={{width: 14, height: 14, borderRadius: 7, background: r.c ?? dot, flex: 'none', transform: 'translateY(-4px)'}} />
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.25}}>{r.t}</div>
      </div>;
    })}
  </div>;
};

// ------------------------------------------------------------------ the lido
/** Night-blue open-air backdrop: a sky band, a far hedge, a soft glow. */
export const Sky: React.FC<{o?: number; glow?: [number, number]}> = ({o = 1, glow = [50, 30]}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, overflow: 'hidden', background: `linear-gradient(180deg, #17222d 0%, #16202a 45%, ${C.bg} 100%)`}}>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1100px 700px at ${glow[0]}% ${glow[1]}%, rgba(124,198,207,0.10), transparent 70%)`}} />
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
  </div>
);

/** SVG defs a scene needs once: tile pattern, water gradient, cap shading. `id` keeps them unique per scene. */
export const LidoDefs: React.FC<{id: string; tile?: number}> = ({id, tile = 40}) => <defs>
  <pattern id={`${id}-tile`} width={tile} height={tile} patternUnits="userSpaceOnUse">
    <rect width={tile} height={tile} fill={L.tile} />
    <path d={`M0,0.5 H${tile} M0.5,0 V${tile}`} stroke={L.grout} strokeWidth={2} />
  </pattern>
  <pattern id={`${id}-tileD`} width={tile} height={tile} patternUnits="userSpaceOnUse">
    <rect width={tile} height={tile} fill="#cfe1e4" />
    <path d={`M0,0.5 H${tile} M0.5,0 V${tile}`} stroke="#a9c0c5" strokeWidth={2} />
  </pattern>
  <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor={L.shallow} /><stop offset="1" stopColor={L.deep} />
  </linearGradient>
  <linearGradient id={`${id}-waterH`} x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor={L.shallow} /><stop offset="1" stopColor={L.deep} />
  </linearGradient>
  <linearGradient id={`${id}-conc`} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#7d786e" /><stop offset="1" stopColor="#5b574f" />
  </linearGradient>
  <radialGradient id={`${id}-shine`} cx="0.35" cy="0.3" r="0.7">
    <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" />
  </radialGradient>
</defs>;

/** Water in a rectangle, with slow ripple lines drawn from the frame (pass a frozen t during pauses). */
export const Water: React.FC<{id: string; x: number; y: number; w: number; h: number; t: number; horiz?: boolean; rx?: number; o?: number}> = ({id, x, y, w, h, t, horiz, rx = 0, o = 1}) => {
  const n = Math.max(3, Math.round(h / 46));
  return <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={`url(#${id}-${horiz ? 'waterH' : 'water'})`} />
    <clipPath id={`${id}-wclip-${x}-${y}`}><rect x={x} y={y} width={w} height={h} rx={rx} /></clipPath>
    <g clipPath={`url(#${id}-wclip-${x}-${y})`}>
      {Array.from({length: n}, (_, i) => {
        const yy = y + ((i + 0.5) / n) * h;
        const ph = t * 0.05 + i * 1.7;
        let d = `M${x - 20},${yy}`;
        for (let k = 0; k <= 16; k++) { const xx = x - 20 + (k / 16) * (w + 40); d += ` L${xx.toFixed(1)},${(yy + Math.sin(ph + k * 0.9) * 4).toFixed(1)}`; }
        return <path key={i} d={d} stroke="#ffffff" strokeOpacity={0.16} strokeWidth={3} fill="none" strokeDasharray="60 90" strokeDashoffset={-t * 1.2 - i * 37} />;
      })}
    </g>
  </g>;
};

/** A tiled poolside edge (coping) along a rectangle's top. */
export const Coping: React.FC<{x: number; y: number; w: number; h?: number}> = ({x, y, w, h = 26}) => <g>
  <rect x={x} y={y} width={w} height={h} rx={6} fill="#e9e3d6" />
  <rect x={x} y={y + h - 6} width={w} height={6} fill="#b8b1a3" />
  {Array.from({length: Math.floor(w / 60)}, (_, i) => <line key={i} x1={x + (i + 1) * 60} x2={x + (i + 1) * 60} y1={y + 2} y2={y + h - 6} stroke="#cfc7b7" strokeWidth={2} />)}
</g>;

/** A swimmer standing (side view): a cap over a face, and a body suggested by one stroke. */
export const Cap: React.FC<{x: number; y: number; c: string; s?: number; o?: number; body?: boolean; arm?: number; flip?: boolean}> = ({x, y, c, s = 1, o = 1, body = true, arm, flip}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
    {body ? <path d="M0,24 C-2,60 -4,96 -6,132 M-6,132 L-20,190 M-6,132 L10,190 M0,40 Q-26,70 -30,104" stroke={rgba(c, 0.95)} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
    {body && arm !== undefined ? <path d={`M0,40 Q${18 + 10 * Math.cos(arm)},${56 - 30 * Math.sin(arm)} ${26 + 22 * Math.cos(arm)},${44 - 50 * Math.sin(arm)}`} stroke={rgba(c, 0.95)} strokeWidth={9} fill="none" strokeLinecap="round" /> : null}
    <circle cx={0} cy={4} r={21} fill={L.skin} />
    <path d="M-23,6 A23,24 0 0 1 23,6 Q0,0 -23,6Z" fill={c} />
    <ellipse cx={-8} cy={-9} rx={8} ry={5} fill="#ffffff" opacity={0.35} />
    <rect x={-16} y={4} width={32} height={6} rx={3} fill="#22303a" opacity={0.8} />
  </g>
);
/** A swimmer's cap seen bobbing in the water (side view): cap, a little face, ripple rings. */
export const CapSwim: React.FC<{x: number; y: number; c: string; s?: number; o?: number; t?: number}> = ({x, y, c, s = 1, o = 1, t = 0}) => (
  <g transform={`translate(${x},${y + Math.sin(t * 0.12) * 3}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={16} rx={44 + Math.sin(t * 0.1) * 3} ry={8} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={3} />
    <circle cx={0} cy={4} r={20} fill={L.skin} />
    <path d="M-22,6 A22,23 0 0 1 22,6 Q0,0 -22,6Z" fill={c} />
    <ellipse cx={-8} cy={-8} rx={7} ry={4} fill="#ffffff" opacity={0.35} />
    <rect x={-15} y={4} width={30} height={6} rx={3} fill="#22303a" opacity={0.8} />
    <rect x={-30} y={14} width={60} height={14} fill={L.deep} opacity={0.7} />
  </g>
);
/** A cap seen from above (top-down scenes). */
export const CapTop: React.FC<{x: number; y: number; c: string; r?: number; o?: number; a?: number}> = ({x, y, c, r = 20, o = 1, a = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${a})`} opacity={o}>
    <ellipse cx={0} cy={r * 0.15} rx={r * 1.9} ry={r * 0.55} fill={rgba(c, 0.35)} />
    <circle r={r} fill={c} stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
    <ellipse cx={-r * 0.3} cy={-r * 0.35} rx={r * 0.35} ry={r * 0.22} fill="#ffffff" opacity={0.4} />
  </g>
);

// ------------------------------------------------------------------ the pace clock and its number card
/** The pace clock: a big white dial marked 0 to 60, a red sweep hand (angle in degrees, 0 at the top), coral notches cut
    into the rim at the given angles. Drawn centred on (x, y). */
export const PaceClock: React.FC<{x: number; y: number; r: number; hand: number; notches?: number[]; o?: number; post?: boolean; postTo?: number; id: string; second?: number}> = ({x, y, r, hand, notches = [], o = 1, post = true, postTo = 1010, id, second}) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={`${id}-dial`} cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dfe4e6" /></radialGradient>
    </defs>
    {post ? <>
      <rect x={x - r * 0.08} y={y + r * 0.9} width={r * 0.16} height={Math.max(0, postTo - y - r * 0.9)} fill={L.iron} />
      <rect x={x - r * 0.08} y={y + r * 0.9} width={r * 0.05} height={Math.max(0, postTo - y - r * 0.9)} fill={L.ironL} />
    </> : null}
    <circle cx={x + r * 0.05} cy={y + r * 0.07} r={r * 1.08} fill="rgba(0,0,0,0.35)" />
    <circle cx={x} cy={y} r={r * 1.08} fill={L.iron} />
    <circle cx={x} cy={y} r={r * 1.08} fill="none" stroke={L.ironL} strokeWidth={r * 0.03} />
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-dial)`} />
    {Array.from({length: 60}, (_, i) => {
      const a = (i / 60) * 2 * Math.PI, big = i % 5 === 0;
      const r0 = r * (big ? 0.84 : 0.9), r1 = r * 0.96;
      return <line key={i} x1={x + Math.sin(a) * r0} y1={y - Math.cos(a) * r0} x2={x + Math.sin(a) * r1} y2={y - Math.cos(a) * r1} stroke={L.ink} strokeWidth={big ? r * 0.025 : r * 0.01} />;
    })}
    {Array.from({length: 12}, (_, i) => {
      const a = (i / 12) * 2 * Math.PI, rr = r * 0.7, n = i === 0 ? 60 : i * 5;
      return <text key={i} x={x + Math.sin(a) * rr} y={y - Math.cos(a) * rr + r * 0.06} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={Math.max(24, r * 0.15)} fill={L.ink}>{n}</text>;
    })}
    {notches.map((a, i) => {
      const t = (a * Math.PI) / 180, w = 0.045;
      const p = (rr: number, d: number) => `${x + Math.sin(t + d) * rr},${y - Math.cos(t + d) * rr}`;
      return <polygon key={i} points={`${p(r * 1.07, -w)} ${p(r * 1.07, w)} ${p(r * 0.9, 0)}`} fill={L.coral} stroke="#c4482f" strokeWidth={2} />;
    })}
    {second !== undefined ? <line x1={x} y1={y} x2={x + Math.sin((second * Math.PI) / 180) * r * 0.55} y2={y - Math.cos((second * Math.PI) / 180) * r * 0.55} stroke={L.ink} strokeWidth={r * 0.04} strokeLinecap="round" /> : null}
    <g transform={`rotate(${hand} ${x} ${y})`}>
      <line x1={x} y1={y + r * 0.18} x2={x} y2={y - r * 0.86} stroke="#d9382f" strokeWidth={r * 0.035} strokeLinecap="round" />
      <circle cx={x} cy={y + r * 0.14} r={r * 0.05} fill="#d9382f" />
    </g>
    <circle cx={x} cy={y} r={r * 0.06} fill={L.ink} />
    <circle cx={x} cy={y} r={r * 0.025} fill="#d9382f" />
  </g>
);

/** The sequence counter's number card: white for even, coral for odd. `prev` and `flip` (0..1) turn it over. */
export const NumCard: React.FC<{x: number; y: number; n: number; prev?: number; flip?: number; w?: number; o?: number; string?: boolean; label?: string}> = ({x, y, n, prev, flip = 1, w = 120, o = 1, string = true, label}) => {
  const h = w * 1.3;
  const showN = flip >= 0.5 || prev === undefined ? n : prev;
  const sy = prev === undefined ? 1 : Math.abs(Math.cos(Math.PI * cl01(flip)));
  const odd = showN % 2 === 1;
  return <g opacity={o}>
    {string ? <><line x1={x + w / 2} y1={y - 46} x2={x + w * 0.2} y2={y + 6} stroke="#c7c0b2" strokeWidth={3} /><line x1={x + w / 2} y1={y - 46} x2={x + w * 0.8} y2={y + 6} stroke="#c7c0b2" strokeWidth={3} /><circle cx={x + w / 2} cy={y - 48} r={6} fill={L.ironL} /></> : null}
    <g transform={`translate(0,${y + h / 2}) scale(1,${Math.max(0.03, sy)}) translate(0,${-(y + h / 2)})`}>
      <rect x={x + 4} y={y + 8} width={w} height={h} rx={10} fill="rgba(0,0,0,0.35)" />
      <rect x={x} y={y} width={w} height={h} rx={10} fill={odd ? L.coral : L.card} stroke={odd ? '#c4482f' : '#bdb6a8'} strokeWidth={3} />
      <circle cx={x + w * 0.2} cy={y + 10} r={5} fill="#8b8477" /><circle cx={x + w * 0.8} cy={y + 10} r={5} fill="#8b8477" />
      <text x={x + w / 2} y={y + h * 0.7} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={w * (String(showN).length > 1 ? 0.62 : 0.78)} fill={L.ink}>{showN}</text>
    </g>
    {label ? <text x={x + w / 2} y={y + h + 40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>{label}</text> : null}
  </g>;
};

/** A tick or a cross in a circle. */
export const Mark: React.FC<{x: number; y: number; ok: boolean; p?: number; r?: number}> = ({x, y, ok, p = 1, r = 30}) => p <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${0.6 + 0.4 * p})`} opacity={cl01(p * 1.5)}>
    <circle r={r} fill={rgba(ok ? C.green : C.red, 0.18)} stroke={ok ? C.green : C.red} strokeWidth={4} />
    {ok ? <path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.35}`} stroke={C.green} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      : <path d={`M${-r * 0.35},${-r * 0.35} L${r * 0.35},${r * 0.35} M${r * 0.35},${-r * 0.35} L${-r * 0.35},${r * 0.35}`} stroke={C.red} strokeWidth={6} strokeLinecap="round" />}
  </g>
);

/** The *example* tag that every listing carries (the source has no code of its own). */
export const Ex: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; t?: string}> = ({x, y, at, d, out, t = 'example'}) => <Illus x={x} y={y} t={t} at={at} d={d} out={out} />;

/** Interpolate along keyframes [[frame, value], ...] (clamped). */
export const keys = (f: number, k: [number, number][]) => interpolate(f, k.map(a => a[0]), k.map(a => a[1]), CL);
