// Chapters 4–5: 5-1 (the rope with no end), 6-1 (the tower in full light), 7-1 (every bell rings).
import React from 'react';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {Fx} from '../fx';
import {Title, Src, paint} from '../pat';
import {Tower, LeverBox, Counter, FlagHook, Scaffold, R, BRONZE, LINE, swingAt, mix, clamp01, TIMER_BODY, WORKER_EXIT, PWR, Small, Chip} from '../tower';
import {TitleCard} from './a';

// ---------------------------------------------------------------- 5-1 · the rope with no end
/** A bell rope run as a closed loop over a wheel (the plain loop), or cut, hanging loose. */
const RopeWheel: React.FC<{x: number; y: number; turn: number; cut?: boolean; c?: string}> = ({x, y, turn, cut, c = BRONZE}) => (
  <svg width={300} height={300} viewBox="-150 -60 300 300" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    <circle cx={0} cy={0} r={54} fill="none" stroke={LINE} strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5].map(i => {
      const a = (turn + i * 60) * Math.PI / 180;
      return <line key={i} x1={0} y1={0} x2={Math.cos(a) * 50} y2={Math.sin(a) * 50} stroke={LINE} strokeWidth={3} />;
    })}
    <circle cx={0} cy={0} r={8} fill={LINE} />
    {cut ? (
      <>
        <path d="M -56 0 A 56 56 0 0 1 56 0" fill="none" stroke={c} strokeWidth={5} />
        <line x1={-56} y1={0} x2={-56} y2={200} stroke={c} strokeWidth={5} />
        <line x1={56} y1={0} x2={56} y2={96} stroke={c} strokeWidth={5} />
        <path d="M 56 96 q 6 14 -4 26" fill="none" stroke={C.red} strokeWidth={5} />
      </>
    ) : (
      <>
        <path d="M -56 0 A 56 56 0 0 1 56 0 L 56 200 A 56 20 0 0 1 -56 200 Z" fill="none" stroke={c} strokeWidth={5} />
        {/* a marker that runs round the loop */}
        {(() => {
          const L = Math.PI * 56 + 200 + Math.PI * 40 + 200;
          let d = ((turn * 2) % L + L) % L;
          let px = 0, py = 0;
          if (d < Math.PI * 56) { const a = Math.PI + d / 56; px = Math.cos(a) * 56; py = Math.sin(a) * 56; }
          else if ((d -= Math.PI * 56) < 200) { px = 56; py = d; }
          else if ((d -= 200) < Math.PI * 40) { const a = d / 40; px = 56 * Math.cos(a); py = 200 + 20 * Math.sin(a); }
          else { d -= Math.PI * 40; px = -56; py = 200 - d; }
          return <circle cx={px} cy={py} r={9} fill={R.prio} />;
        })()}
      </>
    )}
  </svg>
);
export const S0401: React.FC = () => {
  const S = useS();
  const lamp = S.on('handler', 30) ? 0.5 + 0.5 * Math.sin(S.f / 5) : 0;
  return (
    <>
      <Title at="body">A task that ends</Title>
      <In at="body" x={1000} y={190} w={860} from="left">
        <Chip c={R.prio} mono s={20}>pragma Restrictions (No_Task_Termination);</Chip>
        <T s={28} w={700} c={C.red} style={{marginTop: 14}}>if a task ends anyway: up to the compiler</T>
        <T s={22} w={500} c={C.dim}>implementation-defined</T>
      </In>
      <Src x={100} y={190} w={860} s={22} title="task body Timer" lines={TIMER_BODY} at="rope" hl={[{at: 'rope', a: 6, b: 10, c: C.green}]} />
      <Small x={104} y={616} at="rope" d={8}>end-of-line comments omitted</Small>
      <In at="rope" d={14} x={0} y={0} from="fade">
        <RopeWheel x={1000} y={380} turn={S.f * 4} />
        <div style={{position: 'absolute', left: 1236, top: 600, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.green, whiteSpace: 'nowrap'}}>a plain loop</div>
      </In>
      {/* the termination handler: it reports, the bell stays stopped */}
      <In at="handler" x={1380} y={380} w={470} from="left">
        <div style={{borderRadius: 14, border: `2px solid ${C.line}`, background: '#111318', padding: '12px 18px', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.text}}>Ada.Task_Termination</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12}}>
            <div style={{width: 30, height: 30, borderRadius: 99, background: rgba(C.amber, 0.25 + 0.75 * lamp), boxShadow: lamp > 0.5 ? `0 0 18px ${C.amber}` : 'none', border: `2px solid ${C.amber}`}} />
            <T s={22} w={600} c={C.dim}>a task ended: reported</T>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 8}}>
            <svg width={30} height={30} viewBox="-40 0 80 84"><path d="M -8 2 L 8 2 L 10 10 C 30 14 30 50 36 66 L 40 74 L -40 74 L -36 66 C -30 50 -30 14 -10 10 Z" fill={rgba(C.dim, 0.2)} stroke={C.dim} strokeWidth={5} /></svg>
            <T s={22} w={600} c={C.red}>the bell stays stopped</T>
          </div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.green, marginTop: 8}}>corrected · in Ada since 2005 (C.7.3)</div>
        <T s={26} w={800} c={C.text} style={{marginTop: 6}}>reporting isn't preventing</T>
      </In>
      <Src x={100} y={680} w={620} s={22} title="task body Worker · for example" lines={WORKER_EXIT} at="code" hl={[{at: 'ans', a: 5, b: 5, c: C.red}]} />
      <Ring x={900} y={800} />
      <In at="ans" d={10} x={1000} y={700} from="fade">
        <RopeWheel x={0} y={0} turn={0} cut />
        <div style={{position: 'absolute', left: 230, top: 90, width: 560, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red}}>a way out is a way to stop</div>
        <div style={{position: 'absolute', left: 230, top: 140, width: 560, fontFamily: FONT, fontSize: 22, color: C.dim}}>the final loop must be plain: no exit statement</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · the tower in full light
