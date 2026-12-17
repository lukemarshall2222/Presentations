// Chapter 5: What the policy guarantees (S0501-S0505).
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, H, rgba, useS, Svg, Ring} from '../kit';
import {Fx, Lab, Def, Pool, BenchTop, Illus, Question, Thermometer, TaskChip, Badge, R1, besideR1, lerp, clamp01, yOf, MATH, SERIF} from '../bench';
import {V, fmtInt} from '../values';

const Pi = () => <i style={{fontFamily: MATH}}>Π</i>;
const N = V.nested;

// ================================================================ S0501 Locks that nest: washers on a peg
const PEG = {x: 1170, y: 800};
const Washer: React.FC<{x: number; y: number; n: number; face?: number; o?: number}> = ({x, y, n, face = 0, o = 1}) => (
  <g opacity={o} transform={`translate(${x}, ${y})`}>
    <ellipse cx={0} cy={8} rx={78} ry={20} fill="#8a6c2c" />
    <ellipse cx={0} cy={0} rx={78} ry={20 + 34 * face} fill="url(#washG)" stroke="#e6c873" strokeWidth={2} />
    <ellipse cx={0} cy={0} rx={20} ry={6 + 9 * face} fill="#1a1208" />
    <text x={face > 0.5 ? 46 : 52} y={face > 0.5 ? 12 : 7} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={face > 0.5 ? 32 : 20} fill="#2a1f0a">{n}</text>
  </g>
);
export const S0501: React.FC = () => {
  const S = useS();
  const L = N.levels;
  const steps = ['l1', 'l2', 'u2', 'u1'];
  let level = L[0];
  steps.forEach((k, i) => { level = lerp(level, L[i + 1], S.ease(k, 22, 6)); });
  // washers: [the level it found, the cue it went on, the cue it came off]
  const W: [number, string, string][] = [[L[0], 'l1', 'u1'], [L[1], 'l2', 'u2']];
  const seq = steps.reduce((n, k, i) => (S.on(k) ? i + 1 : n), 0);
  const glint = S.on('glint') ? Math.sin(Math.PI * clamp01((S.f - S.at('glint')) / 30)) : 0;
  return (
    <>
      <Pool x={1300} y={560} />
      <BenchTop y={866} />
      <H at={0}>Locks that nest</H>
      <Svg>
        <defs><radialGradient id="washG" cx="0.4" cy="0.3"><stop offset="0" stopColor="#f0d488" /><stop offset="1" stopColor="#a8883c" /></radialGradient></defs>
        <Thermometer sc={R1} level={level} />
        <g opacity={S.ease('peg', 14)}>
          <ellipse cx={PEG.x} cy={PEG.y + 12} rx={110} ry={26} fill="#3a2c12" stroke={C.brass} strokeWidth={3} />
          <rect x={PEG.x - 12} y={PEG.y - 230} width={24} height={240} rx={8} fill="#c8a24a" stroke="#e6c873" strokeWidth={2} />
          {glint > 0 ? <rect x={PEG.x - 6} y={PEG.y - 222} width={8} height={220} rx={4} fill={rgba('#ffffff', 0.8 * glint)} /> : null}
        </g>
        {W.map(([n, on, off], k) => {
          if (!S.on(on)) return null;
          const drop = S.sp(on, 0, {damping: 12, stiffness: 150});
          const lift = S.ease(off, 30);
          const y = lerp(PEG.y - 320, PEG.y - 14 - k * 38, drop) - lift * 200;
          const x = PEG.x - lift * 250;
          const face = clamp01(lift * 2.2);
          return <Washer key={k} x={x} y={y} n={n} face={face} o={1 - S.lin(off, 14, 34)} />;
        })}
      </Svg>
      <div style={{position: 'absolute', left: 130, top: 250, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.ink, lineHeight: 1.5}}>
        <div style={{opacity: S.lin('peg', 12, 30)}}>A = {N.prio.A}, B = {N.prio.B}, C = {N.prio.C}</div>
      </div>
      <Illus x={130} y={208} at="peg" d={30} />
      <Svg>
        {S.on('r1') ? <g opacity={S.lin('r1', 12)}><Badge x={180} y={420} name="R1" ceil={N.ceilings.R1} s={1.1} /></g> : null}
        {S.on('r2') ? <g opacity={S.lin('r2', 12)}><Badge x={180} y={530} name="R2" ceil={N.ceilings.R2} s={1.1} /></g> : null}
      </Svg>
      <Lab x={240} y={402} s={28} c={C.muted} o={S.lin('r1', 12)} wt={600}>used by A and B: <i style={{fontFamily: MATH, color: C.ink}}>π</i>(R1) = {N.ceilings.R1}</Lab>
      <Lab x={240} y={512} s={28} c={C.muted} o={S.lin('r2', 12)} wt={600}>used by A and C: <i style={{fontFamily: MATH, color: C.ink}}>π</i>(R2) = {N.ceilings.R2}</Lab>
      <div style={{position: 'absolute', left: 130, top: 700, fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.ink}}>
        {seq > 0 ? <><Pi />: </> : null}{L.slice(0, seq + (seq > 0 ? 1 : 0)).map((v, i) => <span key={i}>{i ? <span style={{color: C.muted}}> → </span> : null}<span style={{color: C.spirit}}>{v}</span></span>)}
      </div>
    </>
  );
};

