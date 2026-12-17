// Chapter 2, run-time errors: 3-1 (a bell goes silent) and 3-2 (four incidents, then one strike).
import React from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg} from '../kit';
import {Fx} from '../fx';
import {Title, Src} from '../pat';
import {Tower, LeverBox, FlagHook, Ringer, R, LINE, BRONZE, swingAt, mix, clamp01, IRQ_PT, IRQ_BODY, STACK_OWN, Small} from '../tower';

const BX = [150, 280, 410];

// ---------------------------------------------------------------- 3-1 · a bell goes silent
const CODE = [
  ['Total := Total + Sample;', 'Put (Total);'],
  ['Index := Index + 1;', 'Table (Index) := V;'],
  ['Level := Read_Sensor;', 'Show (Level);'],
];
export const S0201: React.FC = () => {
  const S = useS();
  const TX = 90, TY = 150, TS = 0.85;
  const errAt = S.at('error');
  const stop = S.on('error', 16);
  const sw = (i: number) => (i === 1 && stop ? swingAt(errAt + 16, i * 2) : swingAt(S.f, i * 2, 16));
  const off = S.on('error', 18) ? clamp01(S.lin('error', 12, 18)) : 0;   // the signal goes
  const fold = S.on('error', 30) ? clamp01(S.lin('error', 14, 30)) : 0;  // then the picture folds to a line and goes dark
  const PY = [190, 410, 630];
  return (
    <>
      <Title at="panels">What can still go wrong</Title>
      <In at="panels" x={0} y={0} from="fade">
        <Tower x={TX} y={TY} s={TS} tick={S.f * 3} bells={BX.map((x, i) => ({x, floor: i, swing: sw(i), stopped: i === 1 && stop}))} />
      </In>
      {/* one code panel per task, joined to its bell */}
      <Svg>
        {PY.map((py, i) => S.on('panels', i * 8) ? (
          <line key={i} x1={TX + BX[i] * TS} y1={TY + 230 * TS} x2={640} y2={py + 60} stroke={rgba(R.task, 0.45)} strokeWidth={2} strokeDasharray="5 6" opacity={S.lin('panels', 12, i * 8)} />
        ) : null)}
      </Svg>
      {PY.map((py, i) => {
        const bad = i === 1 && S.on('error');
        return (
          <In key={i} at="panels" d={i * 8} x={640} y={py} w={520} from="left">
            <div style={{position: 'relative', width: 520, height: 150, borderRadius: 14, background: '#111318', border: `2px solid ${bad ? C.red : C.line}`, color: C.text, boxShadow: '0 14px 34px rgba(0,0,0,0.45)'}}>
              <div style={{fontFamily: MONO, fontSize: 17, color: C.dim, padding: '8px 16px', borderBottom: `1px solid ${C.line}`}}>task {i + 1} · for example</div>
              <div style={{fontFamily: MONO, fontSize: 24, padding: '10px 16px', lineHeight: 1.45}}>
                {CODE[i].map((l, k) => <div key={k} style={{color: bad && k === 1 ? C.red : C.text, whiteSpace: 'nowrap'}}>{l}</div>)}
              </div>
              {bad ? <div style={{position: 'absolute', right: 14, bottom: 10, fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.red, opacity: S.lin('error', 10)}}>raised Constraint_Error</div> : null}
              {/* green seal for "no run-time errors" */}
              {S.on('prove', i * 12) ? (
                <div style={{position: 'absolute', right: -26, top: -26, width: 96, height: 96, borderRadius: 99, border: `4px solid ${C.green}`, background: rgba(C.bg, 0.92), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', transform: `scale(${0.6 + 0.4 * S.sp('prove', i * 12)})`, opacity: S.lin('prove', 10, i * 12)}}>
                  <div style={{fontFamily: FONT, fontSize: 15, fontWeight: 800, color: C.green, lineHeight: 1.1}}>no run-time<br />errors</div>
                </div>
              ) : null}
            </div>
          </In>
        );
      })}
      {/* each task's status lamp: a tiny screen showing its bell's swing */}
      {PY.map((py, i) => {
        const dead = i === 1;
        const lamp = (
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#0c1a14', border: `2px solid ${C.green}`, overflow: 'hidden'}}>
            <svg width={120} height={80}>
              <path d={Array.from({length: 25}, (_, k) => `${k === 0 ? 'M' : 'L'} ${k * 5} ${40 + 22 * Math.sin(k / 2.4 + (dead && stop ? errAt : S.f) / 5)}`).join(' ')} fill="none" stroke={C.green} strokeWidth={3} />
            </svg>
          </div>
        );
        return (
          <In key={'l' + i} at="panels" d={i * 8 + 6} x={1186} y={py + 35} from="fade">
            {dead && fold >= 1 ? (
              <div style={{position: 'relative', width: 120, height: 80, borderRadius: 10, background: '#07080a', border: `2px solid ${C.line}`}} />
            ) : dead && off > 0.01 ? (
              <div style={{position: 'relative', width: 120, height: 80, borderRadius: 10, background: '#07080a'}}>
                <div style={{position: 'absolute', inset: 0, transform: `scaleY(${1 - 0.97 * fold})`, opacity: 1 - 0.85 * fold}}>
                  <Fx x={0} y={0} w={120} h={80} effects={[tvSignalOff({amount: off})]}>{lamp}</Fx>
                </div>
              </div>
            ) : <div style={{position: 'relative', width: 120, height: 80}}>{lamp}</div>}
          </In>
        );
      })}
      {/* the three effects */}
      <In at="effects" x={1360} y={230} w={500} from="left">
        <T s={26} w={600} c={C.dim}>an unhandled exception, while running:</T>
        {['handler abandoned', 'task gone', 'protected action half done'].map((t, k) => (
          <div key={k} style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.red, marginTop: 16, opacity: S.lin('effects', 10, 10 + k * 14)}}>{t}</div>
        ))}
      </In>
      <In at="prove" d={30} x={1360} y={600} w={500} from="up">
        <T s={26} w={600} c={C.green}>proved free of run-time errors, task by task</T>
        <T s={24} w={500} c={C.dim} style={{marginTop: 10}}>what's left: exceptions only concurrency can cause</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 3-2 · four incidents, then one strike
/** a little two-floor vignette (local 380 × 250) */
const Vig: React.FC<{k: number; o: number}> = ({k, o}) => (
  <svg width={380} height={250} viewBox="0 0 380 250" style={{opacity: o}}>
    <rect x={10} y={10} width={360} height={230} rx={10} fill={rgba('#2a2f3a', 0.45)} stroke={LINE} strokeWidth={2} />
    {k === 0 ? (
      <>
        <line x1={10} y1={110} x2={370} y2={110} stroke={LINE} strokeWidth={2} />
        <text x={24} y={100} fill={R.prio} fontFamily={MONO} fontSize={20} fontWeight={800}>20</text>
        <text x={24} y={228} fill={R.prio} fontFamily={MONO} fontSize={20} fontWeight={800}>5</text>
        <Ringer x={110} floorY={110} reach={120} reachY={40} c={R.task} />
        <LeverBox x={250} y={176} ceilingY={238} c={R.po} />
        <path d="M 236 150 l 14 14 m 0 -14 l -14 14" stroke={C.red} strokeWidth={4} />
      </>
    ) : k === 1 ? (
      <>
        <FlagHook x={190} y={70} />
        <Ringer x={130} floorY={230} reach={40} reachY={-120} c={R.task} />
        <Ringer x={250} floorY={230} reach={-40} reachY={-120} c={R.task} />
        <text x={190} y={56} textAnchor="middle" fill={C.red} fontFamily={FONT} fontSize={22} fontWeight={800}>2 waiting</text>
      </>
    ) : k === 2 ? (
      <>
        <line x1={150} y1={20} x2={150} y2={150} stroke={BRONZE} strokeWidth={3} />
        <Ringer x={164} floorY={230} reach={-14} c={R.task} />
        <Ringer x={230} floorY={230} reach={-20} c={R.task} o={0.85} />
        <Ringer x={296} floorY={230} reach={-20} c={R.task} o={0.7} />
        <text x={262} y={70} textAnchor="middle" fill={C.red} fontFamily={FONT} fontSize={22} fontWeight={800}>queued</text>
      </>
    ) : (
      <>
        <rect x={120} y={80} width={150} height={150} rx={8} fill={rgba(R.po, 0.16)} stroke={R.po} strokeWidth={3} />
        <Ringer x={180} floorY={226} reach={10} c={R.task} />
        <circle cx={300} cy={70} r={30} fill="#11141a" stroke={R.time} strokeWidth={3} />
        <line x1={300} y1={70} x2={300} y2={50} stroke={C.text} strokeWidth={3} /><line x1={300} y1={70} x2={314} y2={70} stroke={C.text} strokeWidth={3} />
        <text x={190} y={66} textAnchor="middle" fill={C.red} fontFamily={FONT} fontSize={22} fontWeight={800}>waits, inside</text>
      </>
    )}
  </svg>
);
const RULES = ['a call never goes down in priority', 'one task per suspension object', 'one call queued per entry', 'no blocking inside a protected action'];
export const S0202: React.FC = () => {
  const S = useS();
  const vOut = 1 - S.lin('code', 14);
  // the strike
  const ans = S.on('ans');
  const raise = S.ease('raise', 30);
  const strike = S.on('ans', 26) && !S.on('ans', 26 + 40);
  const HX = 520, HY = 700; // hand
  const BXg = 1060, BYg = 868; // lever handle
  const ceilY = mix(932, 752, raise);
  return (
    <>
      <Title at="four">Errors only concurrency can cause</Title>
      {vOut > 0.01 ? (
        <div style={{position: 'absolute', inset: 0, opacity: vOut}}>
          {[0, 1, 2, 3].map(k => {
            const key = ['r1', 'r2', 'r3', 'r4'][k];
            return (
              <In key={k} at={key} x={100 + k * 440} y={230} from="up">
                <Vig k={k} o={1} />
                <div style={{width: 380, marginTop: 12, color: C.text}}><T s={26} w={700} c={C.text} center>{RULES[k]}</T></div>
              </In>
            );
          })}
        </div>
      ) : null}
      {/* the pause beat: real code */}
      <Src x={100} y={200} w={880} s={22} title="Interrupts · the handler's protected type" lines={IRQ_PT} at="code" hl={[{at: 'code', a: 2, b: 2, c: R.prio}]} />
      <Small x={104} y={530} at="code" d={8}>the interrupt handler</Small>
      <Src x={1020} y={200} w={820} s={20} title="Stack · its protected object" lines={STACK_OWN} at="code" d={6} hl={[{at: 'code', a: 2, b: 2, c: R.prio}]} />
      <Small x={1024} y={318} at="code" d={12}>the protected stack</Small>
      <Src x={1020} y={352} w={420} s={20} title="the handler's body" lines={IRQ_BODY} at="code" d={10} />
      <Small x={1024} y={560} at="code" d={14}>the handler calls the stack</Small>
      <In at="q" x={1480} y={400} w={360} from="fade" out="ans"><T s={30} w={700} c={C.amber}>31 calls into ceiling 1. Allowed?</T></In>
      <Ring x={1660} y={560} />
      {/* the answer: the ringer on floor 31 reaches down to a lever box whose ceiling is 1 */}
      {ans ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('ans', 12)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={300} y1={760} x2={1500} y2={760} stroke={LINE} strokeWidth={2.5} />
            <line x1={300} y1={940} x2={1500} y2={940} stroke={LINE} strokeWidth={2.5} />
            <text x={286} y={752} textAnchor="end" fill={R.prio} fontFamily={MONO} fontSize={28} fontWeight={800}>31</text>
            <text x={286} y={932} textAnchor="end" fill={R.prio} fontFamily={MONO} fontSize={28} fontWeight={800}>1</text>
            <g transform="translate(0 0)"><Ringer x={480} floorY={760} reach={46} reachY={-58} c={R.irq} /></g>
            <line x1={526} y1={702} x2={mix(526, 1040, S.ease('ans', 24))} y2={mix(702, 866, S.ease('ans', 24))} stroke={R.irq} strokeWidth={3} strokeDasharray="8 6" />
            <LeverBox x={1010} y={884} ceilingY={ceilY} ceilingLabel={raise > 0.5 ? 'ceiling 31' : 'ceiling 1'} ceilC={raise > 0.5 ? C.green : R.prio} />
          </svg>
        </div>
      ) : null}
      {strike ? (
        <Fx x={HX} y={HY - 20} w={BXg - HX + 40} h={BYg - HY + 60} effects={[lightning({lightningType: 'strike', origin: [0.02, 0.1], direction: [0.95, 0.86], conductivityState: 3 + Math.floor((S.f - S.at('ans', 26)) / 3), coreColor: '#ffffff', glowColor: '#ffb27a', glowRadius: 34, glowOpacity: 0.85, seed: 17} as any)]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      <In at="ans" d={30} x={1180} y={640} from="left" out="raise">
        <T s={34} w={800} c={C.red}>ceiling violation</T>
        <T s={24} w={500} c={C.dim}>31 → 1: the call goes down</T>
      </In>
      <In at="raise" d={10} x={1180} y={640} from="left">
        <T s={34} w={800} c={C.green}>raise the ceiling to 31</T>
      </In>
      <Small x={100} y={986} at="ans" d={30}>as written, this example fails the ceiling check</Small>
    </>
  );
};
void clamp01;
