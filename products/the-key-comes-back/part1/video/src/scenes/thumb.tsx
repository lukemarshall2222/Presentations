import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {FrameCtx} from '../kit';
import {Land, Water, Mill, NearBank, Log, FARY} from '../world';
import {TH} from '../marks';

// 1280 x 720: the river at evening, a branded log on its way to the mill, the title on the left.
export const Thumb: React.FC = () => (
  <FrameCtx.Provider value={0}>
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: C.bg}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <g transform="translate(0,60)">
          <Land eve={0.8} /><Water flow={120} eve={0.6} />
          <Mill part="back" spin={20} lit={1} />
          <Log x={1120} y={FARY + 80} L={420} r={52} t={'"hi"'} band={TH.one} float={1} ts={58} seed="th" />
          <Mill part="front" lit={1} />
          <NearBank eve={0.6} />
        </g>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#thv)" />
        <defs><linearGradient id="thv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0f1115" stopOpacity={0.85} /><stop offset="0.55" stopColor="#0f1115" stopOpacity={0.2} /><stop offset="1" stopColor="#0f1115" stopOpacity={0} /></linearGradient></defs>
      </svg>
      <div style={{position: 'absolute', left: 90, top: 120, fontFamily: FONT, fontSize: 170, fontWeight: 800, color: C.text, lineHeight: 1.0, textShadow: '0 6px 30px rgba(0,0,0,.7)'}}>Sent<br />and Gone</div>
      <div style={{position: 'absolute', left: 96, top: 480, fontFamily: FONT, fontSize: 58, fontWeight: 700, color: C.gold, textShadow: '0 4px 20px rgba(0,0,0,.8)'}}>threads and channels in Rust</div>
    </AbsoluteFill>
  </FrameCtx.Provider>
);
