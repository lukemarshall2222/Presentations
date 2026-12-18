import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {Background} from '../chrome';
import {Organ, Plate, Counter, Street, ORG} from '../world';
// The street organ at rest, its handle untouched: nothing has run yet.
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <Street y={950} lx={1300} />
    <div style={{position: 'absolute', left: 820, top: 300, width: 1180, height: 760, transform: 'scale(0.9)', transformOrigin: '0 0'}}>
      <svg width={1180} height={760} style={{position: 'absolute', overflow: 'visible'}}><Organ adv={0.12} turn={0} /></svg>
      <Plate x={ORG.kx + 34} y={ORG.by - 30} w={170} h={ORG.bh + 52} s={22} />
      <Counter x={470} y={600} n={0} s={1.4} />
    </div>
    <div style={{position: 'absolute', left: 80, top: 120, fontFamily: FONT, fontSize: 168, lineHeight: 1.0, fontWeight: 800, color: C.text}}>Nothing<br />Until<br />You Ask</div>
    <div style={{position: 'absolute', left: 86, top: 680, fontFamily: FONT, fontSize: 64, fontWeight: 700, color: C.gold}}>iterators in Rust</div>
  </AbsoluteFill>
);
