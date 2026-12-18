// Pressed for Good's world: a small record label. Drawings only; each takes its state as props computed from the frame.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {R, monoStack} from './palette';

export const PAPER = '#efe7d2', PAPER2 = '#dccfb0', INK = '#2a2620', INK2 = '#6d6350', SKIN = '#cfae8c';
export const WOOD = '#8a5a36', WOOD2 = '#5d3a22', STEEL = '#8b93a1', STEEL2 = '#4b5260', BRASS = '#cfa153', VINYL = '#17171c', RUST = '#d4643c', NAVY = '#274a78', MUST = '#e6ac3f';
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
type Pt = [number, number];

/** Text in SVG. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------------------------------- records
export type Rec = 'gg' | 'mc' | 'pc' | 'sc' | 'mx' | 'other' | 'blank';
export const REC: Record<Rec, {bg: string; name: string; label: string; ink: string}> = {
  gg: {bg: '#27517f', name: 'guessing_game', label: MUST, ink: INK},
  mc: {bg: '#b5502f', name: 'my_crate', label: '#e8d9b0', ink: INK},
  pc: {bg: '#f0e6cc', name: 'PrimaryColor', label: '#d8473b', ink: '#f7efdc'},
  sc: {bg: '#2f3440', name: 'SecondaryColor', label: '#e58b35', ink: INK},
  mx: {bg: '#2f7f78', name: 'mix', label: '#5ec4b6', ink: INK},
  other: {bg: '#6d4a7d', name: 'a type', label: '#b39dff', ink: INK},
  blank: {bg: '#9b8a6a', name: '', label: '#cbbd9a', ink: INK},
};

/** A record seen face on. The sheen stays with the light; only the label turns. */
export const DiscFace: React.FC<{x: number; y: number; r: number; rot?: number; rec?: Rec; version?: string; wax?: string; grooves?: boolean; labelR?: number; label?: React.ReactNode; labelColor?: string; lite?: boolean; o?: number}> =
  ({x, y, r, rot = 0, rec = 'gg', version, wax = VINYL, grooves = true, labelR = 0.34, label, labelColor, lite, o = 1}) => {
    const k = REC[rec], lr = r * labelR, lc = labelColor ?? k.label, id = useUid();
    const n = lite ? 5 : 13;
    return (
      <g transform={`translate(${x},${y})`} opacity={o}>
        <defs><radialGradient id={id + 'g'} cx="0.36" cy="0.28" r="0.8"><stop offset="0" stopColor={lt(wax, 0.16)} /><stop offset="1" stopColor={dk(wax, 0.25)} /></radialGradient></defs>
        <circle r={r} fill={grooves ? `url(#${id}g)` : 'none'} stroke={lt(wax, 0.28)} strokeWidth={Math.max(1, r * 0.008)} />
        {grooves ? Array.from({length: n}, (_, i) => { const q = lr * 1.16 + (r * 0.965 - lr * 1.16) * (i / (n - 1)); return <circle key={i} r={q} fill="none" stroke={i % 4 === 3 ? dk(wax, 0.6) : lt(wax, 0.13)} strokeWidth={i % 4 === 3 ? r * 0.011 : Math.max(0.6, r * 0.004)} />; }) : null}
        {/* two soft wedges of light */}
        {[-38, 142].map(a => <g key={a} transform={`rotate(${a})`}>{[[13, 0.05], [7, 0.07], [3, 0.09]].map(([h, op], i) => { const t = h * Math.PI / 180, q = r * 0.975; return <path key={i} d={`M0,0 L${q * Math.cos(t)},${-q * Math.sin(t)} A${q},${q} 0 0 1 ${q * Math.cos(t)},${q * Math.sin(t)} Z`} fill="#fff" opacity={op} />; })}</g>)}
        <g transform={`rotate(${rot})`}>
          <circle r={lr} fill={lc} /><circle r={lr * 0.94} fill="none" stroke={dk(lc, 0.3)} strokeWidth={r * 0.006} />
          {label ?? <>
            <path d={`M${-lr * 0.9},${lr * 0.3} A${lr * 0.94},${lr * 0.94} 0 0 0 ${lr * 0.9},${lr * 0.3} Z`} fill={dk(lc, 0.22)} />
            {lite ? <rect x={-lr * 0.6} y={-lr * 0.55} width={lr * 1.2} height={lr * 0.22} fill={k.ink} opacity={0.8} /> : <>
              <Tx x={0} y={-lr * 0.34} s={Math.min(lr * 0.36, lr * 2.35 / Math.max(4, k.name.length))} c={k.ink} m>{k.name}</Tx>
              {version ? <Tx x={0} y={lr * 0.74} s={lr * 0.34} c={'#fff'} m>{version}</Tx> : null}</>}
          </>}
          <circle r={Math.max(1.5, r * 0.022)} fill="#0b0c0f" />
        </g>
      </g>
    );
  };

