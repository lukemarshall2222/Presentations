import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Defs, Base, Ring, Planet} from '../orrery';

/** Thumbnail: the title, and the orrery with three planets on their rings. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Defs />
      <g transform="translate(-120 -40) scale(0.86)">
        <Base cx={1210} cy={440} w={460} />
        {[110, 185, 260].map((r, i) => <Ring key={i} cx={1210} cy={440} r={r} n={12} />)}
        <Planet cx={1210} cy={440} r={110} a={0.6} size={16} />
        <Planet cx={1210} cy={440} r={185} a={2.4} size={20} fill="planetG" />
        <Planet cx={1210} cy={440} r={260} a={-0.4} size={22} fill="planetS" />
      </g>
    </svg>
    <div style={{position: 'absolute', left: 60, top: 200, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text}}>
      <T s={84} w={800} lh={1.0}>Until the<br />Next Tick</T>
      <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>Tasks in RavenSPARK</T>
    </div>
  </AbsoluteFill>
);
