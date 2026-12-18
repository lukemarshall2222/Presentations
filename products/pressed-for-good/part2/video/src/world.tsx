// Under One Roof's world: a village bakery. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack} from './palette';

export const mono = monoStack(MONO);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
/** Mix two hex colours. */
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

export const WOOD = '#9a6a3e', WOOD2 = '#6e4626', WOOD3 = '#47301c';
export const CRUST = '#c98a45', CRUST2 = '#8e4e1f', CRUMB = '#f3e3bd';
export const FLOUR = '#f1e9d6', PAPER = '#f2ead6', INK = '#2a2620', INK2 = '#5e5446';
export const BRICK = '#8e4430', BRICK2 = '#6a2f21', MORTAR = '#2e221c';
export const WALL = '#2e2620', WALL2 = '#3a3029', FLOOR = '#4a3326';
export const LAMP = '#ffd58a', STEEL = '#b9c1cc', SACK = '#dcc79c', SKIN = '#cfae8c', BRASS = '#c9a45c';

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, it, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);

/** Camera: shows world point (cx, cy) at frame point (fx, fy), scaled by s. */
export const Cam: React.FC<{cx: number; cy: number; s: number; fx?: number; fy?: number; rot?: number; children: React.ReactNode}> = ({cx, cy, s, fx = 960, fy = 590, rot = 0, children}) => (
  <g transform={`translate(${fx},${fy}) rotate(${rot}) scale(${s}) translate(${-cx},${-cy})`}>{children}</g>
);

// ---------------------------------------------------------------------------------------- bread
/** A loaf, centre of its base at (0,0) before the transform; 240 x 104 at s = 1. pattern is pressed into the crust. */
export const Loaf: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; pattern?: string; burnt?: string; tone?: number; cut?: number; ps?: number}> = ({x, y, s = 1, rot = 0, o = 1, pattern, burnt, tone = 0, cut = 0, ps = 34}) => {
  const id = useUid();
  const top = mix('#e3a75c', '#f0c98a', tone), bot = mix('#9c5523', '#c98a45', tone);
  const body = 'M-120,0 C-124,-52 -78,-104 0,-104 C78,-104 124,-52 120,0 C80,12 -80,12 -120,0 Z';
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <defs>
        <linearGradient id={id} x1="0" y1="-104" x2="0" y2="8" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={top} /><stop offset="0.65" stopColor={mix(top, bot, 0.55)} /><stop offset="1" stopColor={bot} /></linearGradient>
      </defs>
      <ellipse cx={0} cy={6} rx={118} ry={12} fill="#000" opacity={0.35} />
      <path d={body} fill={`url(#${id})`} stroke={dk(bot, 0.25)} strokeWidth={3} />
      {pattern || burnt ? null : [-58, 0, 58].map((dx, i) => (
        <g key={i}>
          <path d={`M${dx - 34},${-62 + Math.abs(dx) * 0.22} Q${dx},${-96 + Math.abs(dx) * 0.3} ${dx + 36},${-74 + Math.abs(dx) * 0.22}`} stroke={dk(bot, 0.2)} strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d={`M${dx - 30},${-64 + Math.abs(dx) * 0.22} Q${dx},${-94 + Math.abs(dx) * 0.3} ${dx + 32},${-76 + Math.abs(dx) * 0.22}`} stroke="#f6d9a0" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {pattern ? <>
        <text x={0} y={-36} fontFamily={mono} fontSize={ps} fontWeight={700} fill={dk(bot, 0.35)} textAnchor="middle" opacity={0.9}>{pattern}</text>
        <text x={1.5} y={-34} fontFamily={mono} fontSize={ps} fontWeight={700} fill="#f6d9a0" textAnchor="middle" opacity={0.35}>{pattern}</text>
      </> : null}
      {burnt ? <text x={0} y={-34} fontFamily={mono} fontSize={ps} fontWeight={700} fill="#3a1a08" textAnchor="middle">{burnt}</text> : null}
      <path d="M-92,-60 C-74,-92 -30,-100 4,-98" stroke="#fff" strokeOpacity={0.22} strokeWidth={8} fill="none" strokeLinecap="round" />
      {Array.from({length: 16}, (_, i) => <circle key={i} cx={-90 + 180 * rnd('lf' + i)} cy={-40 - 52 * rnd('lg' + i)} r={1.6 + 1.6 * rnd('lh' + i)} fill={FLOUR} opacity={0.55} />)}
      {cut > 0 ? <>
        {/* the cut face of the slice taken from the right end */}
        <path d={`M${120 - 60 * cut},-98 L${120 - 60 * cut},6`} stroke={CRUMB} strokeWidth={10} />
      </> : null}
    </g>
  );
};
/** A slice of bread, standing, crumb facing. */
export const Slice: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={56} ry={8} fill="#000" opacity={0.3} />
    <path d="M-58,0 C-62,-50 -36,-96 0,-98 C36,-96 62,-50 58,0 Z" fill="#a8602a" />
    <path d="M-48,-6 C-52,-48 -30,-86 0,-88 C30,-86 52,-48 48,-6 Z" fill={CRUMB} />
    {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={-34 + 68 * rnd('sl' + i)} cy={-14 - 62 * rnd('sm' + i)} rx={2 + 3 * rnd('sn' + i)} ry={1.5 + 2 * rnd('so' + i)} fill="#d9c08e" />)}
  </g>
);