/** The picture on a sleeve's front, 300 x 300 from (0,0). */
const CoverArt: React.FC<{rec: Rec; version?: string}> = ({rec, version}) => {
  const k = REC[rec], id = useUid();
  if (rec === 'gg') return <g>
    <rect width={300} height={300} fill={k.bg} /><clipPath id={id}><rect width={300} height={300} /></clipPath>
    <g clipPath={`url(#${id})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M150,158 L136,-60 L164,-60 Z" fill="#fff" opacity={0.055} transform={`rotate(${i * 30},150,158)`} />)}</g>
    <circle cx={150} cy={152} r={78} fill={MUST} /><circle cx={150} cy={152} r={78} fill="none" stroke="#fff4d6" strokeWidth={4} opacity={0.6} />
    <text x={150} y={196} fontFamily={FONT} fontWeight={800} fontSize={126} textAnchor="middle" fill={k.bg}>?</text>
    <Tx x={150} y={46} s={33} c="#fff4d6" m>{k.name}</Tx>
    {version ? <><rect x={0} y={244} width={300} height={56} fill="#f2e8ce" /><Tx x={150} y={287} s={44} c={INK} m>{version}</Tx></> : null}
  </g>;
  if (rec === 'mc') return <g>
    <rect width={300} height={300} fill={k.bg} />
    <path d="M0,300 L300,60 L300,300 Z" fill={dk(k.bg, 0.22)} /><circle cx={212} cy={96} r={44} fill="#f0c063" />
    <text x={132} y={236} fontFamily={FONT} fontWeight={800} fontSize={150} textAnchor="middle" fill="#f5ead0">+1</text>
    <Tx x={24} y={48} s={33} c="#f5ead0" m a="start">{k.name}</Tx>
  </g>;
  if (rec === 'pc') return <g>
    <rect width={300} height={300} fill={k.bg} />
    <circle cx={150} cy={128} r={56} fill="#d8473b" /><circle cx={92} cy={222} r={56} fill="#e9b52f" /><circle cx={208} cy={222} r={56} fill="#2f66b0" />
    <Tx x={150} y={44} s={34} c={INK} m>{k.name}</Tx>
  </g>;
  if (rec === 'sc') return <g>
    <rect width={300} height={300} fill={k.bg} />
    <path d="M34,270 L98,92 L162,270 Z" fill="#e58b35" /><path d="M86,270 L150,92 L214,270 Z" fill="#4aa568" opacity={0.95} /><path d="M138,270 L202,92 L266,270 Z" fill="#7d56a8" opacity={0.95} />
    <Tx x={150} y={48} s={32} c="#f3efe6" m>{k.name}</Tx>
  </g>;
  if (rec === 'mx') return <g>
    <rect width={300} height={300} fill={k.bg} />
    <circle cx={112} cy={180} r={76} fill="#e9b52f" /><circle cx={188} cy={180} r={76} fill="#2f66b0" />
    <path d="M150,114.2 A76,76 0 0 1 150,245.8 A76,76 0 0 1 150,114.2 Z" fill="#4aa568" />
    <Tx x={150} y={56} s={46} c="#f3efe6" m>{k.name}</Tx>
  </g>;
  if (rec === 'other') return <g>
    <rect width={300} height={300} fill={k.bg} />
    <path d="M60,250 Q150,60 240,250" fill="none" stroke="#d9c7ee" strokeWidth={22} /><path d="M100,250 Q150,140 200,250" fill="none" stroke="#e6ac3f" strokeWidth={18} />
    <Tx x={150} y={50} s={38} c="#f3efe6">{k.name}</Tx>
  </g>;
  return <g><rect width={300} height={300} fill={k.bg} /><rect x={30} y={30} width={240} height={240} fill="none" stroke={dk(k.bg, 0.25)} strokeWidth={4} /></g>;
};

/** A record sleeve, front on; (x, y) is its top left, size its side. out = how far the disc sticks out of the right side (0..1). */
export const Sleeve: React.FC<{x: number; y: number; size: number; rec?: Rec; version?: string; out?: number; rot?: number; o?: number; disc?: boolean; dim?: number; children?: React.ReactNode}> = ({x, y, size, rec = 'gg', version, out = 0, rot = 0, o = 1, dim = 0, children}) => {
  const s = size / 300;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot},150,150)`} opacity={o}>
      {out > 0 ? <DiscFace x={150 + 190 * out} y={150} r={141} rec={rec} version={version} /> : null}
      <rect x={5} y={7} width={300} height={300} fill="#000" opacity={0.35} />
      <CoverArt rec={rec} version={version} />
      <rect width={11} height={300} fill="#000" opacity={0.22} /><rect x={11} width={3} height={300} fill="#fff" opacity={0.16} />
      <path d="M180,0 L300,0 L300,150 Z" fill="#fff" opacity={0.06} /><rect width={300} height={300} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={2} />
      {dim > 0 ? <rect width={300} height={300} fill="#0c0d11" opacity={dim} /> : null}
      {children}
    </g>
  );
};

/** The plain paper band a yanked release wears (in sleeve units: put it inside Sleeve). p: 0 = off to the left, 1 = round the sleeve. */
export const Band: React.FC<{p?: number; t?: string}> = ({p = 1, t = 'yanked'}) => p <= 0 ? null : (
  <g transform={`translate(${(1 - p) * -330},0)`}>
    <rect x={-9} y={176} width={318} height={50} fill="#000" opacity={0.3} />
    <rect x={-9} y={170} width={318} height={50} fill="#efe9da" /><rect x={-9} y={170} width={318} height={6} fill="#fff" opacity={0.7} /><rect x={-9} y={213} width={318} height={7} fill="#000" opacity={0.12} />
    <Tx x={150} y={207} s={34} c="#a33b34" w={800}>{t}</Tx>
  </g>
);

