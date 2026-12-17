import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {TenBar} from '../tbc';

/** Thumbnail: the title, and the ten-bar holding its line. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 70, top: 200, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text}}>
      <T s={88} w={800} lh={1.0}>True Between<br />Calls</T>
      <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>Type invariants in Creusot</T>
    </div>
    <TenBar x={760} y={320} a={3} b={7} unit={44} h={72} />
  </AbsoluteFill>
);
