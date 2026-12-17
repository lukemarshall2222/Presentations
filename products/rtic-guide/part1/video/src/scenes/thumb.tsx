// The thumbnail (1280x720): the title, the chip with its controller lit, and the ceiling thermometer at 4.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {Thermometer} from '../bench';
import {MCU} from './a';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 70% 55%, ${rgba(C.light, 0.12)}, transparent 60%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 70, top: 80, fontFamily: FONT, fontSize: 96, fontWeight: 900, lineHeight: 1.0, color: C.brass, letterSpacing: -1}}>The Interrupt<br />Controller<br />Schedules</div>
    <div style={{position: 'absolute', left: 74, top: 440, width: 560, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.ink, lineHeight: 1.25}}>RTIC: real-time scheduling<br />with no kernel</div>
    <MCU x={600} y={330} s={0.56} lit={1} kernel={0} bar={0.7} />
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Thermometer sc={{x: 1170, y0: 560, step: 74}} level={4} />
    </svg>
    <div style={{position: 'absolute', left: 74, top: 600, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: rgba(C.copper, 0.95)}}>ceilings · one register · no deadlocks</div>
  </AbsoluteFill>
);
