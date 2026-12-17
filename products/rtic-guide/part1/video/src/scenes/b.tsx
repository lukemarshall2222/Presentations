// Chapter 2: The Stack Resource Policy (S0201-S0204).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, Svg, Ring} from '../kit';
import {Lab, Def, Pool, BenchTop, Illus, Question, TaskChip, Badge, lerp, clamp01, yOf, MATH, SERIF, track} from '../bench';
import type {Scale} from '../bench';
import {PRIO} from '../palette';
import {V} from '../values';

// ================================================================ the case of calibration weights (S0201, S0802)
export const WEIGHTS = [
  {h: 150, w: 120, t: ['preemptive,', 'no deadlocks, no races']},
  {h: 96, w: 82, t: ['resource-efficient']},
  {h: 128, w: 104, t: ['one shared stack']},
  {h: 140, w: 112, t: ['run to completion,', 'wait-free access']},
  {h: 110, w: 92, t: ['inversion: one', 'critical section at most']},
  {h: 84, w: 74, t: ['analysable', 'before it runs']},
];
export const CASE = {x: 450, y: 690, w: 1020, h: 170};
export const slotX = (i: number) => CASE.x + 95 + i * 166;
export const rowX = (i: number) => 230 + i * 292;
/** One brass calibration weight standing on its base at (x, yBase). */
export const Weight: React.FC<{x: number; yBase: number; i: number; s?: number; o?: number}> = ({x, yBase, i, s = 1, o = 1}) => {
  const {h, w} = WEIGHTS[i];
  const W = w * s, Hh = h * s;
  return <g opacity={o} transform={`translate(${x}, ${yBase})`}>
    <rect x={-W / 2} y={-Hh * 0.78} width={W} height={Hh * 0.78} rx={8 * s} fill="url(#brassG)" stroke="#e6c873" strokeWidth={2} />
    <rect x={-W * 0.18} y={-Hh} width={W * 0.36} height={Hh * 0.14} rx={3} fill="#b08e3c" stroke="#e6c873" strokeWidth={2} />
    <ellipse cx={0} cy={-Hh} rx={W * 0.28} ry={9 * s} fill="#d8b65a" stroke="#e6c873" strokeWidth={2} />
  </g>;
};
export const BrassDefs = () => <defs>
  <linearGradient id="brassG" x1="0" x2="1"><stop offset="0" stopColor="#7d6228" /><stop offset="0.35" stopColor="#e0c070" /><stop offset="1" stopColor="#8a6c2c" /></linearGradient>
</defs>;
/** The open case: a wooden box with a velvet tray and six recesses. */
export const WeightCase: React.FC<{o?: number; filled?: boolean[]; lid?: number}> = ({o = 1, filled = [], lid = 0}) => (
  <g opacity={o}>
    <rect x={CASE.x} y={CASE.y} width={CASE.w} height={CASE.h} rx={14} fill="#5a3a22" stroke="#8a5a34" strokeWidth={4} />
    <rect x={CASE.x + 24} y={CASE.y + 22} width={CASE.w - 48} height={CASE.h - 44} rx={10} fill="#4a1520" />
    {WEIGHTS.map((wt, i) => <g key={i}>
      <ellipse cx={slotX(i)} cy={CASE.y + CASE.h / 2} rx={wt.w * 0.55} ry={wt.w * 0.32} fill="#2c0a12" stroke="#6a2530" strokeWidth={2} />
      {filled[i] ? <ellipse cx={slotX(i)} cy={CASE.y + CASE.h / 2} rx={wt.w * 0.46} ry={wt.w * 0.26} fill="url(#brassG)" stroke="#e6c873" strokeWidth={2} /> : null}
    </g>)}
  </g>
);

