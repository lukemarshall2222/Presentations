import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, MONO, T, rgba} from '../kit';
/** Thumbnail: the real function behind, its stand-in in front, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 980, top: 110, width: 620, padding: '40px 50px', borderRadius: 26, background: C.panel, border: `3px dashed ${C.line}`, fontFamily: MONO, fontSize: 46, color: C.dim, transform: 'rotate(-4deg)'}}>
        <div>fn random() -&gt; T</div><div style={{fontSize: 34, marginTop: 14}}>real I/O, not checked</div>
      </div>
      <div style={{position: 'absolute', left: 1080, top: 330, width: 640, padding: '40px 50px', borderRadius: 26, background: rgba(C.orange, 0.18), border: `5px solid ${C.orange}`, fontFamily: MONO, fontSize: 52, color: C.text, transform: 'rotate(2deg)'}}>
        <div style={{color: C.orange, fontWeight: 700}}>mock_random</div><div style={{fontSize: 38, marginTop: 14, color: C.text}}>kani::any()</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 600, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.orange}`}}>
        <T s={140} w={800} lh={1.02}>Stand-Ins</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Model-Checked Rust · video 5</T>
      </div>
    </div>
  </AbsoluteFill>
);
