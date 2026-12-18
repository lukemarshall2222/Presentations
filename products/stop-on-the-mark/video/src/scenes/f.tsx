// How it should move (S0501 to S0506): the goods train of derivatives, two platforms apart, the flip and the worn
// gears, the speed limit, the water glasses, and the timetable board. Every profile comes from values.json.
import React from 'react';
import {scaleLinear} from 'd3-scale';
import {line as d3line, area as d3area} from 'd3-shape';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, FONT, MONO, HAND, H, Svg, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Loco, Track, Platform, Mark, clamp01, lerp, smooth, mix} from '../rail';
import {Pane, ez, li, since, SLabel, warp, PROF, profAt, accelAt} from '../motifs';

type S_ = ReturnType<typeof useS>;
const FPS = 30;
const PF = V.profiles;
const D = PF.distance_cm as number;

// ================================================================ S0501 A goods train of derivatives
// R1 (facing left this once) and seven open wagons. Each of the first four carries a chart of the triangular trip,
// each the slope of the one before; the last three carry only their names, and roll back through the points onto a
// siding that climbs away to the right.
export const WG = {w: 196, gap: 12, s: 0.62, rail: 740};
const wagonX = (k: number, x0: number) => x0 + 186 + WG.gap + k * (WG.w + WG.gap);    // left end of wagon k (0..6)
const POINTS = 1770;
const TRI_T = 20;
const chartPath = (kind: number, w: number, h: number) => {
  const xs = scaleLinear().domain([0, TRI_T]).range([0, w]);
  const pts: [number, number][] = [];
  if (kind === 0) for (let t = 0; t <= TRI_T; t += 0.25) { const q = profAt('tri', t); pts.push([xs(t), h - (q.x / D) * h * 0.9 - h * 0.05]); }
  if (kind === 1) for (let t = 0; t <= TRI_T; t += 0.25) { const q = profAt('tri', t); pts.push([xs(t), h - (q.v / PF.tri.top) * h * 0.9 - h * 0.05]); }
  if (kind === 2) { const y = (a: number) => h / 2 - a * h * 0.38; return `M 0 ${y(0)} L 0 ${y(1)} L ${xs(9)} ${y(1)} L ${xs(9)} ${y(-1)} L ${xs(18)} ${y(-1)} L ${xs(18)} ${y(0)} L ${w} ${y(0)}`; }
  if (kind === 3) { const y0 = h / 2, k = h * 0.2; return `M 0 ${y0} L ${xs(0)} ${y0 - k} L ${xs(0) + 2} ${y0} L ${xs(9) - 1} ${y0} L ${xs(9)} ${y0 + 2 * k} L ${xs(9) + 1} ${y0} L ${xs(18) - 1} ${y0} L ${xs(18)} ${y0 - k} L ${xs(18) + 1} ${y0} L ${w} ${y0}`; }
  return d3line()(pts) || '';
};
const NAMES = ['position', 'velocity', 'acceleration', 'jerk', 'snap', 'crackle', 'pop'];
/** An open goods wagon, left end at x, rail at y. k 0..3 carry a chart board, 4..6 a name; k = -1 is plain. */
export const Wagon: React.FC<{x: number; y: number; s?: number; k: number; lit: number; kids?: React.ReactNode}> = ({x, y, s = 1, k, lit, kids}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* chart board standing in the wagon */}
    {k >= 0 && k < 4 ? <g opacity={0.45 + 0.55 * lit}>
      <rect x={6} y={-236} width={WG.w - 12} height={160} rx={6} fill="#0f1215" stroke={mix('#3a4046', C.brass, lit)} strokeWidth={3} />
      <path d={chartPath(k, WG.w - 36, 106)} transform="translate(18,-213)" fill="none" stroke={[C.mark, C.out, C.I, C.D][k]} strokeWidth={4} strokeLinejoin="round" />
      <line x1={18} x2={WG.w - 18} y1={k >= 2 ? -160 : -107} y2={k >= 2 ? -160 : -107} stroke="#4a525b" strokeWidth={1.5} />
      <text x={WG.w / 2} y={-248} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={mix(C.dim, C.text, lit)}>{NAMES[k]}</text>
    </g> : null}
    {/* the open wagon */}
    <rect x={0} y={-62} width={WG.w} height={46} rx={3} fill="#5a4636" stroke="#3a2c22" strokeWidth={2} />
    {[1, 2, 3].map(i => <line key={i} x1={0} x2={WG.w} y1={-62 + i * 11.5} y2={-62 + i * 11.5} stroke="#3a2c22" strokeWidth={1.2} />)}
    {k >= 4 ? <text x={WG.w / 2} y={-30} textAnchor="middle" fontFamily={HAND} fontSize={30} fontWeight={700} fill="#f1e2b8">{NAMES[k]}</text> : null}
    {k >= 4 ? <path d={`M ${22} -20 q ${WG.w / 4} 10 ${WG.w / 2 - 22} 0 t ${WG.w / 2 - 22} 0`} fill="none" stroke="#f1e2b8" strokeWidth={1.6} /> : null}
    <rect x={-6} y={-30} width={8} height={6} fill="#222" /><rect x={WG.w - 2} y={-30} width={8} height={6} fill="#222" />
    {[34, WG.w - 34].map(wx => <g key={wx}><circle cx={wx} cy={-14} r={14} fill="#1b1917" /><circle cx={wx} cy={-14} r={12} fill="none" stroke="#8f979e" strokeWidth={2.5} /><circle cx={wx} cy={-14} r={3} fill="#c7ccd1" /></g>)}
    {kids}
  </g>
);
export const S0501: React.FC = () => {
  const S = useS();
  // the train rolls in from the right and stops by {vel}
  const arrive = smooth(clamp01(since(S, 't0', 6) / (S.at('vel') - 16)));
  const x0 = 70 + 1500 * (1 - arrive);
  // after {snap}: the last three wagons, uncoupled, roll back through the points onto the siding
  const roll = S.on('snap', 10) ? since(S, 'snap', 10) : 0;
  const rollX = roll > 0 ? 0.5 * 0.09 * Math.min(roll, 60) ** 2 + (roll > 60 ? 0.09 * 60 * (roll - 60) : 0) : 0;
  const lit = (k: number) => k === 0 ? (S.on('vel') ? 1 : 0) : k === 1 ? (S.on('vel') ? ez(S, 'vel', 12, 8) : 0) : k === 2 ? (S.on('acc') ? ez(S, 'acc', 12) : 0) : k === 3 ? (S.on('jerk') ? ez(S, 'jerk', 12) : 0) : 0;
  const siding = (x: number) => x <= POINTS ? {y: WG.rail, s: WG.s} : {y: WG.rail - (x - POINTS) * 0.42, s: WG.s * (1 - Math.min(0.35, (x - POINTS) / 900))};
  const dist = arrive * 1500;
  const chain = ['position', 'velocity', 'acceleration', 'jerk', 'snap', 'crackle', 'pop'];
  const chainAt = ['vel', 'vel', 'acc', 'jerk', 'snap', 'snap', 'snap'];
  return <>
    <H>A goods train of derivatives</H>
    <Svg>
      <rect x={0} y={WG.rail - 110} width={1920} height={190} fill={C.baize} />
      <rect x={0} y={WG.rail + 80} width={1920} height={40} fill={C.wood} /><rect x={0} y={WG.rail + 80} width={1920} height={6} fill={C.woodHi} />
      {/* the siding climbs away into the back from the points */}
      <g transform={`translate(${POINTS},${WG.rail}) rotate(${-22.8})`}><Track x1={0} x2={600} y={0} s={0.5} /></g>
      <Track x1={-20} x2={1940} y={WG.rail} s={0.62} />
      <rect x={POINTS - 30} y={WG.rail - 2} width={60} height={6} fill="#c9cdd1" />
      <rect x={POINTS - 6} y={WG.rail + 6} width={12} height={22} fill="#3a3f45" /><line x1={POINTS} y1={WG.rail + 10} x2={POINTS + 16} y2={WG.rail - 6} stroke={C.red} strokeWidth={4} />
      {/* the seven wagons */}
      {Array.from({length: 7}, (_, k) => {
        const off = k >= 4 && roll > 0;
        const bx = wagonX(k, x0) + (off ? rollX : 0);
        const onSiding = off && bx + WG.w / 2 > POINTS;
        const sy = onSiding ? siding(bx + WG.w / 2).y : WG.rail;
        return <g key={k} transform={`rotate(${onSiding ? -22.8 : 0}, ${bx + WG.w / 2}, ${sy})`} opacity={off && bx > POINTS + 420 ? clamp01(1 - (bx - POINTS - 420) / 160) : 1}>
          <Wagon x={bx} y={sy} s={1} k={k} lit={lit(k)} />
        </g>;
      })}
      {/* slope arrows between charts */}
      {[0, 1, 2].map(k => { const o = lit(k + 1); const xa = wagonX(k, x0) + WG.w / 2 + 24, xb = wagonX(k + 1, x0) + WG.w / 2 - 24; return o > 0 ? <g key={k} opacity={o}>
        <path d={`M ${xa} ${WG.rail - 300} Q ${(xa + xb) / 2} ${WG.rail - 338} ${xb} ${WG.rail - 300}`} fill="none" stroke={C.brass} strokeWidth={3} />
        <path d={`M ${xb} ${WG.rail - 300} l -12 -10 l 2 14 z`} fill={C.brass} />
        <text x={(xa + xb) / 2} y={WG.rail - 342} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill={C.brass}>slope</text>
      </g> : null; })}
      {/* R1, facing left */}
      <g transform={`translate(${2 * (x0 + 93)},0) scale(-1,1)`}>
        <Loco x={x0 + 186} y={WG.rail} s={WG.s} dist={dist / WG.s} />
      </g>
    </Svg>
    <Pane at="vel" x={100} y={236} s={28}>
      <span style={{whiteSpace: 'nowrap'}}>{chain.map((c, i) => S.on(chainAt[i]) ? <span key={i} style={{color: i < 4 ? C.text : C.dim}}>{i ? ' → ' : ''}{c}</span> : null)}</span>
    </Pane>
    <Pane at="acc" x={100} y={306} s={26}><span style={{whiteSpace: 'nowrap'}}>each one: how fast the one before it changes</span></Pane>
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0502 Pause: the heavy foot
export const S0502: React.FC = () => {
  const S = useS();
  const RY = 720, XA = 520, XB = 1400;
  const chain = S.on('d81') ? clamp01(since(S, 'd81') / 30) : 0;
  return <>
    <H>The heavy foot</H>
    <Svg>
      <rect x={0} y={RY - 120} width={1920} height={200} fill={C.baize} />
      <rect x={0} y={RY + 80} width={1920} height={40} fill={C.wood} /><rect x={0} y={RY + 80} width={1920} height={6} fill={C.woodHi} />
      <Platform x1={80} x2={XA + 30} y={RY} s={1} />
      <Platform x1={XB - 60} x2={1840} y={RY} s={1} />
      <Track x1={-20} x2={1940} y={RY} s={1} />
      <Mark x={XB} y={RY} s={1} />
      {/* the measured chain in the four-foot, and the halfway mark */}
      {chain > 0 ? <g>
        {Array.from({length: 44}, (_, i) => { const x = XA + i * 20; return x <= XA + (XB - XA) * chain ? <ellipse key={i} cx={x + 10} cy={RY + 30} rx={10} ry={5} fill="none" stroke={C.brass} strokeWidth={3} /> : null; })}
        <line x1={XA} y1={RY + 18} x2={XA} y2={RY + 42} stroke={C.brass} strokeWidth={4} />
        {chain >= 1 ? <><line x1={XB} y1={RY + 18} x2={XB} y2={RY + 42} stroke={C.brass} strokeWidth={4} />
          <line x1={(XA + XB) / 2} y1={RY + 14} x2={(XA + XB) / 2} y2={RY + 50} stroke={C.mark} strokeWidth={4} />
          <SLabel x={(XA + XB) / 2 + 200} y={RY + 70} t={`${D} cm`} s={30} mono c={C.brass} /></> : null}
      </g> : null}
      <Loco x={XA} y={RY} s={1} />
    </Svg>
    <Pane at="heavy" x={100} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}>full acceleration to halfway, then full braking</span></Pane>
    <Pane at="d81" x={100} y={306} s={28}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.brass}}>{D} cm</b> to the next platform</span></Pane>
    <Pane at="a1" x={100} y={376} s={28}><span style={{whiteSpace: 'nowrap'}}>most acceleration: <b style={{color: C.brass}}>{PF.a_max} cm per second, every second</b></span></Pane>
    <Pane at="q" x={100} y={446} s={30} c={C.amber}><span style={{whiteSpace: 'nowrap'}}>how long? how fast at the top?</span></Pane>
    <Ring x={1600} y={420} r={62} />
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ shared: a profile chart drawn with D3
const Chart: React.FC<{x: number; y: number; w: number; h: number; T: number; lo: number; hi: number; ticksY: number[]; label: string; o?: number; ticksT?: number[]; children?: React.ReactNode}> =
  ({x, y, w, h, T, lo, hi, ticksY, label, o = 1, ticksT = [], children}) => {
    const ys = scaleLinear().domain([lo, hi]).range([y + h, y]);
    const xs = scaleLinear().domain([0, T]).range([x, x + w]);
    return <g opacity={o}>
      <line x1={x} y1={ys(Math.max(lo, 0))} x2={x + w} y2={ys(Math.max(lo, 0))} stroke={C.line} strokeWidth={2.5} />
      <line x1={x} y1={y} x2={x} y2={y + h} stroke={C.line} strokeWidth={2.5} />
      {ticksY.map(v => <text key={v} x={x - 12} y={ys(v) + 8} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.dim}>{v}</text>)}
      {ticksT.map(t => <text key={t} x={xs(t)} y={ys(Math.max(lo, 0)) + 30} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>{t}</text>)}
      <text x={x + 12} y={y - 12} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.dim}>{label}</text>
      {children}
    </g>;
  };

