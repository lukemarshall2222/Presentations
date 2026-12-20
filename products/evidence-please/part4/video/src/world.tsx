// Written for You's world: the orienteering course on a map, and the adapter (the lilac clip a coercion snaps on).
// Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {monoStack} from './palette';
import {paintLean, fixW} from './lean';

export const mono = monoStack(MONO);
export const NEVER = 1e6;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
/** A value that travels through [frame, value] knots with eased moves. */
export const path = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
/** a spring that overshoots once and settles (0 → 1), from a frame count */
export const settle = (t: number) => { const x = Math.max(0, t); return x >= 1 ? 1 : 1 - Math.cos(x * Math.PI * 2.5) * Math.exp(-x * 5) * (1 - x); };

// the map's colours (an orienteering map: white paper, magenta course, green forest, brown contours, blue water)
export const PAPER = '#f4f1e8', PAPER2 = '#e2ddcf', MAG = '#d6338f', MAG2 = '#a31f6c', FOREST = '#cfe6c1', FOREST2 = '#b6d6a4', CONTOUR = '#c58a4e', WATER = '#7fc4e0', INK = '#24272e';
export const LILAC = C.violet, LILAC2 = '#8a72e0', LILAC3 = '#d9ceff';

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Lean (HTML). */
export const LnL: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; c?: string; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 500, bg, c, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: c ?? C.text, ...(bg ? {background: rgba(C.bg, 0.9), border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{c ? fixW(t) : paintLean(t, 'l')}</div>
);
/** Plain output text. */
export const Out: React.FC<{x: number; y: number; t: string; s?: number; o?: number; c?: string; style?: React.CSSProperties}> = ({x, y, t, s = 28, o = 1, c = C.text, style}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: mono, fontSize: s, fontWeight: 500, lineHeight: 1.45, whiteSpace: 'pre', color: c, ...style}}>{fixW(t)}</div>
);
/** How many characters of a string are typed by now: `per` frames a character from frame `t0`. */
export const typed = (f: number, t0: number, n: number, per = 1.2) => Math.max(0, Math.min(n, Math.floor((f - t0) / per)));

// ---------------------------------------------------------------------------------------- the adapter
/** The adapter: a small lilac spring clip that snaps onto a value where Lean inserts a coercion.
    (x, y) is the middle of the top edge it grips; w the width of what it grips. p 0..1 is the drop (from above, with one
    overshoot); click 0..1 flashes the moment it closes. label (mono) is the function Lean inserted, on a tab above. */
