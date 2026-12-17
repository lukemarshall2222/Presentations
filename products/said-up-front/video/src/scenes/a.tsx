// Chapter 0, cold open: 1-1 (a fixed shelf, and the title).
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Shelf, Jar, Plate, Lamp, LabelCard, R, mix} from '../jars';

export const JX = [380, 620, 860, 1100, 1340, 1580];
const SY = 820, JW = 170, JH = 250;

// ---------------------------------------------------------------- 1-1 · a fixed shelf
export const S0001: React.FC = () => {
  const S = useS();
  const bk = S.ease('shared', 24, 24);
  const card = S.ease('upfront', 24, 10);
  const shelfIn = S.ease('shelf', 26);
  return (
    <>
      <Shelf x={200} y={SY} w={1520} bk={bk} o={shelfIn} />
      {/* the jars, solid glass you can't see into (bevelAlpha) */}
      <Fx x={240} y={SY - JH - 40} w={1440} h={JH + 44} effects={[bevelAlpha({edgeThickness: 9, lightAngle: -55, lightIntensity: 0.8})]}>
        {JX.map((x, i) => (
          <Jar key={i} x={x - 240} y={JH + 40} w={JW} h={JH} o={S.lin('shelf', 14, 6 + i * 4)}
            label={i === 0 && S.on('upfront') ? <span style={{color: '#5b3fa6', fontSize: 15}}>own task</span> : ''} />
        ))}
      </Fx>
      {/* brass plates: three tasks, two protected */}
      {[0, 1, 2].map(i => <Plate key={i} x={JX[i]} y={SY + 34} t="task" c={R.task} o={S.lin('tasks', 10, i * 6)} />)}
      {[3, 4].map(i => <Plate key={i} x={JX[i]} y={SY + 34} t="protected" c={R.prot} o={S.lin('shared', 10, (i - 3) * 6)} />)}
      <In at="shared" d={30} x={200} y={SY + 100} w={1520} from="fade" out="title">
        <T s={24} w={600} c={C.dim} center>a fixed set: nothing is added while the program runs</T>
      </In>
      {/* the lamp, unlit, at the left end */}
      <In at="lamp" x={0} y={0} from="fade"><Lamp x={150} y={SY} lit={0} s={1} /></In>
      <In at="lamp" d={16} x={64} y={SY + 40} from="fade" out="title"><T s={20} w={600} c={C.dim}>the checker</T></In>
      {/* the first label, written up front; the stopper stays put */}
      {S.on('upfront') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: card * (1 - S.lin('title', 10)), color: C.text}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${JX[0] + 30} ${SY - JH - 10} C ${JX[0] + 60} 560, ${JX[0] + 120} 530, ${JX[0] + 200} 512`} fill="none" stroke={rgba(C.violet, 0.7)} strokeWidth={3} strokeDasharray="8 7" />
          </svg>
          <LabelCard x={JX[0] + 180} y={420} w={760} s={30} lines={[{t: '--# own task TheTimer : Timer2;'}]} />
          <div style={{position: 'absolute', left: JX[0] + 190, top: 520, fontFamily: MONO, fontSize: 20, color: C.dim, whiteSpace: 'nowrap'}}>an annotation: a SPARK comment, in its 2005-era style</div>
        </div>
      ) : null}
      {/* title */}
      <In at="title" x={360} y={190} w={1200} from="up">
        <div style={{padding: '28px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>Said Up Front</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Declaring a concurrent SPARK program</T>
        </div>
      </In>
    </>
  );
};
