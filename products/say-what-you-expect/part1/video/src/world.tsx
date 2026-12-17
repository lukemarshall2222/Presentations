// This video's world: a crash-test lab. Everything here is drawn with simple flat shapes, lit from above.
// Side-view cars face right; (x, y) is the point on the floor under the middle of the car unless noted.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {R, monoStack} from './palette';

type K = string | number;
export const W = {
  wall: '#1d222b', wall2: '#171b22', floor: '#2b303a', floor2: '#1a1d24', concrete: '#9a9da4', concreteD: '#6f737c', concreteDD: '#4c5059',
  steel: '#8b93a1', steelD: '#525a68', steelDD: '#353b46', hazard: '#f2c14e', ink: '#171a20', car: '#eceef2', carM: '#c9ced8', carD: '#939bab',
  glass: '#2a3547', tyre: '#14161b', skin: '#d8a56a',
};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
let uid = 0;
/** A stable id for svg gradients (one per mounted drawing). */
const useId = () => React.useMemo(() => `w${uid++}`, []);

// ---------------------------------------------------------------- the hall
/** The lab itself: back wall with panels, a floor with a painted line, and ceiling floodlights. */
export const Hall: React.FC<{y?: number; o?: number; lamps?: number[]; line?: boolean; stripe?: boolean}> = ({y = 860, o = 1, lamps = [420, 960, 1500], line = true, stripe = true}) => {
  const id = useId();
  return (
    <svg style={{position: 'absolute', left: -120, top: -60, overflow: 'visible', opacity: o}} width={2160} height={1200} viewBox="-120 -60 2160 1200">
      <defs>
        <linearGradient id={id + 'w'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={W.wall2} /><stop offset="1" stopColor="#252b36" /></linearGradient>
        <linearGradient id={id + 'f'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#343a46" /><stop offset="1" stopColor={W.floor2} /></linearGradient>
        <radialGradient id={id + 'l'} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#dfe8ff" stopOpacity="0.17" /><stop offset="0.5" stopColor="#dfe8ff" stopOpacity="0.07" /><stop offset="1" stopColor="#dfe8ff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-120} y={-60} width={2160} height={y + 60} fill={`url(#${id}w)`} />
      {Array.from({length: 10}, (_, i) => <line key={i} x1={-40 + i * 230} y1={-60} x2={-40 + i * 230} y2={y} stroke="#000" strokeOpacity={0.22} strokeWidth={3} />)}
      {Array.from({length: 10}, (_, i) => <line key={'b' + i} x1={-37 + i * 230} y1={-60} x2={-37 + i * 230} y2={y} stroke="#fff" strokeOpacity={0.03} strokeWidth={3} />)}
      {stripe ? <rect x={-120} y={y - 64} width={2160} height={10} fill={W.hazard} opacity={0.22} /> : null}
      <rect x={-120} y={y - 14} width={2160} height={14} fill="#12151a" />
      <rect x={-120} y={y} width={2160} height={1140 - y} fill={`url(#${id}f)`} />
      <rect x={-120} y={y} width={2160} height={3} fill="#fff" opacity={0.1} />
      {[-9, -7, -5, -3, -1, 1, 3, 5, 7, 9].map(i => <line key={'p' + i} x1={960 + i * 130} y1={y} x2={960 + i * 260} y2={1140} stroke="#000" strokeOpacity={0.2} strokeWidth={3} />)}
      {line ? <line x1={-120} y1={y + 120} x2={2040} y2={y + 120} stroke={W.hazard} strokeOpacity={0.28} strokeWidth={8} strokeDasharray="70 44" /> : null}
      {lamps.map(x => <ellipse key={x} cx={x} cy={-60} rx={560} ry={y * 0.98} fill={`url(#${id}l)`} />)}
    </svg>
  );
};

// ---------------------------------------------------------------- targets
/** A checkered crash-test target, centred at (x, y) inside an svg. */
export const TargetG: React.FC<{x: number; y: number; r?: number; p?: number; ring?: string}> = ({x, y, r = 30, p = 1, ring}) => (
  <g transform={`translate(${x},${y}) scale(${p})`}>
    {ring ? <circle r={r + 12} fill="none" stroke={ring} strokeWidth={6} /> : null}
    <circle r={r} fill="#f6c945" stroke={W.ink} strokeWidth={r * 0.12} />
    <path d={`M0,0 L0,${-r} A${r},${r} 0 0 1 ${r},0 Z`} fill={W.ink} /><path d={`M0,0 L0,${r} A${r},${r} 0 0 1 ${-r},0 Z`} fill={W.ink} />
    <circle r={r * 0.1} fill="#fff" />
  </g>
);
export const Target: React.FC<{x: number; y: number; r?: number; p?: number}> = ({x, y, r = 30, p = 1}) => (
  <svg style={{position: 'absolute', left: x - r - 6, top: y - r - 6, overflow: 'visible'}} width={2 * r + 12} height={2 * r + 12}><TargetG x={r + 6} y={r + 6} r={r} p={p} /></svg>
);

// ---------------------------------------------------------------- the test car, from the side
/** The car body's outline in its own 640 x 216 box (wheels on the ground at y = 212). k = front crush, 0..1. */
export const CAR_W = 640, CAR_H = 216;
const crush = (k: number) => (x: number) => x <= 452 ? x : 452 + (x - 452) * (1 - 0.5 * k);
export const carBody = (k = 0) => { const q = crush(k), u = -22 * k;
  return `M24,166 L22,130 C22,112 30,100 42,92 L86,46 C94,36 106,32 122,31 L340,28 C362,28 378,34 392,44 L456,90 L${q(520)},${98 + u} L${q(566)},${106 + u * 0.3} C${q(598)},112 ${q(613)},126 ${q(615)},148 L${q(617)},168 C${q(617)},178 ${q(610)},182 ${q(600)},182 L40,182 C30,182 24,176 24,166 Z`; };
export const WIN_R = 'M102,90 L112,55 C114,49 120,46 127,46 L212,44 L212,90 Z';
export const WIN_F = 'M228,44 L332,42 C346,42 356,46 366,54 L412,90 L228,90 Z';
export const DOOR = 'M222,96 L418,96 C424,118 424,140 414,172 L222,172 Z';

type CarProps = {
  x: number; y: number; s?: number; roll?: number /* px travelled, turns the wheels */; crushK?: number; color?: string;
  roof?: React.ReactNode; roofW?: number; roofC?: string; roofS?: number; doorS?: number; door?: React.ReactNode; doorC?: string; dummy?: boolean;
  o?: number; tilt?: number; flip?: boolean; targets?: boolean; children?: React.ReactNode /* extra svg in the car's box */;
};
/** The white test car. Text can be painted on a roof board and on the door. */
export const Car: React.FC<CarProps> = ({x, y, s = 1, roll = 0, crushK = 0, color = W.car, roof, roofW = 190, roofC = W.ink, roofS = 36, doorS = 48, door, doorC = W.ink, dummy = true, o = 1, tilt = 0, flip, targets, children}) => {
  const id = useId();
  const a = (roll / (40 * s)) * 180 / Math.PI, q = crush(crushK), fw = 500 - 18 * crushK;
  return (
    <div style={{position: 'absolute', left: x - CAR_W * s / 2, top: y - 212 * s, width: CAR_W * s, height: CAR_H * s, opacity: o, transform: tilt ? `rotate(${tilt}deg)` : undefined, transformOrigin: '50% 100%'}}>
      <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={CAR_W * s} height={CAR_H * s} viewBox={`0 0 ${CAR_W} ${CAR_H}`}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.42" stopColor={color} /><stop offset="0.5" stopColor={W.carM} /><stop offset="1" stopColor={W.carD} /></linearGradient>
          <linearGradient id={id + 'g'} x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#53657f" /><stop offset="1" stopColor={W.glass} /></linearGradient>
        </defs>
        <ellipse cx={320} cy={212} rx={318} ry={11} fill="#000" opacity={0.42} />
        <g transform={flip ? `translate(${CAR_W},0) scale(-1,1)` : undefined}>
          <path d={carBody(crushK)} fill={`url(#${id})`} stroke="#5c6474" strokeWidth={2.5} strokeLinejoin="round" />
          {crushK > 0 ? <path d={`M${q(470)},${92 - 10 * crushK} L${q(500)},${104} L${q(530)},${84 - 8 * crushK} L${q(560)},112 M${q(540)},128 L${q(575)},150 L${q(556)},166`} fill="none" stroke="#5c6474" strokeWidth={3.5} opacity={crushK} /> : null}
          <path d={WIN_R} fill={`url(#${id}g)`} /><path d={WIN_F} fill={`url(#${id}g)`} />
          {dummy ? <g><path d="M262,90 C262,76 272,72 290,72 C308,72 316,78 318,90 Z" fill="#e0a24a" /><circle cx={292} cy={61} r={13} fill="#eab464" /><path d="M292,61 L292,48 A13,13 0 0 1 305,61 Z M292,61 L292,74 A13,13 0 0 1 279,61 Z" fill={W.ink} /></g> : null}
          <path d="M128,50 L96,90 M240,46 L232,90" stroke="#fff" strokeOpacity={0.12} strokeWidth={7} />
          <path d={DOOR} fill="none" stroke="#7a8293" strokeWidth={2.5} />
          <path d="M118,96 L222,96 L222,172 L188,172" fill="none" stroke="#7a8293" strokeWidth={2.5} />
          <rect x={232} y={106} width={30} height={7} rx={3.5} fill="#7a8293" /><rect x={196} y={106} width={20} height={6} rx={3} fill="#7a8293" />
          <path d={`M26,168 L${q(617)},168 L${q(616)},176 C${q(612)},182 ${q(606)},182 ${q(600)},182 L40,182 C30,182 26,176 26,168 Z`} fill="#4a5160" />
          <path d={`M${q(588)},118 C${q(604)},120 ${q(612)},130 ${q(613)},140 L${q(584)},138 Z`} fill="#fff3c9" stroke="#8d94a3" strokeWidth={2} />
          <path d="M24,118 C28,112 32,108 38,104 L46,130 L23,134 Z" fill="#d24c4c" />
          {[[140, 0], [fw, 1]].map(([cx, k]) => <path key={k} d={`M${cx - 54},182 A54,54 0 0 1 ${cx + 54},182 Z`} fill="#20242c" />)}
          {targets ? <><TargetG x={300} y={136} r={20} /><TargetG x={172} y={120} r={13} /></> : null}
          {[140, fw].map(cx => (
            <g key={cx} transform={`translate(${cx},172) rotate(${flip ? -a : a})`}>
              <circle r={40} fill={W.tyre} /><circle r={26} fill="#aab1be" /><circle r={26} fill="none" stroke="#5c6474" strokeWidth={3} />
              {[0, 72, 144, 216, 288].map(t => <rect key={t} x={-4} y={-24} width={8} height={20} rx={3} fill="#5c6474" transform={`rotate(${t})`} />)}
              <circle r={7} fill="#3b4250" />
            </g>
          ))}
        </g>
        {children}
      </svg>
      {roof ? <div style={{position: 'absolute', left: (232 - roofW / 2) * s, top: -44 * s, width: roofW * s, height: 68 * s, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg,#f7d774,#e2b23c)', border: `${3 * s}px solid #6d541a`, borderRadius: 8 * s, fontFamily: monoStack(MONO), fontSize: roofS * s, fontWeight: 700, color: roofC, whiteSpace: 'pre', boxSizing: 'border-box'}}>{roof}</div> : null}
      {door ? <div style={{position: 'absolute', left: 226 * s, top: 100 * s, width: 190 * s, height: 66 * s, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: doorS * s, fontWeight: 700, color: doorC, whiteSpace: 'pre'}}>{door}</div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- the car from above (front to the right)
/** Inside an svg: a car seen from above, centred at (x, y), 200 long and 92 wide at s = 1. */
export const CarTopG: React.FC<{x: number; y: number; rot?: number; s?: number; color?: string; o?: number}> = ({x, y, rot = 0, s = 1, color = W.car, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M-92,-30 C-92,-42 -84,-44 -72,-45 L62,-45 C84,-44 98,-34 100,-14 L100,14 C98,34 84,44 62,45 L-72,45 C-84,44 -92,42 -92,30 Z" fill="#000" opacity={0.35} transform="translate(4,8)" />
    {[[-58, -46], [52, -46], [-58, 38], [52, 38]].map(([a, b]) => <rect key={a + '' + b} x={a - 16} y={b} width={32} height={8} rx={3} fill={W.tyre} />)}
    <path d="M-92,-30 C-92,-42 -84,-44 -72,-45 L62,-45 C84,-44 98,-34 100,-14 L100,14 C98,34 84,44 62,45 L-72,45 C-84,44 -92,42 -92,30 Z" fill={color} stroke="#5c6474" strokeWidth={2.5} />
    <path d="M44,-34 C54,-20 54,20 44,34 L22,28 C28,12 28,-12 22,-28 Z" fill={W.glass} />
    <path d="M-72,-30 C-78,-16 -78,16 -72,30 L-56,26 C-60,10 -60,-10 -56,-26 Z" fill={W.glass} />
    <path d="M-50,-38 L16,-38 L12,-31 L-46,-31 Z M-50,38 L16,38 L12,31 L-46,31 Z" fill={W.glass} />
    <path d="M60,-26 L92,-18 M60,26 L92,18" stroke="#b4bac6" strokeWidth={2.5} />
    <ellipse cx={92} cy={-28} rx={6} ry={9} fill="#fff3c9" stroke="#8d94a3" strokeWidth={1.5} /><ellipse cx={92} cy={28} rx={6} ry={9} fill="#fff3c9" stroke="#8d94a3" strokeWidth={1.5} />
    <rect x={26} y={-54} width={10} height={9} rx={3} fill={color} stroke="#5c6474" strokeWidth={1.5} /><rect x={26} y={45} width={10} height={9} rx={3} fill={color} stroke="#5c6474" strokeWidth={1.5} />
  </g>
);

// ---------------------------------------------------------------- the barrier and the run-up rail
/** The impact barrier from the side: a concrete block with a honeycomb face on its left. (x, y) = foot of the face. */
export const Barrier: React.FC<{x: number; y: number; h?: number; w?: number; o?: number; shake?: number; dent?: number}> = ({x, y, h = 240, w = 190, o = 1, shake = 0, dent = 0}) => {
  const id = useId(), f = 46;
  return (
    <svg style={{position: 'absolute', left: x - 10, top: y - h - 10, overflow: 'visible', opacity: o, transform: `translateX(${shake}px)`}} width={w + f + 20} height={h + 20}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b3b6bc" /><stop offset="1" stopColor="#6a6e77" /></linearGradient>
        <pattern id={id + 'h'} width={16} height={14} patternUnits="userSpaceOnUse"><path d="M0,7 L4,0 L12,0 L16,7 L12,14 L4,14 Z" fill="#b9975a" stroke="#6b5326" strokeWidth={1.8} /></pattern>
        <pattern id={id + 's'} width={44} height={44} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={44} height={44} fill={W.hazard} /><rect width={22} height={44} fill={W.ink} /></pattern>
      </defs>
      <g transform="translate(10,10)">
        <ellipse cx={(w + f) / 2} cy={h} rx={(w + f) / 2 + 8} ry={9} fill="#000" opacity={0.4} />
        <path d={`M${f},0 L${f + w - 26},0 L${f + w},${h * 0.55} L${f + w},${h} L${f},${h} Z`} fill={`url(#${id})`} />
        <path d={`M${f},0 L${f + w - 26},0 L${f + w},${h * 0.55} L${f + w},${h * 0.55 + 6} L${f + w - 30},10 L${f},10 Z`} fill="#fff" opacity={0.25} />
        <rect x={f} y={h * 0.13} width={w - 14} height={34} fill={`url(#${id}s)`} />
        {[0.46, 0.72].map(t => <circle key={t} cx={f + w * 0.5} cy={h * t} r={7} fill="#4c5059" />)}
        <path d={`M0,${h * 0.2} L${f},${h * 0.2} L${f},${h} L0,${h} L0,${h * 0.95} Q${26 * dent},${h * 0.68} 0,${h * 0.42} Z`} fill={`url(#${id}h)`} stroke="#6b5326" strokeWidth={3} />
      </g>
    </svg>
  );
};

/** The run-up rail, flush with the floor, from x0 to x1 at floor height y, with painted marks. */
export const Rail: React.FC<{x0: number; x1: number; y: number; p?: number; marks?: {x: number; t?: React.ReactNode; on?: number; c?: string}[]; o?: number; s?: number; ls?: number}> = ({x0, x1, y, p = 1, marks = [], o = 1, s = 1, ls = 30}) => {
  const L = (x1 - x0) * p;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <path d={`M${x0},${y} L${x0 + L},${y} L${x0 + L},${y + 22 * s} L${x0},${y + 22 * s} Z`} fill={W.steelD} />
        <rect x={x0} y={y} width={L} height={5 * s} fill="#aeb6c4" /><rect x={x0} y={y + 10 * s} width={L} height={5 * s} fill="#23272f" />
        {Array.from({length: Math.floor(L / 90)}, (_, i) => <rect key={i} x={x0 + 30 + i * 90} y={y + 16 * s} width={30} height={10 * s} rx={2} fill={W.steelDD} />)}
      </svg>
      {marks.map((m, i) => m.x > x0 + L ? null : (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: m.x - 7, top: y + 28 * s, width: 14, height: 34 * s, background: m.c ?? W.hazard, opacity: 0.35 + 0.65 * (m.on ?? 1), borderRadius: 2}} />
          {m.t ? <div style={{position: 'absolute', left: m.x - 200, top: y + 66 * s, width: 400, textAlign: 'center', fontFamily: FONT, fontSize: ls, fontWeight: 800, color: m.on ? C.text : C.dim, opacity: 0.55 + 0.45 * (m.on ?? 1)}}>{m.t}</div> : null}
        </React.Fragment>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------- people
/** A solid silhouette from the waist up, standing. arm 0..1 raises the right arm (and what it holds). */
export const Figure: React.FC<{x: number; y: number; s?: number; color?: string; arm?: number; card?: string; cardO?: number}> = ({x, y, s = 1, color = '#8fa0bb', arm = 0, card = C.red, cardO = 1}) => {
  const id = useId();
  // the raised arm: shoulder at (44,-118); elbow and hand swing up
  const a = mix(78, -62, arm) * Math.PI / 180, b = mix(96, -86, arm) * Math.PI / 180;
  const ex = 40 + Math.cos(a) * 46, ey = -112 + Math.sin(a) * 46, hx = ex + Math.cos(b) * 50, hy = ey + Math.sin(b) * 50;
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', transform: `scale(${s})`, transformOrigin: '0 0'}} width={1} height={1}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={color} /><stop offset="1" stopColor="#5c6a82" /></linearGradient></defs>
      <path d="M-62,0 C-64,-60 -62,-112 -44,-128 C-30,-138 -18,-140 -12,-146 L12,-146 C18,-140 30,-138 44,-128 C62,-112 64,-60 62,0 Z" fill={`url(#${id})`} />
      <path d="M-14,-140 L0,-108 L14,-140 Z" fill="#dfe5ee" opacity={0.8} />
      <path d="M0,-118 L0,0" stroke="#3d485a" strokeWidth={3} opacity={0.6} />
      <circle cx={0} cy={-176} r={32} fill={W.skin} /><path d="M-33,-180 C-34,-214 34,-214 33,-180 C20,-192 -16,-194 -33,-180 Z" fill="#3a3027" />
      <path d="M-52,-112 L-64,-48 L-50,-6" fill="none" stroke="#7988a2" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
      {arm > 0.02 ? <rect x={hx - 26} y={hy - 84} width={56} height={78} rx={6} fill={card} stroke="#fff" strokeOpacity={0.5} strokeWidth={3} opacity={cardO} transform={`rotate(6 ${hx} ${hy})`} /> : null}
      <path d={`M42,-112 L${ex},${ey} L${hx},${hy}`} fill="none" stroke="#7988a2" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hx} cy={hy} r={12} fill={W.skin} />
    </svg>
  );
};

// ---------------------------------------------------------------- text helpers
/** Repaint one word of a terminal line in colour, exactly over the original. */
export const Word: React.FC<{x: number; y: number; s: number; t: string; c: string; at: K; d?: number}> = ({x, y, s, t, c, at, d = 0}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  return <div style={{position: 'absolute', left: x, top: y, height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', background: R.term, opacity: S.lin(at, 6, d)}}>{t}</div>;
};
/** A plain mono line of program output on a dark plate with a coloured edge. */
export const Out: React.FC<{x: number; y: number; lines: string[]; s?: number; c?: string; w?: number; o?: number; hot?: (i: number, l: string) => React.ReactNode; style?: React.CSSProperties}> = ({x, y, lines, s = 28, c = C.red, w, o = 1, hot, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', opacity: o, background: R.term, border: `2px solid ${rgba(c, 0.4)}`, borderLeft: `7px solid ${c}`, borderRadius: 12, padding: `${s * 0.5}px ${s * 0.8}px`, fontFamily: monoStack(MONO), fontSize: s, lineHeight: 1.5, color: R.termText, whiteSpace: 'pre', boxShadow: '0 14px 34px rgba(0,0,0,0.45)', ...style}}>
    {lines.map((l, i) => <div key={i}>{hot?.(i, l) ?? l}</div>)}
  </div>
);
