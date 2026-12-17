import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, MONO, T, rgba} from '../kit';
/** Thumbnail: the end of a Kani report, failed, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 780, top: 70, width: 1020, padding: '30px 44px', borderRadius: 24, background: C.panel, border: `3px solid ${C.line}`, fontFamily: MONO, fontSize: 38, lineHeight: 1.45, color: C.text}}>
        <div style={{color: C.text}}>Check 1: round_up.assertion.1</div>
        <div style={{color: C.red, paddingLeft: 40}}>- Status: FAILURE</div>
        <div style={{color: C.dim, paddingLeft: 40}}>- "attempt to add with overflow"</div>
        <div style={{color: C.red, marginTop: 14}}>** 3 of 7 failed</div>
        <div style={{marginTop: 12, display: 'inline-block', padding: '6px 20px', border: `4px solid ${C.red}`, borderRadius: 12, color: C.red, fontWeight: 700}}>VERIFICATION:- FAILED</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 600, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.red}`}}>
        <T s={140} w={800} lh={1.02}>Read the Verdict</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Model-Checked Rust · video 1</T>
      </div>
    </div>
  </AbsoluteFill>
);
