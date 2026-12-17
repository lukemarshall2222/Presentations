import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';

/** Thumbnail: the title, the three tabs and a small fourth, and the model's tagged header. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 140, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Model, Test,<br /><span style={{color: C.teal}}>Prove</span></div>
    <div style={{position: 'absolute', left: 116, top: 500, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Adding the Rust standard library to Aeneas</div>
    <div style={{position: 'absolute', left: 116, top: 640, display: 'flex', gap: 14}}>
      {['model', 'test', 'prove', 'map'].map((t, i) => (
        <div key={t} style={{width: i === 3 ? 190 : 260, height: i === 3 ? 66 : 78, marginTop: i === 3 ? 12 : 0, boxSizing: 'border-box', borderRadius: '16px 16px 0 0', border: `3px solid ${i === 2 ? C.gold : rgba(C.line, 1)}`, borderBottom: 'none', background: i === 2 ? rgba(C.gold, 0.16) : C.panel2,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: i === 3 ? 30 : 38, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: i === 2 ? C.gold : C.dim}}>{t}</div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 1180, top: 170, width: 660, background: P.panel, borderRadius: 20, border: `2px solid ${rgba(C.gold, 0.5)}`, padding: '24px 30px'}}>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '3px 12px', display: 'inline-block', marginBottom: 16}}>hand-written</div>
      {['@[expose, rust_fun "…::map"]', 'def core.result.Result.map …', '  | .Ok value => do', '      let mapped ← …', '  | .Err error => ok (.Err error)'].map((l, k) => (
        <div key={k} style={{fontFamily: monoStack(MONO), fontSize: 28, lineHeight: '42px', whiteSpace: 'pre'}}>{paintLean(l)}</div>
      ))}
    </div>
  </AbsoluteFill>
);
