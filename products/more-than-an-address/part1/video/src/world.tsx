// More Than an Address: a toymaker's workshop. Drawings only; each takes its state as numbers computed from the frame.
// The bench is the stack and the storeroom shelf behind it is the heap (BENCH, STORE, SHELF: their fixed places).
// SVG pieces go inside <Svg>; flat colours (no gradient ids) wherever a piece may sit inside an effect.
import React from 'react';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack} from './palette';

export const PAPER = '#efe7d2', INK = '#2a2620', SKIN = '#d3a882', SKIN_D = '#b48862';
export const OAK = '#a9713d', OAK_L = '#c98f55', OAK_D = '#74482a', DARK = '#15110f', BRASS = '#d8a748', BRASS_D = '#8d6524', TIN = '#3d7ea8', TIN_D = '#285a7c', CREAM = '#f3e3bd', CORD = '#d8c39a';
export const mono = monoStack(MONO);
export const BENCH = 800;                                   // y of the bench top's back edge
export const STORE = {x: 1010, y: 214, w: 850, h: 586};     // the opening in the wall, and the shelf board in it
export const SHELF = 640;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const x = cl(t); return x * x * (3 - 2 * x); };
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl(t)).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, t = 0.3) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
export const useUid = () => 'u' + React.useId().replace(/[^a-z0-9]/gi, '');
/** A damped wobble: 1 at t=0, settling to 0; t in frames. */
export const wob = (t: number, per = 14, tau = 16) => t < 0 ? 0 : Math.exp(-t / tau) * Math.cos((t / per) * Math.PI * 2);

export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; m?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; ls?: number; children?: React.ReactNode}> = ({x, y, s = 26, c = C.text, m, a = 'middle', w = 700, o = 1, ls, children}) => (
  <text x={x} y={y} fontFamily={m ? mono : FONT} fontSize={s} fontWeight={w} fill={c} textAnchor={a} opacity={o} letterSpacing={ls} style={{whiteSpace: 'pre'}}>{children}</text>
);