export const Adapter: React.FC<{x: number; y: number; w?: number; p: number; label?: string; o?: number; s?: number; side?: 'top' | 'left'}> = ({x, y, w = 60, p, label, o = 1, s = 1}) => {
  const id = useUid();
  if (p <= 0) return null;
  const drop = settle(p);
  const yy = y - (1 - drop) * 70;
  const open = Math.max(0, 1 - p * 1.6); // the jaws close as it lands
  const W = Math.max(46, w * 0.7) * s, Hh = 30 * s, jaw = 16 * s;
  const lw = label ? label.length * 13.2 + 26 : 0;
  const flash = p > 0.55 && p < 1 ? Math.sin((p - 0.55) / 0.45 * Math.PI) : 0;
  return (
    <g transform={`translate(${x},${yy})`} opacity={o * Math.min(1, p * 4)}>
      <defs>
        <linearGradient id={id + 'b'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={LILAC3} /><stop offset="0.35" stopColor={LILAC} /><stop offset="1" stopColor={LILAC2} /></linearGradient>
      </defs>
      {flash > 0 ? <ellipse cx={0} cy={-4} rx={W * 0.9 + 26 * flash} ry={Hh * 0.9 + 12 * flash} fill="none" stroke={LILAC3} strokeWidth={3} opacity={0.7 * flash} /> : null}
      {/* the two jaws, gripping the edge */}
      <path d={`M${-W / 2},${-Hh * 0.2} L${-W / 2 - open * 10},${jaw} Q${-W / 2 + 4},${jaw + 6} ${-W / 2 + 10},${jaw - 2} L${-W / 2 + 10},0 Z`} fill={LILAC2} />
      <path d={`M${W / 2},${-Hh * 0.2} L${W / 2 + open * 10},${jaw} Q${W / 2 - 4},${jaw + 6} ${W / 2 - 10},${jaw - 2} L${W / 2 - 10},0 Z`} fill={LILAC2} />
      {/* the body: a sprung arch */}
      <path d={`M${-W / 2},0 L${-W / 2},${-Hh * 0.55} Q${-W / 2},${-Hh} ${-W / 2 + Hh * 0.45},${-Hh} L${W / 2 - Hh * 0.45},${-Hh} Q${W / 2},${-Hh} ${W / 2},${-Hh * 0.55} L${W / 2},0 L${W / 2 - 9 * s},0 L${W / 2 - 9 * s},${-Hh * 0.5} Q${W / 2 - 9 * s},${-Hh + 9 * s} ${W / 2 - Hh * 0.5},${-Hh + 9 * s} L${-W / 2 + Hh * 0.5},${-Hh + 9 * s} Q${-W / 2 + 9 * s},${-Hh + 9 * s} ${-W / 2 + 9 * s},${-Hh * 0.5} L${-W / 2 + 9 * s},0 Z`}
        fill={`url(#${id}b)`} stroke={dk(LILAC2, 0.3)} strokeWidth={1.5} />
      <path d={`M${-W / 2 + 5},${-Hh * 0.6} Q${-W / 2 + 5},${-Hh + 4} ${-W / 2 + Hh * 0.5},${-Hh + 4} L${W / 2 - Hh * 0.6},${-Hh + 4}`} fill="none" stroke="#ffffff" strokeWidth={2.5} opacity={0.6} />
      {/* the spring pin */}
      <circle cx={0} cy={-Hh + 4.5 * s} r={5 * s} fill={LILAC3} stroke={dk(LILAC2, 0.3)} strokeWidth={1.5} />
      {label ? <g transform={`translate(0,${-Hh - 26})`}>
        <rect x={-lw / 2} y={-19} width={lw} height={36} rx={9} fill={rgba(LILAC, 0.18)} stroke={LILAC} strokeWidth={2} />
        <text x={0} y={7} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={LILAC3} style={{whiteSpace: 'pre'}}>{label}</text>
      </g> : null}
    </g>
  );
};

/** A value card: a rounded tile holding a value, with its type on a small tab below. */
export const ValCard: React.FC<{x: number; y: number; t: string; type?: string; c?: string; tc?: string; s?: number; w?: number; o?: number; rot?: number}> = ({x, y, t, type, c = C.gold, tc = C.teal, s = 34, w, o = 1, rot = 0}) => {
  const W = w ?? Math.max(80, t.length * s * 0.6 + 40), H = s * 1.9;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <rect x={-W / 2 + 4} y={-H / 2 + 7} width={W} height={H} rx={14} fill="#000" opacity={0.35} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={14} fill={mix(C.panel2, c, 0.12)} stroke={c} strokeWidth={2.5} />
      <rect x={-W / 2 + 6} y={-H / 2 + 5} width={W - 12} height={6} rx={3} fill="#fff" opacity={0.12} />
      <text x={0} y={s * 0.36} textAnchor="middle" fontFamily={mono} fontSize={s} fontWeight={700} fill={c} style={{whiteSpace: 'pre'}}>{t}</text>
      {type ? <g transform={`translate(0,${H / 2 + 20})`}>
        <rect x={-(type.length * 12 + 22) / 2} y={-15} width={type.length * 12 + 22} height={30} rx={8} fill={rgba(tc, 0.16)} stroke={tc} strokeWidth={1.8} />
        <text x={0} y={7} textAnchor="middle" fontFamily={mono} fontSize={20} fontWeight={700} fill={tc} style={{whiteSpace: 'pre'}}>{type}</text>
      </g> : null}
    </g>
  );
};

