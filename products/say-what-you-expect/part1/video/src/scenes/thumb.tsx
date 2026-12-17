import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, Svg} from '../kit';
import {monoStack} from '../palette';
import {Hall, Car, Barrier, TargetG} from '../world';

// The test car folded against the block, its targets showing, and the verdict it earns.
export const Thumb: React.FC = () => <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
  <Background />
  <Hall y={930} stripe={false} lamps={[420, 1150]} />
  <div style={{position: 'absolute', left: 90, top: 66, fontFamily: FONT, fontSize: 178, lineHeight: 1.02, fontWeight: 800, letterSpacing: -4, color: C.text}}>Say What<br />You <span style={{color: C.gold}}>Expect</span></div>
  <Barrier x={1500} y={936} h={560} w={300} dent={1} />
  <Car x={1052} y={930} s={2.06} crushK={1}><TargetG x={366} y={132} r={24} /><TargetG x={236} y={31} r={22} /><TargetG x={226} y={166} r={20} /></Car>
  <Svg>{[[-66, 90, 130], [-92, 90, 160], [-118, 90, 130]].map(([a, r, l], i) => { const t = a * Math.PI / 180 - 0.55, x = 1440, y = 600; return <line key={i} x1={x + Math.cos(t) * r} y1={y + Math.sin(t) * r} x2={x + Math.cos(t) * (r + l)} y2={y + Math.sin(t) * (r + l)} stroke={C.gold} strokeWidth={16} strokeLinecap="round" />; })}</Svg>
  <div style={{position: 'absolute', left: 1330, top: 110, padding: '18px 44px', borderRadius: 18, background: C.red, color: '#14171c', fontFamily: monoStack(MONO), fontSize: 92, fontWeight: 700, boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>FAILED</div>
</AbsoluteFill>;
