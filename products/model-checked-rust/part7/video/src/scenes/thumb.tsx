import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {ReportCard} from '../motifs';
/** Thumbnail: the report card from the back of the stamp, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 1180, top: 200, transform: 'rotate(4deg) scale(1.25)', transformOrigin: '0 0'}}>
        <ReportCard w={560} ticks={[1, 1, 1]} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 300, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.red}`}}>
        <T s={128} w={800} lh={1.02}>Who Checks</T>
        <T s={128} w={800} lh={1.02}>the Checker</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 14}}>Model-Checked Rust · video 7</T>
      </div>
    </div>
  </AbsoluteFill>
);
