// The 1280 x 720 thumbnail: the presenter at the microphone, the lit sign, the title.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {Guest, Desk, Defs, OnAir, mono} from '../world';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: '#16181d', overflow: 'hidden'}}>
    <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <Defs id="th" />
      <defs><radialGradient id="th-room" cx="0.72" cy="0.55" r="0.75"><stop offset="0" stopColor="#d89a55" /><stop offset="0.45" stopColor="#6b4526" /><stop offset="1" stopColor="#16130f" /></radialGradient>
        <linearGradient id="th-l" x1="0" x2="1"><stop offset="0" stopColor="#101217" stopOpacity="0.97" /><stop offset="0.5" stopColor="#101217" stopOpacity="0.8" /><stop offset="0.75" stopColor="#101217" stopOpacity="0" /></linearGradient></defs>
      <rect width={1280} height={720} fill="url(#th-room)" />
      {Array.from({length: 7}, (_, r) => Array.from({length: 13}, (_, c) => <path key={`${r}${c}`} d={`M${6 + c * 100},${6 + r * 100} h86 l-43,42 z M${6 + c * 100},${92 + r * 100} h86 l-43,-42 z`} fill="#000" opacity={0.12 + 0.05 * ((r + c) % 2)} />))}
      <rect width={1280} height={720} fill="url(#th-l)" />
      <g transform="translate(700,196) scale(1.5)"><Guest id="th" /><Desk id="th" /></g>
    </svg>
    <OnAir cx={1010} y={40} s={0.62} on={1} />
    <div style={{position: 'absolute', left: 60, top: 70, fontFamily: FONT, fontSize: 134, fontWeight: 800, letterSpacing: -4, lineHeight: 1.02, color: C.text, textShadow: '0 6px 30px rgba(0,0,0,0.7)'}}>Long<br />Enough<br />to Borrow</div>
    <div style={{position: 'absolute', left: 64, top: 548, fontFamily: FONT, fontSize: 50, fontWeight: 700, color: C.text, background: rgba('#101217', 0.75), borderRadius: 18, border: `4px solid ${C.orange}`, padding: '10px 30px 14px'}}>what <span style={{fontFamily: mono, color: C.orange, fontSize: 60}}>'a</span> really says</div>
  </AbsoluteFill>
);
