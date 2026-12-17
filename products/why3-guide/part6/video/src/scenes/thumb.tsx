import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, rgba} from '../kit';
import {ToolRoll} from './_shared';
/** Thumbnail: the open tool roll, every tool lifted, under the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 0, top: 120, width: 1920}}>
        <ToolRoll open={1} tie={0} lift={[0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6]} caps={[1, 1, 1, 1, 1, 1, 1, 1]} bright={[0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 70, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 150, lineHeight: 1, color: C.text, textShadow: '0 6px 24px rgba(0,0,0,0.6)'}}>State, Ghosts and Loops</div>
      <div style={{position: 'absolute', left: 0, top: 960, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 56, color: '#4fb37a'}}>Why3 · programs, effects, ghosts, loops</div>
    </div>
  </AbsoluteFill>
);