// ---------------------------------------------------------------------------------------- the room
const Tool: React.FC<{k: number; x: number; y: number}> = ({k, x, y}) => (
  <g transform={`translate(${x},${y})`} fill="#3a2c25" stroke="none">
    <circle cx={0} cy={-6} r={5} fill="#5b4638" />
    {k === 0 ? <><path d="M-16,0 q16,-10 32,0 l0,38 q-16,14 -32,0 Z" /><path d="M-13,42 L13,42 L30,196 L-8,196 Z" fill="#4a4240" /></> : null}
    {k === 1 ? <><rect x={-9} y={0} width={18} height={66} rx={8} /><rect x={-6} y={66} width={12} height={76} fill="#4a4240" /></> : null}
    {k === 2 ? <><rect x={-6} y={0} width={12} height={128} rx={5} /><path d="M-34,-4 h52 q14,0 18,16 l-14,6 q-4,-8 -14,-8 h-42 Z" fill="#4a4240" /></> : null}
    {k === 3 ? <path d="M-30,10 h60 v120 h-60 Z M-18,22 v96 h36 v-96 Z" fillRule="evenodd" /> : null}
    {k === 4 ? <><rect x={-12} y={0} width={24} height={54} rx={10} /><path d="M-5,54 h10 l-2,96 h-6 Z" fill="#4a4240" /></> : null}
  </g>
);
export type RoomProps = {store?: number; light?: number; lx?: number; ly?: number; bench?: number; labels?: number; tools?: number[][]; drawers?: boolean; dim?: number; children?: React.ReactNode};
/** The workshop: plank wall, bench, and (store 0..1) the wall panel that slides back from the storeroom shelf. */
export const Room: React.FC<RoomProps> = ({store = 0, light = 1, lx = 620, ly = 120, bench = BENCH, labels = 0, tools = [], dim = 0, drawers = true, children}) => {
  const id = useUid(), S0 = STORE;
  return (
    <svg style={{position: 'absolute', left: -60, top: -60}} width={2040} height={1200} viewBox="-60 -60 2040 1200">
      <defs>
        <radialGradient id={id} cx={lx} cy={ly} r={1250} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffcf8a" stopOpacity={0.34 * light} /><stop offset="0.45" stopColor="#ffb060" stopOpacity={0.1 * light} /><stop offset="1" stopColor="#000" stopOpacity={0.5} />
        </radialGradient>
        <linearGradient id={id + 's'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2433" /><stop offset="1" stopColor="#232f42" /></linearGradient>
        <clipPath id={id + 'c'}><rect x={S0.x} y={S0.y} width={S0.w} height={S0.h} /></clipPath>
      </defs>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#241c19" />
      {Array.from({length: 17}, (_, i) => <g key={i}><rect x={-60 + i * 124} y={-60} width={122} height={1200} fill={['#2a211d', '#261e1a', '#2d231e'][i % 3]} />
        {[0, 1, 2].map(j => <path key={j} d={`M${-40 + i * 124 + 34 * j + 10 * rnd('w' + i + j)},-60 q${10 * rnd('v' + i + j) - 5},420 0,900`} stroke="#1c1512" strokeWidth={1.6} fill="none" opacity={0.7} />)}</g>)}
      {tools.map((t, i) => <Tool key={i} k={t[0]} x={t[1]} y={t[2]} />)}
      {store > 0 ? <g>
        <rect x={S0.x - 18} y={S0.y - 18} width={S0.w + 36} height={S0.h + 30} fill="#4b3423" /><rect x={S0.x - 18} y={S0.y - 18} width={S0.w + 36} height={6} fill="#6b4c33" />
        <rect {...S0} width={S0.w} height={S0.h} x={S0.x} y={S0.y} fill={`url(#${id}s)`} />
        <path d={`M${S0.x},${S0.y} h${S0.w} v26 h${-S0.w + 26} v${S0.h - 26} h-26 Z`} fill="#000" opacity={0.28} />
        {/* the shelf: board, edge, brackets */}
        <rect x={S0.x} y={SHELF} width={S0.w} height={12} fill="#b98a5a" /><rect x={S0.x} y={SHELF + 12} width={S0.w} height={26} fill="#85603c" /><rect x={S0.x} y={SHELF + 38} width={S0.w} height={22} fill="#000" opacity={0.3} />
        {[0.12, 0.88].map(k => <path key={k} d={`M${S0.x + S0.w * k - 9},${SHELF + 38} h18 v74 l-18,0 Z`} fill="#5d4128" />)}
        <g clipPath={`url(#${id}c)`}>
          {store < 1 ? <g transform={`translate(${-store * (S0.w + 10)},0)`}><rect {...S0} x={S0.x} y={S0.y} width={S0.w} height={S0.h} fill="#33271f" />
            {Array.from({length: 7}, (_, i) => <rect key={i} x={S0.x + i * 122} y={S0.y} width={3} height={S0.h} fill="#1c1512" />)}<rect x={S0.x + S0.w - 56} y={S0.y + 250} width={18} height={90} rx={9} fill="#120d0b" /></g> : null}
        </g>
      </g> : null}
      <rect x={-60} y={-60} width={2040} height={1200} fill={`url(#${id})`} />
      {labels > 0 && store > 0 ? <g opacity={labels}><Plaque x={S0.x + S0.w / 2} y={S0.y - 10} t="heap" /></g> : null}
      {/* the bench */}
      <rect x={-60} y={bench} width={2040} height={34} fill="#b98250" /><rect x={-60} y={bench} width={2040} height={4} fill="#dba873" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-60 + i * 240},${bench + 9 + 18 * rnd('b' + i)} q110,${5 * rnd('c' + i)} 220,0`} stroke="#8d5f36" strokeWidth={2} fill="none" opacity={0.7} />)}
      <rect x={-60} y={bench + 34} width={2040} height={54} fill="#7c5230" /><rect x={-60} y={bench + 34} width={2040} height={5} fill="#553619" /><rect x={-60} y={bench + 88} width={2040} height={400} fill="#1b1411" />
      {(drawers ? [90, 640, 1190, 1740] : []).map(x => <g key={x}><rect x={x} y={bench + 108} width={440} height={200} rx={6} fill="#2b1f18" stroke="#3b2b21" strokeWidth={4} /><rect x={x + 170} y={bench + 150} width={100} height={16} rx={8} fill="#6d5327" /></g>)}
      {labels > 0 ? <g opacity={labels}><Plaque x={150} y={bench + 62} t="stack" /></g> : null}
      {dim > 0 ? <rect x={-60} y={-60} width={2040} height={1200} fill="#0d0b0c" opacity={dim} /> : null}
      {children}
    </svg>
  );
};
export const Plaque: React.FC<{x: number; y: number; t: string; s?: number; w?: number; m?: boolean; o?: number}> = ({x, y, t, s = 28, w, m, o = 1}) => {
  const W = w ?? t.length * s * 0.62 + 56, h = s * 1.5;
  return <g opacity={o}><rect x={x - W / 2} y={y - h / 2 + 4} width={W} height={h} rx={7} fill="#000" opacity={0.4} /><rect x={x - W / 2} y={y - h / 2} width={W} height={h} rx={7} fill={BRASS} /><rect x={x - W / 2 + 4} y={y - h / 2 + 4} width={W - 8} height={h - 8} rx={5} fill="none" stroke={BRASS_D} strokeWidth={2} />
    {[-1, 1].map(i => <circle key={i} cx={x + i * (W / 2 - 13)} cy={y} r={4} fill={BRASS_D} />)}<Tx x={x} y={y + s * 0.34} s={s} c="#3a2708" w={800} m={m} ls={m ? 0 : 2}>{t}</Tx></g>;
};
/** The hanging lamp. */
export const Lamp: React.FC<{x: number; y: number; on?: number}> = ({x, y, on = 1}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M0,-400 V-58" stroke="#0e0b0a" strokeWidth={6} /><path d={`M-104,10 L-360,900 H360 L104,10 Z`} fill="#ffd58f" opacity={0.055 * on} />
    <ellipse cx={0} cy={12} rx={44} ry={24} fill="#fff0c4" opacity={on} /><path d="M-16,-62 h32 l12,20 q74,14 84,56 q-112,20 -224,0 q10,-42 84,-56 Z" fill="#37694f" /><path d="M-16,-62 h14 l-4,20 q-60,16 -72,52 l-34,-6 q12,-36 84,-46 Z" fill="#fff" opacity={0.12} />
  </g>
);

// ---------------------------------------------------------------------------------------- string, ring, hand
/** A cord from a to b that hangs by sag px (0 = tight). */
export const Cord: React.FC<{a: [number, number]; b: [number, number]; sag?: number; w?: number; c?: string; o?: number}> = ({a, b, sag = 0, w = 6, c = CORD, o = 1}) => {
  const d = `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2 + sag * 2} ${b[0]},${b[1]}`;
  return <g opacity={o}><path d={d} fill="none" stroke={dk(c, 0.45)} strokeWidth={w + 3} strokeLinecap="round" /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" /><path d={d} fill="none" stroke={dk(c, 0.25)} strokeWidth={w} strokeDasharray="3 8" /></g>;
};
export const WRing: React.FC<{x: number; y: number; r?: number; w?: number; c?: string}> = ({x, y, r = 30, w = 13, c = OAK_L}) => (
  <g><circle cx={x} cy={y + 3} r={r} fill="none" stroke="#000" strokeWidth={w} opacity={0.35} /><circle cx={x} cy={y} r={r} fill="none" stroke={dk(c, 0.3)} strokeWidth={w} /><circle cx={x} cy={y} r={r + 1} fill="none" stroke={c} strokeWidth={w * 0.62} /><path d={`M${x - r * 0.8},${y - r * 0.6} A${r},${r} 0 0 1 ${x + r * 0.3},${y - r * 0.96}`} fill="none" stroke="#fff" strokeWidth={w * 0.22} opacity={0.5} strokeLinecap="round" /></g>
);
/** The toymaker's hand. The fingertips meet at (x, y); the arm runs off to the right (rot turns it, flip mirrors it). */
export const Hand: React.FC<{x: number; y: number; rot?: number; s?: number; flip?: boolean; o?: number; open?: number; sleeve?: string; len?: number}> = ({x, y, rot = 0, s = 1, flip, o = 1, open = 0, sleeve = '#4f6a58', len = 1500}) => {
  const q = (len - 214) * 0.0864;
  const f = (d: string, w: number, c: string) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
  const g = open * 26;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s}) rotate(${rot})`} opacity={o}>
      <path d={`M214,-50 L${len},${-50 - q} V${54 + q} L214,54 Z`} fill={sleeve} /><path d={`M214,10 L${len},20 V${54 + q} L214,54 Z`} fill="#000" opacity={0.2} />
      <path d="M196,-58 q16,-8 34,-4 v124 q-18,4 -34,-4 Z" fill={lt(sleeve, 0.16)} />
      {f(`M128,16 L84,36 L46,${22 + g * 0.5}`, 27, SKIN_D)}{f(`M130,4 L74,20 L30,${16 + g * 0.6}`, 28, dk(SKIN, 0.1))}
      <path d="M204,-42 Q150,-58 110,-46 Q84,-30 92,10 Q110,46 150,50 L204,42 Z" fill={SKIN} /><path d="M204,42 L150,50 Q112,44 94,12 Q130,34 204,20 Z" fill={SKIN_D} opacity={0.55} />
      {f(`M112,28 L58,${30 + g} L6,${12 + g}`, 27, SKIN)}{f(`M108,-28 L52,${-40 - g * 0.5} L4,${-10 - g * 0.6}`, 28, lt(SKIN, 0.06))}
      <path d={`M13,${-18 - g * 0.6} q-10,2 -13,11`} stroke="#f0d3b8" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M96,-30 q8,10 4,22" stroke={SKIN_D} strokeWidth={3} fill="none" />
    </g>
  );
};

