// Each in Its Own Way's world: an orchestra. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, useS, rnd, interpolate, CL} from './kit';
import {R, monoStack} from './palette';
import {paintRust} from './rustkit';

export const PAPER = '#f1e9d6', PAPER2 = '#ddd2b8', INK = '#2b2723', INK2 = '#7b705c', SKIN = '#cfa582', BRASS = '#d8a94c', METAL = '#2c313c', WOODC = '#6b4830';
export const BTN = C.blue, TXT = C.gold, SEL = C.orange; // the three kinds, fixed for every drawing
export const mono = monoStack(MONO);
export const NEVER = 1e6; // a frame no scene reaches: hides a RustCard line
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
/** A value that travels through [frame, value] knots with eased moves. */
export const path = (f: number, K: [number, number][]) => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / Math.max(1, K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.35) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** An id for gradients and clips that stays unique when several frames share a page. */
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, i, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** A loose line of painted Rust (HTML), optionally centred on x. */
export const Ln: React.FC<{x: number; y: number; t: string; s?: number; o?: number; center?: boolean; w?: number; bg?: boolean; style?: React.CSSProperties}> = ({x, y, t, s = 30, o = 1, center, w = 700, bg, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translateX(-50%)' : undefined, opacity: o, fontFamily: mono, fontSize: s, fontWeight: w, lineHeight: 1.3, whiteSpace: 'pre', color: R.ident, ...(bg ? {background: rgba(C.bg, 0.86), border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px'} : {}), ...style}}>{paintRust(t)}</div>
);

// ---------------------------------------------------------------------------------------- the hall and its stage
type Pool = {x: number; c?: string; o?: number; r?: number; y?: number};
/** The concert hall: slatted back wall, the low stage with its boards, the front edge, the dark below. Fills the frame. */
export const Hall: React.FC<{floor?: number; front?: number; light?: number; pools?: Pool[]; warm?: number; o?: number; edge?: boolean; children?: React.ReactNode}> = ({floor = 640, front = 880, light = 1, pools = [], warm = 1, o = 1, edge = true, children}) => {
  const id = useUid();
  const L = (c: string) => mix('#0b0b0e', c, light);
  return (
    <svg style={{position: 'absolute', left: -60, top: -60, opacity: o}} width={2040} height={1200} viewBox="-60 -60 2040 1200">
      <defs>
        <linearGradient id={id + 'w'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={L('#17151b')} /><stop offset="1" stopColor={L('#33282a')} /></linearGradient>
        <linearGradient id={id + 'f'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={L('#4a3326')} /><stop offset="1" stopColor={L('#7c5638')} /></linearGradient>
        {pools.map((p, i) => <radialGradient key={i} id={`${id}p${i}`}><stop offset="0" stopColor={p.c ?? '#ffd9a0'} stopOpacity={0.75} /><stop offset="0.5" stopColor={p.c ?? '#ffd9a0'} stopOpacity={0.28} /><stop offset="1" stopColor={p.c ?? '#ffd9a0'} stopOpacity={0} /></radialGradient>)}
      </defs>
      <rect x={-60} y={-60} width={2040} height={floor + 60} fill={`url(#${id}w)`} />
      {Array.from({length: 35}, (_, i) => <g key={i}><rect x={-60 + i * 60} y={-60} width={44} height={floor + 60} fill="#ffffff" opacity={0.018 * light + 0.012 * light * rnd('sl' + i)} /><rect x={-16 + i * 60} y={-60} width={5} height={floor + 60} fill="#000" opacity={0.35} /></g>)}
      <rect x={-60} y={floor - 26} width={2040} height={26} fill={L('#2a1d17')} /><rect x={-60} y={floor - 28} width={2040} height={4} fill={L('#5b4030')} />
      <rect x={-60} y={floor} width={2040} height={front - floor} fill={`url(#${id}f)`} />
      {Array.from({length: 34}, (_, i) => { const a = (i - 16.5) * 96, b = (i - 16.5) * 132; return <path key={i} d={`M${960 + a},${floor} L${960 + b},${front}`} stroke="#1d120b" strokeOpacity={0.45} strokeWidth={2.5} />; })}
      {Array.from({length: 18}, (_, i) => { const y = lerp(floor + 14, front - 10, rnd('bd' + i)), k = Math.floor(rnd('be' + i) * 33) - 16.5, t = (y - floor) / (front - floor), w = lerp(96, 132, t); return <path key={i} d={`M${960 + k * w},${y} h${w}`} stroke="#1d120b" strokeOpacity={0.4} strokeWidth={2} />; })}
      {pools.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y ?? lerp(floor, front, 0.5)} rx={p.r ?? 210} ry={(p.r ?? 210) * 0.34} fill={`url(#${id}p${i})`} opacity={(p.o ?? 1) * warm} />)}
      <rect x={-60} y={floor} width={2040} height={30} fill="#000" opacity={0.18} />
      {edge ? <>
        <rect x={-60} y={front} width={2040} height={1140 - front} fill="#0c0b0e" />
        <rect x={-60} y={front} width={2040} height={72} fill={L('#4d3323')} /><rect x={-60} y={front} width={2040} height={9} fill={L('#a87a50')} /><rect x={-60} y={front + 62} width={2040} height={10} fill="#000" opacity={0.45} />
      </> : null}
      {children}
    </svg>
  );
};

