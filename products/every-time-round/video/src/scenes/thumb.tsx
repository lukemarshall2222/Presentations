import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, T, rgba} from '../kit';
/** Thumbnail: a loop of track with a signal and its invariant plate, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT}}>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        <ellipse cx={1300} cy={330} rx={420} ry={220} fill="none" stroke={C.slate} strokeWidth={14} />
        <ellipse cx={1300} cy={330} rx={392} ry={194} fill="none" stroke={C.slate} strokeWidth={14} />
        {Array.from({length: 48}, (_, k) => { const a = (k / 48) * 2 * Math.PI; return <line key={k} x1={1300 + 380 * Math.cos(a)} y1={330 + 182 * Math.sin(a)} x2={1300 + 434 * Math.cos(a)} y2={330 + 232 * Math.sin(a)} stroke={rgba(C.slate, 0.6)} strokeWidth={6} />; })}
        <rect x={1260} y={150} width={80} height={110} rx={16} fill={C.panel} stroke={C.line} strokeWidth={4} />
        <circle cx={1300} cy={205} r={30} fill={C.green} />
        <line x1={1300} y1={260} x2={1300} y2={300} stroke={C.slate} strokeWidth={8} />
      </svg>
      <div style={{position: 'absolute', left: 1110, top: 300, width: 380, padding: '14px 0', borderRadius: 16, background: rgba(C.teal, 0.22), border: `4px solid ${C.teal}`, fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.text, textAlign: 'center'}}>i ≤ n</div>
      <div style={{position: 'absolute', left: 120, top: 640, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.teal}`}}>
        <T s={130} w={800} lh={1.02}>Every Time Round</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Proving Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
