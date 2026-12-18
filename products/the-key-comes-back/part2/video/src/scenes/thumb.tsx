import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, FrameCtx} from '../kit';
import {V, Wall, Room, roomPts, Jar, Keeper, KeyShape, Cord, PLATE, Pt} from '../world';

// 1280 x 720: a lit vault door, a keeper holding its key out on the coiled cord, the title on the left.
const FL = 1000, RX = 1060, RS = 1.5, PX = 270;
const R = roomPts(RX, FL, RS, PX);
const reel: Pt = [R.hook[0] + PLATE.reelDx * RS, R.hook[1] + PLATE.reelDy * RS];
const KX = 1790, KS = 1.3;
const hand: Pt = [KX - 84 * KS, FL - 250 * KS];
export const Thumb: React.FC = () => (
  <FrameCtx.Provider value={0}>
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: C.bg}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="thg"><stop offset="0" stopColor={V.warm} stopOpacity={0.35} /><stop offset="1" stopColor={V.warm} stopOpacity={0} /></radialGradient>
          <linearGradient id="thv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0f1115" stopOpacity={0.92} /><stop offset="0.5" stopColor="#0f1115" stopOpacity={0.35} /><stop offset="0.7" stopColor="#0f1115" stopOpacity={0} /></linearGradient>
        </defs>
        <Wall y={FL} x0={0} x1={1920} top={0} />
        <circle cx={RX + 300} cy={560} r={620} fill="url(#thg)" />
        <Room x={RX} y={FL} s={RS} lit={1} jar={<Jar x={0} y={0} label="5" />} plateX={PX} />
        <Keeper x={KX} y={FL} s={KS} flip color={C.orange} hand={[84, -250]} />
        <Cord pts={[reel, hand]} rest={150 * RS} s={RS} />
        <g transform={`translate(${hand[0]},${hand[1]}) rotate(28) scale(${RS})`}><KeyShape /></g>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#thv)" />
      </svg>
      <div style={{position: 'absolute', left: 90, top: 150, fontFamily: FONT, fontSize: 156, fontWeight: 800, color: C.text, lineHeight: 1.0, textShadow: '0 6px 30px rgba(0,0,0,.7)'}}>The Key<br />Comes Back</div>
      <div style={{position: 'absolute', left: 96, top: 530, fontFamily: FONT, fontSize: 58, fontWeight: 700, color: C.gold, textShadow: '0 4px 20px rgba(0,0,0,.8)'}}>Mutex, Arc, Send and Sync in Rust</div>
    </AbsoluteFill>
  </FrameCtx.Provider>
);
