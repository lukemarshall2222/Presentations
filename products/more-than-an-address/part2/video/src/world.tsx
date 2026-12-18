// The Last One Out's world: a mountain hut. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack} from './palette';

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
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
/** Piecewise-linear keyframes: knots [[frame, value], ...] (frames strictly increasing), eased per segment. */
export const keys = (f: number, K: [number, number][], ease = true) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) {
    const [f0, v0] = K[i], [f1, v1] = K[i + 1];
    if (f < f1) { const t = (f - f0) / Math.max(1, f1 - f0); return lerp(v0, v1, ease ? smooth(t) : t); }
  }
  return K[K.length - 1][1];
};

export const LOG = '#6e4b31', LOG_L = '#8d6343', LOG_D = '#3c281a', PINE = '#a7774c', SNOW = '#e3e9f1', SNOW_D = '#aebbcc', NIGHT = '#1b2333';
export const IRON = '#2a2c32', IRON_L = '#4a4e58', BRASS = '#d4a54a', PAPER = '#efe6cf', INK = '#2a2520', SKIN = '#d6ad88';
export const PARKA = ['#b5473b', '#3f6f9e', '#4e7d55', '#c3953a', '#7a5a9e'];

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------------------------------- people
type Pt = [number, number];
const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
export type WalkerProps = {
  x: number; y: number; s?: number; color?: string; hat?: 'beanie' | 'hood' | 'cap'; hatColor?: string; o?: number;
  walk?: number;              // walk phase in radians; undefined = standing
  hl?: Pt; hr?: Pt;           // hand targets in figure units (feet at 0,0; about 400 tall)
  back?: boolean;             // seen from behind (pack showing)
  pack?: boolean; lean?: number; sit?: boolean; children?: React.ReactNode; under?: React.ReactNode;
};
/** A walker in a quilted parka, hat and mittens, as a solid figure. Feet at (x, y), 400·s tall. */
export const Walker: React.FC<WalkerProps> = ({x, y, s = 1, color = PARKA[0], hat = 'beanie', hatColor, o = 1, walk, hl, hr, back, pack = true, lean = 0, sit, children, under}) => {
  const hc = hatColor ?? (hat === 'hood' ? dk(color, 0.12) : '#d8d2c4');
  const sw = walk === undefined ? 0 : Math.sin(walk), bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 6;
  const L: Pt = hl ?? [-78 - sw * 24, -132 + Math.abs(sw) * 10], Rr: Pt = hr ?? [78 + sw * 24, -132 + Math.abs(sw) * 10];
  const sl: Pt = [-58, -268], sr: Pt = [58, -268];
  const arm = (a: Pt, h: Pt, bend: number, c: string) => {
    const e = joint(a, h, 76, 70, bend);
    return <g>
      <path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`} stroke={c} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${a[0]},${a[1]} L${e[0]},${e[1]}`} stroke="#000" strokeOpacity={0.12} strokeWidth={6} strokeDasharray="4 16" fill="none" />
      <circle cx={h[0]} cy={h[1]} r={17} fill="#2d2f36" /><circle cx={h[0] - 4} cy={h[1] - 5} r={6} fill="#4a4d57" />
    </g>;
  };
  const leg = (hx: number, ph: number, c: string) => {
    if (sit) return <g><path d={`M${hx},-112 L${hx + 6},-112 L${hx + 10},-20`} stroke={c} strokeWidth={32} strokeLinejoin="round" fill="none" /><path d={`M${hx - 18},-4 q0,-24 20,-24 q14,6 30,10 q8,4 8,14 Z`} fill="#3a2a20" /></g>;
    const a = ph * 0.42, fx = hx + Math.sin(a) * 96;
    return <g><path d={`M${hx},-112 L${(hx + fx) / 2 + (walk === undefined ? 0 : 5)},-58 L${fx},-14`} stroke={c} strokeWidth={32} strokeLinejoin="round" strokeLinecap="butt" fill="none" />
      <path d={`M${fx - 20},2 q0,-24 20,-24 q14,6 30,10 q8,4 8,14 Z`} fill="#3a2a20" /><rect x={fx - 20} y={-2} width={58} height={5} fill="#1a1410" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={3} rx={80} ry={10} fill="#000" opacity={0.28} />
      {leg(22, -sw, '#2b3040')}{leg(-22, sw, '#323849')}
      <g transform={`translate(0,${bob}) rotate(${lean},0,-100)`}>
        {under}
        {pack && !back ? <rect x={-62} y={-300} width={124} height={170} rx={26} fill="#4a3c2c" /> : null}
        {/* parka */}
        <path d="M-30,-300 C-62,-296 -74,-276 -74,-246 L-66,-190 L-80,-96 Q0,-82 80,-96 L66,-190 L74,-246 C74,-276 62,-296 30,-300 Z" fill={color} />
        {[-250, -214, -176, -138].map((yy, i) => <path key={i} d={`M${-72 + i * 1.5},${yy} Q0,${yy + 9} ${72 - i * 1.5},${yy}`} stroke={dk(color, 0.3)} strokeWidth={3.5} fill="none" opacity={0.7} />)}
        <path d="M14,-300 L30,-300 C62,-296 74,-276 74,-246 L66,-190 L80,-96 Q48,-88 14,-86 Z" fill="#000" opacity={0.16} />
        <path d="M-28,-298 C-40,-292 -52,-280 -58,-262 L-50,-262 C-44,-276 -36,-286 -24,-292 Z" fill="#fff" opacity={0.18} />
        {back ? null : <>
          <line x1={0} y1={-292} x2={0} y2={-90} stroke={dk(color, 0.45)} strokeWidth={4} />
          {pack ? <><path d="M-44,-296 L-36,-160" stroke="#3a2e22" strokeWidth={11} /><path d="M44,-296 L36,-160" stroke="#3a2e22" strokeWidth={11} /></> : null}
        </>}
        {pack && back ? <g>
          <path d="M-40,-296 L-40,-322 Q0,-338 40,-322 L40,-296" fill="#5b4a36" />
          <rect x={-54} y={-300} width={108} height={180} rx={24} fill="#5b4a36" /><rect x={-54} y={-300} width={20} height={180} rx={10} fill="#fff" opacity={0.08} />
          <rect x={-42} y={-226} width={84} height={70} rx={14} fill="#6d5940" /><rect x={-42} y={-226} width={84} height={12} rx={6} fill="#4a3a28" />
          <rect x={-58} y={-138} width={116} height={14} rx={7} fill="#3a2e22" />
        </g> : null}
        {/* collar and head */}
        <path d="M-34,-306 Q0,-292 34,-306 L30,-286 Q0,-276 -30,-286 Z" fill={dk(color, 0.2)} />
        <ellipse cx={0} cy={-340} rx={29} ry={34} fill={back ? '#3a2c22' : SKIN} />
        {back ? null : <path d="M9,-372 A29,34 0 0 1 9,-307 Q22,-340 9,-372 Z" fill="#000" opacity={0.13} />}
        {hat === 'beanie' ? <g><path d="M-31,-340 C-34,-392 34,-392 31,-340 Z" fill={hc} /><rect x={-33} y={-352} width={66} height={14} rx={6} fill={dk(hc, 0.15)} /><circle cx={0} cy={-392} r={11} fill={dk(hc, 0.08)} /></g> : null}
        {hat === 'hood' ? <g><path d="M-40,-300 C-50,-350 -36,-390 0,-392 C36,-390 50,-350 40,-300 C30,-312 32,-350 0,-366 C-32,-350 -30,-312 -40,-300 Z" fill={hc} /><path d="M-38,-302 C-44,-346 -32,-382 0,-384 C32,-382 44,-346 38,-302" stroke="#e8e0cc" strokeWidth={7} fill="none" strokeDasharray="3 4" /></g> : null}
        {hat === 'cap' ? <g><path d="M-31,-344 C-34,-388 34,-388 31,-344 Z" fill={hc} /><path d="M-6,-352 Q30,-358 52,-346 Q30,-340 -6,-344 Z" fill={dk(hc, 0.2)} /></g> : null}
        {arm(sl, L, 1, lt(color, 0.03))}
        {arm(sr, Rr, -1, dk(color, 0.12))}
        {children}
      </g>
    </g>
  );
};
/** A walker seen from above (top-down plans): shoulders, pack and head. */
export const WalkerTop: React.FC<{x: number; y: number; rot?: number; s?: number; color?: string; o?: number; step?: number; tool?: boolean}> = ({x, y, rot = 0, s = 1, color = PARKA[0], o = 1, step = 0, tool}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <ellipse cx={4} cy={6} rx={36} ry={26} fill="#000" opacity={0.22} />
    <ellipse cx={-6 + 8 * Math.sin(step)} cy={-14} rx={10} ry={8} fill="#2b3040" /><ellipse cx={-6 - 8 * Math.sin(step)} cy={14} rx={10} ry={8} fill="#2b3040" />
    <ellipse cx={0} cy={0} rx={22} ry={34} fill={color} />
    <rect x={-22} y={-20} width={16} height={40} rx={6} fill="#4a3c2c" />
    <circle cx={6} cy={0} r={14} fill="#d8d2c4" /><circle cx={9} cy={-3} r={5} fill="#fff" opacity={0.35} />
    {tool ? <g><line x1={10} y1={26} x2={60} y2={40} stroke="#7a5a3a" strokeWidth={6} strokeLinecap="round" /><rect x={52} y={28} width={22} height={26} rx={4} fill="#5e646f" /></g> : null}
  </g>
);

