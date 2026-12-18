// Stopping on the mark (S0401 to S0408): the rocking bang-bang run with its pen trace, the elastic (P), the slope
// revealed, the coal bunker (I), the brake shoe (D), the three streams, three trial lanes and the tuning logbook.
// Every position, duty and term comes from the runs baked into values.json by check/check.py.
import React from 'react';
import {scaleLinear, scaleSymlog} from 'd3-scale';
import {line as d3line} from 'd3-shape';
import rough from 'roughjs';
import {C, FONT, MONO, HAND, H, Svg, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Loco, Track, Platform, Mark, MARK, BufferStop, Gap, GradientPost, LOCO, clamp01, lerp, smooth, mix} from '../rail';
import {Controller, Dial} from '../parts';
import {Pane, Code, ez, li, since, SLabel, warp, pidAt, PID, mm} from '../motifs';
import {Turntable, stepAngle} from './b';

type S_ = ReturnType<typeof useS>;
const FPS = 30;
const G = V.pid.gains, ST = V.pid.stats, PL = V.pid.plant;
const DT = 1 / PL.samples_per_s;

// ================================================================ S0401 Rocking at the platform
// Left: the turntable takes 100 steps with no sensor and lands on its mark. Right: R1 runs flat out to the mark, the
// power drops, and it coasts on; reversed, it coasts on the other way. A pen on a drum below draws the zigzag.
type BQ = {t: number; x: number; duty: number};
const BANG = V.bang.curve as BQ[];
const bangAt = (t: number) => {
  const dt = BANG[1].t - BANG[0].t, u = Math.max(0, Math.min(BANG.length - 1.0001, t / dt)), i = Math.floor(u), k = u - i;
  return {x: lerp(BANG[i].x, BANG[i + 1].x, k), duty: k < 0.5 ? BANG[i].duty : BANG[i + 1].duty};
};
export const S0401: React.FC = () => {
  const S = useS();
  // the turntable: 100 steps of 1.8 degrees between {ff} and {fb}
  const f0 = S.at('ff', 6), dt = (S.at('fb') - f0 - 24) / 100;
  const st = stepAngle(S.f, f0, 100, dt, V.stepper.deg_per_step);
  // the run, retimed so the stops land on the words
  const tm = S.on('go') ? warp(S.f, [[S.at('go'), 0], [S.at('coast'), 3.6], [S.at('back'), 4.0], [S.at('cradle'), 7.6], [S.dur - 10, 11.6]]) : 0;
  const q = bangAt(tm);
  const RY = 580, X0 = 820, KX = 4.2;
  const X = (mm_: number) => X0 + mm_ * KX;
  const MKX = X(V.pid.plant.mark_mm);
  const front = X(q.x);
  const duty = S.on('go') ? q.duty : 0;
  const PY = 632, PS = 15;                                   // paper top and its px per model second
  const trace: [number, number][] = [];
  if (S.on('go')) for (let t = 0; t <= tm; t += 0.05) trace.push([X(bangAt(t).x), PY + (tm - t) * PS]);
  if (S.on('go')) trace.push([front, PY]);
  return <>
    <H>Rocking at the platform</H>
    <Svg>
      {/* feed-forward: the turntable, no sensor; its target notch at 180 degrees */}
      <Turntable x={260} y={640} r={100} a={st.a} lamps={S.f < f0 ? -1 : (st.k - 1) % 4} />
      <path d="M 158 622 A 106 106 0 0 0 158 658" fill="none" stroke={C.brass} strokeWidth={9} />
      <SLabel x={260} y={920} t={`${st.k} steps`} s={28} mono c={C.mark} o={S.on('ff') ? 1 : 0} />
      <SLabel x={260} y={372} t="no sensor" s={24} c={C.dim} />
      {/* feedback: R1, the platform and the mark */}
      <rect x={560} y={RY - 120} width={1400} height={160} fill={C.baize} />
      <Platform x1={MKX - 240} x2={MKX + 280} y={RY} s={1} />
      <Track x1={560} x2={1940} y={RY} s={1} />
      <Mark x={MKX} y={RY} s={1} />
      <Loco x={front} y={RY} s={1} dist={(front - X0)} />
      {S.on('fb') ? <Gap x1={front} x2={MKX} y={RY - 232} label={mm(Math.abs(q.x - V.pid.plant.mark_mm))} o={ez(S, 'fb', 12)} /> : null}
      {/* the drum: the pen rides with R1's buffers and the paper runs down with time */}
      <rect x={760} y={PY - 6} width={940} height={196} rx={8} fill="#e9e3d3" />
      {Array.from({length: 9}, (_, i) => { const y = PY + ((i * 26 + tm * PS) % 234); return y < PY + 186 ? <line key={i} x1={764} x2={1696} y1={y} y2={y} stroke="#cfc6b0" strokeWidth={1.5} /> : null; })}
      <line x1={MKX} y1={PY - 6} x2={MKX} y2={PY + 188} stroke="#9a8f78" strokeWidth={2} strokeDasharray="6 6" />
      {trace.length > 1 ? <path d={'M ' + trace.filter(p => p[1] <= PY + 186).map(p => p.join(' ')).join(' L ')} fill="none" stroke="#2b2a33" strokeWidth={3} strokeLinejoin="round" /> : null}
      <path d={`M ${front} ${PY - 2} l -9 -16 h 18 z`} fill={C.red} />
    </Svg>
    <Pane at="ff" x={60} y={236} s={26}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.brass}}>feed-forward</b> (open loop): trust the model</span></Pane>
    <Pane at="fb" x={760} y={236} s={26}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.out}}>feedback</b> (closed loop): measure and correct</span></Pane>
    <Pane at="coast" x={760} y={852} s={26}><span style={{whiteSpace: 'nowrap'}}>go, stop at the mark: <b style={{color: C.mark}}>{V.bang.coast_mm} mm past</b>{S.on('back') ? <> · back: <b style={{color: C.mark}}>{V.bang.back_past_mm} mm past</b></> : null}</span></Pane>
    <Controller duty={duty} />
    <Illus x={760} y={972} />
  </>;
};

