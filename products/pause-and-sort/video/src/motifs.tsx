// Pause and Sort's own pieces.
//   R1 QCard     the question card: deals in, tag "Problem k of 4 · part j of 4", text prints as it is read
//   R3 QStrip    the question shrunk to a one-line strip along the top of a work frame
//   R4 Answer    the green answer box, landing with a spring
//   R5 Banner    the "in plain words" banner sliding up under the work
//   Plane        Problem 1's 0–12 plot: axes, blue squares, red triangles, lines s = x₁ + x₂ = k
//   Gauge, GChip the teal mixedness dial (Toolkit B) and its small chip callbacks
//   Ballot       Problem 2's ballot cards (weight α, side r, similarity K)
//   Shape heaps  the intro/outro squares and triangles
import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
type SS = ReturnType<typeof useS>;
/** progress 0..1 from a cue, 0 before it */
export const ez = (S: SS, k: K, dur = 20, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const lin = (S: SS, k: K, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
/** 0 before k, 1 from k, back to 0 after j */
export const win = (S: SS, k: K, j: K, fade = 10, dk = 0, dj = 0) => lin(S, k, fade, dk) * (1 - lin(S, j, fade, dj));

export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.text, s = 30, w, center, right, o = 1, mono, wt = 600, style, children}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: center && w === undefined ? x - 400 : right && w === undefined ? x - 800 : x, top: y, width: w ?? (center ? 800 : right ? 800 : undefined), textAlign: center ? 'center' : right ? 'right' : undefined,
    fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);
export const Mono: React.FC<{c?: string; children?: React.ReactNode; w?: number}> = ({c = C.text, w = 600, children}) => <span style={{fontFamily: MONO, color: c, fontWeight: w}}>{children}</span>;

