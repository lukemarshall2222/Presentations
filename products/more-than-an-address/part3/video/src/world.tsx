// Changed from the Inside: an aquarium, from the keepers' side. Drawings only; each takes its state as numbers
// computed from the frame. SVG pieces go inside <Svg>. Gradient and clip ids come from useUid, so a piece can also sit
// inside an effect (HtmlInCanvas) without clashing with a copy outside it.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack} from './palette';

export type Pt = [number, number];
export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl(t); return x * x * (3 - 2 * x); };
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.3) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
export const grey = (c: string, t: number) => { const n = parseInt(c.slice(1), 16); const y = Math.round(0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255)); const g = '#' + [y, y, y].map(v => v.toString(16).padStart(2, '0')).join(''); return mix(c, g, t); };
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
/** A damped wobble: 1 at t=0, settling to 0; t in frames. */
export const wob = (t: number, per = 14, tau = 16) => t < 0 ? 0 : Math.exp(-t / tau) * Math.cos((t / per) * Math.PI * 2);
/** Keyframes [frame, value], eased between each pair. */
export const keys = (f: number, K: [number, number][], ease = true) => interpolate(f, K.map(k => k[0]), K.map(k => k[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease ? Easing.inOut(Easing.cubic) : undefined});

export const WATER = '#1f7487', WATER_D = '#0d3f4e', WATER_L = '#56b6c4', STEEL = '#2b313b', STEEL_L = '#4b5563', BRASS = '#d4a54a', BRASS_D = '#8a6524';
export const SKIN = '#d6ad88', SKIN_D = '#b48862', OVERALL = '#2f6d5f', OVERALL_D = '#214e44', CAP = '#1d4038', PAPER = '#efe7d2', INK = '#2a2620';
export const WOOD = '#a9713d', WOOD_L = '#c98f55', WOOD_D = '#6e4729', CONC = '#3b3e44', CONC_L = '#4b4f57', CONC_D = '#2a2c31';
export const COATS = ['#7a5a9e', '#b5573f', '#3f6f9e', '#c3953a', '#5e8a5a', '#9a4f6e'];
export const FISH = ['#f2a33a', '#ef7d4c', '#f4c84a', '#e86a5a'];

export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------------------------------- fish
/** A small fish facing left (flip: right), (x, y) its middle; about 96 long at s = 1, with a number on its side. */
export const Fish: React.FC<{x: number; y: number; s?: number; n?: React.ReactNode; c?: string; flip?: boolean; o?: number; ph?: number; grey?: number}> = ({x, y, s = 1, n, c = FISH[0], flip, o = 1, ph = 0, grey: g = 0}) => {
  const col = grey(c, g), sw = Math.sin(ph) * 7;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <path d={`M34,0 L${62},${-22 + sw} Q56,0 ${62},${22 + sw} Z`} fill={dk(col, 0.18)} />
      <path d="M-48,0 C-44,-26 -6,-34 22,-20 C34,-12 38,-4 40,0 C38,4 34,12 22,20 C-6,34 -44,26 -48,0 Z" fill={col} />
      <path d="M-48,0 C-44,22 -6,30 22,18 C34,10 38,4 40,0 C20,10 -20,12 -48,0 Z" fill={dk(col, 0.22)} />
      <path d="M-8,-26 Q4,-44 20,-22 Z" fill={dk(col, 0.12)} />
      <path d="M-36,-12 C-24,-24 0,-28 16,-20" stroke={lt(col, 0.45)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      <circle cx={-32} cy={-5} r={6.5} fill="#fdf8ee" /><circle cx={-33.5} cy={-5} r={3.6} fill="#111" />
      {n !== undefined ? <text x={2} y={12} transform={flip ? 'scale(-1,1) translate(-4,0)' : undefined} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={32} fill="#2a1a0c">{n}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- a tank
export type TankProps = {x: number; y: number; w: number; h: number; level?: number; hatch?: number; light?: number; g?: number; plinth?: boolean; lid?: boolean; f?: number; children?: React.ReactNode; weed?: boolean; back?: boolean; o?: number; hatchW?: number; hx0?: number};
/** A tank seen square on: steel frame, water (level 0..1 of the inside), gravel, weed, a lid whose hatch (0..1) opens.
    children are drawn inside the glass, clipped to it. g 0..1 drains the colour. back: seen from the keepers' side. */
export const Tank: React.FC<TankProps> = ({x, y, w, h, level = 0.84, hatch = 0, light = 1, g = 0, plinth = true, lid = true, f = 0, children, weed = true, back, o = 1, hatchW = 0.32, hx0 = 0.58}) => {
  const id = useUid();
  const ix = x + 16, iy = y + 16, iw = w - 32, ih = h - 32, wy = iy + ih * (1 - level);
  const W = grey(WATER, g), WD = grey(WATER_D, g), WL = grey(WATER_L, g);
  const hx = x + w * hx0, hw = w * hatchW;
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lt(W, 0.12 * light)} /><stop offset="0.55" stopColor={W} /><stop offset="1" stopColor={WD} /></linearGradient>
        <clipPath id={id + 'c'}><rect x={ix} y={iy} width={iw} height={ih} /></clipPath>
      </defs>
      {plinth ? <g><rect x={x - 18} y={y + h} width={w + 36} height={46} rx={6} fill={WOOD_D} /><rect x={x - 18} y={y + h} width={w + 36} height={8} fill={WOOD} /><rect x={x - 6} y={y + h + 46} width={w + 12} height={14} fill="#000" opacity={0.35} /></g> : null}
      <rect x={x} y={y + 10} width={w} height={h} rx={10} fill="#000" opacity={0.4} />
      <rect x={ix} y={iy} width={iw} height={ih} fill={back ? '#0c1a20' : '#0b151b'} />
      <g clipPath={`url(#${id}c)`}>
        <rect x={ix} y={wy} width={iw} height={iy + ih - wy} fill={`url(#${id})`} />
        {[0.15, 0.42, 0.71].map((k, i) => <path key={i} d={`M${ix + iw * k},${wy} l${-40 - 20 * i},${ih} h${36 + 10 * i} Z`} fill={lt(W, 0.5)} opacity={0.07 * light} />)}
        <path d={`M${ix},${wy} ${Array.from({length: 9}, (_, i) => `Q${ix + iw * (i + 0.5) / 9},${wy + (i % 2 ? 5 : -5) * Math.cos(f / 14 + i)} ${ix + iw * (i + 1) / 9},${wy}`).join(' ')}`} stroke={lt(WL, 0.3)} strokeWidth={3} fill="none" opacity={0.75} />
        {/* gravel */}
        <path d={`M${ix},${iy + ih} V${iy + ih - 26} ${Array.from({length: 12}, (_, i) => `Q${ix + iw * (i + 0.5) / 12},${iy + ih - 34 - 8 * rnd('g' + i)} ${ix + iw * (i + 1) / 12},${iy + ih - 24}`).join(' ')} V${iy + ih} Z`} fill={grey('#6b5a43', g)} />
        {Array.from({length: Math.round(iw / 22)}, (_, i) => <ellipse key={i} cx={ix + 8 + i * 22 + 6 * rnd('p' + i)} cy={iy + ih - 12 - 8 * rnd('q' + i)} rx={7} ry={4.5} fill={grey(['#8a7759', '#5d4e3a', '#a08a66'][i % 3], g)} />)}
        {weed ? [0.1, 0.86].map((k, i) => <g key={i}>{[0, 1, 2].map(j => <path key={j} d={`M${ix + iw * k + j * 14},${iy + ih - 20} q${18 * Math.sin(f / 30 + j + i)},${-ih * 0.2} 0,${-ih * (0.36 - 0.06 * j)} q${-14},${-ih * 0.1} ${8 * Math.sin(f / 26 + j)},${-ih * 0.16}`} stroke={grey(['#3f8f5a', '#2f7a4c', '#57a66b'][j], g)} strokeWidth={9 - j * 2} fill="none" strokeLinecap="round" />)}</g>) : null}
        {children}
      </g>
      {/* glass and frame */}
      <rect x={ix} y={iy} width={iw} height={ih} fill="none" stroke="#9fd2df" strokeWidth={2} opacity={0.35} />
      <path d={`M${ix + iw * 0.08},${iy + ih * 0.9} L${ix + iw * 0.3},${iy + ih * 0.1} L${ix + iw * 0.36},${iy + ih * 0.1} L${ix + iw * 0.14},${iy + ih * 0.9} Z`} fill="#ffffff" opacity={back ? 0.025 : 0.06} />
      <path d={`M${ix + iw * 0.2},${iy + ih * 0.9} L${ix + iw * 0.38},${iy + ih * 0.1} L${ix + iw * 0.4},${iy + ih * 0.1} L${ix + iw * 0.22},${iy + ih * 0.9} Z`} fill="#ffffff" opacity={back ? 0.02 : 0.05} />
      <path d={`M${x},${y} h${w} v${h} h${-w} Z M${ix},${iy} v${ih} h${iw} v${-ih} Z`} fill={STEEL} fillRule="evenodd" />
      <path d={`M${x},${y} h${w} v5 h${-w} Z`} fill={STEEL_L} />
      {[[x + 8, y + 8], [x + w - 8, y + 8], [x + 8, y + h - 8], [x + w - 8, y + h - 8]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.5} fill="#7d8796" />)}
      {lid ? <g>
        <rect x={x - 6} y={y - 20} width={w + 12} height={22} rx={4} fill="#3a414d" /><rect x={x - 6} y={y - 20} width={w + 12} height={5} rx={2} fill="#5a6474" />
        {hatch > 0 ? <rect x={hx} y={y - 20} width={hw} height={22} fill="#0b151b" /> : null}
        {/* the hatch panel, hinged at its back edge, opens upwards */}
        <g transform={`translate(${hx},${y - 20}) `}>
          <path d={`M0,0 h${hw} l${-hatch * 14},${-hatch * 48} h${-hw + hatch * 28} Z`} fill={hatch > 0.05 ? '#4f5968' : '#3a414d'} stroke="#6b7586" strokeWidth={2} />
          <rect x={hw / 2 - 16} y={-4 - hatch * 44} width={32} height={8} rx={4} fill={BRASS} />
        </g>
      </g> : null}
    </g>
  );
};
/** Where the open hatch of a Tank is (centre of the opening), for nets and hands. */
export const hatchAt = (t: {x: number; y: number; w: number}, hatchW = 0.32, hx0 = 0.58): Pt => [t.x + t.w * hx0 + t.w * hatchW / 2, t.y - 10];

// ---------------------------------------------------------------------------------------- people
const joint = (a: Pt, h: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = h[0] - a[0], dy = h[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01) || 1;
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, l1 * l1 - k * k));
  const ux = dx / Math.hypot(dx, dy || 0.001), uy = dy / Math.hypot(dx || 0.001, dy);
  return [a[0] + ux * k - uy * hh * bend, a[1] + uy * k + ux * hh * bend];
};
export type PersonProps = {x: number; y: number; s?: number; color?: string; cap?: string | null; o?: number; hl?: Pt; hr?: Pt; back?: boolean; sit?: boolean; walk?: number; lean?: number; hair?: string; tool?: React.ReactNode; shirt?: string; flip?: boolean};
/** A standing figure, feet at (x, y), about 340 tall at s = 1. hl / hr: hand positions relative to the feet (unscaled).
    A keeper has overalls and a cap; a visitor (cap null) a coat and hair. back: seen from behind. */
