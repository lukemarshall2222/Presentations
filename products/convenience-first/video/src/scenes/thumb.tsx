import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Balance} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(900px 600px at 25% 20%, ${rgba(C.blue, 0.2)}, transparent 70%), ${C.bg}`, fontFamily: FONT, color: C.text}}>
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Balance x={930} y={170} w={520} tilt={9} lw={0.7} rw={0.7} left="people" right="machine" scale={0.95} />
    </svg>
    <div style={{position: 'absolute', left: 70, top: 70, fontSize: 116, fontWeight: 800, lineHeight: 1}}>CONVENIENCE<br /><span style={{color: C.green}}>FIRST</span></div>
    <div style={{position: 'absolute', left: 70, top: 330, fontFamily: MONO, fontSize: 40, color: C.amber}}>00000010101111001010</div>
    <div style={{position: 'absolute', left: 70, top: 390, fontFamily: MONO, fontSize: 40, color: C.blue}}>B**2 - 4.0*A*C</div>
    <div style={{position: 'absolute', left: 70, top: 520, fontSize: 48, fontWeight: 800}}>What programming languages are for</div>
    <div style={{position: 'absolute', left: 70, top: 590, fontSize: 36, fontWeight: 700, color: C.dim}}>and how a program reaches the machine</div>
  </AbsoluteFill>
);