// ================================================================ R1: the question card
export type Run = string | {t: string; b?: boolean; mono?: boolean; c?: string};
export type Para = {at?: K; d?: number; runs: Run[]; s?: number; c?: string; gap?: number; inst?: boolean};
const runText = (r: Run) => (typeof r === 'string' ? r : r.t);
/** Prints runs up to n characters. */
const Printed: React.FC<{runs: Run[]; n: number; s: number; c: string}> = ({runs, n, s, c}) => {
  let left = n;
  return (
    <>
      {runs.map((r, i) => {
        const t = runText(r);
        const shown = t.slice(0, Math.max(0, left));
        const rest = t.slice(shown.length);
        left -= t.length;
        const o = typeof r === 'string' ? {} : r;
        const st: React.CSSProperties = {fontFamily: o.mono ? MONO : FONT, fontWeight: o.b ? 800 : 500, color: o.c ?? c, fontSize: o.mono ? s * 0.94 : s};
        return <React.Fragment key={i}><span style={st}>{shown}</span><span style={{...st, opacity: 0}}>{rest}</span></React.Fragment>;
      })}
    </>
  );
};
export const QCard: React.FC<{k: number; part?: number; x?: number; y?: number; w?: number; h?: number; paras: Para[]; tx?: number; ty?: number; tw?: number; s?: number; cps?: number; children?: React.ReactNode}> =
  ({k, part, x = 100, y = 130, w = 1500, h = 860, paras, tx = 50, ty = 110, tw, s = 32, cps = 40, children}) => {
    const S = useS();
    const p = S.sp(0, 0, {damping: 14, stiffness: 120, mass: 0.8});
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `translateY(${(1 - p) * -90}px) rotate(${(1 - p) * -3}deg)`, opacity: clamp01(p * 1.8), transformOrigin: '30% 0%'}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.slate, 0.4)}`, borderTop: `7px solid ${C.amber}`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 50, top: 34, fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.amber, whiteSpace: 'nowrap'}}>
          Problem {k} of 4{part ? <span style={{color: C.dim}}>{` · part ${part} of 4`}</span> : null}
        </div>
        <div style={{position: 'absolute', left: tx, top: ty, width: tw ?? w - 2 * tx}}>
          {paras.map((pa, i) => {
            const at = pa.at ?? 8;
            const total = pa.runs.map(runText).join('').length;
            const n = S.on(at, pa.d ?? 0) ? (pa.inst ? 1e6 : Math.floor((S.f - S.at(at, pa.d ?? 0)) * cps / 30)) : 0;
            return <div key={i} style={{fontFamily: FONT, fontSize: pa.s ?? s, lineHeight: 1.36, color: pa.c ?? C.text, marginBottom: pa.gap ?? 16}}><Printed runs={pa.runs} n={Math.min(total, n)} s={pa.s ?? s} c={pa.c ?? C.text} /></div>;
          })}
        </div>
        {children}
      </div>
    );
  };

// ================================================================ R3: the question strip
export const STRIP = {x: 100, y: 116, w: 1720, h: 60};
export const QStrip: React.FC<{k: number; part?: number; text: React.ReactNode; shrink?: boolean; from?: {x: number; y: number; w: number; h: number}}> = ({k, part, text, shrink, from = {x: 100, y: 130, w: 1500, h: 860}}) => {
  const S = useS();
  const p = shrink ? interpolate(S.f, [2, 24], [0, 1], {...CL, easing: Easing.bezier(0.3, 0.6, 0.2, 1)}) : 1;
  const x = lerp(from.x, STRIP.x, p), y = lerp(from.y, STRIP.y, p), w = lerp(from.w, STRIP.w, p), h = lerp(from.h, STRIP.h, p);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: lerp(26, 14, p), background: rgba(C.panel2, lerp(1, 0.92, p)),
      border: `2px solid ${rgba(C.slate, 0.35)}`, borderLeft: `${lerp(2, 8, p)}px solid ${C.amber}`, borderTop: `${lerp(7, 2, p)}px solid ${p < 0.5 ? C.amber : rgba(C.slate, 0.35)}`,
      display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', overflow: 'hidden', opacity: p < 1 ? 0.6 + 0.4 * p : 1}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.amber, whiteSpace: 'nowrap', opacity: p}}>
        {`Problem ${k}` + (part ? ` · part ${part} of 4` : '')}
      </div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', opacity: p}}>{text}</div>
    </div>
  );
};

// ================================================================ R4: the answer box
export const Answer: React.FC<{x: number; y: number; w?: number; at: K; d?: number; s?: number; k?: string; children?: React.ReactNode}> = ({x, y, w, at, d = 0, s = 34, k = 'Answer', children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const sp = S.sp(at, d, {damping: 10, stiffness: 170, mass: 0.8});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateY(${(1 - sp) * -60}px) scale(${0.9 + 0.1 * sp})`, transformOrigin: '50% 0%', opacity: clamp01(sp * 2), boxSizing: 'border-box', borderRadius: 18, padding: '12px 24px 14px',
      background: rgba(C.green, 0.13), border: `3px solid ${C.green}`, boxShadow: `0 16px 40px rgba(0,0,0,0.45), 0 0 0 ${6 * (1 - S.lin(at, 18, d + 6))}px ${rgba(C.green, 0.25)}`}}>
      <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.green, marginBottom: 2}}>{k}</div>
      <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, lineHeight: 1.25, whiteSpace: w ? undefined : 'nowrap'}}>{children}</div>
    </div>
  );
};

