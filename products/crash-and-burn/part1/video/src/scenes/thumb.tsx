import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {R, monoStack} from '../palette';
import {NavLights, Bell} from '../ship';

/** Thumbnail: the title, the ship's bell, and the two navigation lights over a panic line. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 190, fontFamily: FONT, fontSize: 170, fontWeight: 800, color: C.text, lineHeight: 1}}>Crash and<br /><span style={{color: C.red}}>Burn</span></div>
    <div style={{position: 'absolute', left: 116, top: 580, fontFamily: FONT, fontSize: 50, fontWeight: 600, color: C.dim}}><span style={{fontFamily: monoStack(MONO), color: R.fn}}>panic!</span>, <span style={{fontFamily: monoStack(MONO), color: R.type}}>Result</span>, and reading what went wrong</div>
    <div style={{position: 'absolute', left: 116, top: 720, background: R.term, borderRadius: 16, border: `2px solid ${rgba(C.red, 0.5)}`, borderLeft: `6px solid ${C.red}`, padding: '18px 28px', fontFamily: monoStack(MONO), fontSize: 34, color: R.termText, whiteSpace: 'pre'}}>
      <span style={{color: C.red}}>thread 'main' (45050861) panicked</span> at src/main.rs:2:5:{'\n'}crash and burn
    </div>
    <Bell x={1500} y={110} s={1.2} swing={-10} />
    <NavLights x={1330} y={480} s={1.5} gap={220} ok={1} err={1} />
  </AbsoluteFill>
);
