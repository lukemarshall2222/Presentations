import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, T, rgba} from '../kit';
/** Thumbnail: five volumes standing in order on a shelf, the hat at the end, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT}}>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 900, top: 90, width: 860, height: 460}}>
        {[1, 2, 3, 4, 5].map((v, i) => <div key={v} style={{position: 'absolute', left: 40 + i * 160, bottom: 30, width: 130, height: 110 + v * 50, borderRadius: 12, background: C.panel2, border: `4px solid ${C.line}`, color: C.text, fontFamily: MONO, fontSize: 56, fontWeight: 700, display: 'flex', justifyContent: 'center', paddingTop: 16}}>{v}</div>)}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 30, borderRadius: 6, background: '#8a6a45'}} />
        <svg style={{position: 'absolute', left: 40 + 4 * 160 + 25, bottom: 30 + 360 + 20}} width={80} height={110}><path d="M40,4 L76,104 L4,104 Z" fill={C.gold} /></svg>
      </div>
      <div style={{position: 'absolute', left: 120, top: 640, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`}}>
        <T s={130} w={800} lh={1.02}>In Order, Nothing Lost</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Proving Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
