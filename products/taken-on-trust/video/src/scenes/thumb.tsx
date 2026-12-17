import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, T, rgba} from '../kit';
/** Thumbnail: a function under a trusted seal, its body not looked at, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT}}>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 900, top: 120, width: 760, padding: '36px 46px', borderRadius: 24, background: C.panel, border: `3px dashed ${C.line}`, fontFamily: MONO, fontSize: 44, lineHeight: 1.5, color: C.dim}}>
        <div style={{color: C.orange, fontWeight: 700}}>#[trusted]</div>
        <div style={{color: C.text}}>fn ... {'{'}</div>
        <div style={{paddingLeft: 50, color: rgba(C.dim, 0.5)}}>// not checked</div>
        <div style={{color: C.text}}>{'}'}</div>
      </div>
      <div style={{position: 'absolute', left: 1520, top: 330, width: 230, height: 230, borderRadius: 115, background: rgba(C.orange, 0.2), border: `8px solid ${C.orange}`, transform: 'rotate(-12deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.orange, fontSize: 46, fontWeight: 800, letterSpacing: 2}}>TRUSTED</div>
      <div style={{position: 'absolute', left: 120, top: 640, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.orange}`}}>
        <T s={130} w={800} lh={1.02}>Taken on Trust</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Proving Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
