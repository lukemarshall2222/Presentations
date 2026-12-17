import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {ProgCard} from '../p3';
import {PROGS} from './a';
/** Thumbnail: the three program cards with their keys turned, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      {PROGS.map((p, i) => <ProgCard key={i} x={150 + i * 560} y={80} w={500} h={380} name={p.name} q={p.q} label={p.label} drop={1} turn={1} glow={1} s={44} />)}
      <div style={{position: 'absolute', left: 120, top: 560, width: 1680, padding: '34px 40px', boxSizing: 'border-box', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.violet}`, color: C.text}}>
        <T s={112} w={800} center lh={1.04}>Stops, Leaves Early, Keeps Its Shape</T>
        <T s={44} w={600} c={C.dim} center style={{marginTop: 14}}>variants, exceptions and type invariants in WhyML</T>
      </div>
    </div>
  </AbsoluteFill>
);
