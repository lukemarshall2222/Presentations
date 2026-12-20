// Describe, Then Do's drawings: the launch site (pad, gantry, rocket, fence, clipboard, a sky that changes colour), the
// café in thin line art, the coins, the brass world token in 2D, and small helpers. Each takes its state as props
// computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba} from './kit';
import {monoStack} from './palette';

export const mono = monoStack(MONO);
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
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; i?: boolean; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 600, o = 1, i, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} fontStyle={i ? 'italic' : undefined} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);

// the brass of the world token, shared by the 3D token and its 2D ghosts
export const BRASS = '#c9a052', BRASS2 = '#8a6a2c', BRASS3 = '#f0d898';
export const PAPER = '#efe8d8', PAPER2 = '#d6ccb4', INK = '#2a2c31';

// ======================================================================================== the launch site
/** The sky over the pad: clear (1) is blue, rain (0) is grey. */
export const skyCols = (clear: number) => ({top: mix('#3a4350', '#2b6db8', clear), mid: mix('#5d6672', '#5d9ad8', clear), hor: mix('#7e8792', '#a9d0f0', clear)});

const Rocket: React.FC<{x: number; base: number; h?: number}> = ({x, base, h = 600}) => {
  const id = useUid();
  const w = h * 0.135, top = base - h, cone = h * 0.2, fin = h * 0.13;
  const bodyTop = top + cone;
  return (
    <g>
      <defs>
        <linearGradient id={id + 'b'} x1="0" x2="1"><stop offset="0" stopColor="#9aa1ab" /><stop offset="0.22" stopColor="#f4f5f7" /><stop offset="0.45" stopColor="#ffffff" /><stop offset="0.8" stopColor="#c4c9d1" /><stop offset="1" stopColor="#7d848f" /></linearGradient>
        <linearGradient id={id + 'k'} x1="0" x2="1"><stop offset="0" stopColor="#15171b" /><stop offset="0.35" stopColor="#3a3f48" /><stop offset="1" stopColor="#0d0e11" /></linearGradient>
        <linearGradient id={id + 'g'} x1="0" x2="1"><stop offset="0" stopColor="#9a7322" /><stop offset="0.35" stopColor={C.gold} /><stop offset="1" stopColor="#7a5a18" /></linearGradient>
        <linearGradient id={id + 'f'} x1="0" x2="1"><stop offset="0" stopColor="#5a606b" /><stop offset="1" stopColor="#2b2f36" /></linearGradient>
      </defs>
      {/* engine bells */}
      {[-0.28, 0.28].map((k, i) => <path key={i} d={`M${x + k * w - w * 0.14},${base} L${x + k * w + w * 0.14},${base} L${x + k * w + w * 0.24},${base + h * 0.045} L${x + k * w - w * 0.24},${base + h * 0.045} Z`} fill={`url(#${id}k)`} />)}
      {/* fins */}
      <path d={`M${x - w / 2},${base - fin * 1.6} L${x - w / 2 - w * 0.55},${base + h * 0.01} L${x - w / 2},${base} Z`} fill={`url(#${id}f)`} />
      <path d={`M${x + w / 2},${base - fin * 1.6} L${x + w / 2 + w * 0.55},${base + h * 0.01} L${x + w / 2},${base} Z`} fill={`url(#${id}f)`} />
      {/* body */}
      <rect x={x - w / 2} y={bodyTop} width={w} height={base - bodyTop} fill={`url(#${id}b)`} />
      {/* interstage and bands */}
      <rect x={x - w / 2} y={top + h * 0.46} width={w} height={h * 0.06} fill={`url(#${id}k)`} />
      <rect x={x - w / 2} y={top + h * 0.3} width={w} height={h * 0.018} fill={`url(#${id}g)`} />
      <rect x={x - w / 2} y={base - h * 0.08} width={w} height={h * 0.05} fill={`url(#${id}k)`} />
      {/* lettering, a column of small marks */}
      {[0, 1, 2, 3].map(i => <rect key={i} x={x - w * 0.08} y={top + h * 0.58 + i * h * 0.05} width={w * 0.16} height={h * 0.03} rx={2} fill="#2b3a6b" opacity={0.75} />)}
      {/* nose cone (ogive) */}
      <path d={`M${x - w / 2},${bodyTop} C${x - w / 2},${bodyTop - cone * 0.55} ${x - w * 0.18},${top + cone * 0.12} ${x},${top} C${x + w * 0.18},${top + cone * 0.12} ${x + w / 2},${bodyTop - cone * 0.55} ${x + w / 2},${bodyTop} Z`} fill={`url(#${id}b)`} />
      <path d={`M${x - w * 0.12},${top + cone * 0.18} C${x - w * 0.05},${top + cone * 0.06} ${x},${top} ${x},${top}`} stroke="#ffffff" strokeWidth={2} opacity={0.7} fill="none" />
      <line x1={x - w / 2} y1={bodyTop} x2={x + w / 2} y2={bodyTop} stroke="#8d949f" strokeWidth={1.5} />
    </g>
  );
};

