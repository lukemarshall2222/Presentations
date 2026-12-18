// "Giving way": only at an await, starving, sleep between, yield_now, cooperative multitasking.
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Lab, Illus, Fx} from '../motifs';
import {TimeChart, chartGeom, Dot, Span} from '../timechart';
import {TimeTerm} from '../timeterm';
import {MORNING, SkyBand, SeaBand, Pier, Angler, Rod, Bell, Float, Line, Rest, Fish, Walker, FlowCard, Pt, lerp, smooth, clamp01, knots, mono, mix, dk, useUid} from '../world';
import {PIER, RODS, restTip, floatAt, rodPose} from './a';
import {SLOW_FN, STARVE_A, STARVE_B, STARVE_R, SLEEP_A, SLEEP_B, SLEEP_R, YIELD_A, YIELD_B, YIELD_R, ONE_MS, parse} from '../code';

// ------------------------------------------------------------------ S0301 Only at an await
export const S0301: React.FC = () => {
  const S = useS();
  const p = MORNING, AS = 0.72, ax = 520;
  const a = (k: string, d = 0) => S.at(k, d);
  const land = smooth(S.lin('lot', 60, 6));          // the fish comes up and over the rail
  const free = smooth(S.lin('lot', 20, 70));         // hands come free
  const turn = S.lin('lot', 10, 92) > 0.5 ? -1 : 1;
  const fight = 1 - land;
  const wob = Math.sin(S.f / 5) * 10 * fight;
  // the rod in hand, bent hard towards the water
  const pose = rodPose(0, 1 - free, ax, 1);
  const tip0: Pt = [pose.t[0] + 40 * fight, pose.t[1] + 70 * fight + wob * 0.5];
  const fishW: Pt = [floatAt(0)[0] - 60, 712], fishD: Pt = [ax + 190, PIER.FEET - 40];
  const fishAt: Pt = [lerp(fishW[0], fishD[0], land), lerp(fishW[1], fishD[1], land) - Math.sin(land * Math.PI) * 240];
  const fig = (q: Pt): Pt => [(q[0] - ax) / AS, (q[1] - PIER.FEET) / AS];
  const hr = free < 1 ? fig(pose.b) : [40, -140] as Pt;
  const hl = free < 1 ? fig([lerp(pose.b[0], pose.t[0], 0.24), lerp(pose.b[1], pose.t[1], 0.24)]) : [-40, -140] as Pt;
  // the other two: bells ring behind the angler's back, then their lines run out and go slack
  const ring = [0, Math.max(S.lin('only', 10, 20) * (1 - S.lin('lot', 20, 70)), 0), S.lin('between', 10) * (1 - S.lin('lot', 20, 70))];
  const runOut = [0, smooth(S.lin('straight', 70)), smooth(S.lin('straight', 70, 14))];
  return (<>
    <Svg>
      <SkyBand p={p} hor={PIER.HOR} />
      <SeaBand p={p} hor={PIER.HOR} t={S.f / 30} seed="o" />
      <Pier p={p} x0={-40} x1={1980} top={PIER.TOP} front={PIER.FRONT} fb={PIER.FB} />
      {[1, 2].map(i => {
        const tip = restTip(i), fl0 = floatAt(i), fl: Pt = [lerp(fl0[0], fl0[0] + 260, runOut[i]), lerp(fl0[1], 640, runOut[i])];
        const slack = S.on('lot', 70);
        const r = ring[i] * (0.6 + 0.4 * Math.abs(Math.sin(S.f / 3)));
        return <g key={i}>
          <Line a={tip} b={fl} sag={slack ? 90 : lerp(40, 4, runOut[i])} o={0.85} />
          {runOut[i] < 0.9 ? <Float x={fl[0]} y={fl[1]} s={0.85 * (1 - 0.4 * runOut[i])} dip={runOut[i]} /> : null}
          <Rest x={RODS[i] + 70} y={PIER.TOP - 100} />
          <Rod bx={RODS[i]} by={PIER.TOP + 8} tx={tip[0]} ty={tip[1]} bend={12 + 30 * runOut[i] * (slack ? 0 : 1)} reel={S.f * 0.6 * (runOut[i] > 0 && runOut[i] < 1 ? 1 : 0)} />
          <Bell x={tip[0]} y={tip[1]} s={1.2} swing={r * 22 * Math.sin(S.f / 1.6)} ring={r} />
        </g>;
      })}
      {/* the first rod, in both hands, and the fish */}
      <Line a={tip0} b={[fishAt[0] + 10, fishAt[1] - 4]} sag={0} c="#e8ecf2" w={2.5} o={0.9} />
      {land > 0.02 ? <Fish x={fishAt[0]} y={fishAt[1]} s={1.1} dir={-1} curl={Math.sin(S.f / 3) * (1 - smooth(S.lin('lot', 20, 66)))} rot={lerp(-60, 0, land)} /> : <g opacity={0.6}><ellipse cx={fishW[0]} cy={fishW[1] + 6} rx={60 + 10 * Math.sin(S.f / 4)} ry={8} fill="none" stroke="#dfe8f0" strokeWidth={3} /></g>}
      <Rest x={RODS[0] + 70} y={PIER.TOP - 100} />
      <Rod bx={pose.b[0]} by={pose.b[1]} tx={tip0[0]} ty={tip0[1]} bend={lerp(110, 14, free) * (0.85 + 0.15 * Math.sin(S.f / 5))} reel={-S.f * 0.25 * fight} />
      <Bell x={tip0[0]} y={tip0[1]} s={1.2} swing={wob} />
      <Angler x={ax} y={PIER.FEET} s={AS} turn={turn} lean={lerp(-14, 0, free) + wob * 0.2} hl={hl} hr={hr} bendR={-1} crouch={0.35 * fight} />
    </Svg>
    <H at="cond" color={C.violet}>Only at an await</H>
    {S.on('between') ? <div style={{position: 'absolute', left: 100, top: 230, opacity: S.ease('between', 16), background: rgba(C.bg, 0.78), border: `2px solid ${rgba(C.violet, 0.6)}`, borderRadius: 16, padding: '14px 24px', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>
      between two <span style={{fontFamily: mono, color: C.violet}}>.await</span>s: nothing else runs</div> : null}
    {S.on('starve') ? <Lab x={1180} y={250} s={34} c={C.red} o={S.ease('starve', 14)} style={{background: rgba(C.bg, 0.7), padding: '6px 16px', borderRadius: 10}}>the other two: starved</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ the starving race: chart shared by S0302 and S0303
const CHM = {x: 100, y: 810, w: 1720, t0: 0, t1: 520, rows: 2, rowH: 68, labelW: 120};
const ROWS_AB = [{name: 'a', color: C.blue, mono: true}, {name: 'b', color: C.orange, mono: true}];
const A_W = [[0, 30], [30, 40], [40, 60]], B_W = [[60, 135], [135, 145], [145, 160]];

// ------------------------------------------------------------------ S0302 How it looks
export const S0302: React.FC = () => {
  const S = useS();
  const cg = chartGeom(CHM);
  const crawl = S.lin('half', 64, 4);
  const press = interpolate(S.f, [S.at('half', 2), S.at('half', 20), S.at('half', 64), S.at('half', 76)], [0, 1, 1, 0], CL);
  const done = S.on('half', 68);
  const spans: Span[] = [
    ...A_W.map(([f, t], k) => ({row: 0, from: f, to: t, at: 'a', d: 6 + k * 14, dur: 12, label: String(t - f), labelPos: (t - f < 25 ? 'above' : 'in') as 'above' | 'in'})),
    {row: 0, from: 60, to: 110, kind: 'wait', at: 'a', d: 52, dur: 20, label: 'sleep', labelPos: 'below'},
    ...B_W.map(([f, t], k) => ({row: 1, from: f, to: t, at: 'b', d: 6 + k * 14, dur: 12, label: String(t - f), labelPos: (t - f < 25 ? 'above' : 'in') as 'above' | 'in'})),
    ...(S.on('half', 4) ? [{row: 1, from: 160, to: 160 + 350 * crawl, label: '350', labelPos: 'in' as const}] : []),
  ];
  const dots: Dot[] = [
    ...(S.on('ready') ? [{row: 0, t: 110, shape: 'ring' as const, at: 'ready', r: 13, label: 'a is ready here', labelPos: 'above' as const, s: 24, mono: false}] : []),
    ...(done ? [{row: 0, t: 510, at: S.at('half', 68)}] : []),
  ];
  const fx = {x: Math.round(cg.tx(110) + 14), y: Math.round(cg.rowY(0) - 18), w: Math.round(cg.tx(510) - cg.tx(110) - 24), h: 36};
  const run = parse(STARVE_R).slice(-2);
  return (<>
    <H at="fn">How it looks</H>
    <RustCard x={100} y={230} s={22} code={SLOW_FN} at="fn" d={4} hl={[{line: 1, at: 'fn', d: 30, from: 4, to: 17, color: C.red}]} />
    <Lab x={790} y={300} s={24} c={C.dim} o={S.ease('fn', 14, 40)}>blocks the thread: no await</Lab>
    <RustCard x={100} y={430} s={22} code={STARVE_A} at="a" d={-4} border={C.blue} hl={[{line: 5, at: 'a', d: 52, from: 4, to: 49, color: C.violet}]} />
    <RustCard x={860} y={430} s={22} code={STARVE_B} at="b" d={-4} border={C.orange} />
    <TimeTerm x={1240} y={230} w={500} s={22} at="half" d={40} cmdAt={-500} cmd="cargo run" lines={run.map(l => ({...l, at: 'half', d: 66}))} rows={3} />
    <Illus x={1560} y={196} t="output trimmed" o={S.ease('half', 12, 40)} />
    <TimeChart {...CHM} ticks={50} dp={0} unit="ms" rowsInfo={ROWS_AB} at="a" d={-2} spans={spans} dots={dots} labelS={26} />
    {press > 0 ? <Fx {...fx} effects={[levels({outputWhite: lerp(1, 0.3, press), gamma: lerp(1, 0.6, press)})]}>
      <div style={{position: 'absolute', inset: 0, background: '#1f2229'}} />
      <svg width={fx.w} height={fx.h} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 9}, (_, k) => { const x = cg.tx(150 + k * 50) - fx.x; return <line key={k} x1={x} x2={x} y1={0} y2={fx.h} stroke="#9aa3b5" strokeOpacity={0.18} strokeWidth={1.5} />; })}
        <line x1={4} x2={fx.w - 4} y1={fx.h / 2} y2={fx.h / 2} stroke={C.blue} strokeWidth={5} strokeDasharray="12 10" />
      </svg>
    </Fx> : null}
    {S.on('half', 2) ? <Lab x={cg.tx(240)} y={cg.rowY(0) - 50} s={24} c={C.blue} o={S.ease('half', 14, 2) * (1 - 0.4 * press)}>ready, never asked</Lab> : null}
    {done ? <Lab x={cg.tx(510) - 236} y={cg.rowY(0) - 50} w={250} s={24} c={C.blue} o={S.ease('half', 12, 68)} style={{textAlign: 'right'}}>'a' finished.</Lab> : null}
    {S.on('half', 76) ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><rect x={fx.x} y={fx.y} width={fx.w} height={fx.h} fill="#000" opacity={0.4 * S.ease('half', 10, 76)} rx={6} /></svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 and S0304: the blocks with an await after each piece of work
const INS_A = [3, 5, 7], INS_B = [3, 5, 7, 9];
const flowItems = (code: string, ins: number[], q: number, flip?: (i: number) => number, alt?: string) => {
  const L = code.split('\n'), A = alt?.split('\n');
  let row = 0;
  return L.map((t, i) => {
    const isIns = ins.includes(i), h = isIns ? q : 1, r = row; row += h;
    const fl = flip ? flip(i) : 0;
    return {t: fl > 0.5 && A ? A[i] : t, row: r, o: isIns ? smooth(q) * Math.abs(Math.cos(fl * Math.PI)) : 1, c: undefined as string | undefined};
  });
};
// target order of the re-sort, each with where it starts now and its place in the old sequence (for the 1 ms gaps)
const BLOCKS_S = [
  {row: 1, from: 31, to: 106, of: 60, seq: 3}, {row: 0, from: 107, to: 117, of: 30, seq: 1}, {row: 1, from: 118, to: 128, of: 135, seq: 4},
  {row: 0, from: 129, to: 149, of: 40, seq: 2}, {row: 1, from: 150, to: 165, of: 145, seq: 5},
];
export const S0303: React.FC = () => {
  const S = useS();
  const ins = smooth(S.lin('try', 30));
  const cg = chartGeom(CHM);
  const gap = ins * 1.4;
  // start: the old layout; on "try", a narrow gap after each block; from "take turns", they re-sort in order
  const spans: Span[] = [
    {row: 0, from: 0, to: 30, label: '30'},
    ...BLOCKS_S.map((b, k) => ({row: b.row, from: b.of + gap * b.seq, to: b.of + (b.to - b.from) + gap * b.seq, label: String(b.to - b.from), labelPos: (b.to - b.from < 25 ? 'above' : 'in') as 'above' | 'in',
      moves: [{at: 'turns', d: 8 + k * 12, dur: 20, from: b.from, lift: 26}]})),
    {row: 1, from: 160 + gap * 6, to: 510 + gap * 6, label: '350', o: 1 - S.ease('never', 16), moves: [{at: 'turns', d: 76, dur: 22, from: 170}]},
    ...(S.on('never') ? [{row: 1, from: 160 + gap * 6, to: 510 + gap * 6, kind: 'hollow' as const, label: 'never run', o: S.ease('never', 16), moves: [{at: 'turns', d: 76, dur: 22, from: 170}]}] : []),
  ];
  // the await points: a violet tick in each new gap
  const dots: Dot[] = S.on('try') ? [30, 40, 60, 135, 145, 160].map((t, i) => ({row: i < 3 ? 0 : 1, t: t + gap * (i + 0.5), shape: 'tick' as const, color: C.violet, o: ins * (1 - S.lin('turns', 10, 4))})) : [];
  const run = parse(SLEEP_R);
  const a = flowItems(SLEEP_A, INS_A, ins), b = flowItems(SLEEP_B, INS_B, ins);
  return (<>
    <H at="need">Put awaits in</H>
    <FlowCard x={100} y={230} s={22} w={480} rows={7 + 3 * ins} items={a} border={C.blue} />
    <FlowCard x={610} y={230} s={22} w={480} rows={8 + 4 * ins} items={b} border={C.orange} />
    <RustCard x={1130} y={700} s={22} code={ONE_MS} at="try" d={4} />
    <TimeTerm x={1130} y={230} w={480} s={22} at="turns" d={-20} cmdAt={S.at('turns', -16)} lines={run.map((l, i) => ({...l, at: 'turns', d: 10 + i * 9}))} rows={10} />
    <TimeChart {...CHM} ticks={50} dp={0} unit="ms" rowsInfo={ROWS_AB} spans={spans} dots={dots} labelS={26}
      marks={S.on('fin') ? [{t: 166, at: 'fin', label: "'a' finished: about 0.2 s", color: C.green, side: 'right', s: 24}] : []} />
    {S.on('never') ? <Lab x={cg.tx(260)} y={cg.rowY(0) - 14} s={24} c={C.orange} o={S.ease('never', 14)}>the race is over before b's long piece</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 yield_now
const FMT = (s: number) => s >= 0.5 ? `${s.toFixed(2)} s` : s >= 1e-3 ? `${(s * 1000).toFixed(s >= 0.01 ? 0 : 1)} ms` : `${Math.round(s * 1e6)} µs`;
export const S0304: React.FC = () => {
  const S = useS();
  const flipAt = (i: number, ins: number[]) => { const k = ins.indexOf(i); return k < 0 ? 0 : S.lin('anyone', 16, 10 + k * 10 + (ins === INS_B ? 6 : 0)); };
  const a = flowItems(SLEEP_A, INS_A, 1, i => flipAt(i, INS_A), YIELD_A), b = flowItems(SLEEP_B, INS_B, 1, i => flipAt(i, INS_B), YIELD_B);
  const flipScale = (items: ReturnType<typeof flowItems>, ins: number[]) => items;
  void flipScale;
  // the two bars and the zoom: three steps of ten, each eased
  const z = [0, 1, 2].reduce((m, k) => m + smooth(S.lin('yields', 30, 34 + k * 40)), 0);
  const Z = Math.pow(10, z);
  const X0 = 140, W = 1640, pps = W / 1.16 * Z;
  const b1 = S.lin('sleeps', 40), b2 = S.ease('yields', 14, 10);
  const w1 = 1.16 * pps * b1, w2 = 79e-6 * pps;
  const id = useUid();
  const span = W / pps, step = [1, 2, 5].map(m => m * Math.pow(10, Math.floor(Math.log10(span / 6)))).find(s => span / s <= 8) ?? span / 5;
  const ticks = Array.from({length: Math.floor(span / step) + 1}, (_, k) => k * step);
  const run = parse(YIELD_R);
  const Y1 = 790, Y2 = 878;
  return (<>
    <H at="want">yield_now</H>
    <FlowCard x={100} y={230} s={22} w={480} rows={10} items={a.map((it, i) => ({...it, c: INS_A.includes(i) ? undefined : undefined}))} border={C.blue} />
    <FlowCard x={610} y={230} s={22} w={480} rows={12} items={b} border={C.orange} />
    <TimeTerm x={1130} y={230} w={480} s={22} at={0} cmdAt={-300} lines={run.map(l => ({...l, at: 0}))} rows={10} />
    {S.on('clear') ? <Lab x={1130} y={668} s={26} c={C.green} o={S.ease('clear', 14)}>the same output, line for line</Lab> : null}
    {S.on('timer') ? <Lab x={1130} y={706} s={24} c={C.dim} o={S.ease('timer', 14)}>a timer can't go below about a millisecond here</Lab> : null}
    <Svg>
      <defs><clipPath id={id}><rect x={X0 - 4} y={Y1 - 40} width={W + 8} height={270} /></clipPath></defs>
      {b1 > 0 ? <g clipPath={`url(#${id})`}>
        <rect x={X0} y={Y1} width={w1} height={52} rx={6} fill={C.violet} /><rect x={X0} y={Y1} width={w1} height={14} rx={6} fill="#fff" opacity={0.18} />
        {b2 > 0 ? <rect x={X0} y={Y2} width={Math.max(w2, 1.5)} height={52} rx={Math.min(6, w2 / 2)} fill={C.green} opacity={b2} /> : null}
        <line x1={X0} x2={X0 + W} y1={Y2 + 76} y2={Y2 + 76} stroke={C.slate} strokeWidth={2} />
        {ticks.map((t, k) => <g key={k}><line x1={X0 + t * pps} x2={X0 + t * pps} y1={Y2 + 70} y2={Y2 + 82} stroke={C.slate} strokeWidth={2} />
          <text x={X0 + t * pps} y={Y2 + 108} textAnchor="middle" fontFamily={mono} fontSize={22} fill={C.dim}>{k === 0 ? '0' : FMT(t)}</text></g>)}
      </g> : null}
      {b1 > 0 ? <text x={Math.min(X0 + w1, X0 + W) - 12} y={Y1 + 36} textAnchor="end" fontFamily={mono} fontSize={28} fontWeight={700} fill={C.bg}>{z < 0.4 ? '1,000 sleeps: 1.16 s' : '1,000 sleeps: 1.16 s  →'}</text> : null}
      {b2 > 0 && z > 2.6 ? <text x={X0 + w2 + 16} y={Y2 + 36} fontFamily={mono} fontSize={28} fontWeight={700} fill={C.green} opacity={smooth((z - 2.6) * 2.5)}>1,000 yields: 79 µs</text> : null}
      {b2 > 0 && z < 0.2 ? <text x={X0 + 20} y={Y2 + 36} fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim} opacity={b2}>1,000 yields: …</text> : null}
    </Svg>
    {z > 0.05 ? <Lab x={X0 + W - 260} y={Y1 - 44} s={24} c={C.gold} w={260} style={{textAlign: 'right'}}>{`${Math.round(Z).toLocaleString('en-US')}× closer`}</Lab> : null}
    {b1 > 0 ? <Lab x={X0} y={Y1 - 44} s={22} c={C.dim} o={b1}>measured on one laptop</Lab> : null}
    {S.on('short') ? <Lab x={X0 + W - 520} y={Y2 + 8} w={520} s={30} c={C.gold} o={S.ease('short', 14)} style={{textAlign: 'right'}}>about 15,000 times shorter</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0305 It's up to you
const LINES5 = [['give', 'you decide when to give way'], ['seldom', 'too seldom: others starve'], ['often', 'too often: you slow down'], ['measure', 'measure']];
export const S0305: React.FC = () => {
  const S = useS();
  const id = useUid();
  const a = (k: string, d = 0) => S.at(k, d);
  const WY = 640, WH = 96, BD = 92, BW = 120;
  // bays: x centres, and how open each is (0 closed, 1 open), by phase
  const P2 = S.ease('seldom', 30), P3 = S.ease('often', 30), P4 = S.ease('measure', 30);
  const few = [420, 960, 1500], one = [1500], many = Array.from({length: 13}, (_, k) => 180 + k * 130), well = [330, 780, 1230, 1680];
  const bayOpen = (x: number) => {
    const inFew = few.includes(x) ? 1 : 0, inOne = one.includes(x) ? 1 : 0, inMany = many.includes(x) ? 1 : 0, inWell = well.includes(x) ? 1 : 0;
    return lerp(lerp(lerp(inFew, inOne, P2), inMany, P3), inWell, P4);
  };
  const allX = Array.from(new Set([...few, ...many, ...well])).sort((m, n) => m - n);
  // walkers
  const t = S.f / 30;
  const people: {x: number; y: number; rot: number; c: string; walk?: number; o: number}[] = [];
  const ph1 = 1 - P2, ph2 = P2 * (1 - P3), ph3 = P3 * (1 - P4), ph4 = P4;
  if (ph1 > 0.01) {
    // two meet at the middle bay; one steps in, the other goes by
    const f = S.f - a('called');
    const xA = knots(f, [[0, 200], [a('give') - a('called'), 960], [a('give') - a('called') + 60, 960], [a('give') - a('called') + 140, 1300]]);
    const yA = WY + WH / 2 + BD * 0.62 * knots(f, [[a('give') - a('called') - 10, 0], [a('give') - a('called') + 6, 1], [a('give') - a('called') + 44, 1], [a('give') - a('called') + 60, 0]]);
    const xB = knots(f, [[0, 1720], [a('give') - a('called') + 4, 1020], [a('give') - a('called') + 50, 860], [a('give') - a('called') + 160, 300]]);
    people.push({x: xA, y: yA, rot: yA > WY + WH / 2 + 8 ? 90 : 0, c: '#6d8bb5', walk: xA / 16, o: ph1});
    people.push({x: xB, y: WY + WH / 2, rot: 180, c: '#b5826d', walk: xB / 16, o: ph1});
  }
  if (ph2 > 0.01) {
    const x0 = 520 + (S.f - a('seldom')) * 0.6;
    people.push({x: x0, y: WY + WH / 2, rot: 0, c: '#8a8f9c', walk: x0 / 30, o: ph2});
    for (let k = 1; k <= 4; k++) people.push({x: x0 - k * 92 - Math.sin(S.f / 9 + k) * 4, y: WY + WH / 2 + (k % 2 ? 6 : -6), rot: 0, c: ['#6d8bb5', '#b5826d', '#7da07a', '#a07db5'][k - 1], walk: (x0 + k) / 30, o: ph2});
  }
  if (ph3 > 0.01) {
    for (let k = 0; k < 6; k++) {
      const dir = k % 2 ? -1 : 1, base = 260 + k * 260, sw = Math.max(0, Math.sin(t * 3.2 + k * 1.3));
      const x = base + dir * ((S.f - a('often')) * 0.35) + Math.sin(t * 2 + k) * 10, bx = many.reduce((m, q) => Math.abs(q - x) < Math.abs(m - x) ? q : m, many[0]);
      people.push({x: lerp(x, bx, sw), y: WY + WH / 2 + BD * 0.62 * sw, rot: sw > 0.5 ? 90 : dir > 0 ? 0 : 180, c: ['#6d8bb5', '#b5826d', '#7da07a', '#a07db5', '#c2a35a', '#8a8f9c'][k], walk: undefined, o: ph3});
    }
  }
  if (ph4 > 0.01) {
    for (let k = 0; k < 4; k++) {
      const dir = k % 2 ? -1 : 1, x = ((k * 470 + dir * (S.f - a('measure')) * 4.2) % 1800 + 1800) % 1800 + 60;
      const bx = well.reduce((m, q) => Math.abs(q - x) < Math.abs(m - x) ? q : m, well[0]);
      const near = dir < 0 ? clamp01(1 - Math.abs(x - bx) / 50) * (k === 1 ? 1 : 0) : 0;
      people.push({x, y: WY + WH / 2 + (dir > 0 ? -14 : 14) + near * BD * 0.5, rot: dir > 0 ? 0 : 180, c: ['#6d8bb5', '#b5826d', '#7da07a', '#a07db5'][k], walk: x / 16, o: ph4});
    }
  }
  return (<>
    <Svg>
      <defs><clipPath id={id}><rect x={60} y={480} width={1800} height={480} rx={22} /></clipPath>
        <linearGradient id={id + 'w'} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor="#1f4a66" /><stop offset="1" stopColor="#163246" /></linearGradient></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={60} y={480} width={1800} height={480} fill={`url(#${id}w)`} />
        {Array.from({length: 40}, (_, k) => { const x = 60 + ((k * 197 + S.f * (0.4 + (k % 5) * 0.1)) % 1800), y = 500 + (k * 83) % 440; return <path key={k} d={`M${x},${y} q14,-6 28,0`} fill="none" stroke="#9cc4dc" strokeWidth={2} opacity={0.25} />; })}
        {/* the walkway: planks across, posts on both sides */}
        <rect x={40} y={WY - 6} width={1840} height={WH + 12} fill="#000" opacity={0.25} />
        <rect x={40} y={WY} width={1840} height={WH} fill="#8a6a50" />
        {Array.from({length: 60}, (_, k) => <line key={k} x1={40 + k * 32} x2={40 + k * 32} y1={WY} y2={WY + WH} stroke="#5a4334" strokeWidth={2} />)}
        <rect x={40} y={WY} width={1840} height={6} fill="#fff" opacity={0.1} />
        {allX.map(x => { const o = bayOpen(x); return o > 0.01 ? <g key={x}><rect x={x - BW / 2} y={WY + WH - 2} width={BW} height={BD * o} fill="#8a6a50" />
          {Array.from({length: 4}, (_, k) => <line key={k} x1={x - BW / 2 + k * 30} x2={x - BW / 2 + k * 30} y1={WY + WH} y2={WY + WH + BD * o} stroke="#5a4334" strokeWidth={2} />)}
          <rect x={x - BW / 2} y={WY + WH + BD * o - 6} width={BW} height={6} fill="#000" opacity={0.25} /></g> : null; })}
        {people.map((q, k) => <Walker key={k} x={q.x} y={q.y} rot={q.rot} s={0.8} color={q.c} walk={q.walk} o={q.o} />)}
      </g>
    </Svg>
    <H at="called" color={C.violet} sub="cooperative multitasking">It's up to you</H>
    {LINES5.map(([k, txt], i) => S.on(k) ? <Lab key={k} x={1060 - (i % 2) * 0 + 0} y={226 + i * 58} s={34} c={i === 3 ? C.gold : C.text} wt={700} o={S.ease(k, 14)}>{txt}</Lab> : null)}
    {S.on('heavy') ? <Lab x={100} y={330} s={26} c={C.dim} wt={600} o={S.ease('heavy', 14) * (1 - S.lin('often', 10))}>a way to arrange heavy work, too</Lab> : null}
  </>);
};
