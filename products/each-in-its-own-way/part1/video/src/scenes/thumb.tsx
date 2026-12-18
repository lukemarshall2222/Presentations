import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {Control, Hall, KIND, Player, mono} from '../world';

const XS = [1060, 1380, 1700];
const kinds = ['Button', 'TextField', 'SelectBox'] as const;
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: '#101114'}}>
    <Hall floor={760} front={960} light={0.9} pools={XS.map(x => ({x, y: 880, r: 230}))} />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {kinds.map((k, i) => <Player key={k} x={XS[i]} y={1000} s={1.05} c={KIND[k].c} inst={KIND[k].inst} hair={KIND[k].hair} bun={i === 1} />)}
      {kinds.map((k, i) => <Control key={k} kind={k} x={XS[i] - 140} y={420} w={280} s={1} />)}
    </svg>
    <div style={{position: 'absolute', left: 80, top: 110, fontFamily: FONT, fontSize: 150, lineHeight: 1.02, fontWeight: 800, color: C.text, textShadow: '0 6px 24px rgba(0,0,0,.6)'}}>Each in<br />Its Own<br />Way</div>
    <div style={{position: 'absolute', left: 86, top: 620, fontFamily: mono, fontSize: 64, fontWeight: 700, color: C.teal, background: 'rgba(16,17,20,.75)', padding: '6px 20px', borderRadius: 12}}>Box&lt;dyn Draw&gt;</div>
  </AbsoluteFill>
);
