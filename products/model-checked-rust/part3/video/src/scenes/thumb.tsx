import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, MONO, T, rgba} from '../kit';
/** Thumbnail: lengths checked up to the bound, and nothing past it; and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 120, top: 200, display: 'flex', gap: 10}}>
        {Array.from({length: 20}, (_, i) => <div key={i} style={{flexShrink: 0, width: 64, height: 110, borderRadius: 12, background: i < 16 ? rgba(C.violet, 0.75) : 'transparent', border: `3px ${i < 16 ? 'solid' : 'dashed'} ${i < 16 ? C.violet : C.line}`, color: C.dim, fontFamily: MONO, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i >= 16 ? '?' : ''}</div>)}
      </div>
      <div style={{position: 'absolute', left: 120 + 16 * 74 - 9, top: 160, width: 8, height: 190, background: C.amber, borderRadius: 4}} />
      <div style={{position: 'absolute', left: 120 + 16 * 74 - 40, top: 370, fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.amber}}>16</div>
      <div style={{position: 'absolute', left: 120, top: 600, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.amber}`}}>
        <T s={140} w={800} lh={1.02}>Up to Sixteen</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Model-Checked Rust · video 3</T>
      </div>
    </div>
  </AbsoluteFill>
);