const Gantry: React.FC<{x: number; base: number; h: number; w?: number; armTo?: number}> = ({x, base, h, w = 70, armTo}) => {
  const top = base - h, n = 11, step = h / n;
  const red = '#b5523b', red2 = '#7c3324';
  return (
    <g>
      {/* lattice */}
      {Array.from({length: n}, (_, i) => {
        const y0 = base - i * step, y1 = y0 - step;
        return <g key={i} stroke={red2} strokeWidth={3}><line x1={x} y1={y0} x2={x + w} y2={y1} /><line x1={x + w} y1={y0} x2={x} y2={y1} /><line x1={x} y1={y1} x2={x + w} y2={y1} strokeWidth={4} stroke={red} /></g>;
      })}
      <rect x={x - 5} y={top} width={10} height={h} fill={red} /><rect x={x + w - 5} y={top} width={10} height={h} fill={red2} />
      {/* crane at the top */}
      <rect x={x - 20} y={top - 14} width={w + 40} height={14} fill={red} />
      <line x1={x + w + 18} y1={top - 7} x2={x + w + 120} y2={top - 7} stroke={red} strokeWidth={8} />
      <line x1={x + w / 2} y1={top - 60} x2={x + w + 118} y2={top - 9} stroke={red2} strokeWidth={3} />
      <line x1={x + w / 2} y1={top - 14} x2={x + w / 2} y2={top - 62} stroke={red} strokeWidth={6} />
      {/* access arms to the rocket */}
      {armTo !== undefined ? [0.32, 0.62].map((k, i) => <g key={i}><rect x={armTo} y={base - h * k} width={x - armTo} height={12} fill={red} /><rect x={armTo} y={base - h * k + 12} width={x - armTo} height={4} fill={red2} /></g>) : null}
    </g>
  );
};

/** A chain-link fence along the foreground: posts, top rail and a diamond mesh. */
const Fence: React.FC<{y0: number; y1: number; x0?: number; x1?: number; posts?: number[]}> = ({y0, y1, x0 = -20, x1 = 1940, posts = [120, 560, 1000, 1440, 1880]}) => {
  const id = useUid();
  return (
    <g>
      <defs>
        <pattern id={id + 'm'} width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={26} height={26} fill="none" stroke="#8b939e" strokeWidth={1.6} opacity={0.55} />
        </pattern>
        <linearGradient id={id + 'p'} x1="0" x2="1"><stop offset="0" stopColor="#6c737d" /><stop offset="0.4" stopColor="#c4cad2" /><stop offset="1" stopColor="#555b64" /></linearGradient>
      </defs>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}m)`} />
      <rect x={x0} y={y0 - 6} width={x1 - x0} height={10} fill={`url(#${id}p)`} />
      {posts.map(px => <rect key={px} x={px - 9} y={y0 - 24} width={18} height={y1 - y0 + 60} rx={4} fill={`url(#${id}p)`} />)}
    </g>
  );
};

