import React, {createContext, useContext} from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, random, Easing} from 'remotion';
import {loadFont as loadFigtree} from '@remotion/google-fonts/Figtree';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

const fig = loadFigtree('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin']});
const mono = loadMono('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext', 'greek']});
export const FONT = fig.fontFamily;
export const MONO = mono.fontFamily;

// The Verified Rust palette (series visual language): near-black ground, paper-white text, and fixed
// colours for the code modes and verdicts. C.blue / C.violet / C.teal are exec / spec / proof.
export const C = {
  bg: '#16181d', panel: '#1f232b', panel2: '#262b35', line: '#3a404d', text: '#f3efe6', dim: '#a3a9b6',
  blue: '#6aa9ff', slate: '#9aa3b5', teal: '#5ec4b6', gold: '#ffbf5e', amber: '#ffbf5e',
  violet: '#b39dff', red: '#ff6b6b', green: '#5fd99a', orange: '#e08a5b',
};
/** Mode and meaning colours, by name: exec, spec, proof, trusted, verified, error, question/trigger, solver. */
export const M = {ex: C.blue, sp: C.violet, pf: C.teal, tr: C.orange, ok: C.green, bad: C.red, q: C.amber, z: C.slate};
export const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Gap = {at: number; d: number};
type Ctx = {cues: Record<string, number>; dur: number; gaps: Gap[]; id: string};
export const SceneCtx = createContext<Ctx>({cues: {}, dur: 1, gaps: [], id: ''});
/** Lets a contact sheet pin a scene to one frame. */
export const FrameCtx = createContext<number | null>(null);
type K = string | number;
import {LEAD, ANTICIPATE} from './timeline.mjs';
import estJson from './est.json';
import realJson from './timing.json';
/** The scenes were laid out on estimated speech timing (est.json). An offset of d frames after a cue is carried to the
    recording by the word it fell on: estimated time -> position between words -> the recorded time of that position. */
const warp = (id: string, cue: string, d: number): number | null => {
  const e = (estJson as any)[id], r = (realJson as any)[id];
  if (!e || !r || !r.real || e.words.length !== r.words.length || !(cue in e.cues)) return null;
  const t = e.cues[cue] + d / 30;
  const ex = [0, ...e.words.map((w: any) => w.s), e.duration], rx = [0, ...r.words.map((w: any) => w.s), r.duration];
  const n = ex.length - 1;
  let out = t <= 0 ? t : t >= ex[n] ? rx[n] + (t - ex[n]) : 0;
  if (t > 0 && t < ex[n]) {
    let i = 0;
    while (i < n - 1 && ex[i + 1] <= t) i++;
    out = rx[i] + (rx[i + 1] - rx[i]) * ((t - ex[i]) / Math.max(1e-6, ex[i + 1] - ex[i]));
  }
  return Math.max(0, Math.round((out + LEAD) * 30) - ANTICIPATE);
};
/** A time in the recorded narration, in seconds ('12.4s'), as a scene frame: the frame the word is heard on. */
export const secF = (t: number) => Math.max(0, Math.round((t + LEAD) * 30) - ANTICIPATE);

/** Scene-local timing helpers. A key is a cue name ('s2'), a time in the recording ('12.4s', the start of a
    spoken word as the outline quotes it), or a raw frame number. d is an offset in frames. */
