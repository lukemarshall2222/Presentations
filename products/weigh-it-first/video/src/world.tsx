// The trek's recurring things, drawn once and reused at every scale (outline R1 to R3, plus the route card):
//   Pack      R1 the rucksack and boots, seen from behind: main compartment = flash (moss), lid pocket = RAM (sky),
//             four hip-belt pockets = registers. The walker is never drawn: only the pack and the boots.
//   PackSide  the same rucksack and boots from the side, walking to the right.
//   List      R2 the packing list (the map file): a paper strip with a weight against every line; one line ticked.
//   KScale    R3 the kitchen scale whose readout shows bytes.
//   RouteCard the profiler: a card with a time against every leg.
//   DryBag    a clear dry bag with a printed scale, filled to scale.
// Small gear (mug, torch, rope, pouch, tin, …) is at the end. Everything here is SVG in 1920 x 1080 coordinates.
import React from 'react';
import {C, FONT, HAND, MONO, rgba} from './kit';

export const STROKE = '#101513';
type P = {x: number; y: number; s?: number; o?: number};

// ================================================================ boots
/** One boot seen from behind; lift 0..1 raises the heel. */
const BootBack: React.FC<{x: number; lift?: number; mirror?: boolean}> = ({x, lift = 0, mirror}) => (
  <g transform={`translate(${x},${690 - lift * 26}) rotate(${(mirror ? -1 : 1) * lift * 6})`}>
    <ellipse cx={0} cy={2 + lift * 26} rx={34 - lift * 8} ry={6} fill="#000" opacity={0.35 - lift * 0.15} />
    <path d="M -24 -92 L -26 -40 Q -30 -12 -30 -8 L 30 -8 Q 30 -12 26 -40 L 24 -92 Q 0 -100 -24 -92 Z" fill={C.brown} stroke={STROKE} strokeWidth={3} />
    <path d="M -24 -92 Q 0 -100 24 -92 L 23 -80 Q 0 -88 -23 -80 Z" fill={C.brownD} />
    <path d="M -14 -60 Q 0 -66 14 -60 L 12 -24 Q 0 -20 -12 -24 Z" fill={C.brownL} opacity={0.45} />
    <rect x={-32} y={-10} width={64} height={12} rx={4} fill="#26201b" stroke={STROKE} strokeWidth={2.5} />
    {[-22, -10, 2, 14].map(t => <rect key={t} x={t} y={-2} width={6} height={4} fill="#4a3d33" />)}
  </g>
);
/** One boot seen from the side, toe to the right. */
export const BootSide: React.FC<{x: number; y?: number; lift?: number; ang?: number; s?: number; o?: number}> = ({x, y = 0, lift = 0, ang = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y - lift * 22}) rotate(${ang}) scale(${s})`} opacity={o}>
    <ellipse cx={4} cy={2 + lift * 22} rx={52 - lift * 10} ry={6} fill="#000" opacity={0.3 - lift * 0.12} />
    <path d="M -40 -86 L -36 -22 L -46 -14 L -46 0 L 56 0 L 58 -12 Q 56 -34 30 -40 L 10 -46 L 2 -84 Q -20 -94 -40 -86 Z" fill={C.brown} stroke={STROKE} strokeWidth={3} strokeLinejoin="round" />
    <path d="M -40 -86 Q -20 -94 2 -84 L 1 -74 Q -20 -84 -39 -76 Z" fill={C.brownD} />
    <path d="M 14 -44 Q 40 -38 52 -16 L 56 -8 L 20 -8 Z" fill={C.brownD} opacity={0.6} />
    {[-70, -56, -42].map(t => <circle key={t} cx={-2 + (t + 70) * 0.3} cy={t + 4} r={3.5} fill={C.tan} />)}
    <rect x={-48} y={-10} width={108} height={12} rx={4} fill="#26201b" stroke={STROKE} strokeWidth={2.5} />
  </g>
);

// ================================================================ R1 the rucksack, from behind
export type PackProps = P & {
  bulge?: number; lidBulge?: number; lid?: number;   // lid: 0 closed .. 1 flipped open
  straps?: number[]; strapLabels?: string[];          // tightness 0..1 of the three compression straps, and their labels
  step?: number; walking?: number;                     // step: walk-cycle phase (cycles); walking: 0..1 how much the boots move
  off?: number;                                        // 0..1 the pack lifted off the boots and set down to the left
  glow?: {flash?: number; ram?: number; regs?: number[]};
  regs?: React.ReactNode[];                            // something sticking out of each hip pocket (drawn at its mouth, local coords 0,0)
  boots?: boolean; tags?: number;                      // tags: 0..1 the part names (flash, RAM, registers)
  topLeft?: React.ReactNode; topRight?: React.ReactNode; over?: React.ReactNode; behind?: React.ReactNode; // extra local-coordinate layers
  clipFront?: React.ReactNode;                         // something clipped to the outside of the main compartment
};
/** Where hip pocket i sits, in pack-local coordinates (centre of its mouth). */
export const POCKETS = [-61, -17, 317, 361].map(x => ({x, y: 446}));
export const WORN = 36;
/** Screen point of a pack part (local x, y) for a pack at (x, y), scale s, lifted off by `off`; the local origin is the ground point (150, 690). */
export const packPt = (x: number, y: number, s: number, lx: number, ly: number, off = 0) => ({x: x + (lx - 270 * off - 150) * s, y: y + (ly + WORN + (212 - WORN) * off - 690) * s});
/** Screen point of something on the ground layer (boots), local coordinates. */
export const groundPt = (x: number, y: number, s: number, lx: number, ly: number) => ({x: x + (lx - 150) * s, y: y + (ly - 690) * s});

const fabric = (id: string, base: string, light: string, dark: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor={dark} /><stop offset="0.35" stopColor={base} /><stop offset="0.62" stopColor={light} stopOpacity={0.9} /><stop offset="1" stopColor={dark} />
  </linearGradient>
);
let uid = 0;
export const Pack: React.FC<PackProps> = ({x, y, s = 1, o = 1, bulge = 0, lidBulge = 0, lid = 0, straps = [], strapLabels, step = 0, walking = 0, off = 0, glow = {}, regs = [], boots = true, tags = 0, topLeft, topRight, over, behind, clipFront}) => {
  const id = React.useMemo(() => 'pk' + (uid++), []);
  const b = bulge * 16, lb = lidBulge * 26;
  const ph = step * Math.PI * 2;
  const liftL = walking * Math.max(0, Math.sin(ph)), liftR = walking * Math.max(0, -Math.sin(ph));
  const bob = walking * Math.abs(Math.sin(ph)) * 5;
  const body = `M ${36 - b * 0.3} 110 C ${28 - b} 200, ${14 - b} 300, ${16 - b} 420 C ${18 - b * 0.5} 462, 60 478, 150 480 C 240 478, ${282 + b * 0.5} 462, ${284 + b} 420 C ${286 + b} 300, ${272 + b} 200, ${264 + b * 0.3} 110 Z`;
  const lidPath = `M 26 124 C 18 ${70 - lb * 0.4}, 58 ${10 - lb}, 150 ${6 - lb} C 242 ${10 - lb}, 282 ${70 - lb * 0.4}, 274 124 Q 150 136 26 124 Z`;
  const lidS = 1 - 1.55 * lid; // flips about the back hinge (y 40)
  const offX = -270 * off, offY = WORN + (212 - WORN) * off;
  const sy = [178, 238, 298];
  return (
    <g transform={`translate(${x - 150 * s},${y - 690 * s}) scale(${s})`} opacity={o}>
      <defs>
        {fabric(id + 'm', C.moss, C.mossL, C.mossD)}
        {fabric(id + 's', C.sky, C.skyL, C.skyD)}
      </defs>
      {boots ? <><BootBack x={112} lift={liftL} /><BootBack x={188} lift={liftR} mirror /></> : null}
      <g transform={`translate(${offX},${offY - bob})`}>
        {off > 0 ? <ellipse cx={150} cy={482} rx={150} ry={12} fill="#000" opacity={0.3 * off} /> : null}
        {behind}
        {/* hip belt wings */}
        <path d="M 40 418 Q -20 420 -96 434 Q -104 456 -96 482 Q -20 474 40 470 Z" fill="#2a2f2b" stroke={STROKE} strokeWidth={3} />
        <path d="M 260 418 Q 320 420 396 434 Q 404 456 396 482 Q 320 474 260 470 Z" fill="#2a2f2b" stroke={STROKE} strokeWidth={3} />
        {/* the main compartment, with mesh side pockets */}
        <path d={`M ${30 - b} 330 Q ${-4 - b} 340 ${0 - b} 400 Q ${4 - b} 430 ${34 - b * 0.5} 434 Z`} fill="#3c4a2a" stroke={STROKE} strokeWidth={3} />
        <path d={`M ${270 + b} 330 Q ${304 + b} 340 ${300 + b} 400 Q ${296 + b} 430 ${266 + b * 0.5} 434 Z`} fill="#3c4a2a" stroke={STROKE} strokeWidth={3} />
        <path d={body} fill={`url(#${id}m)`} stroke={STROKE} strokeWidth={4} />
        <path d={`M ${46 - b * 0.6} 150 C ${40 - b} 230, ${36 - b} 300, ${40 - b} 400`} fill="none" stroke="#ffffff" strokeWidth={5} opacity={0.08} />
        {[100, 200].map(sx => <rect key={'v' + sx} x={sx - 6} y={170} width={12} height={160} fill={C.webbing} opacity={0.85} />)}
        {glow.flash ? <path d={body} fill="none" stroke={C.mossL} strokeWidth={10} opacity={glow.flash} /> : null}
        {/* front pocket */}
        <path d="M 70 340 Q 150 326 230 340 L 236 440 Q 150 456 64 440 Z" fill={C.mossD} stroke={STROKE} strokeWidth={3} opacity={0.95} />
        <path d="M 74 352 Q 150 338 226 352" fill="none" stroke="#1d2410" strokeWidth={4} strokeDasharray="5 4" />
        {clipFront}
        {/* compression straps */}
        {straps.length ? sy.map((yy, i) => {
          const t = straps[i] ?? 0;
          const inset = t * 7;
          return <g key={i}>
            <path d={`M ${22 - b + inset} ${yy} Q 150 ${yy + 8 - t * 6} ${278 + b - inset} ${yy}`} fill="none" stroke={C.webbing} strokeWidth={15} />
            <path d={`M ${22 - b + inset} ${yy} Q 150 ${yy + 8 - t * 6} ${278 + b - inset} ${yy}`} fill="none" stroke={t > 0.6 ? rgba(C.red, (t - 0.6) * 2) : 'none'} strokeWidth={4} />
            <rect x={188 - t * 10} y={yy - 11} width={30} height={24} rx={4} fill={C.tan} stroke={STROKE} strokeWidth={2.5} />
            <path d={`M ${218 - t * 10} ${yy + 2} L ${236 + t * 50} ${yy + 10 + t * 14}`} stroke={C.webbing} strokeWidth={11} strokeLinecap="round" />
            {strapLabels?.[i] ? <text x={96} y={yy + 9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.paper}>{strapLabels[i]}</text> : null}
          </g>;
        }) : null}
        {/* lid straps */}
        {[100, 200].map(sx => <g key={sx}>
          <rect x={sx - 7} y={110} width={14} height={lid > 0.05 ? 30 : 56} fill={C.webbing} />
          {lid < 0.05 ? <rect x={sx - 13} y={150} width={26} height={18} rx={3} fill={C.tan} stroke={STROKE} strokeWidth={2} /> : null}
        </g>)}
        {/* the lid pocket */}
        {lid > 0 ? <path d="M 40 112 Q 150 92 260 112 L 260 130 Q 150 120 40 130 Z" fill="#0d1210" /> : null}
        <g transform={`translate(0,40) scale(1,${lidS}) translate(0,-40)`}>
          <path d={lidPath} fill={lidS < 0 ? C.skyD : `url(#${id}s)`} stroke={STROKE} strokeWidth={4} />
          {lidS > 0 ? <path d={`M 52 ${84 - lb * 0.3} Q 150 ${62 - lb * 0.7} 248 ${84 - lb * 0.3}`} fill="none" stroke="#173b46" strokeWidth={4} strokeDasharray="5 4" /> : null}
          {glow.ram ? <path d={lidPath} fill="none" stroke={C.skyL} strokeWidth={10} opacity={glow.ram} /> : null}
        </g>
        {/* the four hip pockets */}
        {POCKETS.map((p, i) => {
          const g = glow.regs?.[i] ?? 0;
          return <g key={i}>
            {regs[i] ? <g transform={`translate(${p.x},${p.y})`}>{regs[i]}</g> : null}
            <rect x={p.x - 19} y={p.y - 4} width={38} height={36} rx={6} fill="#3b322a" stroke={g ? C.orange : STROKE} strokeWidth={g ? 5 : 2.5} />
            {g ? <rect x={p.x - 19} y={p.y - 4} width={38} height={36} rx={6} fill={rgba(C.orange, 0.3 * g)} /> : null}
            <line x1={p.x - 15} x2={p.x + 15} y1={p.y + 2} y2={p.y + 2} stroke="#1a1512" strokeWidth={3} strokeDasharray="3 3" />
          </g>;
        })}
        {topLeft}{topRight}{over}
        {tags > 0 ? <g opacity={tags} fontFamily={FONT} fontWeight={800} fontSize={26}>
          <line x1={150} y1={250} x2={-120} y2={250} stroke={C.mossL} strokeWidth={3} /><text x={-130} y={259} textAnchor="end" fill={C.mossL}>flash</text>
          <line x1={150} y1={56} x2={-120} y2={56} stroke={C.skyL} strokeWidth={3} /><text x={-130} y={65} textAnchor="end" fill={C.skyL}>RAM</text>
          <line x1={380} y1={470} x2={440} y2={530} stroke={C.tan} strokeWidth={3} /><text x={446} y={545} fill={C.tan}>registers</text>
        </g> : null}
      </g>
    </g>
  );
};

