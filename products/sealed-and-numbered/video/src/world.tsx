// The harbour and the open sea, built once and reused at every scale (outline: "the world is a harbour and its fleet at sea").
// Every piece is an SVG group drawn about its own origin; place it with x, y and s. Lamps glow; the water carries reflections.
// Crews are never drawn: only ships, flags, lamps, bells and the things on deck.
import React from 'react';
import {C, FONT, MONO, HAND, rgba, rnd, useS} from './kit';

type S_ = ReturnType<typeof useS>;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
/** Frames since a cue. */
export const since = (S: S_, k: string | number, d = 0) => S.f - S.at(k, d);
/** The world's ambient clock (swell, drifting light): it stops when a pause beat's countdown starts. */
export const worldT = (S: S_) => {
  const g = S.gaps[0];
  if (!g) return S.f;
  return Math.min(S.f, Math.round((g.at + 0.2) * S.fps));
};

// ---------------------------------------------------------------- shared paint
export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="wLamp"><stop offset="0" stopColor="#fff4d6" stopOpacity={0.95} /><stop offset="0.25" stopColor={C.lamp} stopOpacity={0.55} /><stop offset="1" stopColor={C.lamp} stopOpacity={0} /></radialGradient>
    <radialGradient id="wGreen"><stop offset="0" stopColor="#e6ffe9" stopOpacity={0.95} /><stop offset="0.25" stopColor={C.green} stopOpacity={0.6} /><stop offset="1" stopColor={C.green} stopOpacity={0} /></radialGradient>
    <radialGradient id="wRed"><stop offset="0" stopColor="#ffe3e7" stopOpacity={0.95} /><stop offset="0.25" stopColor={C.red} stopOpacity={0.6} /><stop offset="1" stopColor={C.red} stopOpacity={0} /></radialGradient>
    <radialGradient id="wTeal"><stop offset="0" stopColor="#dffaf6" stopOpacity={0.9} /><stop offset="0.3" stopColor={C.teal} stopOpacity={0.5} /><stop offset="1" stopColor={C.teal} stopOpacity={0} /></radialGradient>
    <linearGradient id="wHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#36536f" /><stop offset="1" stopColor="#172636" /></linearGradient>
    <linearGradient id="wHullDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2c3a" /><stop offset="1" stopColor="#0d151e" /></linearGradient>
    <linearGradient id="wHouse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9cfb8" /><stop offset="1" stopColor="#a99f8a" /></linearGradient>
    <linearGradient id="wStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d6c7a" /><stop offset="1" stopColor="#323e4a" /></linearGradient>
    <linearGradient id="wRock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4b5560" /><stop offset="1" stopColor="#1f262d" /></linearGradient>
    <linearGradient id="wBrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8c96a" /><stop offset="1" stopColor="#9c7a26" /></linearGradient>
    <linearGradient id="wSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07111c" /><stop offset="1" stopColor="#1b3048" /></linearGradient>
    <linearGradient id="wSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#173049" /><stop offset="0.35" stopColor="#10233a" /><stop offset="1" stopColor="#091523" /></linearGradient>
    <linearGradient id="wDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#13243b" /><stop offset="0.55" stopColor="#5b5f78" /><stop offset="0.85" stopColor="#d98f6a" /><stop offset="1" stopColor="#f2c58a" /></linearGradient>
    <linearGradient id="wPaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3ebd9" /><stop offset="1" stopColor="#e1d4b8" /></linearGradient>
    <filter id="wSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
    <filter id="wShadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000" floodOpacity="0.45" /></filter>
  </defs>
);

/** A glow plus a hard core. kind: lamp (warm), green, red, teal, off. */
export const Lamp: React.FC<{x: number; y: number; r?: number; kind?: 'lamp' | 'green' | 'red' | 'teal' | 'off'; o?: number; glow?: number}> = ({x, y, r = 6, kind = 'lamp', o = 1, glow = 1}) => {
  if (kind === 'off') return <circle cx={x} cy={y} r={r} fill="#26323d" stroke="#0b1118" strokeWidth={r * 0.3} opacity={o} />;
  const col = kind === 'lamp' ? C.lamp : kind === 'green' ? C.green : kind === 'red' ? C.red : C.teal;
  const g = kind === 'lamp' ? 'wLamp' : kind === 'green' ? 'wGreen' : kind === 'red' ? 'wRed' : 'wTeal';
  return <g opacity={o}>
    {glow > 0 ? <circle cx={x} cy={y} r={r * 5 * glow} fill={`url(#${g})`} /> : null}
    <circle cx={x} cy={y} r={r} fill={col} />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} fill="#fff" opacity={0.7} />
  </g>;
};