/** Dough on a bench: a soft mound, w wide. */
export const Dough: React.FC<{x: number; y: number; w: number; h?: number; o?: number; label?: string; ls?: number}> = ({x, y, w, h = w * 0.36, o = 1, label, ls = 34}) => {
  const id = useUid();
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <defs><radialGradient id={id} cx={-w * 0.18} cy={-h * 0.8} r={w * 0.7} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fbf1dc" /><stop offset="0.7" stopColor="#ecdcb8" /><stop offset="1" stopColor="#cdb88f" /></radialGradient></defs>
      <ellipse cx={0} cy={3} rx={w / 2} ry={8} fill="#000" opacity={0.3} />
      <path d={`M${-w / 2},0 C${-w / 2},${-h * 0.75} ${-w * 0.3},${-h} 0,${-h} C${w * 0.3},${-h} ${w / 2},${-h * 0.75} ${w / 2},0 Z`} fill={`url(#${id})`} />
      <path d={`M${-w * 0.3},${-h * 0.72} Q${-w * 0.1},${-h * 0.96} ${w * 0.12},${-h * 0.9}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={5} fill="none" strokeLinecap="round" />
      {label ? <text x={0} y={-h * 0.38} fontFamily={mono} fontSize={ls} fontWeight={700} fill="#8a7550" textAnchor="middle">{label}</text> : null}
    </g>
  );
};

/** A small paper tag on a string. */
export const Tag: React.FC<{x: number; y: number; t: string; s?: number; rot?: number; o?: number; c?: string}> = ({x, y, t, s = 26, rot = 0, o = 1, c = INK}) => {
  const w = t.length * s * 0.6 + 34;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <path d={`M${-w / 2},${-s * 0.8} L${w / 2 - 12},${-s * 0.8} L${w / 2},${-s * 0.2} L${w / 2},${s * 0.4} L${-w / 2},${s * 0.4} Z`} fill={PAPER} stroke="#b9ab88" strokeWidth={2} />
      <circle cx={w / 2 - 12} cy={-s * 0.2} r={4} fill="#8a7d60" />
      <text x={-6} y={s * 0.12} fontFamily={mono} fontSize={s} fontWeight={700} fill={c} textAnchor="middle">{t}</text>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- furniture
/** A baker's bench, side on. Centre of the floor line at (x, y). */
export const Bench: React.FC<{x: number; y: number; w?: number; name?: string; ns?: number; o?: number; light?: number}> = ({x, y, w = 380, name, ns = 34, o = 1, light = 0}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <ellipse cx={0} cy={2} rx={w / 2 + 10} ry={10} fill="#000" opacity={0.35} />
    {[-1, 1].map(k => <rect key={'b' + k} x={k * (w / 2 - 58) - 11} y={-214} width={22} height={210} fill={dk(WOOD2, 0.25)} />)}
    <rect x={-w / 2 + 30} y={-62} width={w - 60} height={14} fill={WOOD3} />
    {[-1, 1].map(k => <rect key={k} x={k * (w / 2 - 30) - 13} y={-214} width={26} height={214} fill={WOOD2} />)}
    {[-1, 1].map(k => <rect key={'h' + k} x={k * (w / 2 - 30) - 13} y={-214} width={8} height={214} fill="#fff" opacity={0.08} />)}
    <rect x={-w / 2 + 12} y={-214} width={w - 24} height={44} fill={WOOD2} />
    <rect x={-w / 2} y={-240} width={w} height={28} rx={4} fill={mix(WOOD, LAMP, light * 0.25)} />
    <rect x={-w / 2} y={-240} width={w} height={6} rx={3} fill="#fff" opacity={0.18 + 0.2 * light} />
    {Array.from({length: 4}, (_, i) => <line key={i} x1={-w / 2 + 20 + i * w / 4} x2={-w / 2 + 60 + i * w / 4} y1={-226 + (i % 2) * 6} y2={-226 + (i % 2) * 6} stroke={WOOD2} strokeWidth={2} opacity={0.6} />)}
    {name ? <>
      <rect x={-name.length * ns * 0.3 - 18} y={-210} width={name.length * ns * 0.6 + 36} height={ns * 1.15} rx={5} fill="#1b1410" stroke={BRASS} strokeWidth={2.5} />
      <text x={0} y={-210 + ns * 0.88} fontFamily={mono} fontSize={ns} fontWeight={700} fill="#f3e6c8" textAnchor="middle">{name}</text>
    </> : null}
  </g>
);

/** A pendant lamp hanging from (x, top) on a cord of length len. lit 0..1. */
export const Lamp: React.FC<{x: number; top: number; len: number; lit: number; name?: string; ns?: number; beam?: number; o?: number; f?: number}> = ({x, top, len, lit, name, ns = 32, beam = 420, o = 1, f = 0}) => {
  const id = useUid();
  const y = top + len, sw = name ? Math.max(200, name.length * ns * 0.6 + 70) : 170, sh = 74;
  const sway = Math.sin(f / 22) * 0.6;
  return (
    <g opacity={o} transform={`rotate(${sway},${x},${top})`}>
      <defs>
        <linearGradient id={id + 'c'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={LAMP} stopOpacity={0.32 * lit} /><stop offset="1" stopColor={LAMP} stopOpacity={0} /></linearGradient>
        <radialGradient id={id + 'g'}><stop offset="0" stopColor={LAMP} stopOpacity={0.6 * lit} /><stop offset="1" stopColor={LAMP} stopOpacity={0} /></radialGradient>
      </defs>
      {lit > 0 ? <path d={`M${x - sw / 2 + 8},${y} L${x + sw / 2 - 8},${y} L${x + sw / 2 + 120},${y + beam} L${x - sw / 2 - 120},${y + beam} Z`} fill={`url(#${id}c)`} /> : null}
      <line x1={x} y1={top} x2={x} y2={y - sh + 4} stroke="#15161a" strokeWidth={4} />
      <rect x={x - 12} y={y - sh - 10} width={24} height={18} rx={4} fill="#3b3f47" />
      <path d={`M${x - 30},${y - sh} L${x + 30},${y - sh} L${x + sw / 2},${y} L${x - sw / 2},${y} Z`} fill="#2f4a3c" />
      <path d={`M${x + 10},${y - sh} L${x + 30},${y - sh} L${x + sw / 2},${y} L${x + sw / 2 - 40},${y} Z`} fill="#000" opacity={0.25} />
      <path d={`M${x - 26},${y - sh + 6} L${x - 10},${y - sh + 6} L${x - sw / 2 + 50},${y - 4} L${x - sw / 2 + 18},${y - 4} Z`} fill="#fff" opacity={0.12} />
      <ellipse cx={x} cy={y} rx={sw / 2} ry={9} fill={mix('#d9d5c8', LAMP, lit)} />
      <circle cx={x} cy={y + 8} r={60} fill={`url(#${id}g)`} />
      <ellipse cx={x} cy={y + 6} rx={20} ry={14} fill={mix('#77736a', '#fff7dc', lit)} />
      {name ? <text x={x} y={y - sh * 0.3} fontFamily={mono} fontSize={ns} fontWeight={700} fill={mix('#8fa598', '#ffe2a8', lit)} textAnchor="middle">{name}</text> : null}
    </g>
  );
};

/** A brick bread oven, centre of its base at (x, y); 380 wide. fire 0..1; bricked 0..1 fills the mouth; label on a brass plate. */
export const Oven: React.FC<{x: number; y: number; s?: number; fire?: number; bricked?: number; label?: string; ls?: number; f?: number; o?: number; children?: React.ReactNode; hot?: number}> = ({x, y, s = 1, fire = 1, bricked = 0, label, ls = 36, f = 0, o = 1, children, hot = 0}) => {
  const id = useUid();
  const dome = 'M-190,-130 L-190,-260 Q-190,-400 0,-400 Q190,-400 190,-260 L190,-130 Z';
  const mouth = 'M-84,-138 L-84,-214 Q-84,-280 0,-280 Q84,-280 84,-214 L84,-138 Z';
  const fl = (k: number) => 0.8 + 0.2 * Math.sin(f / 3.1 + k * 2) + 0.1 * Math.sin(f / 1.7 + k);
  const courses = Math.round(bricked * 8);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs>
        <clipPath id={id + 'd'}><path d={dome} /></clipPath>
        <clipPath id={id + 'm'}><path d={mouth} /></clipPath>
        <radialGradient id={id + 'f'} cx={0} cy={-150} r={150} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mix('#ffcf6a', '#ffffff', hot)} /><stop offset="0.45" stopColor={mix('#ff7a2a', '#ffd27a', hot)} /><stop offset="1" stopColor="#3a1006" /></radialGradient>
        <radialGradient id={id + 'g'} cx={0} cy={-190} r={260} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ff9a3c" stopOpacity={0.45 * fire} /><stop offset="1" stopColor="#ff9a3c" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-260} y={-460} width={520} height={460} fill={`url(#${id}g)`} />
      <rect x={-38} y={-470} width={76} height={110} fill={BRICK2} />
      <rect x={-46} y={-480} width={92} height={18} fill={dk(BRICK2, 0.2)} />
      <rect x={-210} y={-130} width={420} height={130} fill={BRICK2} />
      {Array.from({length: 6}, (_, r) => Array.from({length: 8}, (_, c) => <rect key={r + '-' + c} x={-206 + c * 52 + (r % 2) * 26 - (r % 2 && c === 7 ? 0 : 0)} y={-126 + r * 21} width={48} height={18} fill={mix(BRICK, BRICK2, rnd('ob' + r + c) * 0.6)} />))}
      <path d={dome} fill={MORTAR} />
      <g clipPath={`url(#${id}d)`}>
        {Array.from({length: 14}, (_, r) => Array.from({length: 9}, (_, c) => <rect key={r + '-' + c} x={-212 + c * 50 + (r % 2) * 25} y={-398 + r * 20} width={46} height={17} rx={2} fill={mix(BRICK, '#a65a3e', rnd('od' + r + c) * 0.7)} />))}
        <path d="M60,-400 Q190,-400 190,-260 L190,-130 L110,-130 Z" fill="#000" opacity={0.25} />
        <path d="M-170,-300 Q-150,-380 -40,-392" stroke="#fff" strokeOpacity={0.12} strokeWidth={14} fill="none" />
      </g>
      {/* arch of the mouth */}
      <path d="M-104,-130 L-104,-214 Q-104,-300 0,-300 Q104,-300 104,-214 L104,-130" fill="none" stroke="#5a2618" strokeWidth={22} />
      <path d={mouth} fill="#140a06" />
      <g clipPath={`url(#${id}m)`}>
        <rect x={-90} y={-290} width={180} height={160} fill={`url(#${id}f)`} opacity={fire} />
        {fire > 0 ? [-50, -18, 16, 48].map((dx, k) => <path key={k} d={`M${dx - 18},-138 Q${dx - 14},${-170 - 30 * fl(k)} ${dx},${-186 - 40 * fl(k)} Q${dx + 14},${-170 - 30 * fl(k)} ${dx + 18},-138 Z`} fill={mix('#ffb347', '#fff3c4', hot)} opacity={0.85 * fire} />) : null}
        {children}
        {Array.from({length: courses}, (_, r) => Array.from({length: 5}, (_, c) => <rect key={r + '-' + c} x={-100 + c * 44 + (r % 2) * 22} y={-156 - r * 19} width={41} height={17} fill={mix(BRICK, '#a65a3e', rnd('bk' + r + c) * 0.7)} stroke={MORTAR} strokeWidth={2} />))}
      </g>
      <rect x={-120} y={-138} width={240} height={12} fill="#3a1d12" />
      {label ? <>
        <rect x={-label.length * ls * 0.3 - 20} y={-368} width={label.length * ls * 0.6 + 40} height={ls * 1.3} rx={6} fill="#2a1d10" stroke={BRASS} strokeWidth={3} />
        <text x={0} y={-368 + ls} fontFamily={mono} fontSize={ls} fontWeight={700} fill="#f3d48e" textAnchor="middle">{label}</text>
      </> : null}
    </g>
  );
};

