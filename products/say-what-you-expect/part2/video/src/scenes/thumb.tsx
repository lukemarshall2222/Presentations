import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../kit';
import {Street, SandwichBoard, paint} from '../venue';
import {MONOF} from '../world';

const Tab: React.FC<{y: number; w: number; c: string; t: string}> = ({y, w, c, t}) => (
  <div style={{position: 'absolute', left: 1456, top: y, width: w, height: 104, borderRadius: '0 22px 22px 0', background: c, boxShadow: '0 16px 34px rgba(0,0,0,0.55), inset 14px 0 16px -8px rgba(0,0,0,0.5), inset 0 4px 0 rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONOF, fontSize: 62, fontWeight: 700, color: '#14171c'}}>{t}</div>
);
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, overflow: 'hidden'}}>
    <Street />
    <SandwichBoard x={800} y={1046} w={1320} h={980} open={1}
      front={<div style={{...paint, position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: 206, lineHeight: 1.04, letterSpacing: -4}}><div>Which Tests,</div><div style={{color: C.gold}}>and Where</div></div>}
      sub={<span style={{...paint, fontFamily: MONOF, fontSize: 58, fontWeight: 700}}><span style={{color: C.green}}>$</span> cargo test</span>} />
    <Tab y={300} w={190} c={C.green} t="ok" /><Tab y={446} w={330} c={C.red} t="FAILED" /><Tab y={592} w={360} c={C.gold} t="ignored" />
  </AbsoluteFill>
);
