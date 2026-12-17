import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {Pad, Pencil} from '../motifs';
import {MiniDiagram} from './e';

/** YouTube thumbnail, 1280×720: two of the four sketches on pads, a pencil, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Background />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <Pad x={1060} y={150} w={640} h={420} tilt={4}><div style={{transform: 'scale(1.85)', transformOrigin: '0 0'}}><MiniDiagram k={1} /></div></Pad>
      <Pad x={960} y={560} w={640} h={420} tilt={-5}><div style={{transform: 'scale(1.85)', transformOrigin: '0 0'}}><MiniDiagram k={2} /></div></Pad>
      <Pencil x={1560} y={760} a={-40} s={2.2} />
      <div style={{position: 'absolute', left: 100, top: 300, fontFamily: FONT, fontWeight: 800, fontSize: 150, color: C.text, lineHeight: 1.0}}>Sketches<br />Are <span style={{color: C.gold}}>Cheap</span></div>
      <div style={{position: 'absolute', left: 104, top: 640, fontFamily: FONT, fontWeight: 600, fontSize: 48, color: C.dim}}>draw the system before you build it</div>
    </div>
  </AbsoluteFill>
);
