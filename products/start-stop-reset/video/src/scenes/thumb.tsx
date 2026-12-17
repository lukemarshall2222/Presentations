import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Watch} from '../watch';

/** Thumbnail: the title, and the stopwatch, half opened. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Watch cx={980} cy={390} s={0.78} front={0} count={42} linkSS={1} linkR={1} catchUp={0} sleeve={1} />
    </svg>
    <div style={{position: 'absolute', left: 60, top: 200, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text}}>
      <T s={84} w={800} lh={1.0}>Start, Stop,<br />Reset</T>
      <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>A stopwatch in RavenSPARK</T>
    </div>
  </AbsoluteFill>
);
