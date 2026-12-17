import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {monoStack} from '../palette';
import {RustCard} from '../rustkit';
import {Q_FN} from '../code';

/** Thumbnail: the title, and the function whose matches became two question marks. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 170, fontFamily: FONT, fontSize: 168, fontWeight: 800, color: C.text, lineHeight: 1}}>Pass<br />It <span style={{color: C.gold}}>Up</span></div>
    <div style={{position: 'absolute', left: 116, top: 560, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim, width: 760}}>Propagating errors, the <span style={{fontFamily: monoStack(MONO), color: C.gold}}>?</span> operator, and when to panic</div>
    <RustCard x={860} y={330} s={26} at={-100} code={Q_FN}
      hl={[{line: 1, at: -100, from: 51, to: 52, color: C.gold}, {line: 3, at: -100, from: 47, to: 48, color: C.gold}]} />
  </AbsoluteFill>
);
