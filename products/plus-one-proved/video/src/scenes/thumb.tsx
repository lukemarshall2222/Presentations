import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, T, rgba} from '../kit';
/** Thumbnail: a results sheet with both goals proved, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT}}>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 860, top: 90, width: 880, padding: '30px 50px 40px', borderRadius: 24, background: C.panel, border: `3px solid ${C.line}`}}>
        <div style={{fontSize: 30, fontWeight: 700, letterSpacing: 3, color: C.dim, marginBottom: 10}}>RESULTS</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, padding: '18px 0', borderBottom: `2px solid ${C.line}`}}>
          <div style={{flex: 1, fontFamily: MONO, fontSize: 46, color: C.text}}>[integer overflow]</div>
          <div style={{width: 70, height: 70, borderRadius: 35, background: rgba(C.green, 0.2), border: `4px solid ${C.green}`, color: C.green, fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, padding: '18px 0', borderBottom: `2px solid ${C.line}`}}>
          <div style={{flex: 1, fontFamily: MONO, fontSize: 46, color: C.text}}>[add_one ensures]</div>
          <div style={{width: 70, height: 70, borderRadius: 35, background: rgba(C.green, 0.2), border: `4px solid ${C.green}`, color: C.green, fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 640, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.green}`}}>
        <T s={130} w={800} lh={1.02}>Plus One, Proved</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Proving Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
