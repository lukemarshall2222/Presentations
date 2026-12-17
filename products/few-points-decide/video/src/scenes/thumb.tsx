// The thumbnail: title, a small field with its mown strip and three ringed points (1280×720).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {Grass, Pts, Strip, SvRing} from '../motifs';
import {G} from '../palette';
import {V, FIELD, FIELD_Y} from '../values';

const M = {x: 640, y: 80, s: 560};
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 20% 25%, ${rgba(C.gold, 0.14)}, transparent 55%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 70, top: 90, fontFamily: FONT, fontSize: 118, fontWeight: 900, lineHeight: 0.98, color: C.gold, letterSpacing: -1}}>Few<br />Points<br />Decide</div>
    <div style={{position: 'absolute', left: 74, top: 490, width: 520, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, lineHeight: 1.25}}>Support vector machines,<br />from the ground up</div>
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Grass m={M} id="thumbclip" />
      <Strip m={M} w={V.field.w} b={V.field.b} id="thumbmow" />
      <Pts m={M} P={FIELD} Y={FIELD_Y} r={11} />
      {V.field.sv.map(i => <SvRing key={i} m={M} p={FIELD[i]} r={21} />)}
    </svg>
    <div style={{position: 'absolute', left: 74, top: 620, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: rgba(G.tag, 0.9)}}>margins · duality · kernels</div>
  </AbsoluteFill>
);