/** Sky above a horizon at y = h: dark blue with a few fixed stars. */
export const Sky: React.FC<{h: number; x0?: number; x1?: number; y0?: number; dawn?: number; stars?: number}> = ({h, x0 = 0, x1 = 1920, y0 = 0, dawn = 0, stars = 60}) => (
  <g>
    <rect x={x0} y={y0} width={x1 - x0} height={h - y0} fill="url(#wSky)" />
    {dawn > 0 ? <rect x={x0} y={y0} width={x1 - x0} height={h - y0} fill="url(#wDawn)" opacity={dawn} /> : null}
    {Array.from({length: stars}, (_, i) => {
      const sx = x0 + rnd('stx' + i) * (x1 - x0), sy = y0 + rnd('sty' + i) * (h - y0) * 0.85;
      return <circle key={i} cx={sx} cy={sy} r={0.8 + rnd('str' + i) * 1.4} fill="#dfe9ff" opacity={(0.25 + rnd('sto' + i) * 0.5) * (1 - dawn)} />;
    })}
  </g>
);

/** Open water from y = h down to y1, with swell lines that drift with the world clock (t). */
export const Water: React.FC<{h: number; y1?: number; x0?: number; x1?: number; t?: number; n?: number; calm?: number}> = ({h, y1 = 1080, x0 = 0, x1 = 1920, t = 0, n = 22, calm = 0}) => (
  <g>
    <rect x={x0} y={h} width={x1 - x0} height={y1 - h} fill="url(#wSea)" />
    <line x1={x0} y1={h} x2={x1} y2={h} stroke="#3d5a78" strokeWidth={2} opacity={0.8} />
    {Array.from({length: n}, (_, i) => {
      const k = i / n, y = h + Math.pow(k, 1.6) * (y1 - h) + 6;
      const len = 60 + k * 260, gap = 140 + k * 300, ph = rnd('wp' + i) * gap + t * (0.4 + k * 1.2);
      const amp = (1 + k * 4) * (1 - calm);
      let d = '';
      for (let x = x0 - gap + (ph % gap); x < x1; x += gap) d += `M ${x.toFixed(0)} ${y.toFixed(1)} q ${len / 2} ${-amp} ${len} 0 `;
      return <path key={i} d={d} fill="none" stroke={i % 3 ? '#2a4a69' : '#3a628a'} strokeWidth={1 + k * 2.2} strokeLinecap="round" opacity={0.35 + 0.4 * k} />;
    })}
  </g>
);

/** A vertical shimmer of reflected light on the water below a lamp. */
export const Reflection: React.FC<{x: number; y: number; len?: number; w?: number; color?: string; o?: number; t?: number}> = ({x, y, len = 120, w = 10, color = C.lamp, o = 0.6, t = 0}) => (
  <g opacity={o}>
    {Array.from({length: 7}, (_, i) => {
      const yy = y + (i + 0.5) * (len / 7), ww = w * (1 - i / 9) * (0.7 + 0.3 * Math.sin(t / 9 + i * 1.7));
      return <rect key={i} x={x - ww} y={yy} width={ww * 2} height={Math.max(2, len / 24)} rx={2} fill={color} opacity={0.65 - i * 0.07} />;
    })}
  </g>
);

