// Chapter 3, flags: 4-1 (the float; pause: derives S from ;) and 4-2 (a stale reading; pause: Current_State).
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Note, geo, ly} from '../pat';
import {Shelf, Jar, Plate, Hand, LabelCard, R, SYNC, mix, clamp01} from '../jars';

/** Water with a glass float: up 1 = True (at the surface), up 0 = False (on the bottom). For inside a Jar body. */
const Float: React.FC<{w: number; bodyH: number; up: number}> = ({w, bodyH, up}) => {
  const top = mix(bodyH - 58, bodyH * 0.4 - 26, up);
  return (
    <>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: '60%', background: `linear-gradient(180deg, ${rgba('#6aa9ff', 0.32)}, ${rgba('#2f5d9a', 0.5)})`, borderTop: `2px solid ${rgba('#bcd8ff', 0.6)}`}} />
      <div style={{position: 'absolute', left: w / 2 - 26, top, width: 52, height: 52, borderRadius: 99, background: `radial-gradient(circle at 35% 30%, #ffffff, ${rgba('#d8e6f2', 0.8)} 40%, ${rgba('#8fa7bd', 0.9)})`, border: '2px solid #6d8196'}} />
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · the float
const FX = 1260, SY = 800, FW = 240, FH = 340;
export const S0301: React.FC = () => {
  const S = useS();
  // raise, lower, then (while the task waits) raised again
  const up = S.on('park', 46) ? S.ease('park', 18, 46) : S.on('lower') ? 1 - S.ease('lower', 16) : S.ease('raise', 16);
  const waiting = S.on('park') ? (S.on('park', 50) ? 1 - S.lin('park', 12, 50) : S.lin('park', 10)) : 0;
  const ans = S.lin('ans', 14);
  const bodyH = FH * 0.88;
  const g = geo(22, true);
  const slotX = g.padL + 20 * g.cw - 4, slotY = ly(22, 5);
  return (
    <>
      <Title at="float">Waiting on a flag</Title>
      <Src x={100} y={180} w={880} s={22} title="Ada.Synchronous_Task_Control (excerpt)" lines={SYNC} at="float" d={6}
        hl={[{at: 'raise', a: 5, b: 6, c: C.teal, until: 'lower'}, {at: 'lower', a: 8, b: 9, c: C.teal, until: 'park'}, {at: 'park', a: 11, b: 12, c: C.teal, until: 'q'}, {at: 'q', a: 5, b: 6, c: C.gold}]}>
        {S.on('q') ? (
          <div style={{position: 'absolute', left: slotX, top: slotY + 4, width: 34, height: 26, borderRadius: 5, border: `3px dashed ${ans > 0.5 ? C.green : C.gold}`, background: rgba(ans > 0.5 ? C.green : C.gold, 0.12)}} />
        ) : null}
      </Src>
      <Shelf x={1040} y={SY} w={780} o={S.lin('float', 12)} />
      <In at="float" x={0} y={0} from="fade">
        <Jar x={FX} y={SY} w={FW} h={FH} fill={0} tint="#9fc3d6" labelH={56}
          inside={<Float w={FW} bodyH={bodyH} up={up} />}
          label={<><div style={{fontSize: 20}}>DataReady</div><div style={{fontSize: 15, color: '#8a5800'}}>(suspendable)</div></>} />
        <Plate x={FX} y={SY + 34} t="own protected" c={R.prot} s={17} />
        <Jar x={1640} y={SY} w={140} h={200} label={<div style={{fontSize: 15}}>task</div>} dim={waiting} />
        <Plate x={1640} y={SY + 34} t="task" c={R.task} s={17} />
      </In>
      <In at="float" d={10} x={FX - 150} y={SY + 80} w={300} from="fade"><T s={22} w={700} c={C.dim} center>float up: True</T></In>
      {/* the outside hand: raise, then lower */}
      {S.on('raise') && !S.on('park') ? <Hand x={FX - FW / 2 - 70} y={mix(SY - 120, SY - 250, up)} rot={60} o={S.lin('raise', 8) * (1 - S.lin('park', 6))} s={0.8} /> : null}
      <In at="park" d={4} x={1560} y={SY + 80} from="fade" out="q"><T s={22} w={700} c={R.task}>{S.on('park', 50) ? 'released' : 'waiting…'}</T></In>
      {/* the pause beat */}
      <In at="q" d={4} x={1040} y={196} w={560} from="up" out="ans">
        <T s={28} w={700}>Set_True takes S <span style={{color: C.gold}}>in out</span>, yet S derives from nothing. Why not S from S?</T>
      </In>
      <Ring x={1720} y={300} />
      {/* the answer: the run-time reads it, outside the code being analysed */}
      {S.on('ans') ? (
        <>
          <div style={{position: 'absolute', left: 1020, top: 420, width: 830, height: 470, border: `3px dashed ${rgba(C.text, 0.55 * ans)}`, borderRadius: 18, color: C.text}} />
          <div style={{position: 'absolute', left: 1040, top: 384, opacity: ans, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>the code being analysed</div>
          <Hand x={FX - 60} y={mix(1100, SY - 150, S.ease('ans', 30, 20))} rot={0} c="#9aa0aa" s={0.8} o={S.lin('ans', 10, 20)} />
          <In at="ans" d={50} x={900} y={960} w={500} from="fade"><T s={22} w={700} c={C.slate}>the Ada run-time reads S, outside the analysis</T></In>
          <In at="ans" d={90} x={1060} y={196} w={760} from="up" out="output"><T s={26} w={700} c={C.green}>For flow analysis, Set_True gives S a new value that depends on nothing.</T></In>
        </>
      ) : null}
      {/* output only, at thread level; an input only for the whole program */}
      <Svg>
        <Arrow x1={FX + FW / 2 - 10} y1={SY - FH * 0.62} x2={FX + 330} y2={SY - FH - 40} at="output" color={C.teal} w={5} />
        <Arrow x1={FX + 150} y1={SY - FH - 120} x2={FX + 40} y2={SY - FH * 0.68} at="output" d={50} color={rgba(C.teal, 0.4)} w={4} dash />
      </Svg>
      <In at="output" d={10} x={FX + 300} y={SY - FH - 96} from="fade"><T s={24} w={800} c={C.teal}>out, within a task</T></In>
      <In at="output" d={60} x={FX - 40} y={SY - FH - 170} from="fade"><T s={22} w={700} c={rgba(C.teal, 0.7)}>in, only for the whole program</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · a stale reading
const F2X = 560, SY2 = 880;
export const S0302: React.FC = () => {
  const S = useS();
  const up = S.on('stale') ? 1 - S.ease('stale', 16) : 1;
  const dull = S.lin('stale', 22, 8);
  const tug = S.on('setfalse') ? Math.sin((S.f - S.at('setfalse')) / 6) : 0;
  return (
    <>
      <Title at="q">A stale reading</Title>
      <In at="q" x={100} y={190} from="up">
        <div style={{position: 'relative', color: C.text}}>
          <Src x={0} y={0} w={1180} s={26} lines={[{t: 'function Current_State (S : Suspension_Object) return Boolean;'}]} static_ />
          <div style={{position: 'absolute', left: 24, top: 31, width: 1130 * S.ease('q', 18, 20), height: 4, background: C.red, borderRadius: 2}} />
          <div style={{position: 'absolute', left: 0, top: 100, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.red, opacity: S.lin('q', 10, 30), whiteSpace: 'nowrap'}}>not in RavenSPARK</div>
        </div>
      </In>
      <In at="q" d={36} x={1340} y={190} w={480} from="up" out="ans"><T s={28} w={700}>It tells you whether the flag is up. Why remove it?</T></In>
      <Ring x={1580} y={560} />
      <Shelf x={240} y={SY2} w={680} />
      <Jar x={F2X} y={SY2} w={240} h={340} fill={0} labelH={56} inside={<Float w={240} bodyH={340 * 0.88} up={up} />}
        label={<><div style={{fontSize: 20}}>DataReady</div><div style={{fontSize: 15, color: '#8a5800'}}>(suspendable)</div></>} />
      {/* the reading card; when the float drops, the same word goes dull (curves) */}
      {S.on('ans') ? (
        <div style={{position: 'absolute', left: 820, top: 560, opacity: S.lin('ans', 10), color: C.text}}>
          <Fx x={0} y={0} w={460} h={190} effects={dull > 0.01 ? [curves({points: [[0, 0.18 * dull], [0.5, mix(0.5, 0.42, dull)], [1, mix(1, 0.52, dull)]], channel: 'rgb', interpolation: 'smooth', amount: 1})] : []}>
            <LabelCard x={0} y={0} w={460} s={44} title="Current_State (DataReady)" lines={[{t: 'True', c: '#1f7a4a'}]} />
          </Fx>
        </div>
      ) : null}
      <In at="stale" d={20} x={820} y={770} w={700} from="up"><T s={28} w={700} c={C.red}>same answer, already stale</T></In>
      <In at="stale" d={40} x={820} y={820} w={1000} from="fade" out="setfalse"><T s={24} w={500} c={C.text}>another task moved the flag between the question and your next statement</T></In>
      {/* Set_False: two hands, from opposite sides */}
      {S.on('setfalse') ? (
        <>
          <Hand x={F2X - 150} y={SY2 - 240 + 8 * tug} rot={70} s={0.8} o={S.lin('setfalse', 10)} />
          <Hand x={F2X + 150} y={SY2 - 250 - 8 * tug} rot={-70} c="#c9a07a" s={0.8} o={S.lin('setfalse', 10, 6)} />
        </>
      ) : null}
      <In at="setfalse" d={20} x={1240} y={770} w={600} from="up">
        <div style={{display: 'inline-block', padding: '8px 18px', borderRadius: 10, border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.14), fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.text}}>Set_False · depends on timing</div>
      </In>
      <In at="setfalse" d={40} x={1240} y={850} w={640} from="fade"><T s={22} w={500} c={C.dim}>not recommended without analysis, e.g. model checking</T></In>
    </>
  );
};
void Note; void MONO; void clamp01;
