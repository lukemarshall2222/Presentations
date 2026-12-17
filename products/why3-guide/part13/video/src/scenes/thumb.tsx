import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, Svg} from '../kit';
import {Rocket, Tx, plume, DRV, OCA, W, CHARMS} from './_shared';
/** Thumbnail: the proved program, lifting off its pad into the OCaml sky on sand-coloured driver fins. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, color: C.text}}>
      <Svg>
        {plume('M900,1090 C900,860 980,740 1190,620', 1, 900, 54)}
        <g transform="translate(1600,150) rotate(42) scale(1.12)">
          <Rocket h={520} w={180} fin={1} flame={1}><Tx x={24} y={320} s={72} mono c="#1c2442" wt={800} t="rotate(-90 24 320)">max_sum</Tx></Rocket>
        </g>
        <circle cx={250} cy={800} r={78} fill={W.proved} /><path d="M212,802 l28,30 l52,-62" fill="none" stroke={C.bg} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M356,800 H470 l-26,-18 M470,800 l-26,18" stroke={C.text} strokeWidth={10} fill="none" strokeLinecap="round" />
        <Tx x={510} y={822} s={72} a="start" c={OCA} wt={800}>OCaml</Tx>
      </Svg>
      <div style={{position: 'absolute', left: 100, top: 110, fontFamily: FONT, fontWeight: 800, fontSize: 178, lineHeight: 1, color: C.text}}>Proved,<br />Then<br />Compiled</div>
      <div style={{position: 'absolute', left: 108, top: 945, fontFamily: FONT, fontWeight: 700, fontSize: 52, color: DRV}}>Why3 · extraction and drivers</div>
    </div>
  </AbsoluteFill>
);