// ---------------------------------------------------------------- ships
type LampKind = 'lamp' | 'green' | 'red' | 'teal' | 'off';
export type ShipProps = {x: number; y: number; s?: number; lamp?: LampKind; lampGlow?: number; windows?: number; dark?: boolean; flip?: boolean; flags?: string[]; hull?: string; reflect?: boolean; t?: number; o?: number; children?: React.ReactNode; tender?: boolean};
/** A small coaster, side view, bow to the right; origin on the waterline at midships. About 320 long at s = 1. */
export const Ship: React.FC<ShipProps> = ({x, y, s = 1, lamp = 'lamp', lampGlow = 1, windows = 1, dark, flip, flags, hull, reflect = true, t = 0, o = 1, children, tender}) => {
  const lit = dark ? 0 : windows;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      {reflect ? <g opacity={0.28} transform="scale(1,-0.55) translate(0,-14)">
        <path d="M -150 -32 L 132 -32 L 160 -46 Q 150 -10 118 12 L -134 12 Q -148 8 -152 -6 Z" fill={hull || '#36536f'} />
      </g> : null}
      {/* mast, yard and stays */}
      <line x1={-6} y1={-96} x2={-6} y2={-214} stroke="#9fb0bf" strokeWidth={4} />
      <line x1={-40} y1={-176} x2={28} y2={-176} stroke="#9fb0bf" strokeWidth={3} />
      <path d="M -6 -210 L 150 -40 M -6 -210 L -146 -32" stroke="#6b7f92" strokeWidth={1.6} fill="none" />
      {flags ? flags.map((c, i) => {
        const fx = 10 + i * 30, fy = -196 + i * 32;
        return <path key={i} d={`M ${fx} ${fy} l 22 6 l -4 8 l 4 8 l -22 -2 Z`} fill={c} stroke="#0b1118" strokeWidth={1.2} />;
      }) : null}
      {/* hull */}
      <path d="M -150 -32 L 132 -32 L 160 -46 Q 150 -10 118 12 L -134 12 Q -148 8 -152 -6 Z" fill={dark ? 'url(#wHullDark)' : hull || 'url(#wHull)'} stroke="#0b1118" strokeWidth={3} strokeLinejoin="round" />
      <path d="M -150 -32 L 132 -32 L 160 -46" fill="none" stroke={C.brass} strokeWidth={2.5} opacity={dark ? 0.35 : 0.9} />
      <path d="M -138 4 L 124 4" stroke="#7a3340" strokeWidth={6} opacity={0.55} />
      {Array.from({length: 5}, (_, i) => <circle key={i} cx={-110 + i * 50} cy={-14} r={4.5} fill={lit > 0 ? C.lamp : '#1a2530'} opacity={lit > 0 ? 0.45 + 0.55 * lit : 1} stroke="#0b1118" strokeWidth={1.5} />)}
      {/* deckhouse and bridge */}
      <rect x={-70} y={-74} width={96} height={42} rx={3} fill={dark ? '#5d5a52' : 'url(#wHouse)'} stroke="#0b1118" strokeWidth={2.5} />
      <rect x={-48} y={-98} width={60} height={26} rx={3} fill={dark ? '#5d5a52' : 'url(#wHouse)'} stroke="#0b1118" strokeWidth={2.5} />
      {[-62, -40, -18, 4].map((wx) => <rect key={wx} x={wx} y={-64} width={14} height={12} rx={2} fill={lit > 0 ? C.lamp : '#2a3440'} opacity={lit > 0 ? 0.5 + 0.5 * lit : 1} />)}
      {[-42, -22, -2].map((wx) => <rect key={wx} x={wx} y={-92} width={12} height={10} rx={2} fill={lit > 0 ? '#ffe9b8' : '#2a3440'} opacity={lit > 0 ? 0.5 + 0.5 * lit : 1} />)}
      {/* derrick and hatch */}
      <rect x={52} y={-44} width={60} height={12} rx={2} fill="#4d4436" stroke="#0b1118" strokeWidth={2} />
      <line x1={40} y1={-32} x2={96} y2={-120} stroke="#8a97a3" strokeWidth={3} />
      {tender ? <g transform="translate(-118,-38)">
        <path d="M -20 0 L 22 0 Q 18 10 10 12 L -14 12 Q -22 8 -20 0 Z" fill="#7a5a3a" stroke="#0b1118" strokeWidth={1.6} />
        <line x1={0} y1={0} x2={0} y2={-26} stroke="#9fb0bf" strokeWidth={2} />
      </g> : null}
      {children}
      {/* masthead lamp, drawn last so its glow sits over the rigging */}
      <Lamp x={-6} y={-218} r={7} kind={dark ? 'off' : lamp} glow={lampGlow} />
    </g>
  );
};

/** The same ship from above, for fleets: bow to the right; origin at its centre; about 34 long at s = 1. */
export const ShipTop: React.FC<{x: number; y: number; s?: number; a?: number; lamp?: LampKind; deck?: string; o?: number; wake?: boolean}> = ({x, y, s = 1, a = 0, lamp = 'lamp', deck = '#3a5571', o = 1, wake = true}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    {wake ? <path d="M -16 -3 L -40 -9 M -16 3 L -40 9" stroke="#7fa6c8" strokeWidth={1.6} opacity={0.4} strokeLinecap="round" /> : null}
    <path d="M -17 0 Q -16 -7 -6 -7 L 9 -6 Q 19 -2 20 0 Q 19 2 9 6 L -6 7 Q -16 7 -17 0 Z" fill={deck} stroke="#0b1118" strokeWidth={1.6} />
    <rect x={-9} y={-4} width={9} height={8} rx={1.5} fill="#c9bfa8" />
    {lamp !== 'off' ? <Lamp x={-3} y={0} r={2.4} kind={lamp} glow={0.9} /> : <circle cx={-3} cy={0} r={2.4} fill="#26323d" />}
  </g>
);