// ---------------------------------------------------------------------------------------- the deck, seen from the side and a little above
/** Where the needle touches a Deck's record, in the deck's own units, for p = 0 (outer groove) .. 1 (inner groove). */
export const needleAt = (p: number, k = 0.2): Pt => { const q = lerp(284, 122, p), a = 0.5; return [q * Math.cos(a), q * k * Math.sin(a)]; };
export type DeckProps = {x: number; y: number; s?: number; spin?: number; p?: number; lift?: number; rest?: number; rec?: Rec | null; version?: string; band?: boolean; k?: number; lite?: boolean; wood?: string; glow?: number; onPlatter?: React.ReactNode};
/** A record player. Origin: the platter's centre. 860 wide, about 330 tall. spin in degrees; p = needle position; lift 0..1; rest 0..1 swings the arm to its rest. */
export const Deck: React.FC<DeckProps> = ({x, y, s = 1, spin = 0, p = 0, lift = 0, rest = 0, rec = 'gg', version, band, k = 0.2, lite, wood = WOOD, glow = 0, onPlatter}) => {
  const R0 = 300, n = needleAt(p, k);
  const piv: Pt = [372, -22], restPt: Pt = [405, 64];
  const tip: Pt = [lerp(n[0], restPt[0], rest), lerp(n[1], restPt[1], rest) - 34 * lift - 18 * Math.sin(Math.PI * rest) - 8];
  const id = useUid();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <linearGradient id={id + 'w'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lt(wood, 0.1)} /><stop offset="1" stopColor={dk(wood, 0.35)} /></linearGradient>
        <linearGradient id={id + 't'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a4e59" /><stop offset="1" stopColor="#2b2e36" /></linearGradient>
      </defs>
      <ellipse cx={30} cy={212} rx={470} ry={22} fill="#000" opacity={0.4} />
      {/* top and front */}
      <path d="M-360,-92 L430,-92 L478,84 L-418,84 Z" fill={`url(#${id}t)`} /><path d="M-360,-92 L430,-92 L431,-88 L-361,-88 Z" fill="#fff" opacity={0.18} />
      <rect x={-418} y={84} width={896} height={100} rx={4} fill={`url(#${id}w)`} />
      {lite ? null : Array.from({length: 7}, (_, i) => <path key={i} d={`M-416,${96 + i * 12} C-200,${90 + i * 13} 120,${104 + i * 11} 476,${95 + i * 12}`} stroke={dk(wood, 0.45)} strokeWidth={1.6} fill="none" opacity={0.5} />)}
      <rect x={-418} y={84} width={896} height={5} fill="#fff" opacity={0.16} />
      {[-372, 392].map(q => <rect key={q} x={q} y={184} width={44} height={22} rx={4} fill="#101216" />)}
      <circle cx={392} cy={134} r={20} fill={BRASS} /><circle cx={392} cy={134} r={20} fill="none" stroke="#000" strokeOpacity={0.4} strokeWidth={3} /><rect x={389} y={116} width={5} height={17} fill="#3a2a12" />
      <circle cx={330} cy={134} r={8} fill={mix('#3a2420', '#ff8a5c', glow)} />
      {/* platter */}
      <ellipse cx={0} cy={12} rx={R0 + 12} ry={(R0 + 12) * k} fill="#0d0e11" /><ellipse cx={0} cy={4} rx={R0 + 10} ry={(R0 + 10) * k} fill={STEEL} /><ellipse cx={0} cy={-1} rx={R0 + 10} ry={(R0 + 10) * k} fill="#2a2c33" />
      {rec ? <g>
        <ellipse cx={0} cy={-3} rx={R0} ry={R0 * k} fill="#050507" />
        <g transform={`translate(0,-8) scale(1,${k})`}><DiscFace x={0} y={0} r={R0} rot={spin} rec={rec} version={version} lite={lite} /></g>
        {band ? <g transform={`translate(0,-8) scale(1,${k})`}><g transform={`rotate(${spin})`}><rect x={-R0 * 0.34} y={-16} width={R0 * 0.68} height={40} fill="#efe9da" /></g></g> : null}
        <ellipse cx={0} cy={-10} rx={5} ry={7} fill="#d5d9e2" />
      </g> : null}
      {onPlatter}
      {/* tonearm */}
      <ellipse cx={piv[0] + 8} cy={piv[1] + 18} rx={44} ry={13} fill="#000" opacity={0.4} /><ellipse cx={piv[0]} cy={piv[1] + 8} rx={38} ry={12} fill={STEEL2} /><rect x={piv[0] - 17} y={piv[1] - 44} width={34} height={52} rx={7} fill={STEEL} /><rect x={piv[0] - 17} y={piv[1] - 44} width={11} height={52} rx={5} fill="#fff" opacity={0.28} />
      <rect x={piv[0] + 20} y={piv[1] - 46} width={46} height={30} rx={6} fill="#3a3e48" />
      <path d={`M${piv[0] + 22},${piv[1] - 32} L${piv[0] - 20},${piv[1] - 34} Q${(piv[0] + tip[0]) / 2 + 10},${Math.min(piv[1], tip[1]) - 58} ${tip[0] + 14},${tip[1] - 22}`} fill="none" stroke="#d5d9e2" strokeWidth={9} strokeLinecap="round" />
      <path d={`M${tip[0] + 26},${tip[1] - 34} L${tip[0] - 12},${tip[1] - 18} L${tip[0] - 10},${tip[1] - 3} L${tip[0] + 22},${tip[1] - 12} Z`} fill={RUST} /><path d={`M${tip[0] - 4},${tip[1] - 6} l-1,${rest > 0.95 ? 4 : 8 }`} stroke="#f3efe6" strokeWidth={4} />
    </g>
  );
};

/** The sound of a record as a smooth trace: the same value for the same time, always within -1..1. */
export const wave = (t: number, seed = 0) => 0.42 * Math.sin(t * 5.1 + seed) * Math.sin(t * 0.9 + 1 + seed) + 0.3 * Math.sin(t * 11.3 + 0.6 * seed) + 0.2 * Math.sin(t * 19.7 + 2) * Math.sin(t * 1.7);
/** A path through f(i), i = 0..n, from (x0, y) to (x1, y), with amplitude a. */
export const tracePath = (x0: number, x1: number, y: number, a: number, f: (u: number) => number, step = 5) => {
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) / step)); let d = '';
  for (let i = 0; i <= n; i++) { const u = i / n; d += `${i ? 'L' : 'M'}${(x0 + (x1 - x0) * u).toFixed(1)},${(y - a * f(u)).toFixed(1)}`; }
  return d;
};

