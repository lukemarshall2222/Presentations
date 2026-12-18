// Ask Again Later's world: backstage at a theatre. Drawings only; each takes its state as props computed from the frame.
// People: Fig (a standing figure, 400·s tall, feet at x, y; hat 'cap' | 'headset'; ruff for a costume). Corridor: Backstage (wall and
// floor), Door (a dressing-room door in elevation, opening towards us), Bulb, Slate. Pin and memory: Cells, Flat, Screw. Others are
// added below in the order the scenes use them.
import React from 'react';
import {C, FONT, MONO, rgba, rnd, useS} from './kit';
import {monoStack, R} from './palette';
import {paintRust, rustGeom} from './rustkit';

export const PAPER = '#efe7d2', PAPER2 = '#d9ceb1', INK = '#2a2620', INK2 = '#6d6350', SKIN = '#cfae8c';
export const WOOD = '#6b4a32', WOOD2 = '#8a6444', WOODD = '#3a271b', BRASS = '#c9a45c', BLACKS = '#2a2d35', CHALK = '#e9e6dc';
export const mono = monoStack(MONO);
export const NEVER = 1e6;
export type Pt = [number, number];
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; rot?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, rot, it, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined} transform={rot ? `rotate(${rot},${x},${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A damped settle: 0 at t=0, rising to 1 with a little overshoot. t in frames since the start. */
export const settle = (t: number, k = 9) => t <= 0 ? 0 : 1 - Math.exp(-t / k) * Math.cos(t / k * 1.3);
/** A knock: 0..1 pulses, n raps starting at frame t0, `gap` frames apart. Returns 0..1 (1 = knuckles on the door). */
export const knock = (f: number, t0: number, n = 2, gap = 7) => {
  let v = 0;
  for (let i = 0; i < n; i++) { const t = f - t0 - i * gap; if (t >= 0 && t < gap) v = Math.max(v, Math.sin((t / gap) * Math.PI)); }
  return v;
};

// ---------------------------------------------------------------------------------------- people
const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
export type FigProps = {
  x: number; y: number; s?: number; color?: string; hair?: string; flip?: boolean; lean?: number; o?: number; walk?: number; run?: boolean;
  hl?: Pt; hr?: Pt; bendL?: number; bendR?: number; back?: boolean; turn?: number; legs?: boolean; trousers?: string; tilt?: number;
  hat?: 'cap' | 'headset' | null; ruff?: boolean; sit?: number; swing?: number; skin?: string; under?: React.ReactNode; children?: React.ReactNode; inHandL?: React.ReactNode; inHandR?: React.ReactNode;
};
/** A standing person, 400·s tall, feet at (x, y). Faces the frame's right when turn > 0 (flip mirrors the whole figure).
    hl/hr = hand targets in figure units (shoulders at ±56, -268). sit 0..1 lowers the body onto a seat 150 units high.
    inHandL/R are drawn at the hand, in figure units. */
export const Fig: React.FC<FigProps> = ({x, y, s = 1, color = '#5a6a86', hair = '#3a2f28', flip, lean = 0, o = 1, walk, run, hl, hr, bendL = 1, bendR = -1, back, turn = 0, legs = true, trousers = '#2b303d', tilt = 0, hat = null, ruff, sit = 0, swing = 0, skin = SKIN, under, children, inHandL, inHandR}) => {
  const amp = run ? 1.5 : 1;
  const sw = walk === undefined ? 0 : Math.sin(walk), bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 5 * amp;
  const drop = sit * 120;
  const L: Pt = hl ?? [-78 - sw * 26 * amp, -134 + Math.abs(sw) * 10 - (run ? 40 : 0) + drop * 0.6], Rr: Pt = hr ?? [78 - sw * 26 * amp, -134 + Math.abs(sw) * 10 - (run ? 40 : 0) + drop * 0.6];
  const arm = (a: Pt, h: Pt, bend: number, c: string, held?: React.ReactNode) => {
    const e = joint(a, h, 74, 70, bend), ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g><path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0] - 10 * Math.cos(ang)},${h[1] - 10 * Math.sin(ang)}`} stroke={c} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={h[0]} cy={h[1]} r={13} fill={skin} />{held ? <g transform={`translate(${h[0]},${h[1]})`}>{held}</g> : null}</g>;
  };
  const leg = (hx: number, ph: number, c: string) => {
    if (sit > 0.01) {
      // thighs forward onto the seat, shins down
      const hy = -146 + drop, kx = hx * 0.6 + 88 * sit, ky = hy + 6 * sit, fx = kx + 10 + swing * (hx > 0 ? 1 : -1), fy = -10 - Math.abs(swing) * 0.4;
      return <g><path d={`M${hx * 1.1},${hy} L${kx},${ky} L${fx},${fy - 6}`} stroke={c} strokeWidth={32} strokeLinejoin="round" strokeLinecap="round" fill="none" /><path d={`M${fx - 17},${fy + 10} q0,-20 18,-20 q10,8 26,10 q8,2 8,10 Z`} fill="#14151a" /></g>;
    }
    const a = ph * 0.42 * amp, fx = hx + Math.sin(a) * 100, fy = -10 - (run ? Math.max(0, -ph) * 34 : 0);
    return <g><path d={`M${hx * 1.15},-146 L${hx * 1.1},-108 L${(hx + fx) / 2 + (walk === undefined ? 0 : 5)},-60 L${fx},${fy - 6}`} stroke={c} strokeWidth={32} strokeLinejoin="round" fill="none" /><path d={`M${fx - 17},${fy + 10} q0,-20 18,-20 q10,8 26,10 q8,2 8,10 Z`} fill="#14151a" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={76} ry={9} fill="#000" opacity={0.3} />
      {legs ? <>{leg(22, -sw, dk(trousers, 0.25))}{leg(-22, sw, trousers)}</> : null}
      <g transform={`translate(0,${bob + drop}) rotate(${lean},0,-100)`}>
        {under}
        <path d="M-28,-294 C-58,-290 -70,-272 -70,-242 L-58,-190 L-62,-128 Q-30,-118 0,-124 Q30,-118 62,-128 L58,-190 L70,-242 C70,-272 58,-290 28,-294 Z" fill={color} />
        <path d="M10,-294 L28,-294 C58,-290 70,-272 70,-242 L58,-190 L62,-128 Q40,-121 14,-122 Z" fill="#000" opacity={0.15} />
        {back ? <path d="M0,-284 V-124" stroke="#000" strokeOpacity={0.15} strokeWidth={3} /> : ruff ? <>
          <path d="M-56,-200 Q0,-186 56,-200 L58,-188 Q0,-172 -58,-188 Z" fill={dk(color, 0.3)} /><circle cx={0} cy={-194} r={7} fill={BRASS} />
          {[-34, -12, 12, 34].map(k => <path key={k} d={`M${k},-282 v80`} stroke={lt(color, 0.25)} strokeWidth={4} opacity={0.6} />)}
        </> : <>
          <path d="M-18,-294 L0,-224 L18,-294 Z" fill="#3b3f4a" />
          <path d="M-30,-295 L-16,-297 L2,-210 L-26,-238 L-22,-250 L-36,-258 Z" fill={lt(color, 0.12)} /><path d="M30,-295 L16,-297 L-2,-210 L26,-238 L22,-250 L36,-258 Z" fill={dk(color, 0.08)} />
          <path d="M1,-210 L-4,-124" stroke="#000" strokeOpacity={0.28} strokeWidth={3} />
        </>}
        <Head x={0} y={-336} turn={turn} back={back} hair={hair} tilt={tilt} hat={hat} ruff={ruff} skin={skin} />
        {arm([-56, -268], L, bendL, lt(color, 0.05), inHandL)}{arm([56, -268], Rr, bendR, dk(color, 0.12), inHandR)}
        {children}
      </g>
    </g>
  );
};
/** A head with a neck, r about 30; turn -1..1. No features except a nose and the hairline. */
export const Head: React.FC<{x: number; y: number; s?: number; turn?: number; back?: boolean; hair?: string; tilt?: number; hat?: 'cap' | 'headset' | null; ruff?: boolean; skin?: string}> = ({x, y, s = 1, turn = 0, back, hair = '#3a2f28', tilt = 0, hat, ruff, skin: SK = SKIN}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-13,16 L13,16 L16,48 L-16,48 Z" fill={dk(SK, 0.22)} />
    {ruff ? <g>{Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-40 + i * 10} cy={46} rx={9} ry={12} fill={i % 2 ? '#e9e4d6' : '#f7f3ea'} />)}<path d="M-46,46 Q0,64 46,46" stroke="#b9b2a0" strokeWidth={2} fill="none" /></g> : null}
    <g transform={`rotate(${tilt},0,24)`}>
      <ellipse cx={0} cy={0} rx={28} ry={34} fill={back ? hair : SK} />
      {back ? <path d="M-28,4 C-30,-44 30,-44 28,4 C26,26 14,34 0,34 C-14,34 -26,26 -28,4 Z" fill={hair} /> : <>
        <path d={`M${turn >= 0 ? -28 : 28},4 C${turn >= 0 ? -27 : 27},22 ${turn >= 0 ? -16 : 16},33 ${turn * -4},34 C${turn * -18},20 ${turn * -20},-10 ${turn * -10},-30 Z`} fill="#000" opacity={0.12} />
        {Math.abs(turn) > 0.25 ? <path d={`M${turn * 24},-6 L${turn * 37},7 L${turn * 24},11 Z`} fill={SK} /> : <path d="M-2,-4 L-5,9 L4,9" fill="none" stroke={dk(SK, 0.3)} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
        <path d={`M-31,${2 + turn * 12} C-35,-46 35,-46 31,${2 - turn * 12} C${26 + turn * 4},-18 ${12 + turn * 14},-22 ${turn * 14},-24 C${-10 + turn * 14},-22 ${-25 + turn * 4},-16 -31,${2 + turn * 12} Z`} fill={hair} />
      </>}
      {hat === 'cap' ? <g><path d="M-32,-10 C-34,-44 30,-50 33,-12 Z" fill="#4a3a2c" /><path d={`M${turn >= 0 ? 10 : -54},-14 L${turn >= 0 ? 54 : -10},-10 L${turn >= 0 ? 50 : -50},-2 L${turn >= 0 ? 8 : -8},-6 Z`} fill="#33281f" /><path d="M-26,-30 Q0,-44 26,-30" stroke="#6a5440" strokeWidth={4} fill="none" /></g> : null}
      {hat === 'headset' ? <g><path d="M-30,-6 C-32,-50 32,-50 30,-6" fill="none" stroke="#15161a" strokeWidth={7} /><rect x={-36} y={-10} width={14} height={24} rx={6} fill="#15161a" /><rect x={22} y={-10} width={14} height={24} rx={6} fill="#15161a" />
        <path d={`M${turn >= 0 ? 32 : -32},6 Q${turn >= 0 ? 40 : -40},24 ${turn >= 0 ? 22 : -22},26`} stroke="#15161a" strokeWidth={4} fill="none" /><circle cx={turn >= 0 ? 22 : -22} cy={26} r={5} fill="#15161a" /></g> : null}
    </g>
  </g>
);
/** The stage manager: stage blacks, a headset, a clipboard in the left hand unless told otherwise. */
export const Manager: React.FC<Omit<FigProps, 'color' | 'hat'> & {board?: boolean; tick?: number}> = ({board = true, tick = 0, inHandL, ...p}) => (
  <Fig {...p} color={BLACKS} trousers="#1c1e24" hair="#5a4a3c" hat="headset" inHandL={inHandL ?? (board ? <Clipboard tick={tick} /> : undefined)} />
);
/** The call boy: small, quick, a flat cap. */
export const CallBoy: React.FC<Omit<FigProps, 'hat'>> = (p) => <Fig color="#6f5a3e" trousers="#3b3228" hair="#7a5a3c" {...p} hat="cap" />;
/** A clipboard held in a hand (draw it at the hand). */
export const Clipboard: React.FC<{tick?: number; rot?: number}> = ({tick = 0, rot = -8}) => (
  <g transform={`rotate(${rot}) translate(-30,-56)`}><rect x={-2} y={-2} width={64} height={84} rx={5} fill="#000" opacity={0.3} /><rect x={-4} y={-4} width={64} height={84} rx={5} fill={WOOD2} /><rect x={2} y={4} width={52} height={70} fill={PAPER} /><rect x={16} y={-10} width={24} height={12} rx={3} fill="#c8ccd6" />
    {[0, 1, 2, 3].map(k => <g key={k}><path d={`M8,${18 + k * 15} h28`} stroke={INK} strokeWidth={3} opacity={0.6} /><circle cx={45} cy={18 + k * 15} r={3.4} fill={k < tick ? '#2e9b5f' : '#b5a988'} /></g>)}</g>
);