/** A long wooden peel. Blade centre at (x, y); the handle trails back by len. */
export const Peel: React.FC<{x: number; y: number; len?: number; rot?: number; children?: React.ReactNode}> = ({x, y, len = 900, rot = 0, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-len} y={-7} width={len - 100} height={14} rx={7} fill="#b88a55" />
    <rect x={-len} y={-7} width={len - 100} height={4} rx={2} fill="#fff" opacity={0.2} />
    <path d="M-120,-4 L-100,-6 L130,-14 Q150,-12 150,0 Q150,12 130,14 L-100,6 L-120,4 Z" fill="#c99a62" />
    <path d="M-100,-6 L130,-14 Q150,-12 150,-6 L-100,-2 Z" fill="#fff" opacity={0.18} />
    {children}
  </g>
);

/** An open book on a lectern; the lectern's foot at (x, y). lines are ink lines on the right page. */
export const BookStand: React.FC<{x: number; y: number; s?: number; open?: number; label?: string; ls?: number; o?: number; lit?: number}> = ({x, y, s = 1, open = 1, label, ls = 32, o = 1, lit = 0}) => {
  const a = open; // 0 closed, 1 open
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={110} ry={9} fill="#000" opacity={0.35} />
      <path d="M-100,0 L-60,-24 L60,-24 L100,0 Z" fill={WOOD3} />
      <rect x={-16} y={-300} width={32} height={278} fill={WOOD2} />
      <rect x={-16} y={-300} width={8} height={278} fill="#fff" opacity={0.1} />
      <g transform="translate(0,-318) rotate(-14)">
        <rect x={-150} y={-6} width={300} height={22} rx={4} fill={WOOD} />
        {/* book */}
        <path d={`M-140,-6 L${lerp(-10, -140, a)},${lerp(-30, -34, a)} L0,-14 Z`} fill={dk(PAPER, 0.05)} />
        <path d={`M-136,-8 Q-70,${-40 * a - 4} -2,-16 L-2,-8 Z`} fill={mix(PAPER, LAMP, lit * 0.4)} opacity={a} />
        <path d={`M136,-8 Q70,${-40 * a - 4} 2,-16 L2,-8 Z`} fill={mix(PAPER, LAMP, lit * 0.4)} opacity={a} />
        {a < 0.98 ? <path d={`M-140,-6 L140,-6 L140,${-6 - 26 * (1 - a)} L-140,${-6 - 26 * (1 - a)} Z`} fill="#7a2f22" opacity={1 - a} /> : null}
        {Array.from({length: 4}, (_, i) => <line key={i} x1={20} x2={118} y1={-16 - i * 6 - (1 - Math.abs(i - 1.5) / 3) * 6} y2={-12 - i * 6} stroke={INK2} strokeWidth={2} opacity={a * 0.7} />)}
      </g>
      {label ? <>
        <rect x={-label.length * ls * 0.3 - 16} y={-210} width={label.length * ls * 0.6 + 32} height={ls * 1.25} rx={5} fill="#1b1410" stroke={BRASS} strokeWidth={2.5} />
        <text x={0} y={-210 + ls * 0.95} fontFamily={mono} fontSize={ls} fontWeight={700} fill="#f3e6c8" textAnchor="middle">{label}</text>
      </> : null}
    </g>
  );
};

/** The order book, close up: two pages. rows are drawn on the right page as ink lines (mono). */
export type BookRow = {t: string; ink?: number; tick?: number; c?: string; o?: number};
export const OrderBook: React.FC<{x: number; y: number; w?: number; h?: number; rows: BookRow[]; left?: string[]; title?: string; s?: number; o?: number; rot?: number; rowX?: number; children?: React.ReactNode}> = ({x, y, w = 980, h = 520, rows, left = [], title = 'Cargo.lock', s = 30, o = 1, rot = 0, rowX = 112, children}) => {
  const id = useUid();
  const pw = w / 2;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'l'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8dec6" /><stop offset="0.85" stopColor={PAPER} /><stop offset="1" stopColor="#cfc3a4" /></linearGradient>
        <linearGradient id={id + 'r'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cfc3a4" /><stop offset="0.15" stopColor={PAPER} /><stop offset="1" stopColor="#e8dec6" /></linearGradient>
      </defs>
      <rect x={-14} y={-10} width={w + 28} height={h + 26} rx={14} fill="#6b2a20" />
      <rect x={-14} y={h + 4} width={w + 28} height={12} rx={6} fill="#000" opacity={0.3} />
      <path d={`M0,8 Q${pw / 2},-6 ${pw},10 L${pw},${h} Q${pw / 2},${h - 14} 0,${h} Z`} fill={`url(#${id}l)`} />
      <path d={`M${pw},10 Q${pw * 1.5},-6 ${w},8 L${w},${h} Q${pw * 1.5},${h - 14} ${pw},${h} Z`} fill={`url(#${id}r)`} />
      {Array.from({length: Math.floor((h - 90) / (s * 1.55))}, (_, i) => <g key={i}>
        <line x1={34} x2={pw - 26} y1={90 + (i + 1) * s * 1.55} y2={90 + (i + 1) * s * 1.55} stroke="#b9c7d6" strokeWidth={1.5} opacity={0.7} />
        <line x1={pw + 26} x2={w - 34} y1={90 + (i + 1) * s * 1.55} y2={90 + (i + 1) * s * 1.55} stroke="#b9c7d6" strokeWidth={1.5} opacity={0.7} />
      </g>)}
      <line x1={pw + rowX - 16} x2={pw + rowX - 16} y1={24} y2={h - 10} stroke="#d99a9a" strokeWidth={2} opacity={0.8} />
      <text x={pw / 2} y={66} fontFamily={mono} fontSize={30} fontWeight={700} fill={INK2} textAnchor="middle">{title}</text>
      {left.map((t, i) => <text key={i} x={40} y={90 + (i + 1) * s * 1.55 - 9} fontFamily={mono} fontSize={s * 0.82} fontWeight={500} fill={INK2} opacity={0.55}>{t}</text>)}
      {rows.map((r, i) => {
        const yy = 90 + (i + 1) * s * 1.55 - 9;
        return <g key={i} opacity={r.o ?? 1}>
          {(r.ink ?? 1) > 0 ? <text x={pw + rowX} y={yy} fontFamily={mono} fontSize={s} fontWeight={700} fill={r.c ?? '#1f2a44'} opacity={r.ink ?? 1}>{r.t}</text> : null}
          {(r.tick ?? 0) > 0 ? <path d={`M${pw + rowX - 66},${yy - 14} l12,14 l24,-30`} stroke="#2f7a4a" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="80" strokeDashoffset={80 * (1 - (r.tick ?? 0))} /> : null}
        </g>;
      })}
      {children}
    </g>
  );
};

/** A sack, centre of its base at (x, y); about 200 x 270. */
export const Sack: React.FC<{x: number; y: number; s?: number; label?: string; color?: string; o?: number; rot?: number; ls?: number}> = ({x, y, s = 1, label, color = SACK, o = 1, rot = 0, ls = 48}) => {
  const id = useUid();
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={lt(color, 0.12)} /><stop offset="0.55" stopColor={color} /><stop offset="1" stopColor={dk(color, 0.3)} /></linearGradient></defs>
      <ellipse cx={0} cy={2} rx={104} ry={12} fill="#000" opacity={0.35} />
      <path d="M-96,0 C-112,-70 -104,-160 -58,-206 L-34,-222 L34,-222 L58,-206 C104,-160 112,-70 96,0 C40,10 -40,10 -96,0 Z" fill={`url(#${id})`} />
      <path d="M-34,-222 C-50,-246 -40,-270 -20,-262 Q0,-276 18,-262 C40,-272 52,-248 34,-222 Z" fill={lt(color, 0.05)} />
      <path d="M-40,-224 Q0,-212 40,-224" stroke={dk(color, 0.45)} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-70,-150 Q-60,-80 -74,-20 M60,-170 Q78,-100 66,-24 M-20,-190 Q-8,-170 -14,-150" stroke={dk(color, 0.25)} strokeWidth={3} fill="none" opacity={0.7} />
      {label ? <text x={0} y={-82} fontFamily={mono} fontSize={ls} fontWeight={700} fill="#5a3218" textAnchor="middle" opacity={0.85}>{label}</text> : null}
    </g>
  );
};