// ================================================================ S0502 Which one runs? (pause beat)
export const S0502: React.FC = () => {
  const S = useS();
  const P = V.pause3;
  const cRise = S.ease('a', 26), bRise = S.ease('a', 26, 14);
  const cx = besideR1(1), bx = besideR1(2);
  const base = yOf(R1, 0) + 70;
  return (
    <>
      <Pool x={R1.x - 250} y={540} />
      <BenchTop y={866} />
      <Question w={880}>A holds only R1, so <Pi /> = {P.PI}. B (priority {N.prio.B}) and C (priority {N.prio.C}) are both requested. Which runs?</Question>
      <Svg>
        <Thermometer sc={R1} level={P.PI} />
        <TaskChip x={besideR1()} y={yOf(R1, N.prio.A)} t="A" p={N.prio.A} lit={0.4} badge={<Badge name="R1" s={0.7} />} />
        <TaskChip x={cx} y={lerp(base, yOf(R1, N.prio.C), cRise)} t="C" p={N.prio.C} lit={S.lin('a', 10, 26)} />
        <TaskChip x={bx} y={lerp(base, yOf(R1, N.prio.B), bRise)} t="B" p={N.prio.B} lit={0} />
        {S.on('a', 40) ? <line x1={bx + 56} x2={R1.x - 20} y1={yOf(R1, P.PI)} y2={yOf(R1, P.PI)} stroke={C.red} strokeWidth={2} opacity={S.lin('a', 10, 40)} /> : null}
      </Svg>
      <Lab x={bx - 60} y={yOf(R1, P.PI) + 36} s={24} c={C.red} o={S.lin('a', 10, 44)} mono>{N.prio.B} &gt; {P.PI}? no</Lab>
      <Ring x={1790} y={190} r={56} />
    </>
  );
};

