// The lantern town, built once and framed at different scales (outline header: the world, R1 and R4).
//   Street      the row of six houses seen from the road, with sky, hills and roofs behind it
//   RingTown    the same six houses round the ring road, seen from above at a slant; `close` bends the street into the ring
//   Night       the one lighting rule: daylight colours multiplied down to night, with soft holes where lamps shine
//   Lantern     R1, where the processor is. One at a time, and never a figure
//   Dog, Bowl, Gate   R4, the watchdog, the bowl that empties as its timer runs, and the last gate
//   House, StreetLamp, Tree, Bench, VioletWindow, Shutter   the pieces
import React, {useId} from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {D, NIGHT, IRQ, FAULT} from './palette';
import {lerp, clamp01} from './motifs';

// the trailing '-' matters: ids are base 32, so 'u1' + 'c' would otherwise equal another component's 'u1c'
export const useUid = () => 'u' + useId().replace(/[^a-zA-Z0-9]/g, '') + '-';

// ================================================================ light
export type Light = {x: number; y: number; r: number; a?: number; cool?: boolean; c?: string; ry?: number};
const nightCol = (p: number) => `rgb(${[NIGHT.r, NIGHT.g, NIGHT.b].map(v => Math.round(255 * (1 - p * (1 - v)))).join(',')})`;
/** Multiplies everything drawn so far down to night; each light opens a soft hole and adds a little warmth. */
export const Night: React.FC<{p?: number; lights?: Light[]; x?: number; y?: number; w?: number; h?: number}> = ({p = 1, lights = [], x = -80, y = -60, w = 2080, h = 1220}) => {
  const id = useUid();
  const L = lights.filter(l => (l.a ?? 1) > 0.01 && l.r > 1);
  if (p <= 0) return null;
  return <g>
    <defs>
      <radialGradient id={id + 'h'}><stop offset="0" stopColor="#000" stopOpacity={1} /><stop offset="0.32" stopColor="#000" stopOpacity={0.9} /><stop offset="0.66" stopColor="#000" stopOpacity={0.38} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
      {L.map((l, i) => l.cool ? null : <radialGradient key={i} id={id + 'w' + i}><stop offset="0" stopColor={l.c || '#ffc861'} stopOpacity={0.55} /><stop offset="0.35" stopColor={l.c || '#f7b04a'} stopOpacity={0.24} /><stop offset="1" stopColor={l.c || '#f2a23c'} stopOpacity={0} /></radialGradient>)}
      <mask id={id} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
        <rect x={x} y={y} width={w} height={h} fill="#fff" />
        {L.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx={l.r} ry={l.ry ?? l.r} fill={`url(#${id}h)`} opacity={l.a ?? 1} />)}
      </mask>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={nightCol(p)} mask={`url(#${id})`} style={{mixBlendMode: 'multiply'}} />
    {L.map((l, i) => l.cool ? null : <ellipse key={i} cx={l.x} cy={l.y} rx={l.r * 0.9} ry={(l.ry ?? l.r) * 0.9} fill={`url(#${id}w${i})`} opacity={(l.a ?? 1) * p} />)}
  </g>;
};
/** Grounds the picture: the foreground falls away to the night-blue of the page above the progress bar. */
export const Fade: React.FC<{from?: number; to?: number; c?: string}> = ({from = 930, to = 1060, c = C.bg}) => {
  const id = useUid();
  return <g><defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="1" stopColor={c} stopOpacity={0.96} /></linearGradient></defs>
    <rect x={-80} y={from} width={2080} height={to - from} fill={`url(#${id})`} /><rect x={-80} y={to - 1} width={2080} height={200} fill={c} opacity={0.96} /></g>;
};
/** A glowing footprint: where the lantern has to come back to. */
export const Footprint: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><ellipse cx={4} cy={0} rx={62} ry={30} fill="#ffcf6e" opacity={0.28} /><g fill="#ffe3a0" stroke="#c9862a" strokeWidth={2.5}><path d="M -30 -5 C -20 -15 2 -14 8 -5 C 12 3 -4 9 -18 8 C -32 7 -36 1 -30 -5 Z" /><path d="M 15 -6 C 24 -12 38 -8 38 0 C 38 8 24 10 16 5 C 12 2 12 -3 15 -6 Z" /></g></g>;
/** Darkens the top of the picture, so a headline over houses stays readable. */
export const TopFade: React.FC<{h?: number}> = ({h = 280}) => {
  const id = useUid();
  return <g><defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={C.bg} stopOpacity={0.94} /><stop offset="0.6" stopColor={C.bg} stopOpacity={0.8} /><stop offset="1" stopColor={C.bg} stopOpacity={0} /></linearGradient></defs><rect x={-80} y={-60} width={2080} height={h + 60} fill={`url(#${id})`} /></g>;
};
export const Stars: React.FC<{o?: number; h?: number; n?: number; seed?: string}> = ({o = 1, h = 420, n = 90, seed = 's'}) => o <= 0 ? null : <g opacity={o}>
  {Array.from({length: n}, (_, i) => <circle key={i} cx={-40 + 2000 * rnd(seed + i)} cy={h * Math.pow(rnd(seed + 'y' + i), 1.2)} r={1 + 1.9 * rnd(seed + 'r' + i)} fill="#dfe8ff" opacity={0.25 + 0.6 * rnd(seed + 'o' + i)} />)}
</g>;

// ================================================================ the houses
export type HouseSpec = {name: string; w: number; h: number; roofH: number; kind: 'hip' | 'gable' | 'step' | 'mansard'; wall: string; trim: string; roof: string; door: string; doorX: number; wins: [number, number, number, number][]; timber?: boolean; brick?: boolean; clock?: boolean; shop?: [number, number, number, number]; chimney?: number; shutters?: string; box?: boolean};
export const HOUSES: HouseSpec[] = [
  {name: 'button', w: 290, h: 372, roofH: 118, kind: 'hip', wall: '#dcb06a', trim: '#f3e4c4', roof: '#5d6884', door: '#3f6475', doorX: 78, wins: [[40, 322, 62, 88], [128, 322, 62, 88], [212, 322, 50, 88], [186, 172, 70, 92]], chimney: 220, shutters: '#4e7482'},
  {name: 'light', w: 306, h: 332, roofH: 168, kind: 'gable', wall: '#b8705a', trim: '#f0dcc2', roof: '#6c4a4c', door: '#6b3f2f', doorX: 222, wins: [[46, 292, 64, 84], [192, 292, 64, 84], [52, 148, 88, 88]], brick: true, box: true},
  {name: 'sensor', w: 282, h: 396, roofH: 104, kind: 'mansard', wall: '#8fa6ab', trim: '#e6ece8', roof: '#485468', door: '#7d4a3a', doorX: 74, wins: [[36, 346, 56, 92], [114, 346, 56, 92], [192, 346, 56, 92], [174, 180, 76, 96]], chimney: 60},
  {name: 'message', w: 330, h: 326, roofH: 178, kind: 'gable', wall: '#ecdcb8', trim: '#6d4a33', roof: '#a2583f', door: '#4a5a7a', doorX: 92, wins: [[60, 284, 64, 74], [204, 284, 64, 74], [196, 146, 92, 88]], timber: true, chimney: 262},
  {name: 'clock', w: 296, h: 368, roofH: 150, kind: 'step', wall: '#8095b4', trim: '#e9e4d6', roof: '#4a536b', door: '#82543a', doorX: 214, wins: [[42, 318, 58, 88], [190, 318, 58, 88], [46, 160, 84, 90]], clock: true},
  {name: 'display', w: 318, h: 344, roofH: 126, kind: 'hip', wall: '#cf9c84', trim: '#f5e6d2', roof: '#6a5a6e', door: '#55466a', doorX: 252, wins: [[40, 300, 62, 80], [128, 300, 62, 80], [216, 300, 62, 80]], shop: [26, 158, 168, 112], chimney: 70, box: true},
];
/** x of each house's left edge in the street, at full size (2 px joints). */
export const ROW_X: number[] = []; { let x = 26; for (const h of HOUSES) { ROW_X.push(x); x += h.w + 10; } }
export const GROUND = 806;
export const doorCx = (i: number) => ROW_X[i] + HOUSES[i].doorX;

