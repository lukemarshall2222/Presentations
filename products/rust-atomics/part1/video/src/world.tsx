// Share Without Racing's world: a shared house by lamplight. A process is a house, its threads are housemates.
// All illustration. Every piece is a <g> in frame coordinates, to be put inside the kit's <Svg>.
// Openness, steps and levels are plain 0..1 numbers from useS.
import React, {useId} from 'react';
import {C, FONT, MONO, rgba, interpolate, CL} from './kit';
import {monoStack} from './palette';
import {TH} from './series';

export const H_ = {
  wall: '#34434c', wallL: '#3f515b', wallD: '#26323a', skirt: '#8d8676', skirtD: '#69634f', floor: '#76523a', floorD: '#573a28', floorL: '#8f684b',
  wood: '#9a6c45', woodD: '#6b4629', woodL: '#c1905f', brick: '#8a4b3c', brickD: '#6a372c', brickL: '#a9614e', mortar: '#4c2a23',
  paper: '#f2ead8', ink: '#2c2a26', brass: '#d9b25f', brassD: '#96762f', brassL: '#f5dc9a', iron: '#6d7381', ironL: '#a3a9b6', ironD: '#3d424d',
  cream: '#efe6d2', night: '#141a26', lamp: '#ffd98a', card: '#b98d5e', cardD: '#8f6840', cardL: '#d6ad7c', steam: '#c9d6dc', green: '#4fa36f',
};
export const mix = (a: string, b: string, t: number) => {
  const n = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = n(a), B = n(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join('');
};
export const seg = (p: number, a: number, b: number) => interpolate(p, [a, b], [0, 1], CL);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type P2 = [number, number];
export const lp = (a: P2, b: P2, t: number): P2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Position along waypoints as p goes 0..1 (equal time per leg). */
export const path = (pts: P2[], p: number): P2 => {
  const n = pts.length - 1, q = Math.max(0, Math.min(0.99999, p)) * n, i = Math.floor(q);
  return lp(pts[i], pts[i + 1], q - i);
};

/** A clip or gradient id that is unique per instance, so two copies of a scene on a contact sheet don't share one. */
export const useUid = (id: string) => id + useId().replace(/[^A-Za-z0-9]/g, '');

/** Text inside an <Svg>. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; mono?: boolean; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; i?: boolean; rot?: number; children: React.ReactNode}> =
  ({x, y, s = 28, c = C.text, mono, w = 700, a = 'middle', o = 1, i, rot, children}) => (
    <text x={x} y={y + s * 0.35} textAnchor={a} fill={c} fontFamily={mono ? monoStack(MONO) : FONT} fontSize={s} fontWeight={w} fontStyle={i ? 'italic' : undefined} opacity={o} style={{whiteSpace: 'pre'}}
      transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>
  );
/** A stroke that draws itself from start to end as p goes 0..1. */
export const Draw: React.FC<{d: string; p?: number; c?: string; w?: number; o?: number; cap?: 'round' | 'butt'}> = ({d, p = 1, c = C.text, w = 6, o = 1, cap = 'round'}) => p <= 0.002 ? null : (
  <path d={d} pathLength={1000} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" strokeDasharray={p >= 1 ? undefined : `${1000 * p} 2000`} opacity={o} />
);

// ------------------------------------------------------------------------------------------ housemates
const ik = (ax: number, ay: number, bx: number, by: number, l1: number, l2: number, dir: number): {e: P2; h: P2} => {
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1;
  const m = l1 + l2 - 0.5;
  if (d > m) { dx *= m / d; dy *= m / d; d = m; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return {e: [ax + (dx / d) * a - (dy / d) * h * dir, ay + (dy / d) * a + (dx / d) * h * dir], h: [ax + dx, ay + dy]};
};
export type GuyProps = {
  x: number; y: number;            // the floor under the feet (or under the seat's front when sitting)
  who?: 'main' | 'A' | 'B' | 'C' | 'D'; c?: string;
  s?: number;                      // 1 = 250 px tall
  look?: number;                   // -1 left .. 1 right
  hl?: P2; hr?: P2;                // hands, relative to (x, y) in units of s = 1 (up is negative)
  eyes?: number;                   // 1 open .. 0 closed
  sit?: number;                    // 0 standing .. 1 sitting (hips drop to seat height)
  walk?: number;                   // phase in steps; 0 = standing still
  coat?: boolean; shoes?: boolean; tilt?: number; headTilt?: number; o?: number; mouth?: 'flat' | 'o' | 'smile'; back?: boolean;
};
const HAIR: Record<string, string> = {main: '#6a4a35', A: '#2d2422', B: '#b5803f', C: '#4a4f5e', D: '#7a3f33'};
const SKIN: Record<string, string> = {main: '#e9c7a4', A: '#c98f67', B: '#f0d2b4', C: '#8f5f43', D: '#e2b48d'};
/** A housemate. Thread colour is the jumper. Arms and legs bend by themselves to reach the hand and foot points. */
export const Guy: React.FC<GuyProps> = ({x, y, who = 'main', c, s = 1, look = 0, hl = [-44, -74], hr = [44, -74], eyes = 1, sit = 0, walk = 0, coat, shoes, tilt = 0, headTilt = 0, o = 1, mouth = 'smile', back}) => {
  const col = c ?? (TH as any)[who] ?? TH.C, dark = mix(col, '#101218', 0.35), skin = SKIN[who], hair = HAIR[who];
  const st = walk % 1 === 0 && walk === 0 ? 0 : Math.sin(walk * Math.PI);
  const hipY = -96 + 42 * sit, shY = hipY - 78, headY = shY - 44;
  const trouser = '#39404f', tD = '#2a303c';
  const foot = (side: number): P2 => [side * 17 + (sit ? side * 4 + look * 46 * sit : 0) + st * side * 26, -Math.max(0, st * side) * 10];
  const fl = foot(-1), fr = foot(1);
  const legL = ik(-13, hipY, fl[0], fl[1] - 8, 46, 43, look < 0 ? 1 : -1), legR = ik(13, hipY, fr[0], fr[1] - 8, 46, 43, look < 0 ? 1 : -1);
  const aL = ik(-30, shY + 14, hl[0], hl[1], 46, 45, hl[0] < -30 && hl[1] > shY ? 1 : hl[1] < shY ? -1 : 1), aR = ik(30, shY + 14, hr[0], hr[1], 46, 45, hr[0] > 30 && hr[1] > shY ? -1 : hr[1] < shY ? 1 : -1);
  const limb = (a: P2, e: P2, h: P2, w: number, cc: string) => <path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`} fill="none" stroke={cc} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
  const shoe = (f: P2, k: number) => <path key={k} d={`M${f[0] - 13 + look * 3},${f[1]} q0,-17 13,-17 q15,0 ${13 + look * 6},17 z`} fill={shoes ? mix(col, '#101218', 0.15) : '#59514a'} />;
  const ex = look * 9;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt})`} opacity={o}>
      <ellipse cx={0} cy={3} rx={48} ry={8} fill="#000" opacity={0.28} />
      {limb([-13, hipY], legL.e, legL.h, 24, tD)}{limb([13, hipY], legR.e, legR.h, 24, trouser)}
      {shoe(fl, 0)}{shoe(fr, 1)}
      {/* torso */}
      <path d={`M-34,${shY + 20} Q-34,${shY - 8} -8,${shY - 8} L8,${shY - 8} Q34,${shY - 8} 34,${shY + 20} L30,${hipY + 10} Q0,${hipY + 18} -30,${hipY + 10} Z`} fill={coat ? '#5b4a6b' : col} />
      <path d={`M10,${shY - 8} Q34,${shY - 8} 34,${shY + 20} L30,${hipY + 10} Q18,${hipY + 15} 8,${hipY + 15} Q20,${shY + 40} 10,${shY - 8} Z`} fill="#000" opacity={0.14} />
      {coat ? <><path d={`M0,${shY - 6} L0,${hipY + 15}`} stroke="#3d3049" strokeWidth={4} /><circle cx={8} cy={shY + 24} r={4} fill={H_.brass} /><circle cx={8} cy={shY + 48} r={4} fill={H_.brass} /><path d={`M-14,${shY - 8} L0,${shY + 14} L14,${shY - 8}`} fill={col} /></> :
        <path d={`M-30,${hipY + 1} Q0,${hipY + 9} 30,${hipY + 1}`} stroke={dark} strokeWidth={4} fill="none" opacity={0.6} />}
      {/* neck and head */}
      <rect x={-8} y={shY - 18} width={16} height={16} rx={6} fill={mix(skin, '#000000', 0.15)} />
      <g transform={`rotate(${headTilt} 0 ${shY - 8})`}>
        <circle cx={0} cy={headY} r={31} fill={skin} />
        {back ? <circle cx={0} cy={headY - 2} r={32} fill={hair} /> : <>
          {who === 'A' ? <><circle cx={-look * 6} cy={headY - 38} r={14} fill={hair} /><path d={`M-32,${headY + 2} Q-34,${headY - 34} 0,${headY - 35} Q34,${headY - 34} 32,${headY + 2} Q24,${headY - 18} 0,${headY - 19} Q-24,${headY - 18} -32,${headY + 2} Z`} fill={hair} /></> :
            who === 'B' ? <><path d={`M-33,${headY + 8} Q-38,${headY - 36} 0,${headY - 36} Q38,${headY - 36} 33,${headY + 8} Q30,${headY - 10} ${12 + ex},${headY - 20} Q-16,${headY - 8} -33,${headY + 8} Z`} fill={hair} /></> :
            who === 'C' ? <path d={`M-31,${headY - 6} Q-32,${headY - 35} 0,${headY - 36} Q32,${headY - 35} 31,${headY - 6} Q0,${headY - 22} -31,${headY - 6} Z`} fill={hair} /> :
              <path d={`M-32,${headY} Q-36,${headY - 37} 2,${headY - 37} Q36,${headY - 36} 32,${headY} Q28,${headY - 16} 14,${headY - 18} L-20,${headY - 22} Q-28,${headY - 14} -32,${headY} Z`} fill={hair} />}
          {eyes > 0.3 ? <><ellipse cx={-10 + ex} cy={headY - 1} rx={3.7} ry={4.4 * eyes} fill="#23201d" /><ellipse cx={10 + ex} cy={headY - 1} rx={3.7} ry={4.4 * eyes} fill="#23201d" /></> :
            <><path d={`M${-16 + ex},${headY} q6,5 12,0 M${4 + ex},${headY} q6,5 12,0`} stroke="#23201d" strokeWidth={3} fill="none" strokeLinecap="round" /></>}
          {mouth === 'o' ? <ellipse cx={ex} cy={headY + 14} rx={4.5} ry={5.5} fill="#6b3a32" /> : mouth === 'flat' ? <path d={`M${-6 + ex},${headY + 14} h12`} stroke="#6b3a32" strokeWidth={3} strokeLinecap="round" /> :
            <path d={`M${-8 + ex},${headY + 12} q8,7 16,0`} stroke="#6b3a32" strokeWidth={3} fill="none" strokeLinecap="round" />}
        </>}
      </g>
      {/* arms over the body */}
      {limb([-30, shY + 14], aL.e, aL.h, 20, coat ? '#4c3d5a' : dark)}<circle cx={aL.h[0]} cy={aL.h[1]} r={10.5} fill={skin} />
      {limb([30, shY + 14], aR.e, aR.h, 20, coat ? '#6a5779' : mix(col, '#101218', 0.14))}<circle cx={aR.h[0]} cy={aR.h[1]} r={10.5} fill={skin} />
    </g>
  );
};
/** Sleeper's z's, drifting up with the phase t (frames). */
export const Zzz: React.FC<{x: number; y: number; t: number; o?: number; s?: number}> = ({x, y, t, o = 1, s = 1}) => (
  <g opacity={o}>{[0, 1, 2].map(i => { const q = ((t / 70 + i / 3) % 1); return <text key={i} x={x + 14 * i * s + 10 * Math.sin(q * 5)} y={y - q * 70 * s} fill={C.dim} opacity={Math.sin(q * Math.PI) * 0.9} fontFamily={FONT} fontWeight={800} fontSize={(24 + 8 * i) * s}>z</text>; })}</g>
);
/** A close-up hand and forearm reaching along `rot` degrees; the fingertips are at (x, y). */
export const Hand: React.FC<{x: number; y: number; rot?: number; s?: number; who?: 'main' | 'A' | 'B' | 'C' | 'D'; grip?: boolean; len?: number; flip?: boolean; o?: number}> = ({x, y, rot = 0, s = 1, who = 'A', grip, len = 260, flip, o = 1}) => {
  const skin = SKIN[who], sd = mix(skin, '#3a1c10', 0.25), col = (TH as any)[who], cuff = mix(col, '#101218', 0.25);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s},${flip ? -s : s})`} opacity={o}>
      <path d={`M-96,-27 L${-96 - len},-40 L${-96 - len},40 L-96,27 Z`} fill={col} /><path d={`M-96,8 L${-96 - len},14 L${-96 - len},40 L-96,27 Z`} fill="#000" opacity={0.14} />
      <rect x={-112} y={-31} width={24} height={62} rx={8} fill={cuff} />
      <path d="M-92,-22 Q-62,-30 -44,-26 L-40,24 Q-64,30 -92,22 Z" fill={skin} />
      {grip ? <>
        <rect x={-50} y={-27} width={40} height={14} rx={7} fill={skin} stroke={sd} strokeWidth={1.5} /><rect x={-48} y={-13} width={42} height={14} rx={7} fill={skin} stroke={sd} strokeWidth={1.5} />
        <rect x={-50} y={1} width={40} height={13} rx={6.5} fill={skin} stroke={sd} strokeWidth={1.5} /><rect x={-54} y={14} width={34} height={12} rx={6} fill={skin} stroke={sd} strokeWidth={1.5} />
        <path d="M-72,-22 Q-52,-44 -28,-34 Q-22,-24 -34,-22 Q-50,-24 -60,-10 Z" fill={skin} stroke={sd} strokeWidth={1.5} />
      </> : <>
        <path d="M-50,-25 L-6,-18 Q4,-14 -6,-8 L-46,-8 Z" fill={skin} stroke={sd} strokeWidth={1.5} /><path d="M-48,-10 L0,-5 Q8,0 0,5 L-46,6 Z" fill={skin} stroke={sd} strokeWidth={1.5} />
        <path d="M-48,5 L-8,8 Q0,13 -9,18 L-48,18 Z" fill={skin} stroke={sd} strokeWidth={1.5} /><path d="M-76,-20 Q-60,-46 -36,-44 Q-26,-38 -36,-32 Q-48,-32 -54,-18 Z" fill={skin} stroke={sd} strokeWidth={1.5} />
      </>}
    </g>
  );
};

// ------------------------------------------------------------------------------------------ rooms and doors
/** A room seen straight on: papered wall, skirting, floorboards, and a pool of lamplight. Children are clipped to it. */
export const Room: React.FC<{id: string; x: number; y: number; w: number; h: number; floor?: number; wall?: string; lamp?: number; lx?: number; r?: number; paper?: boolean; frame?: string; children?: React.ReactNode}> =
  ({id: id0, x, y, w, h, floor = 90, wall = H_.wall, lamp = 1, lx = 0.5, r = 22, paper = true, frame = '#0b0d12', children}) => {
    const id = useUid(id0), fy = y + h - floor, n = Math.ceil(w / 130);
    return (
      <g>
        <defs>
          <clipPath id={`${id}c`}><rect x={x} y={y} width={w} height={h} rx={r} /></clipPath>
          <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(wall, '#0d1116', 0.28)} /><stop offset="1" stopColor={wall} /></linearGradient>
          <radialGradient id={`${id}l`} cx={lx} cy={0.28} r={0.75}><stop offset="0" stopColor={H_.lamp} stopOpacity={0.3 * lamp} /><stop offset="0.5" stopColor={H_.lamp} stopOpacity={0.09 * lamp} /><stop offset="1" stopColor="#000" stopOpacity={0.22} /></radialGradient>
        </defs>
        <g clipPath={`url(#${id}c)`}>
          <rect x={x} y={y} width={w} height={h} fill={`url(#${id}w)`} />
          {paper ? Array.from({length: Math.ceil(w / 54)}, (_, i) => <rect key={i} x={x + i * 54} y={y} width={27} height={h - floor} fill="#fff" opacity={0.018} />) : null}
          <rect x={x} y={fy} width={w} height={floor} fill={H_.floor} />
          {[0.22, 0.5, 0.78].map(q => <line key={q} x1={x} x2={x + w} y1={fy + floor * q} y2={fy + floor * q} stroke={H_.floorD} strokeWidth={2.5} />)}
          {Array.from({length: n * 2}, (_, i) => { const row = i % 4; const top = [0, 0.22, 0.5, 0.78][row], bot = [0.22, 0.5, 0.78, 1][row]; const px = x + ((i * 173 + row * 61) % w); return <line key={i} x1={px} x2={px} y1={fy + floor * top} y2={fy + floor * bot} stroke={H_.floorD} strokeWidth={2.5} />; })}
          <rect x={x} y={fy - 20} width={w} height={20} fill={H_.skirt} /><rect x={x} y={fy - 20} width={w} height={4} fill="#fff" opacity={0.2} /><rect x={x} y={fy} width={w} height={6} fill="#000" opacity={0.25} />
          <rect x={x} y={y} width={w} height={h} fill={`url(#${id}l)`} />
          {children}
        </g>
        <rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke={frame} strokeWidth={6} /><rect x={x - 2} y={y - 2} width={w + 4} height={h + 4} rx={r + 2} fill="none" stroke={rgba(C.slate, 0.28)} strokeWidth={2} />
      </g>
    );
  };