/** A small harbour tug, side view, bow right; origin on the waterline. About 150 long at s = 1. */
export const Tug: React.FC<{x: number; y: number; s?: number; flip?: boolean; lamp?: LampKind; t?: number}> = ({x, y, s = 1, flip, lamp = 'lamp'}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <g opacity={0.25} transform="scale(1,-0.5) translate(0,-10)"><path d="M -72 -20 L 60 -20 Q 82 -20 78 -6 Q 70 10 50 12 L -60 12 Q -76 8 -72 -20 Z" fill="#a04a3a" /></g>
    <path d="M -72 -20 L 60 -20 Q 82 -20 78 -6 Q 70 10 50 12 L -60 12 Q -76 8 -72 -20 Z" fill="#a04a3a" stroke="#0b1118" strokeWidth={3} />
    <path d="M -74 -14 Q 4 -8 80 -14" fill="none" stroke="#2b1b16" strokeWidth={7} />
    {Array.from({length: 5}, (_, i) => <circle key={i} cx={-56 + i * 26} cy={-14} r={5.5} fill="#2b1b16" stroke="#0b1118" strokeWidth={1} />)}
    <rect x={-34} y={-58} width={48} height={38} rx={4} fill="url(#wHouse)" stroke="#0b1118" strokeWidth={2.5} />
    <rect x={-28} y={-52} width={14} height={12} rx={2} fill={C.lamp} opacity={0.85} /><rect x={-8} y={-52} width={14} height={12} rx={2} fill={C.lamp} opacity={0.85} />
    <rect x={-56} y={-44} width={14} height={24} rx={2} fill="#2b2b2b" stroke="#0b1118" strokeWidth={2} />
    <line x1={-10} y1={-58} x2={-10} y2={-92} stroke="#9fb0bf" strokeWidth={3} />
    <Lamp x={-10} y={-95} r={5} kind={lamp} />
  </g>
);

/** The raider: a black-sailed ship with a red edge to its sail (illustration). Side view, bow right. */
export const Raider: React.FC<{x: number; y: number; s?: number; flip?: boolean; o?: number}> = ({x, y, s = 1, flip, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
    <g opacity={0.25} transform="scale(1,-0.5) translate(0,-10)"><path d="M -110 -18 L 100 -18 L 126 -30 Q 110 4 84 10 L -96 10 Q -112 4 -110 -18 Z" fill="#141414" /></g>
    <line x1={-10} y1={-18} x2={-10} y2={-250} stroke="#2a2a2a" strokeWidth={6} />
    <path d="M -2 -236 Q 90 -150 10 -40 L -2 -40 Z" fill={C.raider} stroke={C.red} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -18 -220 Q -110 -140 -24 -44 L -18 -44 Z" fill={C.raider} stroke={C.red} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -110 -18 L 100 -18 L 126 -30 Q 110 4 84 10 L -96 10 Q -112 4 -110 -18 Z" fill="#161616" stroke="#000" strokeWidth={3} />
    <path d="M -110 -18 L 100 -18 L 126 -30" fill="none" stroke={C.red} strokeWidth={2} opacity={0.7} />
    <path d="M -10 -250 l 34 8 l -34 8 Z" fill={C.red} />
  </g>
);

/** A weather buoy with a dish; tilt 0 is the dish resting, 1 raised to the sky. Origin on the waterline. */
export const Buoy: React.FC<{x: number; y: number; s?: number; tilt?: number; lamp?: LampKind; label?: string; t?: number}> = ({x, y, s = 1, tilt = 0, lamp = 'off', label}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={84} ry={14} fill="#000" opacity={0.3} />
    <path d="M -80 -10 Q 0 -36 80 -10 L 66 14 Q 0 30 -66 14 Z" fill={C.brass} stroke="#0b1118" strokeWidth={3} />
    <path d="M -80 -10 Q 0 -36 80 -10" fill="none" stroke="#f1d58a" strokeWidth={3} opacity={0.6} />
    <path d="M -30 -26 L -14 -150 M 30 -26 L 14 -150 M -24 -70 L 24 -70 M -18 -114 L 18 -114 M -24 -70 L 18 -114 M 24 -70 L -18 -114" stroke="#9fb0bf" strokeWidth={4} fill="none" />
    <rect x={-22} y={-160} width={44} height={14} rx={3} fill="#5d6c7a" stroke="#0b1118" strokeWidth={2} />
    <g transform={`translate(0,-160) rotate(${-50 + 50 * (1 - tilt)})`}>
      <line x1={0} y1={0} x2={0} y2={-26} stroke="#9fb0bf" strokeWidth={4} />
      <path d="M -34 -30 Q 0 -6 34 -30" fill="#dfe6ec" stroke="#0b1118" strokeWidth={2.5} />
      <line x1={0} y1={-22} x2={0} y2={-44} stroke="#0b1118" strokeWidth={2} /><circle cx={0} cy={-46} r={4} fill="#0b1118" />
    </g>
    <Lamp x={34} y={-150} r={6} kind={lamp} />
    {label ? <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#1d2733">{label}</text> : null}
  </g>
);

// ---------------------------------------------------------------- the harbour
/** Stone blocks: a wall face from (x, y) of size w by h. */
export const Blocks: React.FC<{x: number; y: number; w: number; h: number; bw?: number; bh?: number; seed?: string; o?: number; fill?: string}> = ({x, y, w, h, bw = 70, bh = 34, seed = 'b', o = 1, fill = 'url(#wStone)'}) => {
  const rows = Math.ceil(h / bh), out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * bw / 2;
    for (let c = -1; c * bw < w + bw; c++) {
      const bx = x + c * bw + off, by = y + r * bh;
      const x0 = Math.max(x, bx), x1 = Math.min(x + w, bx + bw - 3);
      if (x1 - x0 < 6) continue;
      out.push(<rect key={`${r}-${c}`} x={x0} y={by} width={x1 - x0} height={Math.min(bh - 3, y + h - by)} rx={3} fill={fill} opacity={0.82 + rnd(seed + r + '-' + c) * 0.18} />);
    }
  }
  return <g opacity={o}><rect x={x} y={y} width={w} height={h} fill="#1e2832" />{out}</g>;
};

/** A bollard on a quay; origin at its foot. */
export const Bollard: React.FC<{x: number; y: number; s?: number; label?: string}> = ({x, y, s = 1, label}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-22} y={-14} width={44} height={14} rx={3} fill="#1b232b" stroke="#0b1118" strokeWidth={2} />
    <path d="M -16 -14 L -16 -50 Q -16 -62 -26 -64 L 26 -64 Q 16 -62 16 -50 L 16 -14 Z" fill="#2c3946" stroke="#0b1118" strokeWidth={3} />
    <rect x={-28} y={-70} width={56} height={10} rx={4} fill="#3b4a58" stroke="#0b1118" strokeWidth={2.5} />
    {label ? <g><rect x={-46} y={-44} width={92} height={28} rx={5} fill={C.paper} stroke="#8d8574" strokeWidth={1.5} /><text x={0} y={-23} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={21} fill={C.ink}>{label}</text></g> : null}
  </g>
);