export const Person: React.FC<PersonProps> = ({x, y, s = 1, color = OVERALL, cap = CAP, o = 1, hl, hr, back, sit, walk, lean = 0, hair = '#3a2a20', tool, shirt = '#d9d2c0', flip}) => {
  const sw = walk === undefined ? 0 : Math.sin(walk), bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 5;
  const L: Pt = hl ?? [-60 - sw * 22, -150], Rr: Pt = hr ?? [60 + sw * 22, -150];
  const sl: Pt = [-46, -272], sr: Pt = [46, -272];
  const arm = (a: Pt, h: Pt, bend: number, c: string) => {
    const e = joint(a, h, 74, 70, bend);
    return <g>
      <path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`} stroke={c} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={h[0]} cy={h[1]} r={14} fill={SKIN} /><circle cx={h[0] - 3} cy={h[1] - 4} r={5} fill={lt(SKIN, 0.3)} />
    </g>;
  };
  const leg = (hx: number, ph: number, c: string) => {
    if (sit) return <g><path d={`M${hx},-150 L${hx - 70},-150 L${hx - 74},-40`} stroke={c} strokeWidth={30} strokeLinejoin="round" fill="none" /><path d={`M${hx - 96},-26 q0,-22 20,-22 q14,6 30,10 q8,4 8,12 Z`} fill="#1e1a18" /></g>;
    const fx = hx + Math.sin(ph * 0.42) * 80;
    return <g><path d={`M${hx},-150 L${(hx + fx) / 2},-76 L${fx},-16`} stroke={c} strokeWidth={30} strokeLinejoin="round" fill="none" />
      <path d={`M${fx - 22},2 q0,-22 20,-22 q14,6 30,10 q8,4 8,12 Z`} fill="#1e1a18" /></g>;
  };
  const coat = cap === null;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      {sit ? null : <ellipse cx={0} cy={3} rx={70} ry={9} fill="#000" opacity={0.3} />}
      {leg(18, -sw, coat ? '#2b3040' : OVERALL_D)}{leg(-18, sw, coat ? '#323849' : dk(OVERALL_D, 0.1))}
      <g transform={`translate(0,${bob}) rotate(${lean},0,-150)`}>
        {back ? null : arm(sr, Rr, -1, coat ? dk(color, 0.15) : shirt)}
        <path d="M-50,-282 C-60,-276 -62,-250 -60,-220 L-54,-150 Q0,-140 54,-150 L60,-220 C62,-250 60,-276 50,-282 Q0,-294 -50,-282 Z" fill={coat ? color : shirt} />
        {coat ? <path d="M-60,-220 L-62,-120 Q0,-108 62,-120 L60,-220 Z" fill={color} /> : <g>
          <path d="M-44,-238 h88 v82 Q0,-146 -44,-156 Z" fill={color} />
          <path d="M-40,-238 L-34,-282 M40,-238 L34,-282" stroke={color} strokeWidth={10} strokeLinecap="round" />
          <rect x={-18} y={-226} width={36} height={26} rx={4} fill={dk(color, 0.18)} />
        </g>}
        <path d="M54,-150 L60,-220 C62,-250 60,-276 50,-282 L40,-280 C46,-250 44,-200 36,-150 Z" fill="#000" opacity={0.16} />
        <rect x={-12} y={-302} width={24} height={24} fill={SKIN_D} />
        <circle cx={0} cy={-330} r={34} fill={back ? hair : SKIN} />
        {back ? null : <><path d="M-34,-334 Q-30,-368 0,-366 Q30,-368 34,-334 Q20,-350 0,-350 Q-20,-350 -34,-334 Z" fill={hair} /><circle cx={-12} cy={-328} r={3.5} fill="#2a1f18" /><circle cx={12} cy={-328} r={3.5} fill="#2a1f18" /></>}
        {cap ? <g><path d="M-36,-338 Q-34,-374 0,-374 Q34,-374 36,-338 Z" fill={cap} />{back ? null : <path d="M-40,-340 h62 q16,0 22,8 h-84 Z" fill={dk(cap, 0.2)} />}</g> : null}
        {back ? <>{arm(sr, Rr, -1, coat ? dk(color, 0.15) : shirt)}</> : null}
        {arm(sl, L, 1, coat ? dk(color, 0.08) : lt(shirt, 0.05))}
        {tool}
      </g>
    </g>
  );
};

/** A flat hand, palm on, fingers up; (x, y) the heel of the palm. */
export const Palm: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; sleeve?: string}> = ({x, y, s = 1, rot = 0, o = 1, sleeve = '#7a5a9e'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-34,10 L-38,200 L38,200 L34,10 Z" fill={sleeve} /><path d="M-36,10 h72 v18 h-72 Z" fill={dk(sleeve, 0.2)} />
    {[[-30, -78, 16], [-10, -104, 17], [10, -100, 17], [29, -80, 15]].map(([fx, fy, r], i) => <path key={i} d={`M${fx - r / 2 - 1},-20 L${fx - r / 2},${fy} a${r / 2},${r / 2} 0 0 1 ${r},0 L${fx + r / 2 + 1},-20 Z`} fill={i % 2 ? SKIN : lt(SKIN, 0.04)} />)}
    <path d="M30,-4 L62,-44 a9,9 0 0 1 14,10 L42,14 Z" fill={SKIN_D} />
    <path d="M-40,-30 Q-42,8 -30,14 L32,14 Q42,4 40,-30 Z" fill={SKIN} />
    {[-22, -2, 18].map(fx => <line key={fx} x1={fx + 1} y1={-30} x2={fx + 1} y2={-46} stroke={SKIN_D} strokeWidth={2.5} strokeLinecap="round" />)}
    <ellipse cx={0} cy={-40} rx={46} ry={70} fill="#ffffff" opacity={0.06} />
  </g>
);

/** A keeper's net: pole from the grip (gx, gy) to the hoop at (hx, hy), the bag hanging under the hoop. */
export const Net: React.FC<{gx: number; gy: number; hx: number; hy: number; r?: number; o?: number; children?: React.ReactNode}> = ({gx, gy, hx, hy, r = 46, o = 1, children}) => (
  <g opacity={o}>
    <line x1={gx} y1={gy} x2={hx} y2={hy - 6} stroke="#8a6a44" strokeWidth={9} strokeLinecap="round" /><line x1={gx} y1={gy} x2={hx} y2={hy - 6} stroke="#b89064" strokeWidth={3} strokeLinecap="round" />
    <path d={`M${hx - r},${hy} Q${hx - r * 0.7},${hy + r * 1.5} ${hx},${hy + r * 1.6} Q${hx + r * 0.7},${hy + r * 1.5} ${hx + r},${hy}`} fill="#d8e6e8" fillOpacity={0.14} stroke="#cfdde0" strokeWidth={2.5} />
    {[-0.5, 0, 0.5].map(k => <path key={k} d={`M${hx + r * k * 1.6},${hy} Q${hx + r * k * 0.8},${hy + r} ${hx},${hy + r * 1.6}`} stroke="#cfdde0" strokeWidth={1.6} fill="none" opacity={0.7} />)}
    {[0.45, 0.95].map(k => <path key={k} d={`M${hx - r * (1 - k * 0.45)},${hy + r * k} Q${hx},${hy + r * k * 1.35} ${hx + r * (1 - k * 0.45)},${hy + r * k}`} stroke="#cfdde0" strokeWidth={1.6} fill="none" opacity={0.7} />)}
    {children}
    <ellipse cx={hx} cy={hy} rx={r} ry={r * 0.24} fill="none" stroke="#d9dfe2" strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------------------------------- the gallery
export type Win = {x: number; y: number; w: number; h: number; light?: number; children?: React.ReactNode; g?: number};
/** The visitors' gallery: dark wall, windows into lit tanks, a brass rail at railY, floor below. */
export const Gallery: React.FC<{wins: Win[]; railY?: number; floorY?: number; dim?: number; f?: number; rail?: boolean}> = ({wins, railY = 880, floorY = 940, dim = 0, f = 0, rail = true}) => {
  const id = useUid();
  return (
    <svg style={{position: 'absolute', left: -60, top: -60}} width={2040} height={1200} viewBox="-60 -60 2040 1200">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1218" /><stop offset="1" stopColor="#141b23" /></linearGradient>
        <linearGradient id={id + 'f'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2027" /><stop offset="1" stopColor="#0c0e12" /></linearGradient>
      </defs>
      <rect x={-60} y={-60} width={2040} height={1200} fill={`url(#${id})`} />
      {Array.from({length: 13}, (_, i) => <rect key={i} x={-60 + i * 160} y={-60} width={4} height={floorY + 60} fill="#0a0e13" />)}
      {wins.map((w, i) => {
        const L = w.light ?? 1;
        return <g key={i}>
          <ellipse cx={w.x + w.w / 2} cy={w.y + w.h / 2} rx={w.w * 0.9} ry={w.h * 0.9} fill={grey(WATER_L, w.g ?? 0)} opacity={0.1 * L} />
          <rect x={w.x - 22} y={w.y - 22} width={w.w + 44} height={w.h + 44} rx={14} fill="#232a33" /><rect x={w.x - 22} y={w.y - 22} width={w.w + 44} height={6} rx={3} fill="#3a4350" />
          <rect x={w.x} y={w.y} width={w.w} height={w.h} fill={mix('#061016', grey(WATER, w.g ?? 0), L)} />
          <rect x={w.x} y={w.y} width={w.w} height={w.h * 0.4} fill={grey(WATER_L, w.g ?? 0)} opacity={0.22 * L} />
          {[0.2, 0.55].map((k, j) => <path key={j} d={`M${w.x + w.w * k},${w.y} l-50,${w.h} h40 Z`} fill="#fff" opacity={0.05 * L} />)}
          <rect x={w.x} y={w.y + w.h - 30} width={w.w} height={30} fill={grey('#5d4e3a', w.g ?? 0)} opacity={0.4 + 0.6 * L} />
          {w.children}
          <rect x={w.x} y={w.y} width={w.w} height={w.h} fill="#000" opacity={0.75 * (1 - L)} />
          <rect x={w.x} y={w.y} width={w.w} height={w.h} fill="none" stroke="#0a0d11" strokeWidth={4} />
        </g>;
      })}
      <rect x={-60} y={floorY} width={2040} height={300} fill={`url(#${id}f)`} />
      <rect x={-60} y={floorY} width={2040} height={4} fill="#2c323b" />
      {rail ? <g>
        {Array.from({length: 8}, (_, i) => <rect key={i} x={40 + i * 260} y={railY} width={12} height={floorY - railY + 40} fill={BRASS_D} />)}
        <rect x={-60} y={railY - 9} width={2040} height={20} rx={10} fill={BRASS} /><rect x={-60} y={railY - 7} width={2040} height={5} fill="#f3d79a" opacity={0.7} /><rect x={-60} y={railY + 6} width={2040} height={5} fill={BRASS_D} opacity={0.8} />
      </g> : null}
      {dim > 0 ? <rect x={-60} y={-60} width={2040} height={1200} fill="#05070a" opacity={dim} /> : null}
    </svg>
  );
};

/** Slow bubbles rising inside a box; f is the frame. */
export const Bubbles: React.FC<{x: number; y: number; w: number; h: number; f: number; n?: number; seed?: string; o?: number}> = ({x, y, w, h, f, n = 6, seed = 'b', o = 0.55}) => (
  <g opacity={o}>{Array.from({length: n}, (_, i) => {
    const sp = 0.6 + rnd(seed + 's' + i) * 0.8, t = ((f * sp + rnd(seed + i) * h * 3) % (h + 40)), bx = x + w * rnd(seed + 'x' + i) + 6 * Math.sin((f + i * 20) / 18);
    return <circle key={i} cx={bx} cy={y + h - t} r={3 + 4 * rnd(seed + 'r' + i)} fill="none" stroke="#cfeef4" strokeWidth={2} />;
  })}</g>
);

// ---------------------------------------------------------------------------------------- the attendant
/** The attendant's board: readers n, writer yes/no. (x, y) top-left; 220 × 118 at s = 1. */
export const Board: React.FC<{x: number; y: number; s?: number; readers: number; writer: boolean; o?: number; flash?: number}> = ({x, y, s = 1, readers, writer, o = 1, flash = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={4} y={8} width={220} height={118} rx={10} fill="#000" opacity={0.4} />
    <rect x={0} y={0} width={220} height={118} rx={10} fill="#3b2f22" stroke={BRASS} strokeWidth={3} />
    <rect x={10} y={10} width={200} height={98} rx={6} fill="#141210" />
    {flash > 0 ? <rect x={10} y={10} width={200} height={98} rx={6} fill={C.gold} opacity={0.25 * flash} /> : null}
    <text x={24} y={50} fontFamily={FONT} fontWeight={700} fontSize={24} fill="#d9d0bd">readers</text>
    <text x={190} y={52} textAnchor="end" fontFamily={mono} fontWeight={700} fontSize={32} fill={C.gold}>{readers}</text>
    <text x={24} y={92} fontFamily={FONT} fontWeight={700} fontSize={24} fill="#d9d0bd">writer</text>
    <text x={190} y={93} textAnchor="end" fontFamily={mono} fontWeight={700} fontSize={28} fill={writer ? C.red : C.green}>{writer ? 'yes' : 'no'}</text>
  </g>
);
/** A striped barrier arm pivoting at (x, y), length len, pointing right; up 0..1 lifts it. */
export const Barrier: React.FC<{x: number; y: number; len?: number; up?: number; o?: number}> = ({x, y, len = 200, up = 0, o = 1}) => (
  <g opacity={o}>
    <rect x={x - 14} y={y - 6} width={28} height={120} rx={5} fill="#3a414d" /><rect x={x - 14} y={y - 6} width={6} height={120} fill="#5a6474" />
    <g transform={`rotate(${-up * 72},${x},${y})`}>
      <rect x={x} y={y - 9} width={len} height={18} rx={9} fill="#f1ede4" />
      {Array.from({length: Math.floor(len / 40)}, (_, i) => <path key={i} d={`M${x + 14 + i * 40},${y - 9} h18 l-10,18 h-18 Z`} fill={C.red} />)}
    </g>
    <circle cx={x} cy={y} r={11} fill={BRASS} /><circle cx={x} cy={y} r={4} fill={BRASS_D} />
  </g>
);
/** A red warning lamp hanging from (x, y); on 0..1 lights it and casts a red wash of radius glow. */
export const RedLamp: React.FC<{x: number; y: number; on?: number; glow?: number}> = ({x, y, on = 0, glow = 900}) => {
  const id = useUid();
  return (
    <g>
      <defs><radialGradient id={id}><stop offset="0" stopColor={C.red} stopOpacity={0.4} /><stop offset="1" stopColor={C.red} stopOpacity={0} /></radialGradient></defs>
      {on > 0 ? <circle cx={x} cy={y + 50} r={glow} fill={`url(#${id})`} opacity={on} /> : null}
      <line x1={x} y1={y - 400} x2={x} y2={y} stroke="#20252c" strokeWidth={5} />
      <path d={`M${x - 34},${y + 20} Q${x - 34},${y - 6} ${x},${y - 6} Q${x + 34},${y - 6} ${x + 34},${y + 20} Z`} fill="#3a414d" />
      <path d={`M${x - 28},${y + 20} Q${x - 28},${y + 64} ${x},${y + 64} Q${x + 28},${y + 64} ${x + 28},${y + 20} Z`} fill={mix('#4a2224', C.red, on)} />
      <path d={`M${x - 16},${y + 30} Q${x - 14},${y + 48} ${x - 4},${y + 54}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.25 + 0.4 * on} strokeLinecap="round" />
    </g>
  );
};
/** A tall stool, its seat top at (x, y). */
export const Stool: React.FC<{x: number; y: number; h?: number}> = ({x, y, h = 190}) => (
  <g>
    <path d={`M${x - 30},${y + 10} L${x - 46},${y + h} M${x + 30},${y + 10} L${x + 46},${y + h} M${x - 36},${y + h * 0.6} H${x + 36}`} stroke="#5a4330" strokeWidth={9} strokeLinecap="round" />
    <ellipse cx={x} cy={y + 4} rx={50} ry={12} fill="#7a5a3c" /><ellipse cx={x} cy={y} rx={50} ry={12} fill="#9a7450" />
  </g>
);

// ---------------------------------------------------------------------------------------- the inspector's plan
/** A blueprint sheet with a faint grid; children drawn on it in white line. */
export const Plan: React.FC<{x: number; y: number; w: number; h: number; o?: number; rot?: number; fold?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, rot = 0, fold = 0, children}) => {
  const sy = 1 - fold * 0.92;
  return (
    <g opacity={o} transform={`translate(${x + w / 2},${y + h / 2}) rotate(${rot}) scale(1,${sy}) translate(${-x - w / 2},${-y - h / 2})`}>
      <rect x={x + 8} y={y + 12} width={w} height={h} fill="#000" opacity={0.45} />
      <rect x={x} y={y} width={w} height={h} fill="#1d4f86" />
      {Array.from({length: Math.floor(w / 40)}, (_, i) => <line key={'v' + i} x1={x + 20 + i * 40} y1={y} x2={x + 20 + i * 40} y2={y + h} stroke="#9cc3ea" strokeWidth={1} opacity={0.22} />)}
      {Array.from({length: Math.floor(h / 40)}, (_, i) => <line key={'h' + i} x1={x} y1={y + 20 + i * 40} x2={x + w} y2={y + 20 + i * 40} stroke="#9cc3ea" strokeWidth={1} opacity={0.22} />)}
      <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} fill="none" stroke="#d8ecff" strokeWidth={2.5} />
      {fold > 0 ? <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#0e2a4a" strokeWidth={4} opacity={fold} /> : null}
      {children}
    </g>
  );
};
/** A round rubber stamp mark; p 0..1 presses it down. */
export const Stamp: React.FC<{x: number; y: number; t1: string; t2: string; p?: number; rot?: number; c?: string}> = ({x, y, t1, t2, p = 1, rot = -12, c = '#e0584f'}) => p <= 0 ? null : (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${1 + 0.5 * (1 - p)})`} opacity={Math.min(1, p * 1.4)}>
    <rect x={-120} y={-46} width={240} height={92} rx={10} fill="none" stroke={c} strokeWidth={6} />
    <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} letterSpacing={4} fill={c}>{t1}</text>
    <text x={0} y={30} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill={c}>{t2}</text>
  </g>
);

/** A roller blind coming down over a window: drop 0..1. */
export const Blind: React.FC<{x: number; y: number; w: number; h: number; drop: number}> = ({x, y, w, h, drop}) => drop <= 0 ? null : (
  <g>
    <rect x={x - 10} y={y - 26} width={w + 20} height={26} rx={13} fill="#3a414d" />
    <rect x={x} y={y} width={w} height={h * drop} fill="#5b5346" />
    {Array.from({length: Math.floor(h * drop / 36)}, (_, i) => <line key={i} x1={x} x2={x + w} y1={y + 18 + i * 36} y2={y + 18 + i * 36} stroke="#4a4338" strokeWidth={3} />)}
    <rect x={x - 4} y={y + h * drop - 12} width={w + 8} height={14} rx={6} fill="#2a2620" />
    <circle cx={x + w / 2} cy={y + h * drop + 14} r={9} fill={BRASS} />
  </g>
);

// ---------------------------------------------------------------------------------------- the tank in section
/** One tank cut through from the side, 1300 × 640 at s = 1, (x, y) top-left: the visitors' side on the left (rail),
    the keepers' side on the right (catwalk, hatch). readers / writer 0..1 bring the visitors or the keeper in;
    blind 0..1 lowers a shutter over the visitors' side; hatch 0..1. plan: drawn as pale line-art on a blueprint. */
export const Section: React.FC<{x: number; y: number; s?: number; readers?: number; writer?: number; blind?: number; hatch?: number; f?: number; plan?: boolean; o?: number}> = ({x, y, s = 1, readers = 0, writer = 0, blind = 0, hatch = 0, f = 0, plan, o = 1}) => {
  const id = useUid();
  const P = (c: string) => plan ? '#cfe6ff' : c;
  const po = plan ? 0.32 : 1;
  const net = writer;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><clipPath id={id}><rect x={460} y={172} width={440} height={408} /></clipPath></defs>
      {/* floors */}
      <rect x={0} y={600} width={440} height={40} fill={P('#252a31')} opacity={po} />
      <rect x={920} y={300} width={380} height={20} fill={P('#4a5260')} opacity={plan ? 0.6 : 1} />
      <path d="M960,320 V640 M1260,320 V640" stroke={P('#2d343e')} strokeWidth={12} opacity={po} />
      {/* rail */}
      <rect x={350} y={470} width={10} height={130} fill={P(BRASS_D)} opacity={plan ? 0.6 : 1} /><rect x={0} y={462} width={372} height={14} rx={7} fill={P(BRASS)} opacity={plan ? 0.6 : 1} />
      {/* visitors */}
      {[[90, 0.95, 0], [200, 0.88, 1], [300, 0.98, 2]].map(([vx, vs, i]) => readers > 0 ? (
        <g key={i} opacity={readers * (plan ? 0.42 : 1)} transform={`translate(${(1 - readers) * -60},0)`}><Person x={vx} y={600} s={vs * 0.9} cap={null} color={plan ? '#cfe6ff' : COATS[i]} hair={plan ? '#cfe6ff' : ['#3a2a20', '#6b4a2a', '#222'][i]} back lean={6} hl={[-50, -150]} hr={[40, -290]} /></g>) : null)}
      {/* tank */}
      <rect x={420} y={580} width={520} height={30} fill={P(WOOD_D)} opacity={po} />
      <rect x={460} y={160} width={440} height={420} fill={plan ? 'none' : '#0b151b'} />
      <g clipPath={`url(#${id})`}>
        <rect x={460} y={210} width={440} height={370} fill={P(WATER)} opacity={plan ? 0.22 : 1} />
        {plan ? null : <rect x={460} y={210} width={440} height={120} fill={WATER_L} opacity={0.18} />}
        <path d={`M460,210 ${Array.from({length: 6}, (_, i) => `Q${460 + 440 * (i + 0.5) / 6},${210 + (i % 2 ? 5 : -5) * Math.cos(f / 14 + i)} ${460 + 440 * (i + 1) / 6},210`).join(' ')}`} stroke={P(lt(WATER_L, 0.3))} strokeWidth={3} fill="none" opacity={0.7} />
        {plan ? null : [[560, 330, 0], [680, 450, 1], [770, 300, 2]].map(([fx, fy, i]) => <Fish key={i} x={fx + 14 * Math.sin(f / 40 + i)} y={fy + 8 * Math.sin(f / 25 + i)} s={0.9} c={FISH[i]} flip={i === 1} ph={f / 6 + i} />)}
        {plan ? <g opacity={0.5}>{[[560, 330], [680, 450], [770, 300]].map(([fx, fy], i) => <ellipse key={i} cx={fx} cy={fy} rx={40} ry={18} fill="none" stroke="#cfe6ff" strokeWidth={3} />)}</g> : null}
        <rect x={460} y={556} width={440} height={24} fill={P('#6b5a43')} opacity={po} />
      </g>
      <rect x={440} y={160} width={20} height={420} fill={P('#9fd2df')} opacity={plan ? 0.6 : 0.55} />
      <rect x={900} y={160} width={20} height={420} fill={P(STEEL)} opacity={plan ? 0.6 : 1} />
      <rect x={430} y={140} width={370} height={22} fill={P('#3a414d')} opacity={plan ? 0.6 : 1} />
      <g transform={`rotate(${-hatch * 62},800,151)`}><rect x={800} y={140} width={120} height={22} fill={P(hatch > 0.05 ? '#55606f' : '#3a414d')} opacity={plan ? 0.6 : 1} /></g>
      {plan ? <rect x={460} y={160} width={440} height={420} fill="none" stroke="#cfe6ff" strokeWidth={3} /> : null}
      {/* keeper */}
      {writer > 0 ? <g opacity={writer * (plan ? 0.42 : 1)} transform={`translate(${(1 - writer) * 60},0)`}>
        <Person x={1060} y={300} s={0.85} color={plan ? '#cfe6ff' : OVERALL} cap={plan ? '#cfe6ff' : CAP} shirt={plan ? '#cfe6ff' : '#d9d2c0'} hl={[-150, -250]} hr={[-100, -280]} />
        <Net gx={1060 - 0.85 * 125} gy={300 - 0.85 * 265} hx={lerp(900, 760, net)} hy={lerp(150, 420, net)} r={36} />
      </g> : null}
      {/* the shutter over the visitors' side */}
      {blind > 0 ? <g>
        <rect x={-10} y={0} width={440} height={640 * blind} fill={P('#4c4639')} opacity={plan ? 0.35 : 1} />
        {Array.from({length: Math.floor(640 * blind / 32)}, (_, i) => <line key={i} x1={-10} x2={430} y1={16 + i * 32} y2={16 + i * 32} stroke={P('#3a352b')} strokeWidth={4} opacity={plan ? 0.4 : 1} />)}
        <rect x={-10} y={640 * blind - 14} width={440} height={14} fill={P('#2a2620')} opacity={plan ? 0.4 : 1} />
      </g> : null}
    </g>
  );
};

/** A small speech bubble with its tail at (x, y), text above it. */
export const Bubble: React.FC<{x: number; y: number; t: string; o?: number; c?: string; left?: boolean}> = ({x, y, t, o = 1, c = '#f3efe6', left}) => {
  if (o <= 0) return null;
  const w = t.length * 17 + 40, bx = left ? x - w + 30 : x - 30;
  return (
    <g opacity={o}>
      <rect x={bx} y={y - 76} width={w} height={56} rx={18} fill={c} />
      <path d={`M${x - 10},${y - 22} L${x + (left ? -4 : 4)},${y} L${x + 12},${y - 22} Z`} fill={c} />
      <text x={bx + w / 2} y={y - 38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill="#1a1d23">{t}</text>
    </g>
  );
};

/** A brass key held at (x, y), pointing down-right. */
export const Key: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(30)`} opacity={o}>
    <circle cx={0} cy={0} r={14} fill="none" stroke={BRASS} strokeWidth={7} />
    <rect x={12} y={-4} width={40} height={8} fill={BRASS} /><rect x={40} y={4} width={6} height={10} fill={BRASS} /><rect x={30} y={4} width={6} height={7} fill={BRASS} />
  </g>
);
/** A net hanging on a wall hook, hook at (x, y). */
export const HungNet: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M0,-6 q8,0 8,8" stroke="#8b929e" strokeWidth={4} fill="none" />
    <line x1={2} y1={4} x2={2} y2={150} stroke="#8a6a44" strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={2} cy={178} rx={30} ry={28} fill="#d8e6e8" fillOpacity={0.12} stroke="#d9dfe2" strokeWidth={4} />
    <path d="M-24,190 Q2,250 28,190" fill="#d8e6e8" fillOpacity={0.12} stroke="#cfdde0" strokeWidth={2} />
    {[-14, 2, 18].map(k => <line key={k} x1={k} y1={156} x2={2} y2={238} stroke="#cfdde0" strokeWidth={1.4} />)}
  </g>
);
/** A small blueprint pinned up, (x, y) top-left. */
export const MiniPlan: React.FC<{x: number; y: number; w?: number; h?: number; o?: number}> = ({x, y, w = 96, h = 70, o = 1}) => (
  <g opacity={o}>
    <rect x={x + 4} y={y + 5} width={w} height={h} fill="#000" opacity={0.4} />
    <rect x={x} y={y} width={w} height={h} fill="#1d4f86" />
    <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} fill="none" stroke="#cfe6ff" strokeWidth={2} />
    <path d={`M${x + 18},${y + h - 20} h${w * 0.4} v${-h * 0.35} h${-w * 0.4} Z M${x + w * 0.62},${y + 20} l12,12`} stroke="#cfe6ff" strokeWidth={2} fill="none" />
    <circle cx={x + w / 2} cy={y + 6} r={5} fill={C.red} />
  </g>
);

// ---------------------------------------------------------------------------------------- the gauge and what plugs in
/** The overflow gauge: a glass tube (x, y top-left, 70 × h) whose water stands at val (0..110), marks at 75, 90, 100,
    a float beside each that lifts when the water reaches it. */
export const Gauge: React.FC<{x: number; y: number; h: number; val: number; f?: number}> = ({x, y, h, val, f = 0}) => {
  const vy = (v: number) => y + h - (v / 110) * h;
  const wy = vy(val);
  return (
    <g>
      <rect x={x - 12} y={y - 24} width={94} height={h + 48} rx={14} fill={STEEL} /><rect x={x - 12} y={y - 24} width={94} height={8} rx={4} fill={STEEL_L} />
      <rect x={x} y={y} width={70} height={h} rx={10} fill="#0b151b" />
      <rect x={x} y={wy} width={70} height={y + h - wy} fill={WATER} /><rect x={x} y={wy} width={70} height={14} fill={WATER_L} opacity={0.5} />
      <path d={`M${x},${wy} q17,${-4 * Math.sin(f / 9)} 35,0 t35,0`} stroke={lt(WATER_L, 0.3)} strokeWidth={3} fill="none" />
      <rect x={x + 10} y={y + 6} width={10} height={h - 12} rx={5} fill="#fff" opacity={0.12} />
      {[75, 90, 100].map(m => {
        const my = vy(m), up = val >= m ? 1 : 0;
        return <g key={m}>
          <line x1={x - 22} x2={x + 6} y1={my} y2={my} stroke="#e6e2d8" strokeWidth={3} />
          <text x={x - 30} y={my + 9} textAnchor="end" fontFamily={mono} fontWeight={700} fontSize={26} fill="#e6e2d8">{m}</text>
          <rect x={x + 82} y={my - 30} width={44} height={56} rx={8} fill="#232a33" stroke="#3a4350" strokeWidth={2} />
          <g transform={`translate(0,${-up * 14})`}><ellipse cx={x + 104} cy={my + 10} rx={15} ry={11} fill={C.red} /><ellipse cx={x + 104} cy={my + 6} rx={15} ry={5} fill="#f1ede4" /></g>
          <circle cx={x + 104} cy={my - 22} r={5} fill={up ? C.gold : '#3a4350'} />
        </g>;
      })}
    </g>
  );
};
/** A wall socket, centre (x, y), 130 square at s = 1. mut 0..1 turns its slots into another shape. */
export const Socket: React.FC<{x: number; y: number; s?: number; mut?: number; label?: string; lit?: number}> = ({x, y, s = 1, mut = 0, label, lit = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {lit > 0 ? <rect x={-76} y={-76} width={152} height={152} rx={26} fill="none" stroke={C.gold} strokeWidth={5} opacity={lit} /> : null}
    <rect x={-62} y={-58} width={124} height={124} rx={18} fill="#000" opacity={0.4} />
    <rect x={-65} y={-65} width={130} height={130} rx={18} fill="#d9d4c6" /><rect x={-65} y={-65} width={130} height={10} rx={5} fill="#efebe0" />
    <circle cx={0} cy={0} r={44} fill="#c4bfb1" />
    <rect x={-26 - 6 * mut} y={-18} width={12 + 10 * mut} height={30 - 12 * mut} rx={3} fill="#2a2620" />
    <rect x={14 - 4 * mut} y={-18} width={12 + 10 * mut} height={30 - 12 * mut} rx={3} fill="#2a2620" />
    <circle cx={0} cy={26} r={7 - 3 * mut} fill="#2a2620" />
    {[-1, 1].map(k => <circle key={k} cx={0} cy={k * 54} r={4} fill="#9a9488" />)}
    {label ? <text x={0} y={102} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={28} fill={C.teal}>{label}</text> : null}
  </g>
);
/** A plug at (x, y) facing left, with its cord running back to (cx, cy). */
export const Plug: React.FC<{x: number; y: number; cx: number; cy: number; c?: string}> = ({x, y, cx, cy, c = '#2d2f36'}) => (
  <g>
    <path d={`M${x + 50},${y} C${x + 120},${y} ${cx - 60},${cy + 40} ${cx},${cy}`} stroke={c} strokeWidth={8} fill="none" />
    <rect x={x} y={y - 22} width={54} height={44} rx={10} fill={c} /><rect x={x} y={y - 22} width={54} height={8} rx={4} fill={lt(c, 0.2)} />
    <rect x={x - 16} y={y - 14} width={18} height={8} fill="#b9b2a2" /><rect x={x - 16} y={y + 6} width={18} height={8} fill="#b9b2a2" />
  </g>
);
/** Three things that could send a warning, each about 150 across, centre (x, y). */
export const Bell: React.FC<{x: number; y: number; s?: number; ring?: number}> = ({x, y, s = 1, ring = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${ring * 8})`}>
    <rect x={-10} y={-80} width={20} height={26} fill="#3a414d" />
    <path d="M-62,30 Q-60,-60 0,-62 Q60,-60 62,30 L74,44 H-74 Z" fill={BRASS} /><path d="M-62,30 Q-60,-60 0,-62 L-10,-60 Q-44,-50 -46,30 Z" fill={lt(BRASS, 0.3)} opacity={0.6} />
    <rect x={-74} y={40} width={148} height={10} rx={5} fill={BRASS_D} /><circle cx={0} cy={60} r={12} fill={BRASS_D} />
  </g>
);
export const Speaker: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={30} y={-24} width={50} height={48} rx={8} fill="#4b5563" />
    <path d="M30,-20 L-60,-66 Q-74,0 -60,66 L30,20 Z" fill="#9aa3b5" /><path d="M30,-20 L-60,-66 Q-66,0 -60,0 L30,0 Z" fill="#b9c1cf" opacity={0.6} />
    <ellipse cx={-62} cy={0} rx={12} ry={66} fill="#5a6474" />
  </g>
);
export const Phone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-60,50 L-44,-4 H44 L60,50 Z" fill="#2b2d33" /><path d="M-44,-4 H44 L48,8 H-48 Z" fill="#43464f" />
    <circle cx={0} cy={22} r={20} fill="#d9d4c6" />{[0, 1, 2, 3, 4, 5, 6, 7].map(i => <circle key={i} cx={13 * Math.cos(i * 0.785)} cy={22 + 13 * Math.sin(i * 0.785)} r={3} fill="#2b2d33" />)}
    <path d="M-62,-16 Q-66,-40 -40,-38 H40 Q66,-40 62,-16 L50,-12 Q44,-24 30,-24 H-30 Q-44,-24 -50,-12 Z" fill="#1d1f24" />
  </g>
);

