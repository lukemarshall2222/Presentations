import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {ToolRack} from '../motifs';

/** Thumbnail: the title, and the full tool rack. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 150, fontFamily: FONT, fontSize: 150, fontWeight: 800, lineHeight: 1}}>
      <span style={{color: C.teal}}>Peel, </span><span style={{color: C.green}}>Split,</span><br /><span style={{color: C.violet}}>Lift</span>
    </div>
    <div style={{position: 'absolute', left: 116, top: 500, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>The tactics behind Aeneas proofs</div>
    <ToolRack x={1000} y={560} scale={1.05} scene="ZZZZ" />
  </AbsoluteFill>
);
