import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {Pseudo, PROGRAM} from '../motifs';

/** Thumbnail: the title, and the ten lines with their one invariant. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 170, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Ten Percent<br /><span style={{color: C.teal}}>Right</span></div>
    <div style={{position: 'absolute', left: 116, top: 540, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim, width: 760, lineHeight: 1.25}}>Binary search, written from a loop invariant</div>
    <Pseudo x={1000} y={170} w={800} s={34} lines={PROGRAM} hl={i => (i === 2 ? 1 : 0)} hc={C.teal} />
  </AbsoluteFill>
);
