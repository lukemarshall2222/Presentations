import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {ModShape, paintSml} from '../motifs';
import {typecheck2, parse, pr} from '../minml';
import {Toggle} from './common';

/** Thumbnail: the title, a computed Mini ML type, and the interpreter's two switches. */
const T = pr(typecheck2(parse('[ [], [[5]] ]')));
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 140, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>A Small ML<br /><span style={{color: C.violet}}>in ML</span></div>
    <div style={{position: 'absolute', left: 116, top: 500, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>a type checker grown behind fixed signatures</div>
    <ModShape x={110} y={680} w={1240} h={200} kind="signature" label="" color={C.gold} p={1} />
    <div style={{position: 'absolute', left: 170, top: 742, fontFamily: MONO, fontSize: 52, fontWeight: 600, whiteSpace: 'pre'}}>{paintSml('[ [], [[5]] ]')}<span style={{color: C.dim}}> : </span><span style={{color: C.teal}}>{T}</span></div>
    <Toggle x={1520} y={760} label="tc" off={0} s={2} />
    <Toggle x={1760} y={760} label="eval" off={0} s={2} />
  </AbsoluteFill>
);