/** The harbour master's office: two storeys, a gable roof, lit windows, a signal mast and its lamp. Origin at the foot, centre. */
export const Office: React.FC<{x: number; y: number; s?: number; lamp?: LampKind; lit?: number; flags?: string[]; mastLamp?: LampKind}> = ({x, y, s = 1, lit = 1, flags, mastLamp = 'lamp'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-110} y={-200} width={220} height={200} fill="#3c4856" stroke="#0b1118" strokeWidth={3} />
    <path d="M -126 -198 L 0 -270 L 126 -198 Z" fill="#2a333d" stroke="#0b1118" strokeWidth={3} strokeLinejoin="round" />
    <rect x={-110} y={-108} width={220} height={8} fill="#2a333d" />
    {[-80, -30, 20, 70].map((wx, i) => <g key={'u' + i}><rect x={wx - 10} y={-176} width={30} height={42} rx={2} fill={rgba(C.lamp, 0.25 + 0.75 * lit * (i === 2 ? 1 : 0.8))} stroke="#0b1118" strokeWidth={2} /><line x1={wx + 5} y1={-176} x2={wx + 5} y2={-134} stroke="#0b1118" strokeWidth={1.5} /></g>)}
    {[-80, 70].map((wx, i) => <rect key={'l' + i} x={wx - 10} y={-80} width={30} height={42} rx={2} fill={rgba(C.lamp, 0.2 + 0.7 * lit)} stroke="#0b1118" strokeWidth={2} />)}
    <rect x={-22} y={-70} width={44} height={70} rx={3} fill="#22303c" stroke="#0b1118" strokeWidth={2} />
    <circle cx={0} cy={-226} r={16} fill={C.paper} stroke="#0b1118" strokeWidth={2.5} />
    <line x1={0} y1={-226} x2={0} y2={-237} stroke={C.ink} strokeWidth={2} /><line x1={0} y1={-226} x2={8} y2={-222} stroke={C.ink} strokeWidth={2} />
    {/* signal mast on the roof */}
    <line x1={86} y1={-214} x2={86} y2={-360} stroke="#9fb0bf" strokeWidth={5} />
    <line x1={60} y1={-330} x2={112} y2={-330} stroke="#9fb0bf" strokeWidth={3} />
    {flags ? flags.map((c, i) => <path key={i} d={`M 86 ${-322 + i * 26} l 30 6 l -6 8 l 6 8 l -30 -2 Z`} fill={c} stroke="#0b1118" strokeWidth={1.2} />) : null}
    <Lamp x={86} y={-366} r={8} kind={mastLamp} />
  </g>
);

