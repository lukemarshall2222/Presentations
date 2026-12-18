// 1280 × 720 thumbnail: the snapped thread as the title's question mark, over the dark mill.
import React from 'react';
import {C, FONT} from '../kit';
import {M} from '../palette';
import {Mill} from '../mill';
import {Fray, P2, Spool, Thread, crv} from '../motifs';
import {QCoil, QM} from './a';
export const Thumb: React.FC = () => {
  const q = QM.map(([x, y]) => [1010 + x * 2.2, 470 + y * 2.2] as P2);
  return <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 30%, #2c3242, #141823 75%)', overflow: 'hidden'}}>
    <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(-30,330) scale(0.36)" opacity={0.42}><Mill on={{sensor: 1, screen: 1, store: 1}} shelf={6} t={40} dark={0.2} /></g>
      <rect width={1280} height={720} fill="#141823" opacity={0.28} />
      <Thread d={crv([[118, 118], [300, 112], [470, 122], [560, 150], [580, 190]])} w={20} /><Fray x={580} y={190} a={78} w={20} />
      <Thread d={crv([[1160, 118], [1000, 110], [880, 116], [790, 136], [772, 176]])} w={20} /><Fray x={772} y={176} a={102} w={20} />
      <Spool x={96} y={188} s={2} /><Spool x={1184} y={188} s={2} />
      <Thread d={crv(q)} w={44} /><QCoil x={1018} y={640} w={24} s={2.2} />
    </svg>
    <div style={{position: 'absolute', left: 80, top: 262, fontFamily: FONT, fontWeight: 800, fontSize: 190, lineHeight: 1.02, letterSpacing: -5, color: C.text, textShadow: '0 8px 30px rgba(0,0,0,0.6)'}}>Will It<br />Keep Up</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: M.gold}} />
  </div>;
};
