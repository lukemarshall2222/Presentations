import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, Svg} from '../kit';
import {Tank, Person, Net, Tx, hatchAt, mono} from '../world';
import {Wall} from './a';
// A tank seen from the keepers' side: a keeper's net through the open hatch, the number changed inside, and the title.
export const Thumb: React.FC = () => {
  const T = {x: 1000, y: 430, w: 760, h: 460};
  const hp = hatchAt(T);
  return (
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Wall />
      <Svg>
        <Tank {...T} hatch={1} f={10} back />
        <Tx x={T.x + T.w * 0.36} y={T.y + T.h * 0.62} s={200} m c={C.gold}>15</Tx>
        <Person x={1700} y={420} s={0.9} flip hl={[90, -250]} hr={[60, -150]} />
        <Net gx={1619} gy={195} hx={hp[0]} hy={hp[1] + 130} r={44} />
      </Svg>
      <div style={{position: 'absolute', left: 90, top: 120, fontFamily: FONT, fontSize: 170, lineHeight: 1.0, fontWeight: 800, color: C.text, textShadow: '0 6px 24px rgba(0,0,0,.6)'}}>Changed<br />from the<br />Inside</div>
      <div style={{position: 'absolute', left: 96, top: 680, fontFamily: FONT, fontSize: 56, fontWeight: 700, color: C.gold}}><span style={{fontFamily: mono}}>RefCell</span> and <span style={{fontFamily: mono}}>Weak</span> in Rust</div>
    </AbsoluteFill>
  );
};