// ---------------------------------------------------------------------------------------- hands and people
export type Pose = 'open' | 'reach' | 'grip' | 'fist' | 'point';
/** A forearm and hand pointing up, seen from its back; origin at the fingertips' centre for open/reach/point, at the knuckles for grip/fist.
    thumbOver: draw only the thumb (put it in front of what the hand holds, over a hand drawn behind it). */
export const Hand: React.FC<{x: number; y: number; s?: number; rot?: number; pose?: Pose; sleeve?: string; flip?: boolean; arm?: number; thumb?: 'all' | 'only' | 'none'; skin?: string; o?: number}> =
  ({x, y, s = 1, rot = 0, pose = 'open', sleeve = '#4c6a8f', flip, arm = 420, thumb = 'all', skin = SKIN, o = 1}) => {
    const curl = pose === 'open' ? 1 : pose === 'reach' ? 0.86 : pose === 'point' ? 0.34 : 0.3;
    const L = [78, 94, 88, 66].map((q, i) => pose === 'point' && i === 0 ? 92 : q * curl);
    const XS = [-36, -12, 12, 35], dkS = dk(skin, 0.24);
    const oy = pose === 'grip' || pose === 'fist' ? 110 : 110 + Math.max(...L);
    const th = pose === 'fist' || pose === 'point' ? <path d="M-46,34 C-56,-8 -30,-30 10,-24" stroke={lt(skin, 0.05)} strokeWidth={24} strokeLinecap="round" fill="none" />
      : <path d={pose === 'grip' ? 'M-44,56 C-78,30 -82,4 -70,-34' : 'M-42,58 C-74,38 -88,8 -90,-24'} stroke={lt(skin, 0.05)} strokeWidth={25} strokeLinecap="round" fill="none" />;
    return (
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s}) translate(0,${oy - 110})`} opacity={o}>
        {thumb === 'only' ? th : <>
          <path d={`M-33,62 L-38,${96 + arm} L42,${96 + arm} L35,62 Z`} fill={skin} /><path d={`M8,62 L14,${96 + arm} L42,${96 + arm} L35,62 Z`} fill="#000" opacity={0.1} />
          <path d={`M-48,112 L-60,${110 + arm} L64,${110 + arm} L50,112 Z`} fill={sleeve} /><path d={`M12,112 L18,${110 + arm} L64,${110 + arm} L50,112 Z`} fill="#000" opacity={0.2} /><rect x={-52} y={104} width={106} height={24} rx={8} fill={lt(sleeve, 0.14)} />
          {L.map((q, i) => <g key={i}><line x1={XS[i] * 0.94} y1={0} x2={XS[i] * (1 + 0.1 * curl)} y2={-q - 4} stroke={i === 3 ? mix(skin, '#000000', 0.08) : skin} strokeWidth={22.5} strokeLinecap="round" />
            {i < 3 ? <line x1={XS[i] * 0.94 + 12} y1={6} x2={XS[i] * (1 + 0.1 * curl) + 12.5} y2={-Math.min(q, L[i + 1]) + 4} stroke={dkS} strokeWidth={2.4} strokeLinecap="round" /> : null}
            {curl > 0.5 ? <path d={`M${XS[i] - 6},${-q * 0.5} q6,3 12,0`} stroke={dkS} strokeWidth={2} fill="none" opacity={0.6} /> : null}</g>)}
          <path d="M-48,0 C-50,-14 48,-14 47,2 C48,40 44,66 36,82 L-34,82 C-44,62 -50,34 -48,0 Z" fill={skin} /><path d="M22,-8 C46,-8 48,0 47,2 C48,40 44,66 36,82 L14,82 C26,50 28,20 22,-8 Z" fill="#000" opacity={0.1} />
          {thumb === 'all' ? th : null}
        </>}
      </g>
    );
  };

const joint = (a: Pt, b: Pt, l1: number, l2: number, bend: number): Pt => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u: Pt = [dx / d, dy / d];
  return [a[0] + u[0] * k - u[1] * h * bend, a[1] + u[1] * k + u[0] * h * bend];
};
/** A person as a solid silhouette, no face. Feet at (x, y), 400·s tall; hand targets in the figure's own units. */
export const Person: React.FC<{x: number; y: number; s?: number; color?: string; hair?: string; hat?: boolean; bun?: boolean; flip?: boolean; lean?: number; nod?: number; hl?: Pt; hr?: Pt; o?: number; apron?: string; children?: React.ReactNode}> =
  ({x, y, s = 1, color = '#5a6a86', hair = '#3a2f28', hat, bun, flip, lean = 0, nod = 0, hl = [-76, -132], hr = [76, -132], o = 1, apron, children}) => {
    const arm = (a: Pt, h: Pt, bend: number, c: string) => { const e = joint(a, h, 74, 70, bend); return <g><path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`} stroke={c} strokeWidth={29} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={h[0]} cy={h[1]} r={14} fill={SKIN} /></g>; };
    return (
      <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
        <ellipse cx={0} cy={2} rx={76} ry={9} fill="#000" opacity={0.3} />
        {[22, -22].map(q => <g key={q}><path d={`M${q},-120 L${q * 1.15},-8`} stroke={q > 0 ? '#1d2028' : '#262a34'} strokeWidth={32} fill="none" /><path d={`M${q * 1.15 - 18},2 q0,-20 18,-20 q10,8 26,10 q8,2 8,10 Z`} fill="#121318" /></g>)}
        <g transform={`rotate(${lean},0,-100)`}>
          <path d="M-26,-294 C-58,-290 -68,-272 -68,-242 L-60,-112 Q0,-100 60,-112 L68,-242 C68,-272 58,-290 26,-294 Z" fill={color} /><path d="M12,-294 L26,-294 C58,-290 68,-272 68,-242 L60,-112 Q38,-106 14,-104 Z" fill="#000" opacity={0.16} />
          {apron ? <path d="M-38,-236 L38,-236 L50,-92 L-50,-92 Z" fill={apron} /> : null}
          <g transform={`rotate(${nod},0,-296) translate(0,${Math.abs(nod) * 0.3})`}>
            <path d="M-13,-322 L13,-322 L16,-288 Q0,-280 -16,-288 Z" fill={dk(SKIN, 0.22)} /><ellipse cx={0} cy={-338} rx={28} ry={34} fill={SKIN} /><path d="M9,-370 A28,34 0 0 1 9,-305 Q22,-338 9,-370 Z" fill="#000" opacity={0.1} />
            {bun ? <circle cx={0} cy={-386} r={16} fill={hair} /> : null}
            <path d="M-31,-336 C-34,-384 34,-384 31,-336 C24,-358 -8,-364 -31,-336 Z" fill={hair} />
            {hat ? <g><path d="M-36,-354 C-42,-388 22,-394 36,-368 L52,-352 Q10,-358 -36,-354 Z" fill="#6b4b34" /></g> : null}
          </g>
          {arm([-54, -266], hl, 1, lt(color, 0.06))}{arm([54, -266], hr, -1, dk(color, 0.12))}
          {children}
        </g>
      </g>
    );
  };

