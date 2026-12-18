// 1280x720 thumbnail, drawn at 1920x1080 and scaled down: title left, the waiting player's clock and board right.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, Svg} from '../kit';
import {Background} from '../chrome';
import {Table3, MIDDLE, ChessClock, Room} from '../world';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <Svg>
      <Room y={760} />
      <Table3 x={1440} y={960} w={560} men={MIDDLE} c={C.orange} flag={0} legs={false} wide={0.75} behind={<ChessClock x={1160} y={330} s={0.9} tilt={1} a={8} b={41} runA={0} runB={1} />} />
    </Svg>
    <div style={{position: 'absolute', left: 90, top: 170, width: 1000, fontFamily: FONT, fontSize: 190, lineHeight: 1.0, fontWeight: 800, color: C.text}}>While<br />You<br /><span style={{color: C.gold}}>Wait</span></div>
    <div style={{position: 'absolute', left: 96, top: 790, display: 'flex', gap: 22, fontFamily: FONT, fontSize: 52, fontWeight: 800}}>
      <span style={{color: C.orange}}>async</span><span style={{color: C.dim}}>·</span><span style={{color: C.blue}}>.await</span><span style={{color: C.dim}}>·</span><span style={{color: C.green}}>Rust</span>
    </div>
  </AbsoluteFill>
);