export const S0201: React.FC = () => {
  const S = useS();
  const keys = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'];
  const open = S.ease('case', 24);
  return (
    <>
      <Pool x={960} y={640} />
      <BenchTop y={860} />
      <H at={0}>Six properties at once</H>
      <Svg>
        <BrassDefs />
        <g transform={`translate(0, ${(1 - open) * 60})`}><WeightCase o={open} filled={keys.map(k => !S.on(k))} /></g>
        {keys.map((k, i) => {
          if (!S.on(k)) return null;
          const p = S.ease(k, 24);
          const x = lerp(slotX(i), rowX(i) + 60, p);
          const y = lerp(CASE.y + CASE.h / 2, 560, p) - Math.sin(Math.PI * p) * 120;
          return <Weight key={k} x={x} yBase={y} i={i} />;
        })}
      </Svg>
      {keys.map((k, i) => {
        if (!S.on(k)) return null;
        const wr = S.lin(k, 30, 18);
        return <div key={k} style={{position: 'absolute', left: rowX(i) - 70, top: 576, width: 260, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 25, color: C.brass, lineHeight: 1.2,
          clipPath: `inset(0 ${(1 - wr) * 100}% 0 0)`}}>{WEIGHTS[i].t.map((l, j) => <div key={j}>{l}</div>)}</div>;
      })}
      <Def at="case" d={10} out="w1" term="task" y={236}>code the system runs when it is requested <span style={{color: C.muted}}>·</span> <b style={{color: C.ink}}>resource</b> data that tasks share</Def>
      <Def at="w1" d={10} out="w4" term="preemptive" y={236}>a more urgent task may interrupt a running one</Def>
      <Def at="w1" d={30} out="w4" term="deadlock" y={272}>tasks waiting on each other forever <span style={{color: C.muted}}>·</span> <b style={{color: C.ink}}>data race</b> two tasks in the same data at once</Def>
      <Def at="w4" d={10} term="run to completion" y={236}>once started, a task finishes without waiting</Def>
      <Def at="w5" d={10} term="critical section" y={272}>code that runs while a resource is locked (a lock)</Def>
    </>
  );
};

// ================================================================ S0202 Four requirements: the lab stool
const LEGS = [
  {x: 780, t: 'static priority'}, {x: 900, t: 'single core'}, {x: 1020, t: 'run to completion'}, {x: 1140, t: 'last in, first out'},
];
export const S0202: React.FC = () => {
  const S = useS();
  const keys = ['l1', 'l2', 'l3', 'l4'];
  const drop = S.sp('l4', 22, {damping: 11, stiffness: 180});
  const seatY = lerp(330, 370, drop);
  const legLen = 450;
  const seat = S.sp('seat');
  const loop = S.ease('lifo', 26);
  return (
    <>
      <Pool x={960} y={600} />
      <BenchTop y={860} />
      <H at={0}>Four requirements</H>
      <Svg>
        <defs><linearGradient id="legG" x1="0" x2="1"><stop offset="0" stopColor="#6d5524" /><stop offset="0.45" stopColor="#d6b866" /><stop offset="1" stopColor="#6d5524" /></linearGradient></defs>
        {keys.map((k, i) => {
          if (!S.on(k)) return null;
          const p = S.ease(k, 22);
          const L = LEGS[i];
          const top = seatY + 20, bottom = top + legLen;
          const y0 = lerp(bottom + 120, top, p);       // the leg screws up from below
          return <g key={k}>
            <rect x={L.x - 22} y={y0} width={44} height={legLen} rx={8} fill="url(#legG)" stroke="#e6c873" strokeWidth={2} />
            {[0, 1, 2, 3].map(j => <line key={j} x1={L.x - 22} x2={L.x + 22} y1={y0 + 8 + j * 8} y2={y0 + 14 + j * 8} stroke="#6d5524" strokeWidth={2} />)}
            <ellipse cx={L.x} cy={y0 + legLen} rx={30} ry={8} fill="#3a2c12" />
          </g>;
        })}
        <g opacity={Math.min(1, seat * 1.5)} transform={`translate(0, ${(1 - seat) * -40})`}>
          <ellipse cx={960} cy={seatY + 18} rx={250} ry={56} fill="#7d6228" />
          <ellipse cx={960} cy={seatY} rx={250} ry={56} fill="url(#brassG2)" stroke="#e6c873" strokeWidth={3} />
          <defs><radialGradient id="brassG2" cx="0.4" cy="0.35"><stop offset="0" stopColor="#f0d488" /><stop offset="1" stopColor="#9c7c34" /></radialGradient></defs>
          <text x={960} y={seatY + 14} textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={44} fill="#3a2c12" letterSpacing={6}>SRP</text>
        </g>
        {loop > 0 ? <path d={`M ${LEGS[0].x} ${seatY + 330} C ${LEGS[0].x + 60} ${seatY + 400}, ${LEGS[3].x - 60} ${seatY + 400}, ${LEGS[3].x} ${seatY + 330}`}
          fill="none" stroke="#e9e2cf" strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - loop} /> : null}
      </Svg>
      {keys.map((k, i) => S.on(k) ? (
        <div key={k} style={{position: 'absolute', left: LEGS[i].x - 18, top: seatY + 52, height: 380, writingMode: 'vertical-rl', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 800, fontSize: 27, color: '#2a1f0a',
          opacity: S.lin(k, 12, 14), clipPath: `inset(0 0 ${(1 - S.lin(k, 24, 14)) * 100}% 0)`}}>{LEGS[i].t}</div>
      ) : null)}
      <Def at="l1" d={10} term="priority" y={236}>how urgent a task is; higher numbers are more urgent</Def>
    </>
  );
};

