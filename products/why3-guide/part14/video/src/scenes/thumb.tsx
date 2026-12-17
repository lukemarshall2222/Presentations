import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {Slab, Drip, DRIPS, C_LINES, J_LINES, W} from './_shared';
/** Thumbnail: the two castings under the title, the wax left behind. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 0, top: 80, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 168, lineHeight: 1, color: C.text}}>Down to C and Java</div>
      <div style={{position: 'absolute', left: 0, top: 270, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 60, color: W.proved}}>Why3 · the code crosses, the proof stays home</div>
      <Slab steel letter="C" x={180} y={400} w={740} h={400} lines={C_LINES.slice(0, 5)} s={38} />
      <Slab steel letter="Java" x={1000} y={400} w={740} h={400} lines={J_LINES.slice(0, 5)} s={38} />
      {DRIPS.map((t, k) => <Drip key={t} t={t} x={510 + k * 300} y={880} w={260} s={38} />)}
    </div>
  </AbsoluteFill>
);
