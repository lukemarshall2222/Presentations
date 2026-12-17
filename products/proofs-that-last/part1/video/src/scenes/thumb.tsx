import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';

/** Thumbnail: the title, and a goal view where a lemma replaces three screens of unfolding. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 150, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Before You<br /><span style={{color: C.teal}}>Unfold</span></div>
    <div style={{position: 'absolute', left: 116, top: 520, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Habits for proofs about Aeneas code</div>
    <div style={{position: 'absolute', left: 1120, top: 170, width: 700, background: P.panel, borderRadius: 20, border: `2px solid ${rgba(C.teal, 0.4)}`, padding: '26px 34px'}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre', color: C.red, textDecoration: 'line-through', opacity: 0.7}}>unfold UScalar.val</div>
      <div style={{height: 2, background: P.rule, margin: '18px 0'}} />
      <div style={{fontFamily: monoStack(MONO), fontSize: 34, whiteSpace: 'pre'}}>{paintLean('simp [val_le_max]')}</div>
      <div style={{fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 800, color: P.ok, marginTop: 20}}>no goals ✓</div>
    </div>
    <div style={{position: 'absolute', left: 116, top: 680, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.gold}}>find the lemma · name the step · watch the clock</div>
  </AbsoluteFill>
);