// ---------------------------------------------------------------------------------------- the corridor
/** Backstage wall and floor in elevation: striped paper, a dado rail, a skirting, boards. light 0..1 dims the whole corridor. */
export const Backstage: React.FC<{x0?: number; x1?: number; top?: number; floor: number; bottom?: number; light?: number}> = ({x0 = -60, x1 = 1980, top = 140, floor, bottom = 1100, light = 1}) => {
  const id = useUid();
  const n = Math.ceil((x1 - x0) / 46);
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.55} /><stop offset="0.5" stopColor="#000" stopOpacity={0.1} /><stop offset="1" stopColor="#000" stopOpacity={0.35} /></linearGradient></defs>
      <rect x={x0} y={top} width={x1 - x0} height={floor - top} fill="#3b3a35" />
      {Array.from({length: n}, (_, i) => <rect key={i} x={x0 + i * 46} y={top} width={22} height={floor - top} fill="#45433c" />)}
      <rect x={x0} y={floor - 170} width={x1 - x0} height={170} fill="#2f2b26" />
      {Array.from({length: Math.ceil((x1 - x0) / 120)}, (_, i) => <rect key={i} x={x0 + i * 120 + 10} y={floor - 158} width={100} height={130} rx={3} fill="none" stroke="#3b362f" strokeWidth={3} />)}
      <rect x={x0} y={floor - 178} width={x1 - x0} height={12} fill="#5a4a3a" /><rect x={x0} y={floor - 178} width={x1 - x0} height={3} fill="#7a6650" />
      <rect x={x0} y={floor - 22} width={x1 - x0} height={22} fill="#1f1c19" />
      <rect x={x0} y={top} width={x1 - x0} height={floor - top} fill={`url(#${id})`} />
      <rect x={x0} y={floor} width={x1 - x0} height={bottom - floor} fill="#2a2119" />
      {Array.from({length: 4}, (_, r) => <path key={r} d={`M${x0},${floor + 14 + r * r * 9 + r * 14} H${x1}`} stroke="#1a140f" strokeWidth={2} opacity={0.8} />)}
      {Array.from({length: Math.ceil((x1 - x0) / 210)}, (_, i) => <path key={i} d={`M${x0 + i * 210 + rnd('fb' + i) * 90},${floor} l${-30 + rnd('fc' + i) * 10},${bottom - floor}`} stroke="#1a140f" strokeWidth={2} opacity={0.5} />)}
      <rect x={x0} y={floor} width={x1 - x0} height={10} fill="#000" opacity={0.35} />
      {light < 1 ? <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="#05060a" opacity={(1 - light) * 0.78} /> : null}
    </g>
  );
};

