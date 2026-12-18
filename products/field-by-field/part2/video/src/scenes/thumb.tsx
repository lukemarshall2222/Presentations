// Thumbnail (1280x720): the shelf of editions under a reading lamp, the title, one raw identifier.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {R} from '../palette';
import {Volume, Plank, Bookmark, bookmarkTop, Lamp, shelfGeom, shelfWidth, mono} from '../world';

const S_ = 0.74, X0 = 700, Y0 = 570, V = shelfGeom(X0, Y0, S_);
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 80% at 72% 55%, #23262f, ${C.bg} 70%)`, fontFamily: FONT}}>
    <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <Plank x={X0} y={Y0} w={shelfWidth(S_)} s={S_} />
      <Bookmark cx={V[3].cx} top={bookmarkTop(V[3], 1, S_)} s={S_} color={C.gold} />
      {V.map((v, i) => <Volume key={v.year} x={v.x} y={v.y} w={v.w} h={v.h} year={v.year} glow={i === 3 ? 0.9 : 0} dim={i === 3 ? 0 : 0.25} />)}
      <Lamp x={V[3].cx} y={196} on={1} cord={240} reach={340} spread={140} />
    </svg>
    <div style={{position: 'absolute', left: 64, top: 150, fontSize: 84, fontWeight: 800, lineHeight: 1.02, color: C.text, letterSpacing: -1}}>
      Old Code,<br /><span style={{color: C.gold}}>New Compiler</span>
    </div>
    <div style={{position: 'absolute', left: 64, top: 420, fontFamily: mono, fontSize: 44, fontWeight: 700, padding: '10px 22px', borderRadius: 14, background: R.code, border: `2px solid ${rgba(C.violet, 0.6)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
      <span style={{color: R.kw}}>fn </span><span style={{color: R.fn, textShadow: `0 0 14px ${C.gold}`}}>r#async</span><span style={{color: R.punct}}>()</span>
    </div>
    <div style={{position: 'absolute', left: 64, top: 560, fontSize: 34, fontWeight: 700, color: C.dim}}>Rust editions, and the tools</div>
  </AbsoluteFill>
);
