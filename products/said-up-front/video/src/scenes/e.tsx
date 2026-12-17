// Chapter 4, pragmas: 5-1 (the cabinet of priorities), 6-1 (a speaking tube), 7-1 (one dose; not stocked).
import React from 'react';
import {scale} from '@remotion/effects/scale';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Note} from '../pat';
import {Shelf, Jar, Plate, Hand, Slip, LabelCard, Check, R, SYSTEM_CFG, INTERRUPTS, WOOD, WOOD2, mix, clamp01} from '../jars';
import {Illus} from '../fx';

// ---------------------------------------------------------------- 5-1 · the top shelf
const CB = {x: 1180, w: 560, y0: 940, k: 16};         // priority p sits at y0 - p * k
const py = (p: number) => CB.y0 - p * CB.k;
export const S0401: React.FC = () => {
  const S = useS();
  const st = S.ease('stretch', 24);
  const k = mix(0.9, 1, st);
  const top = S.lin('stretch', 12, 14);
  const moved = S.ease('pragma', 26, 18);
  const cabinet = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 640, height: 640, color: C.text}}>
      {/* the frame */}
      <div style={{position: 'absolute', left: 30, top: py(31) - 1100 + 1100 - 400 - 14, width: CB.w, height: 0}} />
      <div style={{position: 'absolute', left: 30, top: py(30) - 400 - 18, width: CB.w, height: CB.y0 - py(30) + 30, border: `6px solid ${WOOD2}`, borderTop: 'none', background: rgba('#2a1d12', 0.35)}} />
      {/* shelf 31, the interrupt band, revealed by the stretch */}
      <div style={{position: 'absolute', left: 30, top: py(31) - 400 - 22, width: CB.w, height: 28, opacity: top, background: `linear-gradient(180deg, #a45a2e, #6d3518)`, border: '2px solid #3e1d0c'}} />
      <div style={{position: 'absolute', left: 60, top: py(31) - 400 - 21, opacity: top, fontFamily: MONO, fontSize: 20, fontWeight: 800, color: '#ffe2c4', whiteSpace: 'nowrap'}}>31 · Interrupt_Priority</div>
      {/* shelves 0..30: a board every 5, a hairline otherwise */}
      {Array.from({length: 31}, (_, p) => (
        <div key={p} style={{position: 'absolute', left: 36, top: py(p) - 400, width: CB.w - 12, height: p % 5 === 0 ? 8 : 1, background: p % 5 === 0 ? `linear-gradient(180deg, #8a6440, ${WOOD})` : rgba('#a3a9b6', 0.18)}} />
      ))}
      {[0, 5, 10, 15, 20, 25, 30].map(p => <div key={p} style={{position: 'absolute', left: -14, top: py(p) - 400 - 14, width: 40, textAlign: 'right', fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.dim}}>{p}</div>)}
      {/* two task jars at their priorities */}
      <Jar x={30 + 380} y={py(22) - 400} w={70} h={86} label="" />
      <Jar x={30 + 200} y={py(mix(4, 10, moved)) - 400} w={70} h={86} label="" ring={S.on('pragma') ? R.prio : undefined} />
      {/* the default, chalked at 15 */}
      <div style={{position: 'absolute', left: 290, top: py(15) - 400 - 34, opacity: S.lin('default', 12), fontFamily: FONT, fontStyle: 'italic', fontSize: 22, fontWeight: 600, color: '#f1eee6', whiteSpace: 'nowrap'}}>Default_Priority = (0 + 30)/2</div>
    </div>
  );
  return (
    <>
      <Title at="config">How urgent</Title>
      <Src x={100} y={200} w={900} s={22} title="package System, in the configuration file" lines={SYSTEM_CFG} at="config" d={4}
        hl={[{at: 'cabinet', a: 2, b: 3, c: C.gold, until: 'default'}]} />
      {/* the cabinet of priorities; the stretch reveals 31 (scale) */}
      <In at="cabinet" x={0} y={0} from="fade">
        {k < 0.999 ? (
          <Fx x={1150} y={400} w={640} h={640} effects={[scale({scale: k, horizontal: false, vertical: true})]}>{cabinet}</Fx>
        ) : <div style={{position: 'absolute', left: 1150, top: 400, width: 640, height: 640}}>{cabinet}</div>}
      </In>
      <Src x={100} y={420} w={640} s={26} lines={[{t: 'pragma Priority (10);'}]} at="pragma" static_={false} />
      <In at="pragma" d={8} x={100} y={500} from="fade"><T s={24} w={600} c={C.dim}>a task's priority, or a protected object's ceiling</T></In>
      <In at="static" x={100} y={570} from="up">
        <div style={{position: 'relative', color: C.text}}>
          <Src x={0} y={0} w={640} s={26} lines={[{t: 'pragma Priority (F (X));', c: C.red}]} static_ />
          <div style={{position: 'absolute', left: 660, top: 18}}><Check t="must be static" ok={false} s={24} /></div>
        </div>
      </In>
      <Illus x={100} y={660} at="static" d={10} t="for example" />
      <In at="static" d={20} x={100} y={720} w={940} from="fade"><T s={22} w={500} c={C.dim}>Priorities set while the program runs could not be checked before it runs.</T></In>
      <Src x={100} y={800} w={760} s={26} lines={[{t: 'pragma Interrupt_Priority (31);'}]} at="stretch" d={20} />
      <In at="stretch" d={30} x={100} y={880} from="fade"><T s={22} w={600} c={R.intr}>reaches past Priority'Last, into the band for interrupt handlers</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · a speaking tube
const BX = 560, SY6 = 880;
const BUTTONS = [
  'protected type Buttons',
  'is',
  '   pragma Interrupt_Priority (31);',
  '   procedure Pressed;',
  '   --# global out P.SO;',
  '   --# derives P.SO from ;',
  '   pragma Attach_Handler (Pressed, 7);',
  'end Buttons;',
];
export const S0402: React.FC = () => {
  const S = useS();
  const tube = S.ease('tube', 30);
  const wrong = S.on('after', 12) && !S.on('after', 70);
  const fixed = S.on('after', 70);
  const lines = wrong
    ? [...BUTTONS.slice(0, 6).map(t => ({t})), {t: '   procedure Reset;   -- for example', c: '#7b6a48'}, {t: BUTTONS[6], c: '#b3362f'}, {t: BUTTONS[7]}]
    : BUTTONS.map((t, i) => (i === 6 && fixed ? {t, c: '#1f7a4a'} : i === 6 && S.on('joins') ? {t, c: '#8a5800'} : {t}));
  const L = 2200;
  return (
    <>
      <Title at="pkg">When the outside world rings</Title>
      <Src x={100} y={180} w={900} s={22} title="Ada.Interrupts" lines={INTERRUPTS} at="pkg" d={4} hl={[{at: 'pkg', a: 2, b: 2, c: C.orange}]} />
      <Shelf x={160} y={SY6} w={820} o={S.lin('pkg', 12)} />
      {/* the speaking tube, in from outside the frame */}
      {S.on('tube') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M1940 470 C 1500 470, 1300 560, 1100 560 C 900 560, 760 520, ${BX + 30} 520`} fill="none" stroke="#8f6c2c" strokeWidth={22} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - tube)} />
          <path d={`M1940 470 C 1500 470, 1300 560, 1100 560 C 900 560, 760 520, ${BX + 30} 520`} fill="none" stroke="#d8b467" strokeWidth={6} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - tube)} opacity={0.6} />
          {tube > 0.95 ? <>
            <circle cx={BX} cy={520} r={30} fill="#2b2112" stroke="#d8b467" strokeWidth={6} />
            <text x={BX} y={530} textAnchor="middle" fill="#ffd98a" fontFamily="monospace" fontWeight={800} fontSize={28}>7</text>
          </> : null}
        </svg>
      ) : null}
      <In at="tube" d={20} x={1340} y={420} from="fade"><T s={22} w={700} c={R.intr}>interrupt 7, from outside</T></In>
      {/* the Buttons jar under the mouthpiece */}
      <In at="joins" x={0} y={0} from="down">
        <Jar x={BX} y={SY6} w={200} h={290} label={<><div style={{fontSize: 19}}>Buttons</div><div style={{fontSize: 14, color: '#8a5800'}}>interrupt</div></>} />
        <Plate x={BX} y={SY6 + 34} t="protected · interrupt" c={R.intr} s={17} />
      </In>
      <In at="joins" d={10} x={1060} y={600} from="right">
        <LabelCard x={0} y={0} w={760} s={23} title="an interrupt handler (comments trimmed)" lines={lines} />
      </In>
      <In at="after" d={12} x={1060} y={1000} w={760} from="fade" out="warns">
        <T s={22} w={700} c={fixed ? C.green : C.red}>{fixed ? 'straight after the procedure it names' : 'another declaration in between: rejected'}</T>
      </In>
      {/* the warning tag on the jar's neck */}
      <In at="warns" d={10} x={BX - 450} y={SY6 - 250} from="pop">
        <Slip x={0} y={0} t="one handler per interrupt? check" c="#8a5800" s={22} rot={-4} style={{borderColor: C.amber}} />
      </In>
      <In at="warns" d={30} x={1060} y={1000} w={760} from="fade"><T s={22} w={600} c={C.amber}>a warning at every object that holds a handler</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 7-1 · one dose
/** A folded powder packet: a paper card with a folded corner. */
const Packet: React.FC<{x: number; y: number; w: number; lines: {t: string; c?: string}[]; tag?: string; bad?: boolean; s?: number}> = ({x, y, w, lines, tag, bad, s = 24}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, color: C.text}}>
    <LabelCard x={0} y={0} w={w} s={s} title={tag} lines={lines} />
    <div style={{position: 'absolute', right: 0, top: 0, width: 0, height: 0, borderTop: `34px solid ${C.bg}`, borderLeft: '34px solid #b8aa86'}} />
    {bad !== undefined ? <div style={{position: 'absolute', left: w + 14, top: 8}}><Check t={bad ? 'rejected' : 'accepted'} ok={!bad} s={22} /></div> : null}
  </div>
);
export const S0403: React.FC = () => {
  const S = useS();
  const tug = S.on('record', 60) ? Math.sin((S.f - S.at('record', 60)) / 5) : 0;
  return (
    <>
      <Title at="packet">Atomic, and what's left out</Title>
      <In at="packet" x={0} y={0} from="up">
        <Packet x={100} y={200} w={820} tag="one dose" lines={[{t: "type MyInt is range Integer'First .. Integer'Last;"}, {t: 'pragma Atomic (MyInt);'}]} />
      </In>
      <In at="packet" d={20} x={100} y={350} w={820} from="fade"><T s={22} w={600} c={C.dim}>read and written in one indivisible step: safe to share between tasks</T></In>
      <In at="object" x={0} y={0} from="up">
        <Packet x={1000} y={200} w={600} tag="for example" bad lines={[{t: 'State : MyInt := 0;'}, {t: 'pragma Atomic (State);', c: '#b3362f'}]} />
      </In>
      <In at="object" d={20} x={1000} y={380} w={820} from="fade"><T s={22} w={600} c={C.red}>on a type, never on an object: passing an object can't change its atomicity</T></In>
      <In at="record" x={0} y={0} from="up">
        <Packet x={100} y={460} w={820} tag="for example" bad={false} lines={[{t: 'type Flag_Rec is record'}, {t: '   Value : Boolean;'}, {t: 'end record;'}, {t: 'pragma Atomic (Flag_Rec);'}]} />
      </In>
      <In at="record" d={20} x={100} y={720} w={820} from="fade"><T s={22} w={600} c={C.dim}>a scalar type you declare, or one field of a predefined type</T></In>
      {/* the two-compartment box: refused */}
      {S.on('record', 40) ? (
        <div style={{position: 'absolute', left: 1000, top: 470, width: 560, height: 300, opacity: S.lin('record', 12, 40), color: C.text}}>
          <div style={{position: 'absolute', left: 60, top: 120, width: 420, height: 150, border: `4px solid ${C.red}`, borderRadius: 10, background: rgba('#2a1d12', 0.6)}} />
          <div style={{position: 'absolute', left: 268, top: 120, width: 4, height: 150, background: C.red}} />
          <div style={{position: 'absolute', left: 140, top: 176, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.text}}>F</div>
          <div style={{position: 'absolute', left: 350, top: 176, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.text}}>G</div>
          <Hand x={150} y={78 + 6 * tug} rot={180} s={0.55} />
          <Hand x={370} y={78 - 6 * tug} rot={180} c="#c9a07a" s={0.55} />
          <div style={{position: 'absolute', left: 60, top: 280, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.red, whiteSpace: 'nowrap'}}>two fields, two tasks: use a protected object</div>
        </div>
      ) : null}
      {/* not stocked */}
      <In at="left" x={1340} y={800} from="up">
        <LabelCard x={0} y={0} w={480} s={22} title="not stocked" rot={2}
          lines={["E'Count", "E'Caller", "T'Callable", "T'Terminated", "T'Identity", "T'Storage_Size"].map(t => ({t, c: '#8a3a2f'}))} />
        <div style={{position: 'absolute', left: 230, top: -12, width: 24, height: 24, borderRadius: 99, background: C.red, border: '3px solid #5a1d18'}} />
      </In>
      <In at="left" d={40} x={100} y={820} w={1180} from="fade">
        <T s={24} w={600} c={C.text}>How many tasks wait on an entry? Only zero or one here, and the answer lives in the run-time.</T>
      </In>
      <In at="left" d={90} x={100} y={900} w={1180} from="fade">
        <T s={24} w={600} c={C.text}>Identity, termination: questions that don't fit tasks that never end.</T>
      </In>
    </>
  );
};
void clamp01;