export const useS = () => {
  const c = useContext(SceneCtx);
  const pinned = useContext(FrameCtx);
  const live = useCurrentFrame();
  const f = pinned ?? live;
  // the video's rate; stills (fps 1) must time animations the same way the video does
  const fps = 30;
  void useVideoConfig;
  const at = (k: K = 0, d = 0) => {
    if (typeof k === 'number') {
      // a number that is exactly a cue's frame (const W = S.at('waits')) is treated as that cue
      const name = d ? Object.keys(c.cues).find(n => c.cues[n] === k) : undefined;
      return (name !== undefined ? warp(c.id, name, d) : null) ?? k + d;
    }
    if (/^\d+(\.\d+)?s$/.test(k)) return secF(parseFloat(k)) + d;
    if (!(k in c.cues)) throw new Error(`scene ${c.id}: no cue {${k}}`);
    return (d ? warp(c.id, k, d) : null) ?? c.cues[k] + d;
  };
  const sp = (k: K = 0, d = 0, cfg: {damping?: number; stiffness?: number; mass?: number} = {}) =>
    spring({frame: f - at(k, d), fps, config: {damping: 15, stiffness: 130, mass: 0.7, ...cfg}});
  const lin = (k: K = 0, dur = 15, d = 0) => interpolate(f, [at(k, d), at(k, d) + dur], [0, 1], clamp);
  const ease = (k: K = 0, dur = 20, d = 0) => interpolate(f, [at(k, d), at(k, d) + dur], [0, 1], {...clamp, easing: Easing.bezier(0.2, 0.7, 0.2, 1)});
  const on = (k: K = 0, d = 0) => f >= at(k, d);
  return {f, fps, at, sp, lin, ease, on, dur: c.dur, gaps: c.gaps};
};

type From = 'up' | 'down' | 'left' | 'right' | 'pop' | 'fade';
type InProps = {
  at?: K; d?: number; out?: K; x?: number; y?: number; w?: number | string; h?: number | string;
  from?: From; dim?: K; style?: React.CSSProperties; children?: React.ReactNode;
};
/** An absolutely placed block that springs in on a cue (and can fade out, or dim, on another). */
export const In: React.FC<InProps> = ({at = 0, d = 0, out, x = 0, y = 0, w, h, from = 'up', dim, style, children}) => {
  const S = useS();
  const s = S.sp(at, d);
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const dm = dim === undefined ? 1 : 1 - 0.65 * S.lin(dim, 10);
  const off = (1 - s) * 44;
  const tr = from === 'up' ? `translateY(${off}px)` : from === 'down' ? `translateY(${-off}px)` : from === 'left' ? `translateX(${-off}px)`
    : from === 'right' ? `translateX(${off}px)` : from === 'pop' ? `scale(${0.7 + 0.3 * s})` : 'none';
  if (S.f < S.at(at, d)) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, s * 1.6) * o * dm, transform: tr, ...style}}>
      {children}
    </div>
  );
};