export const DOOR_W = 180, DOOR_H = 330;
/** A caged work bulb at (x, y) (the bulb's centre). on 0..1. */
export const Bulb: React.FC<{x: number; y: number; on: number; s?: number; spill?: number}> = ({x, y, on, s = 1, spill = 1}) => {
  const id = useUid();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#ffd88a" stopOpacity={0.55} /><stop offset="0.4" stopColor="#ffb85e" stopOpacity={0.18} /><stop offset="1" stopColor="#ffb85e" stopOpacity={0} /></radialGradient></defs>
      {on > 0 && spill > 0 ? <ellipse cx={0} cy={60} rx={170} ry={150} fill={`url(#${id})`} opacity={on * spill} /> : null}
      <rect x={-18} y={-40} width={36} height={12} rx={3} fill="#4a4d55" /><rect x={-3} y={-58} width={6} height={20} fill="#4a4d55" />
      <ellipse cx={0} cy={-6} rx={14} ry={18} fill={mix('#5b5648', '#fff6d8', on)} />
      {on > 0 ? <circle cx={0} cy={-6} r={28} fill="#ffe3a0" opacity={on * 0.35} /> : null}
      {[-12, -4, 4, 12].map(k => <path key={k} d={`M${k},-28 Q${k * 1.9},-6 ${k * 0.6},18`} stroke="#2c2e33" strokeWidth={3} fill="none" />)}
      <path d="M-16,8 Q0,22 16,8" stroke="#2c2e33" strokeWidth={3} fill="none" />
    </g>
  );
};
/** The card in a door's card holder. (x, y) = centre. */
export const DoorCard: React.FC<{x: number; y: number; t?: React.ReactNode; w?: number; h?: number; c?: string; s?: number; ink?: string; flipP?: number; back?: React.ReactNode; m?: boolean}> = ({x, y, t, w = 128, h = 58, c = C.blue, s = 26, ink = INK, flipP = 0, back, m}) => {
  const k = Math.cos(flipP * Math.PI), showBack = k < 0;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={4} fill={BRASS} /><rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={4} fill="none" stroke="#8a6c34" strokeWidth={2} />
      <g transform={`scale(${Math.max(0.02, Math.abs(k))},1)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={2} fill={showBack ? '#f4f0e4' : PAPER} />
        {!showBack ? <><rect x={-w / 2} y={-h / 2} width={w} height={7} fill={c} />{t ? <text x={0} y={h * 0.22 + 4} textAnchor="middle" fontFamily={m ? mono : FONT} fontStyle={m ? undefined : 'italic'} fontWeight={700} fontSize={s} fill={ink}>{t}</text> : null}</> : back}
      </g>
      <rect x={-w / 2 - 8} y={h / 2 - 4} width={w + 16} height={12} rx={2} fill={BRASS} />
    </g>
  );
};
export type DoorProps = {
  x: number; y: number; color?: string; open?: number; name?: React.ReactNode; nameS?: number; bulb?: number; lit?: number; s?: number;
  room?: React.ReactNode; out?: React.ReactNode; blank?: boolean; cardOut?: number; cardFlip?: number; cardBack?: React.ReactNode; o?: number; worn?: number; bulbSpill?: number; cardW?: number; cardH?: number; cardM?: boolean;
};
/** A dressing-room door in elevation, centre x, floor y. open 0..1 swings the leaf towards us on its left hinge, so the gap opens on the right.
    room = what's inside (drawn in door units: x 0 at the door's centre, y 0 at the floor), lit 0..1 = the room's light. out = drawn over the leaf.
    cardOut 0..1 lifts the name card out of its holder; worn 0..1 scuffs the knocking panel. */
export const Door: React.FC<DoorProps> = ({x, y, color = C.blue, open = 0, name, nameS = 26, bulb = 0, lit = 0.6, s = 1, room, out, blank, cardOut = 0, cardFlip = 0, cardBack, o = 1, worn = 0, bulbSpill = 1, cardW = 128, cardH = 58, cardM}) => {
  const id = useUid();
  const w = DOOR_W, h = DOOR_H, xl = -w / 2;
  const lw = w * (1 - 0.9 * Math.sin(open * Math.PI / 2)), e = Math.sin(open * Math.PI / 2) * 26;
  const paint = mix(color, '#2b2b2b', 0.5), paintL = mix(color, '#3a3a3a', 0.32);
  const fx = xl + lw;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs>
        <clipPath id={id + 'c'}><rect x={xl} y={-h} width={w} height={h} /></clipPath>
        <linearGradient id={id + 'l'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf8a" stopOpacity={0.5 * lit} /><stop offset="1" stopColor="#ffcf8a" stopOpacity={0.12 * lit} /></linearGradient>
      </defs>
      {/* frame */}
      <rect x={xl - 22} y={-h - 22} width={w + 44} height={h + 22} fill={WOODD} /><rect x={xl - 18} y={-h - 18} width={w + 36} height={h + 18} fill={WOOD} />
      <rect x={xl - 18} y={-h - 18} width={w + 36} height={5} fill={WOOD2} />
      {/* the room behind */}
      <g clipPath={`url(#${id}c)`}>
        <rect x={xl} y={-h} width={w} height={h} fill="#17120e" />
        <rect x={xl} y={-h} width={w} height={h} fill={`url(#${id}l)`} />
        <rect x={xl} y={-40} width={w} height={40} fill="#2b211a" />
        {room}
      </g>
      {/* light spilling out on the floor */}
      {open > 0.05 ? <path d={`M${fx},0 L${w / 2},0 L${w / 2 + 120 * open},34 L${fx + 40 * open},34 Z`} fill="#ffcf8a" opacity={0.16 * lit * open} /> : null}
      {/* the leaf */}
      <g>
        <path d={`M${xl},${-h} L${fx},${-h - e} L${fx},${e * 0.35} L${xl},0 Z`} fill={paint} />
        <path d={`M${xl},${-h} L${fx},${-h - e} L${fx},${e * 0.35} L${xl},0 Z`} fill="none" stroke={dk(paint, 0.35)} strokeWidth={3} />
        {[[0.12, 0.08, 0.76, 0.36], [0.12, 0.52, 0.76, 0.4]].map(([px, py, pw, ph], k) => {
          const X0 = xl + px * lw, X1 = xl + (px + pw) * lw, eh = (t: number) => e * (t * lw / Math.max(1, w));
          const yA = -h + py * h, yB = -h + (py + ph) * h;
          return <g key={k}><path d={`M${X0},${yA - eh(px)} L${X1},${yA - eh(px + pw)} L${X1},${yB + eh(px + pw) * 0.35} L${X0},${yB + eh(px) * 0.35} Z`} fill={paintL} stroke={dk(paint, 0.25)} strokeWidth={2.5} />
            <path d={`M${X0 + 4},${yA - eh(px) + 4} L${X1 - 4},${yA - eh(px + pw) + 4}`} stroke="#fff" strokeOpacity={0.12} strokeWidth={3} /></g>;
        })}
        {worn > 0 ? <ellipse cx={xl + lw * 0.78} cy={-h * 0.58} rx={22} ry={30} fill="#000" opacity={0.3 * worn} /> : null}
        {/* knob on the free edge */}
        <circle cx={fx - 18 * (lw / w)} cy={-h * 0.46} r={9} fill={BRASS} /><circle cx={fx - 20 * (lw / w)} cy={-h * 0.47} r={3.5} fill="#f3d79a" />
        {/* card holder */}
        {lw > 40 ? <g transform={`translate(${xl},0) scale(${lw / w},1) translate(${-xl},0)`}>
          {blank ? <g><rect x={-72} y={-h * 0.7 - 37} width={144} height={74} rx={4} fill={BRASS} /><rect x={-64} y={-h * 0.7 - 29} width={128} height={58} rx={2} fill={dk(paint, 0.3)} /><rect x={-72} y={-h * 0.7 + 25} width={144} height={12} rx={2} fill={BRASS} /></g>
            : <g transform={`translate(0,${-cardOut * 80})`} opacity={1 - clamp01((cardOut - 0.6) / 0.4)}><DoorCard x={0} y={-h * 0.7} t={name} c={color} s={nameS} flipP={cardFlip} back={cardBack} w={cardW} h={cardH} m={cardM} /></g>}
        </g> : null}
      </g>
      {out}
      <Bulb x={0} y={-h - 70} on={bulb} spill={bulbSpill} />
    </g>
  );
};
/** A forearm and hand reaching out of a door's gap (door units), holding a card with `t` on it. p 0..1 = how far out. */
export const ArmOut: React.FC<{x: number; y: number; p: number; t: React.ReactNode; c?: string; sleeve?: string; w?: number}> = ({x, y, p, t, c = C.gold, sleeve = '#3b4a66', w = 170}) => {
  const L = 40 + 110 * smooth(p);
  return (
    <g transform={`translate(${x},${y})`} opacity={clamp01(p * 3)}>
      <path d={`M0,0 L${L},-6`} stroke={sleeve} strokeWidth={30} strokeLinecap="round" />
      <circle cx={L + 8} cy={-7} r={14} fill={SKIN} />
      <g transform={`translate(${L + 10},${-14}) rotate(-6)`}>
        <rect x={-4} y={-58} width={w} height={64} rx={6} fill="#000" opacity={0.3} transform="translate(5,6)" />
        <rect x={-4} y={-58} width={w} height={64} rx={6} fill={PAPER} stroke={c} strokeWidth={4} />
        <text x={w / 2 - 4} y={-16} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill={dk(c, 0.45)}>{t}</text>
      </g>
      <path d={`M${L - 4},-18 q12,-6 18,4`} stroke={SKIN} strokeWidth={9} strokeLinecap="round" fill="none" />
    </g>
  );
};
/** The call boy's slate: a chalkboard in a wooden frame. (x, y) = centre. */
export const Slate: React.FC<{x: number; y: number; s?: number; rot?: number; children?: React.ReactNode}> = ({x, y, s = 1, rot = 0, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-66} y={-48} width={132} height={96} rx={6} fill="#000" opacity={0.3} transform="translate(4,6)" />
    <rect x={-66} y={-48} width={132} height={96} rx={6} fill={WOOD2} /><rect x={-56} y={-38} width={112} height={76} rx={2} fill="#2b3330" />
    <path d="M-50,-30 L40,-34" stroke="#fff" strokeOpacity={0.05} strokeWidth={8} />
    {children}
  </g>
);

// ---------------------------------------------------------------------------------------- the reminder in the corner
export const CORNER = {x: 1606, y: 52, w: 240, h: 56};
/** The word "unpinned?" as a small red-edged tag in the top right corner (S0001 to S0201). p = how far it is in (1 = in the corner). */
export const Reminder: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', left: CORNER.x, top: CORNER.y, width: CORNER.w, height: CORNER.h, boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${rgba(C.red, 0.6)}`, background: rgba(C.red, 0.1),
    fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o}}>unpinned?</div>
);