// ================================================================ the platform on the slope (S0402 to S0405)
// World units: K px per model mm along the track; the mark at MX. The whole line can be tilted about the mark (the
// slope is exaggerated to TILT degrees so it can be seen). The level table edge only appears once the slope is shown.
const K = 7, MX = 1120, RY = 760, LS = 1.2, TILT = 4;
const wx = (mm_: number) => MX + (mm_ - PL.mark_mm) * K;
const Elastic: React.FC<{x: number; o?: number}> = ({x, o = 1}) => {
  const e = PL.mark_mm - x;
  const a: [number, number] = [MX, RY - 92 * LS], b: [number, number] = [wx(x) + LOCO.coupling[0] * LS, RY + LOCO.coupling[1] * LS];
  const w = 2.5 + 11 * Math.min(1, Math.abs(e) / 100);
  const sag = Math.max(0, 14 - Math.abs(e) * 1.4);
  const m: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag];
  return <g opacity={o}>
    <path d={`M ${a[0]} ${a[1]} Q ${m[0]} ${m[1]} ${b[0]} ${b[1]}`} fill="none" stroke="#8f3a28" strokeWidth={w + 3} strokeLinecap="round" />
    <path d={`M ${a[0]} ${a[1]} Q ${m[0]} ${m[1]} ${b[0]} ${b[1]}`} fill="none" stroke="#d4683f" strokeWidth={w} strokeLinecap="round" />
    <circle cx={a[0]} cy={a[1]} r={5} fill="#555" /><circle cx={b[0]} cy={b[1]} r={5} fill="#555" />
  </g>;
};
const SlopeWorld: React.FC<{tilt: number; x: number; band?: number; gap?: string; gapO?: number; post?: number; loco?: React.ReactNode; locoO?: number; children?: React.ReactNode}> =
  ({tilt, x, band = 0, gap, gapO = 1, post = 0, loco, locoO = 1, children}) => (
    <g transform={`rotate(${-tilt}, ${MX}, ${RY})`}>
      <rect x={-260} y={RY + 4} width={2440} height={300} fill="#2a4234" />
      <rect x={-260} y={RY + 4} width={2440} height={14} fill="#3a5a47" />
      <Platform x1={wx(70)} x2={wx(126)} y={RY} s={LS} />
      <Track x1={-260} x2={wx(PL.buffer_mm) + 60} y={RY} s={LS} />
      <Mark x={MX} y={RY} s={LS} />
      <BufferStop x={wx(PL.buffer_mm)} y={RY} s={LS} />
      {post > 0 ? <g opacity={post} transform={`rotate(${tilt}, ${wx(138)}, ${RY})`}><GradientPost x={wx(138)} y={RY - 4} s={0.95} word="uphill" slope={14} /></g> : null}
      {children}
      <Loco x={wx(x)} y={RY} s={LS} dist={(x * K) / LS} o={locoO}>{loco}</Loco>
      {band > 0 ? <Elastic x={x} o={band} /> : null}
      {gap ? <Gap x1={wx(x)} x2={MX} y={RY + 46} label={gap} o={gapO} above={false} /> : null}
    </g>
  );
const TableEdge: React.FC<{o: number}> = ({o}) => o > 0 ? (
  <g opacity={o}>
    <rect x={0} y={880} width={1920} height={40} fill={C.baize} />
    <rect x={0} y={918} width={1920} height={50} fill={C.wood} /><rect x={0} y={918} width={1920} height={6} fill={C.woodHi} />
    <line x1={0} y1={880} x2={1920} y2={880} stroke={C.baizeHi} strokeWidth={2} opacity={0.6} />
  </g>
) : null;