// ---------------------------------------------------------------------------------------- the hut, inside
export const FLOOR = 812;
export const DOOR = {x: 110, y: 330, w: 220, h: 482};
export const WIN = {x: 640, y: 286, w: 270, h: 226};
export const STOVE = {x: 1290, y: 590, w: 230, h: 222};
export const PIPE_X = 1405;
export const LAMPS: Pt[] = [[470, 200], [1080, 200], [1580, 200]];
export const REG = {x: 384, y: 560};          // the register's lectern, top-left of its book
export const SINK = {x: 1632, y: 610, w: 200};
/** Where the count plate screws on to the stove's front. */
export const STOVE_PLATE: Pt = [STOVE.x + STOVE.w / 2, STOVE.y + 44];

/** The log walls and plank floor. warm 0..1 tints the wall with firelight. */
export const HutShell: React.FC<{warm?: number; dark?: number}> = ({warm = 0.6, dark = 0}) => {
  const id = useUid();
  return (
    <g>
      <defs>
        <radialGradient id={id + 'w'} cx={STOVE.x + 115} cy={STOVE.y + 120} r={1300} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffb466" stopOpacity={0.32 * warm} /><stop offset="0.5" stopColor="#ff9a4a" stopOpacity={0.12 * warm} /><stop offset="1" stopColor="#000" stopOpacity={0.35} />
        </radialGradient>
      </defs>
      <rect x={-60} y={-60} width={2040} height={FLOOR + 60} fill={LOG} />
      {Array.from({length: 13}, (_, i) => {
        const y = -40 + i * 66;
        return <g key={i}>
          <rect x={-60} y={y} width={2040} height={62} rx={30} fill={i % 2 ? LOG : mix(LOG, LOG_L, 0.25)} />
          <rect x={-60} y={y + 6} width={2040} height={9} fill="#fff" opacity={0.06} />
          <rect x={-60} y={y + 46} width={2040} height={16} fill="#000" opacity={0.22} />
          <rect x={-60} y={y + 60} width={2040} height={6} fill="#22160e" />
          {Array.from({length: 5}, (_, k) => { const kx = 200 + 380 * k + 300 * rnd('k' + i + k); return <ellipse key={k} cx={kx} cy={y + 26} rx={9 + 6 * rnd('r' + i + k)} ry={6} fill={LOG_D} opacity={0.6} />; })}
        </g>;
      })}
      {/* floor */}
      <rect x={-60} y={FLOOR} width={2040} height={330} fill="#4d3524" />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={-60} x2={1980} y1={FLOOR + 14 + i * i * 7 + i * 20} y2={FLOOR + 14 + i * i * 7 + i * 20} stroke="#2e1f15" strokeWidth={3} />)}
      {Array.from({length: 26}, (_, i) => { const x = -60 + i * 80; return <line key={i} x1={960 + (x - 960) * 0.55} y1={FLOOR} x2={960 + (x - 960) * 1.6} y2={1140} stroke="#2e1f15" strokeWidth={2.5} opacity={0.6} />; })}
      <rect x={-60} y={FLOOR - 10} width={2040} height={14} fill="#2c1d13" />
      <rect x={-60} y={-60} width={2040} height={1200} fill={`url(#${id}w)`} />
      {dark > 0 ? <rect x={-60} y={-60} width={2040} height={1200} fill="#05070b" opacity={dark} /> : null}
    </g>
  );
};

/** The door, in its frame. open 0..1 swings it inwards (the leaf narrows towards the hinge on the left);
    outside is what shows through the opening. */
export const Door: React.FC<{open?: number; outside?: React.ReactNode; d?: typeof DOOR; light?: number}> = ({open = 0, outside, d = DOOR, light = 0}) => {
  const id = useUid();
  const c = Math.cos(open * Math.PI * 0.46), lw = d.w * c, bulge = Math.sin(open * Math.PI * 0.46) * 46;
  return (
    <g>
      <clipPath id={id}><rect x={d.x} y={d.y} width={d.w} height={d.h} /></clipPath>
      <rect x={d.x - 22} y={d.y - 22} width={d.w + 44} height={d.h + 22} fill={LOG_D} />
      <rect x={d.x - 14} y={d.y - 14} width={d.w + 28} height={d.h + 14} fill="#5a3e28" />
      <g clipPath={`url(#${id})`}>
        <rect x={d.x} y={d.y} width={d.w} height={d.h} fill={NIGHT} />
        {outside ?? <g>
          <rect x={d.x} y={d.y} width={d.w} height={d.h} fill="#9fb6d4" />
          <path d={`M${d.x},${d.y + d.h * 0.55} L${d.x + d.w * 0.4},${d.y + d.h * 0.3} L${d.x + d.w * 0.7},${d.y + d.h * 0.45} L${d.x + d.w},${d.y + d.h * 0.25} L${d.x + d.w},${d.y + d.h} L${d.x},${d.y + d.h} Z`} fill="#dfe8f3" />
          <rect x={d.x} y={d.y + d.h * 0.72} width={d.w} height={d.h * 0.28} fill={SNOW} />
        </g>}
      </g>
      {/* light thrown on the floor */}
      {open > 0.02 ? <path d={`M${d.x},${d.y + d.h} L${d.x + d.w},${d.y + d.h} L${d.x + d.w + 420 * open},${d.y + d.h + 260} L${d.x - 60},${d.y + d.h + 260} Z`} fill="#dce8ff" opacity={0.16 * open * (0.6 + light)} /> : null}
      {/* the leaf, hinged on the left, swinging in */}
      <g>
        <path d={`M${d.x},${d.y} L${d.x + lw},${d.y - bulge * 0.35} L${d.x + lw},${d.y + d.h + bulge * 0.35} L${d.x},${d.y + d.h} Z`} fill={mix('#7a5234', '#3f2a1a', open * 0.5)} />
        {[0.18, 0.5, 0.82].map((k, i) => <line key={i} x1={d.x + lw * 0.06} x2={d.x + lw * 0.94} y1={d.y + d.h * k} y2={d.y + d.h * k + (k - 0.5) * bulge * 0.7} stroke="#3a2617" strokeWidth={10} opacity={0.75} />)}
        {Array.from({length: 4}, (_, i) => <line key={i} x1={d.x + lw * (i + 1) / 5} x2={d.x + lw * (i + 1) / 5} y1={d.y + 6} y2={d.y + d.h - 6} stroke="#2e1e12" strokeWidth={3} opacity={0.5} />)}
        <circle cx={d.x + lw * 0.86} cy={d.y + d.h * 0.52} r={10} fill={BRASS} />
      </g>
    </g>
  );
};
/** The door handle's position for a given opening. */
export const doorHandle = (open: number, d = DOOR): Pt => [d.x + d.w * Math.cos(open * Math.PI * 0.46) * 0.86, d.y + d.h * 0.52];

