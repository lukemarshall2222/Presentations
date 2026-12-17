import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, rgba} from '../kit';
import {Envelope, ClassBox, MSG, CLS} from '../motifs';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(760px 520px at 76% 48%, ${rgba(MSG, 0.12)}, transparent 70%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 48, top: 60, fontFamily: 'Figtree', fontSize: 104, fontWeight: 800, lineHeight: 0.98}}>THE<br />RECEIVER<br /><span style={{color: MSG}}>DECIDES</span></div>
    <div style={{position: 'absolute', left: 52, top: 420, fontFamily: 'Figtree', fontSize: 36, fontWeight: 800}}>Objects, messages, inheritance</div>
    <div style={{position: 'absolute', left: 52, top: 468, fontFamily: 'Figtree', fontSize: 36, fontWeight: 800}}>and virtual functions</div>
    <div style={{position: 'absolute', left: 52, top: 560, fontFamily: 'Figtree', fontSize: 26, fontWeight: 700, color: C.dim}}>in C++: derived classes, public bases, virtual</div>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 720}}>
      <Envelope x={830} y={190} label="draw(prev)" s={1.3} rot={-6} />
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1280} height={720}><path d="M 900 260 C 960 330 990 330 1010 360" fill="none" stroke={MSG} strokeWidth={6} /><polygon points="1022,378 998,362 1018,348" fill={MSG} /></svg>
      <ClassBox x={820} y={380} w={400} name="Ellipse" sup="Shape" s={30} methods={[{t: 'draw', c: MSG}, 'offset']} vars={['width', 'height']} />
    </div>
  </AbsoluteFill>
);
