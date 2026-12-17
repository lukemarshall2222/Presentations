import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {ModShape, paintSml} from '../motifs';

/** Thumbnail: the title, a dashed signature sketched first, and the functor that fills it in. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 150, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Signatures<br /><span style={{color: C.gold}}>First</span></div>
    <div style={{position: 'absolute', left: 116, top: 520, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Standard ML: building a system from signatures and functors</div>
    <ModShape x={1180} y={140} w={620} h={330} kind="signature" label="signature OTable" color={C.gold} p={1} labelS={34} />
    {['sig', '  type table', '  val lookup: ...', '  val update: ...', 'end'].map((l, i) => (
      <div key={i} style={{position: 'absolute', left: 1220, top: 180 + i * 56, fontFamily: MONO, fontSize: 40, fontWeight: 600, whiteSpace: 'pre'}}>{paintSml(l)}</div>
    ))}
    <ModShape x={110} y={700} w={1000} h={220} kind="functor" label="" color={C.violet} p={1} />
    <div style={{position: 'absolute', left: 190, top: 776, fontFamily: MONO, fontSize: 52, fontWeight: 600, whiteSpace: 'pre'}}>{paintSml('functor SymTblFct(...)')}</div>
  </AbsoluteFill>
);
