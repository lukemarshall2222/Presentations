import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Envelope, ClassBox, ST} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(760px 540px at 78% 48%, ${rgba(ST, 0.14)}, transparent 70%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 52, top: 58, fontFamily: FONT, fontSize: 96, fontWeight: 800, lineHeight: 0.98}}>EVERYTHING<br />IS AN<br /><span style={{color: ST}}>OBJECT</span></div>
    <div style={{position: 'absolute', left: 56, top: 400, width: 600, fontFamily: FONT, fontSize: 34, fontWeight: 800, lineHeight: 1.2}}>Subtypes, private base classes, and Smalltalk's self and super</div>
    <div style={{position: 'absolute', left: 56, top: 600, fontFamily: MONO, fontSize: 26, color: C.teal}}>^ super new initialize</div>
    <div style={{position: 'absolute', left: 700, top: 0, width: 580, height: 720}}>
      <ClassBox x={70} y={210} w={430} name="Stack" sup="Object" methods={['push:', 'pop', 'initialize']} vars={['contents']} s={32} />
      <Envelope x={170} y={96} label="push: 54" s={1.05} rot={-8} />
      <div style={{position: 'absolute', left: 380, top: 580, padding: '6px 18px', borderRadius: 999, background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 32, fontWeight: 700}}>self</div>
    </div>
  </AbsoluteFill>
);
