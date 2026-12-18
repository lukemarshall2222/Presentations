import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {Background} from '../chrome';
import {Backstage, Door, ArmOut, mono} from '../world';
// 1280×720: drawn at 1920×1080 and scaled. A dressing-room door, its bulb on, a hand putting out "Pending";
// the title large on the left.
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      <Backstage x0={0} x1={1920} top={0} floor={1010} bottom={1080} />
      <Door x={1190} y={1010} s={1.85} color={C.blue} open={0.32} bulb={1} lit={0.9} name="" cardW={150}
        out={<ArmOut x={70} y={-180} p={0.55} t="Pending" c={C.gold} w={200} />} />
      <defs><linearGradient id="thumbfade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0d0f14" stopOpacity={0.92} /><stop offset="0.4" stopColor="#0d0f14" stopOpacity={0.6} /><stop offset="0.58" stopColor="#0d0f14" stopOpacity={0} /></linearGradient></defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#thumbfade)" />
    </svg>
    <div style={{position: 'absolute', left: 80, top: 170, width: 1000, fontFamily: FONT, fontSize: 190, fontWeight: 900, color: C.text, lineHeight: 0.98, textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>Ask Again Later</div>
    <div style={{position: 'absolute', left: 86, top: 800, fontFamily: mono, fontSize: 64, fontWeight: 800, color: C.gold, textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>Future · poll · Pin</div>
  </AbsoluteFill>
);
