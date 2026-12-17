import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, MONO, rgba} from '../kit';
import {QuiltView, Q} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(760px 560px at 78% 48%, ${rgba(C.gold, 0.12)}, transparent 70%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 56, top: 70, fontFamily: 'Figtree', fontSize: 118, fontWeight: 800, lineHeight: 0.98}}>TURN<br />AND <span style={{color: C.gold}}>SEW</span></div>
    <div style={{position: 'absolute', left: 60, top: 340, fontFamily: 'Figtree', fontSize: 40, fontWeight: 800, width: 700}}>Functional programming</div>
    <div style={{position: 'absolute', left: 60, top: 398, fontFamily: 'Figtree', fontSize: 30, fontWeight: 700, color: C.dim, width: 700, lineHeight: 1.25}}>values, types, evaluation and scope in ML,<br />built up from a little language of quilts</div>
    <div style={{position: 'absolute', left: 60, top: 600, fontFamily: MONO, fontSize: 28, color: C.teal}}>pile(sew(bb, aa), sew(aa, bb))</div>
    <div style={{position: 'absolute', left: 860, top: 70, width: 300, height: 580, borderRadius: 14, background: '#2b3832', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
    <QuiltView x={880} y={86} q={Q.big} s={130} />
  </AbsoluteFill>
);
