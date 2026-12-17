import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba, FrameCtx} from '../kit';
import {TypeChip} from '../motifs';
import {Enclosure} from '../p3motifs';

/** Thumbnail: the series title, the part title, a datatype's enclosure and the prompt exchange with its type chip. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 116, top: 120, fontFamily: FONT, fontSize: 40, fontWeight: 800, letterSpacing: 6, textTransform: 'uppercase', color: C.blue}}>Standard Issue · Part 3</div>
    <div style={{position: 'absolute', left: 110, top: 190, fontFamily: FONT, fontSize: 140, fontWeight: 800, color: C.text, lineHeight: 1.02}}>Types of<br />Your <span style={{color: C.blue}}>Own</span></div>
    <div style={{position: 'absolute', left: 116, top: 560, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.dim}}>Standard ML: datatypes, exceptions and references</div>
    <div style={{position: 'absolute', left: 116, top: 700, fontFamily: MONO, fontSize: 56, fontWeight: 600, lineHeight: 1.45, padding: '26px 46px', borderRadius: 22, background: '#0d1328', border: `2px solid ${C.line}`, whiteSpace: 'pre'}}>
      <div><span style={{color: C.dim}}>- </span><span style={{color: C.text}}>Red;</span></div>
      <div><span style={{color: C.dim}}>&gt; </span><span style={{color: C.gold, fontWeight: 700}}>Red</span><span style={{color: C.dim}}> : </span><TypeChip t="color" s={52} /></div>
    </div>
    <FrameCtx.Provider value={200}><Enclosure x={1320} y={600} w={360} h={330} name="color" gates={[{label: 'Red'}, {label: 'Blue'}, {label: 'Yellow'}]} lit={i => (i === 0 ? 1 : 0)} s={34} /></FrameCtx.Provider>
    <div style={{position: 'absolute', left: 1300, top: 960, width: 420, height: 8, borderRadius: 4, background: rgba(C.slate, 0)}} />
  </AbsoluteFill>
);