// ================================================================ S0503 Answer: eighteen seconds, and the flip
// R1 runs the triangular trip while its velocity triangle and acceleration line draw at the same pace. At the flip the
// view cuts in on the gearbox; each replay of the flip raises roughenEdges on the teeth.
const VC = {x: 170, y: 270, w: 980, h: 300, T: 20}, AC = {x: 170, y: 650, w: 980, h: 180};
const Gear: React.FC<{x: number; y: number; r: number; n: number; a: number; c: string}> = ({x, y, r, n, a, c}) => {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const t0 = (i / n) * 2 * Math.PI, dt = 2 * Math.PI / n;
    const p = (rr: number, t: number) => `${(Math.cos(t) * rr).toFixed(2)} ${(Math.sin(t) * rr).toFixed(2)}`;
    pts.push(`${i ? 'L' : 'M'} ${p(r - 9, t0)} L ${p(r + 9, t0 + dt * 0.18)} L ${p(r + 9, t0 + dt * 0.5)} L ${p(r - 9, t0 + dt * 0.68)}`);
  }
  return <g transform={`translate(${x},${y}) rotate(${a})`}>
    <path d={pts.join(' ') + ' Z'} fill={c} stroke="#2a2016" strokeWidth={2} />
    <circle r={r * 0.32} fill="#3a2e22" /><circle r={r * 0.12} fill="#c7ccd1" />
  </g>;
};
export const S0503: React.FC = () => {
  const S = useS();
  const T = warp(S.f, [[S.at('half'), 0], [S.at('tri'), 18]]);
  const running = S.on('half');
  const xs = scaleLinear().domain([0, VC.T]).range([VC.x, VC.x + VC.w]);
  const yv = scaleLinear().domain([0, 10]).range([VC.y + VC.h, VC.y]);
  const ya = scaleLinear().domain([-1.4, 1.4]).range([AC.y + AC.h, AC.y]);
  const samples = PROF.tri.filter(q => q.t <= Math.min(T, 18) + 1e-9);
  const vPath = d3line<typeof samples[number]>().x(q => xs(q.t)).y(q => yv(q.v))([...samples, profAt('tri', T)]) || '';
  const vArea = d3area<typeof samples[number]>().x(q => xs(q.t)).y0(yv(0)).y1(q => yv(q.v))([...samples, profAt('tri', T)]) || '';
  // the acceleration line, exactly: +1 to 9 s, one vertical stroke, -1 to 18 s
  const aPts: [number, number][] = [[0, 0], [0, 1]];
  if (T > 0) aPts.push([Math.min(T, 9), 1]);
  if (T >= 9) aPts.push([9, -1], [Math.min(T, 18), -1]);
  if (T >= 18) aPts.push([18, 0], [VC.T, 0]);
  const aPath = running ? 'M ' + aPts.map(([t, a]) => `${xs(t)} ${ya(a)}`).join(' L ') : '';
  // R1 on the track below, the same trip
  const TX0 = 300, TX1 = 1150, RY = 960;
  const q = profAt('tri', T);
  const front = TX0 + (q.x / D) * (TX1 - TX0);
  const mid = S.on('mid') ? ez(S, 'mid', 14) : 0;
  // the cut-in: replays of the flip at {flip}, {big}, {pay}; each replay's flip comes 22 frames after its start
  const starts = [S.at('flip'), S.at('big'), S.at('pay')];
  let rep = -1; starts.forEach((f0, i) => { if (S.f >= f0) rep = i; });
  const cut = S.on('flip') ? ez(S, 'flip', 10) : 0;
  const into = rep >= 0 ? S.f - starts[rep] : 0;
  const flipAt = 22;
  const amount = [0, 0.3, 0.6, 0.9][Math.max(0, rep + (into >= flipAt ? 1 : 0))];
  // gear motion: forward and speeding up, then the flip: a kick, and slowing
  const ang = into < flipAt ? 2 * into + 0.25 * into * into : 2 * flipAt + 0.25 * flipAt * flipAt + (2 + flipAt * 0.5) * (into - flipAt) - 0.25 * (into - flipAt) ** 2;
  const kick = into >= flipAt && into < flipAt + 6 ? Math.sin((into - flipAt) * 2.4) * 6 * (1 - (into - flipAt) / 6) : 0;
  const GB = {x: 1260, y: 470, w: 580, h: 420};
  return <>
    <H>Eighteen seconds, and the flip</H>
    <Svg>
      <Chart x={VC.x} y={VC.y} w={VC.w} h={VC.h} T={VC.T} lo={0} hi={10} ticksY={[0, 4, 9]} ticksT={[0, 9, 18]} label="velocity, cm/s">
        {running ? <><path d={vArea} fill={rgba(C.out, 0.16)} /><path d={vPath} fill="none" stroke={C.out} strokeWidth={5} strokeLinejoin="round" /></> : null}
        {S.on('tri') ? <SLabel x={xs(9)} y={yv(4)} t="triangular profile" s={28} c={C.out} o={ez(S, 'tri', 12)} /> : null}
      </Chart>
      <Chart x={AC.x} y={AC.y} w={AC.w} h={AC.h} T={VC.T} lo={-1.4} hi={1.4} ticksY={[-1, 0, 1]} label="acceleration, cm/s²">
        {mid > 0 ? <rect x={xs(9) - 26} y={AC.y - 6} width={52} height={AC.h + 12} rx={10} fill={rgba(C.red, 0.18 * mid)} stroke={rgba(C.red, 0.7 * mid)} strokeWidth={2} /> : null}
        <path d={aPath} fill="none" stroke={C.I} strokeWidth={5} strokeLinejoin="round" />
      </Chart>
      <rect x={TX0 - 330} y={RY - 120} width={TX1 - TX0 + 500} height={130} fill={C.baize} opacity={0.7} />
      <Track x1={150} x2={TX1 + 60} y={RY} s={0.5} />
      <Mark x={TX1} y={RY} s={0.5} />
      <Loco x={front} y={RY} s={0.5} dist={(front - TX0) / 0.5} />
    </Svg>
    <Pane x={1260} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}>whole trip <b style={{color: C.mark}}>{PF.tri.arrive_s} s</b> · top speed <b style={{color: C.mark}}>{PF.tri.top} cm/s</b></span></Pane>
    <Pane at="half" x={1260} y={306} s={28}><span style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>{D / 2} cm = ½ × {PF.a_max} × t² → t = <b style={{color: C.mark}}>{PF.tri.top} s</b></span></Pane>
    {/* the cut-in on R1's gearbox */}
    {cut > 0 ? <div style={{position: 'absolute', left: GB.x, top: GB.y, width: GB.w, height: GB.h, opacity: cut, background: '#121518', border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 14}}>
      <div style={{position: 'absolute', left: 18, top: 12, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.red, whiteSpace: 'nowrap'}}>the gearbox, at the flip</div>
      <div style={{position: 'absolute', left: 18, bottom: 12, fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim, whiteSpace: 'nowrap'}}>replay {Math.max(1, rep + 1)} of 3</div>
    </div> : null}
    {cut > 0 ? <Fx x={GB.x + 40} y={GB.y + 56} w={GB.w - 80} h={GB.h - 110} effects={amount > 0 ? [roughenEdges({amount, border: 14, scale: 0.35, seed: 31})] : []}>
      <svg width={GB.w - 80} height={GB.h - 110} style={{position: 'absolute', left: 0, top: 0, opacity: 1}}>
        <g transform={`translate(${kick},0)`}>
          <Gear x={150} y={128} r={58} n={12} a={-ang * 2} c="#c9a24a" />
          <Gear x={312} y={128} r={104} n={22} a={ang * 2 * (12 / 22) + 360 / 44} c="#b8873a" />
        </g>
        {into >= flipAt && into < flipAt + 8 ? <path d="M 214 86 l 10 -18 l 6 14 l 12 -20" stroke="#fff4c0" strokeWidth={4} fill="none" /> : null}
      </svg>
    </Fx> : null}
    <Illus x={1260} y={384} />
  </>;
};