/** A spike (a nail on a wooden block) with paper slips on it. */
export const Spike: React.FC<{x: number; y: number; slips?: {t: string; p: number}[]; s?: number; ss?: number}> = ({x, y, slips = [], s = 1, ss = 24}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-46} y={-26} width={92} height={26} rx={4} fill={WOOD2} />
    <rect x={-46} y={-26} width={92} height={6} rx={3} fill="#fff" opacity={0.15} />
    <line x1={0} y1={-26} x2={0} y2={-150} stroke={STEEL} strokeWidth={5} />
    {slips.map((sl, i) => {
      if (sl.p <= 0) return null;
      const w = sl.t.length * ss * 0.6 + 30, yy = lerp(-260, -50 - i * 30, smooth(sl.p));
      return <g key={i} transform={`translate(0,${yy}) rotate(${(i % 2 ? 4 : -3) * sl.p})`}>
        <rect x={-w / 2} y={-30} width={w} height={44} fill={PAPER} stroke="#b9ab88" strokeWidth={2} />
        <text x={0} y={0} fontFamily={mono} fontSize={ss} fontWeight={700} fill={INK} textAnchor="middle">{sl.t}</text>
      </g>;
    })}
    <circle cx={0} cy={-150} r={4} fill={STEEL} />
  </g>
);

/** A wall shelf: a plank on two brackets, left end at (x, y), w long. */
export const Shelf: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={22} rx={3} fill={WOOD} />
    <rect x={x} y={y} width={w} height={5} fill="#fff" opacity={0.18} />
    {[x + 40, x + w - 64].map((bx, i) => <path key={i} d={`M${bx},${y + 22} l24,0 l0,10 l-14,50 l-10,0 Z`} fill={WOOD3} />)}
  </g>
);

