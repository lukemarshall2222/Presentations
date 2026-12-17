// Chapter 4, first half: The mapping (S0401-S0404).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, Svg, Ring} from '../kit';
import {Lab, Def, Pool, BenchTop, Illus, Question, Thermometer, TaskChip, Badge, R1, besideR1, lerp, clamp01, yOf, MATH, SERIF} from '../bench';
import type {Scale} from '../bench';
import {V} from '../values';

const Pi = () => <i style={{fontFamily: MATH}}>Π</i>;
const pi = () => <i style={{fontFamily: MATH}}>π</i>;

// ================================================================ S0401 The system ceiling: R1 arrives
export const S0401: React.FC = () => {
  const S = useS();
  const up = S.sp('therm', 0, {damping: 14, stiffness: 90});
  const g = S.on('ghost') ? Math.sin(Math.PI * clamp01((S.f - S.at('ghost')) / 50)) * V.example.piR : null;
  return (
    <>
      <Pool x={R1.x - 100} y={560} />
      <BenchTop y={866} />
      <H at={0}>The system ceiling</H>
      <Svg><g opacity={Math.min(1, up * 1.4)} transform={`translate(0, ${(1 - up) * 120})`}>
        <Thermometer sc={R1} level={0} ghost={g !== null && g > 0.02 ? g : null} glint={S.on('therm') ? Math.max(0, Math.sin(Math.PI * clamp01((S.f - S.at('therm', 14)) / 20))) : 0} />
      </g></Svg>
      <div style={{position: 'absolute', left: 160, top: 400, opacity: S.lin('zero', 14), fontFamily: MATH, fontSize: 54, color: C.ink, lineHeight: 1.6}}>
        <div><Pi /> = max {'{'} {pi()}(r) : r held now {'}'}</div>
        <div style={{fontFamily: FONT, fontSize: 40, color: C.muted}}>nothing held: <span style={{fontFamily: MATH, color: C.ink}}><Pi /> = 0</span></div>
      </div>
      <Lab x={160} y={300} s={30} c={C.muted} o={S.lin('therm', 14, 20)} wt={600}><span style={{fontFamily: MATH, color: C.ink}}><Pi /></span>: the highest ceiling among resources held now</Lab>
    </>
  );
};

// ================================================================ S0402 The example, run: a chronophotograph
const PLATE = {x: 90, y: 236, w: 1740, h: 640};
const EW = PLATE.w / 7;
const LABEL: Record<string, (e: any) => React.ReactNode> = {
  'A starts': () => 'A starts',
  'A locks R: PI = 4': e => <>A locks R: <Pi /> = {e.PI}</>,
  'B requested': () => <>B requested: blocked</>,
  'B starts (preempts A)': e => <>A releases R: <Pi /> = {e.PI}; B starts</>,
  'B locks R: PI = 4': e => <>B uses R: <Pi /> = {e.PI}</>,
  'B completes': () => 'B finishes',
  'A completes': () => 'A finishes',
};
const Exposure: React.FC<{i: number; o: number; age: number}> = ({i, o, age}) => {
  const e = V.exposures[i];
  const x0 = PLATE.x + i * EW;
  const sc: Scale = {x: x0 + EW - 52, y0: PLATE.y + 470, step: 64};
  const holder = e.PI > 0 ? e.running : null;
  const tasks = [{t: 'A', p: V.example.pA}, {t: 'B', p: V.example.pB}];
  return <g opacity={o * (1 - 0.45 * age)} style={{filter: `sepia(${0.35 + 0.45 * age})`}}>
    <Thermometer sc={sc} level={e.PI} />
    {tasks.map(({t, p}) => {
      const running = e.running === t, under = e.under.includes(t), pend = e.pending.includes(t);
      if (!running && !under && !pend) return null;
      const x = sc.x - 150 + (under ? -22 : 0) + (t === 'B' && e.under.includes('A') ? 22 : 0);
      return <TaskChip key={t} x={x} y={yOf(sc, p)} t={t} p={p} s={0.78} lit={running ? 1 : 0}
        badge={holder === t ? <Badge name="R" s={0.6} /> : undefined} />;
    })}
    {e.pending.length ? <g>
      <line x1={sc.x - 112} x2={sc.x - 14} y1={yOf(sc, e.PI)} y2={yOf(sc, e.PI)} stroke={C.red} strokeWidth={2} />
      <text x={sc.x - 150} y={yOf(sc, e.PI) - 44} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.red}>{V.example.pB} &gt; {e.PI}? no</text>
    </g> : null}
  </g>;
};
export const S0402: React.FC = () => {
  const S = useS();
  const keys = ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7'];
  const last = keys.reduce((n, k, i) => (S.on(k) ? i : n), -1);
  return (
    <>
      <H at={0}>The example, run</H>
      <div style={{position: 'absolute', left: PLATE.x, top: PLATE.y, width: PLATE.w, height: PLATE.h, opacity: S.ease('plate', 16), borderRadius: 6,
        background: 'radial-gradient(ellipse at 50% 45%, #4a3a26, #2a2016 75%)', border: '3px solid #6b5536', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
      <Svg>
        {keys.map((k, i) => S.on(k) ? <Exposure key={k} i={i} o={S.lin(k, 8)} age={i < last ? 1 : 0} /> : null)}
        {keys.map((k, i) => i > 0 && S.on(k) ? <line key={'d' + k} x1={PLATE.x + i * EW} x2={PLATE.x + i * EW} y1={PLATE.y + 30} y2={PLATE.y + PLATE.h - 30} stroke={rgba('#d9c39a', 0.15)} strokeWidth={2} /> : null)}
      </Svg>
      {keys.map((k, i) => {
        if (!S.on(k)) return null;
        const e = V.exposures[i];
        return <div key={k} style={{position: 'absolute', left: PLATE.x + i * EW + 6, top: PLATE.y + 540, width: EW - 12, textAlign: 'center', opacity: S.lin(k, 10) * (i < last ? 0.7 : 1), fontFamily: FONT, color: '#f1e3c4'}}>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.light}}>t = {e.t}</div>
          <div style={{fontSize: 21, fontWeight: 600, lineHeight: 1.2}}>{LABEL[e.label](e)}</div>
        </div>;
      })}
      <Illus x={PLATE.x + PLATE.w - 190} y={PLATE.y + 14} at="plate" />
      <Lab x={PLATE.x + 20} y={PLATE.y + 14} s={20} c="#d9c39a" o={S.lin('plate', 12)} wt={700}>TIME IN TICKS · A: PRIORITY {V.example.pA} · B: PRIORITY {V.example.pB} · BOTH USE R</Lab>
      <Def at="e4" d={30} term="preempt" y={900}>a higher-priority task starts while a lower one is running</Def>
    </>
  );
};