/** A panelled door, hinged on the left (or right), opening away. open 0..1. Children are drawn on the closed leaf's face. */
export const Door: React.FC<{x: number; y: number; w?: number; h?: number; open?: number; c?: string; hinge?: 'l' | 'r'; inside?: string; handle?: boolean; insideEl?: React.ReactNode; children?: React.ReactNode}> =
  ({x, y, w = 170, h = 360, open = 0, c = '#4c6b62', hinge = 'l', inside = '#10151c', handle = true, insideEl, children}) => {
    const th = open * 1.25, cw = Math.cos(th), sk = Math.sin(th) * h * 0.07, dark = mix(c, '#0c1012', 0.35), lite = mix(c, '#ffffff', 0.14);
    const m = hinge === 'l' ? `matrix(${cw},${sk / w},0,1,${x},${y})` : `matrix(${-cw},${sk / w},0,1,${x + w},${y})`;
    const panel = (px: number, py: number, pw: number, ph: number) => <g key={`${px}-${py}`}><rect x={px} y={py} width={pw} height={ph} rx={4} fill={dark} /><rect x={px + 5} y={py + 6} width={pw - 10} height={ph - 11} rx={3} fill={c} /><path d={`M${px + 5},${py + ph - 5} h${pw - 10}`} stroke={lite} strokeWidth={3} /></g>;
    return (
      <g>
        <rect x={x - 16} y={y - 16} width={w + 32} height={h + 16} fill={H_.skirt} /><path d={`M${x - 16},${y - 16} h${w + 32}`} stroke="#fff" strokeWidth={4} opacity={0.3} />
        <rect x={x} y={y} width={w} height={h} fill={inside} />{open > 0.02 ? insideEl : null}
        <g transform={m}>
          <rect x={0} y={0} width={w} height={h} fill={c} /><rect x={0} y={0} width={5} height={h} fill={lite} opacity={0.6} />
          {panel(w * 0.13, h * 0.07, w * 0.33, h * 0.36)}{panel(w * 0.54, h * 0.07, w * 0.33, h * 0.36)}{panel(w * 0.13, h * 0.56, w * 0.33, h * 0.36)}{panel(w * 0.54, h * 0.56, w * 0.33, h * 0.36)}
          {handle ? <><circle cx={w * 0.91} cy={h * 0.5} r={w * 0.052} fill={H_.brassD} /><circle cx={w * 0.905} cy={h * 0.495} r={w * 0.04} fill={H_.brass} /></> : null}
          <rect x={0} y={0} width={w} height={h} fill="#000" opacity={0.35 * open} />
          {open < 0.5 && hinge === 'l' ? children : null}
        </g>
        {open < 0.5 && hinge === 'r' ? <g transform={`translate(${x},${y})`}>{children}</g> : null}
      </g>
    );
  };
