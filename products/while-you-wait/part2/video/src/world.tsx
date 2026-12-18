// Whose Turn Is It?'s world: several rods on one fishing pier, one angler. Drawings only; each takes its state as props
// computed from the frame. Side view: Sky, Sea, Pier (deck top strip, plank-end fascia, piles, rail), Rod (in a rest, with a
// bell at the tip and a float), Angler, Fish, LampPost (and its shadow on the deck), Buoy, RopeLine, Tag, Hand.
// From above: Walkway (with bays), Walker. Small things: Swivel, Snap, Weight, Lure shapes, Run (the code's cursor), Rope.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack, R} from './palette';
import {paintRust, ADV, LH} from './rustkit';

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
export type Pt = [number, number];
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; rot?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, rot, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} transform={rot ? `rotate(${rot},${x},${y})` : undefined} style={{whiteSpace: 'pre'}}>{children}</text>
);
/** Piecewise interpolation over knots [[t, v], …] (clamped). */
export const knots = (t: number, K: [number, number][]) => {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return lerp(K[i - 1][1], K[i][1], smooth((t - K[i - 1][0]) / Math.max(1e-6, K[i][0] - K[i - 1][0])));
  return K[K.length - 1][1];
};

// ---------------------------------------------------------------------------------------- palettes for the time of day
export type Sky = {top: string; mid: string; low: string; sea: string; seaFar: string; sun?: string; glint: string; wood: string; woodDark: string; deck: string; ink: string};
export const DAWN: Sky = {top: '#1c2238', mid: '#4b4466', low: '#d98a6a', sea: '#1d2b3e', seaFar: '#56506a', sun: '#ffcf8a', glint: '#ffd6a0', wood: '#6e5440', woodDark: '#3b2c22', deck: '#8a6a50', ink: '#f6e2c6'};
export const MORNING: Sky = {top: '#22314a', mid: '#3d5674', low: '#8aa3b8', sea: '#1b2c40', seaFar: '#3f5873', glint: '#b9d0e4', wood: '#6a5444', woodDark: '#382b22', deck: '#85695a', ink: '#e8eef6'};
export const NOON: Sky = {top: '#4f8fd0', mid: '#7fb4e4', low: '#c9e2f4', sea: '#2d6d9a', seaFar: '#6fa8cc', sun: '#fff6d8', glint: '#e9f6ff', wood: '#9a7656', woodDark: '#5a432f', deck: '#b8916a', ink: '#ffffff'};
export const EVENING: Sky = {top: '#1a1830', mid: '#4a2f52', low: '#c0664e', sea: '#1c1f33', seaFar: '#5a3a4e', sun: '#ff9a5c', glint: '#ffb37a', wood: '#5e4434', woodDark: '#2e2119', deck: '#77584a', ink: '#f8d9bd'};

/** Sky from y0 to the horizon, with an optional sun (sunY = its centre). */
export const SkyBand: React.FC<{p: Sky; hor: number; x?: number; w?: number; y0?: number; sunX?: number; sunY?: number; sunR?: number; glow?: number}> = ({p, hor, x = -40, w = 2000, y0 = -40, sunX, sunY, sunR = 70, glow = 1}) => {
  const id = useUid();
  return (
    <g>
      <defs>
        <linearGradient id={id} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={p.top} /><stop offset="0.62" stopColor={p.mid} /><stop offset="1" stopColor={p.low} /></linearGradient>
        <radialGradient id={id + 'g'}><stop offset="0" stopColor={p.sun ?? '#fff'} stopOpacity={0.55 * glow} /><stop offset="1" stopColor={p.sun ?? '#fff'} stopOpacity={0} /></radialGradient>
        <clipPath id={id + 'c'}><rect x={x} y={y0} width={w} height={hor - y0} /></clipPath>
      </defs>
      <rect x={x} y={y0} width={w} height={hor - y0} fill={`url(#${id})`} />
      {sunX !== undefined && sunY !== undefined ? <g clipPath={`url(#${id}c)`}>
        <circle cx={sunX} cy={sunY} r={sunR * 4.2} fill={`url(#${id}g)`} />
        <circle cx={sunX} cy={sunY} r={sunR} fill={p.sun} />
        <circle cx={sunX - sunR * 0.25} cy={sunY - sunR * 0.25} r={sunR * 0.55} fill="#fff" opacity={0.25} />
      </g> : null}
    </g>
  );
};

