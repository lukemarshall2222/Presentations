// 1280 x 720 thumbnail: the rucksack on the kitchen scale, and the title.
import React from 'react';
import {C, FONT} from '../kit';
import {Background} from '../chrome';
import {Pack, KScale} from '../world';
import {V} from '../values';
export const Thumb: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <Background />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <KScale x={1380} y={860} s={1.5} value={V.scorecard[0].total} />
        <Pack x={1380} y={1052} s={1.05} bulge={1} lidBulge={1} straps={[0.9, 0.9, 0.9]} boots={false} />
      </svg>
      <div style={{position: 'absolute', left: 110, top: 250, fontFamily: FONT, fontWeight: 800, fontSize: 190, lineHeight: 0.98, letterSpacing: -5, color: C.text, textShadow: '0 8px 30px rgba(0,0,0,0.7)'}}>Weigh<br />It First</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 20, background: C.moss}} />
    </div>
  </div>
);