// ================================================================ the rucksack from the side, walking right
export type SideProps = P & {step?: number; walking?: number; bob?: boolean; off?: number; lidItems?: React.ReactNode; clip?: React.ReactNode; hip?: React.ReactNode; hipGlow?: number; noPack?: boolean; turn?: number};
/** Local origin: the ground under the walker. The pack hangs to the left, at back height; the boots stand under the origin. */
export const PackSide: React.FC<SideProps> = ({x, y, s = 1, o = 1, step = 0, walking = 0, off = 0, lidItems, clip, hip, hipGlow = 0, noPack, turn = 0}) => {
  const ph = step * Math.PI * 2;
  const a = walking * Math.sin(ph);
  const bob = walking * Math.abs(Math.cos(ph)) * 6;
  const lift1 = walking * Math.max(0, Math.sin(ph)), lift2 = walking * Math.max(0, -Math.sin(ph));
  return (
    <g transform={`translate(${x},${y}) scale(${s * (turn ? 1 - 2 * turn : 1)},${s})`} opacity={o}>
      <BootSide x={-14 + a * 34} lift={lift1} ang={-lift1 * 8} />
      <BootSide x={22 - a * 34} lift={lift2} ang={-lift2 * 8} />
      {noPack ? null : <g transform={`translate(${-260 * off},${(200 * off) - bob})`}>
        {off > 0 ? <ellipse cx={-90} cy={-18} rx={110} ry={10} fill="#000" opacity={0.3 * off} /> : null}
        {/* shoulder strap and hip belt, round the walker we don't draw */}
        <path d="M -40 -520 C 10 -520, 24 -470, 12 -400 C 4 -350, -10 -320, -34 -300" fill="none" stroke="#2a2f2b" strokeWidth={18} strokeLinecap="round" />
        <path d="M -30 -236 C 20 -240, 46 -232, 56 -222" fill="none" stroke="#2a2f2b" strokeWidth={26} strokeLinecap="round" />
        {/* main compartment */}
        <path d="M -40 -540 C -20 -470, -18 -330, -30 -222 Q -90 -206 -150 -222 C -170 -330, -168 -460, -150 -540 Z" fill={C.moss} stroke={STROKE} strokeWidth={4} />
        <path d="M -150 -540 C -168 -460, -170 -330, -150 -222 Q -136 -218 -126 -220 C -142 -330, -142 -460, -128 -540 Z" fill={C.mossD} opacity={0.7} />
        <path d="M -62 -470 C -50 -410, -50 -330, -58 -260" fill="none" stroke="#1d2410" strokeWidth={4} strokeDasharray="5 4" />
        {clip}
        {/* lid pocket */}
        <path d="M -164 -528 C -170 -580, -120 -598, -80 -596 C -38 -594, -18 -572, -24 -528 Q -90 -516 -164 -528 Z" fill={C.sky} stroke={STROKE} strokeWidth={4} />
        <path d="M -150 -560 Q -94 -576 -40 -560" fill="none" stroke="#173b46" strokeWidth={3.5} strokeDasharray="5 4" />
        {lidItems}
        {/* the hip pocket on this side */}
        <rect x={14} y={-258} width={40} height={36} rx={7} fill="#3b322a" stroke={hipGlow ? C.orange : STROKE} strokeWidth={hipGlow ? 5 : 2.5} />
        {hipGlow ? <rect x={14} y={-258} width={40} height={36} rx={7} fill={rgba(C.orange, 0.3 * hipGlow)} /> : null}
        {hip}
      </g>}
    </g>
  );
};

