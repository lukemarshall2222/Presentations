import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';

/** Thumbnail, in the series style: the title, the part's name, a question card corner and the 4 s countdown ring.
    Parts 2 and 3 change SUB and the card's line. */
const SUB = 'Loops, Continuations and Search';
const CARD = 'f(X) = X: is there a unifier?';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 130, fontFamily: FONT, fontSize: 170, fontWeight: 800, color: C.text, lineHeight: 0.98}}>Pause<br />and Trace</div>
    <div style={{position: 'absolute', left: 118, top: 500, fontFamily: FONT, fontSize: 64, fontWeight: 700, color: C.teal}}>{SUB}</div>
    <div style={{position: 'absolute', left: 110, top: 660, width: 1180, boxSizing: 'border-box', borderRadius: 26, padding: '28px 44px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.amber, 0.45)}`, borderTop: `8px solid ${C.amber}`, boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.amber}}>Pause and try</div>
      <div style={{fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.text, marginTop: 10}}>{CARD}</div>
    </div>
    <svg style={{position: 'absolute', left: 1380, top: 230}} width={420} height={420}>
      <circle cx={210} cy={210} r={170} fill={rgba(C.amber, 0.08)} stroke={C.line} strokeWidth={22} />
      <circle cx={210} cy={210} r={170} fill="none" stroke={C.amber} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 170} ${2 * Math.PI * 170}`} strokeDashoffset={2 * Math.PI * 170 * 0.25} transform="rotate(-90 210 210)" />
      <text x={210} y={262} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={150}>4</text>
    </svg>
  </AbsoluteFill>
);