// ================================================================ S0504 The speed limit
// The triangle again; a speed-limit board at 4 cm/s slices its tip off; the tip's area is laid along the cruise.
export const S0504: React.FC = () => {
  const S = useS();
  const T = 31;
  const xs = scaleLinear().domain([0, T]).range([VC.x, VC.x + VC.w + 200]);
  const yv = scaleLinear().domain([0, 10]).range([VC.y + VC.h, VC.y]);
  const ya = scaleLinear().domain([-1.4, 1.4]).range([AC.y + AC.h, AC.y]);
  const top = PF.trap.top as number, up = PF.trap.accel_s as number, cruise = PF.trap.cruise_s as number, arrive = PF.trap.arrive_s as number;
  const board = S.on('cap') ? ez(S, 'cap', 16) : 0;
  const lift = S.on('cap', 24) ? smooth(clamp01(since(S, 'cap', 24) / 40)) : 0;           // the tip is lifted off
  const lay = S.on('cruise') ? smooth(clamp01(since(S, 'cruise') / 40)) : 0;              // and laid along the cruise
  const shift = (arrive - 18) * lay;                                                      // the down ramp slides out by 6.25 s
  const triTop = 18 / 2;
  // the trip below the cap: up to 4, flat to the cut, down ramp (shifted)
  const tc = top / PF.a_max;                                                              // 4 s
  const pathBase = `M ${xs(0)} ${yv(0)} L ${xs(tc)} ${yv(top)} L ${xs(18 - tc + shift)} ${yv(top)} L ${xs(18 + shift)} ${yv(0)} Z`;
  // the tip: a triangle above the cap that rises a little, then morphs into the 6.25 s x 4 cm/s strip
  const tipTri: [number, number][] = [[tc, top], [triTop, triTop], [18 - tc, top], [18 - tc, top]];
  const strip: [number, number][] = [[18 - tc, top], [18 - tc, 0], [18 - tc + shift, 0], [18 - tc + shift, top]];
  const tipPts = tipTri.map((p, i) => [lerp(p[0], strip[i][0], lay), lerp(p[1] + (1 - lay) * 1.2 * lift, strip[i][1], lay)]);
  const tipPath = 'M ' + tipPts.map(([t, v]) => `${xs(t)} ${yv(v)}`).join(' L ') + ' Z';
  const hl = (k: string) => S.on(k) ? ez(S, k, 10) : 0;
  const steps = S.on('steps') ? clamp01(since(S, 'steps') / 45) : 0;
  const triA = `M ${xs(0)} ${ya(0)} L ${xs(0)} ${ya(1)} L ${xs(9)} ${ya(1)} L ${xs(9)} ${ya(-1)} L ${xs(18)} ${ya(-1)} L ${xs(18)} ${ya(0)} L ${xs(T)} ${ya(0)}`;
  const trapA = `M ${xs(0)} ${ya(0)} L ${xs(0)} ${ya(1)} L ${xs(up)} ${ya(1)} L ${xs(up)} ${ya(0)} L ${xs(up + cruise)} ${ya(0)} L ${xs(up + cruise)} ${ya(-1)} L ${xs(arrive)} ${ya(-1)} L ${xs(arrive)} ${ya(0)} L ${xs(T)} ${ya(0)}`;
  return <>
    <H>The speed limit</H>
    <Svg>
      <Chart x={VC.x} y={VC.y} w={VC.w + 200} h={VC.h} T={T} lo={0} hi={10} ticksY={[0, 4, 9]} ticksT={!S.on('cap') ? [0, 9, 18] : lay < 0.5 ? [0, 4, 18] : [0, 4, up + cruise, arrive]} label="velocity, cm/s">
        {!S.on('cap') ? <path d={`M ${xs(0)} ${yv(0)} L ${xs(triTop)} ${yv(triTop)} L ${xs(18)} ${yv(0)} Z`} fill={rgba(C.out, 0.18)} stroke={C.out} strokeWidth={5} strokeLinejoin="round" /> : null}
        {S.on('cap') ? <path d={pathBase} fill={rgba(C.out, 0.18)} stroke={C.out} strokeWidth={5} strokeLinejoin="round" /> : null}
        {S.on('cap') && <path d={tipPath} fill={rgba(C.out, lift > 0 ? 0.32 : 0.18)} stroke={C.out} strokeWidth={4} strokeDasharray={lift > 0 && lay < 1 ? '10 8' : undefined} strokeLinejoin="round" />}
        {board > 0 ? <line x1={VC.x} x2={VC.x + VC.w + 200} y1={yv(top)} y2={yv(top)} stroke={C.red} strokeWidth={2.5} strokeDasharray="10 8" opacity={board} /> : null}
        {/* highlights of the three parts */}
        {hl('up') > 0 ? <SLabel x={xs(up / 2)} y={yv(top) - 50} t={`${up} s up`} s={26} c={C.mark} o={hl('up')} /> : null}
        {hl('cruise') > 0 ? <SLabel x={xs(up + cruise / 2)} y={yv(top) - 50} t={`${cruise} s cruising`} s={26} c={C.mark} o={hl('cruise')} /> : null}
        {hl('down') > 0 ? <SLabel x={xs(arrive - up / 2) + 40} y={yv(top) - 50} t={`${up} s down`} s={26} c={C.mark} o={hl('down')} /> : null}
      </Chart>
      {/* the lineside board, planted at the chart's left */}
      {board > 0 ? <g opacity={board} transform={`translate(${VC.x - 110},${yv(top) + 30 * (1 - board)})`}>
        <rect x={-4} y={0} width={8} height={yv(0) - yv(top)} fill="#d8d2c4" />
        <circle cx={0} cy={0} r={38} fill="#f4f0e6" stroke={C.red} strokeWidth={9} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#1a1a1a">{top}</text>
      </g> : null}
      <Chart x={AC.x} y={AC.y} w={AC.w + 200} h={AC.h} T={T} lo={-1.4} hi={1.4} ticksY={[-1, 0, 1]} label="acceleration, cm/s²">
        <path d={triA} fill="none" stroke={C.I} strokeWidth={4} opacity={1 - steps} strokeDasharray={steps > 0 ? '6 8' : undefined} />
        {steps > 0 ? <path d={trapA} fill="none" stroke={C.I} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - steps} /> : null}
      </Chart>
    </Svg>
    <Pane at="cap" x={1000} y={236} s={26}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.out}}>trapezoid</b>, capped at {top} cm/s</span></Pane>
    <Pane at="total" x={1000} y={300} s={26}><span style={{whiteSpace: 'nowrap'}}>{up} s up · {cruise} s cruising · {up} s down = <b style={{color: C.mark}}>{arrive} s</b></span></Pane>
    <Pane at="steps" x={300} y={900} s={26}><span style={{whiteSpace: 'nowrap'}}>acceleration changes in steps of {PF.trap.biggest_jump}, never from +1 straight to −1</span></Pane>
    <Illus x={1600} y={236} />
  </>;
};

