// Thumbnail (1280x720): the title, and the coupling with a value passing through its junction, the four monads' names under it.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Coupling} from '../coupling';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <Coupling x={640} y={170} s={0.62} label="andThen" kind="pass" p={0.3} frame={{k: 'some', v: '4'}} left="xs[0]?" right="fun x => …" />
    <div style={{position: 'absolute', left: 646, top: 400, width: 600, display: 'flex', flexWrap: 'wrap', gap: 12}}>
      {['Option', 'Except', 'WithLog', 'State'].map(t => <span key={t} style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.teal, padding: '4px 12px', borderRadius: 10,
        border: `2.5px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.12)}}>{t}</span>)}
    </div>
    <div style={{position: 'absolute', left: 64, top: 110, fontFamily: FONT, fontWeight: 800, fontSize: 118, lineHeight: 1.0, color: C.text, letterSpacing: -1}}>
      Say It<br /><span style={{color: C.blue}}>Once</span>
    </div>
    <div style={{position: 'absolute', left: 68, top: 380, width: 540, fontFamily: FONT, fontWeight: 700, fontSize: 38, lineHeight: 1.25, color: C.dim}}>null checks, errors, logs and counters: one shape in Lean</div>
    <div style={{position: 'absolute', left: 68, top: 580, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.gold, letterSpacing: 2}}>LEAN · MONADS</div>
  </AbsoluteFill>
);
