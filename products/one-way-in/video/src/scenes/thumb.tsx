import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {IfDiagram} from './b';
import {Token} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(900px 600px at 25% 20%, ${rgba(C.gold, 0.14)}, transparent 70%), ${C.bg}`, fontFamily: FONT, color: C.text}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6)', transformOrigin: '0 0', marginLeft: 500, marginTop: 60}}>
      <IfDiagram />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><rect x={630} y={225} width={660} height={585} rx={22} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray="18 10" /></svg>
      <Token x={760} y={520} s={2} />
    </div>
    <div style={{position: 'absolute', left: 64, top: 70, fontSize: 108, fontWeight: 800, lineHeight: 1}}>ONE WAY IN,<br /><span style={{color: C.gold}}>ONE WAY OUT</span></div>
    <div style={{position: 'absolute', left: 64, top: 330, fontFamily: MONO, fontSize: 36, color: C.teal}}>{'{ x is the first element of a run }'}</div>
    <div style={{position: 'absolute', left: 64, top: 540, fontSize: 48, fontWeight: 800}}>Statements and invariants</div>
    <div style={{position: 'absolute', left: 64, top: 606, fontSize: 32, fontWeight: 700, color: C.dim}}>structured control flow · proof rules · C</div>
  </AbsoluteFill>
);
