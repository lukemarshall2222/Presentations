// Part 6's world: an open field where kites are flown.
// The kite in the air is the value; each flyer's line is one Arc; the ground stake with its brass bridle ring is the
// allocation; tags tied to the stake are weak pointers; the stake's head carries two dials: *lines* and *stake*.
import React from 'react';
import {C, FONT, MONO, HAND, rgba, useS, interpolate, CL, rnd} from './kit';
import {R, monoStack} from './palette';
import {TH} from './series';
import type {Geom} from './rustkit';

export type K = string | number;
/** Ordering colours, fixed for the whole video. */
export const O = {rlx: '#9aa3b5', rel: '#ffbf5e', acq: '#5fd99a'};
/** The field's own colours. */
export const F = {
  sky: '#1f2c3f', skyHi: '#2a3c55', horizon: '#4a6075', grass: '#2f4a2c', grassD: '#24391f', grassL: '#3d5e36', tree: '#1b2a22',
  kite: '#c8414b', kiteD: '#9e2f38', kiteL: '#dd6a70', spar: '#efe6d2', line: '#d8d2c4',
  wood: '#8a6a48', woodD: '#5e4630', woodL: '#a6835c', brass: '#c9a24a', brassD: '#8f6f2a', brassL: '#e6c56e',
  tag: '#d9c79a', tagD: '#b7a274', string: '#b5463c', skin: '#d8b48f', dark: '#121820', stream: '#3b5f7a', streamL: '#5d86a3',
};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number) => cl01((p - a) / (b - a));

// ------------------------------------------------------------------ SVG basics
export const Sv: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; f?: string; i?: boolean; o?: number; ls?: number; rot?: number; children?: React.ReactNode}> =
  ({x, y, s = 30, c = C.text, w = 600, a = 'middle', f = FONT, i, o = 1, ls, rot, children}) => (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} fontFamily={f} fontStyle={i ? 'italic' : undefined} opacity={o} letterSpacing={ls}
      transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>
  );
/** A path drawn on from 0 to 1. */
export const Draw: React.FC<{d: string; p: number; c: string; w?: number; len?: number; o?: number; dash?: string}> = ({d, p, c, w = 5, len = 2400, o = 1, dash}) =>
  p <= 0 ? null : <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o}
    strokeDasharray={dash ?? `${len} ${len}`} strokeDashoffset={dash ? undefined : len * (1 - p)} />;