/** A pane: a rounded window onto a drawing, beside a code card. Children use the frame's own coordinates. */
export const Pane: React.FC<{x: number; y: number; w: number; h: number; o?: number; c?: string; bg?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, c = C.line, bg = '#15161b', children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 20, overflow: 'hidden', background: bg, border: `2px solid ${c}`, boxSizing: 'border-box', boxShadow: '0 18px 44px rgba(0,0,0,.45)', opacity: o}}>
    <div style={{position: 'absolute', left: -x - 2, top: -y - 2, width: 1920, height: 1080}}>{children}</div>
  </div>
);

// ---------------------------------------------------------------------------------------- paper and music
/** Music on a staff, w wide, top left at (0,0): clef stroke, notes by seed; `upto` notes are inked (0..1 of the line). */
export const Staff: React.FC<{w: number; y?: number; gap?: number; seed?: string; n?: number; c?: string; line?: string; from?: number; upto?: number; stop?: number}> = ({w, y = 0, gap = 7, seed = 'm', n = 10, c = INK, line = INK2, upto = 1, stop = 1}) => (
  <g transform={`translate(0,${y})`}>
    {[0, 1, 2, 3, 4].map(i => <line key={i} x1={0} x2={w} y1={i * gap} y2={i * gap} stroke={line} strokeWidth={Math.max(1, gap * 0.16)} opacity={0.75} />)}
    <path d={`M${gap * 1.3},${gap * 4.8} C${-gap * 0.2},${gap * 4} ${gap * 2.6},${gap * 1} ${gap * 1.5},${-gap * 0.8} C${gap * 0.4},${gap * 0.4} ${gap * 0.6},${gap * 2.6} ${gap * 1.8},${gap * 3.2}`} fill="none" stroke={c} strokeWidth={gap * 0.28} />
    {Array.from({length: n}, (_, i) => {
      const t = (i + 0.7) / n; if (t > upto || t > stop) return null;
      const x = gap * 3 + t * (w - gap * 4.5), k = Math.round(rnd(seed + i) * 6), ny = k * gap * 0.5 + gap * 0.5, up = k > 2;
      return <g key={i}><ellipse cx={x} cy={ny} rx={gap * 0.62} ry={gap * 0.46} transform={`rotate(-20,${x},${ny})`} fill={c} /><line x1={x + (up ? 1 : -1) * gap * 0.55} x2={x + (up ? 1 : -1) * gap * 0.55} y1={ny} y2={ny + (up ? -1 : 1) * gap * 3} stroke={c} strokeWidth={gap * 0.17} />{rnd(seed + 'f' + i) > 0.6 ? <path d={`M${x + (up ? 1 : -1) * gap * 0.55},${ny + (up ? -1 : 1) * gap * 3} q${gap * 0.9},${(up ? 1 : -1) * gap * 0.5} ${gap * 0.7},${(up ? 1 : -1) * gap * 1.6}`} fill="none" stroke={c} strokeWidth={gap * 0.2} /> : null}</g>;
    })}
  </g>
);
/** A sheet of paper, centred at (0,0). */
export const Sheet: React.FC<{w: number; h: number; staves?: number; seed?: string; gap?: number; c?: string; children?: React.ReactNode}> = ({w, h, staves = 0, seed = 's', gap = 6, c = PAPER, children}) => (
  <g>
    <rect x={-w / 2 + 4} y={-h / 2 + 6} width={w} height={h} fill="#000" opacity={0.35} rx={3} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={c} rx={3} />
    <path d={`M${w / 2 - 1},${-h / 2} v${h} h${-w}`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} fill="none" />
    {Array.from({length: staves}, (_, i) => <g key={i} transform={`translate(${-w / 2 + 16},${-h / 2 + 20 + i * ((h - 24) / staves)})`}><Staff w={w - 32} gap={gap} seed={seed + i} n={Math.round((w - 32) / (gap * 4.2))} /></g>)}
    {children}
  </g>
);