// ================================================================ the clamp stand (S0203, S0204)
const SC: Scale = {x: 960, y0: 800, step: 96};
const CHIPX = 730;
const Stand: React.FC<{clamp: number; chips: {t: string; p: number; x?: number}[]; tug?: number; ceilO?: number}> = ({clamp, chips, tug = 0, ceilO = 0}) => {
  const cy = yOf(SC, clamp) - tug * 10;
  const bx = SC.x + 96;
  return <g>
    <rect x={SC.x - 160} y={SC.y0 + 40} width={320} height={26} rx={6} fill="#3a3f47" stroke="#6b7480" strokeWidth={2} />
    <rect x={SC.x - 9} y={yOf(SC, 5.5)} width={18} height={SC.y0 + 40 - yOf(SC, 5.5)} fill="#9aa3ad" stroke="#d0d6dd" strokeWidth={1.5} />
    {[0, 1, 2, 3, 4, 5].map(p => <g key={p}>
      <line x1={SC.x - 9} x2={SC.x + 9} y1={yOf(SC, p)} y2={yOf(SC, p)} stroke="#2a2f36" strokeWidth={3} />
      <text x={SC.x - 24} y={yOf(SC, p) + 9} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={26} fill={PRIO[p]}>{p}</text>
    </g>)}
    {chips.map(c => {
      const x = c.x ?? CHIPX;
      return <g key={c.t}>
        <line x1={x + 50} y1={yOf(SC, c.p)} x2={SC.x - 10} y2={yOf(SC, c.p)} stroke={C.brass} strokeWidth={4} />
        {c.x === undefined || c.x === CHIPX ? <path d={`M ${x + 30} ${yOf(SC, c.p)} Q ${(x + bx) / 2} ${(yOf(SC, c.p) + cy) / 2 + 60} ${bx - 30} ${cy}`} fill="none" stroke="#e9e2cf" strokeWidth={2.5} /> : null}
      </g>;
    })}
    {/* the boss clamp, carrying R */}
    <rect x={SC.x - 22} y={cy - 20} width={44} height={40} rx={6} fill="#5b6470" stroke="#c0c8d2" strokeWidth={2} />
    <rect x={SC.x + 22} y={cy - 6} width={28} height={12} fill="#5b6470" />
    <circle cx={SC.x - 34} cy={cy} r={11} fill="#c0c8d2" />
    <Badge x={bx} y={cy} name="R" ceil={ceilO > 0 ? V.example.piR : null} ceilO={ceilO} s={1.1} />
    {chips.map(c => <TaskChip key={c.t} x={c.x ?? CHIPX} y={yOf(SC, c.p)} t={c.t} p={c.p} />)}
  </g>;
};
const Formula: React.FC<{terms: number[]; o?: number; x?: number; y?: number; names?: string[]}> = ({terms, o = 1, x = 1240, y = 420, names = ['A', 'B']}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MATH, fontSize: 42, color: C.ink, lineHeight: 1.5}}>
    <div><i>π</i>(R) = max({names.map(n => `p(${n})`).join(', ')})</div>
    <div style={{paddingLeft: 98}}>= max({terms.join(', ')}) = <span style={{color: C.brass, fontWeight: 700}}>{Math.max(...terms)}</span></div>
  </div>
);
export const S0203: React.FC = () => {
  const S = useS();
  const {pA, pB, piR} = V.example;
  const clamp = lerp(1, piR, S.ease('clamp', 34));
  const lock = S.on('clamp', 36);
  return (
    <>
      <Pool x={960} y={560} />
      <BenchTop y={866} />
      <H at={0}>A ceiling for every resource</H>
      <Svg><g opacity={S.ease('stand', 16)}><Stand clamp={clamp} chips={[{t: 'A', p: pA}, {t: 'B', p: pB}]} ceilO={S.lin('max', 16, 10)} /></g>
        {lock ? <text x={SC.x - 34} y={yOf(SC, clamp) + 6} textAnchor="middle" fontSize={18} fill="#0d1117" fontFamily={FONT} fontWeight={800} transform={`rotate(${S.lin('clamp', 10, 36) * 90} ${SC.x - 34} ${yOf(SC, clamp)})`}>+</text> : null}
      </Svg>
      <Formula terms={[pA, pB]} o={S.lin('max', 14)} />
      <Lab x={1240} y={300} s={26} c={C.muted} o={S.lin('clamp', 14)} wt={600}><span style={{fontFamily: MATH, fontStyle: 'italic', color: C.ink}}>π(R)</span>: the highest priority of any task that uses R</Lab>
      {/* the source's graph: A (2) - R - B (4) */}
      <Lab x={1240} y={590} s={32} c={C.ink} o={S.lin('max', 14, 20)} mono>A ({pA}) — R — B ({pB})</Lab>
    </>
  );
};

