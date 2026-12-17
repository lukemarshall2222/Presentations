// The circus people: one posable figure (Fig) dressed as each performer. Flat shapes with light and shade, no faces.
// Everything here returns SVG groups; put it inside <Svg>. A figure stands on (x, y); limbs reach targets by two-bone IK,
// all in the figure's own units (1 unit = s px), measured from the ground point, y up is negative.
import React from 'react';
import {FONT} from './kit';

export type P2 = [number, number];
export const W = {
  red: '#c8473e', redD: '#8e2c28', cream: '#f2e5c8', creamD: '#cbb98f', gold: '#e3ab42', goldD: '#a87524', navy: '#34518c', navyD: '#22365f',
  teal: '#47a598', tealD: '#2b6b62', wood: '#a6743f', woodD: '#6f4a26', steel: '#95a0b2', steelD: '#5a6475', ink: '#231d1a', skin: '#dcb48c', skinD: '#a97e58',
  violet: '#8a74c9', violetD: '#57478a', canvas: '#efe0bf', night: '#14161c', white: '#f6f2ea',
};
/** Lighten (k > 0) or darken (k < 0) a hex colour. */
export const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16), t = k < 0 ? 0 : 255, a = Math.abs(k);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v + (t - v) * a));
  return `rgb(${ch.join(',')})`;
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const mix2 = (a: P2, b: P2, p: number): P2 => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
export const DEG = Math.PI / 180;

/** Two-bone IK: the joint between a and b for lengths l1, l2; bend picks the side. Returns [joint, end]. */
export const ik = (a: P2, b: P2, l1: number, l2: number, bend: number): [P2, P2] => {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-3;
  const m = l1 + l2 - 0.4;
  if (d > m) { dx *= m / d; dy *= m / d; d = m; }
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)) * bend;
  return [[a[0] + (dx * k) / d - (dy * h) / d, a[1] + (dy * k) / d + (dx * h) / d], [a[0] + dx, a[1] + dy]];
};

