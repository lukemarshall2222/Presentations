// The model railway, built once and drawn at different scales (outline: the world; Appendix C "build the layout once").
// R1 the locomotive (Loco), R3 the platform mark (Mark) and the side-on track pieces live here, with the layout's
// buildings. R2 the controller is in parts.tsx. The wide layout (Layout) is one side elevation, 3840 x 1300 world
// units, with a camera (view, toScreen); S0.1, S7.1 and the thumbnail draw it whole, other scenes draw its pieces.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';

export type P2 = [number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
export const mix = (a: string, b: string, t: number) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), u = clamp01(t);
  const ch = (s: number) => Math.round(lerp((A >> s) & 255, (B >> s) & 255, u));
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};

/** A camera on a world drawing: world point (cx, cy) sits at screen point (sx, sy), k px a unit. */
export const view = (cx: number, cy: number, k: number, sx = 960, sy = 540) => `translate(${sx - cx * k},${sy - cy * k}) scale(${k})`;
export const toScreen = (p: P2, cx: number, cy: number, k: number, sx = 960, sy = 540): P2 => [sx + (p[0] - cx) * k, sy + (p[1] - cy) * k];

// ---------------------------------------------------------------- R1 the locomotive
/** One driving wheel: maroon centre, steel tyre, ten spokes, turned by angle a (degrees). */
export const Wheel: React.FC<{x: number; y: number; r: number; a: number; crank?: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="#1b1917" />
    <circle r={r - 2} fill="none" stroke="#8f979e" strokeWidth={4} />
    <g transform={`rotate(${a})`}>
      {Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * Math.PI / 5) * (r - 5)} y2={Math.sin(i * Math.PI / 5) * (r - 5)} stroke={C.maroonHi} strokeWidth={2.6} />)}
      <circle r={r * 0.3} fill={C.maroon} stroke={C.maroonLo} strokeWidth={1.5} />
      <path d={`M ${r * 0.18} ${-r * 0.5} a ${r * 0.55} ${r * 0.55} 0 0 1 0 ${r}`} fill={C.maroonLo} opacity={0.9} />
    </g>
    <circle r={r * 0.12} fill="#c7ccd1" />
  </g>
);
const WX = [-238, -174, -110], WR = 26;
/** R1: a small maroon tank engine, side-on, facing right, with a brass dome and no crew.
    (x, y) is the face of the front buffers at rail-top height; s scales it (1 = 300 units buffer to buffer).
    dist turns the wheels (units travelled); pitch tips the body on its springs (degrees, + = nose up);
    see = 0..1 makes the body glassy (S1.3). Children are drawn in the loco's own frame. */
