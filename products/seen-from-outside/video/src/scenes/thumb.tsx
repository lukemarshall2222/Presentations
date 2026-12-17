import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Screen, ShadeRow, Lamp} from '../motifs';
/** Thumbnail: the lamp, the paper screen with the stack's shadow, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Lamp x={960} y={560} on={1} />
      <Screen x={1140} y={260} w={640} h={480} lit={1}>
        <ShadeRow x={(640 - 3 * 110 - 60) / 2} y={180} n={3} s={110} gap={30} />
      </Screen>
      <div style={{position: 'absolute', left: 110, top: 330, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.violet}`}}>
        <T s={112} w={800} lh={1.02}>Seen From</T>
        <T s={112} w={800} lh={1.02}>Outside</T>
        <T s={42} w={600} c={C.dim} style={{marginTop: 14}}>Verifying Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
