// 1280 x 720 thumbnail: a cyan film over a pile of filled-in forms, one box still in pencil.
import React from 'react';
import {C, FONT, rnd} from '../kit';
import {MiniCard} from '../motifs';
export const Thumb: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
    <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 34}, (_, i) => <MiniCard key={i} x={640 + rnd('tx' + i) * 640} y={260 + rnd('ty' + i) * 520} a={(rnd('ta' + i) - 0.5) * 1.4} w={190} h={122} seed={i} />)}
      <g transform="rotate(-4 960 380)">
        <rect x={700} y={130} width={520} height={470} rx={10} fill="rgba(94,200,216,0.18)" stroke={C.film} strokeWidth={5} />
        {[0, 1, 2].map(i => <rect key={i} x={740} y={180 + i * 90} width={440} height={60} rx={6} fill="none" stroke={C.film} strokeWidth={4} />)}
        <rect x={740} y={450} width={440} height={100} rx={8} fill="none" stroke={C.pencil} strokeWidth={4} strokeDasharray="16 12" />
      </g>
      <defs><linearGradient id="tl"><stop offset="0" stopColor="#1a1411" stopOpacity={0.92} /><stop offset="0.5" stopColor="#1a1411" stopOpacity={0.6} /><stop offset="0.75" stopColor="#1a1411" stopOpacity={0} /></linearGradient></defs>
      <rect width={1280} height={720} fill="url(#tl)" />
    </svg>
    <div style={{position: 'absolute', left: 70, top: 150, fontFamily: FONT, fontWeight: 800, fontSize: 138, lineHeight: 1.0, letterSpacing: -4, color: C.text, textShadow: '0 8px 30px rgba(0,0,0,0.7)'}}>Free<br />to Be<br />Wrong</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: C.film}} />
  </div>
);