// ================================================================ S0503 Priority inversion, with a limit: the long shadow
const LP = {x: 170, y: 270, w: 1580, h: 520};
const T0 = 0, T1 = 8;
const tx = (t: number) => LP.x + 170 + (t - T0) / (T1 - T0) * (LP.w - 230);
const LANE = {B: 360, A: 560, h: 74};
export const S0503: React.FC = () => {
  const S = useS();
  const Ln = V.lanes;
  const sh = S.ease('shadow', 30);
  const [c0, c1] = Ln.A_cs[0];
  const [p0, p1] = Ln.B_pending[0];
  const ghostO = S.lin('chain', 14);
  const brk = (a: number, b: number, y: number, label: string, o: number, col: string) => o > 0 ? <g opacity={o}>
    <path d={`M ${tx(a)} ${y} l 0 14 L ${tx(b)} ${y + 14} l 0 -14`} fill="none" stroke={col} strokeWidth={3} />
    <text x={(tx(a) + tx(b)) / 2} y={y + 48} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={col}>{label}</text>
  </g> : null;
  return (
    <>
      <H at={0}>Priority inversion, with a limit</H>
      {/* the tracing-paper panel: lighter than the bench, so a shadow can show */}
      <div style={{position: 'absolute', left: LP.x, top: LP.y, width: LP.w, height: LP.h, background: '#e8e3d6', borderRadius: 8, opacity: S.ease('lanes', 14)}} />
      <Svg>
        <g opacity={S.ease('lanes', 14)}>
          {(['B', 'A'] as const).map(t => <g key={t}>
            <rect x={tx(0)} y={LANE[t]} width={tx(T1) - tx(0)} height={LANE.h} fill={rgba('#8b949e', 0.12)} />
            <text x={LP.x + 40} y={LANE[t] + 48} fontFamily={FONT} fontWeight={800} fontSize={34} fill="#2a2f36">{t} <tspan fontSize={24} fontWeight={600} fill="#59616b">p {t === 'A' ? V.example.pA : V.example.pB}</tspan></text>
          </g>)}
          {Array.from({length: T1 + 1}, (_, t) => <g key={t}>
            <line x1={tx(t)} x2={tx(t)} y1={LANE.A + LANE.h + 8} y2={LANE.A + LANE.h + 20} stroke="#59616b" strokeWidth={2} />
            <text x={tx(t)} y={LP.y + LP.h - 36} textAnchor="middle" fontFamily={MONO} fontSize={24} fill="#59616b">{t}</text>
          </g>)}
          <text x={tx(T1) + 8} y={LP.y + LP.h - 36} fontFamily={FONT} fontSize={20} fill="#59616b">ticks</text>
          {Ln.A_run.map(([a, b], i) => <rect key={i} x={tx(a)} y={LANE.A + 10} width={tx(b) - tx(a)} height={LANE.h - 20} rx={6} fill={rgba(C.teal, 0.75)} />)}
          {Ln.B_run.map(([a, b], i) => <rect key={i} x={tx(a)} y={LANE.B + 10} width={tx(b) - tx(a)} height={LANE.h - 20} rx={6} fill={rgba(C.coral, 0.85)} />)}
          <rect x={tx(p0)} y={LANE.B + 10} width={tx(p1) - tx(p0)} height={LANE.h - 20} rx={6} fill="none" stroke={C.coral} strokeWidth={3} strokeDasharray="8 6" />
          <text x={(tx(p0) + tx(p1)) / 2} y={LANE.B + 46} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill="#8a3e1e">pending</text>
        </g>
      </Svg>
      {/* the critical section (and, later, a dimmer one further right) cast long shadows up into B's lane */}
      <Fx x={LP.x} y={LP.y} w={LP.w} h={LP.h} effects={sh > 0 ? [longShadows({angle: 282, length: (LANE.A - LANE.B) * sh * 1.02, color: '#2c3a55', opacity: 0.6})] : []}>
        <div style={{position: 'absolute', left: tx(c0) - LP.x, top: LANE.A + 6 - LP.y, width: tx(c1) - tx(c0), height: LANE.h - 12, background: C.slate, borderRadius: 6, opacity: S.ease('lanes', 14)}} />
        {ghostO > 0 ? <div style={{position: 'absolute', left: tx(6.15) - LP.x, top: LANE.A + 6 - LP.y, width: tx(6.85) - tx(6.15), height: LANE.h - 12, background: rgba(C.slate, 0.55), borderRadius: 6, opacity: ghostO}} /> : null}
      </Fx>
      <Svg>
        <text x={(tx(c0) + tx(c1)) / 2} y={LANE.A + 46} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={800} fill="#0d1117" opacity={S.ease('lanes', 14)}>holds R</text>
        {brk(p0, p1, LANE.B + LANE.h + 4, String(V.wait.B), S.lin('w2', 12), '#8a3e1e')}
        {brk(c0, c1, LANE.A + LANE.h + 26, String(V.wait.A_cs), S.lin('w3', 12), '#2c3a55')}
      </Svg>
      <Lab x={LP.x + 20} y={LP.y + 14} s={20} c="#59616b" o={S.lin('lanes', 12)} wt={700}>THE RUN FROM BEFORE</Lab>
      <div style={{position: 'absolute', left: LP.x, top: LP.y + LP.h + 26, width: LP.w, display: 'flex', gap: 48, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.ink}}>
        <span style={{opacity: S.lin('w2', 12)}}>B waited <b style={{color: C.coral}}>{V.wait.B}</b> ticks</span>
        <span style={{opacity: S.lin('w3', 12)}}>A's critical section: <b style={{color: C.slate}}>{V.wait.A_cs}</b> ticks</span>
        <span style={{opacity: S.lin('chain', 12, 10)}}>at most <b style={{color: C.brass}}>one</b> critical section</span>
      </div>
      <Def at="shadow" d={20} term="priority inversion" y={226}>a lower-priority task delaying a higher one</Def>
    </>
  );
};