/** The window on the back wall: snow and sky outside; light 0..1; pile 0..1 of empty fuel cans outside. */
export const Window: React.FC<{light?: number; pile?: number; shut?: number; w?: typeof WIN; night?: number}> = ({light = 1, pile = 0, shut = 0, w = WIN, night = 0}) => {
  const id = useUid();
  const sky = mix(mix('#8eaacb', '#cfdcec', light), '#101828', night);
  // cans pile up from the ground in rows
  const cans: React.ReactNode[] = [];
  const n = Math.round(pile * 30);
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 6), k = i % 6;
    const cx = w.x + 26 + k * 44 + (row % 2) * 20 + 8 * (rnd('cx' + i) - 0.5), cy = w.y + w.h - 22 - row * 40 + 6 * rnd('cy' + i);
    cans.push(<g key={i} transform={`translate(${cx},${cy}) rotate(${(rnd('cr' + i) - 0.5) * 50})`}>
      <rect x={-19} y={-23} width={38} height={46} rx={5} fill={['#8a3b30', '#3d5f7e', '#6b6f78'][i % 3]} /><rect x={-19} y={-23} width={38} height={8} fill="#000" opacity={0.3} />
      <rect x={-13} y={-12} width={9} height={26} fill="#fff" opacity={0.2} /><rect x={8} y={-23} width={10} height={6} rx={2} fill="#2a2a2a" />
    </g>);
  }
  return (
    <g>
      <clipPath id={id}><rect x={w.x} y={w.y} width={w.w} height={w.h} /></clipPath>
      <rect x={w.x - 26} y={w.y - 24} width={w.w + 52} height={w.h + 58} fill={LOG_D} />
      <g clipPath={`url(#${id})`}>
        <rect x={w.x} y={w.y} width={w.w} height={w.h} fill={sky} />
        <path d={`M${w.x},${w.y + w.h * 0.6} L${w.x + w.w * 0.3},${w.y + w.h * 0.35} L${w.x + w.w * 0.55},${w.y + w.h * 0.5} L${w.x + w.w * 0.8},${w.y + w.h * 0.28} L${w.x + w.w},${w.y + w.h * 0.42} L${w.x + w.w},${w.y + w.h} L${w.x},${w.y + w.h} Z`} fill={mix(mix('#c9d6e6', '#f2f6fb', light), '#1c2638', night)} />
        <rect x={w.x} y={w.y + w.h * 0.8} width={w.w} height={w.h * 0.2} fill={mix(SNOW, '#2a3446', night)} />
        {cans}
        {/* the shutter closing from the top */}
        {shut > 0 ? <rect x={w.x} y={w.y} width={w.w} height={w.h * shut} fill="#5a3e28" /> : null}
        {shut > 0 ? Array.from({length: 6}, (_, i) => <line key={i} x1={w.x} x2={w.x + w.w} y1={w.y + w.h * shut - 6 - i * 34} y2={w.y + w.h * shut - 6 - i * 34} stroke="#3a2617" strokeWidth={4} />) : null}
      </g>
      <rect x={w.x + w.w / 2 - 6} y={w.y} width={12} height={w.h} fill="#5a3e28" /><rect x={w.x} y={w.y + w.h / 2 - 6} width={w.w} height={12} fill="#5a3e28" />
      <rect x={w.x - 6} y={w.y - 6} width={w.w + 12} height={w.h + 12} fill="none" stroke="#5a3e28" strokeWidth={14} />
      <rect x={w.x - 34} y={w.y + w.h + 10} width={w.w + 68} height={20} rx={4} fill="#8a6244" /><rect x={w.x - 34} y={w.y + w.h + 26} width={w.w + 68} height={6} fill="#000" opacity={0.3} />
    </g>
  );
};

/** A wall oil lamp: bracket, brass fount, glass chimney, flame and glow. on 0..1. */
export const Lamp: React.FC<{x: number; y: number; on?: number; s?: number; f?: number}> = ({x, y, on = 1, s = 1, f = 0}) => {
  const id = useUid();
  const fl = on * (1 + 0.04 * Math.sin(f / 3.1 + x) + 0.03 * Math.sin(f / 1.7));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#ffd890" stopOpacity={0.55} /><stop offset="0.4" stopColor="#ffb050" stopOpacity={0.18} /><stop offset="1" stopColor="#ffb050" stopOpacity={0} /></radialGradient></defs>
      {on > 0.01 ? <circle cx={0} cy={-10} r={230} fill={`url(#${id})`} opacity={fl} /> : null}
      <path d="M-46,60 L-6,60 L-6,46 L-30,46 Z" fill="#2b2b2f" /><rect x={-50} y={10} width={10} height={64} rx={3} fill="#2b2b2f" />
      <ellipse cx={0} cy={58} rx={30} ry={12} fill={dk(BRASS, 0.3)} />
      <path d="M-26,56 C-30,30 -20,18 0,18 C20,18 30,30 26,56 Z" fill={BRASS} /><path d="M6,20 C20,22 28,32 26,56 L14,56 C16,36 12,26 6,20 Z" fill="#000" opacity={0.2} />
      <rect x={-12} y={8} width={24} height={12} rx={3} fill={dk(BRASS, 0.2)} />
      <path d="M-14,8 C-22,-14 -22,-34 -10,-56 L10,-56 C22,-34 22,-14 14,8 Z" fill={rgba('#e8f0ff', 0.16 + 0.12 * on)} stroke={rgba('#ffffff', 0.45)} strokeWidth={2} />
      {on > 0.01 ? <path d={`M0,${2 - 30 * fl} C-8,-12 -7,-2 0,4 C7,-2 8,-12 0,${2 - 30 * fl} Z`} fill="#ffcf6a" opacity={Math.min(1, on * 1.4)} /> : null}
      {on > 0.01 ? <path d={`M0,${-6 - 14 * fl} C-3,-6 -3,-1 0,2 C3,-1 3,-6 0,${-6 - 14 * fl} Z`} fill="#fff6d8" opacity={on} /> : null}
    </g>
  );
};