/** The stand-in: a plain wooden box, 480 × 380 at s = 1, (x, y) top-left, seen cut open: a pen on an arm over a strip of
    paper. pen 0..1 lowers it; glass 0..1 puts a sheet of glass between them; hatch 0..1 opens a hatch in that glass;
    note 0..1 feeds a written slip out of the slot at the bottom. */
export const StandIn: React.FC<{x: number; y: number; s?: number; pen?: number; glass?: number; hatch?: number; note?: number; noteText?: string[]; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, pen = 0, glass = 0, hatch = 0, note = 0, noteText = [], o = 1, children}) => {
  const stop = glass > 0.5 && hatch < 0.5 ? 218 : 252;
  const ty = Math.min(lerp(150, 252, pen), stop), tx = 240;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {note > 0 ? <g>
        <rect x={150} y={330} width={300} height={170 * note} fill={PAPER} /><rect x={150} y={330} width={300} height={12} fill="#000" opacity={0.15} />
        {noteText.map((t, i) => <text key={i} x={168} y={372 + i * 30} fontFamily="'Comic Sans MS', 'Bradley Hand', cursive" fontSize={21} fill={INK} opacity={cl((note * 170 - 34 - i * 30) / 20)}>{t}</text>)}
      </g> : null}
      <rect x={6} y={48} width={480} height={300} rx={10} fill="#000" opacity={0.4} />
      <rect x={0} y={40} width={480} height={300} rx={10} fill={WOOD} /><rect x={0} y={40} width={480} height={14} rx={7} fill={WOOD_L} />
      {[90, 160, 230, 300].map(gy => <path key={gy} d={`M14,${gy} q230,${8} 452,0`} stroke={WOOD_D} strokeWidth={2} fill="none" opacity={0.4} />)}
      <rect x={34} y={74} width={412} height={232} rx={6} fill="#1b1612" />
      <rect x={34} y={74} width={412} height={18} fill="#000" opacity={0.3} />
      {/* paper roll and the strip on the platen */}
      <circle cx={400} cy={140} r={32} fill="#e6dcc4" /><circle cx={400} cy={140} r={10} fill="#8a7a5a" />
      <path d="M432,140 V258 H80" stroke={PAPER} strokeWidth={6} fill="none" />
      <rect x={70} y={262} width={350} height={22} rx={6} fill="#4b5563" /><rect x={70} y={262} width={350} height={6} rx={3} fill="#6b7586" />
      <rect x={150} y={330} width={300} height={8} fill="#0d0a08" />
      {/* the glass, with its hatch */}
      {glass > 0 ? <g opacity={glass}>
        <rect x={60} y={222} width={140} height={12} fill="#9fd2df" opacity={0.6} /><rect x={290} y={222} width={140} height={12} fill="#9fd2df" opacity={0.6} />
        <g transform={`rotate(${-hatch * 70},200,228)`}><rect x={200} y={222} width={90} height={12} fill={hatch > 0 || true ? '#9fd2df' : '#9fd2df'} opacity={0.6} /></g>
        <rect x={60} y={222} width={370} height={3} fill="#e8fbff" opacity={0.7} />
      </g> : null}
      {/* the pen on its arm */}
      <circle cx={90} cy={110} r={14} fill="#6b7586" />
      <path d={`M90,110 L${tx},${ty - 96}`} stroke="#8b929e" strokeWidth={10} strokeLinecap="round" />
      <g transform={`translate(${tx},${ty})`}><path d="M-9,-100 h18 v78 l-9,22 l-9,-22 Z" fill="#2f5f9e" /><path d="M-9,-100 h6 v78 l-6,0 Z" fill="#4a7fc0" /><path d="M-4,-14 l4,14 l4,-14 Z" fill="#111" /></g>
      {children}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- passes on spring reels
/** A visitor's pass, top centre (x, y): a card on a clip; red for the writer's. */
export const Pass: React.FC<{x: number; y: number; s?: number; t: string; red?: boolean; rot?: number; o?: number}> = ({x, y, s = 1, t, red, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-8} y={-6} width={16} height={22} rx={3} fill="#9aa3b5" />
    <rect x={-52} y={16} width={104} height={136} rx={12} fill="#000" opacity={0.35} transform="translate(4,6)" />
    <rect x={-52} y={16} width={104} height={136} rx={12} fill={red ? '#c94a46' : '#e9e4d6'} />
    <rect x={-52} y={16} width={104} height={34} rx={12} fill={red ? '#8f2e2b' : '#3f6f9e'} /><rect x={-52} y={36} width={104} height={14} fill={red ? '#8f2e2b' : '#3f6f9e'} />
    <rect x={-20} y={22} width={40} height={8} rx={4} fill="#16181d" opacity={0.6} />
    <text x={0} y={110} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={t.length > 4 ? 26 : 32} fill={red ? '#fff' : '#1a1d23'}>{t}</text>
  </g>
);
/** The attendant's board seen large: four reader hooks and the writer's hook. out[i] 0..1 says how far pass i has gone
    towards to[i]; wout the same for the writer's pass. Hooks at hookAt(i), i = 4 for the writer's. */
export const hookAt = (x: number, y: number, i: number): Pt => i < 4 ? [x + 110 + i * 150, y + 170] : [x + 760, y + 170];
export const PassBoard: React.FC<{x: number; y: number; readers: number; writer: boolean; out?: number[]; to?: Pt[]; wout?: number; wto?: Pt; glowW?: number}> = ({x, y, readers, writer, out = [], to = [], wout = 0, wto, glowW = 0}) => {
  const hook = (i: number) => hookAt(x, y, i);
  const pos = (i: number, p: number, dst?: Pt): Pt => { const h = hook(i); if (!dst || p <= 0) return h; const k = smooth(p); return [lerp(h[0], dst[0], k), lerp(h[1], dst[1], k) - Math.sin(k * Math.PI) * 60]; };
  return (
    <g>
      <rect x={x + 10} y={y + 14} width={900} height={470} rx={18} fill="#000" opacity={0.45} />
      <rect x={x} y={y} width={900} height={470} rx={18} fill="#3b2f22" stroke={BRASS} strokeWidth={4} />
      <rect x={x + 18} y={y + 18} width={864} height={434} rx={10} fill="#18150f" />
      <text x={x + 50} y={y + 82} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#d9d0bd">readers</text>
      <text x={x + 260} y={y + 84} fontFamily={mono} fontWeight={700} fontSize={50} fill={C.gold}>{readers}</text>
      <text x={x + 560} y={y + 82} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#d9d0bd">writer</text>
      <text x={x + 750} y={y + 84} fontFamily={mono} fontWeight={700} fontSize={44} fill={writer ? C.red : C.green}>{writer ? 'yes' : 'no'}</text>
      <line x1={x + 640} y1={y + 120} x2={x + 640} y2={y + 430} stroke="#3b2f22" strokeWidth={4} />
      {[0, 1, 2, 3, 4].map(i => { const h = hook(i); return <g key={i}>
        <path d={`M${h[0] - 12},${h[1] - 20} h24 v8 h-24 Z`} fill="#8b929e" />
        <path d={`M${h[0]},${h[1] - 14} v16 q0,14 -12,14`} stroke="#c5ccd8" strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={h[0]} cy={h[1] - 34} r={i < 4 ? 14 : 18} fill="#2b313b" stroke="#5a6474" strokeWidth={3} />
        <text x={h[0]} y={h[1] - 27} textAnchor="middle" fontFamily={mono} fontSize={18} fontWeight={700} fill="#9aa3b5">{i < 4 ? i + 1 : 'W'}</text>
      </g>; })}
      {glowW > 0 ? <rect x={x + 676} y={y + 150} width={168} height={260} rx={14} fill="none" stroke={C.red} strokeWidth={5} opacity={glowW} /> : null}
      {[0, 1, 2, 3].map(i => { const p = pos(i, out[i] ?? 0, to[i]); const h = hook(i); return <g key={i}>
        {(out[i] ?? 0) > 0.02 ? <line x1={h[0]} y1={h[1] - 34} x2={p[0]} y2={p[1]} stroke="#c5ccd8" strokeWidth={2} strokeDasharray="5 4" /> : null}
        <Pass x={p[0]} y={p[1]} t="Ref" s={1 - 0.25 * smooth(out[i] ?? 0)} />
      </g>; })}
      {(() => { const p = pos(4, wout, wto); return <Pass x={p[0]} y={p[1]} t="RefMut" red s={1.25} />; })()}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- one leak, three stations
/** A pipe joint with a drip, at (x, y); puddle 0..1 widens the water under it; cloth 0..1 wipes. */
export const Drip: React.FC<{x: number; y: number; f: number; puddle?: number; cloth?: number}> = ({x, y, f, puddle = 0, cloth = 0}) => {
  const t = (f % 40) / 40;
  return (
    <g>
      <rect x={x - 120} y={y - 200} width={240} height={26} fill="#5a6474" /><rect x={x - 120} y={y - 200} width={240} height={6} fill="#7d8796" />
      <rect x={x - 20} y={y - 212} width={40} height={50} rx={6} fill="#6b7586" />
      <ellipse cx={x} cy={y - 156 + t * 150} rx={7} ry={10} fill={WATER_L} opacity={1 - t * 0.3} />
      {puddle > 0 ? <ellipse cx={x} cy={y} rx={30 + 150 * puddle} ry={8 + 26 * puddle} fill={WATER} opacity={0.8} /> : <ellipse cx={x} cy={y} rx={22} ry={6} fill={WATER} opacity={0.7 * (1 - cloth)} />}
      {cloth > 0 ? <g transform={`translate(${x - 40 + 60 * Math.sin(cloth * Math.PI * 2)},${y - 14})`}><path d="M-34,0 q10,-20 34,-16 q30,-6 36,12 q-6,14 -36,12 q-26,6 -34,-8 Z" fill="#d97a4a" /><path d="M-20,-6 q20,-6 40,0" stroke="#b55a30" strokeWidth={3} fill="none" /></g> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- pump room
/** A small pump: a motor block with a flywheel; rot is the wheel's angle in degrees. g drains its colour. */
export const Pump: React.FC<{x: number; y: number; rot?: number; g?: number; s?: number}> = ({x, y, rot = 0, g = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-46} y={-30} width={92} height={60} rx={10} fill={grey('#3f7a69', g)} /><rect x={-46} y={-30} width={92} height={10} rx={5} fill={grey('#5aa08a', g)} />
    {[-24, -8, 8, 24].map(k => <line key={k} x1={k} x2={k} y1={-14} y2={22} stroke={grey('#2c5a4c', g)} strokeWidth={4} />)}
    <g transform={`translate(58,0) rotate(${rot})`}>
      <circle r={30} fill={grey('#7a8494', g)} /><circle r={22} fill={grey('#4b5563', g)} />
      {[0, 60, 120].map(a => <rect key={a} x={-3} y={-28} width={6} height={56} fill={grey('#9aa3b5', g)} transform={`rotate(${a})`} />)}
      <circle r={7} fill={grey(BRASS, g)} />
    </g>
  </g>
);
/** A round pressure gauge, centre (x, y), needle at k (0..1 of its sweep). */
export const Dial: React.FC<{x: number; y: number; k: number; r?: number; label?: string}> = ({x, y, k, r = 80, label}) => {
  const a = (-210 + 240 * k) * Math.PI / 180;
  return (
    <g>
      <line x1={x} y1={y + r} x2={x} y2={y + r + 120} stroke="#3a414d" strokeWidth={16} />
      <circle cx={x} cy={y} r={r + 12} fill="#3a414d" /><circle cx={x} cy={y} r={r} fill="#ece6d6" />
      {Array.from({length: 9}, (_, i) => { const t = (-210 + 30 * i) * Math.PI / 180; return <line key={i} x1={x + Math.cos(t) * (r - 6)} y1={y + Math.sin(t) * (r - 6)} x2={x + Math.cos(t) * (r - 18)} y2={y + Math.sin(t) * (r - 18)} stroke="#2a2620" strokeWidth={3} />; })}
      <path d={`M${x + Math.cos(-210 * Math.PI / 180) * (r - 10)},${y + Math.sin(-210 * Math.PI / 180) * (r - 10)} A${r - 10},${r - 10} 0 0 1 ${x + Math.cos(-150 * Math.PI / 180) * (r - 10)},${y + Math.sin(-150 * Math.PI / 180) * (r - 10)}`} stroke={C.red} strokeWidth={6} fill="none" />
      <line x1={x} y1={y} x2={x + Math.cos(a) * (r - 16)} y2={y + Math.sin(a) * (r - 16)} stroke="#b3302a" strokeWidth={5} strokeLinecap="round" />
      <circle cx={x} cy={y} r={8} fill="#2a2620" />
      {label ? <text x={x} y={y + 36} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill="#2a2620">{label}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- intercom
/** A wall intercom, (x, y) its top-left, 120 × 150 at s = 1: a grille, a call button (press 0..1) and a lamp (0..1). */
export const Intercom: React.FC<{x: number; y: number; s?: number; press?: number; lamp?: number; o?: number}> = ({x, y, s = 1, press = 0, lamp = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={4} y={8} width={120} height={150} rx={14} fill="#000" opacity={0.4} />
    <rect x={0} y={0} width={120} height={150} rx={14} fill="#d9d2c0" stroke="#8e8775" strokeWidth={3} />
    {Array.from({length: 5}, (_, i) => <rect key={i} x={24} y={20 + i * 12} width={72} height={5} rx={2.5} fill="#5f5a4e" />)}
    <circle cx={60} cy={112} r={22} fill="#8e8775" />
    <circle cx={60} cy={112 + press * 3} r={17 - press * 2} fill={press > 0.5 ? '#b3302a' : '#d9534a'} />
    <circle cx={100} cy={84} r={7} fill={lamp > 0 ? mix('#3a3f33', '#9be38f', lamp) : '#3a3f33'} />
    {lamp > 0 ? <circle cx={100} cy={84} r={16} fill="#9be38f" opacity={0.3 * lamp} /> : null}
  </g>
);
/** A ceiling lamp with a cone of light; on 0..1. */
export const CeilLamp: React.FC<{x: number; y: number; on?: number; len?: number; w?: number}> = ({x, y, on = 0, len = 300, w = 260}) => (
  <g>
    {on > 0 ? <path d={`M${x - 30},${y + 26} L${x - w / 2},${y + len} L${x + w / 2},${y + len} L${x + 30},${y + 26} Z`} fill="#ffe7a0" opacity={0.16 * on} /> : null}
    <line x1={x} y1={y - 30} x2={x} y2={y} stroke="#3a414d" strokeWidth={4} />
    <path d={`M${x - 36},${y + 26} Q${x},${y - 14} ${x + 36},${y + 26} Z`} fill="#4b5563" />
    <ellipse cx={x} cy={y + 26} rx={18} ry={7} fill={on > 0 ? mix('#5a5a50', '#fff3c4', on) : '#5a5a50'} />
  </g>
);
/** Something that isn't a node: a jagged, wrongly coloured shape for "freed memory reused". */
export const WrongShape: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <path d="M-150,-30 L-110,-52 L-40,-40 L10,-58 L90,-36 L150,-50 L132,10 L150,46 L60,38 L0,56 L-70,40 L-140,50 L-128,8 Z" fill="#5b3b6e" stroke="#a46bc4" strokeWidth={4} />
    <text y={12} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill="#d8b4ef">0x7f3a</text>
  </g>
);
