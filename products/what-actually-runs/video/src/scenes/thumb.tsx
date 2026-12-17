import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Roll, Piano} from '../war';

/** Thumbnail: the title, and a piano roll feeding the piano. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 70, top: 150, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text}}>
      <T s={88} w={800} lh={1.0}>What Actually<br />Runs</T>
      <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>The erasure check in Creusot</T>
    </div>
    <Roll x={70} y={520} w={860} holes={[{x: 200, label: 'f'}, {x: 520, label: 'g'}]} />
    <Piano x={960} y={440} s={1.2} press={[4]} />
  </AbsoluteFill>
);
