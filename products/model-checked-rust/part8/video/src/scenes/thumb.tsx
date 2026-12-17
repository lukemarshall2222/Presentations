import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Plinth} from '../motifs8';
/** Thumbnail: the verdict on its plinth of conditions, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Plinth x={1080} y={300} scale={1.1} grow={[1, 1, 1, 1, 1, 1]} labels={false} />
      <div style={{position: 'absolute', left: 110, top: 330, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`}}>
        <T s={120} w={800} lh={1.02}>On One</T>
        <T s={120} w={800} lh={1.02}>Condition</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 14}}>Model-Checked Rust · video 8</T>
      </div>
    </div>
  </AbsoluteFill>
);