/** The stove: cast-iron box on legs, glowing fire door, pipe to the ceiling with a damper. fire 0..1; damper 0 shut..1 open. */
export const Stove: React.FC<{fire?: number; damper?: number; f?: number; plate?: React.ReactNode; banked?: number}> = ({fire = 1, damper = 1, f = 0, plate, banked = 0}) => {
  const id = useUid();
  const {x, y, w, h} = STOVE;
  const fl = fire * (1 + 0.06 * Math.sin(f / 2.3) + 0.04 * Math.sin(f / 1.3));
  return (
    <g>
      <defs>
        <radialGradient id={id}><stop offset="0" stopColor="#ffb560" stopOpacity={0.5} /><stop offset="0.5" stopColor="#ff7a30" stopOpacity={0.14} /><stop offset="1" stopColor="#ff7a30" stopOpacity={0} /></radialGradient>
        <linearGradient id={id + 'f'} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffe08a" /><stop offset="0.5" stopColor="#ff8a2a" /><stop offset="1" stopColor="#c0361a" /></linearGradient>
      </defs>
      {fire > 0.01 ? <ellipse cx={x + w / 2} cy={y + h * 0.62} rx={520} ry={380} fill={`url(#${id})`} opacity={fl} /> : null}
      {/* pipe */}
      <rect x={PIPE_X - 26} y={-60} width={52} height={y + 60} fill={IRON} /><rect x={PIPE_X - 26} y={-60} width={14} height={y + 60} fill="#fff" opacity={0.06} />
      {[120, 300].map(yy => <rect key={yy} x={PIPE_X - 30} y={yy} width={60} height={10} fill={IRON_L} />)}
      {/* damper: a disc in the pipe with a handle; turns from edge-on (open) to face-on (shut) */}
      <g transform={`translate(${PIPE_X},430)`}>
        <ellipse cx={0} cy={0} rx={24} ry={Math.max(2, 22 * (1 - damper))} fill="#15161a" stroke={IRON_L} strokeWidth={3} />
        <line x1={24} y1={0} x2={70} y2={-26 + 52 * damper * 0} stroke="#15161a" strokeWidth={8} strokeLinecap="round" transform={`rotate(${lerp(-70, 0, damper)},24,0)`} />
        <circle cx={0} cy={0} r={5} fill={BRASS} />
      </g>
      {/* body */}
      <rect x={x + 18} y={y + h - 4} width={18} height={30} fill={IRON} /><rect x={x + w - 36} y={y + h - 4} width={18} height={30} fill={IRON} />
      <ellipse cx={x + w / 2} cy={y + h + 26} rx={w * 0.62} ry={14} fill="#000" opacity={0.4} />
      <rect x={x} y={y} width={w} height={h} rx={12} fill={IRON} />
      <rect x={x - 12} y={y - 18} width={w + 24} height={26} rx={8} fill={IRON_L} />
      <rect x={x + w - 40} y={y + 8} width={34} height={h - 16} fill="#000" opacity={0.22} />
      <rect x={x + 8} y={y + 8} width={10} height={h - 16} fill="#fff" opacity={0.06} />
      {/* fire door with glowing slots */}
      <rect x={x + 40} y={y + 92} width={w - 80} height={96} rx={8} fill="#16171b" stroke={IRON_L} strokeWidth={4} />
      <rect x={x + 54} y={y + 104} width={w - 108} height={72} rx={4} fill={`url(#${id}f)`} opacity={Math.min(1, fl * 1.1) * (1 - 0.6 * banked)} />
      {fire > 0.02 ? Array.from({length: 5}, (_, i) => <path key={i} d={`M${x + 64 + i * 24},${y + 176} q${-6 + 4 * Math.sin(f / 3 + i)},${-26 * fl} ${10},${-44 * fl * (0.7 + 0.3 * Math.sin(f / 2 + i * 1.7))} q${8},${30 * fl} ${6},${44 * fl}`} fill="#fff1b8" opacity={0.65 * fire * (1 - banked)} />) : null}
      {Array.from({length: 5}, (_, i) => <rect key={i} x={x + 50 + i * 26} y={y + 98} width={8} height={84} fill="#16171b" />)}
      <rect x={x + w - 58} y={y + 132} width={24} height={10} rx={4} fill={BRASS} />
      {plate}
    </g>
  );
};

/** The register on its lectern: an open book with lines for names. names: [{t, p (written 0..1), x (crossed 0..1)}]. */
export const Register: React.FC<{x?: number; y?: number; s?: number; names?: {t: string; p?: number; x?: number}[]; title?: string; extra?: React.ReactNode}> = ({x = REG.x, y = REG.y, s = 1, names = [], title = 'REGISTER', extra}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M60,96 L48,252 L72,252 L80,96 Z" fill={dk(PINE, 0.35)} /><rect x={18} y={244} width={110} height={12} rx={4} fill={dk(PINE, 0.45)} />
    <path d="M-12,92 L160,92 L150,104 L-4,104 Z" fill={dk(PINE, 0.25)} />
    <path d="M-10,90 L150,90 L138,-8 L4,-8 Z" fill={PINE} />
    <path d="M10,82 L72,86 L72,0 L16,-2 Z" fill={PAPER} /><path d="M76,86 L136,82 L128,-2 L76,0 Z" fill={mix(PAPER, '#c9bc98', 0.4)} />
    <line x1={74} y1={0} x2={74} y2={86} stroke="#9b8c68" strokeWidth={2} />
    <text x={44} y={14} fontFamily={FONT} fontSize={9} fontWeight={800} fill="#7d6a48" textAnchor="middle" letterSpacing={1}>{title}</text>
    {[0, 1, 2, 3].map(i => <line key={i} x1={20} x2={68} y1={30 + i * 15} y2={30 + i * 15} stroke="#b9aa86" strokeWidth={1.2} />)}
    {names.map((n, i) => {
      const p = n.p ?? 1; if (p <= 0) return null;
      return <g key={i}>
        <clipPath id={`rg${i}${x}${y}`}><rect x={20} y={14 + i * 15} width={48 * p} height={18} /></clipPath>
        <text x={21} y={28 + i * 15} fontFamily="'Snell Roundhand', 'Brush Script MT', cursive" fontSize={14} fill={INK} clipPath={`url(#rg${i}${x}${y})`}>{n.t}</text>
        {n.x ? <line x1={19} y1={24 + i * 15} x2={19 + 50 * n.x} y2={23 + i * 15} stroke="#8b2a22" strokeWidth={2.2} /> : null}
      </g>;
    })}
    {extra}
  </g>
);

/** The sink and tap by the wall. open 0..1: water running. */
export const Sink: React.FC<{open?: number; f?: number}> = ({open = 0, f = 0}) => {
  const {x, y, w} = SINK;
  return (
    <g>
      <rect x={x} y={y + 50} width={w} height={150} fill={dk(PINE, 0.3)} /><rect x={x + 12} y={y + 64} width={w / 2 - 18} height={122} rx={4} fill={dk(PINE, 0.15)} /><rect x={x + w / 2 + 6} y={y + 64} width={w / 2 - 18} height={122} rx={4} fill={dk(PINE, 0.15)} />
      <path d={`M${x - 10},${y + 20} L${x + w + 10},${y + 20} L${x + w - 6},${y + 56} L${x + 6},${y + 56} Z`} fill="#c8cdd6" /><path d={`M${x + 14},${y + 24} L${x + w - 14},${y + 24} L${x + w - 22},${y + 48} L${x + 22},${y + 48} Z`} fill="#8b93a1" />
      <path d={`M${x + w / 2 + 40},${y + 20} L${x + w / 2 + 40},${y - 60} Q${x + w / 2 + 40},${y - 84} ${x + w / 2 + 16},${y - 84} L${x + w / 2 - 6},${y - 84} L${x + w / 2 - 6},${y - 64}`} stroke="#b9bfca" strokeWidth={14} fill="none" strokeLinecap="round" />
      <g transform={`translate(${x + w / 2 + 40},${y - 44}) rotate(${lerp(0, 90, open)})`}><rect x={-26} y={-6} width={52} height={12} rx={6} fill="#c94a3a" /></g>
      {open > 0.05 ? <rect x={x + w / 2 - 10} y={y - 60} width={8} height={78} fill="#9fd0ff" opacity={0.6 * open} /> : null}
      {open > 0.05 ? Array.from({length: 3}, (_, i) => <circle key={i} cx={x + w / 2 - 6} cy={y - 50 + ((f * 9 + i * 26) % 70)} r={3} fill="#e8f6ff" opacity={0.7 * open} />) : null}
    </g>
  );
};