// ================================================================ S0402 The elastic
export const S0402: React.FC = () => {
  const S = useS();
  const tm = S.on('start') ? warp(S.f, [[S.at('start'), 0], [S.at('over'), 1.45], [S.at('odd'), 4.0], [S.dur, 8.0]]) : 0;
  const q = pidAt('P', tm);
  const x = S.on('start') ? q.x : 0;
  const duty = S.on('start') ? q.duty : 0;
  const back = tm > 2.0;                                       // after the overshoot it comes back: the answer waits for the pause
  const gap = back ? '? mm' : mm(PL.mark_mm - x);
  return <>
    <H>The elastic</H>
    <Svg>
      <SlopeWorld tilt={0} x={x} band={S.on('err') ? ez(S, 'err', 16) : 0} gap={S.on('err') ? gap : undefined} gapO={ez(S, 'err', 16)} />
      {S.on('over') ? <SLabel x={MX + 200} y={RY - 250} t={`overshoot ${ST.P.overshoot_mm} mm`} s={28} c={C.red} o={ez(S, 'over', 12)} /> : null}
    </Svg>
    <Pane at="err" x={100} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.mark}}>error</b> = set point − position</span></Pane>
    <Code at="prop" x={100} y={300} s={26} lines={[{t: 'error = goalPosition - currentPosition;'}, {t: 'PID.proportionalTerm = PID.proportionalConstant * error;', bar: C.P}]} />
    <Pane at="far" x={1100} y={236} s={26}><span style={{whiteSpace: 'nowrap'}}><i style={{color: C.brass}}>for example</i>: {G.P.Kp / 2}% per mm, 100 mm away → full power</span></Pane>
    <Controller duty={duty} />
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0403 Pause: held on the slope
export const S0403: React.FC = () => {
  const S = useS();
  const tilt = S.on('slope') ? TILT * smooth(clamp01(since(S, 'slope') / 36)) : 0;
  const xr = pidAt('P', 8).x;                                 // where S0402 left it: resting short (the label keeps it a question)
  return <>
    <H>Held on the slope</H>
    <Svg>
      <SlopeWorld tilt={tilt} x={xr} band={1} gap="? mm" post={S.on('slope') ? ez(S, 'slope', 20, 24) : 0} />
      <TableEdge o={S.on('slope') ? ez(S, 'slope', 24) : 0} />
      {S.on('slope') ? <SLabel x={420} y={1000} t="slope exaggerated" s={22} c={C.dim} o={ez(S, 'slope', 16, 30)} /> : null}
    </Svg>
    <Pane at="ten" x={100} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}>on this slope: <b style={{color: C.I}}>{PL.hold_pct}%</b> just to stand still</span></Pane>
    <Pane at="two" x={100} y={306} s={28}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.P}}>proportional</b>: {G.P.Kp / 2}% per mm of error</span></Pane>
    <Pane at="where" x={100} y={376} s={30} c={C.amber}><span style={{whiteSpace: 'nowrap'}}>where does it stop?</span></Pane>
    <Controller duty={pidAt('P', 8).duty} />
    <Ring x={1700} y={500} r={62} />
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0404 Answer: five short, and the integral
// The P run's resting gap is read out, then the run restarts with the integral on. A hopper riding above the bunker
// drops a lump for every sample of positive error; the heap is the integral term. Negative error takes lumps out.
const PIc = PID.PI;
export const S0404: React.FC = () => {
  const S = useS();
  const xr = pidAt('P', 8).x;
  const restart = S.on('int');
  const fade = restart ? (S.on('int', 12) ? ez(S, 'int', 12, 12) : 1 - li(S, 'int', 12)) : 1;
  const tm = S.on('longer') ? warp(S.f, [[S.at('longer'), 0], [S.at('reach'), 1.03], [S.at('over'), 1.5], [S.at('mom'), 3.4], [S.dur, 6.0]]) : 0;
  const q = pidAt('PI', tm);
  const x = !restart ? xr : S.on('int', 12) ? q.x : xr;
  const duty = !restart ? pidAt('P', 8).duty : S.on('longer') ? q.duty : 0;
  // the heap: integral term (0..~19 here) as height above the bunker top, in loco units
  const I = S.on('longer') ? q.I : 0;
  const heap = 70 * I / 20;
  const lumps: React.ReactNode[] = [];
  if (S.on('longer')) {
    const i1 = Math.floor(tm / DT), i0 = Math.max(0, i1 - 14);
    for (let i = i0; i <= i1; i++) {
      const ts = i * DT, age = (tm - ts) / 0.14;             // a lump takes 0.14 model s to fall
      if (age < 0 || age > 1) continue;
      const e = pidAt('PI', ts).e;
      if (Math.abs(e) < 0.05) continue;
      const jx = ((i * 37) % 13) - 6;
      if (e > 0) lumps.push(<rect key={i} x={-275 + jx} y={lerp(-210, -132 - heap, age) - 4} width={8} height={7} rx={2} fill={C.coal} stroke="#555" strokeWidth={1} />);
      else lumps.push(<rect key={i} x={-275 + jx + age * 30} y={-132 - heap - age * 90} width={8} height={7} rx={2} fill={C.coal} stroke="#555" strokeWidth={1} opacity={1 - age} />);
    }
  }
  const hopper = S.on('int') ? ez(S, 'int', 16, 14) : 0;
  const locoKids = <g>
    {heap > 0.5 ? <path d={`M -287 -132 Q -273 ${-132 - heap * 2} -259 -132 Z`} fill={C.coal} /> : null}
    {hopper > 0 ? <g opacity={hopper}>
      <line x1={-300} y1={-290} x2={-300} y2={-222} stroke="#6b7178" strokeWidth={3} /><line x1={-246} y1={-290} x2={-246} y2={-222} stroke="#6b7178" strokeWidth={3} />
      <path d="M -312 -260 L -234 -260 L -262 -218 L -284 -218 Z" fill="#3a3f45" stroke="#22262a" strokeWidth={2} />
      <path d="M -306 -260 q 12 -14 24 -4 q 12 -12 26 0 z" fill={C.coal} />
    </g> : null}
    {lumps}
  </g>;
  const ov = S.on('over') ? ez(S, 'over', 12) : 0;
  return <>
    <H>Five short, and the integral</H>
    <Svg>
      <SlopeWorld tilt={TILT} x={x} band={1} gap={!restart ? mm(PL.mark_mm - xr) : mm(PL.mark_mm - x)} post={1} loco={locoKids} locoO={fade} />
      <TableEdge o={1} />
      {ov > 0 ? <SLabel x={MX + 210} y={RY - 300} t={`overshoot ${ST.PI.overshoot_mm} mm`} s={28} c={C.red} o={ov} /> : null}
    </Svg>
    <Pane x={100} y={236} s={28}><span style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>{G.P.Kp / 2}% × <b style={{color: C.mark}}>{Math.round(PL.mark_mm - xr)} mm</b> = {PL.hold_pct}%{S.on('sse') ? <span style={{fontFamily: FONT}}>: <b style={{color: C.brass}}>steady-state error</b></span> : null}</span></Pane>
    <Code at="int" x={100} y={306} s={26} lines={[{t: 'PID.integralSum += error;', bar: C.I}, {t: 'PID.integralTerm = PID.integralConstant * PID.integralSum;', bar: C.I}]} />
    <Pane at="over" x={1180} y={236} s={26}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.P}}>P</b> + <b style={{color: C.I}}>I</b>: reaches the mark, overshoot {ST.PI.overshoot_mm} mm</span></Pane>
    <Controller duty={duty} />
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0405 The brake shoe
// The full P-I-D run. A shoe over the leading wheel presses with the derivative term (it only ever brakes here);
// a stopwatch stops when the gap first stays under 1 mm.
export const S0405: React.FC = () => {
  const S = useS();
  const tm = S.on('shrink') ? warp(S.f, [[S.at('shrink'), 0], [S.at('bal'), 1.2], [S.at('over'), 2.6], [S.at('within'), 3.6], [S.dur, 6.0]]) : 0;
  const q = pidAt('PID', tm);
  const x = q.x;
  const press = clamp01(-q.D / 160);
  const wheelX = LOCO.wheel[2], wr = LOCO.wr;
  const sparks = press > 0.45 ? Array.from({length: 4}, (_, k) => {
    const a = ((S.f * 7 + k * 53) % 60) / 60;
    return <line key={k} x1={wheelX + wr + 4} y1={-wr + 6} x2={wheelX + wr + 4 + 8 + a * 22} y2={-wr + 6 + (k - 1.5) * 8 * a} stroke="#ffcf6a" strokeWidth={2} opacity={(press - 0.45) * 1.6 * (1 - a)} />;
  }) : null;
  const gapU = 9 * (1 - press);                             // the shoe's gap to the tyre, loco units
  const shoe = <g>
    <line x1={wheelX + wr + 26} y1={-60} x2={wheelX + wr + 8 + gapU} y2={-wr - 10} stroke="#8a9096" strokeWidth={5} strokeLinecap="round" />
    <circle cx={wheelX + wr + 26} cy={-60} r={4} fill="#8a9096" />
    {press > 0.05 ? <ellipse cx={wheelX + wr + 4 + gapU} cy={-wr} rx={14} ry={26} fill="#ff8a3a" opacity={0.35 * press} /> : null}
    <path d={`M ${wheelX + wr + 2 + gapU} ${-wr - 22} q 10 22 0 44 l 10 0 q 10 -22 0 -44 z`} fill={mix('#5a6068', '#ff7a2e', press)} stroke="#1a1c1f" strokeWidth={2} />
    {sparks}
  </g>;
  // where the shoe lands on screen (world point, tilted about the mark), for its label
  const sp = (() => { const px = wx(x) + (wheelX + wr + 8) * LS, py = RY - wr * LS, a = -TILT * Math.PI / 180;
    return [MX + (px - MX) * Math.cos(a) - (py - RY) * Math.sin(a), RY + (px - MX) * Math.sin(a) + (py - RY) * Math.cos(a)]; })();
  const shoeLbl = S.on('brake') && !S.on('save') ? ez(S, 'brake', 12) * (1 - li(S, 'save', 10, -10)) : 0;
  const within = V.pid.stats.PID.within_1mm_s;
  const clock = Math.min(tm, within);
  const stopped = tm >= within;
  const slow = S.on('shrink') && tm < 3.0;
  return <>
    <H>The brake shoe</H>
    <Svg>
      <SlopeWorld tilt={TILT} x={x} band={0} gap={mm(PL.mark_mm - x)} post={1} loco={shoe} />
      <TableEdge o={1} />
      {/* the stopwatch beside the platform */}
      <g transform="translate(1660,400)">
        <rect x={-14} y={-104} width={28} height={20} rx={4} fill="#9aa1a8" />
        <circle r={86} fill="#22262a" stroke="#9aa1a8" strokeWidth={6} />
        <circle r={74} fill="#efe9da" />
        {Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return <line key={i} x1={Math.sin(a) * 62} y1={-Math.cos(a) * 62} x2={Math.sin(a) * 70} y2={-Math.cos(a) * 70} stroke="#2a2a2e" strokeWidth={2.5} />; })}
        <line x1={0} y1={0} x2={Math.sin(clock / 5 * 2 * Math.PI) * 60} y2={-Math.cos(clock / 5 * 2 * Math.PI) * 60} stroke="#c4302b" strokeWidth={4} strokeLinecap="round" />
        <circle r={6} fill="#2a2a2e" />
        <rect x={-70} y={100} width={140} height={46} rx={8} fill="rgba(12,14,17,0.9)" stroke={rgba(stopped ? C.mark : C.dim, 0.6)} strokeWidth={2} />
        <text x={0} y={134} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={stopped ? C.mark : C.dim}>{clock.toFixed(1)} s</text>
      </g>
      {shoeLbl > 0 ? <g opacity={shoeLbl}><line x1={sp[0]} y1={sp[1] - 30} x2={sp[0] + 40} y2={sp[1] - 290} stroke={C.dim} strokeWidth={2} /><SLabel x={sp[0] + 40} y={sp[1] - 300} t="brake shoe: the D term" s={26} c={C.D} /></g> : null}
      {slow ? <SLabel x={1660} y={590} t="slowed down" s={24} c={C.dim} /> : null}
      {S.on('over') ? <SLabel x={MX - 40} y={RY - 330} t={`overshoot ${ST.PID.overshoot_mm} mm`} s={28} c={C.mark} o={ez(S, 'over', 12)} /> : null}
    </Svg>
    <Code at="deriv" x={100} y={236} s={26} lines={[{t: 'PID.derivativeTerm = PID.derivativeConstant * (error - previousError);', bar: C.D}, {t: 'previousError = error;', bar: C.D, tag: 'added', at: 'save'}]} />
    <Pane at="over" x={100} y={370} s={26}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.P}}>P</b> + <b style={{color: C.I}}>I</b> + <b style={{color: C.D}}>D</b>: overshoot {ST.PID.overshoot_mm} mm{S.on('within') ? <> · within 1 mm in <b style={{color: C.mark}}>{within.toFixed(1)} s</b></> : null}</span></Pane>
    <Controller duty={q.duty} />
    <Illus x={100} y={972} />
  </>;
};

