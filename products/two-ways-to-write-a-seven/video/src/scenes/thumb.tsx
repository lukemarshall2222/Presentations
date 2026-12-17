import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {SEV_A, SEV_B, toS, ellipsePath, meanOf, covOf, Pl} from '../motifs';
import {Seven} from './a';
/** Thumbnail: the two clumps of sevens, each with its own ellipse, a plain and a barred seven, and the title. */
const PL: Pl = {cx: 520, cy: 560, k: 150};
export const Thumb: React.FC = () => {
  const m = toS(PL);
  return (
    <AbsoluteFill>
      <Background />
      <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {[SEV_A, SEV_B].map((ps, c) => <g key={c}>
            {ps.map((p, i) => { const q = m(p); return <circle key={i} cx={q[0]} cy={q[1]} r={9} fill={[C.amber, C.teal][c]} />; })}
            <path d={ellipsePath(meanOf(ps), covOf(ps), 2, m)} fill="none" stroke={[C.amber, C.teal][c]} strokeWidth={6} />
          </g>)}
          <Seven x={860} y={170} s={1.5} c={C.teal} w={10} barred />
          <Seven x={860} y={680} s={1.5} c={C.amber} w={10} />
        </svg>
        <div style={{position: 'absolute', left: 1100, top: 380, width: 740, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.9), border: `4px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
          <T s={104} w={800} center lh={1.02}>Two Ways to Write a Seven</T>
        </div>
      </div>
    </AbsoluteFill>
  );
};