/** The table, in front of the window. */
export const Table: React.FC<{x?: number; y?: number; w?: number; children?: React.ReactNode}> = ({x = 612, y = 690, w = 330, children}) => (
  <g>
    <ellipse cx={x + w / 2} cy={FLOOR + 8} rx={w * 0.6} ry={12} fill="#000" opacity={0.35} />
    <rect x={x + 20} y={y + 20} width={20} height={FLOOR - y - 14} fill={dk(PINE, 0.4)} /><rect x={x + w - 40} y={y + 20} width={20} height={FLOOR - y - 14} fill={dk(PINE, 0.45)} />
    <rect x={x} y={y} width={w} height={26} rx={4} fill={PINE} /><rect x={x} y={y + 20} width={w} height={8} fill="#000" opacity={0.25} /><rect x={x + 6} y={y + 3} width={w - 12} height={5} fill="#fff" opacity={0.12} />
    {children}
  </g>
);

/** One snow-capped hut seen from outside, front-on. light 0..1 lights its window; smoke 0..1; door 0..1 open. */
export const HutOutside: React.FC<{x: number; y: number; s?: number; light?: number; smoke?: number; door?: number; f?: number; logs?: number; dusk?: number}> = ({x, y, s = 1, light = 1, smoke = 1, door = 0, f = 0, logs = 1}) => {
  const id = useUid();
  const nLogs = Math.round(logs * 9);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#ffcf80" stopOpacity={0.6} /><stop offset="1" stopColor="#ffcf80" stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={0} cy={6} rx={330} ry={26} fill="#000" opacity={0.25} />
      {/* walls, log by log from the ground */}
      {Array.from({length: nLogs}, (_, i) => <g key={i}>
        <rect x={-230} y={-34 - i * 30} width={460} height={30} rx={14} fill={i % 2 ? LOG : LOG_L} />
        <rect x={-230} y={-12 - i * 30} width={460} height={8} fill="#000" opacity={0.25} />
        <circle cx={-236} cy={-19 - i * 30} r={15} fill={mix(PINE, LOG_L, 0.4)} /><circle cx={-236} cy={-19 - i * 30} r={7} fill={dk(PINE, 0.2)} />
        <circle cx={236} cy={-19 - i * 30} r={15} fill={mix(PINE, LOG_L, 0.4)} /><circle cx={236} cy={-19 - i * 30} r={7} fill={dk(PINE, 0.2)} />
      </g>)}
      <rect x={-240} y={-8} width={480} height={14} fill={SNOW_D} />
      {logs >= 1 ? <>
        {/* roof with snow */}
        <path d="M-300,-262 L0,-430 L300,-262 L270,-262 L0,-404 L-270,-262 Z" fill={LOG_D} />
        <path d="M-270,-262 L0,-404 L270,-262 Z" fill={mix(LOG, LOG_D, 0.3)} />
        <path d="M-312,-258 L0,-440 L312,-258 Q290,-246 270,-256 L0,-406 L-270,-256 Q-290,-246 -312,-258 Z" fill={SNOW} />
        <path d="M-90,-372 L0,-424 L90,-372 Q60,-360 30,-370 Q0,-356 -30,-372 Q-60,-358 -90,-372 Z" fill="#fff" opacity={0.5} />
        {/* chimney */}
        <rect x={120} y={-440} width={52} height={110} fill="#5b5f69" /><rect x={112} y={-452} width={68} height={18} fill={SNOW} />
        {smoke > 0.01 ? Array.from({length: 7}, (_, i) => {
          const t = ((f / 90 + i / 7) % 1);
          return <circle key={i} cx={146 + 30 * t + 14 * Math.sin(f / 20 + i)} cy={-470 - t * 260} r={16 + 34 * t} fill="#cfd5df" opacity={smoke * 0.42 * (1 - t)} />;
        }) : null}
        {/* window and door */}
        <ellipse cx={-120} cy={-150} rx={150} ry={110} fill={`url(#${id})`} opacity={light} />
        <rect x={-176} y={-200} width={112} height={92} fill={mix('#1a2232', '#ffcf7a', light)} stroke={LOG_D} strokeWidth={10} />
        <line x1={-120} y1={-200} x2={-120} y2={-108} stroke={LOG_D} strokeWidth={7} /><line x1={-176} y1={-154} x2={-64} y2={-154} stroke={LOG_D} strokeWidth={7} />
        <rect x={-186} y={-104} width={132} height={10} fill={SNOW} />
        <rect x={40} y={-196} width={110} height={190} fill={mix('#12161f', '#ffcf7a', light * 0.8)} />
        <path d={`M40,-196 L${40 + 110 * Math.cos(door * 1.3)},-196 L${40 + 110 * Math.cos(door * 1.3)},-6 L40,-6 Z`} fill="#5a3e28" />
        <circle cx={40 + 96 * Math.cos(door * 1.3)} cy={-100} r={6} fill={BRASS} />
        <rect x={32} y={-204} width={126} height={10} fill={LOG_D} />
      </> : null}
    </g>
  );
};