// ================================================================ S0505 The water glass
// Three lanes and a ghost: triangle, trapezoid at 4, S-curve, and (faint) trapezoid at 3. Each loco pulls a flat
// wagon with a glass; the water's surface tilts with the profile's acceleration (exaggerated), with a slosh after
// every sudden step. Arrival times appear as each stops.
const LANES: {p: 'tri' | 'trap' | 'scurve' | 'trap3'; name: string; arrive: number; ghost?: boolean}[] = [
  {p: 'tri', name: 'triangle', arrive: PF.tri.arrive_s},
  {p: 'trap', name: 'trapezoid at 4', arrive: PF.trap.arrive_s},
  {p: 'scurve', name: 'S-curve', arrive: PF.scurve.arrive_s},
  {p: 'trap3', name: 'trapezoid at 3', arrive: PF.trap3.arrive_s, ghost: true},
];
const JUMPS: Record<string, [number, number][]> = {
  // the sudden steps of acceleration (cm/s²) and when they happen, from values.json; the ghost trapezoid is capped at 3 cm/s
  tri: [[0, PF.a_max], [PF.tri.arrive_s / 2, -2 * PF.a_max], [PF.tri.arrive_s, PF.a_max]],
  trap: [[0, PF.a_max], [PF.trap.accel_s, -PF.a_max], [PF.trap.accel_s + PF.trap.cruise_s, -PF.a_max], [PF.trap.arrive_s, PF.a_max]],
  trap3: [[0, PF.a_max], [3 / PF.a_max, -PF.a_max], [PF.trap3.arrive_s - 3 / PF.a_max, -PF.a_max], [PF.trap3.arrive_s, PF.a_max]], scurve: [],
};
const KT = 16;   // degrees of tilt per cm/s² (exaggerated)
const tiltAt = (p: string, t: number) => {
  if (p === 'scurve') return -KT * accelAt('scurve', t);
  let th = 0;
  for (const [tj, da] of JUMPS[p]) if (t >= tj) { const u = t - tj; th += -KT * da * (1 - Math.exp(-u / 0.3) * Math.cos(u * 2 * Math.PI / 0.55)); }
  return th;
};
const Glass: React.FC<{tilt: number; slop: number}> = ({tilt, slop}) => {
  const w = 44, h = 64, lvl = 38;
  const dy = Math.tan(tilt * Math.PI / 180) * w / 2;
  return <g>
    <clipPath id="glassclip"><rect x={-w / 2} y={-h} width={w} height={h} /></clipPath>
    <path d={`M ${-w / 2} ${-lvl + dy} L ${w / 2} ${-lvl - dy} L ${w / 2} 0 L ${-w / 2} 0 Z`} fill="#5aa9d6" opacity={0.85} clipPath="url(#glassclip)" />
    <rect x={-w / 2} y={-h} width={w} height={h} fill="none" stroke="#d6e6ef" strokeWidth={3} rx={3} />
    {slop > 0 ? [0, 1, 2, 3].map(k => <circle key={k} cx={w / 2 + 6 + k * 7 * slop} cy={-h + 4 - 18 * Math.sin(slop * Math.PI) + k * 10 * slop * slop} r={4} fill="#5aa9d6" opacity={1 - slop} />) : null}
  </g>;
};
export const S0505: React.FC = () => {
  const S = useS();
  const t = S.on('rises') ? warp(S.f, [[S.at('rises'), 0], [S.at('loses'), PF.trap.arrive_s], [S.at('beats', 60), PF.trap3.arrive_s]]) : 0;
  const LX0 = 620, LX1 = 1600;
  return <>
    <H>The water glass</H>
    <Svg>
      {LANES.map((L, i) => {
        const y = 500 + i * 150;
        const q = profAt(L.p, t);
        const front = LX0 + (q.x / D) * (LX1 - LX0);
        const th = tiltAt(L.p, t);
        const slop = L.p === 'tri' && t > 9 && t < 9.7 ? (t - 9) / 0.7 : 0;
        const done = t >= L.arrive;
        return <g key={i} opacity={L.ghost ? 0.4 : 1}>
          <rect x={150} y={y - 132} width={1720} height={148} rx={10} fill="#1b2620" />
          <Platform x1={LX1 - 40} x2={1850} y={y} s={0.55} />
          <Track x1={160} x2={1860} y={y} s={0.55} />
          <Mark x={LX1} y={y} s={0.55} />
          <text x={170} y={y - 102} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.text}>{L.name}</text>
          {/* the flat wagon with its glass, then the loco */}
          <g transform={`translate(${front - 165 - 130},${y})`}>
            <rect x={0} y={-30} width={124} height={12} fill="#5a4636" />
            {[24, 100].map(wx => <circle key={wx} cx={wx} cy={-9} r={9} fill="#1b1917" stroke="#8f979e" strokeWidth={2} />)}
            <g transform="translate(62,-30)"><Glass tilt={th} slop={slop} /></g>
            <rect x={124} y={-24} width={8} height={4} fill="#222" />
          </g>
          <Loco x={front} y={y} s={0.55} dist={(front - LX0) / 0.55} />
          {done ? <SLabel x={1720} y={y - 60} t={`${L.arrive} s`} s={30} mono c={C.mark} o={clamp01((t - L.arrive) / 0.6)} /> : null}
        </g>;
      })}
      <SLabel x={1700} y={1004} t="tilt exaggerated" s={22} c={C.dim} />
    </Svg>
    <Pane at="s" x={100} y={226} s={26}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.out}}>S-curve</b>: acceleration rises and falls gradually; jerk ≤ {PF.scurve.jerk.toFixed(2)} cm/s³</span></Pane>
    <Pane at="time" x={1120} y={226} s={26}><span style={{whiteSpace: 'nowrap'}}>{PF.scurve.arrive_s} s, top {PF.scurve.top} cm/s</span></Pane>
    <Pane at="dep" x={100} y={290} s={24}><span style={{whiteSpace: 'nowrap'}}>vs triangle {PF.tri.arrive_s} s{S.on('loses') ? ` · trapezoid at 4 cm/s ${PF.trap.arrive_s} s` : ''}{S.on('beats') ? ` · trapezoid at 3 cm/s ${PF.trap3.arrive_s} s` : ''}</span></Pane>
    <Illus x={100} y={980} />
  </>;
};

