// Thumbnail (1280x720): the title, and a Pos card wearing the lilac adapter as it drops into a Nat slot.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {Adapter, ValCard, Slot, LILAC3} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(930,400) scale(1.6)">
        <Slot x={0} y={130} w={190} h={110} type="Nat" fs={34} c={C.teal} lit={0.6} />
        <path d="M0,40 L0,62 M-9,52 L0,64 L9,52" fill="none" stroke={LILAC3} strokeWidth={3} strokeLinecap="round" />
        <g transform="translate(0,-60)">
          <ValCard x={0} y={0} t="2" type="Pos → Nat" s={46} w={130} />
          <Adapter x={0} y={-44} p={1} s={1.3} w={80} />
        </g>
      </g>
    </svg>
    <div style={{position: 'absolute', left: 64, top: 92, fontFamily: FONT, fontWeight: 800, fontSize: 112, lineHeight: 1.0, color: C.text, letterSpacing: -1}}>
      Written<br /><span style={{color: LILAC3}}>for You</span>
    </div>
    <div style={{position: 'absolute', left: 68, top: 352, width: 560, fontFamily: FONT, fontWeight: 700, fontSize: 38, lineHeight: 1.25, color: C.dim}}>hashing, deriving, functors and coercions in Lean</div>
    <div style={{position: 'absolute', left: 68, top: 530, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.gold, letterSpacing: 2}}>EVIDENCE, PLEASE</div>
  </AbsoluteFill>
);
