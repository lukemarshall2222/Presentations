import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, HAND, Sv, Night, StoneWall, Cell, Candle, M, TH} from '../world';

/** Thumbnail: the title, and two cells: one candle burning, one asleep. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Night />
    <Sv>
      <StoneWall x={0} y={0} w={1920} h={1080} seed="th" o={0.85} />
      <rect x={0} y={0} width={1920} height={1080} fill="rgba(10,11,16,0.45)" />
      <Cell x={1080} y={330} w={260} h={460} n={7} slate="0" f={10} candle={{lit: 1, h: 230, wax: TH.main}} />
      <Cell x={1570} y={330} w={260} h={460} n={8} slate="0" f={10} candle={{lit: 0, h: 230, wax: TH.A, smoke: 0.8}} />
      <rect x={0} y={790} width={1920} height={40} fill={M.stoneL} />
    </Sv>
    <div style={{position: 'absolute', left: 90, top: 120, fontFamily: HAND, fontSize: 200, fontWeight: 700, lineHeight: 1.0, color: M.chalk}}>Sleep<br />on It</div>
    <div style={{position: 'absolute', left: 98, top: 560, width: 820, fontFamily: FONT, fontSize: 56, fontWeight: 700, color: C.dim, lineHeight: 1.15}}>what the operating system offers a waiting thread</div>
    <div style={{position: 'absolute', left: 98, top: 760, fontFamily: FONT, fontSize: 48, fontWeight: 800, color: C.gold}}>futex · pthreads · wait on an address</div>
  </AbsoluteFill>
);
void Candle;
