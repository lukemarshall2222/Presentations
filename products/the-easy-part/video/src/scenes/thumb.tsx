import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {layoutTree, TreeView} from '../motifs';
import {SPINE_T} from './c';

const L = layoutTree(SPINE_T, {x0: 1240, x1: 1780, y0: 300, dy: 170});
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(900px 600px at 25% 20%, ${rgba(C.blue, 0.2)}, transparent 70%), ${C.bg}`, fontFamily: FONT, color: C.text}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
      <TreeView L={L} kind="ast" s={1.5} vis={() => 1} />
    </div>
    <div style={{position: 'absolute', left: 70, top: 70, fontSize: 124, fontWeight: 800, lineHeight: 1}}>THE EASY<br /><span style={{color: C.green}}>PART</span></div>
    <div style={{position: 'absolute', left: 70, top: 360, fontFamily: MONO, fontSize: 42, color: C.violet}}>{'E ::= E + T | T'}</div>
    <div style={{position: 'absolute', left: 70, top: 420, fontFamily: MONO, fontSize: 42, color: C.amber}}>01/02/2001</div>
    <div style={{position: 'absolute', left: 70, top: 540, fontSize: 48, fontWeight: 800}}>How a language's form is written down</div>
    <div style={{position: 'absolute', left: 70, top: 606, fontSize: 34, fontWeight: 700, color: C.dim}}>notations · trees · tokens · grammars</div>
  </AbsoluteFill>
);
