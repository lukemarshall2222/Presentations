// 1280 x 720 thumbnail: the layout under the work lamp, R1 stopped exactly on the white mark; the title in the dark
// at the top right, clear of the lamp.
import React from 'react';
import {C, FONT} from '../kit';
import {Layout, Loco, RX, ride, view} from '../rail';
export const Thumb: React.FC = () => {
  const rd = ride(RX.mark);
  return (
    <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
      <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
        <g transform={view(2780, 760, 0.62, 640, 360)}><Layout><Loco x={RX.mark} y={rd.y} rot={-rd.rot} /></Layout></g>
      </svg>
      <div style={{position: 'absolute', right: 56, top: 40, textAlign: 'right', fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.0, letterSpacing: -3, color: C.text, textShadow: '0 8px 30px rgba(0,0,0,0.8)'}}>Stop on<br />the Mark</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: C.mark}} />
    </div>
  );
};
