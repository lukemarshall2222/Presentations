import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {Eight, EdgeMap} from './a';
/** Thumbnail: the 8, its edge map and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Eight x={110} y={260} s={460} />
      <div style={{position: 'absolute', left: 620, top: 260, width: 460, height: 460, background: '#05070f'}}><EdgeMap s={460} c={C.gold} /></div>
      <div style={{position: 'absolute', left: 1140, top: 380, width: 700, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
        <T s={110} w={800} center lh={1.02}>Built for the Data</T>
      </div>
    </div>
  </AbsoluteFill>
);
