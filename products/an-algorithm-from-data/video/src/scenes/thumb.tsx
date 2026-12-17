import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {HandA, Portrait, LOOKS, P} from '../motifs';
/** Thumbnail: the title over a face and a handwritten A. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Portrait x={140} y={300} s={1.5} look={LOOKS[3]} />
      <HandA x={1460} y={330} s={2.4} i={0} p={1} c={P.raw} />
      <div style={{position: 'absolute', left: 520, top: 380, width: 880, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.9), border: `4px solid ${P.lrn}`}}>
        <T s={110} w={800} center lh={1.02}>An Algorithm From Data</T>
      </div>
    </div>
  </AbsoluteFill>
);
