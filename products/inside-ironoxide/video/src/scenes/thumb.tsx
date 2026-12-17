import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(900px 600px at 20% 15%, ${rgba(C.blue, 0.35)}, transparent 70%), radial-gradient(800px 600px at 90% 95%, ${rgba(C.amber, 0.25)}, transparent 70%), ${C.bg}`, fontFamily: FONT, color: C.text}}>
    <div style={{position: 'absolute', left: 60, top: 46, fontSize: 124, fontWeight: 800, lineHeight: 1.0}}>INSIDE<br /><span style={{color: C.amber}}>IRON</span>OXIDE</div>
    <div style={{position: 'absolute', left: 60, top: 340, display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontWeight: 700, fontSize: 45}}>
      {[['declare', C.blue], ['check', C.teal], ['measure', C.gold], ['prove', C.green]].map(([v, c], i) => (
        <React.Fragment key={v}>
          <div style={{padding: '12px 24px', borderRadius: 20, border: `5px solid ${c}`, background: rgba(c, 0.2)}}>{v}</div>
          {i < 3 ? <div style={{color: C.dim}}>→</div> : null}
        </React.Fragment>
      ))}
    </div>
    <div style={{position: 'absolute', left: 60, top: 470, fontSize: 54, fontWeight: 800, color: C.text}}>A Rust kernel that is <span style={{color: C.green}}>never late</span></div>
    <div style={{position: 'absolute', left: 60, top: 560, fontSize: 40, fontWeight: 700, color: C.dim}}>Every part, from one declaration to a deadline that holds</div>
  </AbsoluteFill>
);