const ROWS: [string, string][] = [
  ['unhandled exceptions', 'prove every task and protected object free of run-time errors'],
  ['ceiling violation', 'static priorities, so every call can be checked'],
  ['two tasks on one object', 'each task declares what it suspends on'],
  ['blocking inside a protected action', 'procedures that may delay or suspend must say so'],
  ['unprotected sharing', 'shared state is declared protected; the rest belongs to one task'],
  ['elaboration races', 'tasks initialise their own data; protected data at its declaration'],
  ['a missing task', 'whole-program flow, checked against the main program'],
  ['a task that ends', 'every task body ends in a plain loop'],
];
/** marker positions (tower-local) for the eight incidents */
const MARK: [number, number][] = [[230, 236], [350, 530], [92, 720], [462, 540], [480, 440], [255, 770], [452, 210], [300, 480]];
export const S0501: React.FC = () => {
  const S = useS();
  const TX = 80, TY = 150, TS = 0.86;
  const FXX = 30, FXY = 110, FXW = 610, FXH = 860;
  const k = mix(0.28, 1, S.ease('sharp', 44));
  const specs = S.lin('specs', 16);
  const rowOn = (i: number) => S.on('t' + (i + 1));
  const tower = (
    <Tower x={TX - FXX} y={TY - FXY} s={TS} tick={S.f * 3} walls={1 - 0.8 * specs} hooks={[430]}
      bells={[{x: 130, floor: 0, swing: swingAt(S.f, 0, 10), bellO: 1 - 0.75 * specs}, {x: 230, floor: 1, stopped: true, bellO: 1 - 0.75 * specs}, {x: 330, floor: 2, ropeCut: true, swing: swingAt(S.f, 2, 10), bellO: 1 - 0.75 * specs}]}>
      <LeverBox x={370} y={504} ceilingY={650} />
      <text x={314} y={648} textAnchor="end" fill={R.prio} fontFamily={MONO} fontSize={19} fontWeight={800}>ceiling 5</text>
      <Counter x={480} y={480} r={22} val="?" c={C.red} />
      <FlagHook x={92} y={732} />
      <Scaffold x={150} y={760} w={210} h={88} />
      {MARK.map(([mx, my], i) => {
        const g = rowOn(i) ? S.lin('t' + (i + 1), 12) : 0;
        const col = g > 0.5 ? C.green : C.red;
        return (
          <g key={i}>
            <circle cx={mx} cy={my} r={17} fill={rgba(col, 0.25)} stroke={col} strokeWidth={3} />
            <text x={mx} y={my + 7} textAnchor="middle" fill={col} fontFamily={MONO} fontSize={19} fontWeight={800}>{i + 1}</text>
          </g>
        );
      })}
    </Tower>
  );
  return (
    <>
      <Title at="tower">Ruled out before it runs</Title>
      <In at="tower" x={0} y={0} from="fade">
        {k < 0.995 ? (
          <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={[contrast({amount: k})]}>{tower}</Fx>
        ) : <div style={{position: 'absolute', left: FXX, top: FXY, width: FXW, height: FXH}}>{tower}</div>}
      </In>
      <In at="specs" d={6} x={150} y={TY + 40} from="fade"><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: R.ann, background: rgba(C.bg, 0.85), padding: '4px 12px', borderRadius: 8}}>specs only</div></In>
      {/* the table */}
      <In at="sharp" d={20} x={680} y={170} w={1180} from="fade">
        <div style={{display: 'flex', fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', borderBottom: `2px solid ${C.line}`, paddingBottom: 6}}>
          <div style={{width: 420}}>hazard</div><div>ruled out by</div>
        </div>
      </In>
      {ROWS.map(([h, a], i) => (
        <In key={i} at={'t' + (i + 1)} x={680} y={214 + i * 62} w={1180} from="left">
          <div style={{display: 'flex', alignItems: 'center', color: C.text, height: 58, borderBottom: `1px solid ${rgba(C.line, 0.6)}`}}>
            <div style={{width: 40, fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.green}}>{i + 1}</div>
            <div style={{width: 380, fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.red}}>{h}</div>
            <div style={{width: 760, fontFamily: FONT, fontSize: 23, fontWeight: 600, color: C.green, lineHeight: 1.15}}>{a}</div>
          </div>
        </In>
      ))}
      <Src x={680} y={738} w={760} s={19} title="ProcessWhenReady · a task type" lines={PWR} at="decl" hl={[{at: 'decl', a: 5, b: 5, c: R.ann}]} />
      <Small x={1460} y={748} at="decl" d={8}>a task type</Small>
      <In at="decl" d={16} x={1460} y={790} w={400} from="fade"><T s={24} w={700} c={R.ann}>each task says what it waits on</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 7-1 · every bell rings
export const S0502: React.FC = () => {
  const S = useS();
  const TX = 1200, TY = 130, TS = 0.82;
  const order = Math.floor(S.f / 14) % 4;
  const arcs = Array.from({length: 4}, (_, i) => ((S.f + i * 22) % 88) / 88);
  const ROWS2: [string, string, string][] = [
    ['Ravenscar', 'fixed tasks and shared objects, ceiling locking, FIFO within priorities, absolute delays', R.task],
    ['still possible', 'silent exceptions, four concurrency errors, unprotected sharing, elaboration races, missing tasks, tasks that end', C.red],
    ['RavenSPARK', 'a stricter subset plus annotations, checked from specifications, before the program runs', C.green],
  ];
  const back = 1 - 0.72 * S.lin('title', 14);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: back}}>
      {ROWS2.map(([h, t, c], i) => (
        <In key={i} at="recap" d={i * 40} x={100} y={150 + i * 170} w={960} from="left">
          <div style={{borderLeft: `6px solid ${c}`, paddingLeft: 20, color: C.text}}>
            <T s={34} w={800} c={c}>{h}</T>
            <T s={26} w={500} c={C.text} style={{marginTop: 6}}>{t}</T>
          </div>
        </In>
      ))}
      <In at="note" x={100} y={680} w={960} from="up">
        <div style={{fontFamily: MONO, fontSize: 28, whiteSpace: 'pre'}}>{paint('--# global in out P.State;', 'n')}</div>
        <div style={{fontFamily: MONO, fontSize: 18, color: C.dim, marginTop: 8}}>SPARK's classic comment-style annotations</div>
      </In>
      <In at="line" x={100} y={820} w={1000} from="up"><T s={30} w={700} c={C.text}>Fix the tasks, fix the rules, and let the Examiner check every bell before the tower rings.</T></In>
      <In at="recap" x={0} y={0} from="fade">
        <Tower x={TX} y={TY} s={TS} tick={S.f * 3} hooks={[]}
          bells={[130, 230, 330, 430].map((x, i) => ({x, floor: i % 3, swing: (order === i ? 1 : 0.25) * swingAt(S.f, i * 1.6, 16), c: R.task}))}>
          <LeverBox x={152} y={504} ceilingY={FLOOR_Y0} ceilingLabel="" ceilC={C.green} />
          {/* plain sound arcs from the right louvres (drawn, no effect) */}
          {arcs.map((p, i) => (
            <path key={i} d={`M ${520 + 20 + p * 160} ${180} A ${40 + p * 160} ${40 + p * 160} 0 0 1 ${520 + 20 + p * 160} ${340}`} fill="none" stroke={rgba(R.task, 0.7 * (1 - p))} strokeWidth={3} />
          ))}
        </Tower>
      </In>
      </div>
      <TitleCard at="title" />
    </>
  );
};
const FLOOR_Y0 = 418;
void clamp01; void MONO;
