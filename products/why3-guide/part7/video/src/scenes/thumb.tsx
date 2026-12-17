import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {CombSvg, HALF, type Cell} from './_shared';
/** Thumbnail: the lit declaration honeycomb under the title. */
const st = (c: Cell) => c.fam === 'mods' ? {l: 0, out: 1} : {l: HALF.includes(c.k) ? 0.5 : 1};
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><CombSvg st={st} /></svg>
      <div style={{position: 'absolute', left: 0, top: 130, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 168, lineHeight: 1, color: C.text}}>Types You Declare</div>
      <div style={{position: 'absolute', left: 0, top: 910, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 58, color: '#4fb37a'}}>Why3 · records, shapes, bounds, functions</div>
    </div>
  </AbsoluteFill>
);
