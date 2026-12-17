import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {ProvedCard} from '../kte';

/** Thumbnail: the title, and the proved card with its asterisk and three footnotes. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 70, top: 150, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text}}>
      <T s={92} w={800} lh={1.0}>Know the<br />Edges</T>
      <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>Limits and commands in Creusot</T>
    </div>
    <ProvedCard x={640} y={250} w={580} star={1} full={3} />
  </AbsoluteFill>
);
