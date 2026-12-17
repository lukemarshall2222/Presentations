import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {MONO, Svg} from '../kit';
import {monoStack} from '../palette';
import {N, SERIF, ArticlePage, PhonePost, AskCard, Arm} from '../world';

/** Thumbnail: who raises a hand to summarize? */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, overflow: 'hidden'}}>
    <Background />
    <div style={{position: 'absolute', left: 0, top: 70, width: 1920, height: 310, background: 'linear-gradient(180deg,#d8cdb4,#efe7d6 12%,#ece4d2 85%,#cfc3a8)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', left: 60, right: 60, top: 18, borderTop: `6px double ${N.ink}`}} /><div style={{position: 'absolute', left: 60, right: 60, bottom: 18, borderTop: `3px solid ${N.ink}`}} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 24, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 204, lineHeight: 1.22, color: N.ink}}>Can It Do That?</div>
    </div>
    <Svg><Arm x1={940} y1={760} x2={1004} y2={560} bend={34} hand={1.25} w={28} /><Arm x1={1330} y1={760} x2={1398} y2={560} bend={34} hand={1.25} w={28} /></Svg>
    <ArticlePage x={570} y={500} s={0.72} />
    <PhonePost x={1110} y={500} s={0.84} />
    <div style={{position: 'absolute', left: 1490, top: 580, width: 330, height: 380, borderRadius: 34, background: 'linear-gradient(150deg,#ffd58d,#e3a03b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 190, color: '#4a2f05', paddingBottom: 70, boxSizing: 'border-box'}}>42</div>
    <AskCard x={60} y={560} w={430} s={60} t="summarize?" rot={-3} stick={380} />
    <div style={{position: 'absolute', left: 0, top: 940, width: 1920, height: 30, background: 'linear-gradient(180deg,#a9784a,#75502d)'}} />
    <div style={{position: 'absolute', left: 0, top: 970, width: 1920, height: 110, background: 'repeating-linear-gradient(90deg,#7b2a2a 0 34px,#8e3434 34px 70px,#6d2323 70px 78px)'}} />
  </AbsoluteFill>
);