// ------------------------------------------------------------------ the field
/** Sky, a far tree line and grass, filling the frame. hy: horizon. dusk darkens it (0..1). */
export const FieldBg: React.FC<{hy?: number; dusk?: number; id?: string; o?: number}> = ({hy = 600, dusk = 0, id = 'fb', o = 1}) => {
  const trees = Array.from({length: 46}, (_, i) => {
    const x = i * 44 - 10, h = 26 + rnd(id + 't' + i) * 34;
    return `M${x - 30},${hy} Q${x},${hy - h * 1.6} ${x + 30},${hy}`;
  }).join(' ');
  const tufts = Array.from({length: 90}, (_, i) => {
    const x = rnd(id + 'x' + i) * 1920, y = hy + 30 + Math.pow(rnd(id + 'y' + i), 0.8) * (1080 - hy - 30), s = 0.5 + (y - hy) / (1080 - hy);
    return `M${x},${y} l${-6 * s},${-16 * s} M${x},${y} l${2 * s},${-20 * s} M${x},${y} l${8 * s},${-14 * s}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <defs>
        <linearGradient id={id + 'sky'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mixHex(F.sky, '#0b1018', dusk)} /><stop offset={hy / 1080} stopColor={mixHex(F.horizon, '#2b3346', dusk)} />
        </linearGradient>
        <linearGradient id={id + 'gr'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mixHex(F.grassL, '#1c2a1a', dusk)} /><stop offset="1" stopColor={mixHex(F.grassD, '#101a10', dusk)} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={hy + 4} fill={`url(#${id}sky)`} />
      <path d={trees} fill={mixHex(F.tree, '#0b120e', dusk)} />
      <rect x={0} y={hy} width={1920} height={1080 - hy} fill={`url(#${id}gr)`} />
      {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M0,${hy + 60 + k * k * 34} C600,${hy + 40 + k * k * 34} 1300,${hy + 80 + k * k * 34} 1920,${hy + 56 + k * k * 34}`} stroke={rgba('#000000', 0.08)} strokeWidth={18 + k * 6} fill="none" />)}
      <path d={tufts} stroke={mixHex(F.grassL, '#22331f', dusk)} strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
    </svg>
  );
};
export function mixHex(a: string, b: string, p: number) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - p) + ((pb >> s) & 255) * p);
  return '#' + [16, 8, 0].map(s => ch(s).toString(16).padStart(2, '0')).join('');
}

/** The kite: a crimson diamond with cream spars. (x, y) is the bridle point. open: 0 folded … 1 spread. */
export const kitePts = (s = 1, open = 1) => ({
  top: [0, -120 * s], right: [86 * s * open, -30 * s], bot: [0, 150 * s * (0.55 + 0.45 * open)], left: [-86 * s * open, -30 * s],
});
export const Kite: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; open?: number; fill?: string; ghost?: boolean; children?: React.ReactNode; id?: string}> =
  ({x, y, s = 1, rot = 0, o = 1, open = 1, fill = F.kite, ghost, children, id = 'k'}) => {
    const P = kitePts(s, open), pt = (k: keyof typeof P) => `${P[k][0]},${P[k][1]}`;
    return (
      <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
        {ghost ? <path d={`M${pt('top')} L${pt('right')} L${pt('bot')} L${pt('left')} Z`} fill="none" stroke={F.kite} strokeWidth={4} strokeDasharray="10 8" /> : <>
          <path d={`M${pt('top')} L${pt('right')} L0,0 Z`} fill={F.kiteL} />
          <path d={`M${pt('top')} L${pt('left')} L0,0 Z`} fill={fill} />
          <path d={`M${pt('bot')} L${pt('right')} L0,0 Z`} fill={fill} />
          <path d={`M${pt('bot')} L${pt('left')} L0,0 Z`} fill={F.kiteD} />
          <path d={`M${pt('top')} L${pt('right')} L${pt('bot')} L${pt('left')} Z`} fill="none" stroke={rgba('#000000', 0.35)} strokeWidth={3} />
          <line x1={P.top[0]} y1={P.top[1]} x2={P.bot[0]} y2={P.bot[1]} stroke={F.spar} strokeWidth={5 * s} strokeLinecap="round" />
          <line x1={P.left[0]} y1={P.left[1]} x2={P.right[0]} y2={P.right[1]} stroke={F.spar} strokeWidth={5 * s} strokeLinecap="round" />
          <circle cx={0} cy={0} r={5 * s} fill={F.brass} />
        </>}
        {children}
      </g>
    );
  };

/** A line from a hand, through the stake's ring, up to the kite's bridle: drawn as a gentle curve per segment. */
export const KLine: React.FC<{pts: [number, number][]; c?: string; w?: number; o?: number; slack?: number; dash?: string; p?: number}> = ({pts, c = F.line, w = 3, o = 1, slack = 0, dash, p = 1}) => {
  if (pts.length < 2 || o <= 0) return null;
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + 14 + slack;
    d += ` Q${mx},${my} ${x1},${y1}`;
  }
  return p >= 1 ? <path d={d} fill="none" stroke={c} strokeWidth={w} opacity={o} strokeDasharray={dash} strokeLinecap="round" /> : <Draw d={d} p={p} c={c} w={w} o={o} len={3000} />;
};

/** A round gauge: the *lines* counter or the *stake* counter. */
export const Dial: React.FC<{x: number; y: number; v: React.ReactNode; label: string; r?: number; c?: string; glow?: number; o?: number}> = ({x, y, v, label, r = 46, c = F.brass, glow = 0, o = 1}) => (
  <g opacity={o}>
    {glow > 0 ? <circle cx={x} cy={y} r={r + 16} fill={rgba(C.gold, 0.25 * glow)} /> : null}
    <circle cx={x} cy={y} r={r + 6} fill={F.brassD} />
    <circle cx={x} cy={y} r={r} fill="#f2ead6" stroke={c} strokeWidth={4} />
    {Array.from({length: 12}, (_, i) => { const a = i / 12 * Math.PI * 2; return <line key={i} x1={x + Math.cos(a) * (r - 4)} y1={y + Math.sin(a) * (r - 4)} x2={x + Math.cos(a) * (r - 11)} y2={y + Math.sin(a) * (r - 11)} stroke="#6b5a3a" strokeWidth={2} />; })}
    <text x={x} y={y + 13} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill="#2a2116">{v}</text>
    <text x={x} y={y + r + 36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.text}>{label}</text>
  </g>
);

/** The ground stake with its brass ring. (x, y) is where it enters the grass; returns nothing, but ringAt gives the ring's point. */
export const ringAt = (x: number, y: number, s = 1): [number, number] => [x, y - 150 * s];
export const Stake: React.FC<{x: number; y: number; s?: number; o?: number; lines?: React.ReactNode; second?: React.ReactNode; dials?: boolean; lift?: number; glowL?: number; glowS?: number; dialY?: number; secondNode?: React.ReactNode}> =
  ({x, y, s = 1, o = 1, lines, second, dials = true, lift = 0, glowL = 0, glowS = 0, dialY, secondNode}) => {
    const top = y - 140 * s - lift;
    const dy = dialY ?? y + 70;
    return (
      <g opacity={o}>
        <ellipse cx={x} cy={y + 4} rx={46 * s} ry={10 * s} fill={rgba('#000000', 0.3 * (1 - cl01(lift / 60)))} />
        <path d={`M${x - 13 * s},${top + 18 * s} L${x + 13 * s},${top + 18 * s} L${x + 10 * s},${y - lift} L${x},${y + 22 * s - lift} L${x - 10 * s},${y - lift} Z`} fill={F.wood} />
        <path d={`M${x + 4 * s},${top + 18 * s} L${x + 13 * s},${top + 18 * s} L${x + 10 * s},${y - lift} L${x + 3 * s},${y + 10 * s - lift} Z`} fill={F.woodD} />
        <rect x={x - 17 * s} y={top + 8 * s} width={34 * s} height={14 * s} rx={4} fill={F.woodL} />
        <circle cx={x} cy={top - 10 * s} r={17 * s} fill="none" stroke={F.brassD} strokeWidth={8 * s} />
        <circle cx={x} cy={top - 10 * s} r={17 * s} fill="none" stroke={F.brass} strokeWidth={5 * s} />
        <path d={`M${x - 8 * s},${top - 26 * s} A17,17 0 0 1 ${x + 12 * s},${top - 22 * s}`} stroke={F.brassL} strokeWidth={2.5 * s} fill="none" />
        {dials && lines !== undefined ? <Dial x={x - (second !== undefined ? 62 : 0)} y={dy} v={lines} label="lines" glow={glowL} /> : null}
        {dials && second !== undefined ? (secondNode ?? <Dial x={x + 62} y={dy} v={second} label="stake" glow={glowS} />) : null}
      </g>
    );
  };

/** A flyer: a simple figure seen side-on, in a thread's colour. The raised hand is at handAt(x, y, s). */
export const handAt = (x: number, y: number, s = 1, up = 1): [number, number] => [x + 34 * s, y - mix(120, 166, up) * s];
export const Flyer: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; up?: number; face?: 1 | -1; walk?: number}> = ({x, y, c = TH.A, s = 1, o = 1, up = 1, face = 1, walk = 0}) => {
  const [hx, hy] = handAt(0, 0, s, up);
  const step = Math.sin(walk * Math.PI * 2) * 10 * s;
  return (
    <g transform={`translate(${x},${y}) scale(${face},1)`} opacity={o}>
      <ellipse cx={0} cy={4} rx={30 * s} ry={7 * s} fill={rgba('#000000', 0.3)} />
      <path d={`M${-8 * s},${-60 * s} L${-12 * s + step},0 M${8 * s},${-60 * s} L${12 * s - step},0`} stroke="#2b2f3a" strokeWidth={11 * s} strokeLinecap="round" />
      <path d={`M${-20 * s},${-62 * s} Q${-24 * s},${-118 * s} 0,${-124 * s} Q${24 * s},${-118 * s} ${20 * s},${-62 * s} Z`} fill={c} />
      <path d={`M${6 * s},${-62 * s} Q${22 * s},${-90 * s} ${20 * s},${-62 * s} Z`} fill={rgba('#000000', 0.18)} />
      <path d={`M${10 * s},${-112 * s} L${hx},${hy}`} stroke={c} strokeWidth={10 * s} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={6 * s} fill={F.skin} />
      <path d={`M${-12 * s},${-104 * s} Q${-26 * s},${-84 * s} ${-14 * s},${-68 * s}`} stroke={c} strokeWidth={10 * s} strokeLinecap="round" fill="none" />
      <circle cx={0} cy={-142 * s} r={17 * s} fill={F.skin} />
      <path d={`M${-17 * s},${-146 * s} Q0,${-168 * s} ${17 * s},${-146 * s} Q${6 * s},${-152 * s} ${-17 * s},${-146 * s} Z`} fill="#3a2d25" />
    </g>
  );
};

/** A manila tag on a red string, tied from (sx, sy) to the tag at (x, y). */
export const TagS: React.FC<{x: number; y: number; sx: number; sy: number; o?: number; rot?: number; t?: string; s?: number}> = ({x, y, sx, sy, o = 1, rot = 8, t, s = 1}) => (
  <g opacity={o}>
    <path d={`M${sx},${sy} Q${(sx + x) / 2},${Math.max(sy, y) + 26} ${x},${y}`} stroke={F.string} strokeWidth={3} fill="none" />
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0,0 L18,-14 L78,-14 L78,14 L18,14 Z" fill={F.tag} stroke={F.tagD} strokeWidth={2} />
      <circle cx={14} cy={0} r={4} fill={F.dark} />
      {t ? <text x={48} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill="#3d3220">{t}</text> : null}
    </g>
  </g>
);

/** Ordering colours on Rust code lines: highlight each Relaxed / Release / Acquire on its line from a cue. */
export const ordHl = (code: string, at: K, only?: ('Relaxed' | 'Release' | 'Acquire')[], out?: K) => {
  const L = code.split('\n'), H: {line: number; at: K; from: number; to: number; color: string; out?: K}[] = [];
  L.forEach((l, i) => {
    for (const m of l.matchAll(/\b(Relaxed|Release|Acquire)\b/g)) {
      const w = m[1] as 'Relaxed' | 'Release' | 'Acquire';
      if (only && !only.includes(w)) continue;
      H.push({line: i, at, from: m.index!, to: m.index! + w.length, color: w === 'Relaxed' ? O.rlx : w === 'Release' ? O.rel : O.acq, out});
    }
  });
  return H;
};
/** A whole-line highlight, by the line's text, for RustCard's hl. */
export const lineOf = (code: string, sub: string, nth = 0) => {
  const L = code.split('\n'); let k = -1;
  for (let i = 0; i < L.length; i++) if (L[i].includes(sub) && ++k === nth) return i;
  throw new Error('no line with ' + sub);
};
/** A column of a substring on a line. */
export const colOf = (code: string, line: number, sub: string) => code.split('\n')[line].indexOf(sub);
/** Where text sits on a card: the y of line i's middle, from rustGeom. */
export const midY = (g: Geom, i: number) => g.lineY(i);

export {C, FONT, MONO, HAND, rgba, useS, interpolate, CL, TH, R, monoStack, rnd};

/** The scene's frame with any pause countdown taken out: continuous motion driven by this stands still while the ring runs. */
export const calmF = (S: {f: number; fps: number; gaps: {at: number; d: number}[]}) =>
  S.gaps.reduce((f, g) => { const g0 = Math.round((g.at + 0.2) * S.fps), g1 = g0 + Math.round(g.d * S.fps); return f - Math.max(0, Math.min(S.f, g1) - g0); }, S.f);