// ================================================================ S0406 Three streams
// The P-I-D run on one time axis: P, I and D drawn with d3.line on a symlog scale (so the small integral can be seen
// beside the big early terms), the teal output on top. A cursor sweeps; the output pours into R2's knob.
const CH = {x0: 200, x1: 1420, y0: 330, y1: 820, T: 8};
export const S0406: React.FC = () => {
  const S = useS();
  const run = PID.PID;
  const tm = S.on('watch') ? warp(S.f, [[S.at('watch'), 0], [S.at('clip'), 0.3], [S.at('d'), 0.6], [S.at('gone'), 2.3], [S.at('i'), 3.6], [S.dur - 20, CH.T]]) : 0;
  const xs = scaleLinear().domain([0, CH.T]).range([CH.x0, CH.x1]);
  const ys = scaleSymlog().constant(10).domain([-200, 400]).range([CH.y1, CH.y0]);
  const upto = run.filter(q => q.t <= tm + 1e-9);
  const mk = (key: 'P' | 'I' | 'D' | 'out') => d3line<typeof run[number]>().x(q => xs(q.t)).y(q => ys(key === 'out' ? Math.min(200, q.out) : q[key]))(upto) || '';
  const q = pidAt('PID', tm);
  const cx = xs(tm);
  const axes = ez(S, 't0', 16);
  const ticks = [-100, -10, 0, 10, 100, 400];
  const knob: [number, number] = [1646, 928];
  const pour = S.on('watch') ? ez(S, 'watch', 14) : 0;
  const yo = ys(Math.min(200, q.out));
  const end = S.on('i') ? ez(S, 'i', 16) : 0;
  return <>
    <H>Three streams</H>
    <Svg>
      <g opacity={axes}>
        <line x1={CH.x0} y1={ys(0)} x2={CH.x1} y2={ys(0)} stroke={C.line} strokeWidth={2.5} />
        <line x1={CH.x0} y1={CH.y0} x2={CH.x0} y2={CH.y1} stroke={C.line} strokeWidth={2.5} />
        {ticks.map(v => <g key={v}><line x1={CH.x0 - 8} x2={CH.x0} y1={ys(v)} y2={ys(v)} stroke={C.line} strokeWidth={2} />
          <text x={CH.x0 - 14} y={ys(v) + 8} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.dim}>{v}</text></g>)}
        {[0, 2, 4, 6, 8].map(t => <text key={t} x={xs(t)} y={CH.y1 + 40} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>{t} s</text>)}
        <line x1={CH.x0} x2={CH.x1} y1={ys(200)} y2={ys(200)} stroke={rgba(C.out, 0.5)} strokeWidth={2} strokeDasharray="8 8" />
        <text x={CH.x1 - 14} y={ys(200) - 12} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.out}>full power</text>
      </g>
      {/* the streams */}
      <path d={mk('P')} fill="none" stroke={C.P} strokeWidth={6} strokeLinejoin="round" />
      <path d={mk('I')} fill="none" stroke={C.I} strokeWidth={6} strokeLinejoin="round" />
      <path d={mk('D')} fill="none" stroke={C.D} strokeWidth={6} strokeLinejoin="round" />
      <path d={mk('out')} fill="none" stroke={C.out} strokeWidth={9} strokeLinejoin="round" opacity={0.9} />
      {/* the cursor, and the teal output pouring into the knob */}
      {S.on('watch') ? <g>
        <line x1={cx} x2={cx} y1={CH.y0 - 10} y2={CH.y1} stroke={C.text} strokeWidth={2} opacity={0.6} />
        <path d={`M ${cx} ${yo} V ${CH.y1 + 66} H ${knob[0] - 70} Q ${knob[0]} ${CH.y1 + 66} ${knob[0]} ${knob[1] - 60}`} fill="none" stroke={C.out} strokeWidth={7} opacity={0.35 * pour} strokeLinejoin="round" />
        <path d={`M ${cx} ${yo} V ${CH.y1 + 66} H ${knob[0] - 70} Q ${knob[0]} ${CH.y1 + 66} ${knob[0]} ${knob[1] - 60}`} fill="none" stroke={C.out} strokeWidth={7} opacity={0.9 * pour} strokeDasharray="18 14" strokeDashoffset={-S.f * 3 * Math.max(0.15, Math.abs(q.duty) / 100)} strokeLinejoin="round" />
        <circle cx={cx} cy={yo} r={9} fill={C.out} />
        {[['P', q.P, C.P], ['I', q.I, C.I], ['D', q.D, C.D]].map(([k, v, c]) => <circle key={k as string} cx={cx} cy={ys(v as number)} r={7} fill={c as string} />)}
      </g> : null}
      {/* legend */}
      {([['P', C.P, 'proportional'], ['I', C.I, 'integral'], ['D', C.D, 'derivative'], ['out', C.out, 'output']] as const).map(([k, c, t], i) =>
        <g key={k} transform={`translate(${1460},${360 + i * 46})`} opacity={axes}><rect x={0} y={-14} width={34} height={8} rx={4} fill={c} /><text x={46} y={-2} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.text}>{t}</text></g>)}
      {end > 0 ? <SLabel x={cx - 100} y={ys(q.I) - 30} t={`${Math.round(q.out)} → ${Math.round(q.duty)}%`} s={28} mono c={C.I} o={end} /> : null}
    </Svg>
    <Pane at="out" x={100} y={236} s={28}><span style={{whiteSpace: 'nowrap'}}><b style={{color: C.out}}>output</b> = P + I + D{S.on('half') ? <> · <b style={{color: C.out}}>duty</b> = output ÷ 2</> : null}</span></Pane>
    <Pane at="i" x={260} y={900} s={26}><span style={{whiteSpace: 'nowrap'}}>at rest: <b style={{color: C.P}}>P</b> ≈ 0, <b style={{color: C.D}}>D</b> ≈ 0, <b style={{color: C.I}}>I</b> ≈ 20 → {Math.round(q.duty)}%</span></Pane>
    <Controller duty={S.on('watch') ? q.duty : 0} glow={pour} />
    <Illus x={1460} y={560} />
  </>;
};