export const Loco: React.FC<{x: number; y: number; s?: number; dist?: number; pitch?: number; o?: number; see?: number; shadow?: boolean; children?: React.ReactNode; rot?: number; brakeShoe?: number}> =
  ({x, y, s = 1, dist = 0, pitch = 0, o = 1, see = 0, shadow = true, children, rot = 0}) => {
    const a = (dist / WR) * 180 / Math.PI;
    const th = a * Math.PI / 180, rc = 10;
    const pins = WX.map(wx => [wx + Math.cos(th) * rc, -WR + Math.sin(th) * rc] as P2);
    const body = 1 - 0.78 * see;
    return (
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
        {shadow ? <ellipse cx={-150} cy={4} rx={160} ry={9} fill="#000" opacity={0.35} /> : null}
        <g transform={`rotate(${-pitch}, -150, -40)`} opacity={body}>
          {/* running plate and frames */}
          <rect x={-290} y={-66} width={280} height={10} fill="#1d1c1b" />
          <rect x={-282} y={-56} width={262} height={14} fill="#262422" />
          {/* bunker with coal */}
          <rect x={-286} y={-132} width={26} height={68} fill={C.maroon} stroke={C.maroonLo} strokeWidth={2} />
          <path d="M -286 -132 q 6 -10 13 -4 q 6 -9 13 0 v 4 z" fill={C.coal} />
          {/* cab */}
          <path d="M -262 -66 V -196 H -198 V -66 Z" fill={C.maroon} stroke={C.maroonLo} strokeWidth={2} />
          <path d="M -270 -196 Q -230 -214 -190 -196 L -190 -191 Q -230 -208 -270 -191 Z" fill="#2a2523" />
          <path d="M -252 -150 V -176 Q -252 -184 -244 -184 H -216 Q -208 -184 -208 -176 V -150 Z" fill="#16120f" stroke={C.brass} strokeWidth={2} />
          <rect x={-258} y={-140} width={56} height={4} fill={C.brass} opacity={0.8} />
          {/* side tank */}
          <rect x={-198} y={-128} width={136} height={62} rx={3} fill={C.maroon} stroke={C.maroonLo} strokeWidth={2} />
          <rect x={-190} y={-120} width={120} height={46} rx={4} fill="none" stroke={C.brass} strokeWidth={1.6} opacity={0.85} />
          <circle cx={-130} cy={-97} r={9} fill={C.brass} stroke={C.maroonLo} strokeWidth={1.5} />
          {/* boiler above the tank */}
          <rect x={-198} y={-152} width={140} height={26} fill={C.maroonHi} />
          <rect x={-198} y={-152} width={140} height={7} fill={rgba('#ffffff', 0.12)} />
          {[-180, -120].map(bx => <rect key={bx} x={bx} y={-152} width={3} height={26} fill={C.brass} />)}
          {/* dome and safety valve */}
          <path d="M -146 -151 Q -146 -176 -130 -177 Q -114 -176 -114 -151 Z" fill={C.brass} stroke="#8d6f2c" strokeWidth={1.5} />
          <path d="M -138 -168 Q -132 -174 -124 -170" stroke={C.brassHi} strokeWidth={3} fill="none" strokeLinecap="round" />
          <rect x={-190} y={-162} width={10} height={11} rx={2} fill={C.brass} />
          {/* smokebox and chimney */}
          <path d="M -60 -66 V -152 Q -60 -156 -56 -156 H -34 Q -28 -152 -28 -110 Q -28 -70 -34 -66 Z" fill="#232120" />
          <rect x={-54} y={-186} width={17} height={32} fill="#232120" />
          <rect x={-58} y={-192} width={25} height={8} rx={2} fill="#2f2c2a" />
          {/* buffer beams, buffers and couplings */}
          <rect x={-20} y={-70} width={12} height={28} fill={C.beam} />
          <rect x={-292} y={-70} width={12} height={28} fill={C.beam} />
          <rect x={-8} y={-60} width={6} height={12} fill="#1f1d1c" /><rect x={-3} y={-63} width={3} height={18} rx={1.5} fill="#c0c6cc" />
          <rect x={-298} y={-60} width={6} height={12} fill="#1f1d1c" /><rect x={-300} y={-63} width={3} height={18} rx={1.5} fill="#c0c6cc" />
          <path d="M -9 -50 h 8 v 5 h -4" fill="none" stroke="#3b3836" strokeWidth={3} />
          {/* lamp on the front */}
          <rect x={-46} y={-80} width={10} height={12} rx={2} fill="#ddd" />
        </g>
        {/* wheels and coupling rod */}
        {WX.map((wx, i) => <Wheel key={i} x={wx} y={-WR} r={WR} a={a} />)}
        <line x1={pins[0][0] - 6} y1={pins[0][1]} x2={pins[2][0] + 6} y2={pins[2][1]} stroke="#b9c0c6" strokeWidth={5} strokeLinecap="round" />
        {pins.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={3.5} fill="#e3e7ea" />)}
        {children}
      </g>
    );
  };
/** Where a point in the loco's own frame lands, for a loco drawn at (x, y, s) with no rotation. */
export const locoPt = (x: number, y: number, s: number, p: P2): P2 => [x + p[0] * s, y + p[1] * s];
export const LOCO = {len: 300, height: 196, coupling: [-2, -48] as P2, wheel: WX, wr: WR, bunker: [-273, -132] as P2, motor: [-130, -40] as P2};

