// The thumbnail: main, on one wheel, keeping five jobs in the air.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, Svg} from '../kit';
import {Background} from '../chrome';
import {W, Unicyclist} from '../troupe';
import {Defs, Floor} from '../world';
import {M} from '../bits';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <Svg><Defs /><Floor y={1000} x0={0} x1={1920} spot={[1375, 420]} />
      <ellipse cx={1375} cy={1004} rx={110} ry={13} fill="#000" opacity={0.45} />
      <Unicyclist x={1375} y={1000} s={1.9} roll={0.7} wob={-3} f={6} plates={[W.teal, W.gold, W.cream, W.violet, W.red].map(c => ({t: '', p: 1, c}))} /></Svg>
    <div style={{position: 'absolute', left: 90, top: 250, fontFamily: FONT, fontSize: 190, fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.02em', color: C.text}}>Too<br />Much in<br /><M c={C.gold}>main</M></div>
  </AbsoluteFill>
);
