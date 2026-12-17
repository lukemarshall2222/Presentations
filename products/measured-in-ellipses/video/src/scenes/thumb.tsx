import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT, MONO} from '../kit';
import {CLOUD, SIG, A_PT, B_PT, toS, ellipsePath, Pl} from '../motifs';
/** Thumbnail: the tilted cloud with its 1 to 4 rings, customers A (1.5) and B (4.5), and the title. */
const PL: Pl = {cx: 560, cy: 560, k: 120};
export const Thumb: React.FC = () => {
  const m = toS(PL);
  return (
    <AbsoluteFill>
      <Background />
      <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {CLOUD.map((p, i) => { const q = m(p); return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill="#dfe5f5" opacity={0.8} />; })}
          {[1, 2, 3, 4].map(c => <path key={c} d={ellipsePath([0, 0], SIG, c, m)} fill="none" stroke={C.violet} strokeWidth={6} opacity={0.9 - c * 0.12} />)}
          {[A_PT, B_PT].map((p, i) => { const q = m(p); return <circle key={i} cx={q[0]} cy={q[1]} r={22} fill={C.gold} stroke={C.bg} strokeWidth={5} />; })}
          <text x={m(A_PT)[0] + 34} y={m(A_PT)[1] - 18} fill={C.gold} fontFamily={MONO} fontWeight={800} fontSize={64}>1.5</text>
          <text x={m(B_PT)[0] + 34} y={m(B_PT)[1] + 60} fill={C.gold} fontFamily={MONO} fontWeight={800} fontSize={64}>4.5</text>
        </svg>
        <div style={{position: 'absolute', left: 1060, top: 380, width: 780, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.9), border: `4px solid ${C.violet}`, color: C.text, fontFamily: FONT}}>
          <T s={112} w={800} center lh={1.02}>Measured in Ellipses</T>
        </div>
      </div>
    </AbsoluteFill>
  );
};
