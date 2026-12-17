import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {STREET, NEAR5, NEW_HOUSE, NEW_PRICE} from '../motifs';
import {HouseIcon} from './a';
/** Thumbnail: the street with the new house and its five nearest neighbours lit, and the title. */
export const Thumb: React.FC = () => {
  const s = 22 + NEW_HOUSE.size * 0.12;
  return (
    <AbsoluteFill>
      <Background />
      <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform="translate(-40 -60) scale(1.12)">
            {STREET.map((h, i) => <HouseIcon key={i} h={h} roof={NEAR5.includes(i) ? C.gold : undefined} />)}
            {NEAR5.map(i => <line key={i} x1={NEW_HOUSE.p[0]} y1={NEW_HOUSE.p[1]} x2={STREET[i].p[0]} y2={STREET[i].p[1]} stroke={rgba(C.gold, 0.55)} strokeWidth={4} />)}
            <rect x={NEW_HOUSE.p[0] - s / 2} y={NEW_HOUSE.p[1] - s / 2} width={s} height={s} rx={4} fill={C.gold} />
            <text x={NEW_HOUSE.p[0]} y={NEW_HOUSE.p[1] + s / 2 + 44} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={40}>{`≈ ${NEW_PRICE}k`}</text>
          </g>
        </svg>
        <div style={{position: 'absolute', left: 1180, top: 380, width: 660, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
          <T s={110} w={800} center lh={1.02}>Ask the Neighbours</T>
        </div>
      </div>
    </AbsoluteFill>
  );
};
