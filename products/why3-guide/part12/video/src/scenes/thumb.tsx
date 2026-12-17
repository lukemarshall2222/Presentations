import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {Ladder, W, B} from './_shared';
/** Thumbnail: the rope ladder under its red chip, with the reason hanging beside it. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, color: C.text}}>
      <B x={90} y={170} w={900} style={{fontSize: 190, fontWeight: 800, lineHeight: 0.98, fontFamily: FONT}}>When It Says No</B>
      <B x={96} y={790} style={{fontSize: 58, fontWeight: 700, color: W.unknown}}>x = 0, y = 3</B>
      <B x={96} y={880} style={{fontSize: 54, fontWeight: 700, color: W.proved}}>Why3 · counterexamples</B>
      <Ladder cx={1430} top={190} step={180} drop={[1, 1, 1, 1]} write={[1, 1, 1, 1]} lit={[1, 1, 1, 1]} />
    </div>
  </AbsoluteFill>
);