/** A cooling rack, side on: feet at y, shelves at the given heights above it. */
export const Rack: React.FC<{x: number; y: number; w: number; shelves: number[]; o?: number}> = ({x, y, w, shelves, o = 1}) => {
  const hmax = Math.max(...shelves) + 60;
  return (
    <g opacity={o}>
      {[x, x + w].map((px, i) => <rect key={i} x={px - 8} y={y - hmax} width={16} height={hmax} rx={5} fill="#5c6470" />)}
      {[x, x + w].map((px, i) => <rect key={'h' + i} x={px - 8} y={y - hmax} width={5} height={hmax} fill="#fff" opacity={0.15} />)}
      {shelves.map((h, i) => <g key={i}>
        <rect x={x - 6} y={y - h} width={w + 12} height={10} rx={4} fill="#7b8592" />
        {Array.from({length: Math.floor(w / 26)}, (_, k) => <line key={k} x1={x + 13 + k * 26} x2={x + 13 + k * 26} y1={y - h} y2={y - h + 10} stroke="#3c434d" strokeWidth={2} />)}
      </g>)}
      <rect x={x - 30} y={y - 6} width={60} height={8} rx={4} fill="#3c434d" /><rect x={x + w - 30} y={y - 6} width={60} height={8} rx={4} fill="#3c434d" />
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the long room
export type RoomBench = {x: number; name?: string; o?: number; lamp?: number; lampLen?: number; lit?: number; dy?: number; w?: number};
export const FLOOR_Y = 900, CEIL_Y = 250, ROOM_W = 3000;
/** The bakery's long room, side on, in world units (0..3000 wide, floor at 900). */
export const Room: React.FC<{
  benches?: RoomBench[]; oven?: {x: number; label?: string; fire?: number; o?: number; hot?: number}; oven2?: {x: number; bricked?: number; o?: number; fire?: number};
  book?: {x: number; open?: number; label?: string; o?: number; lit?: number}; book2?: {x: number; open?: number; o?: number; dx?: number};
  wall?: number /* courses of the dividing wall left, 0..1 */; wallX?: number; roofs?: number /* 1 = two roofs, 0 = one */; light?: number; f?: number;
  shelf?: {x: number; w: number; o?: number}; exterior?: boolean; children?: React.ReactNode; under?: React.ReactNode; ls?: number;
}> = ({benches = [], oven, oven2, book, book2, wall = 0, wallX = 1500, roofs = 0, light = 1, f = 0, shelf, exterior = true, children, under, ls = 40}) => {
  const id = useUid();
  const wallCourses = Math.round(wall * 16);
  return (
    <g>
      <defs>
        <linearGradient id={id + 'w'} x1="0" y1={CEIL_Y} x2="0" y2={FLOOR_Y} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mix('#1f1a17', WALL2, light)} /><stop offset="1" stopColor={mix('#191512', WALL, light)} /></linearGradient>
      </defs>
      {exterior ? <>
        {/* roofs: two gables, or one long roof */}
        <path d={`M-40,${CEIL_Y} L${ROOM_W / 4},${CEIL_Y - 170} L${ROOM_W / 2},${CEIL_Y} Z`} fill="#4b2a22" opacity={roofs} />
        <path d={`M${ROOM_W / 2},${CEIL_Y} L${ROOM_W * 3 / 4},${CEIL_Y - 170} L${ROOM_W + 40},${CEIL_Y} Z`} fill="#4b2a22" opacity={roofs} />
        <path d={`M-40,${CEIL_Y} L120,${CEIL_Y - 170} L${ROOM_W - 120},${CEIL_Y - 170} L${ROOM_W + 40},${CEIL_Y} Z`} fill="#4b2a22" opacity={1 - roofs} />
        {Array.from({length: 7}, (_, i) => <line key={i} x1={-20} x2={ROOM_W + 20} y1={CEIL_Y - 20 - i * 22} y2={CEIL_Y - 20 - i * 22} stroke="#2e1814" strokeWidth={3} opacity={(1 - roofs) * 0.6} />)}
        <rect x={-40} y={CEIL_Y - 14} width={ROOM_W + 80} height={18} fill="#2b1813" />
      </> : null}
      <rect x={0} y={CEIL_Y} width={ROOM_W} height={FLOOR_Y - CEIL_Y} fill={`url(#${id}w)`} />
      {/* exposed brick low on the back wall, plaster above */}
      {Array.from({length: 7}, (_, r) => Array.from({length: 46}, (_, c) => <rect key={r + '-' + c} x={c * 66 + (r % 2) * 33 - 20} y={FLOOR_Y - 26 - r * 26} width={62} height={22} fill={mix(BRICK2, '#4a2219', rnd('rb' + r + c))} opacity={0.5 * light} />))}
      {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 340 + 120} y={CEIL_Y} width={26} height={FLOOR_Y - CEIL_Y} fill="#000" opacity={0.07} />)}
      {/* ceiling beams */}
      <rect x={0} y={CEIL_Y} width={ROOM_W} height={26} fill={WOOD3} />
      {Array.from({length: 10}, (_, i) => <rect key={i} x={i * 300 + 40} y={CEIL_Y + 20} width={40} height={22} fill={WOOD3} />)}
      {/* floor */}
      <rect x={-200} y={FLOOR_Y} width={ROOM_W + 400} height={260} fill={FLOOR} />
      {Array.from({length: 40}, (_, i) => <line key={i} x1={i * 82 - 200} x2={i * 82 - 280} y1={FLOOR_Y} y2={FLOOR_Y + 260} stroke="#000" strokeOpacity={0.18} strokeWidth={3} />)}
      <rect x={-200} y={FLOOR_Y} width={ROOM_W + 400} height={8} fill="#000" opacity={0.3} />
      {/* end walls */}
      <rect x={-30} y={CEIL_Y} width={30} height={FLOOR_Y - CEIL_Y} fill="#1a1411" />
      <rect x={ROOM_W} y={CEIL_Y} width={30} height={FLOOR_Y - CEIL_Y} fill="#1a1411" />
      {under}
      {shelf ? <g opacity={shelf.o ?? 1}><Shelf x={shelf.x} y={560} w={shelf.w} /></g> : null}
      {oven2 ? <Oven x={oven2.x} y={FLOOR_Y} fire={oven2.fire ?? 1} bricked={oven2.bricked ?? 0} f={f} o={oven2.o ?? 1} s={0.92} /> : null}
      {oven ? <Oven x={oven.x} y={FLOOR_Y} fire={oven.fire ?? 1} label={oven.label} ls={ls} f={f} o={oven.o ?? 1} hot={oven.hot ?? 0} s={0.92} /> : null}
      {book2 ? <BookStand x={book2.x + (book2.dx ?? 0)} y={FLOOR_Y} open={book2.open ?? 1} o={book2.o ?? 1} /> : null}
      {book ? <BookStand x={book.x} y={FLOOR_Y} open={book.open ?? 1} label={book.label} ls={ls * 0.85} o={book.o ?? 1} lit={book.lit ?? 0} /> : null}
      {benches.map((b, i) => <g key={i}>
        {b.lamp !== undefined ? <Lamp x={b.x} top={CEIL_Y + 26} len={(b.lampLen ?? 250) * b.lamp} lit={b.lit ?? 0} name={b.name} ns={ls * 0.85} beam={FLOOR_Y - 240 - CEIL_Y - 26 - (b.lampLen ?? 250)} f={f + i * 40} o={b.lamp > 0.02 ? 1 : 0} /> : null}
        <g transform={`translate(0,${b.dy ?? 0})`} opacity={b.o ?? 1}><Bench x={b.x} y={FLOOR_Y} w={b.w ?? 400} name={b.name} ns={ls} light={b.lit ?? 0} /></g>
      </g>)}
      {/* the dividing wall, laid in courses from the floor */}
      {wallCourses > 0 ? <g>
        {Array.from({length: wallCourses}, (_, r) => Array.from({length: 2}, (_, c) => <rect key={r + '-' + c} x={wallX - 40 + c * 40 - (r % 2) * 20 + (r % 2 && c === 0 ? 20 : 0)} y={FLOOR_Y - (r + 1) * ((FLOOR_Y - CEIL_Y) / 16)} width={r % 2 && c === 0 ? 18 : 38} height={(FLOOR_Y - CEIL_Y) / 16 - 3} fill={mix(BRICK, '#a65a3e', rnd('wb' + r + c) * 0.6)} />))}
      </g> : null}
      {children}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- people
type Pt = [number, number];
const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
export type FigProps = {
  x: number; y: number; s?: number; color?: string; hat?: 'toque' | 'cap' | 'hair' | 'bun' | 'none'; hatColor?: string; flip?: boolean; lean?: number; o?: number;
  walk?: number; hl?: Pt; hr?: Pt; apron?: boolean; children?: React.ReactNode; trousers?: string;
};
/** A person as a solid silhouette: hat, coat or apron, hands; no face. Feet at (x, y), 400·s tall. Hands in figure units. */
export const Fig: React.FC<FigProps> = ({x, y, s = 1, color = '#5a6a86', hat = 'hair', hatColor, flip, lean = 0, o = 1, walk, hl, hr, apron, children, trousers = '#23262f'}) => {
  const hc = hatColor ?? (hat === 'toque' ? '#f3efe6' : dk(color, 0.35));
  const sw = walk === undefined ? 0 : Math.sin(walk), bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 5;
  const L: Pt = hl ?? [-70 - sw * 26, -140 + Math.abs(sw) * 10], Rr: Pt = hr ?? [70 + sw * 26, -140 + Math.abs(sw) * 10];
  const sl: Pt = [-54, -268], sr: Pt = [54, -268];
  const arm = (a: Pt, h: Pt, bend: number, c: string) => {
    const e = joint(a, h, 74, 70, bend);
    return <g>
      <path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`} stroke={c} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={h[0]} cy={h[1]} r={14} fill={SKIN} />
    </g>;
  };
  const leg = (hx: number, ph: number, c: string) => {
    const fx = hx + Math.sin(ph * 0.42) * 100;
    return <g><path d={`M${hx},-112 L${(hx + fx) / 2},-58 L${fx},-14`} stroke={c} strokeWidth={30} strokeLinejoin="round" fill="none" />
      <path d={`M${fx - 17},2 q0,-20 18,-20 q10,8 26,10 q8,2 8,10 Z`} fill="#14151a" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={76} ry={9} fill="#000" opacity={0.3} />
      {leg(22, -sw, dk(trousers, 0.25))}{leg(-22, sw, trousers)}
      <g transform={`translate(0,${bob}) rotate(${lean},0,-100)`}>
        <path d="M-28,-294 C-58,-290 -70,-272 -70,-242 L-58,-188 L-74,-86 Q0,-74 74,-86 L58,-188 L70,-242 C70,-272 58,-290 28,-294 Z" fill={color} />
        <path d="M10,-294 L28,-294 C58,-290 70,-272 70,-242 L58,-188 L74,-86 Q44,-79 14,-78 Z" fill="#000" opacity={0.17} />
        {apron ? <><path d="M-46,-250 L46,-250 L52,-90 Q0,-82 -52,-90 Z" fill="#ece5d4" /><path d="M-46,-250 L46,-250 L46,-240 L-46,-240 Z" fill="#cfc6b0" /><path d="M-30,-290 L-40,-250 M30,-290 L40,-250" stroke="#ece5d4" strokeWidth={6} /></> : null}
        <path d="M-13,-320 L13,-320 L16,-288 L-16,-288 Z" fill={dk(SKIN, 0.22)} />
        <ellipse cx={0} cy={-336} rx={28} ry={34} fill={SKIN} />
        <path d="M8,-368 A28,34 0 0 1 8,-303 Q20,-336 8,-368 Z" fill="#000" opacity={0.12} />
        {hat === 'toque' ? <g><path d="M-30,-356 L-32,-392 C-58,-396 -56,-440 -26,-432 C-20,-462 22,-462 26,-432 C56,-440 58,-396 32,-392 L30,-356 Z" fill={hc} /><path d="M-31,-372 L31,-372 L30,-356 L-30,-356 Z" fill="#d6d0c2" /></g> : null}
        {hat === 'cap' ? <g><path d="M-32,-350 C-34,-392 34,-392 32,-350 Z" fill={hc} /><path d="M-6,-352 L50,-348 Q48,-338 -4,-340 Z" fill={dk(hc, 0.2)} /></g> : null}
        {hat === 'hair' ? <path d="M-31,-334 C-34,-380 34,-380 31,-334 C24,-354 -8,-360 -31,-334 Z" fill={hc} /> : null}
        {hat === 'bun' ? <g><circle cx={0} cy={-380} r={16} fill={hc} /><path d="M-31,-334 C-34,-378 34,-378 31,-334 C24,-356 -8,-360 -31,-334 Z" fill={hc} /></g> : null}
        {arm(sl, L, 1, lt(color, 0.04))}
        {arm(sr, Rr, -1, dk(color, 0.14))}
        {children}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- small things
/** A steel bench scraper, blade edge at (x, y). */
export const Scraper: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={-120} width={160} height={120} rx={4} fill={STEEL} />
    <rect x={-80} y={-120} width={50} height={120} fill="#fff" opacity={0.25} />
    <rect x={-86} y={-160} width={172} height={46} rx={14} fill={WOOD} />
    <rect x={-86} y={-160} width={172} height={10} rx={5} fill="#fff" opacity={0.2} />
  </g>
);

/** A cane proving basket, seen from the side; upside-down when flip = 1. */
export const Basket: React.FC<{x: number; y: number; s?: number; flip?: number; o?: number}> = ({x, y, s = 1, flip = 0, o = 1}) => {
  const sy = Math.cos(flip * Math.PI);
  return (
    <g transform={`translate(${x},${y}) scale(${s},${s * sy})`} opacity={o}>
      <path d="M-140,-110 L140,-110 L110,0 L-110,0 Z" fill="#b7894f" />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-136 + i * 2},${-96 + i * 17} L${136 - i * 2},${-96 + i * 17}`} stroke="#8a6236" strokeWidth={6} />)}
      <rect x={-148} y={-120} width={296} height={14} rx={7} fill="#9c7040" />
    </g>
  );
};

