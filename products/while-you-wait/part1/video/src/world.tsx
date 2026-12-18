// While You Wait's world: a chess simultaneous exhibition. Drawings only; each takes its state as props computed from the frame.
// Plan views (hall from above): Floor, TableTop, PersonTop, HORSE/INNER (the horseshoe). Close-ups: Table3 (board in perspective),
// Piece, Bust, Fig, Flag. Others: WallClock, ChessClock, ScoreSheet, Pen.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack} from './palette';
import {paintRust} from './rustkit';

export const PAPER = '#efe7d2', PAPER2 = '#d9ceb1', INK = '#2a2620', INK2 = '#6d6350', SKIN = '#cfae8c';
export const IVORY = '#ece3cc', WALNUT = '#4a3222', SQL = '#d9c49c', SQD = '#86603f';
export const PLAYER = '#e6d6b0', PLHAIR = '#4b3a30';
export const mono = monoStack(MONO);
export const NEVER = 1e6;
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
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; rot?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, rot, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} transform={rot ? `rotate(${rot},${x},${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------------------------------- plan view: the floor
/** Herringbone-ish boards, a wall all round, light from above. (x, y, w, h) is the inside of the room; `door` = y range of a gap in the right wall. */
export const Floor: React.FC<{x: number; y: number; w: number; h: number; door?: [number, number]; light?: number; tint?: string; wall?: number}> = ({x, y, w, h, door, light = 1, tint = '#3a2c22', wall = 22}) => {
  const id = useUid();
  const rows = Math.ceil(h / 34);
  return (
    <g>
      <defs><radialGradient id={id} cx={0.5} cy={0.46} r={0.72}><stop offset="0" stopColor="#ffdfae" stopOpacity={0.2 * light} /><stop offset="0.6" stopColor="#ffb870" stopOpacity={0.05 * light} /><stop offset="1" stopColor="#000" stopOpacity={0.42} /></radialGradient>
        <clipPath id={id + 'c'}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
      <rect x={x - wall} y={y - wall + 10} width={w + 2 * wall} height={h + 2 * wall} rx={4} fill="#000" opacity={0.35} />
      <rect x={x - wall} y={y - wall} width={w + 2 * wall} height={h + 2 * wall} rx={4} fill="#565c6b" />
      <rect x={x - wall + 4} y={y - wall + 4} width={w + 2 * wall - 8} height={h + 2 * wall - 8} rx={3} fill="#3c414e" />
      <g clipPath={`url(#${id}c)`}>
        <rect x={x} y={y} width={w} height={h} fill={tint} />
        {Array.from({length: rows}, (_, r) => {
          const off = rnd('fl' + r) * 190, n = Math.ceil((w + 190) / 190);
          return <g key={r}>{Array.from({length: n}, (_, k) => <rect key={k} x={x - off + k * 190} y={y + r * 34} width={188.5} height={32.5} fill={mix(tint, rnd('b' + r + '.' + k) > 0.5 ? '#5a4231' : '#231a14', 0.32 * rnd('c' + r + '.' + k))} />)}</g>;
        })}
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
        <rect x={x} y={y} width={w} height={14} fill="#000" opacity={0.28} /><rect x={x} y={y} width={12} height={h} fill="#000" opacity={0.2} />
      </g>
      {door ? <g>
        <rect x={x + w - 1} y={door[0]} width={wall + 2} height={door[1] - door[0]} fill={mix(tint, '#8a6a4a', 0.35)} />
        <path d={`M${x + w},${door[0]} h${wall} M${x + w},${door[1]} h${wall}`} stroke="#8b92a3" strokeWidth={5} />
        <rect x={x + w + wall - 1} y={door[0] - (door[1] - door[0]) * 0.9} width={9} height={(door[1] - door[0]) * 0.9} rx={3} fill="#a87c54" /><circle cx={x + w + wall + 10} cy={door[0] - (door[1] - door[0]) * 0.8} r={4} fill="#d9b25e" />
      </g> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- plan view: boards
/** Pieces as [file, rank, colour (w/b), big]. Rank 0 is the opponent's side (top, at rot 0). */
export type Sq = [number, number, 'w' | 'b', number];
const START: Sq[] = [...Array.from({length: 8}, (_, i) => [i, 0, 'b', i === 4 ? 3 : i === 3 ? 2 : 1] as Sq), ...Array.from({length: 8}, (_, i) => [i, 1, 'b', 0] as Sq),
  ...Array.from({length: 8}, (_, i) => [i, 6, 'w', 0] as Sq), ...Array.from({length: 8}, (_, i) => [i, 7, 'w', i === 4 ? 3 : i === 3 ? 2 : 1] as Sq)];
/** A believable middle-game position: some men gone, some advanced, different per board. */
export const midgame = (seed: string): Sq[] => {
  const used = new Set<string>(), out: Sq[] = [];
  const put = (p: Sq) => { const k = p[0] + ',' + p[1]; if (used.has(k)) return; used.add(k); out.push(p); };
  START.forEach((p, i) => {
    const r = rnd(seed + i), dir = p[2] === 'b' ? 1 : -1;
    if (p[3] === 3) return put(p);
    if (r < 0.24) return;
    if (p[3] === 0) return put([p[0], p[1] + (r > 0.6 ? dir * (r > 0.82 ? 2 : 1) : 0), p[2], 0]);
    put(r > 0.55 ? [Math.min(7, Math.max(0, p[0] + (r > 0.75 ? 1 : -1))), p[1] + dir * 2, p[2], p[3]] : p);
  });
  return out;
};
const PieceTop: React.FC<{x: number; y: number; r: number; w: boolean; k: number}> = ({x, y, r, w, k}) => {
  const c = w ? '#f3ead4' : '#2b2320';
  return <g transform={`translate(${x},${y})`}>
    <ellipse cx={r * 0.3} cy={r * 0.36} rx={r * 1.02} ry={r} fill="#000" opacity={0.4} />
    <circle r={r} fill={w ? '#c9b890' : '#120e0c'} /><circle r={r * 0.82} fill={c} /><circle cx={-r * 0.2} cy={-r * 0.24} r={r * 0.4} fill={w ? '#fffaf0' : '#6a584c'} opacity={0.85} />
    {k === 3 ? <path d={`M${-r * 0.5},0 H${r * 0.5} M0,${-r * 0.5} V${r * 0.5}`} stroke={w ? '#7a6440' : '#e8d9b4'} strokeWidth={r * 0.26} /> : k === 2 ? <circle r={r * 0.48} fill="none" stroke={w ? '#7a6440' : '#e8d9b4'} strokeWidth={r * 0.2} /> : null}
  </g>;
};
/** A table with its board from above, 150 units square, centred on (x, y). At rot 0 the opponent sits at the top.
    mine / theirs = 0..1 progress of one move each; `c` is an edge colour for the table (a future's colour). */
export const TableTop: React.FC<{x: number; y: number; rot?: number; s?: number; seed?: string; pieces?: Sq[]; mine?: number; theirs?: number; c?: string; o?: number}> = ({x, y, rot = 0, s = 1, seed = 'a', pieces, mine = 0, theirs = 0, c, o = 1}) => {
  const P = React.useMemo(() => pieces ?? midgame(seed), [pieces, seed]);
  const sq = 14.2, b = 8 * sq;
  const im = P.findIndex(p => p[2] === 'w' && p[3] === 0 && !P.some(q => q[0] === p[0] && q[1] === p[1] - 1)), it = P.findIndex(p => p[2] === 'b' && p[3] === 0 && !P.some(q => q[0] === p[0] && q[1] === p[1] + 1));
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={-72} y={-70} width={150} height={150} rx={9} fill="#000" opacity={0.35} transform={`rotate(${-rot}) translate(6,8) rotate(${rot})`} />
      <rect x={-75} y={-75} width={150} height={150} rx={9} fill={c ? mix('#6b4a32', c, 0.5) : '#6b4a32'} stroke={c ?? '#8a6444'} strokeWidth={c ? 5 : 2.5} />
      <rect x={-b / 2 - 5} y={-b / 2 - 5} width={b + 10} height={b + 10} rx={2} fill="#3a271b" />
      {Array.from({length: 64}, (_, i) => { const f = i % 8, r = Math.floor(i / 8); return <rect key={i} x={-b / 2 + f * sq} y={-b / 2 + r * sq} width={sq} height={sq} fill={(f + r) % 2 ? SQD : SQL} />; })}
      {P.map((p, i) => { const dy = i === im ? -smooth(mine) : i === it ? smooth(theirs) : 0; return <PieceTop key={i} x={-b / 2 + (p[0] + 0.5) * sq} y={-b / 2 + (p[1] + dy + 0.5) * sq} r={p[3] ? 5.7 : 4.8} w={p[2] === 'w'} k={p[3]} />; })}
    </g>
  );
};

/** A person from above. rot 0 faces up the frame. Units: shoulders 84 wide. reach 0..1 = right arm stretched forward;
    think 0..1 = head bowed on a hand; up 0..1 = head lifted (a face shows); walk = phase in radians. */
export const PersonTop: React.FC<{x: number; y: number; rot?: number; s?: number; color?: string; hair?: string; reach?: number; reachL?: number; think?: number; up?: number; walk?: number; chair?: boolean; o?: number; still?: boolean; children?: React.ReactNode}> =
  ({x, y, rot = 0, s = 1, color = '#62708c', hair = '#3a2f28', reach = 0, reachL = 0, think = 0, up = 0, walk, chair, o = 1, children}) => {
    const sw = walk === undefined ? 0 : Math.sin(walk);
    const arm = (side: 1 | -1, r: number, swing: number) => {
      const sx = side * 34, hx = lerp(side * 38, side * 14, r), hy = lerp(-16 - swing * 13, -66, r), ex = side * lerp(46, 40, r), ey = lerp(-4 - swing * 6, -32, r);
      return <g><path d={`M${sx},2 L${ex},${ey} L${hx},${hy + 5}`} fill="none" stroke={dk(color, 0.14)} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /><circle cx={hx} cy={hy} r={7.5} fill={SKIN} /></g>;
    };
    return (
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
        {chair ? <g><rect x={-31} y={-12} width={62} height={56} rx={11} fill="#1b1d24" /><rect x={-34} y={32} width={68} height={14} rx={7} fill="#2d313c" /></g> : null}
        <ellipse cx={0} cy={8} rx={50} ry={27} fill="#000" opacity={0.34} transform={`rotate(${-rot}) translate(7,9) rotate(${rot})`} />
        {walk !== undefined ? [1, -1].map(k => <path key={k} d={`M${k * 15 - 9},${-k * sw * 24 + 10} v-20 q9,-13 18,0 v20 Z`} fill="#14151a" />) : null}
        {arm(-1, reachL, -sw)}{arm(1, Math.max(reach, think * 0.5), sw)}
        <path d="M-44,4 C-46,-14 -26,-19 0,-19 C26,-19 46,-14 44,4 C42,21 22,24 0,24 C-22,24 -42,21 -44,4 Z" fill={color} />
        <path d="M-44,4 C-42,21 -22,24 0,24 C22,24 42,21 44,4 C36,14 18,15 0,15 C-18,15 -36,14 -44,4 Z" fill="#000" opacity={0.2} />
        <path d="M-30,-13 Q0,-20 30,-13" fill="none" stroke={lt(color, 0.28)} strokeWidth={3} opacity={0.6} strokeLinecap="round" />
        <g transform={`translate(0,${lerp(-5, -17, think) + up * 5})`}>
          <ellipse cx={0} cy={-3 - up * 5} rx={16} ry={18} fill={SKIN} />
          <ellipse cx={0} cy={2 + up * 5} rx={18} ry={18.5} fill={hair} /><ellipse cx={-5} cy={-3 + up * 5} rx={8} ry={7} fill={lt(hair, 0.16)} opacity={0.7} />
          <path d={`M-3.5,${-19 - up * 4} L0,${-24 - up * 4} L3.5,${-19 - up * 4} Z`} fill={SKIN} />
        </g>
        {children}
      </g>
    );
  };

/** The horseshoe: twelve tables, open to the right. [x, y, rot] of each; rot turns the opponent's side outwards. */
const TOPY = 318, BOTY = 832;
export const HORSE: [number, number, number][] = [
  [1158, TOPY, 0], [986, TOPY, 0], [814, TOPY, 0], [642, TOPY, 0], [470, TOPY, 0], [208, 488, -86],
  [208, 662, -94], [470, BOTY, 180], [642, BOTY, 180], [814, BOTY, 180], [986, BOTY, 180], [1158, BOTY, 180]];
const unit = (rot: number): [number, number] => [Math.sin(rot * Math.PI / 180), -Math.cos(rot * Math.PI / 180)];
/** Seat (outside) and standing place (inside) at table i. */
export const seat = (i: number, d = 112): [number, number] => { const [x, y, r] = HORSE[i], u = unit(r); return [x + u[0] * d, y + u[1] * d]; };
export const stand = (i: number, d = 128): [number, number] => { const [x, y, r] = HORSE[i], u = unit(r); return [x - u[0] * d, y - u[1] * d]; };
/** The player's place at lap position u (0 = table 0, 11 = the last, 12 = back at the first), and the facing (degrees) while walking. */
export const lapAt = (u: number): {x: number; y: number; dir: number; face: number} => {
  const i = Math.max(0, Math.min(11, Math.floor(u))), t = clamp01(u - i);
  const P = (k: number) => stand((k + 12) % 12);
  const cr = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const dv = (a: number, b: number, c: number, d: number) => 0.5 * ((c - a) + 2 * (2 * a - 5 * b + 4 * c - d) * t + 3 * (3 * b - a - 3 * c + d) * t * t);
  const [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
  const vx = dv(a[0], b[0], c[0], d[0]), vy = dv(a[1], b[1], c[1], d[1]);
  let f0 = HORSE[i][2], f1 = HORSE[(i + 1) % 12][2]; if (f1 - f0 > 180) f1 -= 360; if (f1 - f0 < -180) f1 += 360;
  return {x: cr(a[0], b[0], c[0], d[0]), y: cr(a[1], b[1], c[1], d[1]), dir: Math.atan2(vx, -vy) * 180 / Math.PI, face: lerp(f0, f1, t)};
};
export const OPPC = ['#5d6f96', '#8a5f58', '#5f7f78', '#7b6a93', '#907348', '#56708a', '#7a5c74', '#5d7a5e', '#6b6f86', '#8b6650', '#4f7280', '#6f6190'];
export const HAIRS = ['#3a2f28', '#1f1c1c', '#6d4c33', '#8c7a64', '#2a2522', '#a08a60', '#4c3a30', '#58534f', '#231f1e', '#7a5a3c', '#37302c', '#c2b8a8'];

/** A round wall clock; `min` = minutes shown (the hour hand follows). */
export const WallClock: React.FC<{x: number; y: number; r: number; min: number; o?: number}> = ({x, y, r, min, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle cx={r * 0.05} cy={r * 0.1} r={r * 1.08} fill="#000" opacity={0.4} /><circle r={r * 1.08} fill="#2c2019" /><circle r={r * 1.03} fill="#7d5a3c" /><circle r={r * 0.95} fill="#2c2019" /><circle r={r * 0.92} fill={IVORY} />
    <path d={`M${-r * 0.65},${-r * 0.65} A${r * 0.92},${r * 0.92} 0 0 1 ${r * 0.65},${-r * 0.65} Q0,${-r * 0.3} ${-r * 0.65},${-r * 0.65} Z`} fill="#fff" opacity={0.25} />
    {Array.from({length: 60}, (_, i) => <line key={i} x1={0} x2={0} y1={-r * 0.86} y2={-r * (i % 5 ? 0.81 : 0.73)} stroke={INK} strokeWidth={r * (i % 5 ? 0.012 : 0.034)} transform={`rotate(${i * 6})`} />)}
    <path d={`M${-r * 0.035},${r * 0.1} L0,${-r * 0.48} L${r * 0.035},${r * 0.1} Z`} fill={INK} stroke={INK} strokeWidth={r * 0.03} transform={`rotate(${min / 2})`} />
    <path d={`M${-r * 0.025},${r * 0.14} L0,${-r * 0.76} L${r * 0.025},${r * 0.14} Z`} fill={INK} stroke={INK} strokeWidth={r * 0.016} transform={`rotate(${min * 6})`} />
    <circle r={r * 0.06} fill="#a33b34" />
  </g>
);

// ---------------------------------------------------------------------------------------- close-ups: pieces
export type Kind = 'P' | 'R' | 'N' | 'B' | 'Q' | 'K';
const HALF: Record<Kind, [number, number][]> = {
  P: [[20, 0], [20, -6], [15, -11], [9, -18], [6.5, -34], [12, -38], [12, -41], [6, -43]],
  R: [[22, 0], [22, -7], [17, -13], [12, -20], [11, -50], [17, -56], [17, -72], [10, -72]],
  N: [[22, 0], [22, -7], [17, -13], [14, -18], [14, -24]],
  B: [[22, 0], [22, -7], [16, -13], [8, -22], [6.5, -50], [13, -54], [13, -57], [7, -60]],
  Q: [[24, 0], [24, -7], [18, -14], [9, -25], [7, -62], [15, -67], [15, -70], [9, -73], [17, -94], [10, -90]],
  K: [[24, 0], [24, -7], [18, -14], [10, -25], [8, -64], [16, -69], [16, -72], [10, -75], [15, -95], [8, -99]],
};
/** A turned piece, standing on (x, y); about 48 wide, a pawn 62 and a king 116 tall at s = 1. */
export const Piece: React.FC<{k: Kind; x: number; y: number; s?: number; w?: boolean; o?: number; lift?: number}> = ({k, x, y, s = 1, w = true, o = 1, lift = 0}) => {
  const id = useUid();
  const base = w ? '#eadfc4' : '#3b2c25', hi = w ? '#fffaf0' : '#8a6d5c', lo = w ? '#a08d66' : '#150f0d';
  const H = HALF[k], d = 'M' + H.map(p => p.join(',')).join(' L') + ' L' + [...H].reverse().map(p => `${-p[0]},${p[1]}`).join(' L') + ' Z';
  const st = {fill: `url(#${id})`, stroke: lo, strokeWidth: 1.4, strokeLinejoin: 'round' as const};
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={lo} /><stop offset="0.28" stopColor={hi} /><stop offset="0.55" stopColor={base} /><stop offset="1" stopColor={lo} /></linearGradient></defs>
      <ellipse cx={10 + lift * 0.25} cy={2} rx={26} ry={7} fill="#000" opacity={lift > 0 ? 0.22 : 0.4} />
      <g transform={`translate(0,${-lift})`}>
        <path d={d} {...st} /><ellipse cx={0} cy={0} rx={H[0][0]} ry={5} {...st} /><path d={`M${-H[0][0]},-6 Q0,-1 ${H[0][0]},-6`} fill="none" stroke={lo} strokeWidth={1.4} opacity={0.7} />
        {k === 'P' ? <circle cx={0} cy={-51} r={11.5} {...st} /> : null}
        {k === 'R' ? <><path d="M-18,-72 V-84 H-10 V-78 H-4 V-84 H4 V-78 H10 V-84 H18 V-72 Z" {...st} /><path d="M-17,-58 Q0,-53 17,-58" fill="none" stroke={lo} strokeWidth={1.6} opacity={0.6} /></> : null}
        {k === 'B' ? <><path d="M0,-92 C14,-82 14,-66 7,-60 L-7,-60 C-14,-66 -14,-82 0,-92 Z" {...st} /><circle cx={0} cy={-95} r={3.6} {...st} /><path d="M3,-84 L10,-72" stroke={lo} strokeWidth={2.6} strokeLinecap="round" /></> : null}
        {k === 'N' ? <path d="M-14,-24 C-16,-44 -2,-50 -3,-58 C-10,-54 -18,-50 -24,-52 C-28,-56 -26,-62 -18,-68 C-12,-78 -6,-84 -2,-86 L0,-94 L7,-86 C20,-78 22,-50 14,-24 Z" {...st} /> : null}
        {k === 'N' ? <><circle cx={-6} cy={-73} r={2.2} fill={lo} /><path d="M8,-82 C16,-70 16,-48 11,-30" fill="none" stroke={lo} strokeWidth={1.8} opacity={0.55} /></> : null}
        {k === 'Q' ? <><path d="M-17,-94 L-13,-84 L-8,-97 L-3,-85 L0,-98 L3,-85 L8,-97 L13,-84 L17,-94 L11,-76 L-11,-76 Z" {...st} /><circle cx={0} cy={-100} r={4} {...st} /></> : null}
        {k === 'K' ? <><path d="M-15,-95 Q0,-104 15,-95 L9,-76 L-9,-76 Z" {...st} /><path d="M0,-101 V-117 M-6.5,-110.5 H6.5" stroke={w ? hi : '#a88672'} strokeWidth={4.6} strokeLinecap="round" /></> : null}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- close-ups: the board in perspective
/** Where board square (file f, rank r; r = 0 far, 7 near; centres) lands for a Table3 at (x, y) (middle of the near edge) with near width w. */
export const proj = (x: number, y: number, w: number, f: number, r: number) => {
  const t = 1 - (r + 0.5) / 8, u = (f + 0.5) / 8 - 0.5, k = 0.55, sc = 1 / (1 + k * t);
  return {x: x + u * w * sc, y: y - w * 0.4 * (t * (1 + k)) * sc, s: sc * w / 560};
};
export type Man = {k: Kind; f: number; r: number; w?: boolean; to?: [number, number]; p?: number; o?: number};
const men0 = (): Man[] => { const B: Kind[] = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']; return [...B.map((k, f) => ({k, f, r: 0, w: false})), ...B.map((_, f) => ({k: 'P' as Kind, f, r: 1, w: false})), ...B.map((_, f) => ({k: 'P' as Kind, f, r: 6, w: true})), ...B.map((k, f) => ({k, f, r: 7, w: true}))]; };
export const OPENING = men0();
/** A position some moves in. */
export const MIDDLE: Man[] = [{k: 'R', f: 0, r: 0, w: false}, {k: 'B', f: 2, r: 0, w: false}, {k: 'Q', f: 3, r: 1, w: false}, {k: 'K', f: 6, r: 0, w: false}, {k: 'R', f: 5, r: 0, w: false}, {k: 'P', f: 0, r: 1, w: false}, {k: 'P', f: 1, r: 2, w: false}, {k: 'P', f: 5, r: 1, w: false}, {k: 'P', f: 6, r: 1, w: false}, {k: 'P', f: 7, r: 2, w: false}, {k: 'N', f: 2, r: 2, w: false}, {k: 'P', f: 4, r: 3, w: false},
  {k: 'P', f: 4, r: 4, w: true}, {k: 'N', f: 5, r: 5, w: true}, {k: 'B', f: 2, r: 4, w: true}, {k: 'P', f: 0, r: 6, w: true}, {k: 'P', f: 1, r: 6, w: true}, {k: 'P', f: 2, r: 6, w: true}, {k: 'P', f: 5, r: 6, w: true}, {k: 'P', f: 6, r: 6, w: true}, {k: 'P', f: 7, r: 6, w: true}, {k: 'R', f: 0, r: 7, w: true}, {k: 'Q', f: 3, r: 7, w: true}, {k: 'K', f: 6, r: 7, w: true}, {k: 'R', f: 5, r: 7, w: true}];
/** A table close up, its board in perspective. (x, y) = middle of the board's near edge, w = its near width. c colours the table's edge.
    Men move with `to` and `p` (0..1), lifting on the way. `flag` 0 = lying flat, 1 = standing, at the right of the board. */
export const Table3: React.FC<{x: number; y: number; w: number; men: Man[]; c?: string; flag?: number; flagC?: string; noFlag?: boolean; legs?: boolean; wide?: number; o?: number; behind?: React.ReactNode; children?: React.ReactNode}> = ({x, y, w, men, c, flag = 0, flagC = C.green, noFlag, legs = true, wide = 0.69, o = 1, behind, children}) => {
  const k = w / 560, q = (f: number, r: number) => { const p = proj(x, y, w, f, r); return `${p.x},${p.y}`; };
  const e = (f: number, r: number) => q(f - 0.5, r - 0.5);
  const far = proj(x, y, w, 3.5, -0.5), near = {x, y};
  const edge = c ?? '#8a6444', wood = c ? mix('#5b3f2b', c, 0.22) : '#5b3f2b';
  const T = `M${far.x - w * (wide - 0.22)},${far.y - 16 * k} L${far.x + w * (wide - 0.22)},${far.y - 16 * k} L${near.x + w * wide},${near.y + 34 * k} L${near.x - w * wide},${near.y + 34 * k} Z`;
  const live = men.map(m => { const p = smooth(m.p ?? 0); const f = m.to ? lerp(m.f, m.to[0], p) : m.f, r = m.to ? lerp(m.r, m.to[1], p) : m.r; return {...m, ...proj(x, y, w, f, r), rr: r, lift: m.to ? Math.sin(p * Math.PI) * 34 : 0}; }).sort((a, b) => a.rr - b.rr);
  const fx = near.x + w * 0.575, fy = near.y - 18 * k;
  return (
    <g opacity={o}>
      {behind}
      {legs ? <g><path d={`M${near.x - w * (wide - 0.09)},${near.y + 40 * k} l${14 * k},${250 * k} h${26 * k} l${6 * k},${-250 * k} Z M${near.x + w * (wide - 0.09)},${near.y + 40 * k} l${-14 * k},${250 * k} h${-26 * k} l${-6 * k},${-250 * k} Z`} fill="#2d2019" /><ellipse cx={near.x} cy={near.y + 290 * k} rx={w * (wide - 0.03)} ry={20 * k} fill="#000" opacity={0.3} /></g> : null}
      <path d={T} fill={wood} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${near.x - w * wide},${near.y + 34 * k} H${near.x + w * wide} v${22 * k} H${near.x - w * wide} Z`} fill={dk(edge, 0.25)} /><path d={`M${near.x - w * wide},${near.y + 34 * k} H${near.x + w * wide}`} stroke={lt(edge, 0.25)} strokeWidth={3} />
      <path d={`M${e(-0.28, -0.28)} L${e(8.28, -0.28)} L${e(8.28, 8.2)} L${e(-0.28, 8.2)} Z`} fill="#33221a" />
      <path d={`M${e(-0.28, 8.2)} L${e(8.28, 8.2)} l0,${10 * k} L${proj(x, y, w, -0.78, 7.7).x},${proj(x, y, w, -0.78, 7.7).y + 10 * k} Z`} fill="#1e130e" />
      {Array.from({length: 64}, (_, i) => { const f = i % 8, r = Math.floor(i / 8); return <path key={i} d={`M${e(f, r)} L${e(f + 1, r)} L${e(f + 1, r + 1)} L${e(f, r + 1)} Z`} fill={(f + r) % 2 ? SQD : SQL} stroke={(f + r) % 2 ? SQD : SQL} strokeWidth={0.6} />; })}
      <path d={`M${e(0, 0)} L${e(8, 0)} L${e(8, 3)} L${e(0, 3)} Z`} fill="#000" opacity={0.1} />
      {live.map((m, i) => m.o === 0 ? null : <Piece key={i} k={m.k} x={m.x} y={m.y} s={m.s * 1.02} w={m.w !== false} lift={m.lift} o={m.o ?? 1} />)}
      {noFlag ? null : <Flag x={fx} y={fy} s={k * 1.05} up={flag} c={flagC} />}
      {children}
    </g>
  );
};
/** The small flag on a stand at a table's edge: up 0 = lying flat, 1 = standing. (x, y) = foot of the pole. */
export const Flag: React.FC<{x: number; y: number; s?: number; up: number; c?: string; wave?: number}> = ({x, y, s = 1, up, c = C.green, wave = 0}) => {
  const a = lerp(82, 0, Math.min(1.12, up)), col = mix('#6b7384', c, clamp01(up * 1.4));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={4} cy={4} rx={21} ry={7} fill="#000" opacity={0.35} /><ellipse cx={0} cy={0} rx={18} ry={6.5} fill="#8b92a3" /><ellipse cx={0} cy={-3} rx={13} ry={4.5} fill="#c8ccd6" />
      <g transform={`translate(0,-4) rotate(${a})`}>
        <path d="M0,0 V-112" stroke="#c8ccd6" strokeWidth={5.5} strokeLinecap="round" /><circle cx={0} cy={-114} r={5} fill="#e9ecf2" />
        <path d={`M2,-110 C22,${-118 + 5 * Math.sin(wave)} 40,${-100 - 5 * Math.sin(wave)} 62,-108 L62,-70 C40,${-62 - 5 * Math.sin(wave)} 22,${-80 + 5 * Math.sin(wave)} 2,-72 Z`} fill={col} />
        <path d={`M2,-84 C22,-92 40,-74 62,-82 L62,-70 C40,-62 22,-80 2,-72 Z`} fill="#000" opacity={0.16} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- people, seen from the front
type Pt = [number, number];
const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
export type FigProps = {
  x: number; y: number; s?: number; color?: string; hair?: string; bun?: boolean; flip?: boolean; lean?: number; o?: number; walk?: number;
  hl?: Pt; hr?: Pt; bendL?: number; bendR?: number; back?: boolean; turn?: number; legs?: boolean; trousers?: string; tilt?: number; tie?: string | null; under?: React.ReactNode; children?: React.ReactNode;
};
/** A standing person, 400·s tall, feet at (x, y). turn -1..1 swings the face to the frame's left or right; hl/hr = hand targets in figure units. */
export const Fig: React.FC<FigProps> = ({x, y, s = 1, color = PLAYER, hair = PLHAIR, bun, flip, lean = 0, o = 1, walk, hl, hr, bendL = 1, bendR = -1, back, turn = 0, legs = true, trousers = '#2b303d', tilt = 0, tie = '#2f4368', under, children}) => {
  const sw = walk === undefined ? 0 : Math.sin(walk), bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 5;
  const L: Pt = hl ?? [-78 - sw * 26, -134 + Math.abs(sw) * 10], Rr: Pt = hr ?? [78 - sw * 26, -134 + Math.abs(sw) * 10];
  const arm = (a: Pt, h: Pt, bend: number, c: string) => {
    const e = joint(a, h, 74, 70, bend), ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g><path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0] - 10 * Math.cos(ang)},${h[1] - 10 * Math.sin(ang)}`} stroke={c} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={h[0]} cy={h[1]} r={13} fill={SKIN} /></g>;
  };
  const leg = (hx: number, ph: number, c: string) => {
    const a = ph * 0.42, fx = hx + Math.sin(a) * 100, fy = -10;
    return <g><path d={`M${hx * 1.15},-146 L${hx * 1.1},-108 L${(hx + fx) / 2 + (walk === undefined ? 0 : 5)},-60 L${fx},${fy - 6}`} stroke={c} strokeWidth={32} strokeLinejoin="round" fill="none" /><path d={`M${fx - 17},${fy + 10} q0,-20 18,-20 q10,8 26,10 q8,2 8,10 Z`} fill="#14151a" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={76} ry={9} fill="#000" opacity={0.3} />
      {legs ? <>{leg(22, -sw, dk(trousers, 0.25))}{leg(-22, sw, trousers)}</> : null}
      <g transform={`translate(0,${bob}) rotate(${lean},0,-100)`}>
        {under}
        <path d="M-28,-294 C-58,-290 -70,-272 -70,-242 L-58,-190 L-62,-128 Q-30,-118 0,-124 Q30,-118 62,-128 L58,-190 L70,-242 C70,-272 58,-290 28,-294 Z" fill={color} />
        <path d="M10,-294 L28,-294 C58,-290 70,-272 70,-242 L58,-190 L62,-128 Q40,-121 14,-122 Z" fill="#000" opacity={0.15} />
        {back ? <path d="M0,-284 V-124" stroke="#000" strokeOpacity={0.15} strokeWidth={3} /> : <>
          <path d="M-18,-294 L0,-214 L18,-294 Z" fill="#c9d6ea" />{tie ? <path d="M-6,-288 L6,-288 L8,-242 L0,-222 L-8,-242 Z" fill={tie} /> : null}
          <path d="M-30,-295 L-16,-297 L2,-210 L-26,-238 L-22,-250 L-36,-258 Z" fill={lt(color, 0.2)} /><path d="M30,-295 L16,-297 L-2,-210 L26,-238 L22,-250 L36,-258 Z" fill={dk(color, 0.08)} />
          <path d="M1,-210 L-4,-124" stroke="#000" strokeOpacity={0.28} strokeWidth={3} /><circle cx={9} cy={-190} r={4} fill="#8a6a2c" /><circle cx={8} cy={-162} r={4} fill="#8a6a2c" /><path d="M24,-166 l26,-3 M-26,-166 l-24,-3" stroke="#000" strokeOpacity={0.25} strokeWidth={4} />
        </>}
        <Head x={0} y={-336} turn={turn} back={back} hair={hair} bun={bun} tilt={tilt} />
        {arm([-56, -268], L, bendL, lt(color, 0.05))}{arm([56, -268], Rr, bendR, dk(color, 0.12))}
        {children}
      </g>
    </g>
  );
};
/** A head with a neck, r about 30; turn -1..1. No features except a nose and the hairline, so it reads as a silhouette with a direction. */
export const Head: React.FC<{x: number; y: number; s?: number; turn?: number; back?: boolean; hair?: string; bun?: boolean; tilt?: number}> = ({x, y, s = 1, turn = 0, back, hair = PLHAIR, bun, tilt = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-13,16 L13,16 L16,48 L-16,48 Z" fill={dk(SKIN, 0.22)} />
    <g transform={`rotate(${tilt},0,24)`}>
      {bun ? <circle cx={-turn * 14} cy={-44} r={16} fill={dk(hair, 0.12)} /> : null}
      <ellipse cx={0} cy={0} rx={28} ry={34} fill={back ? hair : SKIN} />
      {back ? <path d="M-28,4 C-30,-44 30,-44 28,4 C26,26 14,34 0,34 C-14,34 -26,26 -28,4 Z" fill={hair} /> : <>
        <path d={`M${turn >= 0 ? -28 : 28},4 C${turn >= 0 ? -27 : 27},22 ${turn >= 0 ? -16 : 16},33 ${turn * -4},34 C${turn * -18},20 ${turn * -20},-10 ${turn * -10},-30 Z`} fill="#000" opacity={0.12} />
        {Math.abs(turn) > 0.25 ? <path d={`M${turn * 24},-6 L${turn * 37},7 L${turn * 24},11 Z`} fill={SKIN} /> : <path d="M-2,-4 L-5,9 L4,9" fill="none" stroke={dk(SKIN, 0.3)} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
        <path d={`M-31,${2 + turn * 12} C-35,-46 35,-46 31,${2 - turn * 12} C${26 + turn * 4},-18 ${12 + turn * 14},-22 ${turn * 14},-24 C${-10 + turn * 14},-22 ${-25 + turn * 4},-16 -31,${2 + turn * 12} Z`} fill={hair} />
        <path d={`M-20,-30 Q-4,-41 14,-36`} stroke={lt(hair, 0.22)} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      </>}
    </g>
  </g>
);
/** Someone seated behind a table: head and shoulders, elbows on the table. (x, y) = middle of the table's far edge. hand targets in
    the bust's own units (shoulder line at -96, head centre at -170). think 0..1 leans the head on the left hand. */
export const Bust: React.FC<{x: number; y: number; s?: number; color?: string; hair?: string; bun?: boolean; hl?: Pt; hr?: Pt; turn?: number; tilt?: number; think?: number; o?: number}> = ({x, y, s = 1, color = '#62708c', hair = '#3a2f28', bun, hl, hr, turn = 0, tilt = 0, think = 0, o = 1}) => {
  const L: Pt = [lerp((hl ?? [-70, -6])[0], -26, think), lerp((hl ?? [-70, -6])[1], -138, think)], Rr: Pt = hr ?? [70, -6];
  const arm = (a: Pt, h: Pt, bend: number, c: string) => { const e = joint(a, h, 66, 64, bend), ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g><path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0] - 9 * Math.cos(ang)},${h[1] - 9 * Math.sin(ang)}`} stroke={c} strokeWidth={29} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={h[0]} cy={h[1]} r={13} fill={SKIN} /></g>; };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <path d="M-58,20 L-70,-74 C-70,-104 -56,-122 -26,-126 L26,-126 C56,-122 70,-104 70,-74 L58,20 Z" fill={color} /><path d="M10,-126 L26,-126 C56,-122 70,-104 70,-74 L58,20 L22,20 Z" fill="#000" opacity={0.16} />
      <path d="M-16,-126 L0,-84 L16,-126 Z" fill={lt(color, 0.4)} />
      <Head x={lerp(0, -10, think)} y={lerp(-170, -160, think)} turn={turn} tilt={lerp(tilt, -11, think)} hair={hair} bun={bun} />
      {arm([-56, -98], L, think > 0.5 ? 1 : 1, lt(color, 0.06))}{arm([56, -98], Rr, -1, dk(color, 0.12))}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the code's cursor: a small pawn that walks beside the lines
/** The running position in a listing: a solid pointer whose tip is at (x, y). */
export const Run: React.FC<{x: number; y: number; c?: string; s?: number; o?: number}> = ({x, y, c = C.green, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><path d="M0,0 L-22,-15 V-7 H-44 V7 H-22 V15 Z" fill={c} /><path d="M0,0 L-22,-15 V-7 H-44 V0 Z" fill="#fff" opacity={0.22} /></g>
);
/** The dark hall wall and floor behind close-up scenes. */
export const Room: React.FC<{y?: number; o?: number}> = ({y = 800, o = 1}) => (
  <g opacity={o}><path d={`M-60,${y} H1980 V1140 H-60 Z`} fill="#2a201a" /><path d={`M-60,${y} H1980`} stroke="#4b392c" strokeWidth={4} />
    {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-60 + i * 170},1140 L${300 + i * 110},${y}`} stroke="#1d1511" strokeWidth={2.5} opacity={0.7} />)}
    <path d={`M-60,${y} H1980 V${y + 46} H-60 Z`} fill="#000" opacity={0.18} /></g>
);

// ---------------------------------------------------------------------------------------- the chess clock
/** A chess clock, 620 x 400, top left at (x, y). down: 0 = the left button is down (right side runs), 1 = the right one. a, b = minutes on the two faces. */
export const ChessClock: React.FC<{x: number; y: number; s?: number; tilt: number; a: number; b: number; runA: number; runB: number}> = ({x, y, s = 1, tilt, a, b, runA, runB}) => {
  const id = useUid();
  const face = (cx: number, min: number, run: number, c: string) => (
    <g transform={`translate(${cx},238)`}>
      <circle r={122} fill="#1d1410" /><circle r={117} fill="#c9a45c" /><circle r={109} fill="#1d1410" /><circle r={106} fill={mix('#b9b09a', IVORY, 0.25 + 0.75 * run)} />
      {Array.from({length: 60}, (_, i) => <line key={i} y1={-99} y2={i % 5 ? -93 : -84} stroke={INK} strokeWidth={i % 5 ? 1.6 : 4} transform={`rotate(${i * 6})`} />)}
      <path d="M-4,12 L0,-54 L4,12 Z" fill={INK} stroke={INK} strokeWidth={4} transform={`rotate(${min / 2 + 296})`} /><path d="M-3,16 L0,-84 L3,16 Z" fill={INK} stroke={INK} strokeWidth={2.5} transform={`rotate(${min * 6})`} />
      <path d="M0,20 L0,-88" stroke="#a33b34" strokeWidth={2.5} transform={`rotate(${min * 72})`} /><circle r={7} fill="#a33b34" />
      <circle r={117} fill="none" stroke={c} strokeWidth={7} opacity={run} /><path d="M-70,-72 A100,100 0 0 1 70,-72 Q0,-34 -70,-72 Z" fill="#fff" opacity={0.2} />
    </g>);
  const bt = (cx: number, dn: number) => <g transform={`translate(${cx},${52 + dn * 24})`}><rect x={-13} y={-8} width={26} height={60} fill="#8b92a3" /><rect x={-13} y={-8} width={9} height={60} fill="#dfe3ea" opacity={0.6} /><rect x={-52} y={-34} width={104} height={30} rx={13} fill="#c9a45c" /><rect x={-46} y={-31} width={92} height={9} rx={4.5} fill="#f4dfa8" /></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5c3b" /><stop offset="1" stopColor="#4b2f1f" /></linearGradient></defs>
      <ellipse cx={312} cy={396} rx={330} ry={20} fill="#000" opacity={0.4} />
      {bt(160, 1 - tilt)}{bt(460, tilt)}
      <path d="M22,98 H598 Q620,98 620,120 V372 Q620,392 598,392 H22 Q0,392 0,372 V120 Q0,98 22,98 Z" fill={`url(#${id})`} stroke="#2d1b11" strokeWidth={3} />
      {[126, 160, 350, 372].map((yy, i) => <path key={i} d={`M8,${yy} C150,${yy - 8} 420,${yy + 9} 612,${yy}`} stroke="#3a2417" strokeWidth={2} fill="none" opacity={0.5} />)}
      <path d="M16,106 H604" stroke="#c98f62" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
      {face(160, a, runA, C.blue)}{face(460, b, runB, C.orange)}
      <rect x={30} y={390} width={70} height={12} rx={4} fill="#1d120c" /><rect x={520} y={390} width={70} height={12} rx={4} fill="#1d120c" />
    </g>
  );
};
/** A hand with one finger pressing straight down; the fingertip is at (x, y). */
export const PressHand: React.FC<{x: number; y: number; s?: number; sleeve?: string; o?: number; rot?: number; flip?: boolean}> = ({x, y, s = 1, sleeve = PLAYER, o = 1, rot = 0, flip}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o}>
    <path d="M28,-112 L96,-420 L190,-400 L104,-92 Z" fill={sleeve} /><path d="M70,-100 L150,-408 L190,-400 L104,-92 Z" fill="#000" opacity={0.15} /><path d="M24,-118 L108,-96 L103,-74 L18,-97 Z" fill="#fff" />
    <path d="M22,-98 L100,-76 C104,-50 92,-28 74,-24 C62,-20 52,-26 46,-34 L14,-40 C2,-46 2,-74 22,-98 Z" fill={SKIN} />
    <path d="M18,-82 C4,-64 -8,-30 -11,-6 C-11,4 6,5 9,-4 C14,-22 24,-40 34,-52 Z" fill={lt(SKIN, 0.08)} /><path d="M-9,-10 q7,-5 15,0 l-2,8 q-6,4 -11,0 Z" fill="#f0d9c0" />
    <path d="M38,-34 q4,-18 18,-22 M58,-25 q3,-18 18,-22 M78,-28 q2,-14 14,-20" fill="none" stroke={dk(SKIN, 0.28)} strokeWidth={3} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------------------------------- score sheets and the pen
/** A ruled score pad with a letter at its head. steps = the lines' labels; p[i] = how much of line i is written (0..1). Row i's
    writing starts at (x + 46, y + 170 + i * 104). lit = a light on the written half; hole = a line with a piece missing; torn = the last line's corner gone. */
export const SHEET_W = 560, SHEET_ROW = 104;
export const sheetRow = (x: number, y: number, i: number, q: number): [number, number] => [x + 46 + q * 440, y + 168 + i * SHEET_ROW - 8 + (q > 0.24 && q < 1 ? 9 * Math.sin(q * 46) : 0)];
const scrib = (seed: string, w: number, q: number) => { const n = 46, m = Math.floor(n * q); let d = 'M0,0'; for (let k = 1; k <= m; k++) d += ` L${(k / n) * w},${(Math.sin(k * 1.55 + rnd(seed) * 6) * 9 * (0.5 + 0.5 * rnd(seed + Math.floor(k / 3)))).toFixed(1)}`; return d; };
export const ScoreSheet: React.FC<{x: number; y: number; head: string; c: string; steps: string[]; p: number[]; rows?: number; lit?: number; hole?: number; torn?: number; perf?: number; o?: number; children?: React.ReactNode}> = ({x, y, head, c, steps, p, rows = 4, lit = 0, hole = -1, torn = 0, perf = 0, o = 1, children}) => {
  const H = 130 + rows * SHEET_ROW, W = SHEET_W;
  const last = steps.length - 1, cx = 18, cy = 112 + last * SHEET_ROW;
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <rect x={10} y={14} width={W} height={H} rx={8} fill="#000" opacity={0.4} /><rect x={5} y={7} width={W} height={H} rx={6} fill="#c9bd9c" />
      <path d={torn ? `M0,0 H${W} V${H} H${cx + 190} V${cy} H0 Z` : `M0,0 H${W} V${H} H0 Z`} fill={PAPER} />
      <rect x={0} y={0} width={W} height={86} fill={mix(PAPER, c, 0.42)} /><rect x={0} y={80} width={W} height={6} fill={dk(c, 0.2)} />
      {[160, 265, 370, 475].map((u, i) => <g key={i}><circle cx={u} cy={14} r={9} fill="#231a14" /><path d={`M${u},16 q-9,-30 0,-34 q9,4 0,34`} stroke="#c8ccd6" strokeWidth={4} fill="none" /></g>)}
      <text x={46} y={66} fontFamily={FONT} fontSize={58} fontWeight={800} fill={INK}>{head}</text>
      {lit > 0 ? <rect x={0} y={86} width={W} height={H - 86} fill={c} opacity={0.16 * lit} /> : null}
      {Array.from({length: rows}, (_, i) => torn && i === last ? <line key={i} x1={cx + 190} x2={W - 24} y1={184 + i * SHEET_ROW} y2={184 + i * SHEET_ROW} stroke="#b5a988" strokeWidth={2.5} /> : <line key={i} x1={24} x2={W - 24} y1={184 + i * SHEET_ROW} y2={184 + i * SHEET_ROW} stroke="#b5a988" strokeWidth={2.5} />)}
      <path d={`M138,92 V${H - 10}`} stroke="#c98f8a" strokeWidth={2} opacity={torn ? 0 : 0.7} />
      {steps.map((t, i) => { const q = p[i] ?? 0, a = clamp01(q / 0.2), b = clamp01((q - 0.24) / 0.76);
        return <g key={i}>
          {(a > 0 || hole === i) && !(torn && i === last) ? <text x={46} y={168 + i * SHEET_ROW} fontFamily={mono} fontSize={48} fontWeight={700} fill={mix(INK, dk(c, 0.45), 0.6)} opacity={hole === i ? 1 : a}>{t}</text> : null}
          {b > 0 ? <g transform={`translate(${torn && i === last ? 222 : hole === i ? 326 : 160},${160 + i * SHEET_ROW})`}><path d={scrib(head + i, torn && i === last ? 250 : hole === i ? 180 : 320, b)} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} /></g> : null}
        </g>; })}
      {hole >= 0 ? <g transform={`translate(160,${112 + hole * SHEET_ROW})`}><rect width={150} height={66} fill="#1a1512" /><path d="M0,66 V0 H150" fill="none" stroke="#000" strokeWidth={6} opacity={0.7} /><rect width={150} height={66} fill="none" stroke="#a99c7c" strokeWidth={3} strokeDasharray="7 5" /></g> : null}
      {perf > 0 && !torn ? <path d={`M${cx - 6},${cy} H${cx + 172} V${H}`} transform={`translate(-12,0)`} fill="none" stroke="#8c7d5a" strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" opacity={perf} /> : null}
      {children}
    </g>
  );
};
/** A fountain pen held by a hand (no arm); nib at (x, y). */
export const Pen: React.FC<{x: number; y: number; s?: number; c?: string; lift?: number; sleeve?: string; o?: number; flip?: boolean}> = ({x, y, s = 1, c = '#23314f', lift = 0, sleeve = PLAYER, o = 1, flip}) => (
  <g opacity={o}>
    <ellipse cx={x + 20 + lift * 0.4} cy={y + 8} rx={34 + lift * 0.2} ry={9} fill="#000" opacity={0.28} />
    <g transform={`translate(${x},${y - lift}) scale(${flip ? -s : s},${s})`}>
      <g transform="rotate(34)">
        <path d="M0,0 L-5,-22 L5,-22 Z" fill="#d9b25e" /><path d="M0,-2 V-18" stroke="#6b4a1a" strokeWidth={1.4} /><path d="M-7,-22 H7 L10,-58 H-10 Z" fill="#15181f" /><rect x={-11} y={-186} width={22} height={130} rx={4} fill={c} /><rect x={-7} y={-184} width={5} height={126} rx={2.5} fill="#fff" opacity={0.3} /><rect x={-12} y={-62} width={24} height={7} fill="#d9b25e" /><path d="M-11,-184 Q0,-204 11,-184 Z" fill="#d9b25e" />
      </g>
      <path d="M42,-96 C64,-110 92,-96 112,-74 L190,-8 L146,48 L66,6 C44,2 30,-8 26,-22 C24,-30 34,-36 44,-32 C32,-44 30,-54 36,-62 C30,-74 34,-90 42,-96 Z" fill={SKIN} />
      <path d="M36,-62 C46,-64 58,-58 66,-48 M44,-32 C54,-34 64,-28 70,-20" fill="none" stroke={dk(SKIN, 0.28)} strokeWidth={3} strokeLinecap="round" /><path d="M44,-92 C56,-80 48,-66 34,-56 C24,-50 22,-60 28,-68 Z" fill={lt(SKIN, 0.1)} />
      <path d="M156,-40 L204,0 L250,40 L196,108 L134,54 Z" fill={sleeve} /><path d="M196,108 L134,54 L144,42 L210,92 Z" fill="#000" opacity={0.18} /><path d="M152,-44 L166,-32 L142,62 L130,50 Z" fill="#fff" />
    </g>
  </g>
);

// ---------------------------------------------------------------------------------------- a listing cut into strips
/** Line tops of a listing at (y, font s) cut after the lines in `cuts`, with gaps[i] px of air at cut i. Padding 22 above and below. */
export const stripGeom = (y: number, s: number, n: number, cuts: number[], gaps: number[]) => {
  const lh = s * 1.5, before = (i: number) => cuts.reduce((a, c, k) => a + (i > c ? gaps[k] : 0), 0);
  return {lh, lineTop: (i: number) => y + 22 + i * lh + before(i), lineY: (i: number) => y + 22 + (i + 0.5) * lh + before(i), gapTop: (k: number) => y + 22 + (cuts[k] + 1) * lh + gaps.slice(0, k).reduce((a, b) => a + b, 0), height: 44 + n * lh + gaps.reduce((a, b) => a + b, 0), colX: (x: number, c: number) => x + 32 + c * s * 0.6};
};
export const CodeStrips: React.FC<{code: string; x: number; y: number; w: number; s: number; cuts: number[]; gaps: number[]; o?: number; dim?: (i: number) => number; dx?: number[]}> = ({code, x, y, w, s, cuts, gaps, o = 1, dim, dx = []}) => {
  const L = code.split('\n'), g = stripGeom(y, s, L.length, cuts, gaps), st = [0, ...cuts.map(c => c + 1)], en = [...cuts, L.length - 1];
  return <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {st.map((a, k) => { const top = k === 0 ? y : g.lineTop(a), bot = k === st.length - 1 ? y + g.height : g.lineTop(en[k]) + g.lh, cutT = k > 0 && gaps[k - 1] > 1, cutB = k < st.length - 1 && gaps[k] > 1; return (
      <React.Fragment key={k}>
        <div style={{position: 'absolute', left: x + (dx[k] ?? 0), top, width: w, height: bot - top, boxSizing: 'border-box', background: '#1b1e25', borderLeft: `2px solid ${rgba(C.violet, 0.45)}`, borderRight: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: k === 0 ? `5px solid ${C.violet}` : cutT ? `2px dashed ${rgba(C.violet, 0.8)}` : undefined, borderBottom: k === st.length - 1 ? `2px solid ${rgba(C.violet, 0.45)}` : cutB ? `2px dashed ${rgba(C.violet, 0.8)}` : undefined, borderRadius: `${k === 0 ? '18px 18px' : '0 0'} ${k === st.length - 1 ? '18px 18px' : '0 0'}`, boxShadow: cutB || k === st.length - 1 ? '0 14px 26px rgba(0,0,0,0.4)' : undefined}} />
        {L.slice(a, en[k] + 1).map((l, j) => <div key={j} style={{position: 'absolute', left: x + 32 + (dx[k] ?? 0), top: g.lineTop(a + j), lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: dim ? dim(a + j) : 1}}>{paintRust(l)}</div>)}
      </React.Fragment>); })}
  </div>;
};

// ---------------------------------------------------------------------------------------- plan-view extras
/** A pair of shoe outlines on the floor, where somebody should stand. (x, y) between the heels; rot 0 faces up. */
export const Footprints: React.FC<{x: number; y: number; rot?: number; s?: number; o?: number; c?: string}> = ({x, y, rot = 0, s = 1, o = 1, c = '#e8dcc0'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {[-1, 1].map(k => <path key={k} d={`M${k * 16 - 10},6 C${k * 16 - 13},-12 ${k * 16 - 11},-34 ${k * 16},-38 C${k * 16 + 11},-34 ${k * 16 + 13},-12 ${k * 16 + 10},6 C${k * 16 + 8},14 ${k * 16 - 8},14 ${k * 16 - 10},6 Z`} fill="none" stroke={c} strokeWidth={3.5} strokeDasharray="7 6" />)}
  </g>
);
/** A clipboard held in front of a PersonTop (draw as its child). */
export const Clipboard: React.FC<{tick?: number}> = ({tick = 0}) => (
  <g transform="translate(0,-58)"><rect x={-24} y={-30} width={48} height={60} rx={4} fill="#8a6444" /><rect x={-19} y={-23} width={38} height={49} fill={PAPER} /><rect x={-9} y={-34} width={18} height={9} rx={3} fill="#c8ccd6" />
    {[0, 1, 2, 3].map(k => <g key={k}><path d={`M-13,${-14 + k * 11} h20`} stroke={INK} strokeWidth={2.5} opacity={0.7} /><circle cx={12} cy={-14 + k * 11} r={2.6} fill={k < tick ? C.green : '#b5a988'} /></g>)}</g>
);
/** A table flag from above, slightly oblique so it reads as standing. (x, y) = foot; up 0..1. */
export const FlagTop: React.FC<{x: number; y: number; up: number; c?: string; s?: number; n?: number}> = ({x, y, up, c = C.green, s = 1, n}) => {
  const h = 70 * up;
  return <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={10} ry={5} fill="#8b92a3" /><path d={`M0,0 L${h * 0.25},${-h}`} stroke="#000" strokeOpacity={0.3} strokeWidth={4} transform="translate(8,4)" />
    <path d={`M0,0 L${h * 0.25},${-h}`} stroke="#e9ecf2" strokeWidth={4} strokeLinecap="round" />
    {up > 0.3 ? <g opacity={clamp01((up - 0.3) * 2)}><path d={`M${h * 0.25},${-h} L${h * 0.25 + 42},${-h + 8} L${h * 0.2 + 40},${-h + 34} L${h * 0.2},${-h + 28} Z`} fill={c} />{n !== undefined ? <text x={h * 0.25 + 20} y={-h + 27} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={800} fill={C.bg}>{n}</text> : null}</g> : null}
  </g>;
};
