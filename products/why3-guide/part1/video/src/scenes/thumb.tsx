import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT, MONO} from '../kit';
import {W, GoalChip} from './_shared';
/** Thumbnail: the three goals with their first verdicts, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 120, top: 200, width: 760, height: 680, borderRadius: 28, background: rgba(C.panel, 0.85), border: `3px solid ${C.line}`, color: C.text}}>
        <div style={{position: 'absolute', left: 40, top: 36, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.slate}}>hello_proof.why</div>
        <div style={{position: 'absolute', left: 80, top: 116, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>▾ HelloProof</div>
        {([['G1', 'proved'], ['G2', 'unknown'], ['G3', 'proved']] as const).map(([g, s], i) => (
          <div key={g} style={{position: 'absolute', left: 150, top: 220 + i * 140}}><GoalChip name={g} status={s} size={64} word /></div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 980, top: 300, width: 820, color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.dim}}>Why<span style={{color: W.proved}}>3</span></div>
        <T s={150} w={800} lh={1.0}>First Proof</T>
      </div>
    </div>
  </AbsoluteFill>
);
