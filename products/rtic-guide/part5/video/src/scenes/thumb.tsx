// The thumbnail (1280×720): the title, the canister line with three canisters, and the time ball.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {W, LG, cradlePt, Wire, Cradle, Canister, Launcher, Desk, Svg} from '../motifs';

const g: LG = {x0: 250, y0: 520, x1: 1010, y1: 470, cap: 3, t0: 0.3, t1: 0.82};
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 80% 20%, ${rgba(C.amber, 0.12)}, transparent 55%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 70, top: 70, fontFamily: FONT, fontSize: 110, fontWeight: 900, lineHeight: 0.98, color: C.text, letterSpacing: -1}}>Send, Wait,<br /><span style={{color: C.amber}}>Time Out</span></div>
    <div style={{position: 'absolute', left: 74, top: 310, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.dim}}>Channels and timekeepers in RTIC</div>
    <Svg w={1280} h={720}>
      <Wire g={g} />
      {[0, 1, 2].map(i => { const [x, y] = cradlePt(g, i); return <g key={i}><Cradle x={x} y={y} /><Canister x={x} y={y} v={i + 1} /></g>; })}
      <Desk g={g} arm={0.2} />
      <Launcher g={g} x={170} y={600} />
      <g transform="translate(1150,150)">
        <rect x={-6} y={0} width={12} height={300} fill={W.wire} />
        <circle cx={0} cy={40} r={44} fill={W.brass} stroke={W.brassD} strokeWidth={4} />
      </g>
    </Svg>
  </AbsoluteFill>
);
