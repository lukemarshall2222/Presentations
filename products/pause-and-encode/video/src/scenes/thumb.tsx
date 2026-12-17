// The thumbnail (1280×720): the title card. Blueprint ground, the title, and the punched timecard from the intro.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Background} from '../chrome';
import {Timecard} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <Background />
      <div style={{position: 'absolute', left: 120, top: 150, width: 14, height: 380, background: C.gold, borderRadius: 4}} />
      <div style={{position: 'absolute', left: 170, top: 130, fontFamily: FONT, fontSize: 190, fontWeight: 900, lineHeight: 0.95, color: C.text, letterSpacing: -2}}>Pause<br />and Encode</div>
      <div style={{position: 'absolute', left: 176, top: 520, fontFamily: FONT, fontSize: 52, fontWeight: 700, color: C.steelL}}>Six worked problems in <span style={{fontFamily: MONO, color: C.gold}}>Standard ML</span></div>
      <Timecard x={360} y={680} scale={1.05} drop={1} punch={[1, 1, 1, 1]} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 80% 20%, ${rgba(C.blueprint, 0.18)}, transparent 60%)`}} />
    </div>
  </AbsoluteFill>
);