const roofPath = (k: HouseSpec['kind'], w: number, h: number, rh: number) => {
  if (k === 'gable') return `M -20 ${-h + 14} L ${w / 2} ${-h - rh} L ${w + 20} ${-h + 14} L ${w + 20} ${-h - 6} Z`;
  if (k === 'mansard') return `M -16 ${-h} L 16 ${-h - rh} L ${w - 16} ${-h - rh} L ${w + 16} ${-h} Z`;
  return `M -20 ${-h} L ${Math.min(60, w * 0.2)} ${-h - rh} L ${w - Math.min(60, w * 0.2)} ${-h - rh} L ${w + 20} ${-h} Z`;
};
const Win: React.FC<{x: number; y: number; w: number; h: number; trim: string; shutters?: string; box?: boolean; lit?: number}> = ({x, y, w, h, trim, shutters, box, lit = 0}) => <g transform={`translate(${x},${-y})`}>
  {shutters ? <g fill={shutters}><rect x={-15} y={-2} width={13} height={h + 4} rx={2} /><rect x={w + 2} y={-2} width={13} height={h + 4} rx={2} />
    {Array.from({length: 6}, (_, i) => <g key={i} stroke="#00000033" strokeWidth={2}><line x1={-13} x2={-4} y1={8 + i * h / 6} y2={8 + i * h / 6} /><line x1={w + 4} x2={w + 13} y1={8 + i * h / 6} y2={8 + i * h / 6} /></g>)}</g> : null}
  <rect x={-6} y={-6} width={w + 12} height={h + 12} rx={3} fill={trim} />
  <rect width={w} height={h} fill={lit ? '#ffd889' : '#6f8ba3'} />
  {lit ? null : <path d={`M 0 ${h * 0.62} L ${w} ${h * 0.2} L ${w} 0 L 0 0 Z`} fill="#c3dbe8" opacity={0.55} />}
  <path d={`M ${w / 2} 0 V ${h} M 0 ${h * 0.42} H ${w}`} stroke={trim} strokeWidth={4.5} />
  <rect x={-11} y={h + 5} width={w + 22} height={8} rx={2} fill={trim} /><rect x={-11} y={h + 12} width={w + 22} height={3} fill="#00000030" />
  {box ? <g><rect x={-8} y={h + 2} width={w + 16} height={14} rx={3} fill="#7b4f33" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={-2 + i * (w + 4) / 6} cy={h - 1 - (i % 2) * 5} r={7} fill={i % 3 === 1 ? '#e4b7c4' : D.leaf} />)}</g> : null}
</g>;
const Door: React.FC<{x: number; c: string; trim: string; open?: number; lit?: number}> = ({x, c, trim, lit = 0}) => <g transform={`translate(${x},0)`}>
  <path d="M -43 0 V -112 A 43 40 0 0 1 43 -112 V 0 Z" fill={trim} />
  <path d="M -34 0 V -108 A 34 32 0 0 1 34 -108 V 0 Z" fill={c} />
  <path d="M -27 -110 A 27 25 0 0 1 27 -110 Z" fill={lit ? '#ffd889' : '#8fb0c4'} /><path d="M 0 -110 V -134 M 0 -110 L -19 -127 M 0 -110 L 19 -127" stroke={c} strokeWidth={3.5} />
  <g fill="#00000026"><rect x={-25} y={-98} width={21} height={38} rx={2} /><rect x={4} y={-98} width={21} height={38} rx={2} /><rect x={-25} y={-52} width={21} height={40} rx={2} /><rect x={4} y={-52} width={21} height={40} rx={2} /></g>
  <circle cx={24} cy={-55} r={4.5} fill="#f1cf7a" />
  <rect x={-50} y={-8} width={100} height={10} rx={2} fill={D.stone} /><rect x={-58} y={2} width={116} height={9} rx={2} fill={D.stoneDark} />
</g>;

