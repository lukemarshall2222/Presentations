import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {R, monoStack} from '../palette';
import {paintRust} from '../rustkit';

/** Thumbnail: the title, and the enum with its two data-carrying variants. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 170, fontFamily: FONT, fontSize: 160, fontWeight: 800, color: C.text, lineHeight: 1}}>One of<br /><span style={{color: C.teal}}>These</span></div>
    <div style={{position: 'absolute', left: 116, top: 560, fontFamily: FONT, fontSize: 48, fontWeight: 600, color: C.dim}}>Enums, and <span style={{fontFamily: MONO, color: C.teal}}>Option</span> in place of null</div>
    <div style={{position: 'absolute', left: 1120, top: 230, width: 700, background: R.code, borderRadius: 20, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, padding: '28px 34px'}}>
      {['enum IpAddr {', '    V4(u8, u8, u8, u8),', '    V6(String),', '}', '', 'enum Option<T> {', '    None,', '    Some(T),', '}'].map((l, k) => (
        <div key={k} style={{fontFamily: monoStack(MONO), fontSize: 38, lineHeight: '58px', whiteSpace: 'pre', minHeight: 58}}>{paintRust(l)}</div>
      ))}
    </div>
  </AbsoluteFill>
);