// ================================================================ R2 the packing list
export type Line = {name: string; w?: string; mono?: boolean};
/** A strip of map paper with a weight against every line. tick: lines ticked (pencil), strike: lines struck through, hl: line lit. */
export const List: React.FC<{x: number; y: number; w?: number; lines: Line[]; tick?: number[]; strike?: number[]; hl?: number; o?: number; title?: string; s?: number; show?: number}> = ({x, y, w = 400, lines, tick = [], strike = [], hl = -1, o = 1, title = 'packing list', s = 22, show = lines.length}) => {
  const lh = s * 1.55, h = 54 + lines.length * lh + 14;
  const torn = Array.from({length: Math.ceil(w / 16) + 1}, (_, i) => `L ${Math.min(w, i * 16)} ${i % 2 ? 6 : 0}`).join(' ');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: 'rotate(-1.2deg)', filter: 'drop-shadow(0 14px 22px rgba(0,0,0,0.5))'}}>
      <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
        <path d={`M 0 4 ${torn} L ${w} ${h} L 0 ${h} Z`} fill={C.paper} />
        {Array.from({length: lines.length}, (_, i) => <line key={i} x1={14} x2={w - 14} y1={54 + (i + 1) * lh - 4} y2={54 + (i + 1) * lh - 4} stroke="#cdbfa2" strokeWidth={1.2} />)}
        <line x1={44} x2={44} y1={40} y2={h - 6} stroke={rgba(C.red, 0.45)} strokeWidth={1.5} />
      </svg>
      <div style={{position: 'absolute', left: 54, top: 12, fontFamily: HAND, fontSize: 28, fontWeight: 700, color: '#3c3426', whiteSpace: 'nowrap'}}>{title}</div>
      {lines.map((l, i) => i < show ? (
        <div key={i} style={{position: 'absolute', left: 52, right: 14, top: 54 + i * lh, height: lh, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, fontFamily: l.mono === false ? FONT : MONO, fontSize: s, fontWeight: 600, color: '#2a241c', whiteSpace: 'nowrap', background: hl === i ? rgba(C.orange, 0.28) : undefined, borderRadius: 4, padding: '0 6px', margin: '0 -6px'}}>
          <span style={{textDecoration: strike.includes(i) ? 'line-through' : undefined, textDecorationThickness: 3, opacity: strike.includes(i) ? 0.55 : 1, overflow: 'hidden', textOverflow: 'clip'}}>{l.name}</span>
          {l.w ? <span style={{fontFamily: MONO, opacity: strike.includes(i) ? 0.55 : 1}}>{l.w}</span> : null}
          {tick.includes(i) ? <span style={{position: 'absolute', left: -44, top: -6, fontFamily: HAND, fontSize: s * 1.5, fontWeight: 700, color: '#2d4f9e'}}>✓</span> : null}
        </div>) : null)}
    </div>
  );
};
export const listHeight = (n: number, s = 22) => 54 + n * s * 1.55 + 14;