// ---------------------------------------------------------------------------------------- rooms
/** A plain room: wall and floor, with a pool of light. */
export const Room: React.FC<{wall?: string; floor?: string; y?: number; lx?: number; ly?: number; light?: number; boards?: boolean}> = ({wall = '#2a2c36', floor = '#3a2a20', y = 800, lx = 960, ly = 420, light = 1, boards = true}) => {
  const id = useUid();
  return (
    <g>
      <defs><radialGradient id={id} cx={lx} cy={ly} r={1150} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd7a0" stopOpacity={0.26 * light} /><stop offset="0.5" stopColor="#ffb870" stopOpacity={0.08 * light} /><stop offset="1" stopColor="#000" stopOpacity={0.45} /></radialGradient></defs>
      <rect x={-60} y={-60} width={2040} height={y + 60} fill={wall} /><rect x={-60} y={y} width={2040} height={1200 - y} fill={floor} />
      {boards ? Array.from({length: 5}, (_, i) => <line key={i} x1={-60} x2={1980} y1={y + 34 + i * i * 14 + i * 26} y2={y + 34 + i * i * 14 + i * 26} stroke="#000" strokeOpacity={0.22} strokeWidth={2 + i * 0.6} />) : null}
      <rect x={-60} y={y - 22} width={2040} height={22} fill={dk(wall, 0.3)} /><rect x={-60} y={y - 22} width={2040} height={3} fill="#fff" opacity={0.08} />
      <rect x={-60} y={-60} width={2040} height={1260} fill={`url(#${id})`} />
    </g>
  );
};

/** A soft pool of light. */
export const Pool: React.FC<{x: number; y: number; rx: number; ry: number; o: number; c?: string}> = ({x, y, rx, ry, o, c = C.gold}) => { const id = useUid(); return o > 0 ? <g opacity={o}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.5} /><stop offset="0.5" stopColor={c} stopOpacity={0.2} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></g> : null; };

/** A shop rack's shelf: sleeves stand on it, leaning on the back board; draw the sleeves as children, then the lip covers their feet. */
export const Rack: React.FC<{x: number; y: number; w: number; h?: number; wood?: string; lip?: number; children?: React.ReactNode}> = ({x, y, w, h = 300, wood = WOOD, lip = 34, children}) => (
  <g>
    <rect x={x - 14} y={y - h - 14} width={w + 28} height={h + lip + 26} rx={8} fill="#000" opacity={0.3} />
    <rect x={x - 16} y={y - h - 18} width={w + 32} height={h + lip + 24} rx={8} fill={dk(wood, 0.25)} /><rect x={x} y={y - h} width={w} height={h + 4} fill={dk(wood, 0.6)} />
    {Array.from({length: Math.floor(w / 110)}, (_, i) => <line key={i} x1={x + (i + 1) * w / (Math.floor(w / 110) + 1)} x2={x + (i + 1) * w / (Math.floor(w / 110) + 1)} y1={y - h} y2={y} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />)}
    <rect x={x} y={y - h} width={w} height={18} fill="#000" opacity={0.3} />
    {children}
    <rect x={x - 16} y={y - 4} width={w + 32} height={lip} rx={5} fill={wood} /><rect x={x - 16} y={y - 4} width={w + 32} height={5} rx={2} fill="#fff" opacity={0.22} /><rect x={x - 16} y={y - 12 + lip} width={w + 32} height={8} rx={3} fill="#000" opacity={0.28} />
  </g>
);

