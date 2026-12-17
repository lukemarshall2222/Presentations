import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';

/** Thumbnail: the title, and the goal view reading "no goals" after step*. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 150, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Step Until<br /><span style={{color: C.teal}}>Stuck</span></div>
    <div style={{position: 'absolute', left: 116, top: 520, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Proof strategies for Aeneas-generated Lean</div>
    <div style={{position: 'absolute', left: 1120, top: 170, width: 700, background: P.panel, borderRadius: 20, border: `2px solid ${rgba(C.teal, 0.4)}`, padding: '26px 34px'}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 34, whiteSpace: 'pre'}}>{paintLean('unfold my_function')}</div>
      <div style={{fontFamily: monoStack(MONO), fontSize: 34, whiteSpace: 'pre'}}>{paintLean('step*')}</div>
      <div style={{height: 2, background: P.rule, margin: '20px 0'}} />
      <div style={{fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 800, color: P.ok}}>no goals ✓</div>
    </div>
    <div style={{position: 'absolute', left: 116, top: 680, fontFamily: monoStack(MONO), fontSize: 40, whiteSpace: 'pre'}}>{paintLean('f x ⦃ r => P r ⦄')}</div>
  </AbsoluteFill>
);