/**
 * The launch site, drawn on a 1920 x 1080 canvas: sky, hills, the pad with its flame trench, the rocket beside its
 * gantry, and a perimeter fence in front (fence: false leaves it out). clear sets the sky (0 grey rain, 1 blue).
 * clip: show a small clipboard on the fence (wide shots).
 */
export const LaunchSite: React.FC<{clear?: number; fence?: boolean; clip?: boolean; sun?: number}> = ({clear = 1, fence = true, clip = true, sun}) => {
  const id = useUid();
  const k = skyCols(clear);
  const sn = sun ?? clear;
  return (
    <g>
      <defs>
        <linearGradient id={id + 's'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={k.top} /><stop offset="0.6" stopColor={k.mid} /><stop offset="1" stopColor={k.hor} /></linearGradient>
        <linearGradient id={id + 'g'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix('#4c5a44', '#6f8a55', clear)} /><stop offset="1" stopColor={mix('#2e3629', '#465a35', clear)} /></linearGradient>
        <linearGradient id={id + 'c'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix('#8e9298', '#d9d6cf', clear)} /><stop offset="1" stopColor={mix('#5d6167', '#9c988f', clear)} /></linearGradient>
        <radialGradient id={id + 'sun'}><stop offset="0" stopColor="#fff6d8" stopOpacity={0.95} /><stop offset="0.25" stopColor="#ffe7a0" stopOpacity={0.55} /><stop offset="1" stopColor="#ffe7a0" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-900} y={-400} width={3720} height={1300} fill={`url(#${id}s)`} />
      {sn > 0 ? <circle cx={1540} cy={210} r={260} fill={`url(#${id}sun)`} opacity={sn} /> : null}
      {/* clouds, heavier when grey */}
      {[[300, 170, 1.2], [1180, 120, 0.9], [1650, 300, 0.8], [700, 280, 0.7]].map(([cx, cy, s], i) => (
        <g key={i} opacity={lerp(0.85, 0.35, clear)} fill={mix('#9aa1ab', '#f4f7fb', clear)}>
          <ellipse cx={cx} cy={cy} rx={150 * s} ry={38 * s} /><ellipse cx={cx - 70 * s} cy={cy + 6} rx={90 * s} ry={30 * s} /><ellipse cx={cx + 60 * s} cy={cy - 18 * s} rx={95 * s} ry={42 * s} />
        </g>
      ))}
      {/* distant hills */}
      <path d="M-900,690 C-400,640 -200,700 100,650 C300,640 300,640 520,600 C760,560 900,640 1150,610 C1400,580 1600,630 2120,590 C2400,560 2600,620 2820,600 L2820,760 L-900,760 Z" fill={mix('#3e4654', '#5c7aa0', clear)} opacity={0.9} />
      <path d="M-900,720 C-500,700 -200,740 200,690 C500,720 500,720 800,690 C1100,660 1400,720 2120,680 C2400,660 2600,700 2820,690 L2820,780 L-900,780 Z" fill={mix('#3a4436', '#577048', clear)} />
      <rect x={-900} y={760} width={3720} height={700} fill={`url(#${id}g)`} />
      {/* the pad: a concrete platform with a flame trench */}
      <path d="M560,840 L1220,840 L1290,900 L490,900 Z" fill={`url(#${id}c)`} />
      <rect x={490} y={900} width={800} height={26} fill={mix('#4a4e54', '#7d7a72', clear)} />
      <rect x={780} y={846} width={170} height={26} rx={4} fill="#1c1d20" />
      <Gantry x={980} base={840} h={640} armTo={905} />
      <Rocket x={862} base={826} h={620} />
      {/* small hold-down posts */}
      {[808, 916].map(px => <rect key={px} x={px - 7} y={812} width={14} height={30} fill="#5c616a" />)}
      {/* a low building and a water tower off to the right */}
      <rect x={1440} y={700} width={260} height={110} fill={mix('#6b7079', '#c9ccd1', clear)} />
      <rect x={1440} y={700} width={260} height={18} fill={mix('#50555d', '#9aa0a8', clear)} />
      {[0, 1, 2, 3].map(i => <rect key={i} x={1466 + i * 60} y={740} width={34} height={22} fill={mix('#2d3138', '#5b7da5', clear)} />)}
      <g fill={mix('#5b6068', '#b8bcc3', clear)}><rect x={1770} y={560} width={110} height={60} rx={10} /><rect x={1790} y={620} width={8} height={190} /><rect x={1852} y={620} width={8} height={190} /></g>
      {fence ? <Fence y0={850} y1={1300} x0={-900} x1={2820} posts={[-760, -320, 120, 560, 1000, 1440, 1880, 2320, 2760]} /> : null}
      {fence && clip ? <g transform="translate(1440,860) scale(0.16)"><Clipboard /></g> : null}
    </g>
  );
};