// ================================================================ R3 the kitchen scale
/** A small digital kitchen scale; (x, y) is the middle of the weighing plate's top. value: a number (shown with commas)
    or a string; bar 0..1 a load bar under the digits; tone: 'ok' | 'bad'. */
export const KScale: React.FC<P & {value?: number | string | null; unit?: string; bar?: number; tone?: 'ok' | 'bad' | 'plain'; label?: string}> = ({x, y, s = 1, o = 1, value = null, unit = 'B', bar, tone = 'plain', label}) => {
  const txt = value === null ? '- - - -' : typeof value === 'number' ? value.toLocaleString('en-US') : value;
  const lcd = tone === 'bad' ? '#f1b3bd' : '#cfe3c4';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={124} rx={170} ry={12} fill="#000" opacity={0.35} />
      <path d="M -150 14 L 150 14 L 136 118 Q 0 128 -136 118 Z" fill="#30393a" stroke={STROKE} strokeWidth={3} />
      <rect x={-160} y={0} width={320} height={16} rx={6} fill="#b9c2c4" stroke={STROKE} strokeWidth={3} />
      <rect x={-150} y={2} width={300} height={4} rx={2} fill="#e8eef0" opacity={0.7} />
      <rect x={-104} y={34} width={208} height={64} rx={8} fill={lcd} stroke="#11171a" strokeWidth={3} />
      {value === null && bar !== undefined
        ? /* no figure to show: the display becomes a load meter, ten segments */
          <g>{Array.from({length: 10}, (_, i) => <rect key={i} x={-94 + i * 19} y={44} width={14} height={44} rx={2} fill="#1b2a1e" opacity={i < Math.round(bar * 10) ? 0.9 : 0.12} />)}</g>
        : <>
          <text x={78} y={81} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={40} fill="#1b2a1e" style={{whiteSpace: 'pre'}}>{txt}</text>
          <text x={96} y={81} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#1b2a1e">{unit}</text>
          {bar !== undefined ? <g>{Array.from({length: 10}, (_, i) => <rect key={i} x={-96 + i * 15} y={88} width={11} height={6} fill="#1b2a1e" opacity={i < Math.round(bar * 10) ? 0.9 : 0.15} />)}</g> : null}
        </>}
      {label ? <text x={0} y={154} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>{label}</text> : null}
    </g>
  );
};

