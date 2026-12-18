import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, Sv, Sky, LidoDefs, Water, Coping, PaceClock, NumCard} from '../world';

/** Thumbnail: the title, the pace clock and its number card. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Sky glow={[70, 40]} />
    <Sv>
      <LidoDefs id="th" />
      <PaceClock id="th" x={1330} y={470} r={300} hand={52} postTo={1080} />
      <NumCard x={1700} y={300} n={8} w={170} />
      <Coping x={0} y={900} w={1920} h={30} />
      <Water id="th" x={0} y={930} w={1920} h={150} t={40} />
    </Sv>
    <div style={{position: 'absolute', left: 90, top: 110, fontFamily: FONT, fontSize: 190, fontWeight: 800, lineHeight: 0.98, color: C.text}}>Yours to<br /><span style={{color: C.gold}}>Build</span></div>
    <div style={{position: 'absolute', left: 98, top: 530, width: 760, fontFamily: FONT, fontSize: 56, fontWeight: 700, color: C.dim, lineHeight: 1.15}}>six ideas made from atomics and locks</div>
  </AbsoluteFill>
);
