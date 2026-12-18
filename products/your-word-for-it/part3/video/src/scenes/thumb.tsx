// Thumbnail (1280x720): a str as a balloon of any size, held down by its 16-byte ticket.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {STRC, dk, lt, BoltTicket, PigeonWall} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(900px 600px at 900px 300px, #2a2219, ${C.bg} 75%)`, overflow: 'hidden', fontFamily: FONT}}>
    <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <g opacity={0.5}><PigeonWall x={-40} y={-60} cols={8} rows={4} cw={182} ch={190} lit={0.22} /></g>
      <rect x={0} y={0} width={1280} height={720} fill="url(#fade)" />
      <defs><linearGradient id="fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={C.bg} stopOpacity={0.96} /><stop offset="0.55" stopColor={C.bg} stopOpacity={0.6} /><stop offset="1" stopColor={C.bg} stopOpacity={0.1} /></linearGradient></defs>
      {/* the string, then the balloon */}
      <path d="M1000,560 C960,500 1040,440 990,372" stroke="#e7dcc2" strokeWidth={5} fill="none" />
      <ellipse cx={1000} cy={220} rx={170} ry={190} fill={STRC} stroke={dk(STRC, 0.45)} strokeWidth={6} />
      <ellipse cx={940} cy={140} rx={42} ry={66} fill="#fff" opacity={0.35} />
      <path d="M982,412 L1018,412 L1000,392 Z" fill={dk(STRC, 0.3)} />
      <text x={1000} y={238} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={64} fontWeight={800} fill={dk(STRC, 0.65)}>str</text>
    </svg>
    <BoltTicket x={810} y={560} w={380} h={130} />
    <div style={{position: 'absolute', left: 64, top: 150, width: 720, fontSize: 112, fontWeight: 800, lineHeight: 1.02, color: '#f4efe6', letterSpacing: -2}}>Behind a<br />Pointer</div>
    <div style={{position: 'absolute', left: 68, top: 410, width: 640, fontSize: 40, fontWeight: 700, lineHeight: 1.25, color: lt(C.teal, 0.1)}}>any size of text,<br />one 16-byte ticket</div>
    <div style={{position: 'absolute', left: 68, top: 560, fontFamily: 'JetBrains Mono, monospace', fontSize: 40, fontWeight: 700, color: C.gold, background: 'rgba(0,0,0,0.35)', padding: '6px 18px', borderRadius: 12, border: `2px solid ${C.gold}`}}>&amp;str  !  ?Sized  fn</div>
    <div style={{position: 'absolute', left: 0, top: 0, width: 12, height: 720, background: C.teal}} />
  </AbsoluteFill>
);