// ================================================================ S0506 The timetable board
// The S-curve's velocity chart, flat on screen, is corner-pinned onto the departure board over the platform. R1
// leaves, and a dot runs along the curve on the board in time with it.
const TB = {x: 160, y: 300, w: 1600, h: 460};
const BOARD = {tl: [160, 330], tr: [1200, 300], br: [1208, 664], bl: [168, 694]};
const uv = (p: number[]): [number, number] => [(p[0] - TB.x) / TB.w, (p[1] - TB.y) / TB.h];
/** The CSS matrix3d that takes a w × h box onto the quad [tl, tr, br, bl] (box pixels): once the pin has landed, the
 *  board is held there by this plain transform, so cornerPin runs only while it moves. */
const quadMatrix = (w: number, h: number, q: number[][]) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den, hh = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`;
};
export const S0506: React.FC = () => {
  const S = useS();
  const pin = S.on('tt') ? smooth(clamp01(since(S, 'tt') / 40)) : 0;
  const goF = S.at('tt', 50);
  const t = S.f >= goF ? warp(S.f, [[goF, 0], [S.dur - 6, PF.scurve.arrive_s]]) : 0;
  const q = profAt('scurve', t);
  const RY = 960, X0 = 620, X1 = 1820;
  const front = X0 + (q.x / D) * (X1 - X0);
  const xs = scaleLinear().domain([0, 26]).range([120, TB.w - 60]);
  const yv = scaleLinear().domain([0, 7]).range([TB.h - 70, 60]);
  const vPath = d3line<{t: number; v: number}>().x(p => xs(p.t)).y(p => yv(p.v))(PROF.scurve.filter(p => p.t <= 26)) || '';
  const L = (a: [number, number], b: [number, number]) => [lerp(a[0], b[0], pin), lerp(a[1], b[1], pin)] as [number, number];
  const corners = {topLeft: L([0, 0], uv(BOARD.tl)), topRight: L([1, 0], uv(BOARD.tr)), bottomRight: L([1, 1], uv(BOARD.br)), bottomLeft: L([0, 1], uv(BOARD.bl))};
  const hang = S.on('tt') ? ez(S, 'tt', 20, 30) : 0;
  return <>
    <H>The timetable board</H>
    <Svg>
      <rect x={0} y={RY - 110} width={1920} height={150} fill={C.baize} />
      <rect x={0} y={RY + 40} width={1920} height={40} fill={C.wood} /><rect x={0} y={RY + 40} width={1920} height={6} fill={C.woodHi} />
      {/* the canopy over the platform, with the chains the board hangs from */}
      <path d="M 100 272 L 1260 242 L 1260 264 L 100 294 Z" fill="#3f4a44" opacity={hang} />
      <line x1={330} y1={288} x2={330} y2={325} stroke="#8a9096" strokeWidth={3} opacity={hang} />
      <line x1={1050} y1={269} x2={1050} y2={304} stroke="#8a9096" strokeWidth={3} opacity={hang} />
      <Platform x1={80} x2={X0 + 60} y={RY} s={1} />
      <Track x1={-20} x2={1940} y={RY} s={1} />
      <Mark x={X1} y={RY} s={0.9} />
      <Loco x={front} y={RY} s={0.85} dist={(front - X0) / 0.85} />
    </Svg>
    <Fx x={TB.x} y={TB.y} w={TB.w} h={TB.h} effects={pin > 0 && pin < 1 ? [cornerPin(corners)] : []} style={pin >= 1 ? {transform: quadMatrix(TB.w, TB.h, [BOARD.tl, BOARD.tr, BOARD.br, BOARD.bl].map(p => [p[0] - TB.x, p[1] - TB.y])), transformOrigin: '0 0'} : undefined}>
      <svg width={TB.w} height={TB.h} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={0} y={0} width={TB.w} height={TB.h} rx={12} fill="#0d1013" stroke={mix('#3a4046', C.brass, pin)} strokeWidth={6} />
        <text x={40} y={46} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.brass}>DEPARTURES · S-curve to the next platform</text>
        <line x1={120} y1={yv(0)} x2={TB.w - 60} y2={yv(0)} stroke={C.line} strokeWidth={3} />
        <line x1={120} y1={yv(0)} x2={120} y2={60} stroke={C.line} strokeWidth={3} />
        {[0, 3, 6].map(v => <text key={v} x={98} y={yv(v) + 9} textAnchor="end" fontFamily={MONO} fontSize={26} fill={C.dim}>{v}</text>)}
        {[0, 5, 10, 15, 20, 25].map(tt => <text key={tt} x={xs(tt)} y={yv(0) + 42} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.dim}>{tt} s</text>)}
        <text x={130} y={84} fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>speed, cm/s</text>
        <path d={vPath} fill="none" stroke={C.out} strokeWidth={7} strokeLinejoin="round" />
        {t > 0 ? <><line x1={xs(t)} x2={xs(t)} y1={yv(0)} y2={yv(q.v)} stroke={C.lamp} strokeWidth={3} opacity={0.6} /><circle cx={xs(t)} cy={yv(q.v)} r={14} fill={C.lamp} /></> : null}
      </svg>
    </Fx>
    {t > 0 ? <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}><SLabel x={front - 130} y={RY - 210} t={`${q.v.toFixed(1)} cm/s`} s={28} mono c={C.lamp} /></svg> : null}
    <Pane at="speed" x={980} y={130} s={26}><span style={{whiteSpace: 'nowrap'}}>profiles describe <b style={{color: C.out}}>speed</b>, not position: speed follows voltage</span></Pane>
    <Pane at="lib" x={1290} y={440} s={26}><span style={{whiteSpace: 'nowrap'}}>motor control libraries: <i>go from here to there</i></span></Pane>
    <Illus x={1680} y={236} />
  </>;
};
