import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {Background} from '../chrome';
import {Twig, Creature, Butterfly, ST} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <Twig x0={1060} x1={1900} y={150} leaves={false} />
      <Creature x={1240} y={150} s={1.3} p={1} text={0.9} />
      <Butterfly x={1560} y={600} s={1.25} open={1} />
    </svg>
    <div style={{position: 'absolute', left: 90, top: 210, fontFamily: FONT, fontSize: 170, fontWeight: 800, color: C.text, lineHeight: 1.02}}>Not Until<br />It's Ready</div>
    <div style={{position: 'absolute', left: 96, top: 610, fontFamily: FONT, fontSize: 56, fontWeight: 700, color: C.dim, lineHeight: 1.3}}>
      a <span style={{color: ST.draft}}>draft</span>, a <span style={{color: ST.review}}>review</span>,<br />then <span style={{color: ST.pub}}>published</span>: in Rust
    </div>
  </AbsoluteFill>
);
