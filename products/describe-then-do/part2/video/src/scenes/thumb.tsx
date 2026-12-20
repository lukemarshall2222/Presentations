// Thumbnail (1280x720): the control room, the clock lit at T−5, the rocket on the pad, one action card held ready.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {Wall, Clock, Window, ActCard} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.text, fontFamily: FONT}}>
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Wall w={1280} h={720} />
      <Clock x={70} y={330} w={500} h={220} text="T−5" lit={1} />
      <Window x={750} y={60} w={460} h={560} />
    </svg>
    <div style={{position: 'absolute', left: 64, top: 60, fontSize: 112, fontWeight: 800, color: '#f2ecdf', letterSpacing: -2, lineHeight: 1}}>Run It Later</div>
    <div style={{position: 'absolute', left: 68, top: 200, fontSize: 40, fontWeight: 600, color: C.teal}}>an action is a value</div>
    <ActCard x={500} y={590} t={'IO.println "Blast off!"'} s={34} glow={0.8} rot={-3} />
  </AbsoluteFill>
);