// ---------------------------------------------------------------------------------------- the stand
export const DESKY = -206; // centre of a stand's desk, in stand units
/** A music stand, base at (x, y), about 270 tall. Children are drawn on the desk, with the desk's centre at (0,0). */
export const Stand: React.FC<{x: number; y: number; s?: number; c?: string; lamp?: number; glow?: string; o?: number; w?: number; dark?: number; children?: React.ReactNode}> = ({x, y, s = 1, c, lamp = 0, glow = '#ffd9a0', o = 1, w = 190, dark = 0, children}) => {
  const id = useUid(), M = mix('#39404e', '#0c0d10', dark), M2 = mix('#4b5466', '#101116', dark), M3 = mix('#1f232b', '#08080a', dark);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><radialGradient id={id}><stop offset="0" stopColor={glow} stopOpacity={0.85} /><stop offset="1" stopColor={glow} stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={0} cy={2} rx={78} ry={11} fill="#000" opacity={0.42} />
      <path d="M0,-34 L-62,0 M0,-34 L62,0 M0,-34 L10,6" stroke={M3} strokeWidth={10} strokeLinecap="round" fill="none" /><path d="M0,-34 L-62,-2 M0,-34 L62,-2" stroke={M2} strokeWidth={3} fill="none" strokeLinecap="round" />
      <rect x={-6} y={-150} width={12} height={122} fill={M} /><rect x={-6} y={-150} width={4} height={122} fill={M2} /><rect x={-9} y={-112} width={18} height={14} rx={3} fill={M3} /><circle cx={14} cy={-105} r={6} fill={M2} />
      <path d={`M${-w / 2 + 8},-274 L${w / 2 - 8},-274 L${w / 2},-142 L${-w / 2},-142 Z`} fill={M} stroke={c ?? M2} strokeWidth={c ? 5 : 3} strokeLinejoin="round" />
      <path d={`M${-w / 2 + 14},-268 L${w / 2 - 14},-268 L${w / 2 - 7},-150 L${-w / 2 + 7},-150 Z`} fill={M3} />
      {lamp > 0 ? <ellipse cx={0} cy={DESKY} rx={w * 0.72} ry={110} fill={`url(#${id})`} opacity={0.55 * lamp} /> : null}
      <g transform={`translate(0,${DESKY})`}>{children}</g>
      <path d={`M${-w / 2 - 4},-146 h${w + 8} v10 h${-w - 8} Z`} fill={c ? mix(c, '#000000', 0.15) : M2} /><rect x={-w / 2 - 4} y={-146} width={w + 8} height={3} fill="#fff" opacity={0.22 * (1 - dark)} />
      {lamp > 0 ? <g><path d="M0,-276 q0,-22 18,-22" stroke={M2} strokeWidth={5} fill="none" /><path d="M8,-304 h30 l8,12 h-46 Z" fill={BRASS} /><rect x={4} y={-292} width={38} height={4} rx={2} fill="#fff3d0" opacity={lamp} /></g> : null}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the folder
const Ribbon: React.FC<{x: number; y: number; len: number; c: string; sway?: number; tail?: boolean; w?: number}> = ({x, y, len, c, sway = 0, tail = true, w = 11}) => {
  const bx = x + sway, my = y + len * 0.5;
  return <g><path d={`M${x - w / 2},${y} Q${x - w / 2 - sway * 0.5},${my} ${bx - w / 2},${y + len} ${tail ? `l${w / 2},${-w * 0.7} l${w / 2},${w * 0.7}` : `h${w}`} Q${x + w / 2 - sway * 0.5},${my} ${x + w / 2},${y} Z`} fill={c} /><path d={`M${x + w / 2 - 2},${y} Q${x + w / 2 - sway * 0.5 - 2},${my} ${bx + w / 2 - 2},${y + len}`} stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /></g>;
};
/** The closed folder (a Box<dyn Draw>), centred at (x, y): 300 x 190, spine at the left, two ribbons hanging from it. */
export const Folder: React.FC<{x: number; y: number; s?: number; label?: string; ls?: number; ribbons?: number; sway?: number; o?: number; c?: string; plate?: boolean; plain?: number; children?: React.ReactNode}> = ({x, y, s = 1, label = 'Box<dyn Draw>', ls = 30, ribbons = 1, sway = 0, o = 1, c = '#3d4a5f', plate = true, plain = 0, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {ribbons > 0 ? <><Ribbon x={-139} y={88} len={96 * ribbons} c={mix(C.gold, '#8d93a0', plain)} sway={sway - 6} /><Ribbon x={-121} y={88} len={78 * ribbons} c={mix(C.violet, '#8d93a0', plain)} sway={sway + 8} /></> : null}
    <rect x={-142} y={-87} width={300} height={190} rx={8} fill="#000" opacity={0.38} />
    <rect x={-146} y={-92} width={298} height={188} rx={6} fill={PAPER2} /><rect x={-146} y={-92} width={294} height={186} rx={6} fill={PAPER} />
    <rect x={-150} y={-95} width={300} height={190} rx={8} fill={c} /><path d="M-150,-87 a8,8 0 0 1 8,-8 h284 a8,8 0 0 1 8,8 v6 h-300 Z" fill="#fff" opacity={0.12} />
    <rect x={-150} y={-95} width={40} height={190} rx={8} fill={dk(c, 0.38)} /><rect x={-113} y={-95} width={4} height={190} fill="#000" opacity={0.3} />
    <path d="M150,-62 v-25 a8,8 0 0 0 -8,-8 h-25 Z M150,62 v25 a8,8 0 0 1 -8,8 h-25 Z" fill={BRASS} opacity={0.85} />
    {plate ? <><rect x={-98} y={-32} width={230} height={62} rx={6} fill={PAPER} stroke={dk(c, 0.45)} strokeWidth={3} /><text x={17} y={10} fontFamily={mono} fontSize={Math.min(ls, 222 / (label.length * 0.6))} fontWeight={700} fill={INK} textAnchor="middle">{label}</text></> : null}
    {children}
  </g>
);

// ---------------------------------------------------------------------------------------- the kettle drum
/** A timpani in side view, its rim's centre at (x, y), about 620 wide and 700 tall. pitch 0..1 lifts skin and pointer together. */
export const Drum: React.FC<{x: number; y: number; s?: number; cut?: number; pitch?: number; needle?: number; pedal?: number; works?: number; seams?: number; lit?: number; foot?: boolean; rods?: number; lid?: number; turn?: number; gauge?: React.ReactNode; scale?: (string | number)[]; ring?: number; children?: React.ReactNode}> =
  ({x, y, s = 1, cut = 0, pitch = 0, needle, pedal = 0, works = 0, seams = 0, lit = 0, foot, rods = 1, lid = 0, turn = 0, scale = [], ring = 0, children}) => {
  const id = useUid();
  const nd = needle ?? pitch, sy = -pitch * 14;
  const ang = lerp(-52, 52, nd);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <linearGradient id={id + 'c'} x1="0" x2="1"><stop offset="0" stopColor="#6e3518" /><stop offset="0.22" stopColor="#d98a55" /><stop offset="0.36" stopColor="#ffc79a" /><stop offset="0.55" stopColor="#c8713d" /><stop offset="1" stopColor="#5a2912" /></linearGradient>
        <linearGradient id={id + 'h'} x1="0" x2="1"><stop offset="0" stopColor="#69707f" /><stop offset="0.3" stopColor="#e6e9f0" /><stop offset="0.6" stopColor="#9aa2b2" /><stop offset="1" stopColor="#4c5260" /></linearGradient>
        <radialGradient id={id + 's'} cx="0.4" cy="0.35"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#dccfb4" /></radialGradient>
        <radialGradient id={id + 'g'}><stop offset="0" stopColor="#ffcf8a" stopOpacity={0.9} /><stop offset="1" stopColor="#ff9d4d" stopOpacity={0} /></radialGradient>
        <linearGradient id={id + 'l'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a4152" stopOpacity={0} /><stop offset="0.55" stopColor="#3a4152" /><stop offset="1" stopColor="#2b303d" /></linearGradient>
        <clipPath id={id + 'b'}><path d="M-262,6 C-262,170 -140,290 0,290 C140,290 262,170 262,6 Z" /></clipPath>
      </defs>
      {/* frame, base ring, castors */}
      <ellipse cx={-30} cy={452} rx={300} ry={20} fill="#000" opacity={0.4} />
      <path d="M-226,20 C-236,220 -200,330 -150,420 M226,20 C236,220 200,330 150,420" stroke="#3b414e" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M-230,20 C-240,220 -204,330 -154,418" stroke="#7a8294" strokeWidth={4} fill="none" />
      <rect x={-190} y={408} width={380} height={24} rx={12} fill="#343a46" /><rect x={-190} y={408} width={380} height={6} rx={3} fill="#77809266" />
      {[-165, 165].map(cx => <g key={cx}><circle cx={cx} cy={440} r={15} fill="#15161a" /><circle cx={cx} cy={440} r={6} fill="#7a8294" /></g>)}
      <rect x={-9} y={280} width={18} height={132} fill="#4b5261" /><rect x={-9} y={280} width={5} height={132} fill="#8891a3" />
      {/* pedal */}
      <path d="M-20,396 L-190,414 L-190,424 L-20,412 Z" fill="#4b5261" />
      <g transform={`translate(-196,418) rotate(${pedal * -13})`}>
        <path d="M14,-10 L-60,-12 L-196,-46 L-202,-30 L-62,10 L14,10 Z" fill={lit ? mix('#8891a3', C.gold, lit * 0.8) : '#8891a3'} /><path d="M-58,-12 L-194,-46 L-198,-36 L-60,0 Z" fill="#1c1f26" />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-70 - i * 15},${-13 - i * 3.8} l-3,11`} stroke="#596174" strokeWidth={3} />)}
        {foot ? <g><path d="M-112,-70 C-116,-150 -122,-230 -126,-330 L-44,-330 C-44,-230 -42,-150 -42,-56 Z" fill={`url(#${id}l)`} /><path d="M-196,-50 C-206,-76 -186,-92 -160,-88 C-136,-84 -122,-96 -114,-118 L-40,-104 C-36,-70 -36,-42 -44,-14 L-62,-14 Z" fill="#101115" /><path d="M-190,-72 C-176,-88 -150,-80 -128,-84" stroke="#4a4e5a" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M-198,-52 L-60,-16 L-42,-14 L-42,-24 L-58,-28 L-198,-62 Z" fill="#5a3c28" /></g> : null}
      </g>
      {/* the works inside, seen when cut > 0 */}
      <path d="M-262,6 C-262,170 -140,290 0,290 C140,290 262,170 262,6 Z" fill="#22150e" />
      <g clipPath={`url(#${id}b)`}>
        <g opacity={1 - works}>
          <path d={`M0,290 L0,${150 + sy}`} stroke="#cfd5e2" strokeWidth={12} /><circle cx={0} cy={150 + sy} r={20} fill="#9aa3b5" /><circle cx={0} cy={150 + sy} r={8} fill="#3a404d" />
          {[-230, -120, 0, 120, 230].map(a => <path key={a} d={`M0,${150 + sy} L${a},${24 + sy}`} stroke="#b7bfce" strokeWidth={8} strokeLinecap="round" />)}
        </g>
        <g opacity={works}>
          <path d={`M0,290 L0,190`} stroke="#cfd5e2" strokeWidth={12} />
          {[[0, 150, 42], [-88, 120, 34], [88, 120, 34], [-166, 84, 30], [166, 84, 30]].map(([cx, cy, r], i) => <g key={i} transform={`translate(${cx},${cy}) rotate(${(i % 2 ? -1 : 1) * pitch * 60})`}><circle r={r} fill={BRASS} /><circle r={r * 0.62} fill="#7d5a1e" />{Array.from({length: 10}, (_, k) => <rect key={k} x={-5} y={-r - 8} width={10} height={14} fill={BRASS} transform={`rotate(${k * 36})`} />)}<circle r={7} fill="#2a1c0c" /></g>)}
        </g>
      </g>
      {/* copper bowl */}
      <g opacity={1 - cut}><path d="M-262,6 C-262,170 -140,290 0,290 C140,290 262,170 262,6 Z" fill={`url(#${id}c)`} /><path d="M-214,30 C-206,140 -130,236 -30,262" stroke="#ffe2c4" strokeOpacity={0.55} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-238,66 C-150,86 150,86 238,66" stroke="#000" strokeOpacity={0.16} strokeWidth={4} fill="none" /></g>
      {cut > 0 ? <path d="M-262,6 C-262,170 -140,290 0,290 C140,290 262,170 262,6" fill="none" stroke="#e79a63" strokeWidth={6} opacity={cut} /> : null}
      {seams > 0 ? <g opacity={seams}><path d="M-238,66 C-150,86 150,86 238,66" stroke="#ffe6b0" strokeWidth={5} fill="none" /><path d="M-262,10 C-262,170 -140,290 0,290 C140,290 262,170 262,10" stroke="#ffcf8a" strokeWidth={6} fill="none" /><ellipse cx={0} cy={120} rx={250} ry={170} fill={`url(#${id}g)`} opacity={0.35} /></g> : null}
      {/* skin */}
      <g transform={`translate(0,${sy})`}><ellipse cx={0} cy={-22} rx={270} ry={34} fill={`url(#${id}s)`} stroke="#b8aa8c" strokeWidth={3} />
        {ring > 0 ? [0, 1, 2].map(k => { const q = (ring * 1.6 + k / 3) % 1; return <ellipse key={k} cx={-30} cy={-22} rx={40 + q * 200} ry={5 + q * 25} fill="none" stroke="#a08c62" strokeWidth={3} opacity={(1 - q) * cl01((1 - ring) * 3)} />; }) : null}</g>
      {/* hoop */}
      <path d="M-276,-18 C-276,28 276,28 276,-18 L276,8 C276,56 -276,56 -276,8 Z" fill={`url(#${id}h)`} /><path d="M-276,-18 C-276,28 276,28 276,-18" stroke="#fff" strokeOpacity={0.6} strokeWidth={3} fill="none" />
      {/* tuning rods with their T handles */}
      {rods > 0 ? [-216, -112, 0, 112, 216].map((rx, i) => { const ry = 12 + 22 * Math.sqrt(1 - (rx / 276) ** 2); const tw = i === 1 && turn > -50 ? turn : 0; return (
        <g key={rx} opacity={rods}><rect x={rx - 5} y={ry - 30} width={10} height={130} rx={4} fill="#aeb6c6" /><rect x={rx - 5} y={ry - 30} width={4} height={130} fill="#eef1f7" opacity={0.8} /><rect x={rx - 13} y={ry + 84} width={26} height={24} rx={5} fill="#6f7788" />
          <rect x={rx - 8} y={ry - 46} width={16} height={18} rx={3} fill="#6f7788" /><rect x={rx - 8 * Math.abs(Math.cos(tw)) - 1} y={ry - 46} width={16 * Math.abs(Math.cos(tw)) + 2} height={18} rx={2} fill="#98a1b3" /></g>); }) : null}
      {lid > 0 ? <g opacity={Math.min(1, lid * 2)} transform={`translate(0,${(1 - lid) * -150})`}><path d="M-286,-40 C-286,12 286,12 286,-40 L284,118 C284,168 -284,168 -284,118 Z" fill={`url(#${id}c)`} /><path d="M-286,-40 C-286,12 286,12 286,-40" stroke="#ffe2c4" strokeOpacity={0.8} strokeWidth={5} fill="none" /><path d="M-284,112 C-284,162 284,162 284,112" stroke="#000" strokeOpacity={0.3} strokeWidth={5} fill="none" /></g> : null}
      {/* gauge */}
      <g transform="translate(330,-70)">
        <path d="M-60,44 L-6,10" stroke="#4b5261" strokeWidth={13} strokeLinecap="round" />
        <path d="M-118,22 A124,124 0 0 1 118,22 L78,30 A84,84 0 0 0 -78,30 Z" fill="#14161b" stroke={lit ? mix('#8891a3', C.gold, lit) : '#8891a3'} strokeWidth={5} strokeLinejoin="round" />
        {Array.from({length: 9}, (_, i) => { const a = (-52 + i * 13) * Math.PI / 180; return <line key={i} x1={Math.sin(a) * 88} y1={20 - Math.cos(a) * 88} x2={Math.sin(a) * 102} y2={20 - Math.cos(a) * 102} stroke="#e9e4d8" strokeWidth={i % 4 ? 2.5 : 5} />; })}
        {scale.map((t, i) => { const a = (-52 + i * 104 / Math.max(1, scale.length - 1)) * Math.PI / 180; return <text key={i} x={Math.sin(a) * 148} y={30 - Math.cos(a) * 148} fontFamily={mono} fontWeight={700} fontSize={28} fill={C.text} textAnchor="middle">{t}</text>; })}
        <g transform={`translate(0,20) rotate(${ang})`}><path d="M-6,0 L0,-104 L6,0 Z" fill={C.gold} /></g><circle cx={0} cy={20} r={14} fill="#8891a3" /><circle cx={0} cy={20} r={5} fill="#22262e" />
      </g>
      {children}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- hands
/** A hand closed on something, coming from the left, knuckles at (0,0). Children are what it holds. */
export const Hand: React.FC<{x: number; y: number; s?: number; rot?: number; sleeve?: string; flip?: boolean; o?: number; arm?: number; children?: React.ReactNode}> = ({x, y, s = 1, rot = 0, sleeve = '#1c1e26', flip, o = 1, arm = 330, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o}>
    <path d={`M${-arm},-50 L-120,-40 L-120,44 L${-arm},74 Z`} fill={sleeve} stroke="#3a3e4b" strokeWidth={2} /><path d={`M${-arm},-50 L-120,-40 L-120,-22 L${-arm},-24 Z`} fill="#fff" opacity={0.07} /><path d="M-128,-37 L-98,-34 L-98,38 L-128,42 Z" fill="#ece7db" />
    <path d="M-100,-30 C-76,-38 -52,-44 -26,-42 C2,-42 18,-30 20,-14 L20,24 C16,40 -8,44 -34,40 C-60,38 -80,36 -100,32 Z" fill={SKIN} />
    {children}
    <path d="M-8,-30 C14,-34 26,-26 24,-14 C22,-6 4,-8 -10,-8 Z M-10,-10 C16,-12 28,-6 26,4 C24,12 4,10 -10,10 Z M-12,8 C12,8 24,12 22,22 C20,30 0,28 -12,26 Z M-14,24 C6,26 16,30 13,37 C10,43 -8,40 -18,38 Z" fill={lt(SKIN, 0.1)} stroke={dk(SKIN, 0.3)} strokeWidth={2} />
    <path d="M-66,-38 C-44,-60 -10,-58 2,-44 C6,-36 -4,-30 -16,-32 C-34,-32 -48,-26 -60,-20 Z" fill={lt(SKIN, 0.06)} stroke={dk(SKIN, 0.3)} strokeWidth={2} />
  </g>
);
/** The conductor's hand, with a baton pointing right and up. */
export const Baton: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; flip?: boolean; arm?: number}> = p => (
  <Hand {...p}><g transform="rotate(-14)"><path d="M-40,-4 L300,-2.5 L300,2.5 L-40,5 Z" fill="#f7f1e2" /><ellipse cx={-44} cy={0} rx={22} ry={11} fill="#8b5a34" /></g></Hand>
);

// ---------------------------------------------------------------------------------------- players
type Pt = [number, number];
const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
export type Inst = 'cello' | 'flute' | 'horn' | 'none';
export const KIND: Record<string, {c: string; inst: Inst; hair: string}> = {Button: {c: BTN, inst: 'cello', hair: '#2d2320'}, TextField: {c: TXT, inst: 'flute', hair: '#7a4a2a'}, SelectBox: {c: SEL, inst: 'horn', hair: '#1d1a1c'}};
/** A player as a solid figure with an instrument and no face. Seat or feet at (x, y); about 400 tall standing. */
export const Player: React.FC<{x: number; y: number; s?: number; c?: string; inst?: Inst; hair?: string; sit?: number; walk?: number; flip?: boolean; o?: number; play?: number; bun?: boolean; hl?: Pt; hr?: Pt; chair?: boolean; lean?: number}> =
  ({x, y, s = 1, c = BTN, inst = 'none', hair = '#2d2320', sit = 1, walk, flip, o = 1, play = 0, bun, hl, hr, chair = true, lean = 0}) => {
  const sw = walk === undefined ? 0 : Math.sin(walk), bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 5;
  const drop = sit * 58, bow = Math.sin(play) * 26;
  const H: Record<Inst, [Pt, Pt]> = {none: [[-82 - sw * 24, -136], [82 - sw * 24, -136]], cello: [[-44, -300], [66 + bow * 0.9, -150 - bow * 0.15]], flute: [[60, -302], [104, -300]], horn: [[-18, -222], [62, -170]]};
  const L = hl ?? H[inst][0], Rr = hr ?? H[inst][1];
  const sl: Pt = [-54, -266], sr: Pt = [54, -266];
  const arm = (a: Pt, h: Pt, bend: number, col: string) => {
    const e = joint(a, h, 76, 74, bend), ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g><path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0] - 10 * Math.cos(ang)},${h[1] - 10 * Math.sin(ang)}`} stroke={col} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={h[0]} cy={h[1]} r={13} fill={SKIN} /></g>;
  };
  const tr = '#1f222b';
  const leg = (k: number, ph: number, col: string) => {
    if (sit > 0.5) return <g><path d={`M${k * 26},-104 L${k * 52},-82 L${k * 52},-14`} stroke={col} strokeWidth={32} strokeLinejoin="round" fill="none" /><path d={`M${k * 52 - 17},2 q0,-20 17,-20 q17,0 17,20 Z`} fill="#0f1014" /></g>;
    const fx = k * 22 + Math.sin(ph * 0.42) * 100;
    return <g><path d={`M${k * 22},-118 L${(k * 22 + fx) / 2 + 4},-62 L${fx},-16`} stroke={col} strokeWidth={30} strokeLinejoin="round" fill="none" /><path d={`M${fx - 17},2 q0,-20 18,-20 q10,8 24,10 q8,2 8,10 Z`} fill="#0f1014" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={3} rx={84} ry={11} fill="#000" opacity={0.35} />
      {sit > 0 && chair ? <g opacity={sit}><path d="M-62,-250 q62,-16 124,0 l-6,70 q-56,-10 -112,0 Z" fill="#2a1c15" /><path d="M-56,-180 L-60,0 M56,-180 L60,0" stroke="#3a281d" strokeWidth={9} /><rect x={-64} y={-104} width={128} height={18} rx={6} fill="#5b4030" /></g> : null}
      {leg(1, -sw, dk(tr, 0.3))}{leg(-1, sw, tr)}
      <g transform={`translate(0,${bob + drop}) rotate(${lean},0,-100)`}>
        <path d="M-28,-294 C-58,-290 -70,-272 -70,-242 L-58,-188 L-64,-104 Q0,-90 64,-104 L58,-188 L70,-242 C70,-272 58,-290 28,-294 Z" fill={c} />
        <path d="M10,-294 L28,-294 C58,-290 70,-272 70,-242 L58,-188 L64,-104 Q40,-97 14,-96 Z" fill="#000" opacity={0.18} />
        <path d="M-18,-294 L0,-236 L18,-294 Z" fill="#f2ece0" /><path d="M-30,-295 L-16,-297 L2,-226 L-26,-246 Z" fill={lt(c, 0.2)} /><path d="M30,-295 L16,-297 L-2,-226 L26,-246 Z" fill={lt(c, 0.1)} />
        <path d="M-13,-320 L13,-320 L16,-290 L-16,-290 Z" fill={dk(SKIN, 0.22)} /><ellipse cx={0} cy={-336} rx={28} ry={34} fill={SKIN} /><path d="M8,-368 A28,34 0 0 1 8,-303 Q20,-336 8,-368 Z" fill="#000" opacity={0.1} />
        {bun ? <circle cx={4} cy={-382} r={17} fill={hair} /> : null}<path d="M-31,-330 C-36,-382 34,-384 31,-330 C24,-354 -6,-362 -31,-330 Z" fill={hair} />
        {inst === 'cello' ? <g transform="rotate(-9,0,-120)">
          {arm(sr, Rr, -1, dk(c, 0.16))}
          <path d="M-9,-230 h14 v-96 h-14 Z" fill="#1b1411" /><path d="M-8,-326 q6,-22 12,0 Z" fill="#5a3018" />
          <path d="M-2,-238 C34,-244 48,-222 40,-200 C34,-186 40,-176 52,-166 C76,-140 66,-84 -2,-80 C-70,-84 -80,-140 -56,-166 C-44,-176 -38,-186 -44,-200 C-52,-222 -38,-244 -2,-238 Z" fill="#a4562a" stroke="#5a2a12" strokeWidth={5} /><path d="M-40,-206 C-46,-222 -30,-234 -8,-232 M-58,-120 C-60,-150 -46,-160 -38,-168" stroke="#e0935c" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-9,-232 L-7,-150 L5,-150 L5,-232 Z" fill="#1b1411" /><path d="M-24,-168 q-8,16 0,34 M20,-168 q8,16 0,34" stroke="#2a130a" strokeWidth={4} fill="none" /><rect x={-16} y={-134} width={28} height={7} fill="#e2c08a" /><path d="M-7,-300 L-6,-96 M3,-300 L2,-96" stroke="#e9e2d2" strokeWidth={1.6} />
          <path d="M-2,-80 V-58" stroke="#b9c0ce" strokeWidth={5} />
          <g transform={`translate(${bow},${-bow * 0.15})`}><path d="M-92,-128 L84,-158" stroke="#efe2c8" strokeWidth={4} /><path d="M-94,-136 Q0,-160 84,-166" stroke="#5a3018" strokeWidth={5} fill="none" /></g>
        </g> : null}
        {inst === 'horn' ? <g>
          <path d="M6,-310 C40,-300 30,-262 8,-250" stroke={BRASS} strokeWidth={7} fill="none" />
          <circle cx={10} cy={-198} r={50} fill="none" stroke={dk(BRASS, 0.25)} strokeWidth={15} /><circle cx={10} cy={-198} r={50} fill="none" stroke={BRASS} strokeWidth={10} /><circle cx={10} cy={-198} r={30} fill="none" stroke={BRASS} strokeWidth={8} /><path d="M-12,-212 h44 M-12,-196 h44 M-8,-180 h38" stroke="#f3d792" strokeWidth={5} />
          <path d="M34,-158 C56,-146 74,-150 104,-176 L118,-110 C92,-112 60,-112 30,-146 Z" fill={BRASS} stroke={dk(BRASS, 0.35)} strokeWidth={4} /><ellipse cx={111} cy={-143} rx={13} ry={35} transform="rotate(-12,111,-143)" fill="#6d4a14" stroke="#f3d792" strokeWidth={4} />
        </g> : null}
        {inst !== 'cello' ? arm(sr, Rr, -1, dk(c, 0.16)) : null}
        {arm(sl, L, 1, lt(c, 0.05))}
        {inst === 'flute' ? <g><path d="M-30,-316 L128,-306" stroke="#7d8698" strokeWidth={11} strokeLinecap="round" /><path d="M-30,-318 L128,-308" stroke="#e9edf5" strokeWidth={5} strokeLinecap="round" />{[44, 58, 72, 92, 104].map(k => <circle key={k} cx={k} cy={-314 + k * 0.06} r={5} fill="#f7f9fc" stroke="#7d8698" strokeWidth={2} />)}<circle cx={60} cy={-300} r={11} fill={SKIN} /><circle cx={104} cy={-297} r={11} fill={SKIN} /></g> : null}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the window's controls
export type Kind = 'Button' | 'TextField' | 'SelectBox';
/** A control in its own style, top left at (0,0), w x 64. p draws it on (0..1); f blinks the cursor. */
export const Control: React.FC<{kind: Kind; x: number; y: number; w?: number; p?: number; f?: number; s?: number; o?: number; grey?: number}> = ({kind, x, y, w = 260, p = 1, f = 0, s = 1, o = 1, grey = 0}) => {
  const c = mix({Button: BTN, TextField: TXT, SelectBox: SEL}[kind], '#6b7280', grey), id = useUid();
  const per = 2 * (w + 64);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {kind === 'Button' ? <><rect width={w} height={64} rx={14} fill={rgba(c, 0.24 * p)} stroke={c} strokeWidth={5} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - p)} /><Tx x={w / 2} y={43} s={32} c={C.text} o={cl01(p * 2 - 1)}>OK</Tx></> : null}
      {kind === 'TextField' ? <><rect width={w} height={64} rx={6} fill="#ffffff" opacity={0.05 * p} /><line x1={0} x2={w * p} y1={62} y2={62} stroke={c} strokeWidth={5} /><Tx x={12} y={43} s={30} a="start" c={C.dim} w={500} o={p}>name</Tx>{p > 0.6 && Math.floor(f / 14) % 2 === 0 ? <rect x={92} y={15} width={4} height={36} fill={c} /> : null}</> : null}
      {kind === 'SelectBox' ? <><rect width={w} height={64} rx={10} fill={rgba(c, 0.2 * p)} stroke={c} strokeWidth={5} opacity={p} /><clipPath id={id}><rect x={0} y={0} width={w * p} height={64} /></clipPath><g clipPath={`url(#${id})`}><Tx x={18} y={43} s={30} a="start">Maybe</Tx><path d={`M${w - 46},25 l14,16 l14,-16`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /><line x1={w - 64} x2={w - 64} y1={8} y2={56} stroke={c} strokeWidth={3} opacity={0.6} /></g></> : null}
    </g>
  );
};
/** A plain application window. */
export const AppWindow: React.FC<{x: number; y: number; w: number; h: number; title?: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, title = 'My app', o = 1, children}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={8} y={14} width={w} height={h} rx={18} fill="#000" opacity={0.4} /><rect width={w} height={h} rx={18} fill="#2b303b" stroke="#566074" strokeWidth={3} />
    <path d={`M1.5,56 V18 a16.5,16.5 0 0 1 16.5,-16.5 H${w - 18} a16.5,16.5 0 0 1 16.5,16.5 V56 Z`} fill="#3b4251" />{[C.red, C.gold, C.green].map((c, i) => <circle key={i} cx={30 + i * 28} cy={29} r={9} fill={c} />)}
    <Tx x={w / 2} y={38} s={24} c={C.dim}>{title}</Tx>{children}
  </g>
);

// ---------------------------------------------------------------------------------------- the three ideas
/** The column of three ideas and their answers. v: 0..1 how far each answer has been filled in. */
export const Ideas: React.FC<{x: number; y: number; s?: number; v?: [number, number, number]; o?: number; show?: [number, number, number]}> = ({x, y, s = 1, v = [0, 0, 0], o = 1, show = [1, 1, 1]}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}} width={10} height={10}><g transform={`scale(${s})`}>
    {['objects', 'encapsulation', 'inheritance'].map((t, i) => show[i] > 0 ? (
      <g key={t} transform={`translate(0,${i * 74})`} opacity={cl01(show[i])}>
        <rect x={0} y={0} width={112} height={56} rx={10} fill={v[i] > 0 ? rgba(i === 2 ? C.red : C.green, 0.16 * v[i]) : 'rgba(255,255,255,.03)'} stroke={v[i] > 0.4 ? (i === 2 ? C.red : C.green) : C.slate} strokeWidth={4} />
        {v[i] > 0 ? <g transform={`translate(56,28) scale(${lerp(1.7, 1, cl01(v[i]))})`} opacity={cl01(v[i] * 1.5)}><Tx x={0} y={12} s={36} w={800} c={i === 2 ? C.red : C.green}>{i === 2 ? 'no' : 'yes'}</Tx></g> : null}
        <Tx x={138} y={41} s={38} w={700} a="start" c={C.text}>{t}</Tx>
      </g>) : null)}
  </g></svg>
);
export {interpolate, CL};
