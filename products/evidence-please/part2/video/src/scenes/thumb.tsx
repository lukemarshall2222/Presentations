// Thumbnail (1280x720): the title, and the course with control 1 lit and a run line, plus the one Lean line that matters.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Course} from '../course';
import {COURSE14} from './a';
import {GOLD, LIL, TEAL} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(1200px 700px at 30% 40%, ${C.panel2}, ${C.bg})`, color: C.text, fontFamily: FONT}}>
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Course x={40} y={70} w={600} h={560} ctrls={COURSE14.map(p => ({x: p.x * 0.74, y: p.y * 0.9 + 20}))} draw={1} run={1} lit={[1]} litP={1} seed="cfo" r={34} numS={40} />
    </svg>
    <div style={{position: 'absolute', left: 690, top: 120, width: 560}}>
      <div style={{width: 90, height: 10, borderRadius: 5, background: GOLD, marginBottom: 26}} />
      <div style={{fontSize: 112, fontWeight: 800, lineHeight: 1.0}}>Count<br />from One</div>
      <div style={{marginTop: 34, display: 'inline-block', fontFamily: MONO, fontSize: 40, fontWeight: 700, padding: '10px 22px', borderRadius: 14, border: `3px solid ${rgba(LIL, 0.8)}`, background: rgba(LIL, 0.1)}}>
        <span style={{color: LIL}}>OfNat</span> <span style={{color: TEAL}}>Pos</span> <span style={{color: GOLD}}>(n + 1)</span>
      </div>
      <div style={{marginTop: 26, fontSize: 36, fontWeight: 700, color: C.dim}}>type classes in Lean</div>
    </div>
  </AbsoluteFill>
);