/** A snowy ground with soft drifts, filling the frame below horizon y. */
export const SnowGround: React.FC<{y: number; dusk?: number}> = ({y, dusk = 0}) => (
  <g>
    <rect x={-60} y={-60} width={2040} height={y + 60} fill={mix('#3d5878', '#2a2440', dusk)} />
    <rect x={-60} y={y - 300} width={2040} height={300} fill={mix('#6b86a6', '#6e4a5e', dusk)} opacity={0.6} />
    <path d={`M-60,${y} L200,${y - 150} L420,${y - 60} L700,${y - 220} L980,${y - 40} L1260,${y - 180} L1520,${y - 70} L1760,${y - 160} L1980,${y - 40} L1980,${y} Z`} fill={mix('#8ea2bb', '#5d5470', dusk)} />
    <path d={`M560,${y - 150} L700,${y - 220} L820,${y - 150} L760,${y - 160} L700,${y - 140} L640,${y - 162} Z`} fill="#fff" opacity={0.45} />
    <rect x={-60} y={y} width={2040} height={1200 - y} fill={mix(SNOW, '#9aa3bd', dusk * 0.8)} />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-60 + i * 330},${y + 60 + 40 * rnd('sd' + i)} q160,-26 320,0`} stroke={mix(SNOW_D, '#7c84a0', dusk)} strokeWidth={4} fill="none" opacity={0.6} />)}
  </g>
);

/** The cord's four fittings in a row, for the close: each shuts on its own number 0..1. */
export const Fittings: React.FC<{x: number; y: number; shut: number[]}> = ({x, y, shut}) => {
  const names = ['tap', 'lamp', 'window', 'damper'];
  return (
    <g transform={`translate(${x},${y})`}>
      {names.map((n, i) => {
        const p = shut[i], cx = i * 150;
        return <g key={n}>
          <circle cx={cx} cy={0} r={40} fill="#1d2129" stroke={mix('#566074', C.gold, p)} strokeWidth={4} />
          <g transform={`translate(${cx},0) rotate(${lerp(-90, 0, p)})`}><rect x={-30} y={-7} width={60} height={14} rx={7} fill={mix('#8a93a6', C.gold, p)} /></g>
          <circle cx={cx} cy={0} r={8} fill="#0f1115" />
          <Tx x={cx} y={74} s={22} c={C.dim}>{n}</Tx>
        </g>;
      })}
    </g>
  );
};

/** A mittened hand in a parka sleeve, holding a pencil whose tip is at (x, y). rot turns it about the tip. */
export const PencilHand: React.FC<{x: number; y: number; rot?: number; s?: number; color?: string; o?: number}> = ({x, y, rot = 0, s = 1, color = PARKA[1], o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M60,40 L700,420 L640,520 L10,120 Z" fill={color} /><path d="M60,40 L700,420 L690,436 L40,70 Z" fill="#fff" opacity={0.12} />
    {[0.25, 0.5, 0.75].map(k => <path key={k} d={`M${lerp(40, 680, k)},${lerp(70, 450, k)} l-40,70`} stroke={dk(color, 0.3)} strokeWidth={4} />)}
    <path d="M30,60 L70,40 L80,110 L36,130 Z" fill={dk(color, 0.35)} />
    <ellipse cx={40} cy={86} rx={46} ry={38} fill="#2d2f36" transform="rotate(30,40,86)" /><ellipse cx={22} cy={66} rx={16} ry={12} fill="#4a4d57" />
    <path d="M0,0 L12,-4 L46,52 L34,60 Z" fill="#e5b84f" /><path d="M0,0 L12,-4 L16,4 L5,7 Z" fill="#f2dcb0" /><path d="M0,0 L4,-1.5 L5,2 Z" fill={INK} />
  </g>
);

/** The typed card for the wall: title, four lines with a tick box each. ticks[i] 0..1 draws a tick. */
export const WallCard: React.FC<{x: number; y: number; w?: number; lines: string[]; ticks?: number[]; title?: string; rot?: number; o?: number; lineO?: number[]}> = ({x, y, w = 310, lines, ticks = [], title = 'Before you leave', rot = 0, o = 1, lineO = []}) => {
  const h = 100 + lines.length * 56;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <rect x={6} y={10} width={w} height={h} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={w} height={h} fill={PAPER} /><rect x={0} y={0} width={w} height={14} fill="#c94a3a" />
      <circle cx={w / 2} cy={30} r={9} fill="#8b2a22" /><circle cx={w / 2 - 2} cy={28} r={3} fill="#fff" opacity={0.5} />
      <text x={26} y={78} fontFamily={mono} fontSize={28} fontWeight={700} fill={INK}>{title}</text>
      {lines.map((l, i) => {
        const yy = 96 + i * 56, t = ticks[i] ?? 0;
        return <g key={i} opacity={lineO[i] ?? 1}>
          <rect x={26} y={yy + 6} width={34} height={34} rx={3} fill="none" stroke={INK} strokeWidth={3} />
          {t > 0 ? <path d={`M31,${yy + 24} L41,${yy + 34} L58,${yy + 8}`} fill="none" stroke="#2c5aa0" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset={60 * (1 - t)} /> : null}
          <text x={78} y={yy + 34} fontFamily={mono} fontSize={26} fill={INK}>{l}</text>
        </g>;
      })}
    </g>
  );
};
/** Where tick box i of a WallCard at (x, y) sits (its centre). */
export const tickAt = (x: number, y: number, i: number): Pt => [x + 43, y + 96 + i * 56 + 23];

/** The cord: from the door handle up to a pulley, along under the ceiling, and down to each fitting.
    drops are the fittings' attachment points; pull 0..1 tightens it. */
export const CEIL = 118;
export const CordLine: React.FC<{handle: Pt; drops: Pt[]; pull?: number; p?: number; o?: number}> = ({handle, drops, pull = 0, p = 1, o = 1}) => {
  const xs = drops.map(d => d[0]), x1 = Math.max(...xs);
  const sag = 26 * (1 - pull);
  const path = `M${handle[0]},${handle[1]} L${DOOR.x + DOOR.w - 18},${CEIL} L${x1},${CEIL}`;
  const total = (handle[1] - CEIL) + (x1 - DOOR.x) + drops.reduce((a, d) => a + d[1] - CEIL, 0);
  return (
    <g opacity={o}>
      <path d={path} stroke="#cdb88a" strokeWidth={6} fill="none" strokeDasharray={`${total * 1.2 * p} 99999`} />
      <path d={path} stroke="#7a6640" strokeWidth={2} fill="none" strokeDasharray={`3 9`} opacity={p} />
      {p > 0.3 ? <>
        <circle cx={DOOR.x + DOOR.w - 18} cy={CEIL} r={13} fill="#5e646f" stroke="#2b2f36" strokeWidth={4} />
        {drops.map((d, i) => {
          const q = cl((p - 0.3 - i * 0.12) / 0.3);
          return q > 0 ? <g key={i}>
            <circle cx={d[0]} cy={CEIL} r={10} fill="#5e646f" stroke="#2b2f36" strokeWidth={3} />
            <path d={`M${d[0]},${CEIL} Q${d[0] + sag},${lerp(CEIL, d[1], 0.5)} ${d[0]},${lerp(CEIL, d[1], q)}`} stroke="#cdb88a" strokeWidth={5} fill="none" />
            <circle cx={d[0]} cy={lerp(CEIL, d[1], q)} r={6} fill={BRASS} />
          </g> : null;
        })}
      </> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the passage (one-point perspective)
export const VP: Pt = [960, 470];
const NEAR = {l: 250, r: 1670, t: 90, b: 1000};
const FAR = {l: 860, r: 1060, t: 370, b: 610};
/** Floor y, left-wall x and scale at depth t (0 = the near end, 1 = the far door). */
export const depth = (t: number) => ({
  floor: lerp(NEAR.b, FAR.b, t), left: lerp(NEAR.l, FAR.l, t), right: lerp(NEAR.r, FAR.r, t), top: lerp(NEAR.t, FAR.t, t), s: lerp(1, 0.2, t),
});
/** The passage into the hut: log walls converging on a far door. glows: each lamp's light 0..1 at its depth. */
export const Passage: React.FC<{lamps: {t: number; on: number}[]; f?: number; children?: React.ReactNode}> = ({lamps, f = 0, children}) => {
  const id = useUid();
  const wallPts = (side: 'l' | 'r') => side === 'l' ? `${NEAR.l},${NEAR.t} ${FAR.l},${FAR.t} ${FAR.l},${FAR.b} ${NEAR.l},${NEAR.b}` : `${NEAR.r},${NEAR.t} ${FAR.r},${FAR.t} ${FAR.r},${FAR.b} ${NEAR.r},${NEAR.b}`;
  return (
    <g>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#ffcf80" stopOpacity={0.55} /><stop offset="0.45" stopColor="#ffa850" stopOpacity={0.2} /><stop offset="1" stopColor="#ffa850" stopOpacity={0} /></radialGradient></defs>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#120d09" />
      {/* ceiling, floor, walls */}
      <polygon points={`${NEAR.l},${NEAR.t} ${NEAR.r},${NEAR.t} ${FAR.r},${FAR.t} ${FAR.l},${FAR.t}`} fill="#2a1d13" />
      <polygon points={`${NEAR.l},${NEAR.b} ${NEAR.r},${NEAR.b} ${FAR.r},${FAR.b} ${FAR.l},${FAR.b}`} fill="#3d2a1c" />
      <polygon points={wallPts('l')} fill={LOG} /><polygon points={wallPts('r')} fill={dk(LOG, 0.2)} />
      {/* log seams converge on the vanishing point */}
      {Array.from({length: 11}, (_, i) => {
        const k = (i + 0.5) / 11;
        return <g key={i}>
          <line x1={NEAR.l} y1={lerp(NEAR.t, NEAR.b, k)} x2={FAR.l} y2={lerp(FAR.t, FAR.b, k)} stroke="#2a1a10" strokeWidth={5} />
          <line x1={NEAR.r} y1={lerp(NEAR.t, NEAR.b, k)} x2={FAR.r} y2={lerp(FAR.t, FAR.b, k)} stroke="#20140c" strokeWidth={5} />
        </g>;
      })}
      {Array.from({length: 9}, (_, i) => { const x = lerp(NEAR.l, NEAR.r, (i + 0.5) / 9); return <line key={i} x1={x} y1={NEAR.b} x2={lerp(FAR.l, FAR.r, (i + 0.5) / 9)} y2={FAR.b} stroke="#2a1c12" strokeWidth={3} />; })}
      {[0.15, 0.35, 0.6, 0.85].map((t, i) => { const d = depth(t * t); return <line key={i} x1={d.left} x2={d.right} y1={d.floor} y2={d.floor} stroke="#2a1c12" strokeWidth={2} />; })}
      {/* the far door, a little moonlight under it */}
      <rect x={FAR.l + 50} y={FAR.t + 40} width={100} height={FAR.b - FAR.t - 40} fill="#4a3220" stroke="#22160d" strokeWidth={6} />
      <rect x={FAR.l + 50} y={FAR.b - 4} width={100} height={4} fill="#9fb6d4" opacity={0.6} />
      {/* lamp light on walls and floor */}
      {lamps.map((l, i) => {
        const d = depth(l.t);
        return l.on > 0.01 ? <g key={i} opacity={l.on}>
          <ellipse cx={d.left + 40 * d.s} cy={d.floor - 330 * d.s} rx={560 * d.s} ry={460 * d.s} fill={`url(#${id})`} />
          <ellipse cx={lerp(d.left, d.right, 0.3)} cy={d.floor} rx={500 * d.s} ry={110 * d.s} fill="#ffb466" opacity={0.18} />
        </g> : null;
      })}
      {lamps.map((l, i) => { const d = depth(l.t); return <Lamp key={i} x={d.left + 52 * d.s} y={d.floor - 360 * d.s} s={d.s * 1.1} on={l.on} f={f} />; })}
      {children}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the wash-room
