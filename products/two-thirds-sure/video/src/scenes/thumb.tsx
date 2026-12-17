import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Coin, P, T_23, R1, R2, Plot, sx_, sy_, pathOf} from '../motifs';
/** Thumbnail: the crossing risk lines with the 2/3 pin, the coin, and the title. */
const RP: Plot = {x: 140, y: 300, w: 820, h: 520};
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={RP.x} y1={RP.y + RP.h} x2={RP.x + RP.w + 20} y2={RP.y + RP.h} stroke={C.dim} strokeWidth={5} />
        <line x1={RP.x} y1={RP.y + RP.h} x2={RP.x} y2={RP.y - 20} stroke={C.dim} strokeWidth={5} />
        <path d={pathOf(RP, R1, 0, 1, 0, 10, 60, 0, 1)} fill="none" stroke={P.c1} strokeWidth={10} />
        <path d={pathOf(RP, R2, 0, 1, 0, 10, 60, 0, 1)} fill="none" stroke={P.c2} strokeWidth={10} />
        <line x1={sx_(RP, T_23, 0, 1)} y1={sy_(RP, R1(T_23), 0, 10)} x2={sx_(RP, T_23, 0, 1)} y2={RP.y + RP.h} stroke={C.text} strokeWidth={5} strokeDasharray="14 10" />
        <circle cx={sx_(RP, T_23, 0, 1)} cy={sy_(RP, R1(T_23), 0, 10)} r={18} fill={C.gold} />
        <Coin x={1500} y={300} r={130} face="2/3" fs={96} />
      </svg>
      <div style={{position: 'absolute', left: 1060, top: 560, width: 780, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.9), border: `4px solid ${C.gold}`}}>
        <T s={108} w={800} center lh={1.02}>Two Thirds Sure</T>
      </div>
    </div>
  </AbsoluteFill>
);
