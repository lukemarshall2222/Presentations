import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {Dinghy, GoalChip, W} from './_shared';
import {Sea} from './a';
/** Thumbnail: the becalmed dinghy, sail slack with three question marks, oars out, under the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Sea y={800} />
      <Dinghy x={700} y={200} k={1.05} fill={0} oars={1} names={[1, 1, 1]} marks={1} chip={<GoalChip name="goal" status="unknown" size={38} />} />
      <div style={{position: 'absolute', left: 90, top: 80, width: 1100, fontFamily: FONT, fontWeight: 800, fontSize: 158, lineHeight: 1.0, color: C.text}}>When<br />Automation<br />Runs Out</div>
      <div style={{position: 'absolute', left: 96, top: 586, width: 640, fontFamily: FONT, fontWeight: 700, fontSize: 54, lineHeight: 1.2, color: W.proved}}>Why3 · Coq, Isabelle, PVS<br />and the rest of the toolbox</div>
    </div>
  </AbsoluteFill>
);