// ---------------------------------------------------------------- track, platform, the mark, the buffer stop
/** Straight track seen from the side, rail top at y, from x1 to x2. live: a dash pattern on the near rail (S3.1). */
export const Track: React.FC<{x1: number; x2: number; y: number; s?: number; tone?: number}> = ({x1, x2, y, s = 1, tone = 1}) => {
  const n = Math.max(0, Math.floor((x2 - x1) / (22 * s)));
  return (
    <g opacity={tone}>
      <path d={`M ${x1 - 8 * s} ${y + 16 * s} L ${x1} ${y + 2 * s} H ${x2} L ${x2 + 8 * s} ${y + 16 * s} Z`} fill={C.ballast} />
      {Array.from({length: n + 1}, (_, i) => <rect key={i} x={x1 + i * 22 * s} y={y - 9 * s} width={11 * s} height={13 * s} rx={1.5 * s} fill={C.sleeper} />)}
      <rect x={x1} y={y - 12 * s} width={x2 - x1} height={4 * s} fill={C.steelLo} />
      <rect x={x1} y={y - 6 * s} width={x2 - x1} height={6 * s} fill={C.steel} />
      <rect x={x1} y={y - 6 * s} width={x2 - x1} height={1.6 * s} fill="#dfe4e8" opacity={0.7} />
    </g>
  );
};
/** A platform behind the track: brick face and paving, top at y - 46 s. */
export const Platform: React.FC<{x1: number; x2: number; y: number; s?: number}> = ({x1, x2, y, s = 1}) => (
  <g>
    <rect x={x1} y={y - 46 * s} width={x2 - x1} height={36 * s} fill="#7a4a3a" />
    {Array.from({length: Math.floor((x2 - x1) / (24 * s))}, (_, i) => <line key={i} x1={x1 + i * 24 * s + (i % 2) * 12 * s} y1={y - 40 * s} x2={x1 + i * 24 * s + (i % 2) * 12 * s} y2={y - 12 * s} stroke="#5e3a2e" strokeWidth={1.5 * s} />)}
    {[0, 1, 2].map(r => <line key={r} x1={x1} x2={x2} y1={y - 37 * s + r * 9 * s} y2={y - 37 * s + r * 9 * s} stroke="#5e3a2e" strokeWidth={1.2 * s} />)}
    <rect x={x1 - 4 * s} y={y - 54 * s} width={x2 - x1 + 8 * s} height={10 * s} rx={2 * s} fill="#9a9690" />
    <rect x={x1 - 4 * s} y={y - 54 * s} width={x2 - x1 + 8 * s} height={3 * s} fill="#c4c0b8" />
  </g>
);
/** R3: a white line across the platform edge and a small flag on a post. (x, y): the line at rail-top height. */
export const Mark: React.FC<{x: number; y: number; s?: number; glow?: number; flagUp?: number}> = ({x, y, s = 1, glow = 0}) => (
  <g>
    {glow > 0 ? <ellipse cx={x} cy={y - 60 * s} rx={40 * s} ry={80 * s} fill={C.mark} opacity={0.18 * glow} /> : null}
    <rect x={x - 3 * s} y={y - 56 * s} width={6 * s} height={50 * s} fill={C.mark} />
    <line x1={x} y1={y - 56 * s} x2={x} y2={y - 128 * s} stroke="#d8d4c8" strokeWidth={3 * s} />
    <path d={`M ${x} ${y - 128 * s} L ${x + 30 * s} ${y - 118 * s} L ${x} ${y - 108 * s} Z`} fill={C.mark} stroke="#8d897f" strokeWidth={1.2 * s} />
    <circle cx={x} cy={y - 130 * s} r={3 * s} fill={C.brass} />
  </g>
);
export const MARK = {flag: [15, -118] as P2, top: -128};
/** A buffer stop at the end of the line: timber baulks, a red beam and two buffers facing left. dent: 0..1. */
export const BufferStop: React.FC<{x: number; y: number; s?: number; dent?: number; limit?: number}> = ({x, y, s = 1, dent = 0, limit = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M 4 -6 L 48 -6 L 30 -84 L 22 -84 Z" fill="#4a3b2e" stroke="#2b221b" strokeWidth={2} />
    <path d="M 8 -6 L 60 -6 L 60 2 L 8 2 Z" fill="#3b2f25" />
    <rect x={10} y={-78} width={22} height={34} fill={C.beam} stroke="#6d2018" strokeWidth={2} />
    <rect x={10} y={-66} width={22} height={8} fill="#f0e6d0" opacity={0.85} />
    <rect x={2} y={-60} width={8} height={12} fill="#1f1d1c" /><rect x={-1} y={-64} width={4} height={20} rx={2} fill="#c0c6cc" />
    {dent > 0 ? <path d={`M 10 -76 l ${6 * dent} 6 l ${-4 * dent} 8 l ${5 * dent} 6`} fill="none" stroke="#3b120d" strokeWidth={2.5} opacity={dent} /> : null}
    <circle cx={21} cy={-94} r={6} fill="#d9485f" stroke="#2b221b" strokeWidth={2} />
    {limit > 0 ? <g opacity={limit}>
      <rect x={-22} y={-40} width={16} height={22} rx={3} fill="#2f3439" stroke={C.steel} strokeWidth={2} />
      <line x1={-14} y1={-40} x2={-26} y2={-54} stroke={C.steel} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={-27} cy={-55} r={3.5} fill={C.out} />
    </g> : null}
  </g>
);
/** The error, a dimension line between two x positions at height y, labelled in mm (always with units). */
export const Gap: React.FC<{x1: number; x2: number; y: number; label: string; color?: string; o?: number; size?: number; above?: boolean}> = ({x1, x2, y, label, color = C.mark, o = 1, size = 28, above = true}) => {
  const a = Math.min(x1, x2), b = Math.max(x1, x2), w = b - a;
  const lw = label.length * size * 0.6 + 24;
  return (
    <g opacity={o}>
      <line x1={x1} y1={y - 14} x2={x1} y2={y + 14} stroke={color} strokeWidth={2.5} />
      <line x1={x2} y1={y - 14} x2={x2} y2={y + 14} stroke={color} strokeWidth={2.5} />
      {w > 2 ? <line x1={a} y1={y} x2={b} y2={y} stroke={color} strokeWidth={2.5} /> : null}
      {w > 18 ? <><path d={`M ${a} ${y} l 9 -5 v 10 z`} fill={color} /><path d={`M ${b} ${y} l -9 -5 v 10 z`} fill={color} /></> : null}
      <rect x={(a + b) / 2 - lw / 2} y={above ? y - size - 26 : y + 12} width={lw} height={size + 12} rx={8} fill="rgba(12,14,17,0.85)" stroke={rgba(color, 0.5)} strokeWidth={1.5} />
      <text x={(a + b) / 2} y={above ? y - 22 : y + 16 + size} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={size} fill={color}>{label}</text>
    </g>
  );
};

// ---------------------------------------------------------------- the table and the work lamp
/** The table top in green baize seen a little from above, with its wooden front edge. */
export const Table: React.FC<{x1: number; x2: number; back: number; front: number; lit?: number; pool?: P2; poolR?: number; id?: string}> = ({x1, x2, back, front, lit = 1, pool, poolR = 1400, id = 't'}) => (
  <g>
    <defs>
      <radialGradient id={`pool-${id}`} cx={pool ? pool[0] : (x1 + x2) / 2} cy={pool ? pool[1] : back} r={poolR} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff1d0" stopOpacity={0.2 * lit} /><stop offset="0.55" stopColor="#ffd9a0" stopOpacity={0.07 * lit} /><stop offset="1" stopColor="#000" stopOpacity={0.35} />
      </radialGradient>
    </defs>
    <rect x={x1} y={back} width={x2 - x1} height={front - back} fill={mix('#111814', C.baize, 0.25 + 0.75 * lit)} />
    {Array.from({length: 60}, (_, i) => <circle key={i} cx={x1 + rnd(id + 'bx' + i) * (x2 - x1)} cy={back + rnd(id + 'by' + i) * (front - back)} r={1.5 + rnd(id + 'br' + i) * 2} fill={C.baizeHi} opacity={0.35 * lit} />)}
    <rect x={x1} y={back} width={x2 - x1} height={front - back} fill={`url(#pool-${id})`} />
    <rect x={x1} y={front} width={x2 - x1} height={64} fill={mix('#1a120c', C.wood, 0.3 + 0.7 * lit)} />
    <rect x={x1} y={front} width={x2 - x1} height={6} fill={mix('#1a120c', C.woodHi, 0.3 + 0.7 * lit)} />
    <rect x={x1} y={front + 64} width={x2 - x1} height={10} fill="#0d0a08" opacity={0.8} />
  </g>
);
/** The work lamp: a green enamel shade on a flex, with a cone of light when on (0..1). */
export const WorkLamp: React.FC<{x: number; y: number; on: number; s?: number; reach?: number}> = ({x, y, on, s = 1, reach = 900}) => (
  <g>
    {on > 0 ? <path d={`M ${x - 70 * s} ${y + 40 * s} L ${x - reach} ${y + reach * 1.05} L ${x + reach} ${y + reach * 1.05} L ${x + 70 * s} ${y + 40 * s} Z`} fill="url(#lampcone)" opacity={on} /> : null}
    <defs><linearGradient id="lampcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6b8" stopOpacity={0.2} /><stop offset="1" stopColor="#ffe6b8" stopOpacity={0} /></linearGradient></defs>
    <line x1={x} y1={-400} x2={x} y2={y - 30 * s} stroke="#2a2d31" strokeWidth={5 * s} />
    <path d={`M ${x - 80 * s} ${y + 40 * s} Q ${x - 70 * s} ${y - 30 * s} ${x} ${y - 34 * s} Q ${x + 70 * s} ${y - 30 * s} ${x + 80 * s} ${y + 40 * s} Z`} fill="#2f4a3c" stroke="#1d2e25" strokeWidth={3 * s} />
    <ellipse cx={x} cy={y + 40 * s} rx={80 * s} ry={12 * s} fill={mix('#3a3a30', '#fff4d8', on)} />
    <circle cx={x} cy={y - 38 * s} r={9 * s} fill="#3a3d41" />
  </g>
);

// ---------------------------------------------------------------- buildings and lineside things (side view)
/** The engine shed, side-on with its door end facing right. doors 0..1 opens the door leaves. */
export const Shed: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; dark?: number}> = ({x, y, w = 420, h = 230, s = 1, dark = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={-h} width={w} height={h} fill={mix('#6e4436', '#2a1c17', dark)} />
    {Array.from({length: Math.floor(h / 18)}, (_, r) => <line key={r} x1={0} x2={w} y1={-h + r * 18 + 9} y2={-h + r * 18 + 9} stroke="#4f2f25" strokeWidth={1.5} opacity={0.7} />)}
    {[0.2, 0.45, 0.7].map(f => <path key={f} d={`M ${w * f} ${-h * 0.35} v ${-h * 0.3} a 26 26 0 0 1 52 0 v ${h * 0.3} z`} fill="#20252b" stroke="#4f2f25" strokeWidth={4} />)}
    <path d={`M -20 ${-h} L ${w * 0.5} ${-h - 70} L ${w + 20} ${-h} Z`} fill="#3a3f45" stroke="#24282c" strokeWidth={4} />
    <rect x={w * 0.35} y={-h - 96} width={w * 0.3} height={30} fill="#3a3f45" stroke="#24282c" strokeWidth={3} />
  </g>
);
/** A row of houses at the back of the layout. lit: how many windows are lit, counting along. */
export const TOWN_WINDOWS = (() => {
  // 200 windows over 8 buildings (the S3.7 count), laid out once
  const out: {b: number; x: number; y: number}[] = [];
  const B = [{x: 0, w: 150, h: 270, c: 4, r: 7}, {x: 160, w: 120, h: 200, c: 3, r: 5}, {x: 290, w: 170, h: 330, c: 4, r: 9}, {x: 470, w: 120, h: 230, c: 3, r: 6},
    {x: 600, w: 160, h: 300, c: 4, r: 8}, {x: 770, w: 130, h: 200, c: 3, r: 5}, {x: 910, w: 170, h: 330, c: 4, r: 9}, {x: 1090, w: 150, h: 210, c: 4, r: 5}];
  B.forEach((b, i) => { for (let r = 0; r < b.r; r++) for (let c = 0; c < b.c; c++) out.push({b: i, x: b.x + 18 + c * ((b.w - 36) / (b.c - 1 || 1)), y: -b.h + 30 + r * 32}); });
  return {B, W: out};
})();
export const Town: React.FC<{x: number; y: number; s?: number; lit?: number; dark?: number}> = ({x, y, s = 1, lit = 0, dark = 0}) => {
  const {B, W} = TOWN_WINDOWS;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {B.map((b, i) => <g key={i}>
        <rect x={b.x} y={-b.h} width={b.w} height={b.h} fill={mix(['#4b5560', '#5a4a44', '#4a4f58', '#5c5148'][i % 4], '#1c2024', dark)} />
        <path d={i % 2 ? `M ${b.x - 6} ${-b.h} L ${b.x + b.w / 2} ${-b.h - 40} L ${b.x + b.w + 6} ${-b.h} Z` : `M ${b.x - 4} ${-b.h} h ${b.w + 8} v -12 h ${-b.w - 8} z`} fill={mix('#2f3439', '#15181b', dark)} />
        {i % 2 === 0 ? <rect x={b.x + b.w * 0.7} y={-b.h - 34} width={14} height={30} fill={mix('#3b3330', '#15181b', dark)} /> : null}
      </g>)}
      {W.map((w, i) => {
        const on = clamp01(lit - i);
        return <rect key={i} x={w.x - 9} y={w.y} width={18} height={20} rx={2} fill={on > 0 ? mix('#1b2026', '#ffd27a', on) : '#1b2026'} stroke="#111" strokeWidth={1} />;
      })}
    </g>
  );
};
/** The station building with a canopy over the platform. */
export const Station: React.FC<{x: number; y: number; w?: number; s?: number}> = ({x, y, w = 560, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={-210} width={w} height={210} fill="#8b6b4e" />
    {Array.from({length: 11}, (_, r) => <line key={r} x1={0} x2={w} y1={-200 + r * 19} y2={-200 + r * 19} stroke="#6f533b" strokeWidth={1.4} />)}
    {Array.from({length: Math.floor(w / 90)}, (_, i) => <path key={i} d={`M ${40 + i * 90} -40 v -100 a 22 22 0 0 1 44 0 v 100 z`} fill="#2a2f36" stroke="#5a4330" strokeWidth={4} />)}
    <path d={`M -30 -210 L ${w / 2} -280 L ${w + 30} -210 Z`} fill="#4b3d36" stroke="#2c241f" strokeWidth={4} />
    <path d={`M -20 -40 L ${w + 20} -40 L ${w + 60} -10 L -60 -10 Z`} fill="#3f4a44" stroke="#2a332e" strokeWidth={3} opacity={0.95} />
  </g>
);
/** A station lamp on a post. b: brightness 0..1. */
export const StationLamp: React.FC<{x: number; y: number; b: number; s?: number}> = ({x, y, b, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {b > 0.05 ? <circle cx={0} cy={-150} r={46} fill="#ffd27a" opacity={0.22 * b} /> : null}
    <rect x={-3} y={-140} width={6} height={140} fill="#2c3034" />
    <path d="M -14 -140 L 14 -140 L 9 -166 L -9 -166 Z" fill={mix('#3a3d40', '#ffe2a0', b)} stroke="#222" strokeWidth={2} />
    <path d="M -16 -166 L 16 -166 L 0 -178 Z" fill="#2c3034" />
  </g>
);
/** The signal box: a small cabin on a brick base, with a clock on its end wall. */
export const SignalBox: React.FC<{x: number; y: number; s?: number; clock?: string; clockOn?: number; label?: boolean}> = ({x, y, s = 1, clock = '08:14', clockOn = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={-110} width={200} height={110} fill="#7a4a3a" />
    {Array.from({length: 6}, (_, r) => <line key={r} x1={0} x2={200} y1={-100 + r * 18} y2={-100 + r * 18} stroke="#5e3a2e" strokeWidth={1.4} />)}
    <rect x={-6} y={-210} width={212} height={100} fill="#d8cfbd" stroke="#6b5b48" strokeWidth={3} />
    {[0, 1, 2, 3].map(i => <rect key={i} x={10 + i * 48} y={-196} width={40} height={60} fill="#22303a" stroke="#6b5b48" strokeWidth={2} />)}
    <path d="M -20 -210 L 100 -250 L 220 -210 Z" fill="#4b3d36" stroke="#2c241f" strokeWidth={4} />
    <rect x={44} y={-82} width={112} height={50} rx={8} fill="#0e1114" stroke="#3a4046" strokeWidth={3} />
    <text x={100} y={-46} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill="#ff9d5c" opacity={clockOn}>{clock}</text>
  </g>
);
/** A transformer: a heavy grey case with cooling fins and a brass rating plate. */
export const Transformer: React.FC<{x: number; y: number; s?: number; plate?: React.ReactNode; label?: string}> = ({x, y, s = 1, plate}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={90} cy={4} rx={110} ry={10} fill="#000" opacity={0.4} />
    <rect x={0} y={-150} width={180} height={150} rx={10} fill="#4a5058" stroke="#2c3035" strokeWidth={3} />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={12 + i * 23} y={-140} width={10} height={60} rx={4} fill="#3a3f45" />)}
    <rect x={30} y={-70} width={120} height={54} rx={4} fill={C.brass} stroke="#8d6f2c" strokeWidth={2} />
    {[0, 1, 2, 3].map(i => <circle key={i} cx={i % 2 ? 144 : 36} cy={i < 2 ? -64 : -22} r={2.5} fill="#8d6f2c" />)}
    {plate}
    <rect x={56} y={-170} width={18} height={22} rx={3} fill="#c4462f" /><rect x={106} y={-170} width={18} height={22} rx={3} fill="#2f2f2f" />
  </g>
);
/** A level-crossing gate on its post, white with a red disc; open 0..1 swings it up and aside. */
export const CrossingGate: React.FC<{x: number; y: number; open: number; s?: number; len?: number}> = ({x, y, open, s = 1, len = 220}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-10} y={-120} width={20} height={124} fill="#ece6d6" stroke="#8d897f" strokeWidth={2} />
    <circle cx={0} cy={-126} r={9} fill="#2c3034" />
    <g transform={`rotate(${-80 * open}, 0, -90)`}>
      <rect x={0} y={-104} width={len} height={16} fill="#f1ece0" stroke="#8d897f" strokeWidth={2} />
      <rect x={0} y={-72} width={len} height={8} fill="#f1ece0" stroke="#8d897f" strokeWidth={1.5} />
      {Array.from({length: 4}, (_, i) => <line key={i} x1={20 + i * len / 4} y1={-90} x2={50 + i * len / 4} y2={-66} stroke="#c9c3b5" strokeWidth={5} />)}
      <circle cx={len * 0.55} cy={-96} r={14} fill="#c4302b" stroke="#fff" strokeWidth={3} />
    </g>
  </g>
);
/** A semaphore signal: post, ladder and arm. a: arm angle in degrees (0 = horizontal, danger; 45 = clear, raised). */
export const Semaphore: React.FC<{x: number; y: number; a: number; s?: number; lamp?: boolean}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-6} y={-330} width={12} height={330} fill="#e3ddd0" stroke="#8d897f" strokeWidth={2} />
    <path d="M -8 -340 L 0 -356 L 8 -340 Z" fill="#2c3034" />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-18} x2={-10} y1={-30 - i * 30} y2={-30 - i * 30} stroke="#6f6a60" strokeWidth={3} />)}
    <line x1={-18} y1={0} x2={-18} y2={-280} stroke="#6f6a60" strokeWidth={3} />
    <g transform={`rotate(${-a}, 0, -300)`}>
      <rect x={0} y={-310} width={110} height={22} fill="#c4302b" stroke="#5a1512" strokeWidth={2} />
      <rect x={84} y={-308} width={10} height={18} fill="#f1ece0" />
      <circle cx={-14} cy={-298} r={12} fill="#1d2023" stroke="#444" strokeWidth={2} />
    </g>
    <circle cx={0} cy={-300} r={5} fill="#2c3034" />
  </g>
);
/** The gradient post: a short post with two arms, one level, one rising, and the word on it. */
export const GradientPost: React.FC<{x: number; y: number; s?: number; word?: string; slope?: number}> = ({x, y, s = 1, word = 'uphill', slope = 14}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-5} y={-140} width={10} height={140} fill="#e3ddd0" stroke="#6f6a60" strokeWidth={2} />
    <rect x={-80} y={-138} width={78} height={14} fill="#f1ece0" stroke="#3b3836" strokeWidth={2} />
    <g transform={`rotate(${-slope}, 2, -131)`}><rect x={2} y={-138} width={78} height={14} fill="#f1ece0" stroke="#3b3836" strokeWidth={2} /></g>
    <rect x={-58} y={-112} width={116} height={34} rx={5} fill="#f1ece0" stroke="#3b3836" strokeWidth={2} />
    <text x={0} y={-87} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#22201e">{word}</text>
  </g>
);