// ================================================================ R5: in plain words
export const Banner: React.FC<{at: K; d?: number; s?: number; y?: number; children?: React.ReactNode}> = ({at, d = 0, s = 31, y = 922, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 20, d);
  return (
    <div style={{position: 'absolute', left: 100, top: y, width: 1720, height: 76, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - p) * 84}px)`, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(90deg, ${rgba(C.green, 0.2)}, ${rgba(C.panel, 0.95)} 70%)`, borderLeft: `8px solid ${C.green}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px'}}>
        <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase', color: C.green, whiteSpace: 'nowrap'}}>In plain words</div>
        <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{children}</div>
      </div>
    </div>
  );
};

// ================================================================ working: one step per line, reason in grey to the right
export type WL = {at: K; d?: number; t: React.ReactNode; r?: React.ReactNode; dim?: K; c?: string; s?: number; out?: K};
export const Work: React.FC<{x: number; y: number; w?: number; dy?: number; lines: WL[]; s?: number}> = ({x, y, w = 820, dy = 68, lines, s = 32}) => {
  const S = useS();
  return (
    <>
      {lines.map((l, i) => {
        if (!S.on(l.at, l.d ?? 0)) return null;
        const p = S.sp(l.at, l.d ?? 0);
        const dm = l.dim !== undefined ? 1 - 0.55 * lin(S, l.dim, 12) : 1;
        const o = l.out !== undefined ? 1 - lin(S, l.out, 10) : 1;
        if (o <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y + i * dy, width: w, display: 'flex', alignItems: 'baseline', gap: 18, opacity: clamp01(p * 1.6) * dm * o, transform: `translateX(${(1 - p) * 30}px)`, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: MONO, fontSize: l.s ?? s, fontWeight: 600, color: l.c ?? C.text}}>{l.t}</span>
            {l.r ? <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{l.r}</span> : null}
          </div>
        );
      })}
    </>
  );
};

// ================================================================ Problem 1's plane
export type Pl = {ox: number; oy: number; u: number};
export const X = (p: Pl, x1: number) => p.ox + x1 * p.u;
export const Y = (p: Pl, x2: number) => p.oy - x2 * p.u;
export const PT = {a: [2, 8], b: [6, 4], e: [8, 10], f: [10, 12], c: [4, 6], d: [8, 10], m: [6, 8]} as const;
/** End points of the line x₁ + x₂ = s, clipped to the square [lo, hi]². */
export const sEnds = (s: number, lo = 0, hi = 12): [number, number, number, number] => {
  const a = Math.max(lo, s - hi), b = Math.min(hi, s - lo);
  return [a, s - a, b, s - b];
};
export const Axes: React.FC<{p: Pl; o?: number; max?: number; step?: number; grid?: boolean; s?: number; names?: boolean}> = ({p, o = 1, max = 12, step = 2, grid = false, s = 24, names = true}) => {
  const ticks = Array.from({length: Math.floor(max / step) + 1}, (_, i) => i * step);
  return (
    <g opacity={o}>
      {grid ? ticks.map(t => <g key={'g' + t}>
        <line x1={X(p, t)} y1={Y(p, 0)} x2={X(p, t)} y2={Y(p, max)} stroke={rgba(C.line, 0.55)} strokeWidth={1.5} />
        <line x1={X(p, 0)} y1={Y(p, t)} x2={X(p, max)} y2={Y(p, t)} stroke={rgba(C.line, 0.55)} strokeWidth={1.5} />
      </g>) : null}
      <line x1={X(p, 0)} y1={Y(p, 0)} x2={X(p, max) + 14} y2={Y(p, 0)} stroke={C.dim} strokeWidth={3} />
      <line x1={X(p, 0)} y1={Y(p, 0)} x2={X(p, 0)} y2={Y(p, max) - 14} stroke={C.dim} strokeWidth={3} />
      {ticks.map(t => <g key={t}>
        <line x1={X(p, t)} y1={Y(p, 0)} x2={X(p, t)} y2={Y(p, 0) + 9} stroke={C.dim} strokeWidth={2.5} />
        <text x={X(p, t)} y={Y(p, 0) + 9 + s} fill={C.dim} fontFamily={MONO} fontSize={s} textAnchor="middle">{t}</text>
        {t > 0 ? <line x1={X(p, 0) - 9} y1={Y(p, t)} x2={X(p, 0)} y2={Y(p, t)} stroke={C.dim} strokeWidth={2.5} /> : null}
        {t > 0 ? <text x={X(p, 0) - 16} y={Y(p, t) + s * 0.35} fill={C.dim} fontFamily={MONO} fontSize={s} textAnchor="end">{t}</text> : null}
      </g>)}
      {names ? <>
        <text x={X(p, max) + 26} y={Y(p, 0) + 9} fill={C.dim} fontFamily={MONO} fontSize={s + 4}>x₁</text>
        <text x={X(p, 0) - 12} y={Y(p, max) - 26} fill={C.dim} fontFamily={MONO} fontSize={s + 4} textAnchor="middle">x₂</text>
      </> : null}
    </g>
  );
};
/** A class +1 mark: blue square. sc scales it (0 hidden). */
export const Sq: React.FC<{x: number; y: number; r?: number; sc?: number; lit?: number; o?: number; c?: string}> = ({x, y, r = 15, sc = 1, lit = 0, o = 1, c = C.blue}) => (
  sc <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${sc})`} opacity={o}>
    {lit > 0 ? <rect x={-r - 10} y={-r - 10} width={2 * r + 20} height={2 * r + 20} rx={8} fill={rgba(c, 0.25 * lit)} stroke={rgba(c, 0.8 * lit)} strokeWidth={3} /> : null}
    <rect x={-r} y={-r} width={2 * r} height={2 * r} rx={3} fill={c} stroke={C.bg} strokeWidth={2.5} />
  </g>
);
/** A class −1 mark: red triangle. */
export const Tri: React.FC<{x: number; y: number; r?: number; sc?: number; lit?: number; o?: number; c?: string}> = ({x, y, r = 18, sc = 1, lit = 0, o = 1, c = C.red}) => (
  sc <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${sc})`} opacity={o}>
    {lit > 0 ? <circle r={r + 14} fill={rgba(c, 0.25 * lit)} stroke={rgba(c, 0.8 * lit)} strokeWidth={3} /> : null}
    <polygon points={`0,${-r * 1.05} ${r * 0.95},${r * 0.62} ${-r * 0.95},${r * 0.62}`} fill={c} stroke={C.bg} strokeWidth={2.5} strokeLinejoin="round" />
  </g>
);
/** A violet flag planted on a support vector. */
export const Flag: React.FC<{x: number; y: number; p?: number; s?: number}> = ({x, y, p = 1, s = 1}) => (
  p <= 0 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp01(p * 2)}>
    <line x1={10} y1={-8} x2={10} y2={-8 - 44 * p} stroke={C.violet} strokeWidth={3.5} strokeLinecap="round" />
    <polygon points={`10,${-8 - 44 * p} ${10 + 26 * p},${-8 - 36 * p} 10,${-8 - 28 * p}`} fill={C.violet} />
  </g>
);
/** The four points of Problem 1, with optional lighting. */
export const Four: React.FC<{p: Pl; sc?: number[]; lit?: number[]; o?: number[]; r?: number}> = ({p, sc = [1, 1, 1, 1], lit = [0, 0, 0, 0], o = [1, 1, 1, 1], r = 15}) => (
  <>
    <Sq x={X(p, 2)} y={Y(p, 8)} sc={sc[0]} lit={lit[0]} o={o[0]} r={r} />
    <Sq x={X(p, 6)} y={Y(p, 4)} sc={sc[1]} lit={lit[1]} o={o[1]} r={r} />
    <Tri x={X(p, 8)} y={Y(p, 10)} sc={sc[2]} lit={lit[2]} o={o[2]} r={r * 1.2} />
    <Tri x={X(p, 10)} y={Y(p, 12)} sc={sc[3]} lit={lit[3]} o={o[3]} r={r * 1.2} />
  </>
);
/** A line x₁ + x₂ = s across the plot, drawn from its middle outward by p. */
export const SLine: React.FC<{p: Pl; s: number; t?: number; c?: string; w?: number; dash?: boolean; o?: number; lo?: number; hi?: number}> = ({p, s, t = 1, c = C.gold, w = 4, dash, o = 1, lo = 0, hi = 12}) => {
  if (t <= 0) return null;
  const [a1, a2, b1, b2] = sEnds(s, lo, hi);
  const m1 = (a1 + b1) / 2, m2 = (a2 + b2) / 2;
  const e = (u: number, v: number) => [X(p, m1 + (u - m1) * t), Y(p, m2 + (v - m2) * t)];
  const [x1, y1] = e(a1, a2), [x2, y2] = e(b1, b2);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '14 10' : undefined} opacity={o} />;
};

// ================================================================ Toolkit B: the mixedness gauge
/** Needle angle in degrees clockwise from up: 0 → −90 (left, pure), 1 → +90 (right, half and half). */
export const gAng = (v: number) => -90 + 180 * v;
export const GaugeFace: React.FC<{cx: number; cy: number; r: number; labels?: boolean; s?: number}> = ({cx, cy, r, labels = true, s = 26}) => {
  const arc = (rr: number) => `M${cx - rr},${cy} A${rr},${rr} 0 0 1 ${cx + rr},${cy}`;
  return (
    <g>
      <path d={`${arc(r)} L${cx + r * 0.62},${cy} A${r * 0.62},${r * 0.62} 0 0 0 ${cx - r * 0.62},${cy} Z`} fill={rgba(C.teal, 0.16)} stroke={rgba(C.teal, 0.7)} strokeWidth={3} />
      {Array.from({length: 11}, (_, i) => {
        const a = (gAng(i / 10) * Math.PI) / 180, big = i % 5 === 0;
        const r0 = r * (big ? 0.8 : 0.88);
        return <line key={i} x1={cx + Math.sin(a) * r0} y1={cy - Math.cos(a) * r0} x2={cx + Math.sin(a) * r} y2={cy - Math.cos(a) * r} stroke={C.teal} strokeWidth={big ? 4 : 2.5} />;
      })}
      {labels ? <>
        <text x={cx - r} y={cy + s + 12} fill={C.teal} fontFamily={MONO} fontSize={s} textAnchor="middle" fontWeight={700}>0</text>
        <text x={cx + r} y={cy + s + 12} fill={C.teal} fontFamily={MONO} fontSize={s} textAnchor="middle" fontWeight={700}>1</text>
        <text x={cx - r} y={cy + 2 * s + 18} fill={C.dim} fontFamily={FONT} fontSize={s * 0.9} textAnchor="middle" fontWeight={600}>pure</text>
        <text x={cx + r} y={cy + 2 * s + 18} fill={C.dim} fontFamily={FONT} fontSize={s * 0.9} textAnchor="middle" fontWeight={600}>half and half</text>
      </> : null}
    </g>
  );
};
export const Needle: React.FC<{cx: number; cy: number; r: number; v: number; c?: string}> = ({cx, cy, r, v, c = C.text}) => {
  const a = (gAng(v) * Math.PI) / 180;
  return (
    <g>
      <line x1={cx} y1={cy} x2={cx + Math.sin(a) * r * 0.9} y2={cy - Math.cos(a) * r * 0.9} stroke={c} strokeWidth={6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={11} fill={c} />
    </g>
  );
};
/** A small gauge with its reading, for callbacks. */
export const MiniGauge: React.FC<{x: number; y: number; v: number; t: string; o?: number; r?: number}> = ({x, y, v, t, o = 1, r = 54}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, width: 2 * r + 30, opacity: o}}>
    <svg width={2 * r + 30} height={r + 24} style={{overflow: 'visible'}}>
      <GaugeFace cx={r + 15} cy={r + 12} r={r} labels={false} />
      <Needle cx={r + 15} cy={r + 12} r={r} v={v} />
    </svg>
    <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.teal, marginTop: 4}}>{t}</div>
  </div>
);
/** A gauge chip: a tiny dial and a value. */
export const GChip: React.FC<{x: number; y: number; v: number; t: string; o?: number; s?: number; c?: string}> = ({x, y, v, t, o = 1, s = 30, c = C.teal}) => {
  if (o <= 0) return null;
  const r = s * 0.55, a = (gAng(v) * Math.PI) / 180;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 10, padding: '6px 16px 6px 12px', borderRadius: 999, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.7)}`, whiteSpace: 'nowrap'}}>
      <svg width={2 * r + 6} height={r + 6} style={{overflow: 'visible'}}>
        <path d={`M3,${r + 3} A${r},${r} 0 0 1 ${2 * r + 3},${r + 3}`} fill="none" stroke={c} strokeWidth={3} />
        <line x1={r + 3} y1={r + 3} x2={r + 3 + Math.sin(a) * r * 0.85} y2={r + 3 - Math.cos(a) * r * 0.85} stroke={C.text} strokeWidth={3} strokeLinecap="round" />
      </svg>
      <span style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: c}}>{t}</span>
    </div>
  );
};
/** A row of beads: 'b' blue, 'r' red. */
export const Beads: React.FC<{x: number; y: number; beads: string; r?: number; gap?: number; o?: number}> = ({x, y, beads, r = 20, gap = 12, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap, opacity: o}}>
    {beads.split('').map((b, i) => <div key={i} style={{width: 2 * r, height: 2 * r, borderRadius: r, background: b === 'b' ? C.blue : C.red, boxShadow: `inset 0 -4px 0 rgba(0,0,0,0.25)`}} />)}
  </div>
);

