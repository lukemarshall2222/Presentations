import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {Device, Chip, P} from '../motifs';

/** YouTube thumbnail, 1280×720: the microwave in x-ray with its chip, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Background />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <Device kind="microwave" x={1060} y={250} s={3.2} xray />
      <Chip x={1540} y={420} s={130} pins={4} />
      <div style={{position: 'absolute', left: 100, top: 280, fontFamily: FONT, fontWeight: 800, fontSize: 150, color: C.text, lineHeight: 1.0}}>Not a<br /><span style={{color: P.cu}}>Computer</span></div>
      <div style={{position: 'absolute', left: 104, top: 630, fontFamily: FONT, fontWeight: 600, fontSize: 48, color: C.dim}}>what makes a system embedded</div>
    </div>
  </AbsoluteFill>
);