/** A glass jar of sourdough starter with a cloth over its mouth. */
export const Jar: React.FC<{x: number; y: number; s?: number; label?: string; o?: number; f?: number}> = ({x, y, s = 1, label, o = 1, f = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={3} rx={80} ry={10} fill="#000" opacity={0.35} />
    <path d="M-70,-10 Q-74,-160 -56,-196 L56,-196 Q74,-160 70,-10 Q70,0 56,0 L-56,0 Q-70,0 -70,-10 Z" fill="#cfe0e6" opacity={0.22} stroke="#dbe8ee" strokeWidth={3} />
    <path d="M-64,-8 Q-66,-110 -60,-128 Q-30,-140 0,-130 Q30,-122 60,-132 Q66,-110 64,-8 Q60,-4 54,-4 L-54,-4 Q-60,-4 -64,-8 Z" fill="#efe2c2" />
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={-50 + 100 * rnd('jb' + i)} cy={-16 - 104 * rnd('jc' + i)} r={2 + 4 * rnd('jd' + i)} fill="none" stroke="#cdbb92" strokeWidth={2} />)}
    <path d="M-50,-180 Q-60,-120 -54,-20" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-66,-196 Q-70,-226 0,-232 Q70,-226 66,-196 L76,-176 Q0,-160 -76,-176 Z" fill="#c9b9a0" />
    <path d="M-66,-196 L66,-196" stroke="#7a5a3a" strokeWidth={6} />
    {label ? <><rect x={-label.length * 14 - 16} y={-108} width={label.length * 28 + 32} height={48} rx={6} fill={PAPER} stroke="#b9ab88" strokeWidth={2} />
      <text x={0} y={-74} fontFamily={mono} fontSize={34} fontWeight={700} fill={INK} textAnchor="middle">{label}</text></> : null}
  </g>
);

/** A bell-shaped glass dome. */
export const Dome: React.FC<{x: number; y: number; w?: number; h?: number; o?: number}> = ({x, y, w = 280, h = 200, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <path d={`M${-w / 2},0 L${-w / 2},${-h * 0.5} Q${-w / 2},${-h} 0,${-h} Q${w / 2},${-h} ${w / 2},${-h * 0.5} L${w / 2},0 Z`} fill="#bcd3de" opacity={0.18} stroke="#dbe8ee" strokeWidth={3} />
    <path d={`M${-w / 2 + 20},${-h * 0.3} Q${-w / 2 + 22},${-h * 0.86} ${-w * 0.1},${-h * 0.94}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={-h - 14} r={14} fill="#dbe8ee" opacity={0.7} />
  </g>
);

/** A paper bag with a folded top and a label. */
export const Bag: React.FC<{x: number; y: number; s?: number; name: string; ver: string; o?: number}> = ({x, y, s = 1, name, ver, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={3} rx={100} ry={10} fill="#000" opacity={0.3} />
    <path d="M-90,0 L-96,-230 L96,-230 L90,0 Z" fill="#c9a46c" />
    <path d="M40,0 L46,-230 L96,-230 L90,0 Z" fill="#000" opacity={0.12} />
    <path d="M-96,-230 L-90,-262 L90,-262 L96,-230 Z" fill="#b58f58" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-90 + i * 22},-262 l11,-10 l11,10`} fill="#b58f58" />)}
    <rect x={-80} y={-170} width={160} height={92} rx={4} fill={PAPER} stroke="#8a7550" strokeWidth={2} />
    <text x={0} y={-130} fontFamily={mono} fontSize={28} fontWeight={700} fill={INK} textAnchor="middle">{name}</text>
    <text x={0} y={-94} fontFamily={mono} fontSize={26} fontWeight={700} fill="#9a5a14" textAnchor="middle">{ver}</text>
  </g>
);

/** A brown-paper parcel; open 0..1 folds its flaps back. */
export const Parcel: React.FC<{x: number; y: number; s?: number; label?: string; open?: number; o?: number}> = ({x, y, s = 1, label, open = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={190} ry={14} fill="#000" opacity={0.35} />
    <path d="M-170,0 L-170,-180 L170,-180 L170,0 Z" fill="#a9824f" />
    <path d="M60,0 L60,-180 L170,-180 L170,0 Z" fill="#000" opacity={0.12} />
    {open < 0.5 ? <>
      <path d={`M-170,-180 L170,-180 L170,${-180 - 30 * (1 - open * 2)} L-170,${-180 - 30 * (1 - open * 2)} Z`} fill="#b99260" />
      <line x1={0} y1={-210} x2={0} y2={0} stroke="#e6dcc0" strokeWidth={6} opacity={1 - open * 2} />
      <line x1={-170} y1={-96} x2={170} y2={-96} stroke="#e6dcc0" strokeWidth={6} opacity={1 - open * 2} />
    </> : <>
      <path d={`M-170,-180 L-${170 + 90 * (open - 0.5) * 2},-${180 + 60 * (open - 0.5) * 2} L-60,-${180 + 60 * (open - 0.5) * 2} L-10,-180 Z`} fill="#b99260" />
      <path d={`M170,-180 L${170 + 90 * (open - 0.5) * 2},-${180 + 60 * (open - 0.5) * 2} L60,-${180 + 60 * (open - 0.5) * 2} L10,-180 Z`} fill="#b99260" />
    </>}
    {label ? <><rect x={-label.length * 15 - 18} y={-150} width={label.length * 30 + 36} height={50} rx={5} fill={PAPER} stroke="#8a7550" strokeWidth={2} />
      <text x={0} y={-113} fontFamily={mono} fontSize={34} fontWeight={700} fill={INK} textAnchor="middle">{label}</text></> : null}
  </g>
);

/** A small bowl of something, for the recipe's ingredients. */
export const Bowl: React.FC<{x: number; y: number; s?: number; fill?: string; o?: number}> = ({x, y, s = 1, fill = FLOUR, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={3} rx={64} ry={8} fill="#000" opacity={0.3} />
    <path d="M-64,-50 Q-60,0 0,0 Q60,0 64,-50 Z" fill="#d8d2c4" />
    <path d="M30,-50 Q60,-50 64,-50 Q60,0 0,0 Q40,-6 30,-50 Z" fill="#000" opacity={0.12} />
    <ellipse cx={0} cy={-50} rx={64} ry={14} fill="#bdb6a6" />
    <ellipse cx={0} cy={-52} rx={56} ry={10} fill={fill} />
  </g>
);

/** A recipe card. */
export const Recipe: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; lines?: string[]; blank?: boolean}> = ({x, y, s = 1, rot = 0, o = 1, lines = ['flour', 'water', 'salt', 'bake hot'], blank}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-150} width={240} height={170} rx={6} fill={PAPER} stroke="#b9ab88" strokeWidth={2} />
    {blank ? null : <>
      <text x={-96} y={-108} fontFamily={FONT} fontSize={26} fontWeight={800} fill={INK}>recipe</text>
      {lines.map((l, i) => <g key={i}><circle cx={-92} cy={-80 + i * 26} r={4} fill={INK2} /><text x={-80} y={-72 + i * 26} fontFamily={FONT} fontSize={22} fontWeight={600} fill={INK2}>{l}</text></g>)}
    </>}
  </g>
);

