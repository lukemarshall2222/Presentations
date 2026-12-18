// 1280 x 720 thumbnail: the harbour at night, a ship heading out, and the sealed, numbered order.
import React from 'react';
import {C, FONT} from '../kit';
import {Defs, Sky, Water, Harbour, Ship, Lamp, Reflection} from '../world';
import {Order} from '../motifs';
import {V} from '../values';

const FLEET = [[760, 404, 3], [820, 418, 4], [905, 410, 3], [980, 430, 5], [1060, 414, 3], [1140, 440, 4], [1210, 420, 3], [870, 452, 5], [1010, 470, 6]];
export const Thumb: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', left: 0, top: 0}}>
      <Defs />
      <Sky h={400} stars={40} />
      <Water h={400} y1={720} />
      {FLEET.map(([x, y, r], i) => <g key={i}><Lamp x={x} y={y} r={r} kind="lamp" glow={1.3} /><Reflection x={x} y={y + r + 2} len={r * 8} w={r} o={0.4} /></g>)}
      <g transform="translate(1280,640) scale(0.62)"><Harbour x={0} y={0} breakwater={false} /></g>
      <Ship x={820} y={585} s={0.9} />
      <Order x={1040} y={250} w={300} h={190} rot={-6} version="v1.7" seal={1} lines={[V.raider.before.split(' ').slice(0, 2).join(' '), V.raider.before.split(' ').slice(2).join(' ')]} />
    </svg>
    <div style={{position: 'absolute', left: 64, top: 96, fontFamily: FONT, fontWeight: 800, fontSize: 118, lineHeight: 1.0, letterSpacing: -2, color: C.text, textShadow: '0 8px 30px rgba(0,0,0,0.6)'}}>Sealed<br />and<br />Numbered</div>
    <div style={{position: 'absolute', left: 70, top: 480, width: 260, height: 10, borderRadius: 5, background: C.brass}} />
  </div>
);