// ================================================================ the lid pocket and the main compartment, close up
/** The lid pocket (RAM) alone, as a small sky-blue dome; (x, y) is its middle. */
export const LidPocket: React.FC<P & {children?: React.ReactNode}> = ({x, y, s = 1, o = 1, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -90 50 C -100 -10, -60 -60, 0 -62 C 60 -60, 100 -10, 90 50 Q 0 64 -90 50 Z" fill={C.sky} stroke={STROKE} strokeWidth={4} />
    <path d="M -70 -10 Q 0 -30 70 -10" fill="none" stroke="#173b46" strokeWidth={3.5} strokeDasharray="5 4" />
    {children}
  </g>
);
/** A compartment cut open to show what is inside, filled from the bottom: the lid pocket (sky, RAM) or the main
    compartment (moss, flash). The inside runs from y - h to y, centred on x; children are drawn in screen coordinates,
    clipped to the inside. */
export const Cutaway: React.FC<P & {w: number; h: number; c?: string; cD?: string; label?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, c = C.sky, cD = C.skyD, label, children}) => {
  const id = React.useMemo(() => 'cw' + (uid++), []);
  const shape = (l: number, r: number, t: number, b: number, rt: number) => `M ${l} ${t + rt} Q ${l} ${t} ${l + rt} ${t} L ${r - rt} ${t} Q ${r} ${t} ${r} ${t + rt} L ${r} ${b - 14} Q ${r} ${b} ${r - 14} ${b} L ${l + 14} ${b} Q ${l} ${b} ${l} ${b - 14} Z`;
  const l = x - w / 2, r = x + w / 2, t = y - h;
  const inner = shape(l, r, t, y, 36), outer = shape(l - 20, r + 20, t - 26, y + 18, 54);
  return <g opacity={o}>
    <defs><clipPath id={id}><path d={inner} /></clipPath></defs>
    <path d={outer} fill={c} stroke={STROKE} strokeWidth={4} />
    <path d={`M ${l - 6} ${t - 12} Q ${x} ${t - 30} ${r + 6} ${t - 12}`} fill="none" stroke={cD} strokeWidth={4} strokeDasharray="6 5" />
    <path d={inner} fill="#0e1513" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <path d={inner} fill="none" stroke={STROKE} strokeWidth={3} />
    {label ? <text x={x} y={t - 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={c === C.sky ? C.skyL : C.mossL}>{label}</text> : null}
  </g>;
};

// ================================================================ the route card (the profiler)
export const RouteCard: React.FC<P & {w?: number; legs: {name: string; t: string; c?: string}[]; title?: string; rot?: number; hl?: number}> = ({x, y, w = 420, o = 1, legs, title = 'route card', rot = -2, hl = -1}) => {
  const h = 70 + legs.length * 40 + 20;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`, background: C.paper, borderRadius: 8, boxShadow: '0 16px 30px rgba(0,0,0,0.5)', color: C.ink}}>
      <div style={{position: 'absolute', left: 20, top: 12, fontFamily: HAND, fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap'}}>{title}</div>
      <svg width={w} height={h} style={{position: 'absolute', inset: 0}}><line x1={16} x2={w - 16} y1={58} y2={58} stroke={C.ink} strokeWidth={2} /></svg>
      {legs.map((l, i) => <div key={i} style={{position: 'absolute', left: 16, right: 16, top: 66 + i * 40, height: 36, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap', padding: '0 8px', borderRadius: 6, background: hl === i ? rgba(C.orange, 0.3) : undefined, color: l.c || C.ink}}>
        <span>{l.name}</span><span style={{fontFamily: MONO}}>{l.t}</span></div>)}
    </div>
  );
};

// ================================================================ the dry bag
/** A clear roll-top dry bag with a printed scale from 0 to cap; bands fill it from the bottom, to scale. */
export const DryBag: React.FC<P & {w?: number; h?: number; cap: number; bands: {v: number; c: string; o?: number}[]; marks?: number[]; markLabel?: (v: number) => string; side?: 'l' | 'r'}> = ({x, y, s = 1, o = 1, w = 260, h = 640, cap, bands, marks = [], markLabel = v => String(v), side = 'l'}) => {
  let acc = 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {/* roll top and buckle */}
      <rect x={-10} y={-62} width={w + 20} height={30} rx={12} fill="#cfd8d6" opacity={0.75} stroke={STROKE} strokeWidth={2.5} />
      <rect x={-10} y={-42} width={w + 20} height={14} rx={6} fill="#aeb9b6" opacity={0.6} />
      <path d={`M ${w / 2 - 34} -62 L ${w / 2 - 34} -86 L ${w / 2 + 34} -86 L ${w / 2 + 34} -62`} fill="none" stroke={C.webbing} strokeWidth={10} />
      <rect x={w / 2 - 22} y={-96} width={44} height={20} rx={4} fill={C.tan} stroke={STROKE} strokeWidth={2} />
      {/* the clear body */}
      <path d={`M 0 -30 L ${w} -30 L ${w + 6} ${h - 20} Q ${w / 2} ${h + 14} -6 ${h - 20} Z`} fill={rgba('#cfe3e6', 0.1)} stroke={rgba('#cfe3e6', 0.75)} strokeWidth={3} />
      <clipPath id={`db${x}${y}`}><path d={`M 2 -28 L ${w - 2} -28 L ${w + 4} ${h - 20} Q ${w / 2} ${h + 12} -4 ${h - 20} Z`} /></clipPath>
      <g clipPath={`url(#db${x}${y})`}>
        {bands.map((bd, i) => {
          const y1 = h - (acc + bd.v) / cap * h, y0 = h - acc / cap * h; acc += bd.v;
          return <rect key={i} x={-10} y={y1} width={w + 20} height={Math.max(0, y0 - y1) + (i === 0 ? 30 : 0)} fill={bd.c} opacity={bd.o ?? 0.92} />;
        })}
      </g>
      {/* the printed scale */}
      {marks.map(m => {
        const yy = h - m / cap * h;
        return <g key={m}>
          <line x1={side === 'l' ? 0 : w - 26} x2={side === 'l' ? 26 : w} y1={yy} y2={yy} stroke={C.paper} strokeWidth={3} opacity={0.85} />
          <text x={side === 'l' ? -14 : w + 14} y={yy + 8} textAnchor={side === 'l' ? 'end' : 'start'} fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.dim}>{markLabel(m)}</text>
        </g>;
      })}
      <path d={`M 14 -20 Q 10 ${h / 2} 18 ${h - 40}`} fill="none" stroke="#ffffff" strokeWidth={5} opacity={0.18} />
    </g>
  );
};