// ================================================================ S0407 Three trial runs
// Three short test lanes, the same start (100 mm out) and the same loco; each starts on its own words. Top: too much
// proportional, with a tally of crossings. Middle: too much integral, held where it stops a hair from the buffers.
// Bottom: the good loop with jitter on the reading; the D needle, raw and then averaged over 4.
const LK = 8, LX0 = 420, LSc = 0.7;
const lx = (mm_: number) => LX0 + mm_ * LK;
const crossings = (run: 'tooP', t: number) => { const c = PID[run]; let n = 0; for (let i = 1; i < c.length && c[i].t <= t; i++) if ((c[i - 1].x - 100) * (c[i].x - 100) < 0) n++; return n; };
const TOOI_PEAK = PID.tooI.reduce((b, q) => q.x > b.x ? q : b, PID.tooI[0]);
type NQ = {t: number; x: number; m: number; d: number};
const NOISE = V.noise.curves as {raw: NQ[]; avg4: NQ[]};
const noiseAt = (k: 'raw' | 'avg4', t: number) => NOISE[k][Math.max(0, Math.min(NOISE[k].length - 1, Math.round(t / (NOISE[k][1].t - NOISE[k][0].t))))];
const Lane: React.FC<{y: number; x: number; caption: React.ReactNode; dim?: number; limit?: number; children?: React.ReactNode}> = ({y, x, caption, dim = 0, limit = 0, children}) => (
  <g opacity={1 - 0.55 * dim}>
    <rect x={160} y={y - 168} width={1640} height={228} rx={14} fill="#1b2620" stroke="#2c3a31" strokeWidth={2} />
    <rect x={170} y={y + 2} width={1620} height={12} fill="#2a4234" />
    <Track x1={180} x2={lx(150) + 40} y={y} s={LSc} />
    <Mark x={lx(100)} y={y} s={LSc} />
    <BufferStop x={lx(150)} y={y} s={LSc} limit={limit} />
    <Loco x={lx(x)} y={y} s={LSc} dist={x * LK / LSc} />
    <foreignObject x={180} y={y + 16} width={1300} height={40}><div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{caption}</div></foreignObject>
    {children}
  </g>
);
export const S0407: React.FC = () => {
  const S = useS();
  const tP = S.on('p') ? warp(S.f, [[S.at('p'), 0], [S.at('eight'), 4.6], [S.at('i'), 6.0]]) : 0;
  const tI = S.on('i') ? warp(S.f, [[S.at('i'), 0], [S.at('buf'), TOOI_PEAK.t]]) : 0;
  const atPeak = S.on('buf');
  const tN = S.on('noise') ? Math.min(12, (S.f - S.at('noise')) / FPS) : 0;
  const avg = S.on('avg');
  const nq = noiseAt(avg ? 'avg4' : 'raw', tN);
  const xP = pidAt('tooP', tP).x, xI = atPeak ? PL.mark_mm + ST.tooI.overshoot_mm : pidAt('tooI', tI).x, xN = S.on('noise') ? nq.x : 0;
  const n8 = crossings('tooP', tP);
  const focus = S.on('limit') ? 1 : S.on('noise') ? 2 : S.on('i') ? 1 : S.on('p') ? 0 : -1;
  const lim = S.on('buf') ? ez(S, 'buf', 14, 10) : 0;
  const gapI = PL.buffer_mm - PL.mark_mm - ST.tooI.overshoot_mm;   // 0.6 mm (the 50 ms samples miss the exact peak)
  return <>
    <H>Three trial runs</H>
    <Svg>
      <Lane y={378} x={xP} dim={focus >= 0 && focus !== 0 ? 1 : 0} caption={<span>too much <b style={{color: C.P}}>proportional</b>{S.on('eight') ? `: crosses the mark ${ST.tooP.crossings} times` : ''}</span>}>
        <SLabel x={1700} y={262} t={`${n8} crossings`} s={28} mono c={C.P} o={S.on('p') ? 1 : 0} />
      </Lane>
      <Lane y={624} x={xI} dim={focus >= 0 && focus !== 1 ? 1 : 0} limit={lim} caption={<span>too much <b style={{color: C.I}}>integral</b>{S.on('buf') ? `: ${ST.tooI.overshoot_mm} mm past, ${gapI.toFixed(1)} mm from the buffers` : ''}</span>}>
        {S.on('limit') ? <SLabel x={lx(150) - 30} y={512} t="limit switch" s={26} c={C.out} o={ez(S, 'limit', 12)} /> : null}
      </Lane>
      <Lane y={870} x={xN} dim={focus >= 0 && focus !== 2 ? 1 : 0} caption={<span>noise ±{V.noise.noise_mm} mm{S.on('leap') ? <>: <b style={{color: C.D}}>derivative</b> swings {V.noise.d_swing_raw_pct}%</> : null}{avg ? <> → averaged over 4: {V.noise.d_swing_avg4_pct}%</> : null}</span>}>
        {S.on('noise') ? <g transform="translate(1728,796)">
          <Dial x={0} y={0} r={58} v={nq.d} lo={-80} hi={80} ticks={[-80, 0, 80]} labels={false} unit="D" color={C.D} />
        </g> : null}
        {avg ? <g opacity={ez(S, 'avg', 12)}><rect x={1490} y={760} width={96} height={66} rx={8} fill="#22262a" stroke={C.D} strokeWidth={2} /><text x={1538} y={788} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill={C.text}>average</text><text x={1538} y={814} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill={C.text}>of 4</text></g> : null}
      </Lane>
    </Svg>
    <Illus x={1560} y={972} />
  </>;
};

