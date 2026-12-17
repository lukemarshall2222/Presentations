import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {QC} from '../motifs2';

/** Thumbnail: the title, 3329 in its colour, and the four-level canal. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 140, fontFamily: FONT, fontSize: 130, fontWeight: 800, color: C.text, lineHeight: 1}}>Modulo</div>
    <div style={{position: 'absolute', left: 104, top: 280, fontFamily: MONO, fontSize: 230, fontWeight: 700, color: QC.q, lineHeight: 1}}>3329</div>
    <div style={{position: 'absolute', left: 116, top: 540, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Verifying cryptographic Rust with Aeneas</div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[0, 1, 2, 3].map(i => { const x = 1080 + i * 190, top = 170 + i * 70, floor = top + 230, wy = top + 120;
        return <g key={i}><rect x={x} y={wy} width={170} height={floor - wy} fill={i === 3 ? rgba(QC.result, 0.5) : rgba(C.blue, 0.4)} /><path d={`M${x},${top} L${x},${floor} L${x + 170},${floor} L${x + 170},${top}`} fill="none" stroke={C.slate} strokeWidth={6} /></g>; })}
    </svg>
    <div style={{position: 'absolute', left: 1080, top: 720, width: 740, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>from the standard down to the code</div>
    <div style={{position: 'absolute', left: 116, top: 700, fontFamily: MONO, fontSize: 44, color: QC.r169, fontWeight: 700}}>a1 ≡ a · 169 (mod q)</div>
  </AbsoluteFill>
);
