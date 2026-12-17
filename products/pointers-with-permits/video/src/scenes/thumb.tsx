import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, T, rgba} from '../kit';
/** Thumbnail: three linked nodes, each held by a permit, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT}}>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        <defs><marker id="ah" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5} markerHeight={5} orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill={C.blue} /></marker></defs>
        {[0, 1].map(i => <line key={i} x1={1000 + i * 270} y1={250} x2={1088 + i * 270} y2={250} stroke={C.blue} strokeWidth={8} markerEnd="url(#ah)" />)}
      </svg>
      {[3, 1, 4].map((v, i) => <div key={v} style={{position: 'absolute', left: 820 + i * 270, top: 180, width: 180, height: 140, borderRadius: 18, background: C.panel, border: `4px solid ${C.blue}`, color: C.text, fontFamily: MONO, fontSize: 64, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{v}</div>)}
      {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 830 + i * 270, top: 360, width: 160, padding: '10px 0', borderRadius: 14, background: rgba(C.teal, 0.2), border: `3px dashed ${C.teal}`, color: C.teal, fontFamily: MONO, fontSize: 38, fontWeight: 700, textAlign: 'center'}}>Perm</div>)}
      <div style={{position: 'absolute', left: 120, top: 640, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.blue}`}}>
        <T s={130} w={800} lh={1.02}>Pointers With Permits</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Proving Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