/** A row of wall cupboards. doors[i] 0 closed .. 1 open; inside[i] is drawn behind the door. */
export const Cupboards: React.FC<{x: number; y: number; names: string[]; doors: number[]; inside?: React.ReactNode[]; w?: number; h?: number; gap?: number; hang?: number[]; lit?: number[]; tags?: (string | undefined)[]}> = ({x, y, names, doors, inside = [], w = 300, h = 250, gap = 34, hang = [], lit = [], tags = []}) => (
  <g>
    {names.map((n, i) => {
      const cx = x + i * (w + gap), hg = hang[i] ?? 1, d = doors[i] ?? 0;
      if (hg <= 0) return null;
      const dy = (1 - smooth(hg)) * -140;
      const l = lit[i] ?? 0;
      return (
        <g key={i} transform={`translate(0,${dy})`} opacity={Math.min(1, hg * 2)}>
          <rect x={cx + 6} y={y + 10} width={w} height={h} rx={6} fill="#000" opacity={0.35} />
          <rect x={cx} y={y} width={w} height={h} rx={6} fill={WOOD3} />
          <rect x={cx + 14} y={y + 14} width={w - 28} height={h - 28} fill="#1a1310" />
          <rect x={cx + 14} y={y + h * 0.62} width={w - 28} height={8} fill={WOOD2} />
          <rect x={cx + 14} y={y + 14} width={w - 28} height={h - 28} fill={LAMP} opacity={0.12 * l} />
          {inside[i]}
          {/* the door, hinged on its left edge, swings open towards the viewer */}
          <g transform={`translate(${cx + 10},0) scale(${Math.cos(smooth(d) * Math.PI * 0.47)},1) translate(${-cx - 10},0)`}>
            <rect x={cx + 10} y={y + 8} width={w - 20} height={h - 16} rx={4} fill={Math.cos(smooth(d) * Math.PI * 0.47) > 0 ? '#6e4a2c' : '#4a301c'} />
            <rect x={cx + 28} y={y + 26} width={w - 56} height={h - 52} rx={3} fill="none" stroke={WOOD3} strokeWidth={4} />
            {Math.cos(smooth(d) * Math.PI * 0.47) > 0 ? <>
              <text x={cx + w / 2} y={y + h / 2 + 12} fontFamily={mono} fontSize={Math.min(34, (w - 70) / (n.length * 0.6))} fontWeight={700} fill="#f3e6c8" textAnchor="middle">{n}</text>
              <circle cx={cx + w - 36} cy={y + h / 2 + 40} r={7} fill={BRASS} />
            </> : null}
          </g>
          {tags[i] ? <text x={cx + w / 2} y={y + h + 40} fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.dim} textAnchor="middle" letterSpacing={2}>{tags[i]}</text> : null}
          {d > 0.5 ? <text x={cx + w / 2} y={y - 14} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.dim} textAnchor="middle">{n}</text> : null}
        </g>
      );
    })}
  </g>
);

/** The menu board: a framed blackboard with painted words; paint[i] 0..1 reveals item i left to right. */
export const MenuBoard: React.FC<{x: number; y: number; w?: number; h?: number; items: string[]; paint: number[]; hi?: number[]; title?: string}> = ({x, y, w = 520, h = 520, items, paint, hi = [], title = 'cargo'}) => {
  const id = useUid();
  return (
    <g>
      <defs>{items.map((_, i) => <clipPath key={i} id={id + i}><rect x={x + 60} y={y + 120 + i * 90} width={(w - 120) * clamp01(paint[i] ?? 1)} height={80} /></clipPath>)}</defs>
      <rect x={x + 8} y={y + 12} width={w} height={h} rx={10} fill="#000" opacity={0.35} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill={WOOD2} />
      <rect x={x + 22} y={y + 22} width={w - 44} height={h - 44} rx={4} fill="#1e2a24" />
      {Array.from({length: 10}, (_, i) => <path key={i} d={`M${x + 40 + rnd('mb' + i) * (w - 120)},${y + 40 + rnd('mc' + i) * (h - 80)} l${40 + 60 * rnd('md' + i)},${-6 + 12 * rnd('me' + i)}`} stroke="#fff" strokeOpacity={0.05} strokeWidth={10} strokeLinecap="round" />)}
      <text x={x + w / 2} y={y + 90} fontFamily={FONT} fontSize={44} fontWeight={800} fill="#e8d48a" textAnchor="middle" letterSpacing={3}>{title}</text>
      <line x1={x + 80} x2={x + w - 80} y1={y + 110} y2={y + 110} stroke="#e8d48a" strokeOpacity={0.5} strokeWidth={3} />
      {items.map((t, i) => (
        <g key={i} clipPath={`url(#${id}${i})`}>
          <rect x={x + 50} y={y + 128 + i * 90} width={w - 100} height={70} rx={8} fill={LAMP} opacity={0.16 * (hi[i] ?? 0)} />
          <text x={x + w / 2} y={y + 180 + i * 90} fontFamily={mono} fontSize={48} fontWeight={700} fill="#f3efe6" textAnchor="middle">{t}</text>
        </g>
      ))}
    </g>
  );
};

/** An order slip, with words on it (HTML-free, for SVG). */
export const Slip: React.FC<{x: number; y: number; w: number; h?: number; rot?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h = 76, rot = 0, o = 1, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-w / 2 + 5} y={-h / 2 + 7} width={w} height={h} fill="#000" opacity={0.3} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={PAPER} />
    <path d={`M${-w / 2},${-h / 2} ${Array.from({length: Math.floor(w / 16)}, (_, i) => `l8,${i % 2 ? -5 : 5}`).join(' ')}`} stroke="#c9bd9e" strokeWidth={2} fill="none" />
    {children}
  </g>
);

