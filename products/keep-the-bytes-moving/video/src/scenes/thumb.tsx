// The thumbnail (1280×720): the hill at night, every way down lit, with its title groomed into the snow.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {P} from '../palette';
import {BigHill, GroomedTitle} from '../hill';
import {TITLE} from '../script.mjs';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={1920} height={1080} fill={P.night} />
      <BigHill ways={{track: 1, rails: 1, rope: 1, lanes: 1}} t={37} huts={{computer: 1, sensor: 1, radio: 1, memory: 1, screen: 1}} names={false} />
      <GroomedTitle p={1} text={TITLE} y={985} s={156} id="gtt" />
    </svg>
    <div style={{position: 'absolute', left: 60, top: 56, fontFamily: FONT, fontSize: 60, fontWeight: 800, lineHeight: 1.08, color: C.text}}>UART? SPI?<br />I²C?</div>
    <div style={{position: 'absolute', right: 60, top: 62, textAlign: 'right', fontFamily: FONT, fontSize: 34, fontWeight: 700, lineHeight: 1.25, color: rgba(C.text, 0.8)}}>clocks, wires, turns<br />and buffers</div>
  </AbsoluteFill>
);
