import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(900px 600px at 20% 15%, ${rgba(C.blue, 0.35)}, transparent 70%), radial-gradient(800px 600px at 90% 95%, ${rgba(C.violet, 0.3)}, transparent 70%), ${C.bg}`, fontFamily: FONT, color: C.text}}>
    <div style={{position: 'absolute', left: 60, top: 50, fontSize: 118, fontWeight: 800, lineHeight: 1.0}}>NO BETTER<br />THAN ITS <span style={{color: C.blue}}>PARTS</span></div>
    <div style={{position: 'absolute', left: 60, top: 430, display: 'flex', alignItems: 'center', gap: 22, fontFamily: MONO, fontWeight: 700, fontSize: 84}}>
      {['0.9', '0.8', '0.7'].map((v, i) => (
        <React.Fragment key={v}>
          <div style={{padding: '14px 30px', borderRadius: 24, border: `5px solid ${C.blue}`, background: rgba(C.blue, 0.2)}}>{v}</div>
          <div style={{color: C.dim}}>{i < 2 ? '×' : '='}</div>
        </React.Fragment>
      ))}
      <div style={{padding: '14px 34px', borderRadius: 24, background: C.gold, color: C.bg}}>?</div>
    </div>
    <div style={{position: 'absolute', left: 60, top: 606, fontSize: 46, fontWeight: 700, color: C.dim}}>Verify the parts. Predict the whole.</div>
  </AbsoluteFill>
);