/** A wash-room door with a sliding bolt, and a cutaway of the room beside it. cut 0..1 slides the wall panel away. */
export const WashRoom: React.FC<{x: number; y: number; s?: number; cut?: number; boltGlow?: number}> = ({x, y, s = 1, cut = 0, boltGlow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* the room inside (seen through the cutaway) */}
    <rect x={250} y={0} width={330} height={520} fill="#3b4a55" />
    {Array.from({length: 8}, (_, i) => <line key={i} x1={250} x2={580} y1={i * 66} y2={i * 66} stroke="#2f3c46" strokeWidth={3} />)}
    {Array.from({length: 6}, (_, i) => <line key={i} x1={250 + i * 66} x2={250 + i * 66} y1={0} y2={520} stroke="#2f3c46" strokeWidth={3} />)}
    <rect x={430} y={70} width={100} height={90} fill="#9fb6d4" stroke="#24303a" strokeWidth={8} />
    <path d="M320,300 L520,300 L500,350 L340,350 Z" fill="#d8dde6" /><rect x={400} y={350} width={40} height={170} fill="#c5ccd6" />
    <path d="M440,300 L440,250 Q440,232 420,232 L404,232" stroke="#b9bfca" strokeWidth={10} fill="none" />
    <rect x={300} y={160} width={16} height={90} rx={4} fill="#8a6a4a" /><path d="M296,170 L300,250 L330,250 L320,170 Z" fill="#e8e2d2" />
    <rect x={250} y={520} width={330} height={20} fill="#2c2620" />
    {/* the wall panel over it, sliding up */}
    <g transform={`translate(0,${-560 * smooth(cut)})`}>
      <rect x={250} y={0} width={330} height={540} fill={LOG} />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={250} y={i * 68} width={330} height={60} rx={28} fill={i % 2 ? LOG : LOG_L} opacity={0.9} />)}
    </g>
    {cut > 0.02 ? <path d={`M250,${520 - 560 * smooth(cut) + 540} l20,-14 l20,10 l24,-18 l20,12 l30,-10 l26,16 l24,-14 l22,10 l30,-12 l24,14 l20,-8 l20,12 l30,-10 L580,${520 - 560 * smooth(cut) + 540}`} stroke="#22160e" strokeWidth={5} fill="none" opacity={cut < 0.98 ? 1 : 0} /> : null}
    {/* door with bolt */}
    <rect x={0} y={-30} width={250} height={570} fill={LOG} />
    <rect x={30} y={10} width={190} height={510} fill="#6b4a30" stroke="#3a2617" strokeWidth={10} />
    {[0.2, 0.5, 0.8].map(k => <line key={k} x1={36} x2={214} y1={10 + 510 * k} y2={10 + 510 * k} stroke="#3a2617" strokeWidth={9} />)}
    <rect x={88} y={40} width={74} height={40} rx={6} fill="#20242c" /><text x={125} y={69} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={800} fill="#e6e0d0">WASH</text>
    {boltGlow > 0 ? <rect x={150} y={250} width={120} height={56} rx={14} fill="none" stroke={C.gold} strokeWidth={5} opacity={boltGlow} /> : null}
    <rect x={160} y={262} width={100} height={32} rx={6} fill="#8d949f" /><rect x={186} y={270} width={80} height={16} rx={4} fill="#c7ccd4" />
    <circle cx={200} cy={278} r={7} fill="#5a6069" />
    <rect x={226} y={258} width={26} height={42} rx={4} fill="#5a6069" />
    <rect x={176} y={304} width={56} height={20} rx={4} fill="#c0392b" /><text x={204} y={319} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={800} fill="#fff">SHUT</text>
  </g>
);
/** A key on a ring, lying flat. */
export const KeyFlat: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 ? <circle cx={20} cy={0} r={46} fill={C.gold} opacity={0.25 * glow} /> : null}
    <circle cx={0} cy={0} r={15} fill="none" stroke={BRASS} strokeWidth={7} />
    <rect x={14} y={-5} width={52} height={10} rx={3} fill={BRASS} /><rect x={50} y={4} width={6} height={10} fill={BRASS} /><rect x={60} y={4} width={6} height={13} fill={BRASS} />
    <rect x={-6} y={-30} width={36} height={22} rx={4} fill="#c94a3a" /><text x={12} y={-14} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={800} fill="#fff">WASH</text>
  </g>
);