export const Card: React.FC<{color?: string; pad?: number | string; fill?: boolean; soft?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({color = C.blue, pad = 28, fill = true, soft, style, children}) => (
  <div style={{
    boxSizing: 'border-box', width: '100%', height: fill ? '100%' : undefined, padding: pad, borderRadius: 24,
    background: soft ? rgba(color, 0.1) : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
    border: `2px solid ${rgba(color, soft ? 0.55 : 0.5)}`, borderTop: soft ? undefined : `6px solid ${color}`,
    boxShadow: soft ? undefined : '0 20px 50px rgba(0,0,0,0.45)', color: C.text, fontFamily: FONT, ...style,
  }}>{children}</div>
);

export const Chip: React.FC<{color?: string; size?: number; mono?: boolean; solid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({color = C.teal, size = 28, mono, solid, style, children}) => (
  <span style={{
    display: 'inline-block', padding: `${size * 0.28}px ${size * 0.7}px`, borderRadius: 999, fontSize: size, fontWeight: 700,
    fontFamily: mono ? MONO : FONT, color: solid ? C.bg : color, background: solid ? color : rgba(color, 0.14),
    border: `2px solid ${rgba(color, 0.7)}`, whiteSpace: 'nowrap', lineHeight: 1.15, ...style,
  }}>{children}</span>
);

export const T: React.FC<{s?: number; w?: number; c?: string; mono?: boolean; center?: boolean; lh?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({s = 36, w = 500, c = C.text, mono, center, lh = 1.25, style, children}) => (
  <div style={{fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, textAlign: center ? 'center' : undefined, lineHeight: lh, ...style}}>{children}</div>
);

/** Scene headline, top left under the chapter pill, with an accent rule that draws in. */
export const H: React.FC<{color?: string; at?: K; sub?: React.ReactNode; children?: React.ReactNode}> = ({color = C.blue, at = 0, sub, children}) => {
  const S = useS();
  const p = S.ease(at, 22, 4);
  return (
    <In at={at} x={100} y={128} from="left">
      <div style={{display: 'flex', alignItems: 'stretch', gap: 26}}>
        <div style={{width: 10, borderRadius: 5, background: color, transformOrigin: 'top', transform: `scaleY(${p})`}} />
        <div>
          <T s={62} w={800} lh={1.08}>{children}</T>
          {sub ? <T s={32} w={500} c={C.dim} style={{marginTop: 10}}>{sub}</T> : null}
        </div>
      </div>
    </In>
  );
};

export const Svg: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);

type ArrowProps = {x1: number; y1: number; x2: number; y2: number; at?: K; d?: number; out?: K; color?: string; w?: number; bend?: number; dash?: boolean; head?: boolean; dur?: number};
/** A line or curve that draws itself on a cue, with an arrowhead. bend is the sideways bulge in px. */
export const Arrow: React.FC<ArrowProps> = ({x1, y1, x2, y2, at = 0, d = 0, out, color = C.teal, w = 5, bend = 0, dash, head = true, dur = 14}) => {
  const S = useS();
  const p = S.ease(at, dur, d);
  if (p <= 0) return null;
  const o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - (dy / L) * bend, cy = (y1 + y2) / 2 + (dx / L) * bend;
  const len = L + Math.abs(bend) * 0.7;
  const ang = Math.atan2(y2 - cy, x2 - cx) * 180 / Math.PI;
  const hs = w * 3.2;
  // stop the stroke short of the tip so the head stays sharp
  const ex = x2 - Math.cos(ang * Math.PI / 180) * (head ? hs * 0.9 : 0), ey = y2 - Math.sin(ang * Math.PI / 180) * (head ? hs * 0.9 : 0);
  return (
    <g opacity={o}>
      <path d={`M${x1},${y1} Q${cx},${cy} ${ex},${ey}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round"
        strokeDasharray={dash ? `${w * 2.4} ${w * 2.6}` : `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - p)} opacity={dash ? p : 1} />
      {head ? <polygon points={`0,0 ${-hs * 1.5},${-hs * 0.75} ${-hs * 1.5},${hs * 0.75}`} fill={color} transform={`translate(${x2},${y2}) rotate(${ang})`} opacity={interpolate(p, [0.75, 1], [0, 1], clamp)} /> : null}
    </g>
  );
};

/** A number that counts up on a cue. */
export const Num: React.FC<{at?: K; d?: number; from?: number; to: number; dp?: number; dur?: number}> = ({at = 0, d = 0, from = 0, to, dp = 2, dur = 22}) => {
  const S = useS();
  const v = from + (to - from) * S.ease(at, dur, d);
  return <>{v.toFixed(dp)}</>;
};

/** A rounded node for graphs: centred label, optional small caption. */
export const Node: React.FC<{color?: string; s?: number; sub?: React.ReactNode; subS?: number; soft?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({color = C.blue, s = 34, sub, subS = 24, soft, style, children}) => (
  <div style={{
    boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    background: soft ? rgba(color, 0.1) : `linear-gradient(180deg, ${rgba(color, 0.28)}, ${rgba(color, 0.14)})`, border: `2.5px solid ${rgba(color, soft ? 0.5 : 0.9)}`,
    boxShadow: soft ? undefined : '0 14px 36px rgba(0,0,0,0.4)', fontFamily: FONT, color: C.text, textAlign: 'center', padding: '6px 14px', ...style,
  }}>
    <div style={{fontSize: s, fontWeight: 700, lineHeight: 1.15}}>{children}</div>
    {sub ? <div style={{fontSize: subS, fontWeight: 500, color: C.dim, marginTop: 6, lineHeight: 1.2}}>{sub}</div> : null}
  </div>
);

/** The interval-bar motif: a number line with a coloured bar from lo to hi that grows on a cue. */
export const Bar: React.FC<{x: number; y: number; w: number; min: number; max: number; lo: number; hi: number; at?: K; d?: number; color?: string; label?: string; ticks?: number[]; below?: boolean; h?: number; dp?: number; axis?: boolean}> =
  ({x, y, w, min, max, lo, hi, at = 0, d = 0, color = C.gold, label, ticks = [], below, h = 26, dp = 0, axis = true}) => {
    const S = useS();
    const p = S.ease(at, 18, d);
    const sx = (v: number) => x + ((v - min) / (max - min)) * w;
    const a = sx(lo), b = sx(lo + (hi - lo) * p);
    return (
      <g>
        {axis ? <line x1={x} y1={y} x2={x + w} y2={y} stroke={C.line} strokeWidth={4} strokeLinecap="round" /> : null}
        {axis ? ticks.map(t => (
          <g key={t}>
            <line x1={sx(t)} y1={y - 9} x2={sx(t)} y2={y + 9} stroke={C.dim} strokeWidth={3} />
            <text x={sx(t)} y={y + 44} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">{t.toFixed(dp)}</text>
          </g>
        )) : null}
        {p > 0 ? <rect x={a} y={below ? y + 4 : y - h - 4} width={Math.max(0, b - a)} height={h} rx={h / 2} fill={rgba(color, 0.85)} /> : null}
        {p > 0 && label ? <text x={a} y={below ? y + h + 34 : y - h - 16} fill={color} fontFamily={FONT} fontWeight={700} fontSize={28} opacity={p}>{label}</text> : null}
      </g>
    );
  };

/** Countdown ring for a pause beat. Reads the scene's first <gap> and counts it down. */
export const Ring: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 70}) => {
  const S = useS();
  const g = S.gaps[0];
  if (!g) return null;
  const f0 = Math.round((g.at + 0.2) * S.fps), f1 = f0 + Math.round(g.d * S.fps);
  if (S.f < f0 - 10 || S.f > f1 + 8) return null;
  const p = interpolate(S.f, [f0, f1], [0, 1], clamp);
  const appear = interpolate(S.f, [f0 - 10, f0], [0, 1], clamp) * interpolate(S.f, [f1, f1 + 8], [1, 0], clamp);
  const circ = 2 * Math.PI * r;
  const n = Math.max(1, Math.ceil(g.d * (1 - p)));
  return (
    <div style={{position: 'absolute', left: x - r - 20, top: y - r - 20, width: 2 * r + 40, height: 2 * r + 40, opacity: appear, transform: `scale(${0.8 + 0.2 * appear})`}}>
      <svg width={2 * r + 40} height={2 * r + 40}>
        <circle cx={r + 20} cy={r + 20} r={r} fill={rgba(C.amber, 0.08)} stroke={C.line} strokeWidth={10} />
        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke={C.amber} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${circ} ${circ}`} strokeDashoffset={circ * p} transform={`rotate(-90 ${r + 20} ${r + 20})`} />
        <text x={r + 20} y={r + 20 + 22} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={64}>{n}</text>
      </svg>
      <div style={{position: 'absolute', left: -60, right: -60, top: 2 * r + 44, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.amber}}>pause and predict</div>
    </div>
  );
};

/** Deterministic pseudo-random helpers for dot clouds. */
export const rnd = (seed: string | number) => random(seed);
export const gauss = (seed: string) => (random(seed + 'a') + random(seed + 'b') + random(seed + 'c') + random(seed + 'd') - 2) / 0.58;

export const Fill = AbsoluteFill;
export {interpolate};
export const CL = clamp;
