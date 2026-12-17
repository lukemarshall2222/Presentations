import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {PaintFan, W} from './_shared';
/** Thumbnail: the fan of six family chips under the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 0, top: 70, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 142, lineHeight: 1, color: C.text}}>Rewrite, Compute, Induct</div>
      <div style={{position: 'absolute', left: 0, top: 232, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 54, color: W.proved}}>Why3 · steering a stuck proof by hand</div>
      <PaintFan px={960} py={1000} ang={[-66, -40, -13, 13, 40, 66]} len={540} cw={200} r0={90} />
    </div>
  </AbsoluteFill>
);
