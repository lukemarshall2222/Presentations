import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {Pen, W, INK} from './_shared';
/** Thumbnail: the four-colour click pen under the title, with one stroke of code in each ink. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 0, top: 70, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 160, lineHeight: 1, color: C.text}}>Not Only WhyML</div>
      <div style={{position: 'absolute', left: 0, top: 250, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 54, color: W.proved}}>Why3 · the other ways in</div>
      <Pen x={850} y={360} k={1.14} press={[1, 0, 0, 0]} />
      {[['//@  #@', 150, 480], ['goto L1', 1200, 480], ['why3 doc', 150, 740], ['let ref x', 1200, 740]].map(([t, x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x as number, top: y as number, width: 570, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 88, color: INK[i].c, borderBottom: `14px solid ${INK[i].c}`, paddingBottom: 14}}>{t}</div>
      ))}
    </div>
  </AbsoluteFill>
);
