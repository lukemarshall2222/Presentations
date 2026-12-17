import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {Star, DictCard, Slot, HsLine} from '../motifs';

/** Thumbnail: the title, the two-tone star, and a dictionary card docked in its extra-argument slot. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 110, top: 150, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Pass the<br /><span style={{color: C.teal}}>Dictionary</span></div>
    <div style={{position: 'absolute', left: 116, top: 520, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Type classes, and how they are translated away</div>
    <Star x={1560} y={300} r={130} />
    <div style={{position: 'absolute', left: 116, top: 660, display: 'flex', alignItems: 'center', gap: 22}}>
      <HsLine abs={false} t="square'" s={64} />
      <div style={{position: 'relative', width: 420, height: 236}}>
        <Slot x={0} y={0} w={420} h={236} lit={1} />
        <DictCard x={20} y={16} w={380} s={30} name="numDInt" color={C.blue} slots={[{k: 'add', v: 'addInt', c: C.blue}, {k: 'mul', v: 'mulInt', c: C.blue}, {k: 'neg', v: 'negInt', c: C.blue}]} />
      </div>
      <HsLine abs={false} t="3" s={64} />
    </div>
  </AbsoluteFill>
);
