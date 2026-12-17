import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {QuiltView, Q2} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(760px 560px at 78% 50%, ${rgba(C.gold, 0.12)}, transparent 70%), ${C.bg}`, color: C.text, fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "calt" 0'}}>
    <div style={{position: 'absolute', left: 52, top: 70, fontFamily: FONT, fontSize: 112, fontWeight: 900, lineHeight: 0.98}}>TYPED<br />AND <span style={{color: C.gold}}>SEWN</span></div>
    <div style={{position: 'absolute', left: 56, top: 330, fontFamily: FONT, fontSize: 40, fontWeight: 800}}>Functional programming in ML</div>
    <div style={{position: 'absolute', left: 56, top: 392, width: 560, fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.dim, lineHeight: 1.3}}>lists, patterns, higher-order functions, types, datatypes and exceptions</div>
    <div style={{position: 'absolute', left: 56, top: 600, fontFamily: MONO, fontSize: 26, color: C.teal}}>map · reduce · fn x =&gt; x*2 · 'a list</div>
    <div style={{position: 'absolute', left: 700, top: 160, padding: 14, borderRadius: 14, background: '#2a3a2a', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'relative', width: 6 * 88, height: 4 * 88}}>
        <QuiltView x={0} y={0} q={Q2.quilt2} s={88} />
      </div>
    </div>
  </AbsoluteFill>
);
