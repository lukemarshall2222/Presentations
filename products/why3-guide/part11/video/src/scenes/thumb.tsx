import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, Svg} from '../kit';
import {RingsSvg, GoalChip, W} from './_shared';
/** Thumbnail: the trunk's four rings, the heart lit, beside the title and the three states of a kept proof. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.66667)', transformOrigin: '0 0', color: C.text}}>
      <Svg><RingsSvg cx={1390} cy={545} s={1.62} warm={[1, 0, 0, 0]} lit={[1, 0, 0, 0]} label={[1, 1, 1, 1]} uid="thumb" /></Svg>
      <div style={{position: 'absolute', left: 90, top: 210, fontFamily: FONT, fontWeight: 800, fontSize: 178, lineHeight: 1, color: C.text}}>Proofs<br />on<br />Record</div>
      <div style={{position: 'absolute', left: 96, top: 790, fontFamily: FONT, fontWeight: 700, fontSize: 58, color: W.proved}}>Why3 sessions and strategies</div>
      <div style={{position: 'absolute', left: 96, top: 890, display: 'flex', gap: 20}}><GoalChip name="proved" status="proved" size={42} /><GoalChip name="obsolete" status="unknown" size={42} /></div>
    </div>
  </AbsoluteFill>
);
