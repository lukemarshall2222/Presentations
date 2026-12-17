import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {W, GoalChip} from '../series';
import {Fish, House} from './_m';

/** Thumbnail: the street with the fish over the German's house, the goal proved, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2, 3, 4].map(i => <House key={i} x={140 + i * 190} y={900} w={150} h={170} fill={i === 3 ? '#4a8a68' : '#323c66'} />)}
        <g transform="translate(785,560)"><Fish s={2.2} /></g>
      </svg>
      <div style={{position: 'absolute', left: 140, top: 920, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.dim}}>goal G: Pet.to_ Fish = German</div>
      <div style={{position: 'absolute', left: 1120, top: 220, width: 700, color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 132, fontWeight: 800, lineHeight: 1.0, color: C.text}}>Puzzles and Programs</div>
        <div style={{marginTop: 30, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.dim}}>Why3, from axioms to loop invariants</div>
        <div style={{marginTop: 46}}><GoalChip name="G" status="proved" size={56} /></div>
        <div style={{marginTop: 24, height: 10, width: 300, borderRadius: 5, background: W.proved}} />
      </div>
    </div>
  </AbsoluteFill>
);