// ---------------------------------------------------------------- the wide layout
/** World landmarks of the wide layout (side elevation). The main line is flat to GRADE, then climbs to the buffer stop. */
export const LW = 3840;
export const RX = {
  back: 860, front: 1150, rail: 1080, grade: 1850, top: 990, stop: 3570, mark: 3080, platform: [2540, 3420] as P2, crossing: 1640,
  shed: 330, turntable: 150, town: 1480, signalbox: 2200, semaphore: 2500, station: 2700, start: 820, lamp: [1920, 300] as P2,
};
/** Height of the main line's rail top at world x. */
export const railY = (x: number) => x <= RX.grade ? RX.rail : RX.rail - (RX.rail - RX.top) * Math.min(1, (x - RX.grade) / (RX.stop - RX.grade));
export const railAngle = (x: number) => x <= RX.grade ? 0 : Math.atan2(RX.rail - RX.top, RX.stop - RX.grade) * 180 / Math.PI;
/** The loco's rotation and rail point when its front buffers are at world x (rides two wheel points). */
export const ride = (x: number, s = 1): {y: number; rot: number} => {
  const xf = x - 110 * s, xr = x - 238 * s;
  const yf = railY(xf), yr = railY(xr);
  const rot = Math.atan2(yf - yr, xf - xr) * 180 / Math.PI;
  return {y: railY(x - 110 * s) + Math.sin(rot * Math.PI / 180) * 110 * s, rot};
};
/** The main line drawn piecewise along railY. */
export const MainLine: React.FC<{x1?: number; x2?: number}> = ({x1 = -200, x2 = RX.stop + 60}) => {
  const ang = railAngle(RX.stop), L = Math.hypot(x2 - RX.grade, railY(x2) - RX.rail);
  return (
    <g>
      <Track x1={x1} x2={RX.grade + 2} y={RX.rail} />
      <g transform={`translate(${RX.grade},${RX.rail}) rotate(${-ang})`}>
        <path d={`M 0 14 L ${L} 14 L ${L} ${RX.rail - RX.top + 80} L 0 80 Z`} fill="#2a3a30" opacity={0.9} />
        <Track x1={0} x2={L} y={0} />
      </g>
      <path d={`M ${RX.grade} ${RX.rail + 14} L ${RX.stop + 120} ${RX.top + 14} L ${RX.stop + 120} ${RX.rail + 16} Z`} fill="#33473a" />
    </g>
  );
};
/** The whole layout in side elevation: table, lamp, shed, town, crossing, signal box, signal, station, platform with R3, buffer stop.
    The loco and anything moving are drawn by the scene on top, in the same world units. */
