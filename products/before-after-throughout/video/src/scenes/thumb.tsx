import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, T, rgba} from '../kit';
/** Thumbnail: the four contract attributes, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT}}>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 1000, top: 80, display: 'flex', flexDirection: 'column', gap: 22}}>
        {[['#[requires(…)]', 'before'], ['#[ensures(…)]', 'after'], ['#[invariant(…)]', 'throughout'], ['#[variant(…)]', 'shrinks']].map(([a, b]) => <div key={a} style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <div style={{width: 520, padding: '14px 26px', borderRadius: 16, background: rgba(C.violet, 0.16), border: `4px solid ${C.violet}`, color: C.violet, fontFamily: MONO, fontSize: 46, fontWeight: 700}}>{a}</div>
          <div style={{color: C.dim, fontSize: 44, fontWeight: 600}}>{b}</div>
        </div>)}
      </div>
      <div style={{position: 'absolute', left: 120, top: 640, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.violet}`}}>
        <T s={130} w={800} lh={1.02}>Before, After, Throughout</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Proving Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
