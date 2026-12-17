// This video's world: a sound check at a small venue. All drawn, all illustration.
// Most pieces are SVG groups: use them inside <Svg> after one <Defs/>. Origins are noted per piece.
import React from 'react';
import {loadFont as loadMarker} from '@remotion/google-fonts/PermanentMarker';
import {loadFont as loadHand} from '@remotion/google-fonts/CaveatBrush';
import {C, FONT, MONO, rgba, rnd} from './kit';
import {monoStack} from './palette';

const marker = loadMarker('normal', {subsets: ['latin']});
const hand = loadHand('normal', {subsets: ['latin']});
export const MARK = `${marker.fontFamily}, ${FONT}`; // felt-tip capitals: headings and counts (it has no lower case)
export const HAND = `${hand.fontFamily}, ${FONT}`; // felt-tip writing with lower case: test names, tape labels
export const MONOF = monoStack(MONO);
export const PAPER = '#efe9da', INK = '#23252b', GAFF = '#3b3f49';
export const dedent = (t: string) => { const L = t.split('\n'); const n = Math.min(...L.filter(l => l.trim()).map(l => /^ */.exec(l)![0].length)); return L.map(l => l.slice(n)).join('\n'); };
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** Shared gradients. Put one inside every <Svg> tree that draws world pieces (also inside an Fx layer). */
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="w-shadeR" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.42" /></linearGradient>
    <linearGradient id="w-shadeD" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.18" /><stop offset="0.3" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.45" /></linearGradient>
    <linearGradient id="w-steel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8b93a3" /><stop offset="0.5" stopColor="#5c6372" /><stop offset="1" stopColor="#3d434f" /></linearGradient>
    <linearGradient id="w-pole" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#5d6472" /><stop offset="0.35" stopColor="#c6ccd8" /><stop offset="1" stopColor="#4a505c" /></linearGradient>
    <linearGradient id="w-plate" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a404c" /><stop offset="1" stopColor="#262b34" /></linearGradient>
    <linearGradient id="w-case" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#33363f" /><stop offset="1" stopColor="#1d2027" /></linearGradient>
    <linearGradient id="w-curtain" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#15131c" /><stop offset="0.4" stopColor="#352b44" /><stop offset="0.7" stopColor="#251f31" /><stop offset="1" stopColor="#15131c" /></linearGradient>
    <linearGradient id="w-wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5b4433" /><stop offset="1" stopColor="#3a2b21" /></linearGradient>
    <radialGradient id="w-ball" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#e6eaf2" /><stop offset="0.45" stopColor="#8d95a5" /><stop offset="1" stopColor="#3a404c" /></radialGradient>
    <radialGradient id="w-knob" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#6d7585" /><stop offset="1" stopColor="#20242c" /></radialGradient>
    <radialGradient id="w-pool"><stop offset="0" stopColor="#ffe9c0" stopOpacity="0.55" /><stop offset="0.6" stopColor="#ffe1a8" stopOpacity="0.2" /><stop offset="1" stopColor="#ffe1a8" stopOpacity="0" /></radialGradient>
    <linearGradient id="w-beam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff1cf" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe7b5" stopOpacity="0.08" /></linearGradient>
    <linearGradient id="w-warm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffd88a" /><stop offset="1" stopColor="#e79a4c" /></linearGradient>
    <pattern id="w-mesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0,0 L7,7 M7,0 L0,7" stroke="#1b1e25" strokeWidth="1.6" opacity="0.55" /></pattern>
    <pattern id="w-foam" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="#3c4250" /><path d="M0,34 L17,4 L34,34 Z" fill="#2b303b" /><path d="M17,4 L34,34 L34,0 Z" fill="#4b5263" opacity="0.6" /></pattern>
    <pattern id="w-cloth" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#5a4c3b" /><path d="M0,0 L10,10 M10,0 L0,10" stroke="#78674f" strokeWidth="2.2" /></pattern>
  </defs>
);