export const Layout: React.FC<{lamp?: number; lit?: number; windows?: number; dent?: number; semaphore?: number; gate?: number; plan?: number; children?: React.ReactNode}> =
  ({lamp = 1, lit = 1, windows = 0, dent = 0, semaphore = 0, gate = 0, children}) => {
    const pang = railAngle(RX.stop);
    const pL = Math.hypot(RX.platform[1] - RX.platform[0], railY(RX.platform[1]) - railY(RX.platform[0]));
    const dim = 1 - lit;
    return (
      <g>
        <WorkLamp x={RX.lamp[0]} y={RX.lamp[1]} on={lamp} s={1.6} reach={1500} />
        <Table x1={-120} x2={LW + 120} back={RX.back} front={RX.front} lit={lit} pool={[1920, 960]} poolR={2100} id="L" />
        <g opacity={0.25 + 0.75 * lit}>
          {/* back row: shed and its siding, town, signal box, station */}
          <Shed x={RX.shed} y={RX.back + 70} w={460} h={240} dark={dim} />
          <Track x1={RX.shed + 460} x2={1260} y={RX.back + 70} s={0.8} />
          <path d={`M 1260 ${RX.back + 70} C 1350 ${RX.back + 70} 1420 ${RX.rail - 20} 1520 ${RX.rail}`} fill="none" stroke={C.steel} strokeWidth={5} />
          <Town x={RX.town} y={RX.back + 40} s={0.62} lit={windows} dark={dim} />
          <SignalBox x={RX.signalbox} y={RX.back + 40} s={0.75} />
          <Station x={RX.station} y={RX.back + 30} w={600} s={0.95} />
          <CrossingGate x={RX.crossing - 120} y={RX.rail - 40} open={gate} s={0.7} />
          <Semaphore x={RX.semaphore} y={railY(RX.semaphore) - 50} a={semaphore} s={0.7} />
          {[2640, 2900, 3160].map(x => <StationLamp key={x} x={x} y={railY(x) - 60} b={lit} s={0.85} />)}
        </g>
        <g transform={`translate(${RX.platform[0]},${railY(RX.platform[0])}) rotate(${-pang})`}><Platform x1={0} x2={pL} y={0} /></g>
        <MainLine />
        <GradientPost x={RX.grade + 30} y={RX.rail + 2} s={0.8} />
        <g transform={`translate(${RX.mark},${railY(RX.mark)}) rotate(${-pang})`}><Mark x={0} y={0} /></g>
        <g transform={`translate(${RX.stop},${railY(RX.stop)}) rotate(${-pang})`}><BufferStop x={0} y={0} dent={dent} /></g>
        {children}
      </g>
    );
  };