// ================================================================ Problem 2's ballot cards
export const XOR = [
  {pt: '(0, 0)', a: 6, r: -1, k: 0, dot: 0, v: 0, xy: [0, 0]},
  {pt: '(1, 0)', a: 4, r: 1, k: 0, dot: 0, v: 0, xy: [1, 0]},
  {pt: '(0, 1)', a: 4, r: 1, k: 4, dot: 2, v: 16, xy: [0, 1]},
  {pt: '(1, 1)', a: 2, r: -1, k: 4, dot: 2, v: -8, xy: [1, 1]},
];
export const Ballot: React.FC<{x: number; y: number; w?: number; i: number; showA?: number; showR?: number; showK?: number; pulseK?: number; flip?: number; vote?: string; voteO?: number; o?: number; s?: number; ls?: number}> =
  ({x, y, w = 250, i, showA = 0, showR = 0, showK = 0, pulseK = 0, flip = 0, vote, voteO = 0, o = 1, s = 1, ls = 26}) => {
    const b = XOR[i];
    const side = b.r > 0 ? C.blue : C.red;
    const border = showR > 0 ? side : C.slate;
    const slot = (label: string, val: string, c: string, show: number, y0: number, pulse = 0) => (
      <div style={{position: 'absolute', left: 18, right: 18, top: y0, height: 62, borderRadius: 12, border: `2px ${show > 0 ? 'solid' : 'dashed'} ${rgba(c, 0.5 + 0.5 * Math.max(show, pulse))}`, background: rgba(c, 0.08 + 0.12 * show + 0.2 * pulse), display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px'}}>
        <span style={{fontFamily: FONT, fontSize: ls, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{label}</span>
        <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, opacity: show, transform: `scale(${0.6 + 0.4 * show})`}}>{val}</span>
      </div>
    );
    const ry = Math.cos(flip * Math.PI);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: 330, opacity: o, transform: `scale(${s}) scaleX(${Math.abs(ry) < 0.02 ? 0.02 : Math.abs(ry)})`, transformOrigin: '50% 0%'}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(border, 0.85)}`, borderTop: `9px solid ${border}`, boxShadow: '0 16px 36px rgba(0,0,0,0.45)'}} />
        {ry > 0 ? <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>{b.pt}</div>
          {slot('weight α', String(b.a), C.violet, showA, 86)}
          {slot('side r', b.r > 0 ? '+' : '−', side, showR, 162)}
          {slot('similarity K', String(b.k), C.teal, showK, 238, pulseK)}
        </> : <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.dim}}>{b.pt}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: MONO, fontSize: 80, fontWeight: 700, color: C.dim}}>{vote ?? ''}</div>
        </>}
        {ry > 0 && vote && voteO > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 338, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: b.v > 0 ? C.blue : b.v < 0 ? C.red : C.dim, opacity: voteO}}>{vote}</div> : null}
      </div>
    );
  };
/** The narrow b card. */
export const BCard: React.FC<{x: number; y: number; o?: number; p?: number; w?: number; fs?: number}> = ({x, y, o = 1, p = 1, w = 150, fs = 32}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 330, opacity: o, transform: `translateX(${(1 - p) * 60}px)`}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(C.slate, 0.7)}`, borderTop: `9px solid ${C.slate}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: MONO, fontSize: fs, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>b = −1</div>
  </div>
);

// ================================================================ intro / outro shapes
/** The heap of shapes: 7 blue squares and 7 red triangles. t = 0: mixed heap; t = 1: two tidy columns. */
export const HEAP = Array.from({length: 14}, (_, i) => {
  const blue = i % 2 === 0;
  const j = Math.floor(i / 2);
  const a = i * 2.39996, rr = 40 + 22 * Math.sqrt(i) * 3.2;
  return {blue, hx: Math.cos(a) * rr * 1.3, hy: Math.sin(a) * rr * 0.62, rot: (i * 47) % 360, cx: blue ? -1 : 1, cy: (j - 3) * 92};
});
export const Heap: React.FC<{cx: number; cy: number; t: number; colX?: number; shake?: number; o?: number; sz?: number}> = ({cx, cy, t, colX = 760, shake = 0, o = 1, sz = 30}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
    {HEAP.map((h, i) => {
      const jx = shake * Math.sin(i * 7.1 + shake * 40) * 10, jy = shake * Math.cos(i * 5.3 + shake * 33) * 8;
      const x = cx + lerp(h.hx, h.cx * colX, t) + jx, y = cy + lerp(h.hy, h.cy, t) + jy;
      const rot = h.rot * (1 - t);
      return (
        <g key={i} transform={`translate(${x},${y}) rotate(${rot})`}>
          {h.blue ? <rect x={-sz} y={-sz} width={2 * sz} height={2 * sz} rx={5} fill={C.blue} stroke={C.bg} strokeWidth={3} />
            : <polygon points={`0,${-sz * 1.25} ${sz * 1.12},${sz * 0.72} ${-sz * 1.12},${sz * 0.72}`} fill={C.red} stroke={C.bg} strokeWidth={3} strokeLinejoin="round" />}
        </g>
      );
    })}
  </svg>
);