/** A lighthouse at the end of a breakwater; beam 0..1 shows its light. Origin at its foot. */
export const Lighthouse: React.FC<{x: number; y: number; s?: number; beam?: number; ang?: number}> = ({x, y, s = 1, beam = 0, ang = -8}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {beam > 0 ? <path d={`M 0 -186 L 900 ${-186 + Math.tan(ang * Math.PI / 180) * 900 - 60} L 900 ${-186 + Math.tan(ang * Math.PI / 180) * 900 + 60} Z`} fill={rgba(C.lamp, 0.12 * beam)} /> : null}
    <path d="M -30 0 L -20 -160 L 20 -160 L 30 0 Z" fill="#d9d2c2" stroke="#0b1118" strokeWidth={3} />
    {[-130, -90, -50].map(yy => <path key={yy} d={`M ${-30 + (yy + 160) * 0.0625 * -1 + 0} ${yy} L ${30 - (yy + 160) * 0.0625 * -1} ${yy}`} stroke={C.red} strokeWidth={14} opacity={0.85} />)}
    <rect x={-28} y={-168} width={56} height={10} fill="#2a333d" />
    <rect x={-18} y={-198} width={36} height={30} fill={rgba(C.lamp, 0.85)} stroke="#0b1118" strokeWidth={2.5} />
    <path d="M -22 -198 L 0 -218 L 22 -198 Z" fill="#2a333d" stroke="#0b1118" strokeWidth={2.5} />
    <Lamp x={0} y={-184} r={9} kind="lamp" glow={1.4} />
  </g>
);

/** A dockside crane, silhouette. Origin at its foot. */
export const Crane: React.FC<{x: number; y: number; s?: number; jib?: number}> = ({x, y, s = 1, jib = -18}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={0.9}>
    <path d="M -26 0 L -10 -170 L 10 -170 L 26 0" fill="none" stroke="#2b3a49" strokeWidth={7} />
    <path d="M -18 -60 L 18 -110 M 18 -60 L -18 -110" stroke="#2b3a49" strokeWidth={4} />
    <rect x={-24} y={-200} width={48} height={32} fill="#2b3a49" />
    <g transform={`translate(0,-190) rotate(${jib})`}><line x1={-40} y1={0} x2={190} y2={0} stroke="#2b3a49" strokeWidth={8} /><line x1={170} y1={0} x2={170} y2={60} stroke="#2b3a49" strokeWidth={2} /></g>
  </g>
);

/** The harbour seen from the sea: quay wall, warehouses, the office with its mast, cranes, and the lighthouse on the breakwater.
    Origin at the quay edge, water level; the harbour lies to the left (x < 0), the breakwater runs right. About 760 wide at s = 1. */
export const Harbour: React.FC<{x: number; y: number; s?: number; lit?: number; mastLamp?: LampKind; flags?: string[]; beam?: number; children?: React.ReactNode; wallSeed?: string; label?: string; breakwater?: boolean}> = ({x, y, s = 1, lit = 1, mastLamp = 'lamp', flags, beam = 0, children, wallSeed = 'hw', label, breakwater = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* reflections of the lit windows */}
    <Reflection x={-240} y={6} len={90} w={14} o={0.35 * lit} />
    <Reflection x={-500} y={6} len={70} w={10} o={0.3 * lit} />
    {/* back row: warehouses and cranes */}
    <rect x={-700} y={-150} width={170} height={110} fill="#26313c" stroke="#0b1118" strokeWidth={2} />
    <path d="M -700 -150 L -615 -190 L -530 -150 Z" fill="#1f2932" />
    {[-680, -640, -600, -560].map(wx => <rect key={wx} x={wx} y={-126} width={18} height={14} rx={2} fill={rgba(C.lamp, 0.15 + 0.5 * lit)} />)}
    <Crane x={-470} y={-40} s={0.9} />
    <Crane x={-120} y={-40} s={0.75} jib={-28} />
    {/* the office */}
    <Office x={-300} y={-40} lit={lit} mastLamp={mastLamp} flags={flags} />
    {/* quay wall and its edge */}
    <rect x={-760} y={-40} width={760} height={12} fill="#6b7886" />
    <Blocks x={-760} y={-28} w={760} h={40} bw={64} bh={20} seed={wallSeed} />
    {/* breakwater and lighthouse */}
    {breakwater ? <><path d="M 0 -26 L 300 -18 L 330 12 L 0 12 Z" fill="url(#wStone)" stroke="#0b1118" strokeWidth={2} />
    <Lighthouse x={290} y={-18} s={0.7} beam={beam} /></> : null}
    {children}
    {label ? <text x={-300} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.dim} letterSpacing={3}>{label}</text> : null}
  </g>
);