type Arm = P2 | {e: P2; h: P2};
export type FigProps = {
  x: number; y: number; s?: number; flip?: boolean; rot?: number; o?: number;
  suit?: string; legs?: string; sleeve?: string; skin?: string; shoe?: string; glove?: string; calf?: string;
  hip?: P2; lean?: number; head?: number;
  feet?: {L?: P2; R?: P2}; hands?: {L?: Arm; R?: Arm}; knee?: {L?: number; R?: number}; elbow?: {L?: number; R?: number};
  back?: 'L' | 'R' | 'both' | 'none'; legBack?: 'L' | 'R';
  wide?: number; armW?: number; legW?: number;
  hat?: React.ReactNode;     // drawn round the head's centre (head radius 21)
  deco?: React.ReactNode;    // drawn on the torso, origin at the hip, up is negative (the shoulders are at -78)
  over?: React.ReactNode;    // drawn last, in the figure's units
  under?: React.ReactNode;   // drawn first
};
const Limb: React.FC<{a: P2; j: P2; b: P2; w: number; c: string; c2?: string}> = ({a, j, b, w, c, c2}) => {
  const d1 = `M${a[0]},${a[1]} L${j[0]},${j[1]}`, d2 = `M${j[0]},${j[1]} L${b[0]},${b[1]}`;
  const lo = c2 ?? c;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d2} stroke={shade(lo, -0.3)} strokeWidth={w * 0.92} />
      <path d={d1} stroke={shade(c, -0.3)} strokeWidth={w} />
      <path d={d2} stroke={lo} strokeWidth={w * 0.58} transform="translate(-1.6,-1.4)" />
      <path d={d1} stroke={c} strokeWidth={w * 0.64} transform="translate(-1.6,-1.4)" />
    </g>
  );
};
/** Where a figure's joints are, in frame coordinates, for hanging things on them. */
export const figPoint = (f: {x: number; y: number; s?: number; flip?: boolean; rot?: number}, p: P2): P2 => {
  const s = f.s ?? 1, px = (f.flip ? -p[0] : p[0]) * s, py = p[1] * s, r = (f.rot ?? 0) * DEG;
  return [f.x + px * Math.cos(r) - py * Math.sin(r), f.y + px * Math.sin(r) + py * Math.cos(r)];
};
export const Fig: React.FC<FigProps> = ({x, y, s = 1, flip, rot = 0, o = 1, suit = W.navy, legs, sleeve, skin = W.skin, shoe = W.ink, glove, calf, hip = [0, -104], lean = 0, head = 0,
  feet = {}, hands = {}, knee = {}, elbow = {}, back = 'none', legBack, wide = 27, armW = 17, legW = 22, hat, deco, over, under}) => {
  const lg = legs ?? suit, sl = sleeve ?? suit;
  const a = lean * DEG, up = (dx: number, dy: number): P2 => [hip[0] + dx * Math.cos(a) - dy * Math.sin(a), hip[1] + dx * Math.sin(a) + dy * Math.cos(a)];
  const fL = feet.L ?? [-17, 0], fR = feet.R ?? [17, 0];
  const hipL: P2 = up(-11, -2), hipR: P2 = up(11, -2);
  const [kL, aL] = ik(hipL, [fL[0], fL[1] - 8], 50, 50, knee.L ?? 1), [kR, aR] = ik(hipR, [fR[0], fR[1] - 8], 50, 50, knee.R ?? -1);
  const shL: P2 = up(-wide + 5, -72), shR: P2 = up(wide - 5, -72);
  const arm = (sh: P2, t: Arm | undefined, dflt: P2, b: number): [P2, P2] => {
    const v = t ?? dflt;
    return Array.isArray(v) ? ik(sh, v as P2, 42, 41, b) : [(v as any).e, (v as any).h];
  };
  const [eL, haL] = arm(shL, hands.L, up(-wide - 12, 6), elbow.L ?? 1), [eR, haR] = arm(shR, hands.R, up(wide + 12, 6), elbow.R ?? -1);
  const hc = up(0, -78 - 34);
  const armEl = (k: 'L' | 'R') => {
    const [sh, e, h] = k === 'L' ? [shL, eL, haL] : [shR, eR, haR];
    const g = glove ?? skin;
    return <g key={k}><Limb a={sh} j={e} b={h} w={armW} c={sl} /><circle cx={h[0]} cy={h[1]} r={armW * 0.56} fill={shade(g, -0.14)} /><circle cx={h[0] - 1} cy={h[1] - 1.2} r={armW * 0.43} fill={g} /></g>;
  };
  const legEl = (k: 'L' | 'R') => {
    const [hp, kn, an, ft] = k === 'L' ? [hipL, kL, aL, fL] : [hipR, kR, aR, fR];
    const dir = ft[0] >= hip[0] ? 1 : -1;
    void hp;
    return <g key={k}><Limb a={hp} j={kn} b={an} w={legW} c={lg} c2={calf} />
      <path d={`M${an[0] - 11 * dir},${an[1] + 9} L${an[0] - 11 * dir},${an[1] - 3} Q${an[0]},${an[1] - 9} ${an[0] + 8 * dir},${an[1] - 1} Q${an[0] + 20 * dir},${an[1] + 1} ${an[0] + 21 * dir},${an[1] + 9} Z`} fill={shoe} stroke={shade(W.steelD, -0.35)} strokeWidth={1} /></g>;
  };
  const order: ('L' | 'R')[] = legBack === 'R' ? ['R', 'L'] : ['L', 'R'];
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s}) rotate(${flip ? -rot : rot})`} opacity={o}>
      {under}
      {back === 'L' || back === 'both' ? armEl('L') : null}{back === 'R' || back === 'both' ? armEl('R') : null}
      {order.map(legEl)}
      <g transform={`translate(${hip[0]},${hip[1]}) rotate(${lean})`}>
        <rect x={-7} y={-100} width={14} height={24} fill={shade(skin, -0.22)} />
        <path d={`M${-wide},-70 Q${-wide + 4},-82 -9,-84 L9,-84 Q${wide - 4},-82 ${wide},-70 L${wide - 8},-26 Q18,-8 20,8 Q0,16 -20,8 Q-18,-8 ${-wide + 8},-26 Z`} fill={suit} />
        <path d={`M6,-84 L9,-84 Q${wide - 4},-82 ${wide},-70 L${wide - 8},-26 Q18,-8 20,8 Q12,12 4,12 Q12,-30 6,-84 Z`} fill="#000" opacity={0.2} />
        {deco}
        <g transform={`translate(0,-112) rotate(${head})`}>
          <ellipse rx={19} ry={22} fill={skin} />
          <path d="M4,-21 A19,22 0 0 1 4,21 Q15,8 13,-4 Q12,-14 4,-21 Z" fill={shade(skin, -0.2)} opacity={0.75} />
          {hat}
        </g>
      </g>
      {back === 'none' || back === 'R' ? armEl('L') : null}{back === 'none' || back === 'L' ? armEl('R') : null}
      {void hc}
      {over}
    </g>
  );
};

// ---------------------------------------------------------------- hats and hair (round the head's centre)
export const Hair: React.FC<{c?: string; bun?: boolean}> = ({c = '#4a3226', bun}) => <g>
  {bun ? <circle cx={0} cy={-27} r={9} fill={c} /> : null}
  <path d="M-20,2 C-25,-20 -12,-28 1,-27 C16,-27 24,-17 20,1 C17,-8 12,-13 2,-13 C-9,-13 -16,-8 -20,2 Z" fill={c} /></g>;
export const TopHat: React.FC<{c?: string; band?: string}> = ({c = '#23201f', band = W.red}) => <g>
  <path d="M-16,-14 L-19,-54 Q0,-60 19,-54 L16,-14 Z" fill={c} /><path d="M5,-57 L19,-54 L16,-14 L7,-13 Z" fill="#000" opacity={0.35} />
  <path d="M-16.4,-24 Q0,-19 16.4,-24 L16,-14 L-16,-14 Z" fill={band} />
  <ellipse cx={0} cy={-13} rx={29} ry={6.5} fill={shade('#23201f', 0.12)} /><ellipse cx={0} cy={-14.6} rx={18} ry={3} fill={c} /></g>;
export const ClownHead: React.FC<{c?: string; hat?: string}> = ({c = W.red, hat = W.gold}) => <g>
  <circle cx={-21} cy={-4} r={10} fill={shade(c, -0.1)} /><circle cx={21} cy={-4} r={10} fill={shade(c, -0.25)} /><circle cx={-20} cy={-13} r={8} fill={c} /><circle cx={20} cy={-13} r={8} fill={shade(c, -0.15)} />
  <path d="M-12,-17 L3,-52 L14,-16 Q1,-12 -12,-17 Z" fill={hat} /><path d="M3,-52 L14,-16 Q10,-14 6,-14 Z" fill="#000" opacity={0.18} /><circle cx={3} cy={-52} r={6} fill={W.cream} />
  <circle cx={0} cy={3} r={6} fill={W.red} /><circle cx={-2} cy={1} r={2} fill="#fff" opacity={0.7} /></g>;
export const Ruff: React.FC<{c?: string}> = ({c = W.cream}) => <g>{[-18, -9, 0, 9, 18].map((dx, i) => <ellipse key={i} cx={dx} cy={-81 + Math.abs(dx) * 0.12} rx={8} ry={6.5} fill={i % 2 ? shade(c, -0.1) : c} />)}</g>;
export const Shako: React.FC = () => <g>
  <path d="M-19,-9 L-17,-46 L17,-46 L19,-9 Q0,-3 -19,-9 Z" fill={W.navy} /><path d="M6,-46 L17,-46 L19,-9 Q13,-7 8,-6 Z" fill="#000" opacity={0.25} /><path d="M-19,-9 Q0,-3 19,-9 L19,-15 Q0,-9 -19,-15 Z" fill={W.gold} />
  <circle cx={0} cy={-28} r={6} fill={W.gold} /><path d="M0,-44 C-9,-60 -4,-74 3,-76 C10,-68 8,-56 2,-44 Z" fill={W.red} /></g>;
export const Beret: React.FC = () => <g><path d="M-22,-9 C-30,-26 -8,-32 6,-29 C24,-27 28,-15 20,-9 Q0,-16 -22,-9 Z" fill="#26242b" /><path d="M2,-29 l3,-7" stroke="#26242b" strokeWidth={3.5} strokeLinecap="round" /></g>;
/** A moustache and shaved head: the strongman's sign. */
export const Strong: React.FC = () => <g><path d="M-18,9 Q-12,2 0,6 Q12,2 18,9 Q10,15 0,10 Q-10,15 -18,9 Z" fill="#3a271c" /><path d="M-19,-5 C-19,-20 -10,-23 0,-23 C10,-23 19,-20 19,-5 C14,-14 8,-17 0,-17 C-8,-17 -14,-14 -19,-5 Z" fill="#3a271c" /></g>;

// ---------------------------------------------------------------- costumes
/** A sash across the chest with a word on it. p grows it on. */
export const TailCoat: React.FC = () => <g>
  <path d="M-7,-84 L0,-34 L7,-84 Z" fill={W.white} /><path d="M-7,-84 L-2,-78 L2,-78 L7,-84 L4,-88 L-4,-88 Z" fill={W.ink} />
  <path d="M-9,-84 L-21,-70 L-12,-44 L0,-32 Z" fill={W.redD} /><path d="M9,-84 L21,-70 L12,-44 L0,-32 Z" fill={shade(W.redD, -0.2)} />
  <circle cx={-6} cy={-22} r={2.6} fill={W.gold} /><circle cx={-6} cy={-10} r={2.6} fill={W.gold} /><circle cx={7} cy={-22} r={2.6} fill={W.gold} /><circle cx={7} cy={-10} r={2.6} fill={W.gold} /></g>;
export const Tails: React.FC = () => <path d="M-21,-108 C-34,-80 -33,-60 -27,-42 L-8,-72 L8,-72 L27,-42 C33,-60 34,-80 21,-108 Z" fill={W.redD} />;

type Who = Omit<FigProps, 'hat' | 'deco' | 'suit' | 'legs' | 'sleeve'> & {tint?: string};
export const Ringmaster: React.FC<Who> = ({under, ...p}) => <Fig {...p} suit={W.red} legs={W.white} calf="#2c2626" glove={W.white} hat={<><Hair c="#2d211b" /><TopHat /></>} deco={<TailCoat />} under={<>{under}<Tails /></>} />;
export const Clown: React.FC<Who & {hat?: string}> = ({tint = W.teal, hat = W.gold, ...p}) => <Fig {...p} wide={30} legW={27} armW={20} suit={tint} glove={W.white} shoe={W.red}
  hat={<ClownHead c={tint === W.red ? W.navy : W.red} hat={hat} />} deco={<><Ruff /><circle cx={0} cy={-58} r={5} fill={W.cream} /><circle cx={0} cy={-38} r={5} fill={W.cream} /></>} />;
export const Strongman: React.FC<Who> = p => <Fig {...p} wide={38} armW={23} legW={25} suit={W.skin} sleeve={W.skin} legs="#3a3340" shoe="#57281f" hat={<Strong />}
  deco={<><path d="M-30,-26 L-27,-62 L-14,-84 L-5,-84 C-6,-60 10,-54 30,-50 L30,-26 Q20,-8 21,9 Q0,17 -21,9 Q-20,-8 -30,-26 Z" fill={W.gold} />
    {[[-16, -54], [-6, -34], [-20, -30], [8, -38], [18, -24], [-10, -10], [8, -12], [-14, -70]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={4.5} ry={3.4} fill="none" stroke="#6b4115" strokeWidth={2.4} />)}
    <rect x={-22} y={-6} width={44} height={12} rx={4} fill="#57281f" /><rect x={-7} y={-8} width={14} height={16} rx={3} fill={W.gold} stroke="#6b4115" strokeWidth={1.5} /></>} />;
export const Mime: React.FC<Who> = p => <Fig {...p} suit={W.white} legs="#2b2a33" glove={W.white} skin="#eee6dc" hat={<><Hair c="#26242b" /><Beret /></>}
  deco={<><clipPath id="mimeT"><path d="M-27,-70 Q-23,-82 -9,-84 L9,-84 Q23,-82 27,-70 L19,-26 Q18,-8 20,8 Q0,16 -20,8 Q-18,-8 -19,-26 Z" /></clipPath><g clipPath="url(#mimeT)">{[-76, -62, -48, -34, -20].map(v => <rect key={v} x={-30} y={v} width={60} height={6.5} fill="#2b2a33" />)}<rect x={-30} y={-6} width={60} height={30} fill="#2b2a33" /></g>
    <path d="M-16,-30 L-13,-84 M16,-30 L13,-84" stroke={W.red} strokeWidth={4} /></>} />;
export const Drummer: React.FC<Who> = p => <Fig {...p} suit={W.red} legs={W.white} calf={W.white} glove={W.white} hat={<><Hair c="#2d211b" /><Shako /></>}
  deco={<>{[-68, -54, -40, -26].map(v => <path key={v} d={`M-15,${v} L15,${v}`} stroke={W.gold} strokeWidth={4} strokeLinecap="round" />)}</>} />;
export const Plain: React.FC<FigProps> = p => <Fig hat={<Hair bun />} {...p} />;

/** Walk cycle: feet targets for a phase (radians) and stride. */
export const walk = (ph: number, st = 30, lift = 14): {L: P2; R: P2} => {
  const ft = (q: number): P2 => [Math.cos(q) * st, -Math.max(0, Math.sin(q)) * lift];
  return {L: ft(-ph), R: ft(-ph + Math.PI)};
};

/** The unicyclist: one performer, the sign for main. (x, y) is where the wheel meets the ground.
    plates: up to five, in the order chin, hands, elbows are given by `spots`. */
export type Plate = {t: string; p: number; c?: string};
const SPOTS: {from: P2; ang: number; len: number}[] = [
  {from: [-100, -252], ang: -38, len: 128}, {from: [100, -252], ang: 38, len: 128},
  {from: [-70, -217], ang: -80, len: 150}, {from: [70, -217], ang: 80, len: 150}, {from: [0, -299], ang: 0, len: 113}];
export const plateSpot = (i: number): P2 => { const q = SPOTS[i]; return [q.from[0] + Math.sin(q.ang * DEG) * q.len, q.from[1] - Math.cos(q.ang * DEG) * q.len]; };
export const Unicyclist: React.FC<{x: number; y: number; s?: number; roll?: number; wob?: number; f?: number; plates?: Plate[]; hands?: {L: P2; R: P2}; o?: number; labelS?: number}> = ({x, y, s = 1, roll = 0, wob = 0, f = 0, plates = [], hands, o = 1, labelS = 22}) => {
  const R = 58, hub: P2 = [0, -R], cr = 19, ped = (q: number): P2 => [hub[0] + Math.sin(q) * cr, hub[1] + Math.cos(q) * cr + 8];
  const load = plates.length > 0;
  const H = hands ?? {L: [-92, -216 + Math.sin(f / 11) * 7] as P2, R: [92, -216 - Math.sin(f / 11) * 7] as P2};
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${wob})`} opacity={o}>
      <g transform={`translate(0,${-R})`}>
        <circle r={R - 4} fill="none" stroke="#2c2f38" strokeWidth={9} /><circle r={R - 4} fill="none" stroke="#545a68" strokeWidth={2} /><circle r={R - 11} fill="none" stroke={W.steel} strokeWidth={3} />
        <g transform={`rotate(${(roll * 180) / Math.PI})`}>{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * Math.PI / 6) * (R - 11)} y2={Math.sin(i * Math.PI / 6) * (R - 11)} stroke={W.steel} strokeWidth={1.4} />)}
          <path d={`M0,${-R + 12} A${R - 12},${R - 12} 0 0 1 ${R - 12},0 L0,0 Z`} fill={W.red} opacity={0.35} /><path d={`M0,${R - 12} A${R - 12},${R - 12} 0 0 1 ${-R + 12},0 L0,0 Z`} fill={W.red} opacity={0.35} /></g>
      </g>
      <Fig x={0} y={0} suit={W.red} legs={W.navy} glove={W.white} hip={[0, -150]} feet={{L: ped(roll + Math.PI), R: ped(roll)}} knee={{L: -1, R: -1}} legBack="L"
        hands={load ? {L: {e: [-66, -212], h: [-100, -240]}, R: {e: [66, -212], h: [100, -240]}} : H} elbow={{L: 1, R: -1}} hat={<><Hair c="#3a271c" /><path d="M-15,-17 L-13,-36 Q0,-41 13,-36 L15,-17 Z" fill="#2c2f38" /><ellipse cx={0} cy={-16} rx={24} ry={5} fill="#3a3e4a" /><rect x={-15} y={-23} width={30} height={5} fill={W.gold} /></>}
        deco={<><path d="M0,-84 L0,8" stroke={W.redD} strokeWidth={2} />{[-70, -52, -34, -16].map(v => <circle key={v} cx={0} cy={v} r={3.4} fill={W.gold} />)}</>}
        under={<g><path d={`M-14,${-R} L-9,-136 L9,-136 L14,${-R}`} fill="none" stroke={W.steel} strokeWidth={7} strokeLinejoin="round" /><path d="M-24,-139 Q0,-152 24,-139 L18,-131 L-18,-131 Z" fill="#2c2f38" /></g>} />
      <circle cx={0} cy={-R} r={7} fill={W.steel} />
      {plates.map((pl, i) => {
        if (pl.p <= 0) return null;
        const q = SPOTS[i], [px, py] = plateSpot(i), sp = Math.sin(f / 3.2 + i * 1.7), tip: P2 = [lerp(q.from[0], px, pl.p), lerp(q.from[1], py, pl.p)];
        const c = pl.c ?? W.cream;
        return (
          <g key={i}>
            <line x1={q.from[0]} y1={q.from[1]} x2={tip[0]} y2={tip[1]} stroke={W.wood} strokeWidth={5} strokeLinecap="round" />
            <g transform={`translate(${tip[0]},${tip[1]}) rotate(${sp * 5}) scale(${Math.min(1, pl.p)})`}>
              <ellipse cx={0} cy={2} rx={52} ry={11} fill={shade(c, -0.35)} /><ellipse cx={0} cy={-3} rx={52} ry={11} fill={c} /><ellipse cx={0} cy={-4} rx={34} ry={6} fill={shade(c, -0.16)} />
              <path d={`M${-40 + sp * 12},-7 A44,8 0 0 1 ${6 + sp * 20},-12`} fill="none" stroke="#fff" strokeWidth={2.6} opacity={0.8} strokeLinecap="round" />
            </g>
            {pl.t ? <text x={tip[0]} y={tip[1] - 22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={labelS} fill={W.cream} opacity={Math.max(0, pl.p * 2 - 1)}>{pl.t}</text> : null}
          </g>
        );
      })}
    </g>
  );
};
