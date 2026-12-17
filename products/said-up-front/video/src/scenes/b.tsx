// Chapter 1, the switch: 2-1 (one option, Ada's tasking words accepted, `declare` as an admission).
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Title, Note} from '../pat';
import {Shelf, Jar, Plate, Slip, R, BRASS, mix} from '../jars';

const SY = 640, JW = 150, JH = 220;
const JX = [230, 440, 650, 860, 1070, 1280];
const WORDS = ['task', 'protected', 'entry', 'when', 'delay until', 'declare', 'aliased'];

// ---------------------------------------------------------------- 2-1 · the switch
export const S0101: React.FC = () => {
  const S = useS();
  const flip = S.ease('flip', 18);
  const deg = 150 * (1 - flip);                     // the cool, sequential look until the switch flips
  const turn = S.on('declare', 20) ? S.ease('declare', 22, 20) : 0;
  const shelf = (
    <>
      <Shelf x={40} y={JH + 70} w={1320} />
      {JX.map((x, i) => <Jar key={i} x={x - 120} y={JH + 70} w={JW} h={JH} label="" />)}
      {[0, 1, 2].map(i => <Plate key={i} x={JX[i] - 120} y={JH + 100} t="task" c={R.task} s={17} />)}
      {[3, 4].map(i => <Plate key={i} x={JX[i] - 120} y={JH + 100} t="protected" c={R.prot} s={17} />)}
    </>
  );
  return (
    <>
      <Title at="switch">One switch</Title>
      {/* the shelf, read under one profile or the other (hue) */}
      <In at="switch" x={0} y={0} from="fade">
        {deg > 0.01 ? (
          <Fx x={120} y={SY - JH - 70} w={1400} h={380} effects={[hue({degrees: deg})]}>{shelf}</Fx>
        ) : (
          <div style={{position: 'absolute', left: 120, top: SY - JH - 70, width: 1400, height: 380}}>{shelf}</div>
        )}
      </In>
      {/* the brass switch on the right bracket */}
      <In at="switch" d={6} x={1540} y={250} from="right">
        <div style={{position: 'relative', width: 300, height: 300, color: C.text}}>
          <div style={{position: 'absolute', left: 40, top: 20, width: 220, height: 200, borderRadius: 18, background: `linear-gradient(180deg, ${BRASS}, #8f6c2c)`, border: '3px solid #5e471c', boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 54, top: 36, fontFamily: MONO, fontSize: 21, fontWeight: 800, color: flip > 0.5 ? rgba('#1d1608', 0.45) : '#1d1608'}}>sequential</div>
          <div style={{position: 'absolute', left: 54, top: 178, fontFamily: MONO, fontSize: 21, fontWeight: 800, color: flip > 0.5 ? '#1d1608' : rgba('#1d1608', 0.45)}}>ravenscar</div>
          {/* the lever */}
          <div style={{position: 'absolute', left: 150, top: 120, width: 0, height: 0}}>
            <div style={{position: 'absolute', left: -14, top: -14, width: 28, height: 28, borderRadius: 99, background: '#3b2e14'}} />
            <div style={{position: 'absolute', left: -7, top: -78, width: 14, height: 80, borderRadius: 7, background: 'linear-gradient(90deg, #e9e2d0, #9a927f)', transformOrigin: '7px 78px', transform: `rotate(${mix(-38, 218, flip)}deg)`}} />
          </div>
        </div>
      </In>
      <In at="flip" x={1560} y={540} from="up"><T s={30} w={700} mono c={R.prio}>-pr=ravenscar</T></In>
      <In at="flip" d={8} x={1560} y={584} from="fade"><T s={20} w={500} c={C.dim}>default: sequential</T></In>
      {/* seven words slide out from under the shelf, rose then green */}
      {WORDS.map((w, i) => {
        const at = 14 + i * 9;
        if (!S.on('words', at)) return null;
        const p = S.ease('words', 16, at);
        const g = S.lin('words', 12, at + 18);
        const c = `color-mix(in srgb, ${C.green} ${g * 100}%, ${C.red})`;
        const ws = WORDS.map(t => Math.max(150, t.length * 17 + 44)); const x = 140 + ws.slice(0, i).reduce((a, b) => a + b + 26, 0), y = mix(SY + 30, SY + 140, p);
        if (w === 'declare') {
          return (
            <div key={w} style={{position: 'absolute', left: x, top: y, width: ws[i], height: 46, perspective: 600, color: C.text}}>
              <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${turn * 180}deg)`}}>
                <Slip x={0} y={0} w={ws[i]} t={w} c={c} style={{backfaceVisibility: 'hidden', boxSizing: 'border-box'}} />
                <Slip x={0} y={0} w={ws[i]} t={<span style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 600}}>I declare…</span>} c={'#5b3fa6'} style={{backfaceVisibility: 'hidden', transform: 'rotateX(180deg)'}} />
              </div>
            </div>
          );
        }
        return <Slip key={w} x={x} y={y} w={ws[i]} t={w} c={c} style={{boxSizing: 'border-box'}} />;
      })}
      <In at="words" d={90} x={140} y={SY + 230} w={1380} from="fade">
        <T s={26} w={600} c={C.dim}>No new reserved words: Ada's tasking words are already reserved. Under ravenscar they are accepted.</T>
      </In>
      <In at="declare" d={44} x={140} y={SY + 290} w={1600} from="up">
        <T s={30} w={700} c={C.violet}>declare: not an Ada declaration, an admission. "I declare that this procedure delays."</T>
      </In>
      <Note x={1560} y={620} at="flip" d={14}>the profile switch</Note>
    </>
  );
};