/** The harbour master's relay station on a rock: a hut, a tall lattice mast, a lamp at the top. Origin at the waterline. */
export const RelayRock: React.FC<{x: number; y: number; s?: number; lamp?: LampKind; crack?: number; hutLamp?: LampKind}> = ({x, y, s = 1, lamp = 'lamp', crack = 0, hutLamp = 'lamp'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g opacity={0.25} transform="scale(1,-0.5)"><path d="M -150 0 L -110 -50 L -60 -70 L -10 -96 L 50 -80 L 110 -46 L 160 0 Z" fill="#3b4652" /></g>
    <path d="M -150 2 L -110 -50 L -60 -70 L -10 -96 L 50 -80 L 110 -46 L 160 2 Z" fill="url(#wRock)" stroke="#0b1118" strokeWidth={3} strokeLinejoin="round" />
    <path d="M -100 -40 L -60 -60 M 10 -84 L 60 -60 M 80 -40 L 120 -20" stroke="#6b7682" strokeWidth={2} opacity={0.5} />
    <rect x={-60} y={-130} width={70} height={50} fill="#3c4856" stroke="#0b1118" strokeWidth={2.5} />
    <path d="M -66 -128 L -25 -152 L 16 -128 Z" fill="#2a333d" stroke="#0b1118" strokeWidth={2} />
    <rect x={-46} y={-118} width={18} height={14} rx={2} fill={hutLamp === 'off' ? '#2a3440' : rgba(C.lamp, 0.85)} />
    {/* lattice mast */}
    <path d="M 30 -90 L 50 -360 L 70 -90" fill="none" stroke="#9fb0bf" strokeWidth={4} />
    {Array.from({length: 9}, (_, i) => { const y0 = -100 - i * 28, w0 = 20 - i * 2; return <path key={i} d={`M ${50 - w0} ${y0} L ${50 + w0 - 2} ${y0 - 28} M ${50 + w0} ${y0} L ${50 - w0 + 2} ${y0 - 28}`} stroke="#7d8d9b" strokeWidth={2} />; })}
    <rect x={38} y={-382} width={24} height={20} rx={3} fill="#2a333d" stroke="#0b1118" strokeWidth={2} />
    <Lamp x={50} y={-372} r={10} kind={lamp} glow={1.2} />
    {crack > 0 ? <path d={`M 44 -384 L 52 -376 L 46 -370 L 56 ${-370 + 8 * crack}`} stroke="#0b1118" strokeWidth={3} fill="none" opacity={crack} /> : null}
  </g>
);

// ---------------------------------------------------------------- things on deck
/** A wooden crate with its weight painted on. Origin at its centre. */
export const Crate: React.FC<{x: number; y: number; w?: number; h?: number; label?: string | number; o?: number; a?: number; tint?: string; ring?: string}> = ({x, y, w = 100, h = 80, label, o = 1, a = 0, tint, ring}) => (
  <g transform={`translate(${x},${y}) rotate(${a})`} opacity={o}>
    <rect x={-w / 2 + 4} y={-h / 2 + 6} width={w} height={h} rx={4} fill="#000" opacity={0.35} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={tint || '#8a6a43'} stroke="#2a1d10" strokeWidth={3} />
    {[0.25, 0.5, 0.75].map(k => <line key={k} x1={-w / 2 + 4} y1={-h / 2 + h * k} x2={w / 2 - 4} y2={-h / 2 + h * k} stroke="#5e4529" strokeWidth={2} />)}
    <rect x={-w / 2 + 6} y={-h / 2 + 6} width={w - 12} height={h - 12} rx={3} fill="none" stroke="#a7855a" strokeWidth={2} opacity={0.6} />
    {label !== undefined ? <g><rect x={-w * 0.34} y={-h * 0.27} width={w * 0.68} height={h * 0.54} rx={4} fill={C.paper} opacity={0.92} />
      <text x={0} y={h * 0.15} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.min(34, h * 0.42)} fill={C.ink}>{label}</text></g> : null}
    {ring ? <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={10} fill="none" stroke={ring} strokeWidth={5} /> : null}
  </g>
);