/** A brick course: rows of bricks filling a rectangle. p lays them from the bottom left. */
export const Bricks: React.FC<{x: number; y: number; w: number; h: number; bw?: number; bh?: number; p?: number; c?: string; o?: number}> = ({x, y, w, h, bw = 46, bh = 18, p = 1, c = H_.brick, o = 1}) => {
  const rows = Math.ceil(h / bh), cols = Math.ceil(w / bw) + 1, total = rows * cols, out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    if (r * cols + k > p * total) continue;
    const bx = Math.max(x, x + k * bw - (r % 2 ? bw / 2 : 0)), ex = Math.min(x + w, x + (k + 1) * bw - (r % 2 ? bw / 2 : 0)), by = y + h - (r + 1) * bh;
    if (ex - bx < 4) continue;
    const t = ((r * 7 + k * 13) % 5) / 5;
    out.push(<rect key={`${r}-${k}`} x={bx + 1} y={Math.max(y, by + 1)} width={ex - bx - 2} height={Math.min(bh - 2, by + bh - 1 - y)} rx={2} fill={mix(c, t > 0.5 ? '#c98169' : '#3a1b14', 0.1 + 0.16 * t)} />);
  }
  return <g opacity={o}>{p >= 1 ? <rect x={x} y={y} width={w} height={h} fill={H_.mortar} /> : null}{out}</g>;
};

