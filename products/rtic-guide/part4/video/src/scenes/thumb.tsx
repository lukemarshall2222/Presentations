// The thumbnail (1280×720): the title, and a cook whose toque has risen to touch the salamander.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {K} from '../palette';
import {V} from '../values';
import {Wall, Shelf, Cook, toqueTop} from '../motifs';
import {Salamander} from './c';

export const Thumb: React.FC = () => {
  const P = V.lock.priorities, ceil = V.lock.ceiling;
  const base = 600;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 20% 25%, ${rgba(C.gold, 0.12)}, transparent 55%), ${C.bg}`}}>
      <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
        <Wall x={620} y={120} w={620} h={base - 120} id="thumb" />
        <Salamander x0={660} x1={1200} y={base + toqueTop(ceil)} ceil={ceil} bracketTop={120} />
        <Cook x={1080} y={base} role="sw" level={P.bar} name="bar" prio={P.bar} num />
        <Cook x={780} y={base} role="sw" level={ceil} name="foo" prio={P.foo} num />
        <Shelf x={620} y={base} w={620} />
      </svg>
      <div style={{position: 'absolute', left: 70, top: 110, fontFamily: FONT, fontSize: 112, fontWeight: 900, lineHeight: 0.98, color: C.text, letterSpacing: -1}}>Lock<br />to the<br /><span style={{color: K.shared}}>Ceiling</span></div>
      <div style={{position: 'absolute', left: 74, top: 480, width: 520, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.dim, lineHeight: 1.25}}>Resources in <span style={{fontFamily: MONO, color: C.gold}}>RTIC</span>: locals, shared data and <span style={{fontFamily: MONO, color: C.gold}}>lock</span></div>
    </AbsoluteFill>
  );
};
