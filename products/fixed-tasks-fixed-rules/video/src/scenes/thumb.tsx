import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Tower} from '../tower';

/** Thumbnail: the title, and the bell tower ringing. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 60, top: 170, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text}}>
      <T s={84} w={800} lh={1.0}>Fixed Tasks,<br />Fixed Rules</T>
      <T s={28} w={600} c={C.dim} style={{marginTop: 12}}>The Ravenscar profile and RavenSPARK</T>
    </div>
    <Tower x={790} y={40} s={0.72} tick={40} bells={[{x: 150, floor: 0, swing: -16}, {x: 280, floor: 1, swing: 10}, {x: 410, floor: 2, swing: -6}]} />
  </AbsoluteFill>
);