/** The flight plan on its clipboard, drawn at (0,0) with size W x H. title/sub are typed onto the top sheet (n letters).
    lift (0..1) raises the top sheet to show an identical one under it. */
export const Clipboard: React.FC<{W?: number; H?: number; title?: string; sub?: string; nT?: number; nS?: number; lift?: number; caret?: boolean; extra?: React.ReactNode}> = ({W = 1120, H = 760, title = '', sub = '', nT = 0, nS = 0, lift = 0, caret, extra}) => {
  const id = useUid();
  const sx = 46, sy = 92, sw = W - 92, sh = H - 130;
  const sheet = (key: string, lifted: number) => {
    // lifting: the sheet folds up over the clip (its scale passes through zero to show its plain back)
    const k = 1 - 1.18 * lifted;
    if (k < 0) return (
      <g key={key} transform={`translate(0,${sy}) scale(1,${k}) translate(0,${-sy})`}>
        <rect x={sx} y={sy} width={sw} height={sh} fill="#d9d0bb" stroke="#bfb397" strokeWidth={2} />
      </g>
    );
    return (
      <g key={key} transform={`translate(0,${sy}) scale(1,${Math.max(0.001, k)}) translate(0,${-sy})`}>
        <rect x={sx + 8} y={sy + 10} width={sw} height={sh} fill="#000" opacity={0.25} />
        <rect x={sx} y={sy} width={sw} height={sh} fill={`url(#${id}p)`} />
        <text x={sx + 46} y={sy + 70} fontFamily={FONT} fontWeight={800} fontSize={30} letterSpacing={6} fill="#8a6a3a">FLIGHT PLAN</text>
        <line x1={sx + 46} y1={sy + 92} x2={sx + sw - 46} y2={sy + 92} stroke="#b9ab8c" strokeWidth={3} />
        {/* ruled lines for the typed title and the checklist */}
        {Array.from({length: 5}, (_, i) => <line key={i} x1={sx + 46} y1={sy + 330 + i * 46} x2={sx + sw - 46} y2={sy + 330 + i * 46} stroke="#cfc3a6" strokeWidth={1.5} />)}
        {['1   fuel the vehicle', '2   arm the range', '3   start the count', '4   lift off'].map((t, i) => (
          <text key={i} x={sx + 60} y={sy + 368 + i * 46} fontFamily={mono} fontSize={24} fill="#6f6550">{t}</text>
        ))}
        {[0, 1, 2, 3].map(i => <rect key={i} x={sx + sw - 110} y={sy + 346 + i * 46} width={24} height={24} rx={3} fill="none" stroke="#9c9077" strokeWidth={2} />)}
        {key === 'top' || key === 'under' ? <>
          <text x={sx + sw / 2} y={sy + 210} fontFamily={FONT} fontWeight={800} fontSize={96} textAnchor="middle" fill={INK}>{title.slice(0, nT)}{caret && nT < title.length && nT > 0 ? '▌' : ''}</text>
          <text x={sx + sw / 2} y={sy + 272} fontFamily={FONT} fontWeight={600} fontSize={32} textAnchor="middle" fill="#4f4a3e">{sub.slice(0, nS)}</text>
          {extra}
        </> : null}
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={id + 'b'} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#9c7a4e" /><stop offset="0.5" stopColor="#84643c" /><stop offset="1" stopColor="#5e4527" /></linearGradient>
        <linearGradient id={id + 'p'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f7f2e6" /><stop offset="1" stopColor="#e7dfcc" /></linearGradient>
        <linearGradient id={id + 'm'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f1f3f6" /><stop offset="0.5" stopColor="#a9b0ba" /><stop offset="1" stopColor="#6b727c" /></linearGradient>
      </defs>
      <rect x={14} y={20} width={W} height={H} rx={28} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={W} height={H} rx={28} fill={`url(#${id}b)`} />
      <rect x={6} y={6} width={W - 12} height={H - 12} rx={24} fill="none" stroke="#b8956a" strokeWidth={3} opacity={0.6} />
      {sheet('under', 0)}
      {sheet('top', lift)}
      {/* the clip */}
      <rect x={W / 2 - 170} y={34} width={340} height={78} rx={16} fill={`url(#${id}m)`} />
      <rect x={W / 2 - 120} y={8} width={240} height={46} rx={20} fill="none" stroke="#8d949f" strokeWidth={12} />
      <rect x={W / 2 - 150} y={92} width={300} height={10} rx={5} fill="#4c525b" opacity={0.6} />
    </g>
  );
};

// ======================================================================================== the café (thin line art)
export const LINE = '#d8d1c2', LINE2 = '#9c968a', FILL = 'rgba(216,209,194,0.06)';
const L: any = {fill: 'none', stroke: LINE, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round'};
/** A person in line art: standing at (x, floor), height h, facing right (dir 1) or left (-1). arm: 0 down, 1 reaching forward, 2 raised. */
export const Person: React.FC<{x: number; floor: number; h?: number; dir?: number; arm?: number; hat?: 'toque' | 'cap' | null; apron?: boolean; tint?: string; o?: number}> = ({x, floor, h = 300, dir = 1, arm = 0, hat = null, apron, tint = 'rgba(216,209,194,0.10)', o = 1}) => {
  const k = h / 300;
  const hy = floor - 270 * k, hr = 24 * k;
  const sh = floor - 228 * k, hip = floor - 120 * k;
  // forward arm angle (radians from straight down), toward dir
  const fa = arm === 0 ? 0.12 : arm === 1 ? 1.25 : 2.6;
  const ax = (a: number, l: number) => x + dir * Math.sin(a) * l, ay = (a: number, l: number) => sh + 8 * k + Math.cos(a) * l;
  const elbowA = fa * 0.7, la = 52 * k, lb = 50 * k;
  const ex = ax(elbowA, la), ey = ay(elbowA, la), hx = ex + dir * Math.sin(fa) * lb, hyy = ey + Math.cos(fa) * lb;
  return (
    <g opacity={o}>
      {/* body: torso as a soft trapezoid, legs */}
      <path d={`M${x - 26 * k},${sh} Q${x},${sh - 12 * k} ${x + 26 * k},${sh} L${x + 22 * k},${hip} L${x - 22 * k},${hip} Z`} fill={tint} {...L} />
      {apron ? <path d={`M${x + dir * 4 * k - 18 * k},${sh + 30 * k} L${x + dir * 4 * k + 18 * k},${sh + 30 * k} L${x + dir * 6 * k + 24 * k},${hip + 40 * k} L${x + dir * 6 * k - 24 * k},${hip + 40 * k} Z`} fill="rgba(240,236,226,0.16)" {...L} strokeWidth={2} /> : null}
      <path d={`M${x - 14 * k},${hip} L${x - 18 * k + dir * 6 * k},${floor} M${x + 14 * k},${hip} L${x + 16 * k + dir * 8 * k},${floor}`} {...L} strokeWidth={6} />
      <path d={`M${x - 18 * k + dir * 6 * k},${floor} l${dir * 18 * k},0 M${x + 16 * k + dir * 8 * k},${floor} l${dir * 18 * k},0`} {...L} strokeWidth={5} />
      {/* back arm hangs, front arm per pose */}
      <path d={`M${x - dir * 18 * k},${sh + 10 * k} L${x - dir * 24 * k},${sh + 96 * k}`} {...L} strokeWidth={5} />
      <path d={`M${x + dir * 18 * k},${sh + 10 * k} L${ex},${ey} L${hx},${hyy}`} {...L} strokeWidth={5} />
      {/* neck, head, and a nose to show which way they face */}
      <line x1={x} y1={sh - 8 * k} x2={x} y2={hy + hr} stroke={LINE} strokeWidth={4} />
      <circle cx={x} cy={hy} r={hr} fill={tint} {...L} />
      <path d={`M${x + dir * hr * 0.9},${hy - 4 * k} l${dir * 7 * k},${6 * k} l${-dir * 7 * k},${3 * k}`} {...L} strokeWidth={2.5} />
      {hat === 'toque' ? <path d={`M${x - 20 * k},${hy - hr * 0.7} L${x - 22 * k},${hy - hr - 22 * k} Q${x - 30 * k},${hy - hr - 48 * k} ${x - 8 * k},${hy - hr - 44 * k} Q${x + 4 * k},${hy - hr - 62 * k} ${x + 16 * k},${hy - hr - 42 * k} Q${x + 34 * k},${hy - hr - 44 * k} ${x + 22 * k},${hy - hr - 20 * k} L${x + 20 * k},${hy - hr * 0.7} Z`} fill="rgba(240,236,226,0.22)" {...L} /> : null}
      {hat === 'cap' ? <path d={`M${x - hr},${hy - hr * 0.3} Q${x},${hy - hr * 1.5} ${x + hr},${hy - hr * 0.3} M${x + dir * hr * 0.6},${hy - hr * 0.4} l${dir * 22 * k},${3 * k}`} {...L} /> : null}
    </g>
  );
};

/** A slip of paper, folded once: at (x, y), size w x h, tilt in degrees. */
export const Slip: React.FC<{x: number; y: number; w?: number; h?: number; tilt?: number; o?: number; fold?: boolean}> = ({x, y, w = 46, h = 30, tilt = 0, o = 1, fold = true}) => (
  <g transform={`translate(${x},${y}) rotate(${tilt})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill={PAPER} stroke="#8a816c" strokeWidth={1.5} />
    {fold ? <line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke="#b3a88f" strokeWidth={1.5} /> : null}
    <line x1={-w / 2 + 6} y1={-3} x2={-4} y2={-3} stroke="#8a816c" strokeWidth={1.5} /><line x1={-w / 2 + 6} y1={5} x2={-8} y2={5} stroke="#8a816c" strokeWidth={1.5} />
  </g>
);

// the café's layout (frame units)
export const CAFE = {floor: 900, ceil: 300, wallX: 860, wallW: 40, hatchTop: 560, hatchBot: 700, counterX: 1060, counterW: 210, cookX: 660, workerX: 975, door: 1740};
/** The kitchen side (left of the wall, wall and hatch included). cookTurn 0 faces the hatch, 1 faces the machine. cups: coffees made. */
export const Kitchen: React.FC<{cookTurn?: number; cups?: number; steam?: number}> = ({cookTurn = 0, cups = 0, steam = 0}) => {
  const {floor, ceil, wallX, wallW, hatchTop, hatchBot, cookX} = CAFE;
  return (
    <g>
      <line x1={110} y1={floor} x2={wallX} y2={floor} {...L} />
      <line x1={110} y1={ceil} x2={wallX} y2={ceil} {...L} />
      {/* bench and coffee machine */}
      <path d={`M140,700 L420,700 L420,712 L140,712 Z M150,712 L150,${floor} M410,712 L410,${floor}`} {...L} fill={FILL} />
      <path d="M170,700 L170,560 Q170,540 190,540 L300,540 Q320,540 320,560 L320,700" {...L} fill="rgba(216,209,194,0.08)" />
      <rect x={185} y={555} width={120} height={40} rx={6} {...L} strokeWidth={2} />
      <path d="M230,640 L230,620 L262,620 L262,640" {...L} strokeWidth={2.5} />
      <circle cx={290} cy={575} r={7} {...L} strokeWidth={2} />
      {Array.from({length: cups}, (_, i) => (
        <g key={i}><path d={`M${228 + i * 70},676 L${232 + i * 70},698 L${258 + i * 70},698 L${262 + i * 70},676 Z M${262 + i * 70},682 q10,0 10,8 q0,7 -10,7`} {...L} strokeWidth={2.5} fill="rgba(255,191,94,0.18)" />
          {steam > 0 ? <path d={`M${238 + i * 70},668 q-6,-12 2,-22 q8,-10 0,-22 M${252 + i * 70},668 q-6,-12 2,-22 q8,-10 0,-22`} fill="none" stroke={LINE2} strokeWidth={2} opacity={steam} /> : null}
        </g>
      ))}
      {/* the order board on the wall */}
      <rect x={430} y={370} width={210} height={140} rx={6} {...L} fill={FILL} />
      {[0, 1, 2].map(i => <line key={i} x1={450} y1={400 + i * 34} x2={610 - i * 30} y2={400 + i * 34} stroke={LINE2} strokeWidth={2} />)}
      {/* a shelf of cups */}
      <line x1={150} y1={440} x2={360} y2={440} {...L} />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M${170 + i * 48},440 l3,-22 l24,0 l3,22`} {...L} strokeWidth={2} />)}
      {/* the cook */}
      <Person x={cookX} floor={floor} h={310} dir={cookTurn < 0.5 ? 1 : -1} arm={cookTurn < 0.5 ? 0 : 1} hat="toque" apron />
      {/* the wall, with the hatch cut through it */}
      <path d={`M${wallX},${ceil} L${wallX},${hatchTop} M${wallX + wallW},${ceil} L${wallX + wallW},${hatchTop} M${wallX},${hatchTop} L${wallX + wallW},${hatchTop} M${wallX},${hatchBot} L${wallX + wallW},${hatchBot} M${wallX},${hatchBot} L${wallX},${floor} M${wallX + wallW},${hatchBot} L${wallX + wallW},${floor}`} {...L} strokeWidth={3.5} />
      <rect x={wallX} y={ceil} width={wallW} height={hatchTop - ceil} fill="rgba(216,209,194,0.12)" />
      <rect x={wallX} y={hatchBot} width={wallW} height={floor - hatchBot} fill="rgba(216,209,194,0.12)" />
      <rect x={wallX - 14} y={hatchBot} width={wallW + 28} height={10} {...L} fill="rgba(216,209,194,0.18)" />
    </g>
  );
};
/** The dining side: the counter, the counter worker, three customers, the street door, chatter. workerTurn 0 faces the hatch, 1 a customer. */
export const Dining: React.FC<{workerTurn?: number; wave?: number; chatter?: number}> = ({workerTurn = 0, wave = 0, chatter = 1}) => {
  const {floor, ceil, wallX, wallW, counterX, counterW, workerX, door} = CAFE;
  return (
    <g>
      <line x1={wallX + wallW} y1={floor} x2={1860} y2={floor} {...L} />
      <line x1={wallX + wallW} y1={ceil} x2={1860} y2={ceil} {...L} />
      {/* a lamp */}
      <path d={`M1380,${ceil} L1380,${ceil + 60} M1350,${ceil + 90} Q1380,${ceil + 50} 1410,${ceil + 90} Z`} {...L} fill="rgba(255,191,94,0.12)" />
      {/* the counter worker, then the counter in front */}
      <Person x={workerX} floor={floor} h={300} dir={workerTurn < 0.5 ? -1 : 1} arm={wave > 0.5 ? 2 : workerTurn < 0.5 ? 1 : 0} hat="cap" />
      <path d={`M${counterX},700 L${counterX + counterW},700 L${counterX + counterW},${floor} L${counterX},${floor} Z`} {...L} fill="rgba(216,209,194,0.10)" />
      <rect x={counterX - 12} y={690} width={counterW + 24} height={12} {...L} fill="rgba(216,209,194,0.2)" />
      <path d={`M${counterX + 60},690 l0,-34 l40,0 l0,34 M${counterX + 70},656 l20,-16`} {...L} strokeWidth={2} />
      {/* customers */}
      <Person x={1380} floor={floor} h={290} dir={-1} arm={1} />
      <Person x={1520} floor={floor} h={316} dir={-1} />
      <Person x={1650} floor={floor} h={270} dir={-1} />
      {/* chatter marks */}
      {chatter > 0 ? [[1420, 610], [1560, 588], [1690, 640]].map(([cx, cy], i) => (
        <g key={i} opacity={chatter}><path d={`M${cx},${cy} q12,-10 24,0 M${cx + 6},${cy - 14} q12,-10 24,0`} fill="none" stroke={LINE2} strokeWidth={2.5} strokeLinecap="round" /></g>
      )) : null}
      {/* the street door */}
      <path d={`M${door},${floor} L${door},${ceil + 140} L${door + 110},${ceil + 140} L${door + 110},${floor}`} {...L} strokeWidth={3.5} />
      <rect x={door + 16} y={ceil + 160} width={78} height={150} rx={4} {...L} strokeWidth={2} fill="rgba(94,196,182,0.08)" />
      <circle cx={door + 92} cy={760} r={6} {...L} strokeWidth={2} />
    </g>
  );
};

// ======================================================================================== the world token in 2D
/** The brass token seen from above: a disc with a small globe and a numeral. ghost: translucent. */
export const Token2D: React.FC<{x: number; y: number; r?: number; n?: number | string; ghost?: boolean; o?: number}> = ({x, y, r = 34, n = 1, ghost, o = 1}) => {
  const id = useUid();
  return (
    <g opacity={o * (ghost ? 0.45 : 1)}>
      <defs><radialGradient id={id} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor={BRASS3} /><stop offset="0.55" stopColor={BRASS} /><stop offset="1" stopColor={BRASS2} /></radialGradient></defs>
      <circle cx={x + 3} cy={y + 5} r={r} fill="#000" opacity={0.3} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke={BRASS2} strokeWidth={2.5} strokeDasharray={ghost ? '5 4' : undefined} />
      <circle cx={x} cy={y} r={r * 0.78} fill="none" stroke={BRASS2} strokeWidth={1.5} opacity={0.7} />
      <circle cx={x - r * 0.28} cy={y - r * 0.1} r={r * 0.3} fill="none" stroke="#6d5320" strokeWidth={1.5} />
      <path d={`M${x - r * 0.58},${y - r * 0.1} L${x + r * 0.02},${y - r * 0.1} M${x - r * 0.28},${y - r * 0.4} Q${x - r * 0.12},${y - r * 0.1} ${x - r * 0.28},${y + r * 0.2}`} stroke="#6d5320" strokeWidth={1.2} fill="none" />
      <text x={x + r * 0.32} y={y + r * 0.3} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={r * 0.8} fill="#4a3810">{n}</text>
    </g>
  );
};
