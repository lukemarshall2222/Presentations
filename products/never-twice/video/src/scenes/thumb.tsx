import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Bug} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(900px 600px at 25% 20%, ${rgba(C.red, 0.18)}, transparent 70%), ${C.bg}`, fontFamily: FONT, color: C.text}}>
    <div style={{position: 'absolute', left: 70, top: 60, fontSize: 132, fontWeight: 800, lineHeight: 1}}>NEVER<br /><span style={{color: C.green}}>TWICE</span></div>
    <div style={{position: 'absolute', right: 110, top: 90, width: 300, height: 300, border: `10px solid ${C.green}`, borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Bug s={210} /></div>
    <div style={{position: 'absolute', left: 70, top: 420, fontSize: 52, fontWeight: 800}}><span style={{color: C.red, fontFamily: MONO}}>116</span> defects in a verified kernel</div>
    <div style={{position: 'absolute', left: 70, top: 500, fontSize: 38, fontWeight: 700, color: C.dim}}>how each was found, and what stops it coming back</div>
  </AbsoluteFill>
);