/** SVG text, centred by default. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; mono?: boolean; mark?: boolean; hand?: boolean; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children: React.ReactNode}> = ({x, y, s = 24, c = C.text, mono, mark, hand: hw, a = 'middle', w = 700, o = 1, children}) => (
  <text x={x} y={y} textAnchor={a} fontFamily={mark ? MARK : hw ? HAND : mono ? MONOF : FONT} fontSize={s} fontWeight={mark || hw ? 400 : w} fill={c} opacity={o} xmlSpace="preserve">{children}</text>
);

// ---------------------------------------------------------------- stage floor seen from above (full bleed)
export const StageFloor: React.FC<{lx?: number; ly?: number; o?: number}> = ({lx = 40, ly = 45, o = 1}) => (
  <div style={{position: 'absolute', left: -80, top: -80, width: 2080, height: 1240, opacity: o}}>
    <svg width={2080} height={1240}>
      {Array.from({length: 13}, (_, i) => {
        const y = i * 98, cut = 300 + rnd('cut' + i) * 1400, t = rnd('pl' + i);
        return <g key={i}>
          <rect x={0} y={y} width={2080} height={96} fill={`rgb(${Math.round(58 + 16 * t)},${Math.round(44 + 12 * t)},${Math.round(36 + 9 * t)})`} />
          {[0.2, 0.42, 0.66, 0.84].map((f, k) => <path key={k} d={`M0,${y + 96 * f} C500,${y + 96 * f + 10 * (rnd(`g${i}${k}`) - 0.5)} 1300,${y + 96 * f - 14 * (rnd(`h${i}${k}`) - 0.5)} 2080,${y + 96 * f}`} stroke="#000" strokeOpacity={0.13} strokeWidth={2} fill="none" />)}
          <rect x={0} y={y} width={2080} height={2} fill="#fff" opacity={0.05} />
          <rect x={0} y={y + 94} width={2080} height={4} fill="#0c0a09" />
          <rect x={cut} y={y} width={4} height={96} fill="#0c0a09" />
          {[-14, 18].map(dx => [20, 76].map(dy => <circle key={`${dx}${dy}`} cx={cut + dx} cy={y + dy} r={3.4} fill="#120e0c" />))}
        </g>;
      })}
    </svg>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1150px 860px at ${lx}% ${ly}%, rgba(255,226,170,0.16), rgba(10,9,12,0.5) 62%, rgba(10,9,12,0.78) 100%)`}} />
  </div>
);

// ---------------------------------------------------------------- the set list
export const Tape: React.FC<{x: number; y: number; w?: number; h?: number; r?: number; c?: string}> = ({x, y, w = 150, h = 44, r = 0, c = GAFF}) => (
  <g transform={`translate(${x},${y}) rotate(${r})`}>
    <rect x={-w / 2 + 3} y={-h / 2 + 5} width={w} height={h} fill="#000" opacity={0.3} />
    <path d={`M${-w / 2},${-h / 2} L${w / 2},${-h / 2} l-3,${h * 0.25} l4,${h * 0.25} l-4,${h * 0.25} l3,${h * 0.25} L${-w / 2},${h / 2} l3,${-h * 0.25} l-4,${-h * 0.25} l4,${-h * 0.25} Z`} fill={c} />
    <rect x={-w / 2 + 4} y={-h / 2 + 5} width={w - 8} height={3} fill="#fff" opacity={0.1} />
  </g>
);
/** A sheet of paper taped to the floor. Origin: its top-left corner. Children are drawn in the sheet's coordinates. */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; r?: number; head?: string; tape?: boolean; children?: React.ReactNode}> = ({x, y, w, h, r = -2, head, tape = true, children}) => (
  <g transform={`translate(${x},${y}) rotate(${r} ${w / 2} ${h / 2})`}>
    <rect x={8} y={12} width={w} height={h} rx={4} fill="#000" opacity={0.4} />
    <rect x={0} y={0} width={w} height={h} rx={4} fill={PAPER} />
    <path d={`M0,${h} L0,${h * 0.5} L${w},${h} Z`} fill="#b9ad92" opacity={0.08} />
    <path d={`M${w * 0.5},0 L${w * 0.5 + 2},${h}`} stroke="#9d937d" strokeWidth={1.5} opacity={0.35} />
    <path d={`M0,${h * 0.5} L${w},${h * 0.5 - 2}`} stroke="#9d937d" strokeWidth={1.5} opacity={0.35} />
    {head ? <>
      <Tx x={w / 2} y={70} s={46} c={INK} mark>{head}</Tx>
      <path d={`M${w / 2 - 130},86 Q${w / 2},78 ${w / 2 + 132},88`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    </> : null}
    {children}
    {tape ? <><Tape x={16} y={14} r={-42} /><Tape x={w - 16} y={14} r={42} /><Tape x={16} y={h - 14} r={42} /><Tape x={w - 16} y={h - 14} r={-42} /></> : null}
  </g>
);
/** A felt-tip underline that draws itself, p 0..1. */
export const Under: React.FC<{x: number; y: number; w: number; p: number; c?: string; o?: number; sw?: number}> = ({x, y, w, p, c = '#1f9e63', o = 1, sw = 9}) => p <= 0 ? null : (
  <path d={`M${x},${y} C${x + w * 0.3},${y - 7} ${x + w * 0.7},${y + 7} ${x + w},${y - 2}`} stroke={c} strokeWidth={sw} strokeLinecap="round" fill="none" opacity={o} strokeDasharray={`${w * 1.05} ${w * 1.1}`} strokeDashoffset={w * 1.05 * (1 - p)} />
);

// ---------------------------------------------------------------- a stage seen from the hall
/** Curtain, boards and front lip in a rounded frame. The boards start at y + h - fl. */
export const StageFront: React.FC<{x: number; y: number; w: number; h: number; fl?: number; dark?: number; children?: React.ReactNode}> = ({x, y, w, h, fl = 150, dark = 0, children}) => {
  const id = `stg${x}-${y}-${w}-${h}`, fy = y + h - fl, n = Math.round(w / 70);
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={20} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {Array.from({length: n}, (_, i) => <rect key={i} x={x + (i * w) / n} y={y} width={w / n + 1} height={h - fl + 8} fill="url(#w-curtain)" />)}
        <rect x={x} y={y} width={w} height={26} fill="#0d0c12" />
        <rect x={x} y={fy} width={w} height={fl} fill="#4a382b" />
        {Array.from({length: 19}, (_, i) => { const t = (i - 9) / 9; return <path key={i} d={`M${x + w / 2 + t * w * 0.46},${fy} L${x + w / 2 + t * w * 0.72},${y + h}`} stroke="#2a1f18" strokeWidth={3} />; })}
        <rect x={x} y={fy} width={w} height={fl} fill="url(#w-shadeD)" opacity={0.7} />
        <rect x={x} y={fy} width={w} height={5} fill="#000" opacity={0.5} />
        <rect x={x} y={y + h - 20} width={w} height={20} fill="#17130f" />
        <rect x={x} y={y + h - 20} width={w} height={3} fill="#8a6d52" opacity={0.7} />
        {dark > 0 ? <rect x={x} y={y} width={w} height={h} fill="#07070b" opacity={dark} /> : null}
        {children}
      </g>
      <rect x={x} y={y} width={w} height={h} rx={20} fill="none" stroke={rgba(C.slate, 0.28)} strokeWidth={2} />
    </g>
  );
};
/** A light beam from (x1,y1) to a pool centred on (x2,y2). */
export const Beam: React.FC<{x1: number; y1: number; x2: number; y2: number; w1?: number; w2?: number; o?: number; pool?: boolean; c?: string}> = ({x1, y1, x2, y2, w1 = 26, w2 = 220, o = 1, pool = true}) => o <= 0 ? null : (
  <g opacity={o}>
    <polygon points={`${x1 - w1 / 2},${y1} ${x1 + w1 / 2},${y1} ${x2 + w2 / 2},${y2} ${x2 - w2 / 2},${y2}`} fill="url(#w-beam)" />
    {pool ? <ellipse cx={x2} cy={y2} rx={w2 * 0.62} ry={w2 * 0.15} fill="url(#w-pool)" /> : null}
  </g>
);

