import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO} from '../kit';
import {HutOutside, SnowGround, Walker, PARKA} from '../world';

// The hut at dusk: the last one out pulls the door to; the count on the plate is down to one.
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <SnowGround y={700} dusk={0.7} />
      <HutOutside x={1400} y={790} s={1.25} light={1} smoke={1} door={0.55} f={40} />
      <Walker x={1610} y={820} s={0.62} color={PARKA[0]} hl={[-113, -250]} />
      {[0, 1, 2].map(i => <g key={i}>{Array.from({length: 7}, (_, j) => <ellipse key={j} cx={1560 - i * 160 - j * (60 + i * 30)} cy={850 + j * 34} rx={10} ry={6} fill="#6f7895" opacity={0.7} />)}</g>)}
      {/* the count plate */}
      <g transform="translate(1790,170)">
        <rect x={-74} y={-60} width={148} height={130} rx={18} fill="#4b3d25" stroke="#c99a4c" strokeWidth={5} />
        <rect x={-60} y={-46} width={120} height={102} rx={10} fill="#1c1812" />
        <text x={0} y={34} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={92} fill={C.gold}>1</text>
      </g>
    </svg>
    <div style={{position: 'absolute', left: 90, top: 150, fontFamily: FONT, fontSize: 176, fontWeight: 800, color: '#ffffff', lineHeight: 1.0, textShadow: '0 8px 30px rgba(0,0,0,.55)'}}>The Last<br />One Out</div>
    <div style={{position: 'absolute', left: 96, top: 540, fontFamily: FONT, fontSize: 60, fontWeight: 700, color: C.gold, textShadow: '0 4px 18px rgba(0,0,0,.6)'}}>Drop and Rc in Rust</div>
  </AbsoluteFill>
);