// ================================================================ S0403 A task that touches nothing (pause beat)
export const S0403: React.FC = () => {
  const S = useS();
  const {pD, PI} = V.pause2;
  const rise = S.ease('a', 30);
  const dx = besideR1(1), dy = lerp(yOf(R1, 0) + 60, yOf(R1, pD), rise);
  return (
    <>
      <Pool x={R1.x - 200} y={540} />
      <BenchTop y={866} />
      <Question w={900}>While A holds R, task D (priority {pD}, uses no resources) is requested. Does it start?</Question>
      <Svg>
        <Thermometer sc={R1} level={PI} />
        <TaskChip x={besideR1()} y={yOf(R1, V.example.pA)} t="A" p={V.example.pA} lit={1 - 0.8 * S.lin('a', 14, 24)} badge={<Badge name="R" s={0.7} />} />
        <TaskChip x={dx} y={dy} t="D" p={pD} lit={S.lin('a', 10, 24)} />
        {S.on('a', 28) ? <g opacity={S.lin('a', 12, 28)}>
          <line x1={dx + 60} x2={R1.x - 20} y1={yOf(R1, PI)} y2={yOf(R1, PI)} stroke={rgba(C.spirit, 0.7)} strokeWidth={2} strokeDasharray="5 5" />
          <line x1={dx + 60} x2={dx + 60} y1={yOf(R1, pD) + 32} y2={yOf(R1, PI)} stroke={C.brass} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lab x={dx + 74} y={(yOf(R1, pD) + yOf(R1, PI)) / 2 - 10} s={30} c={C.brass} o={S.lin('a', 12, 30)} serif>{pD} &gt; {PI}</Lab>
      <Illus x={dx - 60} y={yOf(R1, 0) + 110} />
      <Ring x={1790} y={190} r={56} />
    </>
  );
};

// ================================================================ S0404 Tasks into sockets: valve sockets
const CH = {x: 260, y: 650, w: 1120, h: 170};
const SOCK = [420, 640, 860, 1080];
const Valve: React.FC<{x: number; y: number; t: string; p: number; glow: number; twist: number}> = ({x, y, t, p, glow, twist}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-46} y={-30} width={92} height={42} rx={6} fill="#2b2b2b" stroke="#6b6b6b" strokeWidth={2} transform={`rotate(${twist * 8})`} />
    <text x={0} y={0} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} fill="#c9c9c9">p {p}</text>
    <path d="M -42 -30 L -42 -170 Q -42 -220 0 -220 Q 42 -220 42 -170 L 42 -30 Z" fill={rgba(C.glass, 0.18)} stroke={rgba(C.glass, 0.75)} strokeWidth={2.5} />
    <ellipse cx={0} cy={-110} rx={26} ry={44} fill={rgba('#ff9a3c', 0.55 * glow)} />
    <path d="M -10 -70 L -10 -140 L 10 -140 L 10 -70" fill="none" stroke={glow > 0.2 ? '#ffb35c' : '#777'} strokeWidth={3} />
    <text x={0} y={-170} textAnchor="middle" fontFamily={FONT} fontSize={40} fontWeight={800} fill={C.ink}>{t}</text>
  </g>
);
export const S0404: React.FC = () => {
  const S = useS();
  const {pA, pB, piR} = V.example;
  const seatA = S.ease('fn', 22), seatB = S.ease('pr', 22, 24);
  const ghost = S.on('raise') ? Math.sin(Math.PI * clamp01((S.f - S.at('raise')) / 75)) * piR : 0;
  const bp = Math.round(ghost);
  const fil = (seat: number) => clamp01(seat * 2 - 1) * (1 - 0.85 * clamp01(ghost / piR * 1.5));
  const chipsO = 1 - S.lin('fn', 10);
  const trace = S.ease('bp', 26);
  const RS: Scale = {x: 1640, y0: 700, step: 80};
  return (
    <>
      <Pool x={860} y={600} r={620} />
      <BenchTop y={866} />
      <H at={0}>Tasks into sockets</H>
      <Svg>
        <rect x={CH.x} y={CH.y} width={CH.w} height={CH.h} rx={12} fill="#7a4a22" stroke={C.copper} strokeWidth={4} />
        {SOCK.map((x, i) => <g key={i}>
          <ellipse cx={x} cy={CH.y + 4} rx={66} ry={20} fill="#e6dfcf" stroke="#b9b1a0" strokeWidth={2} />
          <ellipse cx={x} cy={CH.y + 4} rx={40} ry={11} fill="#3a2614" />
          <text x={x} y={CH.y + 70} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill="#f3d2a8">{i}</text>
        </g>)}
        {[[0, pA, 'pr'], [1, pB, 'pr']].map(([i, p, k]) => <text key={i as number} x={SOCK[i as number]} y={CH.y + 112} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.ink}
          opacity={S.lin(k as string, 12, (i as number) * 24 + 10)}>priority {p}</text>)}
        {/* the chips, before they become valves */}
        {chipsO > 0 ? <>
          <TaskChip x={SOCK[0]} y={340} t="A" p={pA} o={chipsO} />
          <TaskChip x={SOCK[1]} y={340} t="B" p={pB} o={chipsO} />
        </> : null}
        {S.on('fn') ? <Valve x={SOCK[0]} y={lerp(420, CH.y + 4, seatA)} t="A" p={pA} glow={fil(seatA)} twist={S.lin('fn', 8, 20)} /> : null}
        {S.on('fn') ? <g opacity={S.lin('fn', 10)}><Valve x={SOCK[1]} y={lerp(420, CH.y + 4, seatB)} t="B" p={pB} glow={fil(seatB)} twist={S.lin('pr', 8, 44)} /></g> : null}
        {/* BASEPRI register block and the trace from R1's cap */}
        <g opacity={S.lin('bp', 12)}>
          <rect x={1170} y={CH.y + 30} width={180} height={100} rx={8} fill="#1b1308" stroke={C.copper} strokeWidth={3} />
          <text x={1260} y={CH.y + 66} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.copper}>BASEPRI</text>
          <text x={1260} y={CH.y + 112} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={800} fill="#ffcf8a">{bp}</text>
        </g>
        <g opacity={S.lin('bp', 14)}><Thermometer sc={RS} level={0} ghost={ghost > 0.05 ? ghost : null} /></g>
        {trace > 0 ? <path d={`M ${RS.x} ${yOf(RS, 5.6) - 30} L ${RS.x} ${yOf(RS, 5.6) - 70} L 1260 ${yOf(RS, 5.6) - 70} L 1260 ${CH.y + 30}`} fill="none" stroke={C.copper} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - trace} /> : null}
      </Svg>
      <div style={{position: 'absolute', left: 120, top: 236, fontFamily: MONO, fontSize: 32, color: C.ink, lineHeight: 1.55}}>
        <div style={{opacity: S.lin('fn', 12)}}>v[i].fn = t</div>
        <div style={{opacity: S.lin('pr', 12)}}>v[i].priority = p(t)</div>
        <div style={{opacity: S.lin('bp', 12), fontFamily: FONT, fontWeight: 700, color: C.copper}}><Pi /> → BASEPRI</div>
      </div>
      <Lab x={120} y={880} s={30} c={C.ink} o={S.lin('choice', 12)} wt={600}>the choice of vectors: the programmer's</Lab>
    </>
  );
};
void SERIF;
