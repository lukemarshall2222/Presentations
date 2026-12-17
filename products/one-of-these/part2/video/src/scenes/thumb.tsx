import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {R} from '../palette';

/** 1280×720 thumbnail: the title over the coin-sorting track. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <Background />
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      {[[60, 120], [260, 320], [470, 530], [690, 760]].map(([a, b], k) => null)}
      <line x1={80} y1={470} x2={330} y2={482} stroke={C.slate} strokeWidth={12} />
      <line x1={420} y1={486} x2={650} y2={497} stroke={C.slate} strokeWidth={12} />
      <line x1={740} y1={501} x2={1200} y2={522} stroke={C.slate} strokeWidth={12} />
      {[375, 695].map((x, k) => <text key={k} x={x} y={440 + k * 14} fill={R.type} fontFamily={MONO} fontSize={26} textAnchor="middle">{k ? 'Some(i)' : 'None'}</text>)}
    </svg>
    <div style={{position: 'absolute', left: 170, top: 404, width: 70, height: 70, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #fff8, ${C.gold} 45%, ${rgba(C.gold, 0.7)})`}} />
    <div style={{position: 'absolute', left: 80, top: 110, fontFamily: FONT, fontWeight: 800, fontSize: 104, color: C.text, lineHeight: 1}}>Every Case<br />Covered</div>
    <div style={{position: 'absolute', left: 84, top: 340, fontFamily: MONO, fontSize: 36, color: C.dim}}><span style={{color: R.kw}}>match</span>, <span style={{color: R.kw}}>if let</span>, <span style={{color: R.kw}}>let…else</span></div>
    <div style={{position: 'absolute', left: 84, top: 600, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>Enums and pattern matching in Rust</div>
  </AbsoluteFill>
);
