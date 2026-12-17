import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, MONO, T, rgba} from '../kit';
/** Thumbnail: a field of inputs with the one that breaks the code, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        {Array.from({length: 22 * 11}, (_, k) => { const i = k % 22, j = Math.floor(k / 22); const hit = i === 17 && j === 3;
          return hit ? null : <circle key={k} cx={120 + i * 80 + (j % 2) * 40} cy={90 + j * 46} r={9} fill={rgba(C.violet, 0.55)} />; })}
        <circle cx={120 + 17 * 80 + 40} cy={90 + 3 * 46} r={40} fill="none" stroke={C.red} strokeWidth={6} />
        <circle cx={120 + 17 * 80 + 40} cy={90 + 3 * 46} r={18} fill={C.red} />
      </svg>
      <div style={{position: 'absolute', left: 120, top: 600, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.blue}`}}>
        <T s={140} w={800} lh={1.02}>One in Four Billion</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Model-Checked Rust · video 2</T>
      </div>
    </div>
  </AbsoluteFill>
);
