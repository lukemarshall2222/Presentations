import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {HeapTree, ModShape, treePos, paintSml} from '../motifs';
import {T0} from '../heap';

/** Thumbnail: the title, the running heap, and the functor that makes heaps of anything. */
const POS = treePos(T0, 420, 150, 1300, 300);
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 150, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Heaps of<br /><span style={{color: C.violet}}>Anything</span></div>
    <div style={{position: 'absolute', left: 116, top: 520, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Standard ML: structures, signatures, functors</div>
    <HeapTree t={T0} pos={POS} r={50} s={40} sign="≤" signO={1} signC={C.gold} />
    <ModShape x={110} y={700} w={1000} h={220} kind="functor" label="" color={C.violet} p={1} />
    <div style={{position: 'absolute', left: 190, top: 776, fontFamily: MONO, fontSize: 52, fontWeight: 600, whiteSpace: 'pre'}}>{paintSml('functor Heap(Item: ITEM)')}</div>
  </AbsoluteFill>
);