// ================================================================ small gear (local origin at the item's centre)
export const Mug: React.FC<P & {a?: number; c?: string}> = ({x, y, s = 1, o = 1, a = 0, c = '#c96a3b'}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d="M 26 -22 Q 50 -22 50 0 Q 50 22 26 22" fill="none" stroke={STROKE} strokeWidth={12} /><path d="M 26 -22 Q 50 -22 50 0 Q 50 22 26 22" fill="none" stroke={c} strokeWidth={7} />
    <rect x={-34} y={-40} width={62} height={80} rx={8} fill={c} stroke={STROKE} strokeWidth={3} />
    <rect x={-34} y={-40} width={62} height={12} rx={5} fill="#e9e2d0" stroke={STROKE} strokeWidth={2} />
  </g>
);
export const Torch: React.FC<P & {a?: number}> = ({x, y, s = 1, o = 1, a = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={-78} y={-17} width={112} height={34} rx={8} fill="#3d4a55" stroke={STROKE} strokeWidth={3} />
    <path d="M 34 -26 L 78 -30 L 78 30 L 34 26 Z" fill="#59697a" stroke={STROKE} strokeWidth={3} />
    <ellipse cx={78} cy={0} rx={6} ry={28} fill="#f5e7a4" stroke={STROKE} strokeWidth={2} />
    <rect x={-20} y={-23} width={18} height={8} rx={3} fill={C.red} />
  </g>
);
export const Rope: React.FC<P & {a?: number; r?: number}> = ({x, y, s = 1, o = 1, a = 0, r = 52}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <circle r={r} fill="none" stroke={STROKE} strokeWidth={26} />
    {[0, 1, 2, 3].map(i => <circle key={i} r={r - 9 + i * 6} fill="none" stroke={i % 2 ? '#c2a060' : '#dcc07e'} strokeWidth={6} />)}
    <path d={`M ${r - 4} 0 q 30 10 40 34`} fill="none" stroke="#dcc07e" strokeWidth={7} strokeLinecap="round" />
  </g>
);
/** A soft stuff pouch with a drawcord and an optional label. */
export const Pouch: React.FC<P & {w?: number; h?: number; c?: string; label?: string; ls?: number; a?: number; ghost?: boolean; dash?: boolean}> = ({x, y, s = 1, o = 1, w = 120, h = 90, c = C.tan, label, ls = 22, a = 0, ghost, dash}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d={`M ${-w / 2 + 6} ${-h / 2 + 10} Q 0 ${-h / 2 - 2} ${w / 2 - 6} ${-h / 2 + 10} Q ${w / 2 + 4} 0 ${w / 2 - 2} ${h / 2 - 8} Q 0 ${h / 2 + 6} ${-w / 2 + 2} ${h / 2 - 8} Q ${-w / 2 - 4} 0 ${-w / 2 + 6} ${-h / 2 + 10} Z`}
      fill={ghost ? rgba(c, 0.25) : c} stroke={ghost ? c : STROKE} strokeWidth={3} strokeDasharray={dash || ghost ? '8 6' : undefined} />
    {!ghost ? <path d={`M ${-w / 2 + 12} ${-h / 2 + 16} Q 0 ${-h / 2 + 6} ${w / 2 - 12} ${-h / 2 + 16}`} fill="none" stroke={STROKE} strokeWidth={2.5} strokeDasharray="4 4" opacity={0.6} /> : null}
    {!ghost ? <path d={`M 0 ${-h / 2 + 4} q -6 -14 4 -20`} fill="none" stroke={C.webbing} strokeWidth={3} /> : null}
    {label ? <text x={0} y={ls * 0.36 + 4} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={ls} fill={ghost ? c : '#1d1a14'}>{label}</text> : null}
  </g>
);
export const Stone: React.FC<P & {c?: string; r?: number; seed?: number}> = ({x, y, s = 1, o = 1, c = C.stone, r = 30, seed = 0}) => {
  const pts = Array.from({length: 9}, (_, i) => { const a = i / 9 * Math.PI * 2, rr = r * (0.82 + 0.18 * Math.sin(i * 2.3 + seed)); return `${(Math.cos(a) * rr * 1.15).toFixed(1)},${(Math.sin(a) * rr * 0.85).toFixed(1)}`; });
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <polygon points={pts.join(' ')} fill={c} stroke={STROKE} strokeWidth={3} strokeLinejoin="round" />
    <path d={`M ${-r * 0.5} ${-r * 0.35} q ${r * 0.3} -${r * 0.2} ${r * 0.6} -${r * 0.1}`} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.25} />
  </g>;
};
export const PineCone: React.FC<P> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse rx={20} ry={30} fill="#7a5532" stroke={STROKE} strokeWidth={3} />
    {[-16, -4, 8, 20].map(t => <path key={t} d={`M -18 ${t} Q 0 ${t - 10} 18 ${t}`} fill="none" stroke="#3e2a17" strokeWidth={3} />)}
  </g>
);
export const Glove: React.FC<P & {a?: number}> = ({x, y, s = 1, o = 1, a = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d="M -26 30 L -28 -8 Q -30 -26 -22 -26 L -20 -10 L -18 -36 Q -16 -44 -8 -40 L -6 -14 L -4 -42 Q 2 -48 8 -42 L 8 -14 L 12 -36 Q 18 -40 22 -32 L 20 0 L 30 -14 Q 38 -14 34 -2 L 22 30 Z" fill="#8c3d4b" stroke={STROKE} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-28} y={22} width={52} height={12} rx={4} fill="#5d2731" />
  </g>
);
export const Tin: React.FC<P & {lid?: number; label?: string}> = ({x, y, s = 1, o = 1, lid = 0, label}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-110} y={-120} width={220} height={150} rx={10} fill="#8e979b" stroke={STROKE} strokeWidth={4} />
    {[-80, -40, 0, 40, 80].map(t => <line key={t} x1={t} x2={t} y1={-112} y2={22} stroke="#6f777a" strokeWidth={2} />)}
    <g transform={`rotate(${-lid * 58} -116 -122)`}><rect x={-116} y={-140} width={232} height={24} rx={8} fill="#a7b0b4" stroke={STROKE} strokeWidth={4} /></g>
    {label ? <><rect x={-74} y={-76} width={148} height={46} rx={6} fill={C.paper} stroke={STROKE} strokeWidth={2} /><text x={0} y={-44} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.ink}>{label}</text></> : null}
  </g>
);
export const Spoon: React.FC<P & {a?: number; dusty?: boolean}> = ({x, y, s = 1, o = 1, a = 0, dusty}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={-34} rx={14} ry={20} fill={dusty ? '#8f8a7c' : '#e5ecef'} stroke={STROKE} strokeWidth={2.5} />
    <rect x={-4} y={-16} width={8} height={56} rx={4} fill={dusty ? '#8f8a7c' : '#e5ecef'} stroke={STROKE} strokeWidth={2.5} />
    {!dusty ? <path d="M -6 -44 q 4 -6 10 -2" fill="none" stroke="#fff" strokeWidth={3} /> : null}
  </g>
);
export const Shaker: React.FC<P> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -18 -26 L 18 -26 L 22 30 L -22 30 Z" fill="#e8e4da" stroke={STROKE} strokeWidth={3} />
    <path d="M -18 -26 Q 0 -44 18 -26 Z" fill="#9aa3a8" stroke={STROKE} strokeWidth={3} />
    {[-7, 0, 7].map(t => <circle key={t} cx={t} cy={-32} r={2} fill={STROKE} />)}
  </g>
);
export const Sachet: React.FC<P & {ghost?: boolean}> = ({x, y, s = 1, o = 1, ghost}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-16} y={-12} width={32} height={24} rx={3} fill={ghost ? 'none' : '#f2efe6'} stroke={ghost ? C.dim : STROKE} strokeWidth={2.5} strokeDasharray={ghost ? '5 4' : undefined} />
    {!ghost ? <path d="M -16 -6 L 16 -6" stroke={STROKE} strokeWidth={1.5} strokeDasharray="3 2" /> : null}
  </g>
);
export const TentPole: React.FC<P & {len: number; c?: string; a?: number; red?: number}> = ({x, y, s = 1, o = 1, len, c = '#b8c0c4', a = 0, red = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={0} y={-9} width={len} height={18} rx={9} fill={red ? C.red : c} stroke={STROKE} strokeWidth={3} />
    {Array.from({length: Math.floor(len / 90)}, (_, i) => <rect key={i} x={(i + 1) * 90 - 4} y={-11} width={8} height={22} rx={2} fill="#59646a" />)}
  </g>
);
export const Compass: React.FC<P & {a?: number}> = ({x, y, s = 1, o = 1, a = 30}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-22} y={-30} width={44} height={60} rx={6} fill={rgba('#cfe3e6', 0.35)} stroke={STROKE} strokeWidth={2.5} />
    <circle r={17} fill="#e9e3d2" stroke={STROKE} strokeWidth={2.5} />
    <g transform={`rotate(${a})`}><path d="M 0 -14 L 4 0 L 0 14 L -4 0 Z" fill={C.red} /><path d="M 0 0 L 4 0 L 0 14 L -4 0 Z" fill="#334" /></g>
  </g>
);
export const FirstAid: React.FC<P & {ghost?: boolean}> = ({x, y, s = 1, o = 1, ghost}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-36} width={100} height={72} rx={10} fill={ghost ? rgba(C.red, 0.2) : C.red} stroke={ghost ? C.red : STROKE} strokeWidth={3} strokeDasharray={ghost ? '8 6' : undefined} />
    <rect x={-8} y={-22} width={16} height={44} fill={ghost ? rgba('#fff', 0.4) : '#fff'} /><rect x={-22} y={-8} width={44} height={16} fill={ghost ? rgba('#fff', 0.4) : '#fff'} />
  </g>
);
export const Bottle: React.FC<P & {ghost?: boolean; a?: number}> = ({x, y, s = 1, o = 1, ghost, a = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={-18} y={-40} width={36} height={80} rx={12} fill={ghost ? rgba(C.sky, 0.25) : '#3f8fb0'} stroke={ghost ? C.skyL : STROKE} strokeWidth={3} strokeDasharray={ghost ? '6 5' : undefined} />
    <rect x={-10} y={-52} width={20} height={14} rx={3} fill={ghost ? 'none' : '#2a2f2b'} stroke={ghost ? C.skyL : STROKE} strokeWidth={2.5} />
    {!ghost ? <rect x={-12} y={-24} width={6} height={44} rx={3} fill="#fff" opacity={0.25} /> : null}
  </g>
);
export const Cairn: React.FC<P & {n?: number}> = ({x, y, s = 1, o = 1, n = 4}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {Array.from({length: n}, (_, i) => <ellipse key={i} cx={(i % 2 ? 4 : -3)} cy={-12 - i * 20} rx={38 - i * 7} ry={12} fill={i % 2 ? '#8a8e93' : C.stone} stroke={STROKE} strokeWidth={2.5} />)}
  </g>
);
export const Hut: React.FC<P & {label?: string}> = ({x, y, s = 1, o = 1, label}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-46} y={-60} width={92} height={60} fill="#5b4632" stroke={STROKE} strokeWidth={3} />
    <path d="M -60 -56 L 0 -104 L 60 -56 Z" fill="#7d3b31" stroke={STROKE} strokeWidth={3} />
    <rect x={-12} y={-36} width={24} height={36} fill="#2a1f16" />
    {label ? <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>{label}</text> : null}
  </g>
);
export const Stopwatch: React.FC<P & {a?: number; txt?: string; c?: string}> = ({x, y, s = 1, o = 1, a = 0, txt, c = C.orange}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-8} y={-62} width={16} height={14} rx={3} fill="#9aa3a8" stroke={STROKE} strokeWidth={2} />
    <circle r={48} fill="#e9e3d2" stroke={STROKE} strokeWidth={4} />
    <circle r={48} fill="none" stroke={c} strokeWidth={6} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} x2={0} y1={-40} y2={-34} stroke={STROKE} strokeWidth={2.5} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={6} x2={0} y2={-34} stroke={C.red} strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${a})`} />
    <circle r={4} fill={STROKE} />
    {txt !== undefined ? <text x={0} y={30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} fill={C.ink}>{txt}</text> : null}
  </g>
);
export const Flag: React.FC<P & {label?: string; c?: string}> = ({x, y, s = 1, o = 1, label, c = C.orange}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <line x1={0} y1={0} x2={0} y2={-120} stroke="#ded6c3" strokeWidth={5} strokeLinecap="round" />
    <path d="M 2 -118 L 96 -98 L 2 -76 Z" fill={c} stroke={STROKE} strokeWidth={2.5} />
    {label ? <text x={12} y={-91} fontFamily={FONT} fontWeight={800} fontSize={20} fill={C.ink}>{label}</text> : null}
  </g>
);
/** A pencil pointing down-left at its tip (x, y): the trek's pointer (no hands are drawn). */
export const Pencil: React.FC<P & {a?: number}> = ({x, y, s = 1, o = 1, a = -35}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d="M 0 0 L 16 -8 L 16 8 Z" fill="#2a241c" />
    <path d="M 16 -8 L 40 -13 L 40 13 L 16 8 Z" fill="#e8c99a" stroke={STROKE} strokeWidth={2} />
    <rect x={40} y={-13} width={150} height={26} fill={C.orange} stroke={STROKE} strokeWidth={2} />
    <rect x={190} y={-13} width={18} height={26} fill="#b9c2c4" stroke={STROKE} strokeWidth={2} />
    <rect x={208} y={-13} width={20} height={26} rx={6} fill="#d9919a" stroke={STROKE} strokeWidth={2} />
  </g>
);
export const SnackBar: React.FC<P & {a?: number; c?: string}> = ({x, y, s = 1, o = 1, a = 0, c = '#c9572f'}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={-40} y={-13} width={80} height={26} rx={4} fill={c} stroke={STROKE} strokeWidth={2.5} />
    <path d="M -40 -13 l -8 6 l 8 6 l -8 6 l 8 6 M 40 -13 l 8 6 l -8 6 l 8 6 l -8 6" fill="none" stroke={c} strokeWidth={3} />
    <rect x={-22} y={-7} width={44} height={14} rx={3} fill={C.paper} opacity={0.9} />
  </g>
);
