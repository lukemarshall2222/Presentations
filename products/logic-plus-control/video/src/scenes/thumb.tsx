import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {paintPl} from '../motifs';

/** Thumbnail: the title, and Kowalski's equation over the append rule. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 150, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Logic Plus<br /><span style={{color: C.teal}}>Control</span></div>
    <div style={{position: 'absolute', left: 116, top: 520, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Prolog: unification, search and the cut</div>
    <div style={{position: 'absolute', left: 116, top: 690, fontFamily: MONO, fontSize: 46, fontWeight: 600, lineHeight: 1.5, padding: '26px 40px', borderRadius: 22, background: '#0d1328', border: `2px solid ${C.line}`}}>
      <div>{paintPl('append([], Y, Y).')}</div>
      <div>{paintPl('append([H|X], Y, [H|Z]) :- append(X, Y, Z).')}</div>
    </div>
  </AbsoluteFill>
);