// ---------------------------------------------------------------------------------------- ducks
export const DUCK = ['#efc14d', '#63b7a6', '#e48a6a'];
const Wheel: React.FC<{x: number; y: number; r: number; roll: number}> = ({x, y, r, roll}) => (
  <g transform={`translate(${x},${y}) rotate(${roll * 57.3 / r})`}><circle r={r} fill="#8a3c34" /><circle r={r - 5} fill="#b4534a" />{[0, 45, 90, 135].map(a => <rect key={a} x={-r + 6} y={-2.5} width={2 * r - 12} height={5} fill="#8a3c34" transform={`rotate(${a})`} />)}<circle r={7} fill="#e8c887" /></g>
);
export type DuckProps = {x: number; y: number; s?: number; n?: React.ReactNode; color?: string; flip?: boolean; roll?: number; open?: number; inside?: React.ReactNode; hook?: number; eyelet?: boolean; tilt?: number; o?: number; hatch?: boolean; noNum?: number};
/** A pull-along duck, beak to the left; (x, y) is the ground under its middle. 290 wide and 262 tall at s = 1.
    The string hooks on at duckFront, and the next one at duckBack. open 0..1 swings its hatch up. */
export const Duck: React.FC<DuckProps> = ({x, y, s = 1, n, color = DUCK[0], flip, roll = 0, open = 0, inside, hook = 0, tilt = 0, o = 1, hatch, noNum = 0}) => {
  const D = dk(color, 0.22), L = lt(color, 0.3);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s}) rotate(${tilt})`} opacity={o}>
      <ellipse cx={0} cy={2} rx={140} ry={9} fill="#000" opacity={0.32} />
      <rect x={-126} y={-58} width={252} height={18} rx={9} fill={OAK_D} /><rect x={-126} y={-58} width={252} height={8} rx={4} fill={OAK_L} />
      <Wheel x={-82} y={-28} r={28} roll={flip ? -roll : roll} /><Wheel x={82} y={-28} r={28} roll={flip ? -roll : roll} />
      {/* body: one solid cut-out, shaded below and lit above */}
      <path d="M-104,-128 C-112,-84 -84,-56 -30,-56 L46,-56 C96,-56 126,-82 130,-118 C132,-140 142,-158 152,-168 C124,-174 100,-162 84,-148 C52,-166 10,-166 -24,-152 C-32,-160 -34,-172 -34,-190 C-30,-236 -62,-258 -90,-256 C-122,-254 -140,-226 -134,-198 C-130,-174 -112,-160 -104,-128 Z" fill={color} />
      <path d="M-104,-128 C-112,-84 -84,-56 -30,-56 L46,-56 C96,-56 126,-82 130,-118 C96,-84 -60,-72 -104,-128 Z" fill={D} opacity={0.75} />
      <path d="M-118,-226 C-108,-246 -84,-250 -68,-240" stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-8,-150 C18,-158 48,-156 70,-146" stroke={L} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M-130,-216 C-154,-216 -172,-206 -178,-196 C-166,-188 -148,-186 -132,-190 Z" fill="#e7793c" /><path d="M-132,-200 L-176,-197" stroke="#a94f22" strokeWidth={3.5} />
      <circle cx={-96} cy={-214} r={11} fill="#fff8e6" /><circle cx={-99} cy={-213} r={6.5} fill="#1b1714" />
      <path d="M-112,-160 q34,14 76,2" stroke={dk(color, 0.4)} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
      {/* compartment */}
      {hatch || open > 0 ? <g>
        <rect x={6} y={-142} width={92} height={74} rx={7} fill={open > 0.02 ? DARK : D} stroke={dk(color, 0.45)} strokeWidth={4} />
        {open > 0.02 ? <><rect x={10} y={-138} width={84} height={10} fill="#000" opacity={0.6} />{inside}</> : null}
        <g transform={`translate(0,-142) scale(1,${Math.cos(open * Math.PI * 0.82)})`}><rect x={6} y={0} width={92} height={74} rx={7} fill={open > 0.6 ? D : color} stroke={dk(color, 0.45)} strokeWidth={4} /><circle cx={52} cy={60} r={6} fill={BRASS} /></g>
        {[22, 82].map(a => <rect key={a} x={a - 8} y={-147} width={16} height={9} rx={2} fill={BRASS} />)}
      </g> : null}
      {n !== undefined ? <g opacity={1 - noNum}><circle cx={-50} cy={-104} r={37} fill={CREAM} stroke={dk(color, 0.4)} strokeWidth={4} /><text x={-50} y={-86} textAnchor="middle" fontFamily={mono} fontSize={52} fontWeight={700} fill={INK} transform={flip ? 'translate(-100,0) scale(-1,1)' : undefined}>{n}</text></g> : null}
      {hook > 0 ? <g transform={`translate(126,-49) scale(${hook})`}><rect x={-4} y={-9} width={10} height={18} rx={3} fill={BRASS_D} /><path d="M4,0 h12 a11,11 0 1 1 -8,10" stroke={BRASS} strokeWidth={6} fill="none" strokeLinecap="round" /></g> : null}
    </g>
  );
};
export const duckFront = (x: number, y: number, s = 1, flip?: boolean): [number, number] => [x + (flip ? 126 : -126) * s, y - 49 * s];
export const duckBack = (x: number, y: number, s = 1, flip?: boolean): [number, number] => [x + (flip ? -146 : 146) * s, y - 46 * s];
/** The bare tail-piece: a block on two wheels, lettered Nil. */
export const TailPiece: React.FC<{x: number; y: number; s?: number; flip?: boolean; roll?: number; o?: number}> = ({x, y, s = 1, roll = 0, o = 1, flip}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><ellipse cx={0} cy={2} rx={76} ry={7} fill="#000" opacity={0.32} />
    <rect x={-66} y={-126} width={132} height={82} rx={9} fill={OAK} /><rect x={-66} y={-126} width={132} height={14} rx={7} fill={OAK_L} /><path d="M-56,-84 q50,-12 112,2 M-56,-62 q60,10 112,-2" stroke={OAK_D} strokeWidth={2.5} fill="none" opacity={0.6} />
    <Tx x={0} y={-70} s={40} c="#2b190c" m>Nil</Tx><Wheel x={-36} y={-24} r={24} roll={roll} /><Wheel x={36} y={-24} r={24} roll={roll} /></g>
);

// ---------------------------------------------------------------------------------------- the wooden box
export const T1 = 0.176, T2 = 0.42; // the box's projection: the front falls 10 degrees to the right, the side climbs away
export type WBoxProps = {x: number; y: number; w?: number; h?: number; d?: number; s?: number; sides?: number; front?: number; label?: React.ReactNode; fit?: [number, number]; children?: React.ReactNode; o?: number; color?: string};
/** The real box, seen from a corner. (x, y) is the front's bottom-left corner. label is drawn on the front face, in
    face units (0,0 top left, w × h). sides 0..1 draws the lid and the side in; fit: the Deref and Drop fittings. */
export const WBox: React.FC<WBoxProps> = ({x, y, w = 360, h = 250, d = 170, s = 1, sides = 1, front = 1, label, fit = [0, 0], o = 1, color = OAK, children}) => {
  const L = lt(color, 0.22), D = dk(color, 0.34), dd = d * sides;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {sides > 0 ? <g>
        <path d={`M0,8 L${w},${w * T1 + 8} L${w + dd},${w * T1 - dd * T2 + 8} l30,14 L${w},${w * T1 + 30} Z`} fill="#000" opacity={0.28 * sides} />
        <path d={`M${w},${w * T1} l${dd},${-dd * T2} v${-h} l${-dd},${dd * T2} Z`} fill={D} />
        {[0.33, 0.66].map(k => <path key={k} d={`M${w},${w * T1 - h * k} l${dd},${-dd * T2}`} stroke={dk(color, 0.5)} strokeWidth={3} />)}
        <path d={`M0,${-h} L${w},${w * T1 - h} l${dd},${-dd * T2} L${dd},${-h - dd * T2} Z`} fill={L} />
        {[0.33, 0.66].map(k => <path key={k} d={`M${dd * k},${-h - dd * T2 * k} l${w},${w * T1}`} stroke={color} strokeWidth={3} />)}
      </g> : null}
      <g transform={`matrix(1,${T1},0,1,0,${-h})`}>
        <g opacity={front}>
          <rect x={0} y={0} width={w} height={h} fill={color} />
          {[1, 2].map(k => <path key={k} d={`M0,${h * k / 3} h${w}`} stroke={dk(color, 0.4)} strokeWidth={3.5} />)}
          {[0, 1, 2, 3, 4, 5].map(k => <path key={k} d={`M${20 + 40 * rnd('p' + k)},${h * (k + 0.5) / 6} q${w * 0.4},${12 * rnd('q' + k) - 6} ${w * 0.8},0`} stroke={dk(color, 0.22)} strokeWidth={2} fill="none" />)}
          <rect x={0} y={0} width={26} height={h} fill={L} /><rect x={w - 26} y={0} width={26} height={h} fill={lt(color, 0.12)} />
          {[14, h / 3 + 14, h * 2 / 3 + 14].map(k => [13, w - 13].map(q => <circle key={k + '.' + q} cx={q} cy={k + 22} r={4.5} fill={dk(color, 0.55)} />))}
          <rect x={0} y={0} width={w} height={4} fill="#fff" opacity={0.25} />
        </g>
        {label}
        {fit.map((p, i) => p > 0 ? <g key={i} transform={`translate(${w * (i ? 0.74 : 0.28)},${-p * 0 - 8 - (1 - p) * 150}) rotate(${(1 - p) * (i ? 40 : -40)})`} opacity={cl(p * 2)}>
          <rect x={-62} y={-14} width={124} height={64} rx={8} fill="#000" opacity={0.3} transform="translate(3,5)" /><rect x={-62} y={-14} width={124} height={64} rx={8} fill={BRASS} /><rect x={-62} y={-14} width={124} height={16} rx={8} fill="#f2cf82" /><rect x={-57} y={4} width={114} height={41} rx={5} fill="none" stroke={BRASS_D} strokeWidth={2} />
          {[-47, 47].map(q => <g key={q} transform={`translate(${q},-5) rotate(${p * 540})`}><circle r={6} fill={BRASS_D} /><rect x={-5} y={-1.2} width={10} height={2.4} fill="#f2cf82" /></g>)}
          <Tx x={0} y={34} s={28} c="#3a2708" m w={800}>{i ? 'Drop' : 'Deref'}</Tx></g> : null)}
      </g>
      {children}
    </g>
  );
};
/** The address label: paper with "shelf 2, place 3" on it, in its own units (w × h, top left at 0,0). */
export const AddressLabel: React.FC<{w?: number; h?: number; big?: boolean}> = ({w = 230, h = 104}) => (
  <g><rect x={3} y={5} width={w} height={h} rx={5} fill="#000" opacity={0.3} /><rect width={w} height={h} rx={5} fill={PAPER} /><rect x={7} y={7} width={w - 14} height={h - 14} rx={3} fill="none" stroke="#b39a6a" strokeWidth={2} />
    <text x={18} y={35} fontFamily={FONT} fontSize={20} fontWeight={700} fill="#8c7444" letterSpacing={2}>ADDRESS</text><text x={w / 2} y={h - 24} textAnchor="middle" fontFamily={FONT} fontSize={27} fontWeight={800} fill={INK}>shelf 2, place 3</text></g>
);

// ---------------------------------------------------------------------------------------- the tin toy and its key
export const starPath = (r: number, n = 6, k = 0.5) => Array.from({length: n * 2}, (_, i) => { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * k : r; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(2)},${(Math.sin(a) * q).toFixed(2)}`; }).join(' ') + ' Z';
export type TinProps = {x: number; y: number; s?: number; plate?: number; stamp?: number; hole?: number; plate2?: number; cut?: number; val?: React.ReactNode; valS?: number; valColor?: string; line?: number; line2?: number; brush?: number; walk?: number; o?: number; eyes?: number; children?: React.ReactNode; plateFall?: number; strip?: number; plateText?: string};
export const TIN_HOLE: [number, number] = [88, -262], TIN_HOLE2: [number, number] = [-88, -262];
/** The wind-up toy, MyBox: (x, y) is the floor under it, 360 wide and 560 tall at s = 1. plate/stamp/hole: the Deref plate
    and its star hole; plate2: the DerefMut plate; cut: the side cut away, showing val; line: the thin line to it. */
