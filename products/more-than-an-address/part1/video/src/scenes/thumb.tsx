import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, Svg} from '../kit';
import {Room, Tin, TIN_HOLE, Key, WBox, Lamp} from '../world';
// A workshop bench: the wooden box and the tin toy with its key in, and the title.
export const Thumb: React.FC = () => {
  const k = 1.0, TX = 1300, FL = 940, hx = TX + TIN_HOLE[0] * k, hy = FL + TIN_HOLE[1] * k;
  return (
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Room bench={FL} lx={1400} ly={300} drawers={false} />
      <Svg>
        <WBox x={700} y={FL} s={0.8} fit={[1, 1]} />
        <Tin x={TX} y={FL} s={k} plate={1} hole={1} stamp={1} val="5" />
        <g transform={`translate(${hx},${hy})`}><Key x={0} y={0} rot={4} s={1.0} turn={0} ins={1} /></g>
      </Svg>
      <div style={{position: 'absolute', left: 90, top: 120, fontFamily: FONT, fontSize: 170, lineHeight: 1.0, fontWeight: 800, color: C.text, textShadow: '0 6px 24px rgba(0,0,0,.6)'}}>More Than<br />an Address</div>
      <div style={{position: 'absolute', left: 96, top: 490, fontFamily: FONT, fontSize: 56, fontWeight: 700, color: C.gold}}>Box and Deref in Rust</div>
    </AbsoluteFill>
  );
};