// ================================================================ S0204 A third user (pause beat)
export const S0204: React.FC = () => {
  const S = useS();
  const {pA, pB, piR} = V.example;
  const {pC} = V.pause1;
  const clip = S.ease('a', 22);
  const cx = lerp(470, CHIPX, clip);
  const tug = S.on('a', 22) ? Math.sin(Math.PI * clamp01((S.f - S.at('a', 22)) / 12)) : 0;
  return (
    <>
      <Pool x={960} y={560} />
      <BenchTop y={866} />
      <Question w={760}>Add task C, priority {pC}, that also uses R. What is R's ceiling now?</Question>
      <Svg>
        <Stand clamp={piR} chips={[{t: 'A', p: pA}, {t: 'B', p: pB}, {t: 'C', p: pC, x: cx}]} tug={tug} ceilO={1} />
        {S.on('a', 22) ? <path d={`M ${CHIPX + 30} ${yOf(SC, pC)} Q ${(CHIPX + SC.x + 96) / 2} ${(yOf(SC, pC) + yOf(SC, piR)) / 2 + 60} ${SC.x + 66} ${yOf(SC, piR) - tug * 10}`} fill="none" stroke="#e9e2cf" strokeWidth={2.5} opacity={S.lin('a', 10, 22)} /> : null}
      </Svg>
      <Illus x={400} y={yOf(SC, pC) + 44} />
      <Formula terms={S.on('a', 20) ? [pA, pB, pC] : [pA, pB]} names={S.on('a', 20) ? ['A', 'B', 'C'] : ['A', 'B']} />
      <Ring x={1660} y={290} />
      <Lab x={1240} y={590} s={30} c={C.brass} o={S.lin('a', 14, 30)}>still {piR}: C is below B</Lab>
    </>
  );
};