// ---------------------------------------------------------------------------------------- the documentation page card
/** A plain browser window. Text inside is exactly what cargo doc produced; h is the body's height. */
export const PageCard: React.FC<{x: number; y: number; w: number; h: number; url: string; s?: number; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, url, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 50, borderRadius: 14, overflow: 'hidden', background: '#faf8f2', boxShadow: '0 22px 54px rgba(0,0,0,.5)', opacity: o, ...style}}>
    <PageBar url={url} w={w} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 50, bottom: 0}}>{children}</div>
  </div>
);
export const PageBar: React.FC<{url: string; w: number}> = ({url}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 50, background: '#d9d4c6', display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 16, boxSizing: 'border-box'}}>
    {[0, 1, 2].map(i => <div key={i} style={{width: 14, height: 14, borderRadius: 7, background: '#a9a393'}} />)}
    <div style={{marginLeft: 12, marginRight: 16, flex: 1, height: 32, borderRadius: 16, background: '#f7f4ea', fontFamily: mono, fontSize: 20, lineHeight: '32px', color: '#5b564a', paddingLeft: 16, whiteSpace: 'nowrap', overflow: 'hidden'}}>{url}</div>
  </div>
);
const PG = {ink: '#26241f', link: '#2f5fa8', code: '#ece7da'};
/** "Function add_one", "Crate art": rustdoc's page title, the kind plain and the name in colour. */
export const PgTitle: React.FC<{t: string; s?: number}> = ({t, s = 40}) => { const [k, ...n] = t.split(' '); return <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: PG.ink, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{k} <span style={{color: '#a5552c'}}>{n.join(' ')}</span></div>; };
export const PgHead: React.FC<{t: string; s?: number; o?: number}> = ({t, s = 30, o = 1}) => <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: PG.ink, borderBottom: '2px solid #cfc8b6', paddingBottom: 4, opacity: o}}>{t}</div>;
export const PgText: React.FC<{s?: number; children?: React.ReactNode}> = ({s = 25, children}) => <div style={{fontFamily: FONT, fontSize: s, fontWeight: 500, color: PG.ink, lineHeight: 1.4}}>{children}</div>;
export const PgCode: React.FC<{lines: string[]; s?: number; link?: boolean; on?: number[]}> = ({lines, s = 24, link, on}) => (
  <div style={{background: PG.code, borderRadius: 8, padding: '12px 18px', fontFamily: mono, fontSize: s, lineHeight: 1.5, color: link ? PG.link : PG.ink, whiteSpace: 'pre'}}>
    {lines.map((l, i) => <div key={i} style={{opacity: on ? on[i] : 1}}>{l || ' '}</div>)}</div>
);
export const PgList: React.FC<{items: string[]; s?: number}> = ({items, s = 26}) => <div>{items.map(t => <div key={t} style={{fontFamily: mono, fontSize: s, fontWeight: 700, color: PG.link, lineHeight: 1.6}}>{t}</div>)}</div>;

/** Doc comments in cream (they're for other people to read), the Markdown marks a touch brighter. */
export const DOC = '#f1e2bd';
export const isDoc = (l: string) => /^\s*\/\/[\/!]/.test(l);

