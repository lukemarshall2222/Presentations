import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {ReadingLine, W} from './_shared';
/** Thumbnail: the reading line, half read (green) and half not (amber), under the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <ReadingLine x={118} y={560} showEq={false} under={t => (t.line < 3 ? W.proved : W.unknown)} />
      <div style={{position: 'absolute', left: 118, top: 150, color: C.text, fontFamily: FONT}}>
        <T s={150} w={800} lh={1}>Reading the Logic</T>
        <div style={{marginTop: 26, display: 'flex', gap: 18, alignItems: 'center'}}>
          <div style={{width: 18, height: 18, borderRadius: 9, background: W.proved}} />
          <T s={48} w={600} c={C.dim}>every symbol of a WhyML spec</T>
        </div>
      </div>
      <div style={{position: 'absolute', right: 80, top: 80, padding: '8px 22px', borderRadius: 14, border: `3px solid ${W.proved}`, background: rgba(W.proved, 0.12), fontFamily: FONT, fontSize: 40, fontWeight: 800, color: W.proved}}>Why3 · 5</div>
    </div>
  </AbsoluteFill>
);
