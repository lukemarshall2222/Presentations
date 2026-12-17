import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {MayCard} from './a';
import {Strip, TC} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(900px 600px at 75% 30%, ${rgba(C.blue, 0.16)}, transparent 70%), ${C.bg}`, fontFamily: FONT, color: C.text}}>
    <div style={{position: 'absolute', left: 48, top: 48, fontSize: 84, fontWeight: 800, lineHeight: 1}}>DAYS ARE NOT<br /><span style={{color: C.blue}}>INTEGERS</span></div>
    <div style={{position: 'absolute', left: 48, top: 262, fontFamily: MONO, fontSize: 32, color: C.teal}}>May 6 = 126 … or 127?</div>
    <MayCard x={1080} y={60} s={1.45} />
    <Strip x={48} y={380} U={88} h={72} s={28} cells={[
      {w: 1, t: "'a'", c: TC.char}, {w: 2, t: '42', c: TC.int}, {w: 3, t: '3.14', c: TC.real}, {w: 1, t: '•', c: TC.ptr}, {w: 2, t: '{1,3}', c: TC.set}, {w: 3, t: 'May 6?', c: TC.bad, hatch: true},
    ]} />
    <div style={{position: 'absolute', left: 48, top: 520, fontSize: 46, fontWeight: 800}}>Types and data representation</div>
    <div style={{position: 'absolute', left: 48, top: 584, fontSize: 30, fontWeight: 700, color: C.dim}}>arrays · records · sets · pointers · type checking</div>
  </AbsoluteFill>
);