// ------------------------------------------------------------------------------------------ things
/** A cardboard box with a label, as used for `numbers`. (x, y) is the middle of its base. */
export const Carton: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; s?: number; o?: number; rot?: number; open?: boolean; c?: string}> = ({x, y, w = 190, h = 110, label, s = 26, o = 1, rot = 0, open, c = H_.card}) => {
  const d = mix(c, '#2b1a0c', 0.3), l = mix(c, '#ffffff', 0.22);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={w * 0.54} ry={9} fill="#000" opacity={0.3} />
      <path d={`M${-w / 2},${-h} l14,-22 h${w - 28} l14,22 z`} fill={open ? d : l} />
      {open ? <path d={`M${-w / 2},${-h} l-22,-20 l20,-12 l16,10 z M${w / 2},${-h} l22,-20 l-20,-12 l-16,10 z`} fill={l} /> : <path d={`M${-12},${-h} l3,-22 h18 l3,22 z`} fill="#e6d3ab" opacity={0.8} />}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={3} fill={c} /><rect x={w * 0.2} y={-h} width={w * 0.3} height={h} fill="#000" opacity={0.08} />
      {open ? null : <rect x={-12} y={-h} width={24} height={22} fill="#e6d3ab" opacity={0.8} />}
      {label ? <><rect x={-(label.length * s * 0.3 + 12)} y={-h * 0.55 - s * 0.72} width={label.length * s * 0.6 + 24} height={s * 1.44} rx={4} fill={H_.paper} /><Tx x={0} y={-h * 0.55} s={s} mono c={H_.ink}>{label}</Tx></> : null}
    </g>
  );
};
/** A pair of shoes in a thread's colour; (x, y) middle of the soles. */
export const Shoes: React.FC<{x: number; y: number; c: string; s?: number; o?: number}> = ({x, y, c, s = 1, o = 1}) => {
  const sole = '#e9e2d2', d = mix(c, '#101218', 0.3);
  const one = (dx: number) => <g transform={`translate(${dx},0)`}><path d="M-36,-6 L-36,-40 Q-30,-46 -14,-42 L-8,-30 Q10,-24 28,-20 Q38,-16 37,-6 Z" fill={c} /><path d="M-36,-40 Q-30,-46 -14,-42 L-10,-34 Q-24,-34 -36,-30 Z" fill={d} /><path d="M-12,-32 l8,-8 M-4,-28 l8,-8 M4,-25 l7,-8" stroke={sole} strokeWidth={4} strokeLinecap="round" /><rect x={-38} y={-8} width={77} height={9} rx={4.5} fill={sole} /></g>;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><ellipse cx={0} cy={2} rx={74} ry={6} fill="#000" opacity={0.3} />{one(-22)}{one(24)}</g>;
};
/** A tooth mug with n brushes; count on its tag. (x, y) = middle of the base. */
export const Mug: React.FC<{x: number; y: number; s?: number; brushes: {c: string; lift?: number; o?: number; lean?: number}[]; o?: number; label?: string; ls?: number}> = ({x, y, s = 1, brushes, o = 1, label, ls = 34}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={2} rx={78} ry={9} fill="#000" opacity={0.3} />
    {brushes.map((b, i) => { const dx = (i - (brushes.length - 1) / 2) * 34, rot = b.lean ?? (i - (brushes.length - 1) / 2) * 16; return (
      <g key={i} transform={`translate(${dx * 0.6},${-20 - (b.lift ?? 0)}) rotate(${rot})`} opacity={b.o ?? 1}>
        <rect x={-7} y={-212} width={14} height={206} rx={7} fill={b.c} /><rect x={-7} y={-212} width={5} height={206} rx={2.5} fill="#fff" opacity={0.25} />
        <rect x={-9} y={-262} width={18} height={56} rx={7} fill={b.c} /><rect x={8} y={-258} width={20} height={46} rx={4} fill="#f4f6f8" />{[0, 1, 2, 3].map(k => <line key={k} x1={9} x2={28} y1={-252 + k * 11} y2={-252 + k * 11} stroke="#b9c6d2" strokeWidth={2.5} />)}
      </g>
    ); })}
    <path d="M-66,-136 L-58,-8 Q-56,0 -46,0 H46 Q56,0 58,-8 L66,-136 Z" fill="#e7edf0" /><path d="M26,-136 L24,0 H46 Q56,0 58,-8 L66,-136 Z" fill="#000" opacity={0.1} />
    <path d="M62,-112 q48,4 42,44 q-6,36 -46,34" fill="none" stroke="#e7edf0" strokeWidth={15} /><ellipse cx={0} cy={-136} rx={66} ry={11} fill="#b9c6cc" /><ellipse cx={0} cy={-134} rx={58} ry={7} fill="#8fa1aa" opacity={0.8} />
    <path d="M-64,-104 H64" stroke={C.blue} strokeWidth={7} opacity={0.7} />
    {label ? <Tx x={0} y={-58} s={ls} mono c={H_.ink}>{label}</Tx> : null}
  </g>
);
/** The bathroom door's dial: white (unlocked) turns to red (locked). p 0..1 */
export const Dial: React.FC<{x: number; y: number; r?: number; p: number}> = ({x, y, r = 30, p}) => (
  <g transform={`translate(${x},${y}) scale(${r / 30})`}>
    <circle r={34} fill={H_.ironD} /><circle r={30} fill={H_.ironL} />
    <g transform={`rotate(${p * 180})`}><path d="M-20,0 A20,20 0 0 1 20,0 Z" fill="#f5f3ec" /><path d="M-20,0 A20,20 0 0 0 20,0 Z" fill="#d9443e" /></g>
    <path d="M-30,0 A30,30 0 0 0 30,0 L20,0 A20,20 0 0 1 -20,0 Z" fill={H_.iron} /><path d="M-21,0 A21,21 0 0 0 21,0 Z" fill={H_.iron} />
    <rect x={-5} y={-2} width={10} height={26} rx={5} fill={H_.ironD} transform={`rotate(${p * 90})`} />
  </g>
);
/** A bolt: `p` slides it out (right) into its keep. (x, y) is its left end; w its travel. */
export const Bolt: React.FC<{x: number; y: number; w?: number; p: number; c?: string; s?: number}> = ({x, y, w = 70, p, c = H_.brass, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={-17} width={84} height={34} rx={6} fill={H_.ironD} /><rect x={90 + w - 14} y={-17} width={26} height={34} rx={6} fill={H_.ironD} />
    <rect x={10 + p * w} y={-8} width={84} height={16} rx={8} fill={c} /><rect x={12 + p * w} y={-7} width={80} height={5} rx={2.5} fill="#fff" opacity={0.35} /><rect x={32 + p * w} y={-22} width={12} height={18} rx={5} fill={mix(c, '#101218', 0.25)} />
    <rect x={14} y={-17} width={12} height={34} fill={H_.iron} /><rect x={62} y={-17} width={12} height={34} fill={H_.iron} />
  </g>
);
/** A kettle on its ring. `steam` 0..1 is the whistle; t drives the plume. (x, y) middle of the base. */
export const Kettle: React.FC<{x: number; y: number; s?: number; c?: string; label?: string; steam?: number; t?: number; hob?: boolean}> = ({x, y, s = 1, c = '#a8483f', label, steam = 0, t = 0, hob = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {steam > 0.02 ? <g opacity={steam}>{[0, 1, 2, 3, 4, 5].map(i => { const q = ((t / 34 + i / 6) % 1); return <circle key={i} cx={-128 - q * 110 + 10 * Math.sin(i * 3 + q * 6)} cy={-142 - q * 46 + 8 * Math.cos(i * 2)} r={8 + q * 26} fill={H_.steam} opacity={0.5 * (1 - q)} />; })}
      {[0, 1, 2].map(i => <path key={i} d={`M${-150 - i * 26},${-182 - i * 8} q-14,20 -4,44`} stroke={H_.steam} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t / 3 + i)} />)}</g> : null}
    {hob ? <><rect x={-118} y={0} width={236} height={14} rx={6} fill={H_.ironD} /><path d="M-84,0 q8,-18 16,0 M-44,0 q8,-20 16,0 M-4,0 q8,-20 16,0 M36,0 q8,-20 16,0 M70,0 q6,-16 14,0" fill="#5b9dff" opacity={0.9} /></> : null}
    <path d="M-72,-190 Q0,-268 72,-190" stroke={H_.ironD} strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M-84,-96 L-132,-140 L-120,-152 L-70,-128 Z" fill={mix(c, '#101218', 0.2)} /><path d="M-100,-18 Q-104,-150 -62,-178 H62 Q104,-150 100,-18 Q98,-8 88,-8 H-88 Q-98,-8 -100,-18 Z" fill={c} />
    <path d="M40,-178 H62 Q104,-150 100,-18 Q98,-8 88,-8 H60 Q84,-90 40,-178 Z" fill="#000" opacity={0.16} /><path d="M-78,-60 Q-80,-130 -52,-158" stroke="#fff" strokeWidth={9} opacity={0.3} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-178} rx={62} ry={11} fill={mix(c, '#101218', 0.25)} /><circle cx={0} cy={-194} r={11} fill={H_.ironD} />
    {label ? <><rect x={-(label.length * 8.6 + 12)} y={-100} width={label.length * 17.2 + 24} height={42} rx={6} fill={H_.paper} /><Tx x={0} y={-79} s={28} mono c={H_.ink}>{label}</Tx></> : null}
  </g>
);
/** A gingham picnic blanket on the floor. p unrolls it from the left; fold lifts its right corner. (x, y) left back corner; w wide, d deep. */
export const Blanket: React.FC<{id: string; x: number; y: number; w: number; d?: number; p?: number; fold?: number; c?: string}> = ({id: id0, x, y, w, d = 120, p = 1, fold = 0, c = '#b5483f'}) => {
  const id = useUid(id0);
  if (p <= 0.01) return null;
  const sk = 46, ww = w * p, right = ww;
  const body = `M${sk},0 L${right + sk * 0.2},0 L${right + sk + 14},${d} L0,${d} Z`;
  return (
    <g transform={`translate(${x},${y})`}>
      <defs><clipPath id={`${id}b`}><path d={body} /></clipPath></defs>
      <path d={body} fill="#000" opacity={0.25} transform="translate(0,7)" /><path d={body} fill={H_.cream} />
      <g clipPath={`url(#${id}b)`}>
        {Array.from({length: Math.ceil(w / 44) + 2}, (_, i) => <path key={i} d={`M${i * 88 + 20},-4 h44 l14,${d + 8} h-50 z`} fill={c} opacity={0.55} />)}
        {[0.06, 0.42, 0.78].map(q => <rect key={q} x={-10} y={d * q} width={w + 90} height={d * 0.18} fill={c} opacity={0.55} />)}
      </g>
      <path d={body} fill="none" stroke={mix(c, '#101218', 0.2)} strokeWidth={4} />
      {p < 0.99 ? <g><ellipse cx={right + 26} cy={d / 2 + 4} rx={24} ry={d / 2 + 12} fill={mix(c, '#101218', 0.15)} /><ellipse cx={right + 34} cy={d / 2 + 4} rx={17} ry={d / 2 + 4} fill={H_.cream} /><ellipse cx={right + 36} cy={d / 2 + 4} rx={9} ry={d / 4} fill={c} /></g> : null}
      {fold > 0.01 ? <path d={`M${right + sk + 14},${d} L${right + sk + 14 - 190 * fold},${d} L${right + sk - 30 - 120 * fold},${d - 96 * fold} Z`} fill={mix(H_.cream, c, 0.35)} stroke={mix(c, '#101218', 0.2)} strokeWidth={4} strokeLinejoin="round" /> : null}
    </g>
  );
};
/** A rolled or folded blanket, for when it is put away. */
export const FoldedBlanket: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = '#b5483f'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><ellipse cx={0} cy={2} rx={92} ry={8} fill="#000" opacity={0.3} />{[0, 1, 2].map(i => <g key={i}><rect x={-84} y={-24 - i * 22} width={168} height={22} rx={10} fill={i === 1 ? H_.cream : mix(c, H_.cream, 0.15)} stroke={mix(c, '#101218', 0.2)} strokeWidth={2.5} />{[0, 1, 2, 3].map(k => <rect key={k} x={-66 + k * 36} y={-23 - i * 22} width={17} height={20} fill={c} opacity={0.5} />)}</g>)}</g>
);
/** A small paper label pinned in the picture. */
export const Tag: React.FC<{x: number; y: number; t: string; s?: number; c?: string; bg?: string; o?: number; mono?: boolean; rot?: number}> = ({x, y, t, s = 26, c = H_.ink, bg = H_.paper, o = 1, mono = true, rot = 0}) => {
  const w = t.length * s * (mono ? 0.6 : 0.52) + s * 0.95;
  return <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}><rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={6} fill={bg} /><rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={6} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={2} /><Tx x={0} y={0} s={s} mono={mono} c={c}>{t}</Tx></g>;
};
/** A caption chip in the frame's own style (dark pill, light text). */
export const Cap: React.FC<{x: number; y: number; t: React.ReactNode; n: number; s?: number; c?: string; o?: number; mono?: boolean; solid?: boolean}> = ({x, y, t, n, s = 28, c = C.text, o = 1, mono, solid}) => {
  const w = n * s * (mono ? 0.6 : 0.53) + s * 1.3;
  return <g opacity={o}><rect x={x - w / 2} y={y - s * 0.85} width={w} height={s * 1.7} rx={s * 0.5} fill={solid ? c : rgba('#12141a', 0.9)} stroke={rgba(c, 0.6)} strokeWidth={2} /><Tx x={x} y={y} s={s} mono={mono} c={solid ? C.bg : c}>{t}</Tx></g>;
};
/** A sash window with a night (or day) sky. */
export const Window: React.FC<{x: number; y: number; w?: number; h?: number; sky?: string}> = ({x, y, w = 150, h = 190, sky = '#1c2740'}) => (
  <g><rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} fill={H_.skirt} /><rect x={x} y={y} width={w} height={h} fill={sky} /><circle cx={x + w * 0.72} cy={y + h * 0.26} r={13} fill="#e8e3cf" opacity={0.8} />{[[0.2, 0.2], [0.35, 0.62], [0.82, 0.7], [0.5, 0.35]].map(([a, b], i) => <circle key={i} cx={x + w * a} cy={y + h * b} r={2} fill="#fff" opacity={0.7} />)}
    <path d={`M${x + w / 2},${y} v${h} M${x},${y + h / 2} h${w}`} stroke={H_.skirt} strokeWidth={8} /><rect x={x - 20} y={y + h + 10} width={w + 40} height={12} fill={H_.cream} opacity={0.75} /></g>
);
/** A wall shelf. */
export const Shelf: React.FC<{x: number; y: number; w: number; bend?: number; o?: number}> = ({x, y, w, bend = 0, o = 1}) => (
  <g opacity={o}><path d={`M${x + 24},${y + 8} v44 l34,-44 Z M${x + w - 24},${y + 8} v44 l-34,-44 Z`} fill={H_.woodD} /><path d={`M${x},${y} Q${x + w / 2},${y + bend * 2} ${x + w},${y} v16 Q${x + w / 2},${y + 16 + bend * 2} ${x},${y + 16} Z`} fill={H_.wood} /><path d={`M${x},${y + 2} Q${x + w / 2},${y + 2 + bend * 2} ${x + w},${y + 2}`} stroke={H_.woodL} strokeWidth={4} fill="none" /></g>
);

