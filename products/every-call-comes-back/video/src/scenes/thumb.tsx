import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';

/** Thumbnail: the title, and a boomerang on its way back to the hand that threw it. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 70, top: 200, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text}}>
      <T s={88} w={800} lh={1.0}>Every Call<br />Comes Back</T>
      <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>Termination in Creusot</T>
    </div>
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <ellipse cx={1000} cy={380} rx={190} ry={120} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray="1 0" opacity={0.85} />
      <circle cx={810} cy={380} r={32} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={5} />
      <circle cx={810} cy={380} r={10} fill={C.blue} />
      <g transform="translate(1000,500) rotate(200) scale(1.8)"><path d="M -34 10 Q -2 -40 34 10 Q 30 18 22 15 Q -2 -18 -24 15 Q -31 18 -34 10 Z" fill={C.gold} /></g>
    </svg>
  </AbsoluteFill>
);
