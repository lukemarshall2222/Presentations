import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {R, monoStack} from '../palette';
import {paintRust} from '../rustkit';

/** Thumbnail: the title, and one long path becoming a short one over the same tree. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 140, fontFamily: FONT, fontSize: 140, fontWeight: 800, color: C.text, lineHeight: 1}}>Short Names,<br /><span style={{color: C.teal}}>Same Tree</span></div>
    <div style={{position: 'absolute', left: 116, top: 480, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.dim}}><span style={{fontFamily: monoStack(MONO), color: R.kw}}>use</span>, re-exports and files in Rust</div>
    <div style={{position: 'absolute', left: 116, top: 640, padding: '22px 30px', borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 34, lineHeight: '54px', whiteSpace: 'pre', opacity: 0.45, textDecoration: 'line-through', textDecorationColor: C.red}}>{paintRust('crate::front_of_house::hosting::add_to_waitlist();')}</div>
      <div style={{fontFamily: monoStack(MONO), fontSize: 34, lineHeight: '54px', whiteSpace: 'pre'}}>{paintRust('use crate::front_of_house::hosting;')}</div>
      <div style={{fontFamily: monoStack(MONO), fontSize: 34, lineHeight: '54px', whiteSpace: 'pre'}}>{paintRust('hosting::add_to_waitlist();')}</div>
    </div>
  </AbsoluteFill>
);