// ------------------------------------------------------------------------------------------ the house in section
export type HRoom = {x: number; y: number; w: number; h: number; lit?: number; wall?: string; el?: React.ReactNode};
/** The house cut open: foundation, brick outside walls, roof, and rooms given relative to (x, y), the walls' top left.
    found / walls / roof are 0..1 so it can be built from the ground up. */
export const House: React.FC<{id: string; x: number; y: number; w: number; h: number; rooms: HRoom[]; found?: number; walls?: number; roof?: number; t?: number; stone?: React.ReactNode; chimney?: boolean; dim?: number; bare?: boolean}> =
  ({id: id0, x, y, w, h, rooms, found = 1, walls = 1, roof = 1, t = 24, stone, chimney = true, dim = 0}) => {
    const id = useUid(id0), rh = w * 0.26;
    return (
      <g opacity={1 - dim}>
        <defs>
          <clipPath id={`${id}k`}><rect x={x - t - 60} y={y + h - (h + 10) * walls} width={w + 2 * t + 120} height={h + 20} /></clipPath>
          <radialGradient id={`${id}g`} cx={0.5} cy={0.25} r={0.8}><stop offset="0" stopColor={H_.lamp} stopOpacity={0.42} /><stop offset="0.6" stopColor={H_.lamp} stopOpacity={0.08} /><stop offset="1" stopColor="#000" stopOpacity={0.25} /></radialGradient>
        </defs>
        {found > 0.01 ? <g opacity={Math.min(1, found * 1.5)} transform={`translate(0,${(1 - found) * 40})`}>
          <rect x={x - t - 18} y={y + h} width={w + 2 * t + 36} height={46} rx={4} fill="#6f7680" /><rect x={x - t - 18} y={y + h} width={w + 2 * t + 36} height={7} fill="#fff" opacity={0.22} />
          {Array.from({length: Math.round(w / 120)}, (_, i) => <path key={i} d={`M${x - t - 18 + ((i + 0.5) * (w + 2 * t + 36)) / Math.round(w / 120)},${y + h + 4} v42`} stroke="#4c525b" strokeWidth={3} />)}
          {stone}
        </g> : null}
        {walls > 0.01 ? <g clipPath={`url(#${id}k)`}>
          <rect x={x - 2} y={y} width={w + 4} height={h} fill="#15191f" />
          {rooms.map((r, i) => {
            const L = r.lit ?? 1, wl = mix('#1b222a', r.wall ?? H_.wall, 0.2 + 0.8 * L);
            return (
              <g key={i} transform={`translate(${x + r.x},${y + r.y})`}>
                <rect width={r.w} height={r.h} fill={wl} /><rect y={r.h - 16} width={r.w} height={16} fill={mix('#1a1410', H_.floor, 0.3 + 0.7 * L)} /><rect y={r.h - 24} width={r.w} height={8} fill={mix('#1a1a18', H_.skirt, 0.25 + 0.75 * L)} />
                <rect width={r.w} height={r.h} fill={`url(#${id}g)`} opacity={L} />{r.el}
              </g>
            );
          })}
          <Bricks x={x - t} y={y} w={t} h={h} bw={24} bh={14} /><Bricks x={x + w} y={y} w={t} h={h} bw={24} bh={14} />
        </g> : null}
        {roof > 0.01 ? <g opacity={Math.min(1, roof * 2)} transform={`translate(0,${-(1 - roof) * 70})`}>
          {chimney ? <><Bricks x={x + w * 0.72} y={y - rh * 0.92} w={48} h={rh * 0.7} bw={22} bh={13} /><rect x={x + w * 0.72 - 6} y={y - rh * 0.92 - 8} width={60} height={12} rx={3} fill={H_.brickL} /></> : null}
          <path d={`M${x - t - 34},${y + 6} L${x + w / 2},${y - rh} L${x + w + t + 34},${y + 6} Z`} fill="#3f4655" />
          {[0.22, 0.42, 0.62, 0.82].map(q => <path key={q} d={`M${lerp(x + w / 2, x - t - 34, q)},${lerp(y - rh, y + 6, q)} H${lerp(x + w / 2, x + w + t + 34, q)}`} stroke="#2e3440" strokeWidth={4} />)}
          <path d={`M${x - t - 38},${y + 8} L${x + w / 2},${y - rh - 3} L${x + w + t + 38},${y + 8}`} stroke="#5a6375" strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </g> : null}
      </g>
    );
  };
/** A kitchen table seen from the front; (x, y) is the floor at its middle. */
export const KTable: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; s?: number}> = ({x, y, w = 260, h = 84, label, s = 28}) => (
  <g transform={`translate(${x},${y})`}><ellipse cx={0} cy={2} rx={w * 0.5} ry={7} fill="#000" opacity={0.3} /><path d={`M${-w / 2 + 16},${-h + 12} h16 l-4,${h - 12} h-9 z M${w / 2 - 32},${-h + 12} h16 l-3,${h - 12} h-9 z`} fill={H_.woodD} />
    <rect x={-w / 2} y={-h} width={w} height={15} rx={4} fill={H_.woodL} /><rect x={-w / 2} y={-h + 11} width={w} height={6} fill={H_.woodD} /><rect x={-w / 2 + 12} y={-h + 17} width={w - 24} height={label ? s * 1.5 : 16} fill={H_.wood} />
    {label ? <Tx x={0} y={-h + 17 + s * 0.75} s={s} c={H_.paper}>{label}</Tx> : null}</g>
);