/** A ship's bell; ring 0..1 swings it. Origin at the bracket. */
export const Bell: React.FC<{x: number; y: number; s?: number; ring?: number}> = ({x, y, s = 1, ring = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -40 0 L 40 0" stroke="#5a4a2a" strokeWidth={8} strokeLinecap="round" />
    <g transform={`rotate(${Math.sin(ring * Math.PI * 4) * 22 * (1 - ring)})`}>
      <line x1={0} y1={0} x2={0} y2={12} stroke="#5a4a2a" strokeWidth={5} />
      <path d="M -30 74 Q -30 14 0 12 Q 30 14 30 74 L 36 82 L -36 82 Z" fill="url(#wBrass)" stroke="#5a4a2a" strokeWidth={3} />
      <circle cx={0} cy={88} r={7} fill="#5a4a2a" />
    </g>
    {ring > 0 && ring < 1 ? [0, 1, 2].map(i => <path key={i} d={`M ${44 + i * 14} 20 Q ${56 + i * 14} 50 ${44 + i * 14} 80`} fill="none" stroke={C.brass} strokeWidth={3} opacity={(1 - ring) * (1 - i * 0.25)} />) : null}
  </g>
);

/** A signal flag: a rectangle on a halyard with a byte or a word. Origin at its top left. */
export const SigFlag: React.FC<{x: number; y: number; w?: number; h?: number; fill?: string; label?: string; ink?: string; wave?: number}> = ({x, y, w = 150, h = 100, fill = C.paper, label, ink = C.ink, wave = 0}) => {
  const k = wave * 8;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M 0 0 Q ${w / 2} ${-k} ${w} 0 L ${w} ${h} Q ${w / 2} ${h - k} 0 ${h} Z`} fill={fill} stroke="#0b1118" strokeWidth={3} />
      {label ? <text x={w / 2} y={h / 2 + 16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.min(46, h * 0.46)} fill={ink}>{label}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------- passengers for the ferry puzzle
export const Cat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -26 0 Q -30 -34 -6 -38 Q 18 -40 22 -12 L 24 0 Z" fill="#3a3a40" stroke="#0b1118" strokeWidth={2.5} />
    <circle cx={14} cy={-46} r={15} fill="#3a3a40" stroke="#0b1118" strokeWidth={2.5} />
    <path d="M 4 -56 L 6 -70 L 14 -60 M 18 -60 L 26 -70 L 26 -55" fill="#3a3a40" stroke="#0b1118" strokeWidth={2.5} strokeLinejoin="round" />
    <circle cx={10} cy={-48} r={2.6} fill={C.lamp} /><circle cx={20} cy={-48} r={2.6} fill={C.lamp} />
    <path d="M -26 -4 Q -48 -10 -44 -34" fill="none" stroke="#3a3a40" strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const Parrot: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <line x1={-22} y1={0} x2={22} y2={0} stroke="#6b4a2a" strokeWidth={5} strokeLinecap="round" />
    <path d="M -6 -2 Q -16 -30 -2 -50 Q 14 -60 16 -42 Q 14 -20 6 -2 Z" fill="#2f9e5a" stroke="#0b1118" strokeWidth={2.5} />
    <path d="M -4 -6 L -14 22 L 2 4 Z" fill={C.red} stroke="#0b1118" strokeWidth={2} />
    <path d="M 14 -44 Q 26 -42 22 -32 Q 18 -36 14 -36 Z" fill={C.lamp} stroke="#0b1118" strokeWidth={2} />
    <circle cx={8} cy={-44} r={2.6} fill="#0b1118" />
    <path d="M -4 -30 Q -14 -20 -8 -10" fill="none" stroke="#1d6a3a" strokeWidth={3} />
  </g>
);
export const Seed: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -26 0 Q -34 -30 -16 -46 L -10 -54 L 10 -54 L 16 -46 Q 34 -30 26 0 Z" fill="#c9b07a" stroke="#0b1118" strokeWidth={2.5} />
    <path d="M -12 -50 Q 0 -44 12 -50" fill="none" stroke="#7a5a2a" strokeWidth={3} />
    {/* the stencil only where it reads at 20 px or more */}
    {s >= 1.45 ? <text x={0} y={-16} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={14} fill="#6b4a2a">SEED</text> : <path d="M -10 -22 h 20 M -8 -14 h 16" stroke="#7a5a2a" strokeWidth={2.5} />}
  </g>
);

// ---------------------------------------------------------------- labels
/** A label on a chart-paper backing (SVG). anchor: start | middle | end. */
export const PaperLabel: React.FC<{x: number; y: number; t: React.ReactNode; size?: number; anchor?: 'start' | 'middle' | 'end'; w?: number; o?: number; mono?: boolean; color?: string; bg?: string; bold?: number}> = ({x, y, t, size = 24, anchor = 'middle', w, o = 1, mono, color = C.ink, bg = C.paper, bold = 700}) => {
  const len = typeof t === 'string' ? t.length : 10;
  const ww = w ?? len * size * (mono ? 0.62 : 0.56) + size * 1.2;
  const x0 = anchor === 'middle' ? x - ww / 2 : anchor === 'end' ? x - ww : x;
  return <g opacity={o}>
    <rect x={x0} y={y - size * 0.95} width={ww} height={size * 1.45} rx={size * 0.3} fill={bg} stroke="#8d8574" strokeWidth={1.5} />
    <text x={x0 + ww / 2} y={y + size * 0.05} textAnchor="middle" fontFamily={mono ? MONO : FONT} fontWeight={bold} fontSize={size} fill={color}>{t}</text>
  </g>;
};