// ---------------------------------------------------------------------------------------- the plan on the snow
/** Snow seen from above, with drifts and footprints. */
export const SnowPlan: React.FC<{w: number; h: number}> = ({w, h}) => (
  <g>
    <rect x={0} y={0} width={w} height={h} fill="#e4ebf3" />
    {Array.from({length: 18}, (_, i) => <ellipse key={i} cx={w * rnd('px' + i)} cy={h * rnd('py' + i)} rx={120 + 160 * rnd('pr' + i)} ry={40 + 50 * rnd('ps' + i)} fill="#cdd8e6" opacity={0.5} />)}
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={w * rnd('dx' + i)} cy={h * rnd('dy' + i)} r={3} fill="#b8c5d6" opacity={0.6} />)}
  </g>
);
/** A hut's roof seen from above, 360 x 260 centred on (x, y). off 0..1 lifts the two halves apart and away. */
export const HutTop: React.FC<{x: number; y: number; off?: number}> = ({x, y, off = 0}) => {
  const k = smooth(off);
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-200} y={-150} width={400} height={300} fill="#6d5a48" opacity={1 - k} />
      <g transform={`translate(${-k * 520},${-k * 160}) rotate(${-k * 14})`} opacity={1 - k}>
        <rect x={-190} y={-140} width={190} height={280} fill={LOG_D} /><rect x={-184} y={-134} width={178} height={268} fill={SNOW} />
        {Array.from({length: 5}, (_, i) => <line key={i} x1={-184} x2={-6} y1={-110 + i * 55} y2={-110 + i * 55} stroke="#c3cfdd" strokeWidth={4} />)}
      </g>
      <g transform={`translate(${k * 540},${k * 120}) rotate(${k * 12})`} opacity={1 - k}>
        <rect x={0} y={-140} width={190} height={280} fill={LOG_D} /><rect x={6} y={-134} width={178} height={268} fill="#d3dde9" />
        {Array.from({length: 5}, (_, i) => <line key={i} x1={6} x2={184} y1={-110 + i * 55} y2={-110 + i * 55} stroke="#b9c6d6" strokeWidth={4} />)}
        <rect x={80} y={-90} width={46} height={46} fill="#5b5f69" /><rect x={88} y={-82} width={30} height={30} fill="#26282d" />
      </g>
    </g>
  );
};
/** The bare plot where a hut stood (400 x 300 centred on x, y). */
export const Plot: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-200} y={-150} width={400} height={300} fill="#8d7a64" /><rect x={-200} y={-150} width={400} height={300} fill="none" stroke="#6a5846" strokeWidth={6} strokeDasharray="18 10" />
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={-180 + 360 * rnd('pl' + i)} cy={-130 + 260 * rnd('pm' + i)} r={4 + 4 * rnd('pn' + i)} fill="#6f5e4b" />)}
  </g>
);
/** A ridge tent from above, about 300 x 210, centred on (x, y). up 0..1 pitches it. */
export const TentTop: React.FC<{x: number; y: number; up?: number}> = ({x, y, up = 1}) => {
  const k = smooth(up);
  return (
    <g transform={`translate(${x},${y}) scale(${0.4 + 0.6 * k})`} opacity={cl(up * 3)}>
      {[[-170, -120], [170, -120], [-170, 120], [170, 120], [-200, 0], [200, 0]].map(([px, py], i) => <g key={i}><line x1={px * 0.7} y1={py * 0.6} x2={px} y2={py} stroke="#7a6a52" strokeWidth={3} /><circle cx={px} cy={py} r={6} fill="#4a4f58" /></g>)}
      <path d="M-150,-90 L150,-90 L150,0 L-150,0 Z" fill="#e0772f" /><path d="M-150,0 L150,0 L150,90 L-150,90 Z" fill="#b4561e" />
      <line x1={-150} y1={0} x2={150} y2={0} stroke="#7a3a14" strokeWidth={6} />
      <path d="M150,-90 L196,0 L150,90 Z" fill="#c8662a" /><path d="M-150,-90 L-196,0 L-150,90 Z" fill="#9a4818" />
      {[-90, -30, 30, 90].map(xx => <line key={xx} x1={xx} y1={-88} x2={xx} y2={88} stroke="#000" strokeOpacity={0.15} strokeWidth={3} />)}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the porch, in section
/** The porch seen from the side: a small empty room with a door at each end. doorL/doorR 0..1 open. */
export const Porch: React.FC<{x: number; y: number; doorL?: number; doorR?: number; label?: React.ReactNode}> = ({x, y, doorL = 0, doorR = 0, label}) => {
  const W = 620, Hh = 360;
  const door = (dx: number, open: number, flip: boolean) => {
    const w = 26 + 90 * smooth(open);
    return <g>
      <rect x={dx - 14} y={y - Hh + 60} width={28} height={Hh - 60} fill="#141009" />
      <path d={flip ? `M${dx},${y - Hh + 60} L${dx - w},${y - Hh + 40} L${dx - w},${y + 10} L${dx},${y} Z` : `M${dx},${y - Hh + 60} L${dx + w},${y - Hh + 40} L${dx + w},${y + 10} L${dx},${y} Z`} fill={mix('#7a5234', '#4a3220', open)} stroke="#3a2617" strokeWidth={4} />
      <circle cx={flip ? dx - w * 0.8 : dx + w * 0.8} cy={y - Hh / 2 + 20} r={6} fill={BRASS} />
    </g>;
  };
  return (
    <g>
      {/* roof and walls in section */}
      <path d={`M${x - 70},${y - Hh + 40} L${x + W / 2},${y - Hh - 110} L${x + W + 70},${y - Hh + 40} L${x + W + 40},${y - Hh + 40} L${x + W / 2},${y - Hh - 80} L${x - 40},${y - Hh + 40} Z`} fill={LOG_D} />
      <path d={`M${x - 80},${y - Hh + 34} L${x + W / 2},${y - Hh - 122} L${x + W + 80},${y - Hh + 34} L${x + W + 66},${y - Hh + 44} L${x + W / 2},${y - Hh - 106} L${x - 66},${y - Hh + 44} Z`} fill={SNOW} />
      <rect x={x} y={y - Hh + 40} width={W} height={Hh - 40} fill="#2a1f17" />
      <rect x={x} y={y - Hh + 40} width={W} height={20} fill={LOG} />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={x} x2={x + W} y1={y - Hh + 90 + i * 40} y2={y - Hh + 90 + i * 40} stroke="#21180f" strokeWidth={3} />)}
      <rect x={x - 60} y={y} width={W + 120} height={22} fill="#5a3e28" /><rect x={x - 140} y={y + 22} width={W + 260} height={40} fill={SNOW} />
      {door(x, doorL, true)}{door(x + W, doorR, false)}
      {label}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the trail
/** A cairn seen three-quarter from above, with a small number board. (x, y) is its base. */
export const Cairn: React.FC<{x: number; y: number; t: string; s?: number; p?: number; glow?: number}> = ({x, y, t, s = 1, p = 1, glow = 0}) => p <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${s * (0.6 + 0.4 * smooth(p))})`} opacity={cl(p * 2)}>
    {glow > 0 ? <circle cx={0} cy={-40} r={80} fill={C.gold} opacity={0.3 * glow} /> : null}
    <ellipse cx={4} cy={6} rx={62} ry={16} fill="#000" opacity={0.18} />
    <ellipse cx={0} cy={-6} rx={56} ry={22} fill="#7d8592" /><ellipse cx={-6} cy={-12} rx={40} ry={12} fill="#99a1ad" />
    <ellipse cx={4} cy={-34} rx={42} ry={18} fill="#6e7684" /><ellipse cx={-2} cy={-40} rx={28} ry={9} fill="#8e96a3" />
    <ellipse cx={-2} cy={-58} rx={28} ry={13} fill="#7d8592" /><ellipse cx={-6} cy={-62} rx={16} ry={6} fill="#a3abb6" />
    <rect x={-1} y={-130} width={6} height={74} fill="#5a4330" />
    <rect x={-40} y={-150} width={86} height={52} rx={6} fill="#efe2c2" stroke="#5a4330" strokeWidth={4} />
    <text x={3} y={-112} textAnchor="middle" fontFamily={mono} fontSize={34} fontWeight={700} fill={INK}>{t}</text>
  </g>
);
/** A wooden field gate that closes the trail, signed Nil. */
export const Gate: React.FC<{x: number; y: number; s?: number; p?: number}> = ({x, y, s = 1, p = 1}) => p <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={cl(p * 2)}>
    <ellipse cx={0} cy={6} rx={90} ry={12} fill="#000" opacity={0.18} />
    <rect x={-80} y={-110} width={14} height={116} fill="#5a4330" /><rect x={66} y={-110} width={14} height={116} fill="#5a4330" />
    {[-90, -60, -30].map(yy => <rect key={yy} x={-66} y={yy} width={132} height={12} fill="#8a6a48" />)}
    <path d="M-66,-30 L66,-90" stroke="#8a6a48" strokeWidth={12} />
    <rect x={-46} y={-160} width={92} height={46} rx={6} fill="#efe2c2" stroke="#5a4330" strokeWidth={4} />
    <text x={0} y={-126} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill="#2e6e66">Nil</text>
  </g>
);
