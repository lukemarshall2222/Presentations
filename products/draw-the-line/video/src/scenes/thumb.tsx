import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {OddClasses} from './a';
/** Thumbnail: the two odd-shaped classes and their line, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><OddClasses pl={{cx: 620, cy: 560, k: 200}} line={1} /></svg>
      <div style={{position: 'absolute', left: 1120, top: 390, width: 700, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
        <T s={120} w={800} center lh={1.02}>Draw the Line</T>
      </div>
    </div>
  </AbsoluteFill>
);