// ================================================================ S0504 One shared stack: slides in a slide box
const BOXX = 980, BOXY = 260, BOXW = 360, SLOT = 46, NSLOT = 11;
const slotY = (k: number) => BOXY + 20 + (NSLOT - 1 - k) * SLOT;
const SlideG: React.FC<{x: number; y: number; label: string; col: string; fh: number}> = ({x, y, label, col, fh}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={0} y={0} width={BOXW - 40} height={SLOT - 8} rx={4} fill={rgba(C.glass, 0.3)} stroke={rgba(C.glass, 0.8)} strokeWidth={2} />
    <rect x={14} y={6} width={fh} height={SLOT - 20} rx={3} fill={col} />
    <text x={BOXW - 60} y={SLOT - 16} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.ink}>{label}</text>
  </g>
);
export const S0504: React.FC = () => {
  const S = useS();
  const frames = [{t: 'idle', c: '#6e7681', k: 'nest', d: 0, out: null as null | [string, number], fh: 90},
    {t: 'A', c: C.teal, k: 'nest', d: 14, out: ['fin', 24] as [string, number], fh: 150},
    {t: 'B', c: C.coral, k: 'nest', d: 28, out: ['fin', 0] as [string, number], fh: 120}];
  const ghost = S.lin('ghost', 14) * (1 - S.lin('ghost', 14, 70));
  return (
    <>
      <Pool x={BOXX + BOXW / 2} y={560} />
      <BenchTop y={866} />
      <H at={0}>One shared stack</H>
      <Svg>
        <g opacity={S.ease('box', 14)}>
          <rect x={BOXX} y={BOXY} width={BOXW} height={NSLOT * SLOT + 40} rx={10} fill="#3a2614" stroke="#8a5a34" strokeWidth={5} />
          {Array.from({length: NSLOT}, (_, k) => <line key={k} x1={BOXX + 10} x2={BOXX + 26} y1={slotY(k) + SLOT - 4} y2={slotY(k) + SLOT - 4} stroke="#8a5a34" strokeWidth={3} />)}
        </g>
        {frames.map((fr, k) => {
          if (!S.on(fr.k, fr.d)) return null;
          const inP = S.ease(fr.k, 18, fr.d);
          const outP = fr.out ? S.ease(fr.out[0], 18, fr.out[1]) : 0;
          const x = BOXX + 20 + (1 - inP) * 500 + outP * 500;
          return <g key={k} opacity={1 - outP}><SlideG x={x} y={slotY(k)} label={fr.t} col={fr.c} fh={fr.fh} /></g>;
        })}
        {/* the ghost: one stack per task, each sized for its worst case, mostly unused */}
        {ghost > 0 ? <g opacity={0.6 * ghost}>
          <defs><pattern id="hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={12} stroke="#8b949e" strokeWidth={2} /></pattern></defs>
          {frames.map((fr, k) => {
            const x = 160 + k * 260, h = 380, y = 380;
            return <g key={k}>
              <rect x={x} y={y} width={200} height={h} rx={8} fill={rgba(C.glass, 0.08)} stroke="#8b949e" strokeWidth={3} />
              <rect x={x + 6} y={y + 6} width={188} height={h - 76} fill="url(#hatch)" opacity={0.6} />
              <rect x={x + 6} y={y + h - 64} width={188} height={58} rx={4} fill={fr.c} />
              <text x={x + 100} y={y + h + 40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#8b949e">{fr.t}'s stack</text>
            </g>;
          })}
        </g> : null}
      </Svg>
      <Lab x={BOXX + BOXW + 40} y={BOXY + 20} s={34} c={C.ink} o={S.lin('box', 12, 10)}>one stack</Lab>
      <Lab x={BOXX + BOXW + 40} y={BOXY + 70} s={24} c={C.muted} o={S.lin('nest', 12, 10)} wt={600} w={480}>each new task's frame placed on the last</Lab>
      <Lab x={160} y={330} s={26} c={C.muted} o={ghost} wt={700}>one stack per task</Lab>
    </>
  );
};

// ================================================================ S0505 Why nothing ever waits for a lock: three rails, pinned
const RAILS = [
  {k: 'p1', t: <>starts only if <i style={{fontFamily: MATH}}>p</i> &gt; <Pi /></>},
  {k: 'p2', t: <>if one of its resources were held, <Pi /> ≥ <i style={{fontFamily: MATH}}>p</i></>},
  {k: 'p3', t: <>so all of its resources are free</>},
];
export const S0505: React.FC = () => {
  const S = useS();
  const pin = S.sp('p3', 30, {damping: 12, stiffness: 160});
  const tag = S.sp('dr', 28, {damping: 7, stiffness: 70});
  const RX = 280, RW = 1360;
  return (
    <>
      <Pool x={960} y={520} />
      <BenchTop y={866} />
      <H at={0}>Why nothing ever waits for a lock</H>
      <Svg>
        {RAILS.map((r, i) => <g key={i} opacity={S.ease('rails', 14, i * 4)}>
          <rect x={RX} y={330 + i * 130} width={RW} height={16} rx={8} fill="#a88a3c" stroke="#e6c873" strokeWidth={2} />
        </g>)}
        {S.on('p3', 30) ? <g transform={`translate(0, ${(1 - pin) * -260})`} opacity={Math.min(1, pin * 2)}>
          <rect x={RX + RW - 70} y={290} width={16} height={330} rx={6} fill="#d8b65a" stroke="#f0d488" strokeWidth={2} />
          <circle cx={RX + RW - 62} cy={288} r={16} fill="#d8b65a" stroke="#f0d488" strokeWidth={2} />
        </g> : null}
      </Svg>
      {RAILS.map((r, i) => {
        if (!S.on(r.k)) return null;
        const p = S.ease(r.k, 22);
        return <div key={i} style={{position: 'absolute', left: RX + 30 + (1 - p) * 700, top: 330 + i * 130 - 50, width: 1000, opacity: Math.min(1, p * 2), boxSizing: 'border-box', padding: '10px 22px',
          background: 'linear-gradient(180deg, #e0c070, #a88a3c)', border: '2px solid #f0d488', borderRadius: 8, fontFamily: SERIF, fontSize: 34, fontWeight: 700, color: '#2a1f0a'}}>{r.t}</div>;
      })}
      <div style={{position: 'absolute', left: RX, top: 720, display: 'flex', gap: 60, fontFamily: SERIF, fontSize: 42, fontWeight: 800}}>
        <span style={{color: C.brass, opacity: S.lin('dl', 12), textShadow: S.on('dl') ? `0 0 18px ${rgba(C.light, 0.5)}` : undefined}}>no deadlock</span>
        <span style={{color: C.brass, opacity: S.lin('dr', 12), textShadow: S.on('dr') ? `0 0 18px ${rgba(C.light, 0.5)}` : undefined}}>no data race</span>
      </div>
      {S.on('dr', 28) ? <div style={{position: 'absolute', left: 1230, top: 690, transformOrigin: '50% -60px', transform: `translate(${(1 - tag) * -500}px, ${(1 - tag) * 200}px) rotate(${(1 - tag) * 25}deg)`}}>
        <div style={{position: 'absolute', left: 140, top: -60, width: 2, height: 60, background: '#cfc6b0'}} />
        <div style={{background: '#efe6cf', color: '#2a1f0a', fontFamily: FONT, fontWeight: 700, fontSize: 25, padding: '10px 18px', borderRadius: 6, border: '2px solid #b9a77a', whiteSpace: 'nowrap'}}>
          {fmtInt(V.start_safety_cases)} cases tried: 0 exceptions</div>
      </div> : null}
    </>
  );
};