export const Tin: React.FC<TinProps> = ({x, y, s = 1, plate = 0, stamp = 0, hole = 0, plate2 = 0, cut = 0, val = '5', valS = 54, valColor = C.gold, line = 0, line2 = 0, brush = 0, walk, o = 1, plateFall = 0, strip = 0, plateText = 'Deref', children}) => {
  const w = walk === undefined ? 0 : Math.sin(walk), rot = w * 4;
  const Pl: React.FC<{cx: number; t: string; p: number; st: number; ho: number; paint?: boolean}> = ({cx, t, p, st, ho, paint}) => p > 0 ? (
    <g transform={`translate(${cx},${-262 - (1 - p) * 60}) scale(${1 + (1 - p) * 0.5})`} opacity={cl(p * 2)}>
      <rect x={-74} y={-62} width={148} height={124} rx={10} fill="#000" opacity={0.35} transform="translate(3,5)" /><rect x={-74} y={-62} width={148} height={124} rx={10} fill={BRASS} /><rect x={-74} y={-62} width={148} height={10} rx={5} fill="#f2cf82" /><rect x={-67} y={-55} width={134} height={110} rx={6} fill="none" stroke={BRASS_D} strokeWidth={2.5} />
      {[[-60, -48], [60, -48], [-60, 48], [60, 48]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill={BRASS_D} />)}
      {ho > 0 ? <g transform={`scale(${ho})`}><path d={starPath(30)} fill="#f2cf82" transform="translate(0,3)" /><path d={starPath(29)} fill="#0f0c0a" /></g> : null}
      <Tx x={0} y={52} s={t.length > 6 ? 23 : 25} c="#3a2708" m w={800} o={st}>{t}</Tx>
      {paint ? <g transform="translate(46,-26) rotate(35)"><rect x={-3} y={-20} width={6} height={24} rx={3} fill="#3a2708" /><path d="M-6,4 h12 l-2,14 h-8 Z" fill="#3a2708" /></g> : null}
    </g>) : null;
  return (
    <g transform={`translate(${x},${y - Math.abs(w) * 8 * s}) scale(${s}) rotate(${rot})`} opacity={o}>
      <ellipse cx={0} cy={4 + Math.abs(w) * 8} rx={180} ry={12} fill="#000" opacity={0.35} />
      {/* feet, legs */}
      {[-1, 1].map(i => <g key={i} transform={`translate(0,${Math.max(0, w * i) * -14})`}><rect x={i * 78 - 24} y={-78} width={48} height={50} fill={dk(TIN, 0.5)} /><path d={`M${i * 78 - 54},0 v-22 q0,-22 24,-22 h60 q24,0 24,22 v22 Z`} fill="#a63f38" /><path d={`M${i * 78 - 50},-24 q2,-16 20,-16 h50`} stroke="#d97a6c" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
      {/* arms */}
      {[-1, 1].map(i => <g key={i} transform={`rotate(${w * i * 9},${i * 178},-320)`}><rect x={i * 194 - 17} y={-330} width={34} height={130} rx={17} fill={TIN_D} /><circle cx={i * 194} cy={-196} r={22} fill="#a63f38" /><circle cx={i * 180} cy={-322} r={21} fill={lt(TIN, 0.15)} /></g>)}
      {/* body */}
      <rect x={-180} y={-392} width={360} height={322} rx={26} fill={TIN} /><path d="M-180,-366 q0,-26 26,-26 h40 v322 h-40 q-26,0 -26,-26 Z" fill="#fff" opacity={0.13} /><path d="M180,-366 q0,-26 -26,-26 h-22 v322 h22 q26,0 26,-26 Z" fill="#000" opacity={0.2} />
      <rect x={-180} y={-346} width={360} height={10} fill={CREAM} opacity={0.9} /><rect x={-180} y={-108} width={360} height={10} fill={CREAM} opacity={cut > 0.5 ? 0 : 0.9} />
      {[-160, -120, -80, -40, 0, 40, 80, 120, 160].map(a => <circle key={a} cx={a} cy={-84} r={4} fill={TIN_D} />)}
      <Tx x={0} y={-356} s={34} c={CREAM} m w={800}>MyBox</Tx>
      {/* the inside */}
      {cut > 0 ? <g opacity={cut}><path d="M-158,-184 h316 v104 l-18,-8 l-22,10 l-30,-8 l-34,9 l-30,-8 l-36,8 l-34,-9 l-30,9 l-32,-9 l-30,8 l-20,-6 Z" fill="#0e1218" stroke={lt(TIN, 0.35)} strokeWidth={4} />
        <text x={0} y={-132 + valS * 0.36} textAnchor="middle" fontFamily={mono} fontSize={valS} fontWeight={700} fill={valColor}>{val}</text>
        {([[line, 88, 1, C.blue], [line2, -88, -1, C.blue]] as [number, number, number, string][]).map(([p, hx, dir, c], i) => {
          const tx = dir * (26 + (String(val).length - 1) * valS * 0.3 + 12);
          const P = (t: number): [number, number] => { const u = 1 - t, ax = hx, ay = -226, bx = hx, by = -150, ex = tx, ey = -134; return [u * u * ax + 2 * u * t * bx + t * t * ex, u * u * ay + 2 * u * t * by + t * t * ey]; };
          return p > 0 ? <g key={i}><path d={Array.from({length: 21}, (_, k) => `${k ? 'L' : 'M'}${P(p * k / 20).join(',')}`).join(' ')} fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" /><circle cx={hx} cy={-226} r={9} fill="#16181d" stroke={c} strokeWidth={4} />
            {i === 1 && brush > 0 ? <g transform={`translate(${tx + 4},-134) rotate(${62 + Math.sin(brush * 14) * 12}) scale(${cl(brush * 4)})`}><rect x={-5} y={-58} width={10} height={42} rx={5} fill={OAK_L} /><rect x={-8} y={-18} width={16} height={9} fill="#9aa5b5" /><path d="M-8,-9 h16 q2,14 -8,22 q-10,-8 -8,-22 Z" fill={C.gold} /></g> : null}
          </g> : null;
        })}
      </g> : null}
      <g transform={`translate(${plateFall * 60},${plateFall * 200}) rotate(${plateFall * 50},88,-262)`} opacity={1 - cl((plateFall - 0.7) / 0.3)}><Pl cx={88} t={plateText} p={plate} st={stamp} ho={hole} /></g>
      <Pl cx={-88} t="DerefMut" p={plate2} st={1} ho={1} paint />
      {/* head */}
      <rect x={-22} y={-414} width={44} height={26} fill={dk(TIN, 0.4)} /><rect x={-92} y={-532} width={184} height={124} rx={24} fill={lt(TIN, 0.08)} /><path d="M-92,-508 q0,-24 24,-24 h30 v124 h-30 q-24,0 -24,-24 Z" fill="#fff" opacity={0.13} />
      {[-42, 42].map(a => <g key={a}><circle cx={a} cy={-480} r={22} fill={CREAM} /><circle cx={a + 3} cy={-478} r={11} fill="#1b1714" /><circle cx={a + 7} cy={-483} r={3.5} fill="#fff" /></g>)}
      <rect x={-44} y={-444} width={88} height={16} rx={5} fill="#162733" />{[-22, 0, 22].map(a => <rect key={a} x={a - 2} y={-444} width={4} height={16} fill={lt(TIN, 0.2)} />)}
      {strip > 0 ? <g><rect x={-30} y={-438} width={60} height={96 * strip} fill={PAPER} /><Tx x={0} y={-438 + 96 * strip - 20} s={46} c={INK} m o={cl(strip * 3 - 2)}>4</Tx></g> : null}
      <path d="M0,-532 v-22" stroke={dk(TIN, 0.3)} strokeWidth={7} /><circle cx={0} cy={-560} r={11} fill="#d9574b" />
      {children}
    </g>
  );
};
/** The star-ended key: the star is at (x, y), the shaft runs to the right at angle rot, the bow is lettered *. turn in degrees. ins 0..1 hides the star in a hole. */
export const Key: React.FC<{x: number; y: number; rot?: number; s?: number; turn?: number; ins?: number; o?: number; len?: number}> = ({x, y, rot = 28, s = 1, turn = 0, ins = 0, o = 1, len = 230}) => {
  const k = Math.cos(turn * Math.PI / 180), ky = Math.sign(k || 1) * Math.max(0.12, Math.abs(k));
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`} opacity={o}>
      <rect x={4} y={-9} width={len} height={18} rx={4} fill={BRASS} /><rect x={4} y={-9} width={len} height={6} rx={3} fill="#f6dc9a" /><rect x={4} y={4} width={len} height={5} fill={BRASS_D} />
      {ins < 0.5 ? <g transform={`rotate(${-rot}) scale(0.72,1)`}><path d={starPath(30)} fill={BRASS_D} transform="translate(5,4)" /><path d={starPath(30)} fill="#f0cd80" /><circle r={7} fill={BRASS_D} /></g> : null}
      <rect x={60} y={-15} width={18} height={30} rx={5} fill={BRASS_D} />
      <g transform={`translate(${len},0) scale(1,${ky})`}>
        <path d="M-4,-14 C10,-92 108,-110 122,-58 C130,-28 104,-12 92,0 C104,12 130,28 122,58 C108,110 10,92 -4,14 Z" fill={BRASS} stroke={BRASS_D} strokeWidth={5} /><path d="M12,-40 C28,-82 92,-92 106,-58" stroke="#f6dc9a" strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={52} cy={0} r={34} fill="#3a2708" /><text x={52} y={34} textAnchor="middle" fontFamily={mono} fontSize={76} fontWeight={700} fill="#ffe9b0">*</text>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------- wood stock
/** A plain block of wood with some thickness. (x, y) top left of its front face. */
export const WoodBlock: React.FC<{x: number; y: number; w: number; h: number; d?: number; c?: string; grain?: boolean; children?: React.ReactNode}> = ({x, y, w, h, d = 26, c = OAK, grain = true, children}) => (
  <g transform={`translate(${x},${y})`}>
    <path d={`M0,0 l${d},${-d * 0.7} h${w} l${-d},${d * 0.7} Z`} fill={lt(c, 0.25)} /><path d={`M${w},0 l${d},${-d * 0.7} v${h} l${-d},${d * 0.7} Z`} fill={dk(c, 0.36)} /><rect width={w} height={h} fill={c} /><rect width={w} height={4} fill="#fff" opacity={0.2} />
    {grain ? Array.from({length: Math.max(2, Math.round(h / 34))}, (_, k) => <path key={k} d={`M8,${(k + 0.5) * h / Math.max(2, Math.round(h / 34))} q${w * 0.45},${14 * rnd('wb' + k + w) - 7} ${w - 16},0`} stroke={dk(c, 0.22)} strokeWidth={2} fill="none" />) : null}
    {children}
  </g>
);
/** A small wooden tray that a stack slot sits in, standing on the bench. */
export const Tray: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <g opacity={o}><rect x={x - 12} y={y - 10} width={w + 24} height={h + 24} rx={8} fill="#000" opacity={0.3} transform="translate(0,6)" /><rect x={x - 12} y={y - 10} width={w + 24} height={h + 22} rx={8} fill={OAK_D} /><rect x={x - 12} y={y - 10} width={w + 24} height={6} rx={3} fill={OAK_L} /><rect x={x - 12} y={y + h + 2} width={w + 24} height={10} rx={3} fill={OAK} /></g>
);
/** A pair of pans etc. need a check mark drawn in SVG. */
export const TickG: React.FC<{x: number; y: number; s?: number; p?: number; cross?: boolean}> = ({x, y, s = 1, p = 1, cross}) => p <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${s * p})`}>{cross ? <path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke={C.red} strokeWidth={8} strokeLinecap="round" /> : <path d="M-18,2 L-5,15 L19,-14" stroke={C.green} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>
);
export const GluePot: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={3} rx={70} ry={8} fill="#000" opacity={0.35} /><path d="M30,-84 L86,-190" stroke={OAK_L} strokeWidth={13} strokeLinecap="round" /><path d="M-60,-84 q-10,84 14,84 h92 q24,0 14,-84 Z" fill="#59616e" /><path d="M-50,-74 q-6,64 10,66" stroke="#9aa5b5" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={0} cy={-84} rx={62} ry={15} fill="#8f98a6" /><ellipse cx={0} cy={-83} rx={51} ry={11} fill="#d9a441" /><path d="M-30,-80 q2,40 12,36 q8,-4 4,-34 Z" fill="#e3b455" /><Tx x={6} y={-28} s={28} c={CREAM} w={800}>GLUE</Tx></g>
);
/** A wooden bird, for the string "Rust" held in a box. (x, y) is its foot. */
export const Bird: React.FC<{x: number; y: number; s?: number; t?: string; rot?: number}> = ({x, y, s = 1, t = '"Rust"', rot = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${rot})`}>
    <path d="M-12,0 v-34 M14,0 v-34" stroke="#8a5a2c" strokeWidth={8} /><path d="M-96,-70 C-92,-124 -40,-138 -6,-132 C0,-176 46,-192 78,-168 C96,-154 96,-132 88,-116 C84,-56 40,-28 -10,-30 C-40,-32 -60,-44 -70,-58 L-140,-30 L-134,-56 L-146,-72 Z" fill="#c9533f" />
    <path d="M88,-116 C84,-56 40,-28 -10,-30 C-40,-32 -60,-44 -70,-58 C-10,-40 60,-60 88,-116 Z" fill="#8f3527" opacity={0.7} /><path d="M92,-150 L124,-138 L90,-130 Z" fill="#e8b04a" /><circle cx={62} cy={-152} r={8} fill="#fff3d8" /><circle cx={64} cy={-152} r={4.5} fill="#1b1714" />
    <rect x={-72} y={-112} width={118} height={46} rx={10} fill={CREAM} /><Tx x={-13} y={-80} s={30} c={INK} m>{t}</Tx>
  </g>
);
/** Remove the indentation a quoted snippet shares. */
export const ded = (t: string) => { const L = t.split('\n'), n = Math.min(...L.filter(l => l.trim()).map(l => /^ */.exec(l)![0].length)); return L.map(l => l.slice(n)).join('\n'); };
/** A brass drawing pin. */
export const Pin: React.FC<{x: number; y: number}> = ({x, y}) => <g><circle cx={x + 3} cy={y + 4} r={12} fill="#000" opacity={0.4} /><circle cx={x} cy={y} r={12} fill={BRASS} /><circle cx={x - 3} cy={y - 4} r={4} fill="#fff3cf" /></g>;
