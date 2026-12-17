import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT, MONO} from '../kit';
import {W, GoalChip, PlainFloor, PaintCanvas} from './_shared';
/** Thumbnail: the floor of proved tiles, Exp's painted canvas, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <PlainFloor o={0.5} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: `linear-gradient(90deg, ${rgba(C.bg, 0.2)}, ${rgba(C.bg, 0.92)} 45%, ${rgba(C.bg, 0.92)})`}} />
      <div style={{position: 'absolute', left: 90, top: 300, width: 690, borderRadius: 24, background: rgba(C.panel, 0.92), border: `3px solid ${C.line}`, padding: '28px 34px', color: C.text}}>
        <div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.slate, marginBottom: 14}}>clone Exp with …</div>
        <div style={{position: 'relative', height: 300}}><PaintCanvas x={0} y={0} scale={1.2} paint={{t: 1, one: 1, mul: 1}} labels={{t: 'int', one: '1', mul: '×'}} /></div>
        <div style={{display: 'flex', gap: 16, marginTop: 70}}>
          <GoalChip name="one_neutral" status="proved" size={34} /><GoalChip name="mul_assoc" status="proved" size={34} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 900, top: 300, width: 940, color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.dim}}>Why<span style={{color: W.proved}}>3</span></div>
        <T s={150} w={800} lh={1.0}>Prove Once,</T>
        <T s={150} w={800} lh={1.0} c={W.proved}>Clone Many</T>
      </div>
    </div>
  </AbsoluteFill>
);
