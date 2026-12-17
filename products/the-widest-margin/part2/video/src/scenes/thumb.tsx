import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {P, Dot, RoadG, roadOf, toS, XOR, xorG} from './_shared';
/** Thumbnail: the ex-or road under a kernel, and the title. */
const B = [-2, 2, -2, 2];
const map = toS({cx: 560, cy: 540, k: 210});
const R = roadOf(xorG, B, map, 110, 90);
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={140} y={120} width={840} height={840} rx={24} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={3} />
        <RoadG r={R} tint={0.16} w={9} />
        {XOR.X.map((x: number[], i: number) => <Dot key={i} p={map(x)} c={XOR.r[i] > 0 ? P.pos : P.neg} r={30} sv />)}
      </svg>
      <div style={{position: 'absolute', left: 1080, top: 380, width: 740, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
        <T s={124} w={800} center lh={1.02}>Similar Enough</T>
      </div>
    </div>
  </AbsoluteFill>
);
