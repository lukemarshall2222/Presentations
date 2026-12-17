// The thumbnail: the title beside the open cabin case (1280×720).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {P, CabinCase} from '../terminal';
import {CASE_CHIPS} from './a';
import {V} from '../values';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 75% 55%, ${rgba(P.rv, 0.16)}, transparent 55%), radial-gradient(circle at 20% 25%, ${rgba(P.arm, 0.18)}, transparent 55%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 64, top: 96, fontFamily: FONT, fontSize: 108, fontWeight: 900, lineHeight: 0.98, color: C.text, letterSpacing: -1}}>Other<br />Chips,<br /><span style={{color: P.v2}}>Other<br />Versions</span></div>
    <div style={{position: 'absolute', left: 68, top: 560, width: 560, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.dim, lineHeight: 1.25}}>RTIC on Cortex-M0, RISC-V,<br />and from version 1 to 2</div>
    <CabinCase x={640} y={150} s={0.88} chips={CASE_CHIPS} ceil={V.figure.ceiling_R} />
  </AbsoluteFill>
);