/** A hanging sign over a door: bracket and board; pop 0..1. */
export const Sign: React.FC<{x: number; y: number; t: string; pop?: number; s?: number; swing?: number; c?: string}> = ({x, y, t, pop = 1, s = 1, swing = 0, c = '#f6ecd2'}) => {
  if (pop <= 0) return null;
  const w = Math.max(96, t.length * 18.5 + 34);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform={`scale(${0.5 + 0.5 * pop}) rotate(${swing + (1 - pop) * 20})`} opacity={Math.min(1, pop * 2)}>
      <path d={`M ${-w / 2 - 8} -24 H ${w / 2 + 8}`} stroke="#2d3341" strokeWidth={7} strokeLinecap="round" />
      <path d={`M ${-w / 2 + 16} -22 V 2 M ${w / 2 - 16} -22 V 2`} stroke="#4a5264" strokeWidth={4} />
      <rect x={-w / 2} y={0} width={w} height={50} rx={9} fill="#4b2f1e" /><rect x={-w / 2 + 5} y={5} width={w - 10} height={40} rx={6} fill="none" stroke="#c99a55" strokeWidth={2.5} />
      <text x={0} y={35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={c}>{t}</text>
    </g>
  </g>;
};

export const House: React.FC<{i: number; x: number; y: number; s?: number; sign?: number; detail?: number; lit?: number; flip?: boolean; label?: string; noSign?: boolean}> = ({i, x, y, s = 1, sign = 1, detail = 1, lit = 0, label, noSign}) => {
  const id = useUid();
  const H = HOUSES[i % HOUSES.length];
  const {w, h, roofH: rh} = H;
  const rows = Math.floor((rh + 10) / 17);
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs>
      <clipPath id={id + 'r'}><path d={H.kind === 'gable' ? `M -20 ${-h + 14} L ${w / 2} ${-h - rh} L ${w + 20} ${-h + 14} Z` : roofPath(H.kind, w, h, rh)} /></clipPath>
      <linearGradient id={id + 's'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity={0.16} /><stop offset="0.35" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.26} /></linearGradient>
    </defs>
    {H.chimney ? <g><rect x={H.chimney} y={-h - rh - 26} width={36} height={rh + 20} fill="#9b6a56" /><rect x={H.chimney - 5} y={-h - rh - 34} width={46} height={12} rx={2} fill="#7d5243" /><rect x={H.chimney + 8} y={-h - rh - 46} width={8} height={14} fill="#b9705a" /><rect x={H.chimney + 21} y={-h - rh - 46} width={8} height={14} fill="#b9705a" /></g> : null}
    {H.kind === 'step' ? <path d={`M 0 0 V ${-h} H 0 ${[0, 1, 2, 3].map(k => `V ${-h - (k + 1) * rh / 4.4} H ${(k + 1) * w * 0.095}`).join(' ')} V ${-h - rh} H ${w - 4 * w * 0.095} ${[3, 2, 1, 0].map(k => `V ${-h - (k + 1) * rh / 4.4} H ${w - k * w * 0.095}`).join(' ')} V 0 Z`} fill={H.wall} />
      : H.kind === 'gable' ? <path d={`M 0 0 V ${-h} L ${w / 2} ${-h - rh + 14} L ${w} ${-h} V 0 Z`} fill={H.wall} />
      : <rect x={0} y={-h} width={w} height={h} fill={H.wall} />}
    {H.brick && detail ? Array.from({length: 46}, (_, k) => { const ry = Math.floor(rnd(id.length + 'b' + i + k) * ((h + 40) / 15)); return <rect key={k} x={8 + rnd('bx' + i + k) * (w - 40)} y={-ry * 15 - 34} width={24} height={9} rx={1.5} fill={k % 3 ? '#9c5a47' : '#cf8a72'} opacity={0.55} />; }) : null}
    {H.timber ? <g stroke={H.trim} strokeWidth={11} strokeLinecap="square"><path d={`M 6 ${-30} V ${-h} M ${w - 6} ${-30} V ${-h} M 0 ${-h} H ${w} M 0 ${-h * 0.56} H ${w} M ${w / 2} ${-h * 0.56} V ${-h - rh + 30}`} fill="none" /><path d={`M 14 ${-h * 0.58} L 48 ${-h + 8} M ${w - 14} ${-h * 0.58} L ${w - 48} ${-h + 8} M ${w / 2 - 10} ${-h - 6} L ${w / 2 - 70} ${-h - 4} M ${w / 2} ${-h - rh + 70} L ${w / 2 - 52} ${-h - 4} M ${w / 2} ${-h - rh + 70} L ${w / 2 + 52} ${-h - 4}`} fill="none" strokeWidth={9} /></g> : null}
    {H.kind === 'step' ? [0, 1, 2, 3].map(k => <g key={k} fill={H.trim}><rect x={k * w * 0.095 - 4} y={-h - (k + 1) * rh / 4.4 - 8} width={w * 0.095 + 8} height={9} /><rect x={w - (k + 1) * w * 0.095 - 4} y={-h - (k + 1) * rh / 4.4 - 8} width={w * 0.095 + 8} height={9} /></g>) : null}
    {H.kind === 'step' ? <rect x={w * 0.38 - 6} y={-h - rh - 8} width={w * 0.24 + 12} height={10} fill={H.trim} /> : null}
    {H.kind === 'gable' && !H.timber ? <circle cx={w / 2} cy={-h - rh * 0.36} r={24} fill="#6f8ba3" stroke={H.trim} strokeWidth={8} /> : null}
    {H.clock ? <g transform={`translate(${w / 2},${-h - rh * 0.36})`}><circle r={38} fill="#f6f0df" stroke="#3b4356" strokeWidth={7} />{Array.from({length: 12}, (_, k) => <line key={k} x1={0} x2={0} y1={-31} y2={k % 3 ? -27 : -24} stroke="#3b4356" strokeWidth={3} transform={`rotate(${k * 30})`} />)}<path d="M 0 0 L 0 -23 M 0 0 L 15 8" stroke="#3b4356" strokeWidth={5} strokeLinecap="round" /></g> : null}
    {H.kind === 'hip' || H.kind === 'mansard' ? <g>
      <path d={roofPath(H.kind, w, h, rh)} fill={H.roof} />
      <g clipPath={`url(#${id}r)`}>{detail ? Array.from({length: rows}, (_, r) => { const yy = -h - 4 - r * 17, n = Math.ceil((w + 60) / 20); return <path key={r} d={`M ${-30 + (r % 2) * 10} ${yy} ${Array.from({length: n}, () => 'q 10 9 20 0').join(' ')}`} fill="none" stroke="#00000038" strokeWidth={3} />; }) : null}</g>
      <rect x={-22} y={-h - 5} width={w + 44} height={11} rx={4} fill={H.trim} /><rect x={0} y={-h + 6} width={w} height={9} fill="#0000002c" />
      <rect x={H.kind === 'mansard' ? 12 : Math.min(60, w * 0.2) - 6} y={-h - rh - 5} width={H.kind === 'mansard' ? w - 24 : w - 2 * Math.min(60, w * 0.2) + 12} height={9} rx={4} fill="#00000040" />
    </g> : null}
    {H.kind === 'mansard' ? <g transform={`translate(${w / 2 - 34},${-h - 12})`}><path d="M -8 0 V -60 L 34 -88 L 76 -60 V 0 Z" fill={H.trim} /><rect x={8} y={-54} width={52} height={50} fill="#6f8ba3" /><path d="M 34 -54 V -4 M 8 -30 H 60" stroke={H.trim} strokeWidth={4} /></g> : null}
    {H.kind === 'gable' ? <g><path d={`M -24 ${-h + 16} L ${w / 2} ${-h - rh} L ${w + 24} ${-h + 16} L ${w + 24} ${-h - 14} L ${w / 2} ${-h - rh - 32} L -24 ${-h - 14} Z`} fill={H.roof} /><path d={`M -24 ${-h + 16} L ${w / 2} ${-h - rh} L ${w + 24} ${-h + 16}`} stroke="#00000045" strokeWidth={6} fill="none" /></g> : null}
    <rect x={0} y={-34} width={w} height={34} fill={D.stone} />{detail ? <path d={`M 0 -34 H ${w} M 0 -17 H ${w} ${Array.from({length: 6}, (_, k) => `M ${20 + k * w / 6} -34 V -17 M ${46 + k * w / 6} -17 V 0`).join(' ')}`} stroke="#00000022" strokeWidth={3} /> : null}
    {H.wins.map((q, k) => <Win key={k} x={q[0]} y={q[1]} w={q[2]} h={q[3]} trim={H.trim} shutters={H.shutters} box={H.box && k !== 2} lit={lit} />)}
    {H.shop ? <g transform={`translate(${H.shop[0]},${-H.shop[1]})`}>
      <rect x={-8} y={-8} width={H.shop[2] + 16} height={H.shop[3] + 16} rx={4} fill="#55466a" /><rect width={H.shop[2]} height={H.shop[3]} fill={lit ? '#ffd889' : '#7d98ab'} /><path d={`M 0 ${H.shop[3] * 0.7} L ${H.shop[2]} 10 V 0 H 0 Z`} fill="#cfe3ec" opacity={lit ? 0 : 0.5} />
      <path d={`M -16 -8 H ${H.shop[2] + 16} L ${H.shop[2] + 26} 20 H -26 Z`} fill="#e8d6b4" />{Array.from({length: 5}, (_, k) => <path key={k} d={`M ${-10 + k * 42} -8 h 20 l 4 28 h -24 Z`} fill="#8a6fa8" />)}
    </g> : null}
    <Door x={H.doorX} c={H.door} trim={H.trim} lit={lit} />
    <path d={H.kind === 'gable' ? `M 0 0 V ${-h} L ${w / 2} ${-h - rh + 14} L ${w} ${-h} V 0 Z` : `M 0 0 V ${-h} H ${w} V 0 Z`} fill={`url(#${id}s)`} />
    {noSign ? null : <Sign x={H.doorX} y={-212 + (H.shop ? -2 : 0)} t={label ?? H.name} pop={sign} />}
  </g>;
};

// ================================================================ street furniture
export const Tree: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={2} rx={54} ry={12} fill="#00000030" /><path d="M -9 0 C -6 -40 -8 -60 -4 -90 H 6 C 8 -60 8 -40 12 0 Z" fill="#76533a" />
  <circle cx={-34} cy={-108} r={40} fill={D.leafDark} /><circle cx={34} cy={-104} r={42} fill={D.leafDark} /><circle cx={0} cy={-140} r={50} fill={D.leaf} /><circle cx={-26} cy={-122} r={34} fill={D.leaf} /><circle cx={-12} cy={-156} r={26} fill={D.leafHi} /><circle cx={24} cy={-130} r={22} fill={D.leafHi} opacity={0.8} />
</g>;
/** A cast-iron street lamp; drawn under the night, its light comes from Night's lights and LampGlow. */
export const lampHead = (x: number, y: number, s = 1) => ({x, y: y - 292 * s});
export const StreetLamp: React.FC<{x: number; y: number; s?: number; on?: number}> = ({x, y, s = 1, on = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M -24 0 H 24 L 16 -22 H -16 Z" fill={D.iron} /><rect x={-7} y={-250} width={14} height={232} fill={D.iron} /><rect x={-7} y={-250} width={4} height={232} fill={D.ironHi} /><rect x={-13} y={-120} width={26} height={9} rx={4} fill={D.iron} /><rect x={-15} y={-256} width={30} height={10} rx={4} fill={D.iron} />
  <path d="M -20 -258 L -30 -322 H 30 L 20 -258 Z" fill={on > 0 ? '#ffe2a0' : '#97a9b8'} stroke={D.iron} strokeWidth={6} /><path d="M 0 -258 V -322" stroke={D.iron} strokeWidth={4} /><path d="M -38 -322 H 38 L 14 -350 H -14 Z" fill={D.iron} /><circle cx={0} cy={-356} r={8} fill={D.iron} />
</g>;
/** The lit glass of a lamp, drawn over the night. */
export const Glow: React.FC<{x: number; y: number; r?: number; a?: number; c?: string}> = ({x, y, r = 120, a = 1, c = '#ffd27a'}) => {
  const id = useUid();
  return a <= 0 ? null : <g opacity={a}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.95} /><stop offset="0.22" stopColor={c} stopOpacity={0.5} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
};
export const Bench: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={2} rx={120} ry={10} fill="#00000030" />
  {[-84, 84].map(k => <path key={k} d={`M ${k} 0 V -52 M ${k} -52 V -112 M ${k - 8} 0 H ${k + 8}`} stroke={D.iron} strokeWidth={11} strokeLinecap="round" />)}
  <rect x={-110} y={-60} width={220} height={16} rx={5} fill={D.wood} /><rect x={-110} y={-60} width={220} height={5} rx={2} fill={D.woodHi} />
  <rect x={-110} y={-90} width={220} height={13} rx={5} fill={D.wood} /><rect x={-110} y={-114} width={220} height={13} rx={5} fill={D.wood} />
</g>;

// ================================================================ the street, seen from the road
const COBBLES = Array.from({length: 5}, (_, r) => Array.from({length: 30 - r * 3}, (_, k) => ({r, k, j: rnd('c' + r + '-' + k)})));
export const StreetBack: React.FC<{px?: number; horizon?: number; far?: number}> = ({px = 0, horizon = 640, far = 0}) => {
  const k = lerp(1, 0.46, far);
  const id = useUid();
  return <g>
    <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={D.skyTop} /><stop offset="1" stopColor={D.skyLow} /></linearGradient></defs>
    <rect x={-80} y={-60} width={2080} height={horizon + 120} fill={`url(#${id})`} />
    <g transform={`translate(${px * 0.3},${horizon - 640})`}>
      <path d="M -120 640 C 120 470 380 520 620 560 C 860 420 1120 440 1360 540 C 1600 470 1840 480 2060 600 V 900 H -120 Z" fill={D.hill2} />
      <path d="M -120 660 C 200 560 420 600 760 620 C 1100 540 1500 580 2060 640 V 900 H -120 Z" fill={D.hill} />
    </g>
    <g transform={`translate(${px * 0.6 + 960 * (1 - k) * (1 - far * 0.25)},${horizon - 640 * k}) scale(${k})`} >
      <path d="M 1180 640 V 350 L 1216 236 L 1252 350 V 640 Z" fill={D.back} /><path d="M 1216 236 V 206 M 1206 218 H 1226" stroke={D.back} strokeWidth={5} />
      {Array.from({length: 13 + Math.round(16 * far)}, (_, k) => { const x = -60 - 900 * far + k * 164, hh = 190 + 100 * rnd('bk' + k), w = 130 + 50 * rnd('bw' + k); return <path key={k} d={`M ${x} 700 V ${640 - hh} L ${x + w / 2} ${640 - hh - 60 - 30 * rnd('br' + k)} L ${x + w} ${640 - hh} V 700 Z`} fill={k % 2 ? D.back : D.back2} />; })}
    </g>
  </g>;
};
export const StreetGround: React.FC<{y?: number}> = ({y = GROUND}) => <g>
  <rect x={-80} y={y - 2} width={2080} height={70} fill={D.pave} />
  {Array.from({length: 22}, (_, k) => <path key={k} d={`M ${-40 + k * 96} ${y} L ${-62 + k * 98} ${y + 56}`} stroke={D.paveLine} strokeWidth={3} />)}
  <path d={`M -80 ${y + 28} H 2000`} stroke={D.paveLine} strokeWidth={2.5} />
  <rect x={-80} y={y + 56} width={2080} height={16} fill={D.kerb} /><rect x={-80} y={y + 70} width={2080} height={8} fill="#00000040" />
  <rect x={-80} y={y + 76} width={2080} height={320} fill={D.road} />
  {COBBLES.flat().map(c => { const n = 30 - c.r * 3, w = 2080 / n, h = 26 + c.r * 9; const yy = y + 84 + [0, 30, 69, 117, 174][c.r]; return <rect key={c.r + '-' + c.k} x={-80 + c.k * w + (c.r % 2 ? w / 2 : 0) + 3} y={yy} width={w - 7} height={h} rx={h * 0.42} fill={c.j > 0.55 ? D.cobble : c.j > 0.2 ? '#99938c' : D.cobbleHi} opacity={0.85} />; })}
</g>;
/** The six-door street in full. Draw Night and the lamps on top. */
export const Street: React.FC<{signs?: number | number[]; lit?: number[]; labels?: string[]; px?: number; children?: React.ReactNode; noSigns?: boolean}> = ({signs = 1, lit = [], labels, px = 0, children, noSigns}) => <g>
  <StreetBack px={px} />
  <g transform={`translate(${px},0)`}>
    <House i={5} x={ROW_X[0] - 330} y={GROUND} noSign /><House i={0} x={ROW_X[5] + HOUSES[5].w + 10} y={GROUND} noSign />
    {HOUSES.map((h, i) => <House key={i} i={i} x={ROW_X[i]} y={GROUND} sign={Array.isArray(signs) ? signs[i] ?? 0 : signs} lit={lit[i] || 0} label={labels?.[i]} noSign={noSigns} />)}
  </g>
  <StreetGround />
  {children}
</g>;

// ================================================================ the ring road, seen from above at a slant
export const RING = {cx: 960, cy: 694, rx: 650, ry: 232, w: 50, wy: 33};
/** A point on the ring road. t is in turns, clockwise on screen, with the gate at t = 0. */
export const GATE_A = 10;
export const ringPt = (t: number, k = 1) => { const a = (GATE_A + t * 360) * Math.PI / 180; return {x: RING.cx + RING.rx * k * Math.cos(a), y: RING.cy + RING.ry * k * Math.sin(a)}; };
export const ringAng = (deg: number, dx = 0, dy = 0) => { const a = deg * Math.PI / 180; return {x: RING.cx + (RING.rx + dx) * Math.cos(a), y: RING.cy + (RING.ry + dy) * Math.sin(a)}; };
/** where the six houses stand on the ring (degrees, clockwise from the right), and the t of their doors */
export const RING_A = [197, 226, 254, 284, 313, 340];
export const ringT = (i: number) => ((RING_A[i] - GATE_A) % 360) / 360;
const depth = (y: number) => 0.425 + 0.085 * ((y - 440) / 250);
const ringHouse = (i: number) => { const p = ringAng(RING_A[i], 74, 44); const s = depth(p.y); return {x: p.x - HOUSES[i].w * s / 2, y: p.y + 8, s}; };
const bandPt = (u: number, side: 1 | -1, close: number) => {
  const a = (90 + 360 * u) * Math.PI / 180;
  const ex = RING.cx + (RING.rx + side * RING.w) * Math.cos(a), ey = RING.cy + (RING.ry + side * RING.wy) * Math.sin(a);
  const lx = -140 + 2200 * u, ly = side > 0 ? GROUND + 76 : GROUND + 230;
  return [lerp(lx, ex, close), lerp(ly, ey, close)];
};
export const RingTown: React.FC<{close?: number; signs?: number | number[]; center?: boolean; houses?: boolean; labels?: string[]; lit?: number[]; children?: React.ReactNode; noSigns?: boolean; square?: React.ReactNode}> = ({close = 1, signs = 1, center = true, labels, lit = [], children, noSigns, square}) => {
  const N = 96, hz = lerp(640, 452, close);
  const band = (a: number, b: number) => { const o: string[] = [], q: string[] = []; for (let i = 0; i <= N; i++) { const u = i / N; const A = bandPt(u, 1, close), B = bandPt(u, -1, close); const C1 = [lerp(A[0], B[0], a), lerp(A[1], B[1], a)], C2 = [lerp(A[0], B[0], b), lerp(A[1], B[1], b)]; o.push(`${C1[0].toFixed(1)} ${C1[1].toFixed(1)}`); q.unshift(`${C2[0].toFixed(1)} ${C2[1].toFixed(1)}`); } return `M ${o.join(' L ')} L ${q.join(' L ')} Z`; };
  return <g>
    <StreetBack horizon={hz} far={close} />
    <rect x={-80} y={hz - 14} width={2080} height={800} fill="#b3ad8a" />
    <path d={`M -80 ${hz - 10} H 2000 V ${hz + 40} Q 960 ${hz + 4} -80 ${hz + 40} Z`} fill={D.grassDark} opacity={0.7} />
    <ellipse cx={960} cy={lerp(1000, 740, close)} rx={1100} ry={330} fill={D.grass} opacity={0.75} />
    <path d={band(0, 1)} fill={D.kerb} /><path d={band(0.08, 0.92)} fill={D.road} />
    {close > 0.6 ? Array.from({length: 3}, (_, r) => Array.from({length: 74}, (_, k) => { const a = (k + (r % 2) * 0.5) * 360 / 74, p = ringAng(a, -28 + r * 28, -19 + r * 19); return <ellipse key={r + '-' + k} cx={p.x} cy={p.y} rx={13} ry={7} fill={rnd('rc' + r + k) > 0.5 ? D.cobble : D.cobbleHi} opacity={0.6 * (close - 0.6) / 0.4} />; })) : null}
    {center && close > 0.5 ? <g opacity={(close - 0.5) * 2}>
      <ellipse cx={960} cy={RING.cy + 4} rx={340} ry={118} fill={D.pave} /><ellipse cx={960} cy={RING.cy + 4} rx={340} ry={118} fill="none" stroke={D.paveLine} strokeWidth={4} /><ellipse cx={960} cy={RING.cy + 4} rx={240} ry={82} fill="none" stroke={D.paveLine} strokeWidth={3} />
      {square ?? <g>
        <Tree x={730} y={672} s={0.62} /><Tree x={1200} y={676} s={0.6} /><Tree x={690} y={764} s={0.74} /><Tree x={1236} y={768} s={0.74} />
        <g transform="translate(960,712)"><ellipse cx={0} cy={0} rx={92} ry={32} fill={D.stoneDark} /><ellipse cx={0} cy={-12} rx={92} ry={32} fill={D.stone} /><ellipse cx={0} cy={-12} rx={76} ry={25} fill="#7fa6bf" /><rect x={-9} y={-72} width={18} height={62} fill={D.stone} /><ellipse cx={0} cy={-72} rx={34} ry={11} fill={D.stone} /><ellipse cx={0} cy={-75} rx={26} ry={7} fill="#7fa6bf" /><path d="M 0 -78 V -96 M 0 -92 Q -18 -96 -24 -76 M 0 -92 Q 18 -96 24 -76" stroke="#cfe6f2" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
      </g>}
    </g> : null}
    {close > 0.7 ? <g opacity={(close - 0.7) / 0.3}>{[[-40, 560, 3, .37], [70, 520, 5, .33], [176, 500, 2, .31], [430, 476, 4, .3], [548, 470, 1, .3], [826, 464, 5, .3], [1010, 464, 0, .3], [1272, 470, 2, .3], [1388, 480, 5, .3], [1660, 508, 1, .32], [1770, 530, 3, .34], [1880, 566, 0, .38]].map(([x, y, i, s], k) => <House key={k} i={i} x={x} y={y} s={s} sign={0} noSign detail={0} />)}</g> : null}
    {HOUSES.map((h, i) => { const r = ringHouse(i); return <House key={i} i={i} x={lerp(ROW_X[i], r.x, close)} y={lerp(GROUND, r.y, close)} s={lerp(1, r.s, close)} sign={0} detail={close > 0.5 ? 0 : 1} lit={lit[i] || 0} noSign />; })}
    {noSigns ? null : HOUSES.map((h, i) => { const r = ringHouse(i), s = lerp(1, r.s, close); const pop = Array.isArray(signs) ? signs[i] ?? 0 : signs; return <Sign key={i} x={lerp(ROW_X[i] + h.doorX, r.x + h.w * r.s / 2, close)} y={lerp(GROUND - 212, r.y - 104, close)} t={labels?.[i] ?? h.name} pop={pop} s={lerp(1, 0.74, close)} />; })}
    {close > 0.8 ? <g opacity={(close - 0.8) * 5}><Tree x={110} y={800} s={1.05} /><Tree x={236} y={930} s={1.25} /><Tree x={1830} y={900} s={1.2} /></g> : null}
    {children}
  </g>;
};

// ================================================================ R1: the lantern
/** The lantern: (x, y) is the middle of its glass. It swings from its handle; dark = 0 puts the flame out. */
export const Lantern: React.FC<{x: number; y: number; s?: number; swing?: number; lit?: number; o?: number; halo?: number; t?: number}> = ({x, y, s = 1, swing = 0, lit = 1, o = 1, halo = 1, t = 0}) => {
  const id = useUid();
  const fl = 1 + 0.05 * Math.sin(t * 0.31) + 0.03 * Math.sin(t * 0.77);
  return o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <defs>
      <radialGradient id={id + 'g'}><stop offset="0" stopColor="#fff2c8" stopOpacity={0.95} /><stop offset="0.18" stopColor="#ffd67e" stopOpacity={0.62} /><stop offset="0.5" stopColor="#f2b950" stopOpacity={0.2} /><stop offset="1" stopColor="#f2b950" stopOpacity={0} /></radialGradient>
      <linearGradient id={id + 'b'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={lit ? '#ffe9b0' : '#55627a'} /><stop offset="1" stopColor={lit ? '#f7b548' : '#3a465c'} /></linearGradient>
    </defs>
    {lit > 0 && halo > 0 ? <circle r={190 * fl} fill={`url(#${id}g)`} opacity={0.9 * lit * halo} /> : null}
    <g transform={`rotate(${swing} 0 -78)`}>
      <path d="M -20 -46 C -26 -92 26 -92 20 -46" fill="none" stroke="#2a3040" strokeWidth={6} />
      <circle cx={0} cy={-82} r={8} fill="none" stroke="#2a3040" strokeWidth={5} />
      <path d="M -32 -34 L -13 -56 H 13 L 32 -34 Z" fill="#39415a" stroke="#1c2130" strokeWidth={3} strokeLinejoin="round" /><rect x={-9} y={-62} width={18} height={9} rx={3} fill="#39415a" />
      <path d="M -25 -34 H 25 L 29 34 H -29 Z" fill={`url(#${id}b)`} opacity={lit ? 1 : 0.8} />
      {lit > 0 ? <g transform={`translate(0,22) scale(${fl})`} opacity={lit}><path d="M 0 2 C -15 -8 -9 -24 0 -42 C 9 -24 15 -8 0 2 Z" fill="#fff6da" /><path d="M 0 0 C -7 -6 -5 -14 0 -24 C 5 -14 7 -6 0 0 Z" fill="#ff9d3c" /></g> : null}
      <path d="M -25 -34 L -29 34 M 25 -34 L 29 34 M 0 -34 V -18 M -27 -2 H -19 M 27 -2 H 19" stroke="#2a3040" strokeWidth={5} />
      <rect x={-36} y={32} width={72} height={13} rx={4} fill="#39415a" stroke="#1c2130" strokeWidth={3} /><rect x={-28} y={45} width={56} height={7} rx={3} fill="#2a3040" />
    </g>
  </g>;
};

// ================================================================ R4: the dog, its bowl and the gate
/** The dog, side on and facing left (flip turns it round); (x, y) is on the ground under its middle. */
export const Dog: React.FC<{x: number; y: number; s?: number; pose?: 'lie' | 'stand' | 'bark' | 'sit'; flip?: boolean; wag?: number; happy?: boolean; o?: number; tag?: boolean; look?: number}> = ({x, y, s = 1, pose = 'lie', flip, wag = 0, happy, o = 1, tag = true, look = 0}) => {
  const coat = '#dcae72', shade = '#b88650', cream = '#f5e4c2', ear = '#7d4c2d', patch = '#a56b3f', line = '#4a2f1d';
  const head = (hx: number, hy: number, r: number, open = 0) => <g transform={`translate(${hx},${hy}) rotate(${r})`}>
    <path d="M -34 8 C -62 8 -80 14 -82 26 C -82 40 -60 42 -34 38 Z" fill={cream} stroke={line} strokeWidth={4} transform={`rotate(${-open * 10} -30 20)`} />
    {open ? <g><path d="M -36 34 C -58 42 -66 56 -56 62 C -44 66 -28 54 -22 40 Z" fill={cream} stroke={line} strokeWidth={4} /><path d="M -38 36 C -52 42 -58 50 -52 54 C -44 56 -32 48 -28 40 Z" fill="#c9566a" /></g> : <path d="M -74 33 C -60 40 -46 38 -34 32" stroke={line} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    <path d="M -44 14 C -46 -26 -20 -44 8 -42 C 36 -40 46 -16 42 12 C 38 38 10 48 -14 44 C -34 42 -44 32 -44 14 Z" fill={coat} stroke={line} strokeWidth={4} />
    <path d="M -44 8 C -40 -20 -28 -36 -14 -40 C -18 -16 -26 4 -40 22 Z" fill={cream} />
    <ellipse cx={-80} cy={20 - open * 8} rx={9} ry={7.5} fill="#2a1a12" />
    {happy ? <path d="M -30 -4 q 8 -9 16 0" stroke={line} strokeWidth={5} fill="none" strokeLinecap="round" /> : <g><circle cx={-22} cy={-4} r={6} fill="#2a1a12" /><circle cx={-24} cy={-6} r={2} fill="#fff" /></g>}
    <path d="M 10 -38 C 34 -46 54 -28 52 6 C 50 34 36 50 24 42 C 10 34 12 0 2 -20 Z" fill={ear} stroke={line} strokeWidth={4} />
  </g>;
  const collar = (cx: number, cy: number, r: number) => <g transform={`translate(${cx},${cy}) rotate(${r})`}><rect x={-33} y={-8} width={66} height={16} rx={7} fill="#3f6f8c" stroke={line} strokeWidth={3} />{tag ? <g><circle cx={-18} cy={18} r={11} fill="#f2c85c" stroke={line} strokeWidth={3} /></g> : null}</g>;
  const tail = (tx: number, ty: number, base: number, len = 1) => <g transform={`translate(${tx},${ty}) rotate(${base + wag})`}><path d={`M 0 0 C ${26 * len} -8 ${58 * len} -14 ${84 * len} -34`} stroke={line} strokeWidth={27} strokeLinecap="round" fill="none" /><path d={`M 0 0 C ${26 * len} -8 ${58 * len} -14 ${84 * len} -34`} stroke={coat} strokeWidth={19} strokeLinecap="round" fill="none" /><path d={`M ${66 * len} -20 L ${84 * len} -34`} stroke={cream} strokeWidth={17} strokeLinecap="round" fill="none" /></g>;
  return o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
    <ellipse cx={0} cy={2} rx={130} ry={13} fill="#00000038" />
    {pose === 'lie' ? <g>
      {tail(96, -16, 24)}
      <path d="M -70 -2 C -76 -46 -48 -84 -6 -80 C 40 -84 92 -76 108 -42 C 118 -18 112 -2 98 -2 Z" fill={coat} stroke={line} strokeWidth={4.5} />
      <path d="M 12 -80 C 44 -82 78 -76 94 -58 C 72 -48 34 -50 12 -80 Z" fill={patch} />
      <path d="M 40 -2 C 34 -34 60 -54 86 -44 C 108 -34 110 -4 100 -2 Z" fill={coat} stroke={line} strokeWidth={4} /><path d="M 26 -2 H 100 C 100 -18 60 -22 34 -16 C 24 -14 22 -4 26 -2 Z" fill={cream} stroke={line} strokeWidth={4} />
      <path d="M -50 -44 C -86 -40 -104 -24 -138 -18 C -150 -16 -150 -2 -138 -2 H -56 Z" fill={cream} stroke={line} strokeWidth={4.5} />
      {collar(-58, -76, -28)}{head(-84, -118 + look, 4)}
    </g> : pose === 'sit' ? <g>
      {tail(62, -12, 30)}
      <path d="M -44 0 C -54 -60 -44 -128 -10 -140 C 40 -134 74 -70 74 -24 C 74 -6 62 0 50 0 Z" fill={coat} stroke={line} strokeWidth={4.5} />
      <path d="M 6 -2 C 0 -40 28 -64 54 -52 C 78 -40 80 -4 66 -2 Z" fill={coat} stroke={line} strokeWidth={4} /><path d="M -44 -84 C -46 -50 -44 -24 -50 -4 H -14 C -14 -40 -8 -70 -14 -100 Z" fill={cream} stroke={line} strokeWidth={4} />
      {collar(-26, -138, -18)}{head(-40, -184 + look, 2)}
    </g> : <g>
      {tail(92, -116, -32)}
      {[[-52, 0.92], [66, 0.92]].map(([lx], k) => <path key={k} d={`M ${lx + 12} -84 L ${lx + 14} -4 H ${lx + 38} L ${lx + 40} -84 Z`} fill={shade} stroke={line} strokeWidth={4} />)}
      <path d="M -82 -112 C -80 -150 -40 -154 0 -150 C 48 -152 98 -152 106 -112 C 110 -80 92 -62 60 -66 C 20 -58 -30 -54 -60 -68 C -76 -76 -84 -92 -82 -112 Z" fill={coat} stroke={line} strokeWidth={4.5} />
      <path d="M 10 -150 C 46 -154 88 -150 98 -128 C 70 -112 30 -120 10 -150 Z" fill={patch} />
      {[-72, 54].map((lx, k) => <path key={k} d={`M ${lx} -84 C ${lx + 2} -50 ${lx + 4} -30 ${lx} -2 H ${lx + 28} C ${lx + 30} -30 ${lx + 34} -56 ${lx + 36} -84 Z`} fill={k ? coat : cream} stroke={line} strokeWidth={4.5} />)}
      {collar(-78, -140, -34)}{head(-108, -186, pose === 'bark' ? 12 : 0, pose === 'bark' ? 1 : 0)}
      {pose === 'bark' ? <g stroke="#fff" strokeWidth={8} strokeLinecap="round"><path d="M -212 -168 L -252 -180 M -214 -140 L -258 -136 M -208 -112 L -246 -94" /></g> : null}
    </g>}
  </g>;
};
/** The bowl, cut away so its level shows: 1 is full, 0 is a reset. (x, y) is the ground under its middle. */
export const Bowl: React.FC<{x: number; y: number; s?: number; level: number; label?: string; w?: number; warn?: boolean}> = ({x, y, s = 1, level, label, w = 1}) => {
  const id = useUid();
  const l = clamp01(level), c = l < 0.25 ? FAULT : '#e8a94a';
  const T = 78 * w, B = 56 * w;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <defs><clipPath id={id}><path d={`M ${-T} -72 H ${T} L ${B} -8 Q 0 0 ${-B} -8 Z`} /></clipPath></defs>
    <ellipse cx={0} cy={2} rx={T + 8} ry={9} fill="#00000040" />
    <path d={`M ${-T - 8} -78 H ${T + 8} L ${B + 8} -2 Q 0 6 ${-B - 8} -2 Z`} fill="#3f6f8c" stroke="#223a4b" strokeWidth={4} strokeLinejoin="round" />
    <path d={`M ${-T} -72 H ${T} L ${B} -8 Q 0 0 ${-B} -8 Z`} fill="#152536" />
    <g clipPath={`url(#${id})`}><rect x={-T - 10} y={-6 - 66 * l} width={2 * T + 20} height={80} fill={c} />{l > 0.04 ? Array.from({length: Math.round(9 * w)}, (_, k) => <circle key={k} cx={-T + 8 + k * 18} cy={-6 - 66 * l} r={10} fill={c} />) : null}{Array.from({length: Math.round(26 * w)}, (_, k) => { const yy = -10 - 58 * rnd('kb' + k); return -yy < 66 * l - 2 ? <circle key={k} cx={(-T + 10) + (2 * T - 20) * rnd('kx' + k)} cy={yy} r={5} fill="#00000030" /> : null; })}</g>
    <rect x={-T - 12} y={-84} width={2 * T + 24} height={12} rx={6} fill="#5f93b3" stroke="#223a4b" strokeWidth={3.5} />
    {label ? <text x={0} y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>{label}</text> : null}
  </g>;
};
/** The last gate: two stone pillars, an iron gate that opens (0..1), and a lamp on the arch. (x, y) ground centre. */
export const Gate: React.FC<{x: number; y: number; s?: number; open?: number; lamp?: number; w?: number}> = ({x, y, s = 1, open = 0, lamp = 0, w = 210}) => {
  const k = 1 - 0.84 * open, n = 6, half = w / 2 - 8;
  const leaf = (d: 1 | -1) => <g transform={`translate(${d * half},0) scale(${-d * k},1)`}>
    <path d={`M 0 -14 H ${half - 3} M 0 -124 H ${half - 3}`} stroke={D.iron} strokeWidth={8} />
    {Array.from({length: n}, (_, i) => { const xx = 5 + i * (half - 12) / (n - 1), t = -150 - 26 * (i / (n - 1)); return <g key={i}><line x1={xx} x2={xx} y1={-6} y2={t} stroke={D.iron} strokeWidth={6} /><path d={`M ${xx - 6} ${t} L ${xx} ${t - 16} L ${xx + 6} ${t} Z`} fill={D.iron} /></g>; })}
  </g>;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    {leaf(1)}{leaf(-1)}
    <path d={`M ${-w / 2 - 6} -206 Q 0 -300 ${w / 2 + 6} -206`} fill="none" stroke={D.iron} strokeWidth={10} /><path d={`M ${-w / 2 - 6} -194 Q 0 -280 ${w / 2 + 6} -194`} fill="none" stroke={D.ironHi} strokeWidth={4} />
    <line x1={0} x2={0} y1={-252} y2={-238} stroke={D.iron} strokeWidth={6} /><path d="M -15 -238 H 15 L 11 -204 H -11 Z" fill={lamp > 0 ? '#ffe2a0' : '#8fa1b1'} stroke={D.iron} strokeWidth={5} />
    {[-1, 1].map(d => <g key={d} transform={`translate(${d * (w / 2 + 24)},0)`}>
      <rect x={-27} y={-206} width={54} height={206} fill={D.stone} />{[0, 1, 2, 3, 4].map(r => <path key={r} d={`M -27 ${-34 - r * 34} H 27 M ${r % 2 ? -6 : 8} ${-34 - r * 34} V ${-r * 34}`} stroke={D.stoneDark} strokeWidth={4} />)}
      <rect x={-36} y={-220} width={72} height={17} rx={4} fill="#d4cdbf" /><circle cx={0} cy={-238} r={19} fill="#d4cdbf" /><rect x={14} y={-206} width={13} height={206} fill="#00000026" />
    </g>)}
  </g>;
};
export const gateLamp = (x: number, y: number, s = 1) => ({x, y: y - 221 * s});

// ================================================================ the interrupt's window
/** A violet window in a wall: the interrupt. shut 0..1 rolls its shutter down; press 1 rests a pebble on the sill. */
export const VioletWindow: React.FC<{x: number; y: number; w?: number; h?: number; shut?: number; flash?: number; pebble?: number; pebbleIn?: number; label?: string; o?: number}> = ({x, y, w = 190, h = 230, shut = 0, flash = 0, pebble = 0, pebbleIn = 0, label, o = 1}) => {
  const id = useUid();
  const n = 9, sh = h * clamp01(shut);
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#cdb9ff" /><stop offset="1" stopColor="#7c5fd0" /></linearGradient><clipPath id={id + 'c'}><rect x={0} y={0} width={w} height={h} /></clipPath></defs>
    {flash > 0 ? <rect x={-34} y={-34} width={w + 68} height={h + 68} rx={26} fill={IRQ} opacity={0.4 * flash} /> : null}
    <rect x={-16} y={-16} width={w + 32} height={h + 32} rx={6} fill="#d9d0ee" /><rect x={-16} y={-16} width={w + 32} height={h + 32} rx={6} fill="none" stroke="#584a80" strokeWidth={4} />
    <rect width={w} height={h} fill={`url(#${id})`} /><rect width={w} height={h} fill="#fff" opacity={0.45 * flash} />
    <path d={`M ${w / 2} 0 V ${h} M 0 ${h * 0.45} H ${w}`} stroke="#d9d0ee" strokeWidth={8} />
    <g clipPath={`url(#${id}c)`}><g transform={`translate(0,${sh - h})`}>{Array.from({length: n}, (_, i) => <g key={i}><rect x={-2} y={i * h / n} width={w + 4} height={h / n - 2} fill={i % 2 ? '#56607a' : '#626d8a'} /><rect x={-2} y={i * h / n} width={w + 4} height={4} fill="#8590ac" /></g>)}<rect x={-2} y={h - 8} width={w + 4} height={8} fill="#2e3648" /></g></g>
    <rect x={-14} y={-26} width={w + 28} height={26} rx={8} fill="#3d465c" stroke="#262d3d" strokeWidth={3} />
    <rect x={-28} y={h + 10} width={w + 56} height={20} rx={5} fill="#cbbfe6" stroke="#584a80" strokeWidth={4} />
    {pebble > 0 ? <g transform={`translate(${w / 2 + (1 - pebble) * 190},${lerp(h - 8, h * 0.6, pebbleIn) - Math.sin(Math.PI * pebble) * 70}) scale(${1 - pebbleIn * 0.4})`} opacity={1 - clamp01((pebbleIn - 0.75) * 4)}><ellipse cx={0} cy={0} rx={21} ry={16} fill="#e9e2fb" stroke="#584a80" strokeWidth={4} /><ellipse cx={-6} cy={-5} rx={7} ry={4} fill="#fff" /></g> : null}
    {label ? <text x={w / 2} y={h + 66} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#cbb8ff">{label}</text> : null}
  </g>;
};
/** The hardware's little tower, with the violet window the interrupts knock from. (x, y) ground centre. */
export const HwTower: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={2} rx={150} ry={26} fill="#00000040" /><path d="M -112 0 V -250 H 112 V 0 Q 0 22 -112 0 Z" fill="#a7a3b8" /><path d="M 60 -250 H 112 V 0 Q 90 8 60 10 Z" fill="#00000026" />
  {[0, 1, 2, 3, 4, 5].map(r => <path key={r} d={`M -112 ${-r * 42 - 6} Q 0 ${-r * 42 + 12} 112 ${-r * 42 - 6}`} stroke="#8a86a0" strokeWidth={3} fill="none" />)}
  <path d="M -134 -246 L 0 -356 L 134 -246 Q 0 -224 -134 -246 Z" fill="#5c5480" /><path d="M -134 -246 Q 0 -224 134 -246" stroke="#403a5e" strokeWidth={7} fill="none" /><circle cx={0} cy={-360} r={9} fill="#403a5e" />
</g>;
export const Mono: React.FC<{x: number; y: number; t: string; s?: number; c?: string; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, t, s = 28, c = C.text, anchor = 'middle'}) => <text x={x} y={y} textAnchor={anchor} fontFamily={MONO} fontWeight={700} fontSize={s} fill={c}>{t}</text>;
export {rgba};