// ================================================================ S0408 The tuning logbook (Rough.js)
// A logbook open on the table edge. Entries sketch themselves: gains, a tiny curve from the matching run, a verdict.
const gen = rough.generator();
const Rough: React.FC<{d: any; t?: number}> = ({d, t = 1}) => <>{gen.toPaths(d).map((p, i) =>
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />)}</>;
const INK = '#2a2b3a';
const ENTRIES: {g: string; v: string; run: 'tooP' | 'P' | 'PD' | 'PID'; at: string; cross?: boolean; tick?: boolean}[] = [
  {g: `Kp ${G.tooP.Kp}`, v: 'rings.', run: 'tooP', at: 'tuning', cross: true},
  {g: `Kp ${G.P.Kp}`, v: `${ST.P.final_error_mm.toFixed(0)} mm short.`, run: 'P', at: 'p'},
  {g: `Kp ${G.PD.Kp}, Kd ${G.PD.Kd}`, v: `still ${ST.PD.final_error_mm.toFixed(0)} mm short.`, run: 'PD', at: 'd'},
  {g: `Kp ${G.PID.Kp}, Ki ${G.PID.Ki}, Kd ${G.PID.Kd}`, v: 'on the mark.', run: 'PID', at: 'i', tick: true},
];
const BOOK = {x: 120, y: 250, w: 1160, h: 690};
const DATES = ['3 Mar', '5 Mar', '8 Mar', '11 Mar', '14 Mar', '17 Mar', '20 Mar', '24 Mar'];
export const S0408: React.FC = () => {
  const S = useS();
  const page = ez(S, 't0', 18);
  const rows = ENTRIES.map((e, i) => ({...e, y: BOOK.y + 130 + i * 136}));
  const curve = (run: 'tooP' | 'P' | 'PD' | 'PID', x0: number, y0: number) => PID[run].filter((_, k) => k % 2 === 0 && PID[run][k].t <= 6).map(q => [x0 + q.t * 34, y0 - (q.x / 120) * 70] as [number, number]);
  const dateIdx = S.on('longer') ? Math.min(DATES.length - 1, Math.floor(since(S, 'longer') / 6)) : 0;
  const under = S.on('longer') ? clamp01(since(S, 'longer', 10) / 24) : 0;
  const under2 = S.on('longer') ? clamp01(since(S, 'longer', 34) / 24) : 0;
  return <>
    <H>The tuning logbook</H>
    <Svg>
      <g opacity={page}>
        {/* the book lies open on the table edge */}
        <rect x={BOOK.x - 30} y={BOOK.y + BOOK.h - 10} width={BOOK.w + 60} height={60} fill={C.wood} /><rect x={BOOK.x - 30} y={BOOK.y + BOOK.h - 10} width={BOOK.w + 60} height={6} fill={C.woodHi} />
        <rect x={BOOK.x} y={BOOK.y} width={BOOK.w} height={BOOK.h} rx={10} fill="#efe7d2" />
        {Array.from({length: 13}, (_, i) => <line key={i} x1={BOOK.x + 30} x2={BOOK.x + BOOK.w - 30} y1={BOOK.y + 92 + i * 46} y2={BOOK.y + 92 + i * 46} stroke="#c9d6e3" strokeWidth={1.5} />)}
        <text x={BOOK.x + 40} y={BOOK.y + 60} fontFamily={HAND} fontSize={34} fill={INK}>Tuning: the platform stop</text>
        <text x={BOOK.x + BOOK.w - 40} y={BOOK.y + 60} textAnchor="end" fontFamily={HAND} fontSize={34} fill={INK}>{DATES[dateIdx]}</text>
      </g>
      {rows.map((e, i) => {
        if (!S.on(e.at)) return null;
        const w = clamp01(since(S, e.at) / 26), c = clamp01(since(S, e.at, 20) / 24), v = clamp01(since(S, e.at, 40) / 16);
        const chars = Math.floor(e.g.length * w);
        const pts = curve(e.run, BOOK.x + 560, e.y + 10);
        const line = gen.linearPath(pts, {seed: 7 + i, roughness: 0.8, stroke: INK, strokeWidth: 2.5});
        const markLine = gen.line(BOOK.x + 560, e.y + 10 - (100 / 120) * 70, BOOK.x + 560 + 6 * 34, e.y + 10 - (100 / 120) * 70, {seed: 30 + i, roughness: 1, stroke: '#b55', strokeWidth: 1.5});
        const cross = e.cross && S.on(e.at, 70) ? gen.linearPath(Array.from({length: 9}, (_, k) => [BOOK.x + 30 + k * 105, e.y - 20 + (k % 2) * 40] as [number, number]), {seed: 3, roughness: 2.2, stroke: '#9b2b2b', strokeWidth: 4}) : null;
        const tick = e.tick && S.on(e.at, 70) ? gen.linearPath([[BOOK.x + 1060, e.y - 4], [BOOK.x + 1080, e.y + 16], [BOOK.x + 1116, e.y - 34]], {seed: 5, roughness: 1.2, stroke: '#2f7a46', strokeWidth: 5}) : null;
        return <g key={i}>
          <text x={BOOK.x + 40} y={e.y} fontFamily={HAND} fontSize={34} fill={INK}>{e.g.slice(0, chars)}</text>
          <Rough d={markLine} t={c} />
          <Rough d={line} t={c} />
          {v > 0 ? <text x={BOOK.x + 790} y={e.y} fontFamily={HAND} fontSize={34} fill={INK} opacity={v}>{e.v}</text> : null}
          {cross ? <Rough d={cross} t={clamp01(since(S, e.at, 70) / 16)} /> : null}
          {tick ? <Rough d={tick} t={clamp01(since(S, e.at, 70) / 12)} /> : null}
          {e.tick && under > 0 ? <Rough d={gen.line(BOOK.x + 40, e.y + 34, BOOK.x + 1000, e.y + 34, {seed: 11, roughness: 1.1, stroke: INK, strokeWidth: 3})} t={under} /> : null}
          {e.tick && under2 > 0 ? <Rough d={gen.line(BOOK.x + 40, e.y + 46, BOOK.x + 1000, e.y + 46, {seed: 12, roughness: 1.1, stroke: INK, strokeWidth: 3})} t={under2} /> : null}
        </g>;
      })}
      <text x={BOOK.x + BOOK.w - 40} y={BOOK.y + BOOK.h - 24} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#6b6455" opacity={page}>FOR EXAMPLE</text>
    </Svg>
    <Pane at="p" x={1330} y={260} w={520} s={26}>1. <b style={{color: C.P}}>proportional</b> until it's nearly right</Pane>
    <Pane at="d" x={1330} y={350} w={520} s={26}>2. <b style={{color: C.D}}>derivative</b>, to calm the overshoot</Pane>
    <Pane at="i" x={1330} y={440} w={520} s={26}>3. <b style={{color: C.I}}>integral</b>, if you need it, for the last small error</Pane>
    <Pane at="paper" x={1330} y={600} w={520} s={26}>methods on paper: need a deep model of the system</Pane>
    <Illus x={1330} y={972} />
  </>;
};
