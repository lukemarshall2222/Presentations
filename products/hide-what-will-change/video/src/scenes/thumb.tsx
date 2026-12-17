import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {ModuleBox, DecisionCard} from '../motifs';

/** YouTube thumbnail: the title, and a module box whose private half hides a decision. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(760px 540px at 76% 50%, ${rgba(C.teal, 0.13)}, transparent 70%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 56, top: 70, fontFamily: FONT, fontSize: 104, fontWeight: 800, lineHeight: 0.98}}>HIDE<br />WHAT <span style={{color: C.teal}}>WILL</span><br /><span style={{color: C.teal}}>CHANGE</span></div>
    <div style={{position: 'absolute', left: 60, top: 420, fontFamily: FONT, fontSize: 40, fontWeight: 800}}>Procedures, modules and classes</div>
    <div style={{position: 'absolute', left: 60, top: 478, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>group data with its operations,<br />and hide every decision that might change</div>
    <div style={{position: 'absolute', left: 60, top: 620, fontFamily: MONO, fontSize: 26, color: C.violet}}>public · private · protected</div>
    <ModuleBox x={760} y={110} w={440} s={34} name="Stack" pub={['push(char)', 'char pop()']} priv={['int top;', 'char elements[101];']} />
    <DecisionCard x={830} y={520} t="how a stack is stored" w={330} rot={-4} />
  </AbsoluteFill>
);