// ---------------------------------------------------------------------------------------- the trait card
/** A RustCard-like card for std's Future trait, drawn by hand so parts can be dimmed and lit.
    dimSelf / dimCx: 0..1 how dim. litSelf / litCx 0..1 a gold box round the part. Geometry: rustGeom(x, y, s). */
export const TRAIT_L = ['trait Future {', '    type Output;', "    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;", '}'];
export const SELF_COLS: [number, number] = [12, 32], CX_COLS: [number, number] = [34, 54];
export const TraitCard: React.FC<{x: number; y: number; s?: number; o?: number; dimSelf?: number; dimCx?: number; litSelf?: number; litCx?: number; tag?: boolean; sub?: number}> = ({x, y, s = 24, o = 1, dimSelf = 0, dimCx = 0, litSelf = 0, litCx = 0, tag = true, sub = 1}) => {
  const g = rustGeom(x, y, s), W = Math.round(TRAIT_L[2].length * s * 0.6 + 72), Hh = 44 + 4 * s * 1.5;
  const box = (cols: [number, number], p: number, c: string) => p > 0 ? <div style={{position: 'absolute', left: g.colX(cols[0]) - 6 - x, top: g.lineTop(2) - y, width: (cols[1] - cols[0]) * g.cw * p + 12, height: g.lh, borderRadius: 6, background: rgba(c, 0.16), border: `2.5px solid ${rgba(c, 0.9)}`, boxSizing: 'border-box'}} /> : null;
  const dim = (cols: [number, number], p: number) => p > 0 ? <div style={{position: 'absolute', left: g.colX(cols[0]) - 2 - x, top: g.lineTop(2) - y + 2, width: (cols[1] - cols[0]) * g.cw + 4, height: g.lh - 4, background: R.code, opacity: 0.72 * p}} /> : null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {box(SELF_COLS, litSelf, C.gold)}{box(CX_COLS, litCx, C.gold)}
      {TRAIT_L.map((l, i) => <div key={i} style={{position: 'absolute', left: 32, top: g.lineTop(i) - y, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.ident, opacity: i === 2 ? 1 : sub}}>{paintRust(l)}</div>)}
      {dim(SELF_COLS, dimSelf)}{dim(CX_COLS, dimCx)}
      {tag ? <div style={{position: 'absolute', right: 16, top: 12, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>simplified</div> : null}
    </div>
  );
};
export const traitW = (s = 24) => Math.round(TRAIT_L[2].length * s * 0.6 + 72);
export const traitH = (s = 24) => 44 + 4 * s * 1.5;

/** Common hook: the frame number inside a scene. */
export const useF = () => useS().f;

// ---------------------------------------------------------------------------------------- the corridor running away (title and close)
/** A corridor wall seen at an angle: it runs away to a vanishing point on the right. Place things with corr.at(x). */
export const corr = {X0: -80, T0: 60, F0: 1060, VX: 2500, VY: 640,
  top(x: number) { return this.T0 + (this.VY - this.T0) * (x - this.X0) / (this.VX - this.X0); },
  floor(x: number) { return this.F0 + (this.VY - this.F0) * (x - this.X0) / (this.VX - this.X0); },
  scale(x: number) { return (this.floor(x) - this.top(x)) / (this.F0 - this.T0); },
};
export const Receding: React.FC<{light?: number}> = ({light = 1}) => {
  const id = useUid();
  const xs = [corr.X0, 2400];
  const P = (x: number, k: number) => `${x},${lerp(corr.floor(x), corr.top(x), k)}`;
  const stripes = Array.from({length: 60}, (_, i) => { const u = i / 60, x = corr.X0 + (2400 - corr.X0) * (1 - Math.pow(1 - u, 2.2)); return x; });
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.75" stopColor="#000" stopOpacity={0.55} /><stop offset="1" stopColor="#000" stopOpacity={0.9} /></linearGradient></defs>
      <path d={`M${P(xs[0], 1)} L${P(xs[1], 1)} L${P(xs[1], 0)} L${P(xs[0], 0)} Z`} fill="#3b3a35" />
      {stripes.map((x, i) => i % 2 ? null : <path key={i} d={`M${P(x, 1)} L${P(stripes[i + 1] ?? x, 1)} L${P(stripes[i + 1] ?? x, 0.17)} L${P(x, 0.17)} Z`} fill="#45433c" />)}
      <path d={`M${P(xs[0], 0.17)} L${P(xs[1], 0.17)} L${P(xs[1], 0)} L${P(xs[0], 0)} Z`} fill="#2f2b26" />
      <path d={`M${P(xs[0], 0.17)} L${P(xs[1], 0.17)}`} stroke="#5a4a3a" strokeWidth={10} />
      <path d={`M${xs[0]},${corr.F0} L${xs[1]},${corr.floor(xs[1])} L${xs[1]},1200 L${xs[0]},1200 Z`} fill="#2a2119" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${xs[0]},${corr.F0 + 20 + i * 30} L${corr.VX},${corr.VY}`} stroke="#1a140f" strokeWidth={2} opacity={0.6} />)}
      <path d={`M${P(xs[0], 1)} L${P(xs[1], 1)} L${P(xs[1], 0)} L${xs[1]},1200 L${xs[0]},1200 Z`} fill={`url(#${id})`} />
      {light < 1 ? <rect x={-100} y={-100} width={2200} height={1400} fill="#05060a" opacity={(1 - light) * 0.75} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- moving people about
/** Piecewise position: keys [[frame, x], …] sorted by frame; eased between keys. Returns x and whether it's moving (for the walk cycle). */
export const track = (f: number, keys: [number, number][]): {x: number; moving: boolean; dir: number} => {
  if (f <= keys[0][0]) return {x: keys[0][1], moving: false, dir: 0};
  for (let i = 1; i < keys.length; i++) {
    const [f0, x0] = keys[i - 1], [f1, x1] = keys[i];
    if (f < f1) { const t = (f - f0) / Math.max(1, f1 - f0); return {x: lerp(x0, x1, smooth(t)), moving: x0 !== x1 && t > 0.02 && t < 0.98, dir: Math.sign(x1 - x0)}; }
  }
  return {x: keys[keys.length - 1][1], moving: false, dir: 0};
};
/** A framed window onto part of the theatre: clips its children to a rounded rectangle and draws an edge. */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; o?: number}> = ({x, y, w, h, children, o = 1}) => {
  const id = useUid();
  return (
    <g opacity={o}>
      <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={22} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>{children}</g>
      <rect x={x} y={y} width={w} height={h} rx={22} fill="none" stroke="#4a4f5c" strokeWidth={3} />
    </g>
  );
};
/** An actor's costume colour for a future's colour. */
export const costume = (c: string) => mix(c, '#1f2633', 0.38);
/** A pinned note card on a wall (x, y = centre), with a mono word on it. */
export const WallCard: React.FC<{x: number; y: number; t: string; c?: string; w?: number; rot?: number; o?: number; s?: number}> = ({x, y, t, c = C.gold, w = 170, rot = -4, o = 1, s = 30}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-w / 2 + 5} y={-28} width={w} height={64} rx={6} fill="#000" opacity={0.3} />
    <rect x={-w / 2} y={-34} width={w} height={64} rx={6} fill={PAPER} stroke={c} strokeWidth={4} />
    <text x={0} y={8} textAnchor="middle" fontFamily={mono} fontSize={s} fontWeight={700} fill={dk(c, 0.45)}>{t}</text>
    <circle cx={0} cy={-26} r={6} fill="#b8483f" /><circle cx={-2} cy={-28} r={2} fill="#ffb0a8" />
  </g>
);
