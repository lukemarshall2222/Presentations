// 1280 x 720 thumbnail: the route over the bare stretch, with no bolt where one is needed.
import React from 'react';
import {C, FONT} from '../kit';
import {M} from '../palette';
import {BARE, Face, ROUTES, tf, view} from '../wall';
import {AT} from '../wall';
import {Bolt, Dots} from '../motifs';
export const Thumb: React.FC = () => {
  const v = view(BARE[0], BARE[1] + 40, 0.74, 985, 360);
  return <div style={{position: 'absolute', inset: 0, background: C.bg, overflow: 'hidden'}}>
    <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <g transform={tf(v)}><Face dim={0.12} /><Dots c={ROUTES.R3} gap={40} r={12} seed="R3" />
        <Bolt x={AT.W3[0]} y={AT.W3[1]} s={2.7} /><Bolt x={AT.W4[0]} y={AT.W4[1]} s={2.7} /><Bolt x={1085} y={640} s={2.7} />
        <circle cx={BARE[0]} cy={BARE[1]} r={150} fill="rgba(20,22,26,0.35)" stroke={C.red} strokeWidth={15} strokeDasharray="42 28" /></g>
      <defs><linearGradient id="tl"><stop offset="0" stopColor="#14161a" stopOpacity={0.85} /><stop offset="0.55" stopColor="#14161a" stopOpacity={0.55} /><stop offset="0.8" stopColor="#14161a" stopOpacity={0} /></linearGradient></defs><rect width={1280} height={720} fill="url(#tl)" />
    </svg>
    <div style={{position: 'absolute', left: 70, top: 138, fontFamily: FONT, fontWeight: 800, fontSize: 142, lineHeight: 1.0, letterSpacing: -4, color: M.chalk, textShadow: '0 8px 30px rgba(0,0,0,0.7)'}}>Nobody<br />Promised<br />That</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: M.rope}} />
  </div>;
};
