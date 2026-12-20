// Thumbnail (1280x720): the title, and the control card under the goal it answers.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO} from '../kit';
import {paintLean} from '../lean';
import {ControlCard, cardSize, WOOD, WOOD2} from '../world';
import {INDEX_GOAL} from '../code';

export const Thumb: React.FC = () => {
  const box = 150, sz = cardSize(3, box), k = 0.62;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', inset: 0}}>
        <path d="M0,560 L1280,560 L1280,720 L0,720 Z" fill={WOOD} />
        <path d="M0,560 L1280,560 L1280,572 L0,572 Z" fill="#a8855e" />
        {[0, 1, 2, 3].map(i => <path key={i} d={`M0,${600 + i * 30} C400,${592 + i * 30} 900,${610 + i * 30} 1280,${600 + i * 30}`} fill="none" stroke={WOOD2} strokeWidth={2} opacity={0.35} />)}
        <g transform={`translate(${1280 - sz.w * k - 40},${400}) scale(${k})`}>
          <ControlCard x={0} y={0} box={box} punched={[1, 1, 1]} ticks={[1, 1, 1]} rot={-3} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 60, top: 70, fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.0, color: C.text, letterSpacing: -1}}>
        Evidence,<br /><span style={{color: C.gold}}>Please</span>
      </div>
      <div style={{position: 'absolute', left: 64, top: 300, fontFamily: FONT, fontWeight: 700, fontSize: 38, color: C.dim}}>propositions and proofs in Lean</div>
      <div style={{position: 'absolute', left: 60, top: 400, padding: '16px 26px', borderRadius: 16, border: `3px solid ${C.teal}`, background: 'rgba(17,25,30,0.94)', fontFamily: MONO, fontSize: 34, color: C.text, whiteSpace: 'pre'}}>
        <span>{paintLean(INDEX_GOAL, 'g')}</span>
      </div>
    </AbsoluteFill>
  );
};
