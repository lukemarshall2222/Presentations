import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, MONO, T, rgba} from '../kit';
/** Thumbnail: the three buttons, record, meter and play, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 120, top: 150, display: 'flex', gap: 60}}>
        <div style={{width: 260, height: 260, borderRadius: 34, background: C.panel, border: `5px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 130, height: 130, borderRadius: 65, background: C.red}} />
        </div>
        <div style={{width: 260, height: 260, borderRadius: 34, background: C.panel, border: `5px solid ${C.amber}`}}>
          <svg width={250} height={250}><path d="M60,170 A70,70 0 0 1 190,170" fill="none" stroke={C.dim} strokeWidth={12} strokeLinecap="round" /><line x1={125} y1={170} x2={175} y2={95} stroke={C.amber} strokeWidth={12} strokeLinecap="round" /><circle cx={125} cy={170} r={14} fill={C.amber} /></svg>
        </div>
        <div style={{width: 260, height: 260, borderRadius: 34, background: C.panel, border: `5px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={140} height={150}><path d="M20,10 L130,75 L20,140 Z" fill={C.green} /></svg>
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 600, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.teal}`}}>
        <T s={140} w={800} lh={1.02}>Write, Measure, Replay</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Model-Checked Rust · video 4</T>
      </div>
    </div>
  </AbsoluteFill>
);