// ---------------------------------------------------------------------------------------- the two machines
/** A round dial with four clicks, 0 to 3. v may be fractional while it turns. */
export const Dial: React.FC<{x: number; y: number; r?: number; v: number; lit?: number; color?: string}> = ({x, y, r = 80, v, lit = 0, color = BRASS}) => {
  const ang = (i: number) => -120 + i * 80;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle cx={4} cy={8} r={r * 1.42} fill="#000" opacity={0.35} /><circle r={r * 1.42} fill="#23262e" stroke={mix('#4b5260', C.gold, lit)} strokeWidth={5} />
      {lit > 0 ? <circle r={r * 1.5} fill="none" stroke={C.gold} strokeWidth={4} opacity={0.5 * lit} /> : null}
      {[0, 1, 2, 3].map(i => { const a = (ang(i) - 90) * Math.PI / 180, on = Math.abs(v - i) < 0.35; return <g key={i}>
        <line x1={Math.cos(a) * r * 0.98} y1={Math.sin(a) * r * 0.98} x2={Math.cos(a) * r * 1.06} y2={Math.sin(a) * r * 1.06} stroke={on ? C.gold : C.dim} strokeWidth={5} />
        <Tx x={Math.cos(a) * r * 1.23} y={Math.sin(a) * r * 1.23 + r * 0.11} s={r * 0.34} c={on ? C.gold : C.dim} m>{i}</Tx></g>; })}
      <circle r={r * 0.88} fill={color} /><circle r={r * 0.88} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={4} /><path d={`M${-r * 0.75},${-r * 0.2} A${r * 0.78},${r * 0.78} 0 0 1 ${r * 0.3},${-r * 0.72}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={6} fill="none" strokeLinecap="round" />
      {Array.from({length: 24}, (_, i) => <line key={i} x1={0} x2={0} y1={-r * 0.88} y2={-r * 0.79} stroke="#000" strokeOpacity={0.3} strokeWidth={3} transform={`rotate(${i * 15 + ang(0) + v * 80})`} />)}
      <g transform={`rotate(${ang(0) + v * 80})`}><rect x={-r * 0.06} y={-r * 0.8} width={r * 0.12} height={r * 0.62} rx={4} fill="#2a1d0c" /></g>
      <circle r={r * 0.34} fill={lt(color, 0.15)} stroke="#000" strokeOpacity={0.2} strokeWidth={2} />
    </g>
  );
};
/** The small cutting lathe. Origin: middle of its foot; about 420 wide and 300 tall. run 0..1 = cutting; spin in degrees. */
export const Lathe: React.FC<{x: number; y: number; s?: number; spin?: number; cut?: number; disc?: boolean}> = ({x, y, s = 1, spin = 0, cut = 0, disc = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={235} ry={14} fill="#000" opacity={0.4} />
    <path d="M-196,-96 L196,-96 L214,-8 L-214,-8 Z" fill="#33503f" /><path d="M-196,-96 L196,-96 L198,-86 L-198,-86 Z" fill="#fff" opacity={0.16} /><rect x={-214} y={-8} width={428} height={12} fill="#1c2b22" />
    <path d="M-120,-70 h110 M-120,-54 h80" stroke="#cfe0c8" strokeOpacity={0.35} strokeWidth={5} /><circle cx={130} cy={-52} r={16} fill={BRASS} /><circle cx={86} cy={-52} r={9} fill="#d8473b" />
    <ellipse cx={0} cy={-104} rx={176} ry={36} fill="#14161b" /><ellipse cx={0} cy={-112} rx={172} ry={34} fill={STEEL} />
    {disc ? <g transform="translate(0,-120) scale(1,0.2)"><DiscFace x={0} y={0} r={160} rot={spin} rec="blank" wax="#3b3f4a" lite /></g> : <ellipse cx={0} cy={-115} rx={160} ry={30} fill="#3a3e48" />}
    {/* bridge and cutting head */}
    <rect x={-196} y={-236} width={24} height={150} rx={5} fill={STEEL2} /><rect x={172} y={-236} width={24} height={150} rx={5} fill={STEEL2} /><rect x={-206} y={-250} width={412} height={26} rx={8} fill={STEEL} /><rect x={-206} y={-250} width={412} height={8} rx={4} fill="#fff" opacity={0.3} />
    <g transform={`translate(${lerp(112, 40, cut)},0)`}><rect x={-26} y={-264} width={52} height={58} rx={7} fill={RUST} /><rect x={-26} y={-264} width={18} height={58} rx={6} fill="#fff" opacity={0.18} /><path d="M-12,-206 L12,-206 L3,-128 L-3,-128 Z" fill="#d5d9e2" />{cut > 0 && cut < 1 ? <path d={`M2,-128 q18,-26 40,${-14 - 10 * Math.sin(spin / 9)} t34,-8`} stroke="#9aa0ad" strokeWidth={4} fill="none" /> : null}</g>
  </g>
);
/** The full press. Origin: middle of its foot; about 440 wide and 420 tall. down 0..1 = how far the top plate is closed. */
export const Press: React.FC<{x: number; y: number; s?: number; down?: number; disc?: boolean; heat?: number}> = ({x, y, s = 1, down = 0, disc = true, heat = 0}) => {
  const top = lerp(-268, -158, down);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={245} ry={15} fill="#000" opacity={0.4} />
      <rect x={-196} y={-400} width={34} height={330} fill={STEEL2} /><rect x={162} y={-400} width={34} height={330} fill={STEEL2} /><rect x={-196} y={-400} width={9} height={330} fill="#fff" opacity={0.2} /><rect x={162} y={-400} width={9} height={330} fill="#fff" opacity={0.2} />
      <rect x={-22} y={-372} width={44} height={top + 372} fill="#c3c8d2" /><rect x={-22} y={-372} width={14} height={top + 372} fill="#fff" opacity={0.45} />
      <rect x={-222} y={-424} width={444} height={62} rx={10} fill="#7c2f2c" /><rect x={-222} y={-424} width={444} height={12} rx={6} fill="#fff" opacity={0.2} />
      {/* lower plate, disc, upper plate */}
      <rect x={-168} y={-112} width={336} height={30} rx={6} fill={STEEL} />
      {disc ? <><ellipse cx={0} cy={-114} rx={140} ry={17} fill={mix('#1b1b20', '#d05a30', heat)} /><ellipse cx={0} cy={-118} rx={46} ry={5} fill={MUST} /></> : null}
      <rect x={-176} y={top} width={352} height={34} rx={6} fill={STEEL} /><rect x={-176} y={top} width={352} height={9} rx={4} fill="#fff" opacity={0.4} /><rect x={-150} y={top + 34} width={300} height={9} fill={STEEL2} />
      <path d="M-226,-82 L226,-82 L240,0 L-240,0 Z" fill="#7c2f2c" /><path d="M-226,-82 L226,-82 L228,-72 L-228,-72 Z" fill="#fff" opacity={0.18} />
      <circle cx={-150} cy={-40} r={24} fill="#efe7d2" /><line x1={-150} y1={-40} x2={-150 + 16 * Math.cos(-2.4 + 2.4 * down)} y2={-40 + 16 * Math.sin(-2.4 + 2.4 * down)} stroke="#a33b34" strokeWidth={4} />
    </g>
  );
};
/** Puffs of steam rising from (x, y); t = seconds since they left. */
export const Steam: React.FC<{x: number; y: number; w: number; t: number; n?: number; s?: number; life?: number}> = ({x, y, w, t, n = 12, s = 1, life = 1.6}) => {
  const id = useUid();
  if (t <= 0) return null;
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor="#fff" stopOpacity={0.5} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient></defs>
    {Array.from({length: n}, (_, i) => { const d = rnd('st' + i) * 0.35, q = (t - d) / life; if (q <= 0 || q >= 1) return null; const px = x + (rnd('sx' + i) - 0.5) * w; return <circle key={i} cx={px + (px - x) * q * 0.5 + 18 * Math.sin(q * 5 + i)} cy={y - 190 * s * q * (0.6 + 0.7 * rnd('sy' + i))} r={s * (34 + 70 * q)} fill={`url(#${id})`} opacity={Math.sin(Math.PI * Math.sqrt(q)) * 0.8} />; })}</g>;
};
/** An open reel of tape. */
export const Reel: React.FC<{x: number; y: number; r: number; rot?: number; full?: number}> = ({x, y, r, rot = 0, full = 0.9}) => (
  <g transform={`translate(${x},${y})`}><circle cx={5} cy={9} r={r} fill="#000" opacity={0.35} /><circle r={r} fill="#c3c8d2" /><circle r={r * lerp(0.4, 0.93, full)} fill="#5a3626" /><circle r={r * lerp(0.4, 0.93, full)} fill="none" stroke="#3a2218" strokeWidth={3} />
    <g transform={`rotate(${rot})`}>{[0, 120, 240].map(a => <path key={a} transform={`rotate(${a})`} d={`M${-r * 0.2},${-r * 0.4} Q0,${-r * 0.5} ${r * 0.2},${-r * 0.4} L${r * 0.36},${-r * 0.9} Q0,${-r * 1.05} ${-r * 0.36},${-r * 0.9} Z`} fill="#16181d" opacity={0.55} />)}<circle r={r * 0.34} fill="#d5d9e2" /><circle r={r * 0.12} fill="#16181d" />{[0, 120, 240].map(a => <rect key={a} x={-3} y={-r * 0.26} width={6} height={r * 0.14} fill="#16181d" transform={`rotate(${a})`} />)}</g>
  </g>
);

// ---------------------------------------------------------------------------------------- the browsing bin
export const BIN = {x: 80, w: 920, top: 670, bottom: 930, feet: 770};
const LIFT = [0, 150, 250];
/** The top edge of something standing in the bin: depth 0 is the divider row, 1 and 2 are behind it. */
export const binTop = (h: number, depth: number, rise: number) => BIN.feet - h - LIFT[depth] * rise;
export type BinDiv = {x: number; w: number; label: string; o?: number; h?: number};
export type BinRec = {x: number; size: number; depth: number; rec: Rec; o?: number; up?: number; ghost?: number};
/** A shop's browsing bin, front on. rise 0 = at the customer's eye level, 1 = from a little above. */
export const Bin: React.FC<{rise: number; divs: BinDiv[]; recs: BinRec[]; title?: string; children?: React.ReactNode}> = ({rise, divs, recs, title, children}) => {
  const {x, w, top, bottom} = BIN, by = top - 360 * rise, ids = useUid();
  return (
    <g>
      <ellipse cx={x + w / 2} cy={bottom + 26} rx={w / 2 + 30} ry={16} fill="#000" opacity={0.4} />
      <path d={`M${x + 40},${by} L${x + w - 40},${by} L${x + w},${top + 6} L${x},${top + 6} Z`} fill="#20150e" />
      <path d={`M${x + 40},${by} L${x + 58},${by} L${x + 26},${top + 6} L${x},${top + 6} Z`} fill={dk(WOOD, 0.12)} /><path d={`M${x + w - 40},${by} L${x + w - 58},${by} L${x + w - 26},${top + 6} L${x + w},${top + 6} Z`} fill={dk(WOOD, 0.35)} />
      {rise > 0.02 ? <rect x={x + 40} y={by - 14} width={w - 80} height={16} rx={4} fill={dk(WOOD, 0.1)} /> : null}
      <clipPath id={ids}><rect x={0} y={0} width={1920} height={top + 10} /></clipPath>
      <g clipPath={`url(#${ids})`}>
        {[...recs].sort((a, b) => b.depth - a.depth).map((r, i) => <g key={r.rec + i} opacity={r.o ?? 1}><Sleeve x={r.x} y={binTop(r.size, r.depth, rise) - (r.up ?? 0)} size={r.size} rec={r.rec} /></g>)}
        {divs.map(d => { const h = d.h ?? 350, y = binTop(h, 0, rise); return <g key={d.label} opacity={d.o ?? 1}>
          <rect x={d.x + 6} y={y + 8} width={d.w} height={h} rx={10} fill="#000" opacity={0.3} /><rect x={d.x} y={y} width={d.w} height={h} rx={10} fill="#e9dfc4" /><rect x={d.x} y={y} width={d.w} height={12} rx={6} fill="#fff" opacity={0.6} /><rect x={d.x + 14} y={y + 100} width={d.w - 28} height={4} fill={RUST} opacity={0.6} />
          <Tx x={d.x + d.w / 2} y={y + 76} s={Math.min(62, d.w / (d.label.length * 0.72))} c={INK} m>{d.label}</Tx></g>; })}
        {recs.map((r, i) => (r.ghost ?? 0) > 0 ? <g key={i} opacity={r.ghost}><rect x={r.x} y={binTop(r.size, r.depth, rise) + 74} width={r.size} height={r.size} fill="none" stroke={REC[r.rec].bg} strokeWidth={5} strokeDasharray="14 10" /></g> : null)}
      </g>
      {/* the front */}
      <rect x={x - 12} y={top} width={w + 24} height={bottom - top} rx={8} fill={WOOD} /><rect x={x - 12} y={top} width={w + 24} height={16} rx={6} fill={lt(WOOD, 0.14)} /><rect x={x - 12} y={bottom - 18} width={w + 24} height={18} rx={6} fill={dk(WOOD, 0.35)} />
      {[0.25, 0.5, 0.75].map(q => <line key={q} x1={x - 12} x2={x + w + 12} y1={top + (bottom - top) * q} y2={top + (bottom - top) * q + 2} stroke={dk(WOOD, 0.35)} strokeWidth={2} opacity={0.5} />)}
      {title ? <g><rect x={x + w / 2 - 100} y={top + 92} width={200} height={84} rx={8} fill={PAPER} stroke={BRASS} strokeWidth={6} /><Tx x={x + w / 2} y={top + 152} s={56} c={INK} m>{title}</Tx></g> : null}
      {children}
    </g>
  );
};
/** The display rail along the bin's front, with room for covers standing face out. */
export const Rail: React.FC<{p?: number; glow?: number}> = ({p = 1, glow = 0}) => p <= 0 ? null : (
  <g opacity={p}><rect x={BIN.x - 30} y={BIN.bottom - 18} width={BIN.w + 60} height={26} rx={6} fill="#b98a55" /><rect x={BIN.x - 30} y={BIN.bottom - 18} width={BIN.w + 60} height={6} rx={3} fill="#fff" opacity={0.35} />{glow > 0 ? <rect x={BIN.x - 34} y={BIN.bottom - 22} width={BIN.w + 68} height={34} rx={8} fill="none" stroke={C.gold} strokeWidth={5} opacity={glow} /> : null}</g>
);