/** A small cup, numbered. */
export const Cup: React.FC<{x: number; y: number; n: number; s?: number}> = ({x, y, n, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={3} rx={74} ry={9} fill="#000" opacity={0.3} />
    <path d="M-72,-120 L-58,0 L58,0 L72,-120 Z" fill="#d8d2c4" />
    <path d="M24,-120 L72,-120 L58,0 L20,0 Z" fill="#000" opacity={0.1} />
    <ellipse cx={0} cy={-120} rx={72} ry={14} fill="#b9b2a2" />
    <circle cx={0} cy={-52} r={22} fill="#2a2c31" /><text x={0} y={-42} fontFamily={mono} fontSize={28} fontWeight={700} fill="#f3efe6" textAnchor="middle">{n}</text>
  </g>
);

/** A measuring scoop of flour, handle to the left. fill 0..1 */
export const Scoop: React.FC<{x: number; y: number; s?: number; rot?: number; fill?: number}> = ({x, y, s = 1, rot = 0, fill = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-46} width={100} height={18} rx={9} fill="#b88a55" />
    <path d="M-60,-60 L60,-60 L52,0 L-52,0 Z" fill={STEEL} />
    <path d="M20,-60 L60,-60 L52,0 L16,0 Z" fill="#000" opacity={0.15} />
    {fill > 0 ? <path d={`M-58,-60 Q0,${-60 - 26 * fill} 58,-60 Z`} fill={FLOUR} /> : null}
  </g>
);

/** Concentric knock ripples, p 0..1. */
export const Ripple: React.FC<{x: number; y: number; p: number; c?: string}> = ({x, y, p, c = C.green}) => (
  <g>
    {[0, 0.22, 0.44].map((d, i) => {
      const q = clamp01((p - d) / 0.56);
      if (q <= 0 || q >= 1) return null;
      return <ellipse key={i} cx={x} cy={y} rx={30 + 110 * q} ry={(30 + 110 * q) * 0.55} fill="none" stroke={c} strokeWidth={6 * (1 - q) + 1} opacity={1 - q} />;
    })}
  </g>
);

// ---------------------------------------------------------------------------------------- the shop from the street
/** The bakery's front. day 0 (before dawn) .. 1 (morning); lamp 0..1 inside; door 0..1 open; sign 0 'closed' .. 1 'open'. */
export const Shopfront: React.FC<{day: number; lamp: number; door?: number; sign?: number; title?: React.ReactNode; awning?: React.ReactNode; inside?: React.ReactNode; f?: number}> = ({day, lamp, door = 0, sign = 0, title, awning, inside}) => {
  const id = useUid();
  const sky = mix('#0b1020', '#7fa7c9', day), sky2 = mix('#1a1e36', '#f1d6a8', day);
  const wallC = mix('#3b302a', '#c9b08a', day * 0.75);
  return (
    <g>
      <defs>
        <linearGradient id={id + 's'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky} /><stop offset="1" stopColor={sky2} /></linearGradient>
        <radialGradient id={id + 'l'} cx={930} cy={560} r={520} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={LAMP} stopOpacity={0.95 * lamp} /><stop offset="0.6" stopColor="#ffb35a" stopOpacity={0.55 * lamp} /><stop offset="1" stopColor="#5a3418" stopOpacity={0.4 * lamp} /></radialGradient>
        <linearGradient id={id + 'p'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={LAMP} stopOpacity={0.45 * lamp * (1 - day * 0.6)} /><stop offset="1" stopColor={LAMP} stopOpacity={0} /></linearGradient>
        <clipPath id={id + 'g'}><rect x={560} y={400} width={760} height={430} /></clipPath>
      </defs>
      <rect x={-400} y={-300} width={2800} height={1600} fill={`url(#${id}s)`} />
      {day < 0.5 ? Array.from({length: 40}, (_, i) => <circle key={i} cx={1920 * rnd('st' + i)} cy={30 + 220 * rnd('su' + i)} r={1.4 + rnd('sv' + i) * 1.6} fill="#fff" opacity={(0.7 - day * 1.4) * (0.4 + 0.6 * rnd('sw' + i))} />) : null}
      {/* neighbours */}
      <path d="M-100,1000 L-100,300 L260,200 L360,300 L360,1000 Z" fill={mix('#1b1b24', '#8c7a66', day * 0.7)} />
      <path d="M1680,1000 L1680,260 L1860,170 L2040,260 L2040,1000 Z" fill={mix('#1d1c26', '#93806a', day * 0.7)} />
      {[[40, 420], [200, 420], [1740, 380], [1900, 380]].map(([wx, wy], i) => <rect key={i} x={wx} y={wy} width={90} height={130} fill={mix('#0d0f18', '#9fb7cc', day)} stroke="#000" strokeOpacity={0.3} strokeWidth={6} />)}
      {/* the bakery */}
      <rect x={400} y={170} width={1240} height={830} fill={wallC} />
      <path d="M380,180 L1020,40 L1660,180 Z" fill={mix('#2a1915', '#7a3e2e', day)} />
      {Array.from({length: 12}, (_, r) => Array.from({length: 20}, (_, c) => <rect key={r + '-' + c} x={404 + c * 62 + (r % 2) * 31} y={180 + r * 30} width={58} height={26} fill={mix(dk(BRICK2, 0.45), BRICK, day * 0.8)} opacity={0.55} />))}
      {/* window */}
      <rect x={540} y={380} width={800} height={470} fill="#2a1d14" />
      <rect x={560} y={400} width={760} height={430} fill={mix('#0d0c10', '#3d4a57', day * 0.6)} />
      <g clipPath={`url(#${id}g)`}>
        {inside}
        <rect x={560} y={400} width={760} height={430} fill={`url(#${id}l)`} style={{mixBlendMode: 'screen'}} />
        <path d="M600,400 L760,400 L560,700 L560,520 Z" fill="#fff" opacity={0.06 + 0.06 * day} />
      </g>
      <line x1={940} y1={400} x2={940} y2={830} stroke="#2a1d14" strokeWidth={14} />
      {title}
      {/* door */}
      <rect x={1380} y={430} width={220} height={420} fill="#2a1d14" />
      <rect x={1392} y={442} width={196} height={408} fill={mix('#120e0c', '#ffcf86', lamp * 0.5 * (door > 0 ? 1 : 0.4))} />
      <g transform={`translate(1392,0) scale(${Math.cos(smooth(door) * Math.PI * 0.6)},1) translate(-1392,0)`}>
        <rect x={1392} y={442} width={196} height={408} fill={mix('#3d2518', '#7a3e2a', day)} />
        <rect x={1416} y={466} width={148} height={170} fill={mix('#0d0c10', '#ffcf86', lamp * 0.6)} opacity={0.9} />
        <rect x={1416} y={670} width={148} height={150} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={5} />
        <circle cx={1566} cy={660} r={9} fill={BRASS} />
        {/* the hanging sign turns about its vertical axis */}
        <line x1={1460} y1={480} x2={1490} y2={512} stroke="#d8cfb8" strokeWidth={3} /><line x1={1520} y1={480} x2={1490} y2={512} stroke="#d8cfb8" strokeWidth={3} />
        <g transform={`translate(1490,0) scale(${Math.cos(sign * Math.PI)},1) translate(-1490,0)`}>
          <rect x={1420} y={512} width={140} height={58} rx={6} fill={Math.cos(sign * Math.PI) > 0 ? '#5a2a22' : '#2f5a3e'} stroke="#e8dcc0" strokeWidth={3} />
          <text x={1490} y={552} fontFamily={FONT} fontSize={30} fontWeight={800} fill="#f3efe6" textAnchor="middle" transform={Math.cos(sign * Math.PI) > 0 ? undefined : 'translate(2980,0) scale(-1,1)'}>{Math.cos(sign * Math.PI) > 0 ? 'CLOSED' : 'OPEN'}</text>
        </g>
      </g>
      {/* awning */}
      <path d="M500,300 L1360,300 L1400,370 L460,370 Z" fill={mix('#2a1f1a', '#7c2f2a', day * 0.9 + lamp * 0.1)} />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${500 + i * 71.7},300 L${536 + i * 71.7},300 L${536 + i * 78.3 - 36 * 0 + (i * 71.7 - i * 78.3) * 0 + 0},370 L${500 + i * 78.3 - 40},370 Z`} fill={mix('#3a3430', '#e9dcc2', day)} opacity={i % 2 ? 0 : 0.85} />)}
      {Array.from({length: 24}, (_, i) => <path key={i} d={`M${460 + i * 39.2},370 q19.6,24 39.2,0`} fill={mix('#2a1f1a', '#7c2f2a', day)} />)}
      {awning}
      {/* pavement, with the window's light falling on it */}
      <rect x={-400} y={1000} width={2800} height={300} fill={mix('#141519', '#8a8378', day)} />
      <rect x={-400} y={994} width={2800} height={10} fill={mix('#232429', '#a49b8c', day)} />
      <path d="M560,1000 L1320,1000 L1520,1180 L420,1180 Z" fill={`url(#${id}p)`} />
      <rect x={400} y={850} width={1240} height={150} fill={dk(wallC, 0.2)} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the folder tree (HTML)
export type TreeLine = {t: string; at?: number /* appear 0..1 */; lit?: number; c?: string};
/** The folder tree, in mono: each line may grow in (pushing the rest down), and light up. */
export const FolderTree: React.FC<{x: number; y: number; root?: string; lines: TreeLine[]; s?: number; w?: number; o?: number; marker?: {line: number; p: number; label: string}; title?: string}> = ({x, y, root, lines, s = 28, w, o = 1, marker, title}) => {
  const lh = s * 1.42;
  let cy = 0;
  const pos = lines.map(l => { const a = l.at ?? 1; const top = cy; cy += lh * smooth(a); return top; });
  const total = cy + (root ? lh : 0);
  const W = w ?? Math.max(...lines.map(l => l.t.length), (root ?? '').length) * s * 0.6 + 64;
  const at = (k: number) => k < 0 ? -lh : pos[Math.min(pos.length - 1, k)] ?? 0;
  const mY = marker ? (root ? lh : 0) + lerp(at(Math.floor(marker.line)), at(Math.ceil(marker.line)), marker.line - Math.floor(marker.line)) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: total + 44, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#14161b', border: `2px solid ${rgba(C.slate, 0.3)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {title ? <div style={{position: 'absolute', left: 22, top: -36, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>{title}</div> : null}
      {root ? <div style={{position: 'absolute', left: 30, top: 22, fontFamily: mono, fontSize: s, lineHeight: `${lh}px`, color: C.blue, fontWeight: 700, whiteSpace: 'pre'}}>{root}</div> : null}
      {lines.map((l, i) => {
        const a = l.at ?? 1;
        if (a <= 0) return null;
        const lit = l.lit ?? 0;
        const name = l.t.replace(/^[│├└─\s]+/, ''), pre = l.t.slice(0, l.t.length - name.length);
        const isDir = !/\./.test(name) || name === 'src';
        return (
          <div key={i} style={{position: 'absolute', left: 30, top: 22 + (root ? lh : 0) + pos[i], height: a < 1 ? lh * smooth(a) : lh, overflow: a < 1 ? 'hidden' : undefined, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: smooth(a) ** 3, transform: `translateX(${(1 - smooth(a)) * -20}px)`}}>
            <span style={{color: rgba(C.slate, 0.8)}}>{pre}</span>
            <span style={{color: l.c ?? (isDir ? C.blue : C.text), fontWeight: isDir ? 700 : 500, background: lit > 0 ? rgba(C.gold, 0.22 * lit) : undefined, boxShadow: lit > 0 ? `0 0 0 ${3 * lit}px ${rgba(C.gold, 0.6 * lit)}` : undefined, borderRadius: 4, padding: '0 4px'}}>{name}</span>
          </div>
        );
      })}
      {marker && marker.p > 0 ? (
        <div style={{position: 'absolute', left: W + 14, top: 22 + mY + lh / 2 - 22, opacity: Math.min(1, marker.p * 3), display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap'}}>
          <svg width={30} height={30}><polygon points="0,15 26,2 26,28" fill={C.gold} /></svg>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold}}>{marker.label}</div>
        </div>
      ) : null}
    </div>
  );
};