/** A slot shaped for a type: a recessed socket with the type written on its floor. */
export const Slot: React.FC<{x: number; y: number; w: number; h: number; type: string; c?: string; lit?: number; bad?: number; fs?: number; full?: number}> = ({x, y, w, h, type, c = C.teal, lit = 0, bad = 0, fs = 24, full = 0}) => {
  const col = bad > 0 ? mix(c, C.red, bad) : mix(c, C.green, lit);
  return (
    <g>
      <rect x={x - w / 2 - 10} y={y - h / 2 - 10} width={w + 20} height={h + 20} rx={18} fill={C.panel2} stroke={C.line} strokeWidth={2} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill="#0e1014" stroke={col} strokeWidth={2.5} strokeDasharray="9 7" />
      <rect x={x - w / 2 + 2} y={y - h / 2 + 2} width={w - 4} height={10} rx={6} fill="#000" opacity={0.4} />
      <text x={x} y={y + fs * 0.36} textAnchor="middle" fontFamily={mono} fontSize={fs} fontWeight={700} fill={rgba(col, 0.55)} opacity={1 - full} style={{whiteSpace: 'pre'}}>{type}</text>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the course and the planner's pen
/** The course from the code: def course : List (PPoint Float) := [⟨0, 0⟩, ⟨3, 1⟩, ⟨5, 4⟩, ⟨2, 6⟩, ⟨0, 3⟩] */
export const COURSE_PTS: [number, number][] = [[0, 0], [3, 1], [5, 4], [2, 6], [0, 3]];

/** The course planner's pen: a magenta fine-liner, drawn at (x, y) = its tip, tilted; lift raises it off the paper (px). */
export const Pen: React.FC<{x: number; y: number; lift?: number; o?: number; rot?: number}> = ({x, y, lift = 0, o = 1, rot = -32}) => {
  const id = useUid();
  return (
    <g opacity={o}>
      {/* its shadow on the paper, further off as it lifts */}
      <g transform={`translate(${x + lift * 0.6 + 10},${y + lift * 0.3 + 6}) rotate(${rot})`} opacity={0.22 * (1 - Math.min(0.6, lift / 120))}>
        <rect x={-9} y={-250} width={26} height={230} rx={12} fill="#000" />
      </g>
      <g transform={`translate(${x},${y - lift}) rotate(${rot})`}>
        <defs>
          <linearGradient id={id + 'b'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#6b2350" /><stop offset="0.3" stopColor="#d6338f" /><stop offset="0.5" stopColor="#f07cbd" /><stop offset="1" stopColor="#7d2a5e" /></linearGradient>
          <linearGradient id={id + 'g'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#5d636c" /><stop offset="0.45" stopColor="#e6e9ee" /><stop offset="1" stopColor="#6d737d" /></linearGradient>
        </defs>
        {/* tip, cone, grip, barrel, cap */}
        <path d="M-1.5,0 L1.5,0 L3,-14 L-3,-14 Z" fill="#2a2a2a" />
        <path d="M-3,-14 L3,-14 L11,-46 L-11,-46 Z" fill={`url(#${id}g)`} />
        <rect x={-12} y={-96} width={24} height={50} rx={4} fill="#3a3d44" />
        {[0, 1, 2, 3, 4].map(k => <rect key={k} x={-12} y={-90 + k * 9} width={24} height={3} fill="#555a63" />)}
        <rect x={-13} y={-260} width={26} height={166} rx={6} fill={`url(#${id}b)`} />
        <rect x={-14} y={-300} width={28} height={50} rx={9} fill="#2f3238" />
        <rect x={10} y={-296} width={6} height={60} rx={3} fill="#8d939c" />
        <rect x={-7} y={-250} width={5} height={150} rx={2.5} fill="#ffffff" opacity={0.35} />
      </g>
    </g>
  );
};

/** Where an Info drawn at (x, y) with size s puts its reply lines: line(n) top of line n (1-based), col(c) left of column c. */
export const infoGeom = (x: number, y: number, s = 28) => {
  const tf = Math.max(22, s * 0.72);
  const top = y + 2 + s * 0.4 + tf * 1.21 + s * 0.2;
  const lh = s * 1.45, cw = s * 0.6;
  return {lh, cw, line: (n: number) => top + (n - 1) * lh, under: (n: number) => top + (n - 1) * lh + lh * 0.86, col: (c: number) => x + 2 + s * 0.7 + c * cw};
};