/** Flat sea from the horizon down, a few slow highlights. t = seconds (drift). */
export const SeaBand: React.FC<{p: Sky; hor: number; x?: number; w?: number; y1?: number; t?: number; sunX?: number; seed?: string}> = ({p, hor, x = -40, w = 2000, y1 = 1120, t = 0, sunX, seed = 's'}) => {
  const id = useUid();
  return (
    <g>
      <defs><linearGradient id={id} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={p.seaFar} /><stop offset="0.35" stopColor={p.sea} /><stop offset="1" stopColor={dk(p.sea, 0.35)} /></linearGradient></defs>
      <rect x={x} y={hor} width={w} height={y1 - hor} fill={`url(#${id})`} />
      <line x1={x} x2={x + w} y1={hor} y2={hor} stroke={p.glint} strokeWidth={2} opacity={0.35} />
      {Array.from({length: 46}, (_, i) => {
        const k = rnd(seed + i), d = rnd(seed + 'd' + i), yy = hor + 8 + Math.pow(d, 1.6) * (y1 - hor - 20);
        const near = (yy - hor) / (y1 - hor), len = 18 + near * 90 * (0.5 + rnd(seed + 'l' + i));
        const xx = x + ((k * w + t * (6 + near * 14)) % w);
        const sun = sunX === undefined ? 0 : Math.max(0, 1 - Math.abs(xx - sunX) / 260);
        return <line key={i} x1={xx} x2={xx + len} y1={yy} y2={yy} stroke={p.glint} strokeWidth={1.5 + near * 3} strokeLinecap="round" opacity={0.1 + 0.18 * near + 0.45 * sun} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- the pier, side view
/** The pier seen from the side and a little above. Deck top from (x0..x1, top) to front edge `front`; plank ends below to `fb`;
    piles into the water. rail: posts and two bars along the far edge. letters: one per plank end (title). lit 0..1 per letter. */
export type PierProps = {p: Sky; x0: number; x1: number; top: number; front: number; fb: number; rail?: boolean; pileTo?: number; plank?: number; letters?: string; lit?: number[]; letterS?: number; children?: React.ReactNode; marks?: React.ReactNode; light?: number};
export const PIER_PLANK = 96;
export const Pier: React.FC<PierProps> = ({p, x0, x1, top, front, fb, rail = true, pileTo = 1110, plank = PIER_PLANK, letters, lit = [], letterS = 76, children, marks, light = 1}) => {
  const id = useUid();
  const n = Math.ceil((x1 - x0) / plank);
  const railTop = top - 118;
  return (
    <g>
      {/* piles, behind the fascia */}
      {Array.from({length: Math.ceil((x1 - x0) / 240) + 1}, (_, i) => {
        const px = Math.min(x1 - 40, x0 + 60 + i * 240);
        return <g key={'p' + i}><rect x={px - 22} y={fb - 4} width={44} height={pileTo - fb} fill={p.woodDark} /><rect x={px - 22} y={fb - 4} width={12} height={pileTo - fb} fill="#fff" opacity={0.08 * light} />
          <path d={`M${px - 22},${fb + 40} L${px + 22},${fb + 80} M${px - 22},${fb + 80} L${px + 22},${fb + 40}`} stroke={dk(p.woodDark, 0.2)} strokeWidth={8} />
          <rect x={px - 26} y={fb + 150} width={52} height={10} fill="#000" opacity={0.18} /></g>;
      })}
      {/* rail along the far edge (behind the deck surface) */}
      {rail ? <g>
        {Array.from({length: Math.ceil((x1 - x0) / 190) + 1}, (_, i) => { const px = Math.min(x1 - 14, x0 + 30 + i * 190); return <rect key={'r' + i} x={px - 7} y={railTop} width={14} height={top - railTop + 4} rx={3} fill={p.woodDark} />; })}
        <rect x={x0} y={railTop - 6} width={x1 - x0} height={14} rx={5} fill={p.wood} /><rect x={x0} y={railTop - 6} width={x1 - x0} height={4} fill="#fff" opacity={0.15 * light} />
        <rect x={x0} y={railTop + 50} width={x1 - x0} height={9} rx={4} fill={dk(p.wood, 0.15)} />
      </g> : null}
      {/* deck top: planks run across, so their joints are lines from far to front edge */}
      <defs><linearGradient id={id} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={dk(p.deck, 0.18)} /><stop offset="1" stopColor={p.deck} /></linearGradient></defs>
      <rect x={x0} y={top} width={x1 - x0} height={front - top} fill={`url(#${id})`} />
      {Array.from({length: n * 3}, (_, i) => { const px = x0 + (i + 1) * plank / 3; return px >= x1 ? null : <line key={'j' + i} x1={px - 6} x2={px} y1={top} y2={front} stroke={dk(p.deck, 0.35)} strokeWidth={1.6} opacity={0.6} />; })}
      {marks}
      {children}
      {/* plank ends along the front */}
      {Array.from({length: n}, (_, i) => {
        const px = x0 + i * plank, w = Math.min(plank, x1 - px), shade = rnd('pk' + i) * 0.12;
        const ch = letters?.[i] ?? '', on = lit[i] ?? 0;
        return (
          <g key={'e' + i}>
            <rect x={px + 1.5} y={front} width={w - 3} height={fb - front} rx={3} fill={mix(p.wood, '#000000', shade)} />
            <rect x={px + 1.5} y={front} width={w - 3} height={5} fill="#fff" opacity={0.14 * light} />
            <rect x={px + 1.5} y={fb - 7} width={w - 3} height={7} fill="#000" opacity={0.22} />
            {ch.trim() ? <text x={px + w / 2} y={front + (fb - front) * 0.5 + letterS * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={letterS}
              fill={mix(dk(p.wood, 0.25), '#fff6e4', on)} opacity={0.25 + 0.75 * on} style={{filter: on > 0.05 ? `drop-shadow(0 0 ${14 * on}px rgba(255,200,130,${0.55 * on}))` : undefined}}>{ch}</text> : null}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------- people
const SKIN = '#d6b08c';
export const COAT = '#58704f', HAT = '#c9a55a', TROUSERS = '#2b303d';
export const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
/** A head in profile or turned (turn -1..1), with a bucket hat. back = seen from behind. */
export const Head: React.FC<{x: number; y: number; turn?: number; back?: boolean; hat?: string; tilt?: number}> = ({x, y, turn = 1, back, hat = HAT, tilt = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${tilt},0,24)`}>
    <path d="M-13,16 L13,16 L16,48 L-16,48 Z" fill={dk(SKIN, 0.22)} />
    <ellipse cx={0} cy={0} rx={28} ry={33} fill={back ? '#4a3a2e' : SKIN} />
    {!back ? <>
      <path d={`M${turn >= 0 ? -28 : 28},4 C${turn >= 0 ? -27 : 27},22 ${turn >= 0 ? -16 : 16},33 ${turn * -4},34 C${turn * -18},20 ${turn * -20},-10 ${turn * -10},-30 Z`} fill="#000" opacity={0.12} />
      {Math.abs(turn) > 0.25 ? <path d={`M${turn * 24},-4 L${turn * 37},9 L${turn * 24},13 Z`} fill={SKIN} /> : <path d="M-2,-2 L-5,11 L4,11" fill="none" stroke={dk(SKIN, 0.3)} strokeWidth={3} strokeLinecap="round" />}
      <path d={`M${-turn * 20},-6 C${-turn * 30},4 ${-turn * 28},22 ${-turn * 14},28`} fill="none" stroke="#4a3a2e" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
    </> : <path d="M-27,2 C-28,24 -14,33 0,33 C14,33 28,24 27,2 Z" fill="#3e3127" />}
    {/* bucket hat: crown and brim */}
    <path d="M-27,-14 C-26,-44 26,-44 27,-14 Z" fill={hat} />
    <path d="M-27,-14 C-26,-44 0,-46 6,-40 C-6,-34 -14,-22 -14,-14 Z" fill="#fff" opacity={0.14} />
    <path d="M-42,-12 Q0,-24 42,-12 Q44,-5 38,-3 Q0,-13 -38,-3 Q-44,-5 -42,-12 Z" fill={dk(hat, 0.18)} />
    <path d="M-27,-17 H27" stroke={dk(hat, 0.4)} strokeWidth={4} />
  </g>
);
export type AnglerProps = {x: number; y: number; s?: number; turn?: number; back?: boolean; lean?: number; hl?: Pt; hr?: Pt; bendL?: number; bendR?: number; walk?: number; o?: number; coat?: string; crouch?: number; children?: React.ReactNode; front?: React.ReactNode};
/** The angler, standing, 400·s tall, feet at (x, y). hl/hr = hand targets in figure units (shoulders at y -268). lean tips the body
    forward (degrees, about the hips). crouch 0..1 bends the knees. children are drawn in figure units behind the arms; front over them. */
export const Angler: React.FC<AnglerProps> = ({x, y, s = 1, turn = 1, back, lean = 0, hl, hr, bendL = 1, bendR = -1, walk, o = 1, coat = COAT, crouch = 0, children, front}) => {
  const sw = walk === undefined ? 0 : Math.sin(walk), bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 5;
  const L: Pt = hl ?? [-60 - sw * 26, -134 + Math.abs(sw) * 10], Rr: Pt = hr ?? [60 + sw * 26, -134 + Math.abs(sw) * 10];
  const hip = -146 + crouch * 40;
  const arm = (a: Pt, h: Pt, bend: number, c: string) => {
    const e = joint(a, h, 74, 70, bend), ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
    return <g><path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0] - 10 * Math.cos(ang)},${h[1] - 10 * Math.sin(ang)}`} stroke={c} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={h[0]} cy={h[1]} r={13} fill={SKIN} /></g>;
  };
  const leg = (hx: number, ph: number, c: string) => {
    const fx = hx + Math.sin(ph * 0.42) * 100 + crouch * 30 * turn, fy = -10;
    const knee = joint([hx, hip], [fx, fy], 72, 72, turn >= 0 ? -1 : 1);
    return <g><path d={`M${hx},${hip} L${knee[0]},${knee[1]} L${fx},${fy - 6}`} stroke={c} strokeWidth={32} strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <path d={turn >= 0 ? `M${fx - 17},${fy + 10} q0,-22 18,-22 q12,8 30,10 q8,2 8,12 Z` : `M${fx + 17},${fy + 10} q0,-22 -18,-22 q-12,8 -30,10 q-8,2 -8,12 Z`} fill="#16171c" /></g>;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={80} ry={10} fill="#000" opacity={0.3} />
      {leg(12, -sw, dk(TROUSERS, 0.25))}{leg(-12, sw, TROUSERS)}
      <g transform={`translate(0,${bob + crouch * 40}) rotate(${lean * turn},0,-146)`}>
        {children}
        {/* coat: a fisherman's jacket with pockets */}
        <path d="M-34,-296 C-62,-290 -72,-270 -70,-240 L-60,-190 L-66,-118 Q-30,-108 0,-112 Q30,-108 66,-118 L60,-190 L70,-240 C72,-270 62,-290 34,-296 Z" fill={coat} />
        <path d="M8,-296 L34,-296 C62,-290 72,-270 70,-240 L60,-190 L66,-118 Q42,-110 14,-112 Z" fill="#000" opacity={0.16} />
        {!back ? <><rect x={-50} y={-200} width={36} height={34} rx={5} fill={dk(coat, 0.15)} /><rect x={12} y={-200} width={36} height={34} rx={5} fill={dk(coat, 0.2)} />
          <path d="M0,-292 V-114" stroke="#000" strokeOpacity={0.25} strokeWidth={3} /><path d="M-22,-298 Q0,-282 22,-298" fill="none" stroke={lt(coat, 0.2)} strokeWidth={6} /></> :
          <path d="M-40,-250 Q0,-240 40,-250" fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={4} />}
        <Head x={0} y={-336} turn={turn} back={back} />
        {arm([-50, -268], L, bendL, lt(coat, 0.05))}{arm([50, -268], Rr, bendR, dk(coat, 0.1))}
        {front}
      </g>
    </g>
  );
};

/** A person from above (walkway). rot 0 faces right. walk = phase. aside 0..1 = shoulders turned to let someone by. */
export const Walker: React.FC<{x: number; y: number; rot?: number; s?: number; color?: string; hair?: string; walk?: number; aside?: number; o?: number}> = ({x, y, rot = 0, s = 1, color = '#62708c', hair = '#3a2f28', walk, aside = 0, o = 1}) => {
  const sw = walk === undefined ? 0 : Math.sin(walk);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot + aside * 70}) scale(${s})`} opacity={o}>
      <ellipse cx={4} cy={6} rx={30} ry={46} fill="#000" opacity={0.3} />
      {walk !== undefined ? [1, -1].map(k => <path key={k} d={`M${k * sw * 22 - 4},${k * 14 - 8} h20 q12,8 0,16 h-20 Z`} fill="#15161b" />) : null}
      {[1, -1].map(k => <path key={'a' + k} d={`M0,${k * 34} L${-k * sw * 18},${k * 44}`} stroke={dk(color, 0.18)} strokeWidth={15} strokeLinecap="round" />)}
      <path d="M-18,-44 C6,-46 18,-30 18,0 C18,30 6,46 -18,44 C-26,30 -26,-30 -18,-44 Z" fill={color} />
      <path d="M-18,4 C-26,30 -18,44 -18,44 C6,46 18,30 18,0 Z" fill="#000" opacity={0.18} />
      <circle cx={2} cy={0} r={19} fill={hair} /><circle cx={-2} cy={-5} r={8} fill={lt(hair, 0.18)} opacity={0.6} />
      <path d="M20,-4 L27,0 L20,4 Z" fill={SKIN} />
    </g>
  );
};

/** A hand and sleeve reaching from off the frame. (x, y) = the fingertips' pinch; rot points the arm (0 = arm comes from the left). */
export const Hand: React.FC<{x: number; y: number; rot?: number; s?: number; sleeve?: string; pinch?: number; o?: number}> = ({x, y, rot = 0, s = 1, sleeve = COAT, pinch = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-260,-24 L-58,-22 Q-46,0 -58,24 L-260,26 Z" fill={sleeve} /><path d="M-260,8 L-58,10 Q-50,20 -58,24 L-260,26 Z" fill="#000" opacity={0.18} />
    <rect x={-66} y={-26} width={16} height={52} rx={6} fill={dk(sleeve, 0.25)} />
    <path d={`M-52,-18 C-30,-26 -10,-22 -2,${-8 + 4 * (1 - pinch)} C2,-2 -2,4 -12,2 L-30,4 C-26,14 -34,22 -48,20 Z`} fill={SKIN} />
    <path d={`M-30,-4 C-16,${-2 + 8 * (1 - pinch)} -6,${2 + 10 * (1 - pinch)} -2,${10 + 10 * (1 - pinch)}`} stroke={dk(SKIN, 0.25)} strokeWidth={9} strokeLinecap="round" fill="none" />
  </g>
);

// ---------------------------------------------------------------------------------------- rods, bells, floats, fish
/** A rod from butt (bx, by) to tip (tx, ty); bend bulges it (px, + bends the tip down). With a reel, a cork grip and rings. */
export const Rod: React.FC<{bx: number; by: number; tx: number; ty: number; bend?: number; reel?: number; o?: number}> = ({bx, by, tx, ty, bend = 0, reel = 0, o = 1}) => {
  const dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const cx = (bx + tx) / 2 + nx * -bend, cy = (by + ty) / 2 + ny * -bend;
  const at = (t: number): Pt => [(1 - t) * (1 - t) * bx + 2 * (1 - t) * t * cx + t * t * tx, (1 - t) * (1 - t) * by + 2 * (1 - t) * t * cy + t * t * ty];
  const g0 = at(0), g1 = at(0.2), r = at(0.12);
  return (
    <g opacity={o}>
      <path d={`M${bx},${by} Q${cx},${cy} ${tx},${ty}`} fill="none" stroke="#2a2420" strokeWidth={9} strokeLinecap="round" />
      <path d={`M${at(0.3)[0]},${at(0.3)[1]} Q${at(0.65)[0]},${at(0.65)[1]} ${tx},${ty}`} fill="none" stroke="#3a3632" strokeWidth={5} strokeLinecap="round" />
      <path d={`M${g0[0]},${g0[1]} L${g1[0]},${g1[1]}`} stroke="#b88a5a" strokeWidth={15} strokeLinecap="round" />
      <path d={`M${g0[0]},${g0[1]} L${g1[0]},${g1[1]}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.2} />
      {[0.42, 0.62, 0.8, 0.93].map(t => { const q = at(t); return <circle key={t} cx={q[0]} cy={q[1]} r={4} fill="none" stroke="#c9ccd4" strokeWidth={2} />; })}
      <g transform={`translate(${r[0] + nx * 16},${r[1] + ny * 16})`}>
        <circle cx={0} cy={0} r={17} fill="#6d7584" /><circle cx={0} cy={0} r={12} fill="#9aa3b5" /><circle cx={-4} cy={-4} r={4} fill="#fff" opacity={0.4} />
        <path d={`M0,0 L${Math.cos(reel) * 14},${Math.sin(reel) * 14}`} stroke="#2c2f36" strokeWidth={4} strokeLinecap="round" /><circle cx={Math.cos(reel) * 14} cy={Math.sin(reel) * 14} r={4} fill="#2c2f36" />
      </g>
    </g>
  );
};
/** A brass bell hanging from (x, y); swing in degrees. ring 0..1 draws two small arcs beside it. */
export const Bell: React.FC<{x: number; y: number; swing?: number; ring?: number; s?: number}> = ({x, y, swing = 0, ring = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform={`rotate(${swing})`}>
      <line x1={0} y1={0} x2={0} y2={8} stroke="#c9ccd4" strokeWidth={2} />
      <path d="M-9,26 C-9,12 -6,8 0,8 C6,8 9,12 9,26 L12,30 L-12,30 Z" fill="#d6a83e" /><path d="M-9,26 C-9,12 -6,8 0,8 C-2,12 -4,18 -4,30 L-12,30 Z" fill="#fff" opacity={0.3} />
      <circle cx={Math.sin(swing * 0.05) * 4} cy={32} r={3.5} fill="#8a6a2c" />
    </g>
    {ring > 0 ? [1, -1].map(k => <g key={k} opacity={ring}>{[0, 1].map(j => <path key={j} d={`M${k * (18 + j * 9)},${10 - j * 3} Q${k * (24 + j * 10)},20 ${k * (18 + j * 9)},${30 + j * 3}`} fill="none" stroke="#ffe3a0" strokeWidth={2.5} strokeLinecap="round" />)}</g>) : null}
  </g>
);
/** A float on the water at (x, y); dip 0..1 pulls it under. */
export const Float: React.FC<{x: number; y: number; dip?: number; s?: number; c?: string}> = ({x, y, dip = 0, s = 1, c = '#e8553f'}) => (
  <g transform={`translate(${x},${y + dip * 14 * s}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={16} ry={4} fill="#fff" opacity={0.25 * (1 - dip)} />
    <path d="M0,-30 L0,-14" stroke="#2a2a2a" strokeWidth={3} />
    <path d="M-8,-14 C-8,-22 8,-22 8,-14 L5,2 L-5,2 Z" fill={c} /><path d="M-8,-14 C-8,-22 0,-22 0,-20 L-2,2 L-5,2 Z" fill="#fff" opacity={0.3} />
  </g>
);
/** Fishing line as a sagging curve from a to b. */
export const Line: React.FC<{a: Pt; b: Pt; sag?: number; c?: string; w?: number; o?: number}> = ({a, b, sag = 30, c = '#d9dde6', w = 2, o = 0.8}) => (
  <path d={`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.max(a[1], b[1]) + sag} ${b[0]},${b[1]}`} fill="none" stroke={c} strokeWidth={w} opacity={o} />
);
/** A rod rest on the rail: a small fork on a bracket at (x, y). */
export const Rest: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><path d={`M${x},${y} v40`} stroke="#4a4f5c" strokeWidth={6} /><path d={`M${x - 14},${y - 16} Q${x},${y + 8} ${x + 14},${y - 16}`} fill="none" stroke="#6a7080" strokeWidth={6} strokeLinecap="round" /></g>
);
/** A fish, nose at (x, y) pointing left when dir = -1. s ~ 1 is 150 px long. curl -1..1 bends the tail. */
export const Fish: React.FC<{x: number; y: number; s?: number; dir?: number; curl?: number; rot?: number}> = ({x, y, s = 1, dir = 1, curl = 0, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${dir * s},${s})`}>
    <path d={`M0,0 C-20,-30 -90,-34 -120,-6 L${-152},${-30 + curl * 12} L${-146},0 L${-152},${30 + curl * 12} L-120,6 C-90,34 -20,30 0,0 Z`} fill="#8fa3ad" />
    <path d="M0,0 C-20,-30 -90,-34 -120,-6 L-120,-2 C-90,-14 -30,-14 0,0 Z" fill="#4f6670" />
    <path d="M-20,8 C-50,18 -90,18 -118,4" fill="none" stroke="#dfe7ea" strokeWidth={4} opacity={0.6} />
    <circle cx={-18} cy={-5} r={5} fill="#1b1d22" /><circle cx={-19.5} cy={-6.5} r={1.6} fill="#fff" />
    <path d="M-40,-14 Q-34,0 -40,14" fill="none" stroke="#3e5058" strokeWidth={3} />
    <path d="M-70,-22 L-60,-36 L-50,-22 Z" fill="#4f6670" />
  </g>
);

// ---------------------------------------------------------------------------------------- the lamp post and its shadow
/** A pier lamp standing on the deck at (x, y) (its foot), h tall. */
export const LampPost: React.FC<{x: number; y: number; h?: number; on?: number; p: Sky}> = ({x, y, h = 330, on = 0, p}) => (
  <g>
    <rect x={x - 9} y={y - h} width={18} height={h} fill="#2c3340" /><rect x={x - 9} y={y - h} width={6} height={h} fill="#fff" opacity={0.12} />
    <rect x={x - 18} y={y - 26} width={36} height={26} rx={4} fill="#262c38" />
    <path d={`M${x},${y - h} q0,-40 40,-40 h14`} fill="none" stroke="#2c3340" strokeWidth={12} />
    <path d={`M${x + 34},${y - h - 44} h38 l-8,30 h-22 Z`} fill="#262c38" />
    <rect x={x + 40} y={y - h - 14} width={26} height={18} rx={3} fill={mix('#5a5f6a', '#ffe2a0', on)} />
    {on > 0 ? <circle cx={x + 53} cy={y - h - 4} r={60} fill="#ffd98a" opacity={0.18 * on} /> : null}
    <circle cx={x} cy={y - h - 6} r={3} fill={p.glint} opacity={0.4} />
  </g>
);
/** A shadow on the deck strip: from foot (x, yTop..yFront band) out to length len (negative = to the left). */
export const DeckShadow: React.FC<{x: number; top: number; front: number; len: number; o?: number}> = ({x, top, front, len, o = 0.42}) => {
  const ym = (top + front) / 2 + 6, w = 9;
  return <path d={`M${x - w},${ym} L${x + len},${ym - 5} L${x + len + Math.sign(len) * 30},${ym - 22} L${x + len + Math.sign(len) * 56},${ym - 4} L${x + len},${ym + 7} L${x + w},${ym + 8} Z`} fill="#000" opacity={o} />;
};
/** A chalk mark across the deck strip at x, with a label. */
export const Chalk: React.FC<{x: number; top: number; front: number; label?: string; o?: number; c?: string}> = ({x, top, front, label, o = 1, c = '#f4f1e8'}) => (
  <g opacity={o}>
    <path d={`M${x - 4},${top + 4} L${x + 2},${front - 4}`} stroke={c} strokeWidth={5} strokeLinecap="round" opacity={0.85} strokeDasharray="14 4 22 5" />
    <path d={`M${x - 16},${top + 8} L${x + 8},${top + 8}`} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    {label ? <text x={x} y={top - 14} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={c}>{label}</text> : null}
  </g>
);

// ---------------------------------------------------------------------------------------- the rope line, its tags, the buoy
/** A luggage-style tag hanging from (x, y) on the line, with a word. sw = swing in degrees. */
export const Tag: React.FC<{x: number; y: number; t: string; sw?: number; o?: number; c?: string; s?: number}> = ({x, y, t, sw = 0, o = 1, c = '#f2e6c8', s = 1}) => {
  const w = 30 + t.length * 18;
  return (
    <g transform={`translate(${x},${y}) rotate(${sw}) scale(${s})`} opacity={o}>
      <path d="M0,0 L0,16" stroke="#8c8f98" strokeWidth={3} /><circle cx={0} cy={0} r={6} fill="none" stroke="#c9ccd4" strokeWidth={3} />
      <path d={`M${-w / 2 + 12},16 H${w / 2} V62 H${-w / 2} V28 Z`} fill={c} stroke={dk(c, 0.35)} strokeWidth={2} />
      <path d={`M${-w / 2},58 H${w / 2} V62 H${-w / 2} Z`} fill="#000" opacity={0.15} />
      <circle cx={-w / 2 + 12} cy={30} r={4} fill={dk(c, 0.4)} />
      <text x={6} y={49} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill="#4a3a20">{t}</text>
    </g>
  );
};
/** A bell-buoy floating at (x, y) (the waterline). swing rocks the cage and bell; ring draws sound arcs. */
export const Buoy: React.FC<{x: number; y: number; s?: number; swing?: number; ring?: number}> = ({x, y, s = 1, swing = 0, ring = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${swing * 0.25})`}>
    <ellipse cx={0} cy={6} rx={84} ry={12} fill="#000" opacity={0.25} />
    <path d="M-70,0 C-70,-30 70,-30 70,0 C60,16 -60,16 -70,0 Z" fill="#b33a32" /><path d="M-70,0 C-70,-30 0,-34 0,-24 C-30,-22 -50,-12 -70,0 Z" fill="#fff" opacity={0.2} />
    <path d="M-50,-20 L-24,-150 M50,-20 L24,-150 M0,-26 V-150 M-38,-80 H38" stroke="#c94a3e" strokeWidth={8} strokeLinecap="round" />
    <path d="M-30,-150 H30" stroke="#8a2f28" strokeWidth={10} strokeLinecap="round" />
    <g transform="translate(0,-146)"><Bell x={0} y={0} s={2} swing={swing} ring={ring} /></g>
  </g>
);
/** A pulley wheel at (x, y), radius r, turned by rot (radians). */
export const Wheel: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 26, rot = 0}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#5a606e" stroke="#2c3038" strokeWidth={4} /><circle cx={x} cy={y} r={r * 0.6} fill="#3a3f4a" />
    {[0, 1, 2].map(k => <path key={k} d={`M${x},${y} L${x + Math.cos(rot + k * 2.09) * r * 0.85},${y + Math.sin(rot + k * 2.09) * r * 0.85}`} stroke="#8a91a0" strokeWidth={4} />)}
    <circle cx={x} cy={y} r={6} fill="#c9ccd4" />
  </g>
);
/** A rope: a thick strand with a twist pattern, along a path d. len = drawn fraction 0..1 (pathLength = 1). */
export const Rope: React.FC<{d: string; w?: number; c?: string; drawn?: number; o?: number}> = ({d, w = 8, c = '#c8a673', drawn = 1, o = 1}) => (
  <g opacity={o}>
    <path d={d} pathLength={1} fill="none" stroke={dk(c, 0.45)} strokeWidth={w + 3} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${drawn} 2`} />
    <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${drawn} 2`} />
    {drawn >= 0.999 ? <path d={d} fill="none" stroke={dk(c, 0.3)} strokeWidth={w * 0.55} strokeDasharray={`${w * 0.5} ${w * 0.9}`} opacity={0.8} /> : null}
  </g>
);

// ---------------------------------------------------------------------------------------- tackle: swivel, snap, weight, hooks, lures
/** A three-way swivel at (x, y): a brass body with three eyes at angles a1, a2 (inputs, to the left) and out (to the right). */
export const Swivel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[[-1, -0.6], [-1, 0.6], [1, 0]].map(([dx, dy], k) => {
      const ex = dx * 46, ey = dy * 46;
      return <g key={k}><path d={`M0,0 L${ex * 0.6},${ey * 0.6}`} stroke="#a77d2c" strokeWidth={9} /><circle cx={ex} cy={ey} r={12} fill="none" stroke="#c99a3c" strokeWidth={6} /><circle cx={ex - 3} cy={ey - 3} r={12} fill="none" stroke="#fff" strokeWidth={1.5} opacity={0.3} /></g>;
    })}
    <circle cx={0} cy={0} r={22} fill="#c99a3c" /><circle cx={0} cy={0} r={22} fill="none" stroke="#7a5a20" strokeWidth={3} /><circle cx={-6} cy={-7} r={8} fill="#fff" opacity={0.35} />
  </g>
);
export const SWIVEL_EYES = (x: number, y: number, s = 1): Pt[] => [[x - 46 * s, y - 27.6 * s], [x - 46 * s, y + 27.6 * s], [x + 46 * s, y]];
/** A snap link (safety-pin shape) hanging from (x, y), open 0..1. */
export const Snap: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={9} fill="none" stroke="#c9ccd4" strokeWidth={5} />
    <path d="M-6,8 L-18,70 Q-18,90 0,90 Q18,90 18,70 L8,14" fill="none" stroke="#c9ccd4" strokeWidth={6} strokeLinecap="round" />
    <path d={`M8,14 L${14 + open * 20},${70 - open * 6}`} stroke="#e6e8ee" strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** A lead weight (a pear sinker) hanging from (x, y). */
export const Weight: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={7} fill="none" stroke="#c9ccd4" strokeWidth={4} />
    <path d="M0,6 C-30,40 -34,92 0,96 C34,92 30,40 0,6 Z" fill="#6c717d" /><path d="M0,6 C-30,40 -34,92 0,96 C-14,80 -16,40 0,6 Z" fill="#fff" opacity={0.18} />
  </g>
);
/** A hook hanging from (x, y). */
export const Hook: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#c9ccd4'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={5} fill="none" stroke={c} strokeWidth={3.5} />
    <path d="M0,5 V44 Q0,62 -16,58 Q-26,52 -22,40" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" /><path d="M-22,40 L-15,46" stroke={c} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);
/** Three lures of different shapes (the futures held up to the snap): 0 a spoon, 1 a plug, 2 a spinner. */
export const Lure: React.FC<{x: number; y: number; k: number; s?: number; rot?: number}> = ({x, y, k, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <circle cx={0} cy={0} r={7} fill="none" stroke="#c9ccd4" strokeWidth={3.5} />
    {k === 0 ? <><path d="M0,6 C-26,30 -22,86 0,96 C22,86 26,30 0,6 Z" fill="#d7dbe4" /><path d="M0,6 C-26,30 -22,86 0,96 C-8,70 -10,30 0,6 Z" fill="#fff" opacity={0.5} /><path d="M-10,60 C-6,70 6,70 10,60" stroke={C.red} strokeWidth={6} fill="none" /></>
      : k === 1 ? <><rect x={-17} y={8} width={34} height={86} rx={16} fill="#3f8f6b" /><rect x={-17} y={8} width={14} height={86} rx={8} fill="#fff" opacity={0.2} /><circle cx={0} cy={26} r={6} fill="#ffd54a" /><circle cx={0} cy={26} r={2.5} fill="#111" /><path d="M-17,94 L0,108 L17,94" fill="#2e6b50" /></>
        : <><path d="M0,6 V96" stroke="#c9ccd4" strokeWidth={3} /><ellipse cx={14} cy={34} rx={14} ry={22} fill="#e8b04a" transform="rotate(-20,14,34)" /><circle cx={0} cy={62} r={7} fill={C.orange} /><circle cx={0} cy={78} r={7} fill={C.orange} /><path d="M-10,96 h20 l-10,18 Z" fill="#7a4c9e" /></>}
  </g>
);

// ---------------------------------------------------------------------------------------- code helpers
/** The running position in a listing: a solid pointer whose tip is at (x, y). */
export const Run: React.FC<{x: number; y: number; c?: string; s?: number; o?: number}> = ({x, y, c = C.green, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><path d="M0,0 L-22,-15 V-7 H-44 V7 H-22 V15 Z" fill={c} /><path d="M0,0 L-22,-15 V-7 H-44 V0 Z" fill="#fff" opacity={0.22} /></g>
);
/** One line of Rust drawn in a div at (x, y) (top of the line box). */
export const CodeLine: React.FC<{t: string; x: number; y: number; s: number; o?: number; c?: string}> = ({t, x, y, s, o = 1, c}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: c ?? R.ident, opacity: o}}>{c ? t : paintRust(t)}</div>
);
/** A code card whose lines can move: items = [{t, row (may be fractional), o, dx (columns)}]; rows = height in lines. */
export const FlowCard: React.FC<{x: number; y: number; s: number; w: number; rows: number; items: {t: string; row: number; o?: number; dx?: number; c?: string}[]; o?: number; border?: string; children?: React.ReactNode}> = ({x, y, s, w, rows, items, o = 1, border = C.violet, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 44 + rows * s * LH, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(border, 0.45)}`, borderTop: `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
    {items.map((it, i) => (it.o ?? 1) <= 0.001 ? null : <CodeLine key={i} t={it.t} x={32 + (it.dx ?? 0) * s * ADV} y={22 + it.row * s * LH} s={s} o={it.o} c={it.c} />)}
    {children}
  </div>
);