// ---------------------------------------------------------------- people
type P2 = [number, number];
/** Two-link arm: shoulder, hand, which way the elbow bends. */
const elbow = (s: P2, h: P2, L: number, dir: number): P2 => {
  const dx = h[0] - s[0], dy = h[1] - s[1], d = Math.min(2 * L - 1, Math.hypot(dx, dy) || 1);
  const a = Math.sqrt(Math.max(0, L * L - (d / 2) * (d / 2)));
  return [s[0] + dx / 2 - (dy / d) * a * dir, s[1] + dy / 2 + (dx / d) * a * dir];
};
export type PersonProps = {
  x: number; y: number; s?: number; c?: string; skin?: string; hair?: string; hat?: string; trousers?: string;
  lh?: P2; rh?: P2; lb?: number; rb?: number; lean?: number; nod?: number; flip?: boolean; walk?: number; dark?: number; o?: number;
  front?: React.ReactNode; half?: boolean; children?: React.ReactNode;
};
/** A person, about 410 units tall. Origin: between the feet. lh/rh: hand positions (y up is negative). lean, nod in degrees. */
export const Person: React.FC<PersonProps> = ({x, y, s = 1, c = C.teal, skin = '#c99a76', hair = '#2c2320', hat, trousers = '#2b3040', lh = [-72, -180], rh = [72, -180], lb = 1, rb = -1, lean = 0, nod = 0, flip, walk = 0, dark = 0, o = 1, front, half, children}) => {
  const sl: P2 = [-46, -304], sr: P2 = [46, -304];
  const el = elbow(sl, lh, 66, lb), er = elbow(sr, rh, 66, rb);
  const st = Math.sin(walk) * 34, cu = Math.max(0, Math.cos(walk)) * 8;
  const arm = (a: P2, e: P2, h: P2, shade: number) => (
    <g>
      <path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`} fill="none" stroke={c} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${a[0]},${a[1]} L${e[0]},${e[1]} L${h[0]},${h[1]}`} fill="none" stroke="#000" strokeOpacity={shade} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={h[0]} cy={h[1]} r={14} fill={skin} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      {half ? null : <>
        <ellipse cx={0} cy={2} rx={84} ry={13} fill="#000" opacity={0.38} />
        <path d={`M20,-182 L${26 - st * 0.5},-96 L${32 - st},-14`} stroke={trousers} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M20,-182 L${26 - st * 0.5},-96 L${32 - st},-14`} stroke="#000" strokeOpacity={0.3} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M-20,-182 L${-26 + st * 0.5},-96 L${-32 + st},${-14 - cu}`} stroke={trousers} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M${14 - st},0 q0,-22 22,-22 q26,0 32,22 Z`} fill="#15171c" /><path d={`M${-68 + st},${-cu} q6,-22 32,-22 q22,0 22,22 Z`} fill="#1c1f26" />
      </>}
      <g transform={`rotate(${lean} 0 -186)`}>
        {front ? null : arm(sr, er, rh, 0.24)}
        <path d="M-62,-306 Q-58,-328 -30,-334 L30,-334 Q58,-328 62,-306 L48,-172 Q0,-160 -48,-172 Z" fill={c} />
        <path d="M-62,-306 Q-58,-328 -30,-334 L30,-334 Q58,-328 62,-306 L48,-172 Q0,-160 -48,-172 Z" fill="url(#w-shadeR)" />
        <g transform={`rotate(${nod} 0 -336)`}>
          <path d="M-14,-326 L-13,-352 L13,-352 L14,-326 Q0,-316 -14,-326 Z" fill={skin} /><path d="M-13,-346 L13,-346 L14,-330 Q0,-322 -14,-330 Z" fill="#000" opacity={0.22} />
          <ellipse cx={0} cy={-374} rx={29} ry={34} fill={skin} />
          <ellipse cx={0} cy={-374} rx={29} ry={34} fill="url(#w-shadeR)" opacity={0.8} />
          {hat ? <><path d="M-33,-380 Q-34,-416 0,-416 Q34,-416 33,-380 Z" fill={hat} /><rect x={-35} y={-388} width={70} height={14} rx={6} fill={hat} /><rect x={-35} y={-388} width={70} height={14} rx={6} fill="#000" opacity={0.2} /></>
            : <path d="M-31,-366 Q-38,-414 0,-414 Q38,-414 31,-364 Q26,-390 6,-393 Q-20,-394 -31,-366 Z" fill={hair} />}
        </g>
        {front}
        {front ? arm(sr, er, rh, 0.24) : null}
        {arm(sl, el, lh, 0.1)}
        {children}
      </g>
      {dark > 0 ? <g opacity={dark}><rect x={-110} y={-430} width={220} height={440} fill="#0a0a10" opacity={0} /></g> : null}
    </g>
  );
};
/** An electric guitar, drawn across a Person's middle (pass it as `front`). */
export const Guitar: React.FC<{c?: string; bass?: boolean}> = ({c = '#c8553d', bass}) => (
  <g transform="translate(12,-206) rotate(-16)">
    <rect x={-190 - (bass ? 34 : 0)} y={-9} width={190 + (bass ? 34 : 0)} height={17} rx={3} fill="#6e4b30" />
    {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={-176 - (bass ? 30 : 0) + i * 28} y={-9} width={2.5} height={17} fill="#d8c9a8" />)}
    <path d={`M${-190 - (bass ? 34 : 0)},-14 l-44,-4 l-6,26 l50,10 Z`} fill="#3d2a1c" />
    <path d="M-34,-34 Q-10,-56 14,-38 Q40,-24 66,-44 Q104,-52 102,0 Q104,48 60,44 Q34,28 12,38 Q-18,54 -40,32 Q-22,0 -34,-34 Z" fill={c} />
    <path d="M-34,-34 Q-10,-56 14,-38 Q40,-24 66,-44 Q104,-52 102,0 Q104,48 60,44 Q34,28 12,38 Q-18,54 -40,32 Q-22,0 -34,-34 Z" fill="url(#w-shadeD)" />
    <path d="M-6,-24 Q30,-10 62,-22 Q70,14 34,22 Q6,22 -10,12 Z" fill="#efe9da" opacity={0.85} />
    <rect x={2} y={-14} width={9} height={28} rx={3} fill="#1b1e25" /><rect x={30} y={-14} width={9} height={28} rx={3} fill="#1b1e25" /><rect x={60} y={-15} width={8} height={30} rx={2} fill="#c6ccd8" />
    <path d={`M${-196 - (bass ? 34 : 0)},-4 L64,-4 M${-196 - (bass ? 34 : 0)},3 L64,3`} stroke="#f3efe6" strokeWidth={1.4} opacity={0.8} />
  </g>
);

// ---------------------------------------------------------------- microphones and cable
/** A vocal mic, its ball at the origin, its body pointing along +y (rotate it with r). */
export const Mic: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-15,16 L15,16 L10,112 L-10,112 Z" fill="#2a2e37" /><path d="M-15,16 L15,16 L10,112 L-10,112 Z" fill="url(#w-shadeR)" />
    <circle r={27} fill="url(#w-ball)" /><circle r={27} fill="url(#w-mesh)" />
    <rect x={-27} y={-3} width={54} height={8} rx={3} fill="#b9c0cc" /><rect x={-17} y={22} width={34} height={8} rx={3} fill="#4c5361" />
  </g>
);
/** A mic on a straight stand. Origin: centre of the round base. h: height of the mic's ball. */
export const MicStand: React.FC<{x: number; y: number; h?: number; s?: number; tilt?: number}> = ({x, y, h = 300, s = 1, tilt = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={4} cy={8} rx={72} ry={14} fill="#000" opacity={0.4} />
    <ellipse cx={0} cy={0} rx={62} ry={14} fill="#3d434f" /><ellipse cx={0} cy={-5} rx={62} ry={13} fill="#5c6372" /><ellipse cx={0} cy={-7} rx={14} ry={4} fill="#8b93a3" />
    <rect x={-5} y={-h + 100} width={10} height={h - 106} fill="url(#w-pole)" />
    <rect x={-9} y={-h * 0.48} width={18} height={26} rx={4} fill="#767e8e" /><rect x={-9} y={-h * 0.48 + 10} width={18} height={4} fill="#3d434f" />
    <path d={`M-12,${-h + 92} L12,${-h + 92} L9,${-h + 112} L-9,${-h + 112} Z`} fill="#1d2027" />
    <Mic x={0} y={-h} r={tilt} />
  </g>
);
/** A rubber cable along a path; p draws it. `sig` 0..1 moves a lit pulse along it. */
export const Cable: React.FC<{d: string; len: number; p?: number; c?: string; w?: number; sig?: number; sc?: string; lit?: number}> = ({d, len, p = 1, c = '#2d323d', w = 13, sig, sc = C.green, lit = 0}) => p <= 0 ? null : (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke="#000" strokeOpacity={0.35} strokeWidth={w} transform="translate(3,7)" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
    <path d={d} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
    <path d={d} stroke="#fff" strokeOpacity={0.14} strokeWidth={w * 0.28} transform={`translate(0,${-w * 0.22})`} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />
    {lit > 0 ? <path d={d} stroke={sc} strokeOpacity={0.85 * lit} strokeWidth={w * 0.38} /> : null}
    {sig !== undefined && sig > 0 && sig < 1 ? <path d={d} stroke={sc} strokeWidth={w * 0.6} strokeDasharray={`60 ${len * 2}`} strokeDashoffset={60 - sig * (len + 60)} /> : null}
  </g>
);
/** An XLR connector pointing along +y (into a socket below it). Origin: its tip. */
export const Plug: React.FC<{x: number; y: number; r?: number; s?: number; c?: string}> = ({x, y, r = 0, s = 1, c = C.gold}) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <rect x={-22} y={-74} width={44} height={74} rx={6} fill="url(#w-pole)" /><rect x={-22} y={-58} width={44} height={10} fill={c} />
    <path d="M-17,-74 L17,-74 L10,-112 L-10,-112 Z" fill="#23262e" /><path d="M-14,-84 L14,-84 M-13,-94 L13,-94 M-11,-104 L11,-104" stroke="#4c5361" strokeWidth={3} />
  </g>
);
/** A round panel socket, female XLR. */
export const Socket: React.FC<{x: number; y: number; r?: number; lit?: number; c?: string}> = ({x, y, r = 36, lit = 0, c = C.gold}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-r * 1.2} y={-r * 1.2} width={r * 2.4} height={r * 2.4} rx={8} fill="#4a515f" /><rect x={-r * 1.2} y={-r * 1.2} width={r * 2.4} height={r * 2.4} rx={8} fill="url(#w-shadeD)" />
    <circle r={r} fill="#0d0f13" stroke={lit > 0 ? c : '#767e8e'} strokeWidth={5} />
    {[[-0.38, -0.2], [0.38, -0.2], [0, 0.42]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * 0.14} fill="#8b93a3" />)}
    {[[-1, -1], [1, 1]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={4} fill="#20242c" />)}
  </g>
);

// ---------------------------------------------------------------- the mixing desk
const Knob: React.FC<{x: number; y: number; r?: number; a?: number; c?: string}> = ({x, y, r = 20, a = -40, c = '#e6eaf2'}) => (
  <g transform={`translate(${x},${y})`}><circle r={r + 5} fill="#14161b" /><circle r={r} fill="url(#w-knob)" /><g transform={`rotate(${a})`}><rect x={-2} y={-r + 2} width={4} height={r * 0.62} rx={2} fill={c} /></g></g>
);
export {Knob};
/** A channel strip, 168 x 560. Origin: top-left. level 0..1 lights the meter; solo, flash, off are 0..1. */
export const Strip: React.FC<{x: number; y: number; s?: number; name: string; level: number; solo?: number; flash?: number; off?: number; o?: number; done?: boolean; nameS?: number; seed?: number; soloBtn?: boolean}> = ({x, y, s = 1, name, level, solo = 0, flash = 0, off = 0, o = 1, done, nameS = 34, seed = 0, soloBtn}) => {
  const N = 14;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={5} y={10} width={168} height={560} rx={10} fill="#000" opacity={0.35} />
      <rect width={168} height={560} rx={10} fill="url(#w-plate)" stroke="#4c5361" strokeWidth={2} />
      <rect x={3} y={3} width={162} height={3} rx={2} fill="#fff" opacity={0.14} />
      {[[14, 14], [154, 14], [14, 546], [154, 546]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#15171c" />)}
      <Knob x={46} y={62} a={-60 + 40 * rnd('k1' + seed)} c={C.blue} /><Knob x={46} y={122} a={-30 + 70 * rnd('k2' + seed)} c={C.violet} /><Knob x={46} y={182} a={20 - 70 * rnd('k3' + seed)} c={C.teal} />
      {/* meter */}
      <rect x={92} y={36} width={46} height={300} rx={6} fill="#0d0f13" />
      {Array.from({length: N}, (_, i) => {
        const on = level * N > i + 0.02, col = flash > 0 ? C.red : i > 12 ? C.gold : C.green;
        const lit = on || flash > 0.05;
        return <rect key={i} x={98} y={312 - i * 20.6} width={34} height={15} rx={3} fill={lit ? col : '#262b34'} opacity={(flash > 0.05 && !on ? flash : 1) * (1 - 0.8 * off)} />;
      })}
      {/* solo */}
      {soloBtn ? <g><rect x={22} y={222} width={50} height={44} rx={8} fill={solo > 0 ? C.gold : '#20242c'} opacity={0.35 + 0.65 * Math.max(solo, 0.5)} stroke="#0d0f13" strokeWidth={3} />{solo > 0 ? <rect x={14} y={214} width={66} height={60} rx={14} fill={C.gold} opacity={0.25 * solo} /> : null}<Tx x={47} y={251} s={17} c={solo > 0.3 ? '#1b1e25' : C.dim} w={800}>SOLO</Tx></g> : <rect x={26} y={226} width={40} height={30} rx={6} fill="#20242c" stroke="#0d0f13" strokeWidth={3} />}
      {/* fader */}
      <rect x={43} y={290} width={8} height={182} rx={4} fill="#0d0f13" />
      {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={24} y={300 + i * 32} width={12} height={2} fill="#767e8e" />)}
      <g transform={`translate(47,${432 - 100 * (1 - off)})`}><rect x={-25} y={-18} width={50} height={36} rx={5} fill="#c9ced8" /><rect x={-25} y={-18} width={50} height={36} rx={5} fill="url(#w-shadeD)" /><rect x={-25} y={-2} width={50} height={4} fill="#20242c" /></g>
      {/* result lamp */}
      <circle cx={115} cy={400} r={22} fill={done ? C.green : '#20242c'} stroke="#0d0f13" strokeWidth={4} />
      {done ? <><circle cx={115} cy={400} r={34} fill={C.green} opacity={0.18} /><path d="M105,400 l8,9 l14,-17" stroke="#14301f" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></> : null}
      {/* tape label */}
      <path d="M8,490 L160,487 L160,536 L8,538 Z" fill={PAPER} /><Tx x={84} y={522} s={nameS} c={INK} hand>{name}</Tx>
    </g>
  );
};

// ---------------------------------------------------------------- drums, risers, truss, lamps
/** A drum kit seen from the hall. Origin: middle of the floor line. About 330 wide, 250 tall. */
export const Kit: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#b23a48'}) => {
  const tom = (tx: number, ty: number, w: number, h: number) => <g><rect x={tx - w / 2} y={ty} width={w} height={h} rx={6} fill={c} /><rect x={tx - w / 2} y={ty} width={w} height={h} rx={6} fill="url(#w-shadeR)" /><ellipse cx={tx} cy={ty} rx={w / 2} ry={w * 0.13} fill="#efe9da" stroke="#c6ccd8" strokeWidth={4} /></g>;
  const cym = (tx: number, ty: number, r: number, a: number) => <g><rect x={tx - 3} y={ty} width={6} height={-ty} fill="url(#w-pole)" /><g transform={`translate(${tx},${ty}) rotate(${a})`}><ellipse rx={r} ry={r * 0.16} fill="#d8a94a" /><ellipse rx={r} ry={r * 0.16} cy={-2} fill="#f2cf7c" opacity={0.6} /><ellipse rx={r * 0.2} ry={r * 0.09} cy={-5} fill="#b98a34" /></g></g>;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {cym(-138, -226, 62, -10)}{cym(140, -236, 66, 9)}
      {tom(-56, -176, 88, 54)}{tom(52, -176, 88, 54)}{tom(-126, -108, 92, 70)}{tom(128, -104, 100, 86)}
      <path d="M-164,0 L-152,-40 M-88,0 L-98,-40 M86,0 L94,-20 M170,0 L162,-20" stroke="#8b93a3" strokeWidth={6} strokeLinecap="round" />
      <circle cx={0} cy={-64} r={66} fill={c} /><circle cx={0} cy={-64} r={56} fill="#efe9da" /><circle cx={0} cy={-64} r={56} fill="url(#w-shadeD)" opacity={0.5} /><circle cx={0} cy={-64} r={18} fill={c} opacity={0.8} />
    </g>
  );
};
/** A wheeled riser, top surface at y. Origin: middle of its top edge. */
export const Riser: React.FC<{x: number; y: number; w?: number; h?: number; name?: string; nameS?: number; lit?: number; roll?: number; c?: string}> = ({x, y, w = 400, h = 76, name, nameS = 24, lit = 0, roll = 0, c = C.text}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={h + 22} rx={w * 0.54} ry={14} fill="#000" opacity={0.45} />
    {[-w / 2 + 34, w / 2 - 34].map((wx, i) => <g key={i} transform={`translate(${wx},${h + 10}) rotate(${roll})`}><circle r={15} fill="#15171c" stroke="#5c6372" strokeWidth={4} /><path d="M-9,0 L9,0 M0,-9 L0,9" stroke="#5c6372" strokeWidth={3} /></g>)}
    <path d={`M${-w / 2 + 26},-26 L${w / 2 - 26},-26 L${w / 2},0 L${-w / 2},0 Z`} fill="#3b4150" /><path d={`M${-w / 2 + 26},-26 L${w / 2 - 26},-26 L${w / 2},0 L${-w / 2},0 Z`} fill="#ffe1a8" opacity={0.28 * lit} />
    <rect x={-w / 2} y={0} width={w} height={h} rx={4} fill="url(#w-case)" /><rect x={-w / 2} y={0} width={w} height={7} rx={3} fill="#8b93a3" />
    <rect x={-w / 2} y={0} width={10} height={h} fill="#5c6372" /><rect x={w / 2 - 10} y={0} width={10} height={h} fill="#5c6372" />
    {name ? <><rect x={-w / 2 + 24} y={19} width={w - 48} height={h - 32} rx={5} fill="#12141a" stroke="#4c5361" strokeWidth={2} /><Tx x={0} y={19 + (h - 32) / 2 + nameS * 0.36} s={nameS} mono c={c}>{name}</Tx></> : null}
  </g>
);
export const Truss: React.FC<{x: number; y: number; w: number; h?: number}> = ({x, y, w, h = 56}) => {
  const n = Math.round(w / 64);
  return <g>
    {Array.from({length: n}, (_, i) => <path key={i} d={`M${x + (i * w) / n},${y + (i % 2 ? 4 : h - 4)} L${x + ((i + 1) * w) / n},${y + (i % 2 ? h - 4 : 4)}`} stroke="#767e8e" strokeWidth={6} />)}
    <rect x={x} y={y} width={w} height={11} rx={5} fill="url(#w-steel)" /><rect x={x} y={y + h - 11} width={w} height={11} rx={5} fill="url(#w-steel)" />
  </g>;
};
/** A stage lamp hanging from (x, y). a: degrees from straight down. */
export const Lamp: React.FC<{x: number; y: number; a?: number; on?: number; s?: number}> = ({x, y, a = 0, on = 0, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-13} y={-14} width={26} height={24} rx={4} fill="#4c5361" /><rect x={-5} y={8} width={10} height={22} fill="#767e8e" />
    <path d="M-44,74 L-44,40 Q-44,28 -32,28 L32,28 Q44,28 44,40 L44,74" fill="none" stroke="#5c6372" strokeWidth={9} />
    <g transform={`translate(0,74) rotate(${a})`}>
      <path d="M-30,-46 L30,-46 L42,44 L-42,44 Z" fill="#23262e" /><path d="M-30,-46 L30,-46 L42,44 L-42,44 Z" fill="url(#w-shadeR)" />
      {[-30, -18, -6].map(v => <rect key={v} x={-26} y={v} width={52} height={5} rx={2} fill="#0d0f13" />)}
      <path d="M-46,44 L46,44 L52,66 L-52,66 Z" fill="#15171c" /><ellipse cx={0} cy={66} rx={46} ry={9} fill={on > 0 ? '#fff3d2' : '#3a404c'} opacity={on > 0 ? 0.4 + 0.6 * on : 1} />
      <circle r={9} cx={-44} fill="#8b93a3" /><circle r={9} cx={44} fill="#8b93a3" />
    </g>
  </g>
);

// ---------------------------------------------------------------- acoustic panels, headphones
/** An acoustic panel on feet: foam below, clear window above. Origin: top-left. The window is w-24 x win. */
export const Gobo: React.FC<{x: number; y: number; w?: number; h?: number; win?: number; name?: string}> = ({x, y, w = 270, h = 380, win = 190, name}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={w / 2} cy={h + 8} rx={w * 0.58} ry={12} fill="#000" opacity={0.45} />
    <path d={`M18,${h - 6} l-18,16 l44,0 l-6,-16 Z M${w - 18},${h - 6} l18,16 l-44,0 l6,-16 Z`} fill="#4c5361" />
    <rect x={0} y={win} width={w} height={h - win} rx={6} fill="url(#w-foam)" /><rect x={0} y={win} width={w} height={h - win} rx={6} fill="url(#w-shadeD)" opacity={0.6} />
    <rect x={0} y={0} width={w} height={win + 6} rx={8} fill="#a9c6ea" opacity={0.1} />
    <path d={`M${w * 0.2},8 L${w * 0.42},8 L${w * 0.2},${win} L${-0 + 8},${win} L8,${win * 0.6} Z`} fill="#fff" opacity={0.06} />
    <rect x={0} y={0} width={w} height={h} rx={8} fill="none" stroke="#767e8e" strokeWidth={8} /><rect x={0} y={win - 4} width={w} height={9} fill="#767e8e" />
    {name ? <><rect x={11} y={win + 62} width={w - 22} height={46} rx={5} fill="#12141a" stroke="#4c5361" strokeWidth={2} /><Tx x={w / 2} y={win + 92} s={21} mono c={C.text}>{name}</Tx></> : null}
  </g>
);
/** A printed line on a paper ribbon (div). */
export const Ribbon: React.FC<{x: number; y: number; w?: number; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w = 242, s = 22, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: s * 2, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', background: PAPER, borderRadius: 3, boxShadow: '0 5px 12px rgba(0,0,0,0.4)', fontFamily: MONOF, fontSize: s, fontWeight: 700, color: INK, whiteSpace: 'pre', ...style}}>{children}</div>
);
/** Studio headphones, seen from the front. Origin: centre. About 260 wide. */
export const Headphones: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M-104,40 C-118,-150 118,-150 104,40" fill="none" stroke="#14161b" strokeWidth={30} strokeLinecap="round" />
    <path d="M-104,40 C-118,-150 118,-150 104,40" fill="none" stroke="#3d434f" strokeWidth={20} strokeLinecap="round" />
    <path d="M-62,-84 C-30,-112 30,-112 62,-84" fill="none" stroke="#6d7585" strokeWidth={6} strokeLinecap="round" />
    {[-1, 1].map(k => <g key={k} transform={`translate(${k * 104},58) scale(${k},1)`}>
      <rect x={-46} y={-56} width={34} height={112} rx={17} fill="#14161b" /><rect x={-16} y={-62} width={52} height={124} rx={24} fill="#2d323d" /><rect x={-16} y={-62} width={52} height={124} rx={24} fill="url(#w-shadeD)" />
      <circle cx={14} cy={0} r={22} fill="none" stroke={C.gold} strokeWidth={5} /><rect x={-6} y={-78} width={22} height={24} rx={5} fill="#8b93a3" />
    </g>)}
  </g>
);

// ---------------------------------------------------------------- the hall from above
/** A player seen from above, facing down the frame. kind picks the instrument. lit 0..1. */
export const TopPlayer: React.FC<{x: number; y: number; c: string; kind: 'drums' | 'guitar' | 'sing' | 'keys'; lit?: number}> = ({x, y, c, kind, lit = 0}) => (
  <g transform={`translate(${x},${y})`}>
    {lit > 0 ? <circle r={118} fill="url(#w-pool)" opacity={1.3 * lit} /> : null}
    <g style={{filter: `brightness(${0.42 + 0.58 * lit})`}}>
      {kind === 'drums' ? <>{[[-70, 16, 34], [70, 16, 34], [-36, 60, 28], [36, 60, 28], [-96, 62, 30], [98, 62, 32]].map(([a, b, r], i) => <g key={i}><circle cx={a} cy={b} r={r} fill={i > 3 ? '#d8a94a' : '#b23a48'} /><circle cx={a} cy={b} r={r * 0.8} fill={i > 3 ? '#f2cf7c' : '#efe9da'} />{i > 3 ? <circle cx={a} cy={b} r={5} fill="#8b6a24" /> : null}</g>)}</> : null}
      {kind === 'keys' ? <g><rect x={-92} y={34} width={184} height={48} rx={6} fill="#15171c" /><rect x={-84} y={54} width={168} height={24} fill="#f3efe6" />{Array.from({length: 13}, (_, i) => <rect key={i} x={-78 + i * 12.7} y={54} width={6} height={14} fill="#15171c" />)}</g> : null}
      <ellipse rx={56} ry={30} fill={c} /><ellipse rx={56} ry={30} fill="url(#w-shadeD)" />
      <path d={kind === 'guitar' ? 'M-46,8 L-60,42 M46,8 L14,40' : 'M-46,8 L-38,48 M46,8 L38,48'} stroke={c} strokeWidth={20} strokeLinecap="round" />
      {kind === 'guitar' ? <g transform="translate(4,44) rotate(8)"><rect x={-130} y={-5} width={120} height={11} fill="#6e4b30" /><path d="M-24,-18 Q0,-28 24,-16 Q52,-22 52,2 Q52,24 22,18 Q0,28 -24,16 Z" fill="#c8553d" /></g> : null}
      <circle cy={4} r={26} fill="#2c2320" /><path d="M-18,20 Q0,36 18,20 Z" fill="#c99a76" />
    </g>
  </g>
);
/** A chair from above, its back away from the stage. */
export const Seat: React.FC<{x: number; y: number; lit?: number}> = ({x, y, lit = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-32} y={-26} width={64} height={54} rx={12} fill={lit > 0.02 ? C.gold : '#4a2f36'} opacity={lit > 0.02 ? 0.35 + 0.65 * lit : 1} /><rect x={-32} y={-26} width={64} height={54} rx={12} fill="url(#w-shadeD)" opacity={0.7} /><rect x={-38} y={20} width={76} height={16} rx={7} fill={lit > 0.02 ? '#d99a3c' : '#35222a'} />
  </g>
);

// ---------------------------------------------------------------- a directory tree
/** A tree as printed by the shell. at: the frame each line starts on; hide: lines not drawn. */
export const Tree: React.FC<{t: string; x: number; y: number; s?: number; p: (i: number) => number; color?: (l: string, i: number) => string | undefined}> = ({t, x, y, s = 32, p, color}) => (
  <>{t.split('\n').map((l, i) => {
    const q = p(i);
    if (q <= 0) return null;
    const m = /^([│├└─ ]*)(.*)$/.exec(l)!;
    return <div key={i} style={{position: 'absolute', left: x, top: y + i * s * 1.5, height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: MONOF, fontSize: s, whiteSpace: 'pre', clipPath: `inset(0 ${(1 - q) * 100}% 0 0)`}}><span style={{color: '#767e8e'}}>{m[1]}</span><span style={{color: color?.(m[2], i) ?? C.text, fontWeight: 700}}>{m[2]}</span></div>;
  })}</>
);

// ---------------------------------------------------------------- effects pedals
/** A stompbox, 340 x 300. Origin: top-left. lamp: 'off' | colour. */
export const Pedal: React.FC<{x: number; y: number; c: string; label: string; lamp?: string; on?: number}> = ({x, y, c, label, lamp, on = 1}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={10} y={16} width={340} height={300} rx={22} fill="#000" opacity={0.45} />
    {[-1, 1].map(k => <g key={k} transform={`translate(${k < 0 ? 0 : 340},96)`}><rect x={k < 0 ? -20 : 0} y={-22} width={20} height={44} rx={4} fill="url(#w-steel)" /></g>)}
    <rect width={340} height={300} rx={22} fill={c} /><rect width={340} height={300} rx={22} fill="url(#w-shadeD)" opacity={0.85} /><rect x={7} y={7} width={326} height={286} rx={17} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={2} />
    {[78, 262].map((kx, i) => <Knob key={kx} x={kx} y={62} r={27} a={[-50, 34][i]} />)}
    {/* lamp */}
    {lamp ? <circle cx={170} cy={58} r={44} fill={lamp} opacity={0.28 * on} /> : null}
    <circle cx={170} cy={58} r={17} fill="#15171c" /><circle cx={170} cy={58} r={12} fill={lamp ?? '#3a2426'} opacity={lamp ? on : 1} />{lamp ? <circle cx={166} cy={54} r={4} fill="#fff" opacity={0.8 * on} /> : null}
    {/* name plate */}
    <rect x={14} y={112} width={312} height={50} rx={6} fill="#101216" /><Tx x={170} y={144} s={20} mono c={C.text}>{label}</Tx>
    {/* footswitch */}
    <ellipse cx={170} cy={232} rx={46} ry={44} fill="#14161b" opacity={0.5} /><circle cx={170} cy={226} r={40} fill="url(#w-steel)" /><circle cx={170} cy={222} r={29} fill="url(#w-ball)" />
  </g>
);

// ---------------------------------------------------------------- amp head and rack
/** An amp head, 900 x 430. Origin: centre. back: show the (blank) back. */
export const AmpHead: React.FC<{x: number; y: number; s?: number; sx?: number; back?: boolean; on?: number; label?: string; inside?: React.ReactNode}> = ({x, y, s = 1, sx = 1, back, on = 1, label, inside}) => (
  <g transform={`translate(${x},${y}) scale(${s * sx},${s})`}>
    <ellipse cx={0} cy={226} rx={470} ry={22} fill="#000" opacity={0.5} />
    {[-380, 380].map(f => <rect key={f} x={f - 26} y={206} width={52} height={20} rx={5} fill="#0d0f13" />)}
    <path d="M-120,-216 q0,-34 34,-34 l172,0 q34,0 34,34" fill="none" stroke="#14161b" strokeWidth={24} /><path d="M-120,-216 q0,-34 34,-34 l172,0 q34,0 34,34" fill="none" stroke="#3d434f" strokeWidth={13} />
    <rect x={-450} y={-214} width={900} height={426} rx={26} fill="#2a2420" /><rect x={-450} y={-214} width={900} height={426} rx={26} fill="url(#w-shadeD)" opacity={0.7} />
    {[[-450, -214], [390, -214], [-450, 152], [390, 152]].map(([a, b], i) => <path key={i} d={i === 0 ? 'M0,60 L0,26 Q0,0 26,0 L60,0 L60,16 Q16,16 16,60 Z' : i === 1 ? 'M60,60 L60,26 Q60,0 34,0 L0,0 L0,16 Q44,16 44,60 Z' : i === 2 ? 'M0,0 L0,34 Q0,60 26,60 L60,60 L60,44 Q16,44 16,0 Z' : 'M60,0 L60,34 Q60,60 34,60 L0,60 L0,44 Q44,44 44,0 Z'} transform={`translate(${a},${b})`} fill="url(#w-steel)" />)}
    {back ? <>
      <rect x={-412} y={-176} width={824} height={350} rx={8} fill="#171412" /><rect x={-404} y={-168} width={808} height={334} rx={6} fill="#3b322b" /><rect x={-404} y={-168} width={808} height={334} rx={6} fill="url(#w-shadeD)" opacity={0.5} />
      {[0, 1, 2, 3, 4].map(i => <rect key={i} x={-190} y={-138 + i * 24} width={380} height={11} rx={5} fill="#14110f" />)}
      {[[-380, -144], [380, -144], [-380, 142], [380, 142], [0, 142]].map(([a, b], i) => <g key={i} transform={`translate(${a},${b})`}><circle r={10} fill="#8b93a3" /><path d="M-6,-6 L6,6 M6,-6 L-6,6" stroke="#2a2e37" strokeWidth={3} /></g>)}
    </> : <>
      <rect x={-420} y={-184} width={840} height={86} rx={8} fill="url(#w-steel)" />{[-250, -170, -90, -10, 70, 150].map((k, i) => <Knob key={k} x={k} y={-141} r={22} a={-50 + i * 25} />)}
      <rect x={286} y={-168} width={58} height={54} rx={6} fill="#14161b" /><rect x={292} y={on > 0.5 ? -162 : -140} width={46} height={21} rx={4} fill="#5c6372" /><circle cx={384} cy={-141} r={15} fill="#14161b" /><circle cx={384} cy={-141} r={10} fill={on > 0.5 ? C.red : '#3a2426'} /><circle cx={384} cy={-141} r={30} fill={C.red} opacity={0.22 * on} />
      <circle cx={-362} cy={-141} r={24} fill="#8b93a3" opacity={0} />
      <rect x={-420} y={-82} width={840} height={264} rx={8} fill="url(#w-cloth)" /><rect x={-420} y={-82} width={840} height={264} rx={8} fill="none" stroke="#d9c79a" strokeWidth={5} />
      {inside}
      {label ? <g><rect x={-404} y={128} width={label.length * 17 + 36} height={46} rx={5} fill="#101216" stroke="#d9c79a" strokeWidth={3} /><Tx x={-404 + (label.length * 17 + 36) / 2} y={160} s={27} mono c="#f5e7c3">{label}</Tx></g> : null}
    </>}
  </g>
);
