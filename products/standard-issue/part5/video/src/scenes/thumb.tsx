import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba, FrameCtx} from '../kit';
import {Machine} from '../mod5';

/** Thumbnail: the series title, the part title, and the functor machine taking a structure in and putting one out. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 116, top: 120, fontFamily: FONT, fontSize: 40, fontWeight: 800, letterSpacing: 6, textTransform: 'uppercase', color: C.blue}}>Standard Issue · Part 5</div>
    <div style={{position: 'absolute', left: 110, top: 190, fontFamily: FONT, fontSize: 140, fontWeight: 800, color: C.text, lineHeight: 1.02}}>Functors Do<br />the <span style={{color: C.teal}}>Linking</span></div>
    <div style={{position: 'absolute', left: 116, top: 560, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.dim}}>Standard ML: abstractions, functors and sharing</div>
    <div style={{position: 'absolute', left: 116, top: 700, fontFamily: MONO, fontSize: 46, fontWeight: 600, lineHeight: 1.5, padding: '22px 40px', borderRadius: 22, background: '#0d1328', border: `2px solid ${C.line}`, whiteSpace: 'pre'}}>
      <div><span style={{color: C.slate, fontWeight: 700}}>structure</span><span style={{color: C.text}}> Parser = ParserFun(Pieces)</span></div>
      <div><span style={{color: C.slate, fontWeight: 700}}>sharing</span><span style={{color: C.text}}> SymbolTable.Symbol = AbstSyntax.Symbol</span></div>
    </div>
    <div style={{position: 'absolute', left: 1250, top: 300, width: 1, height: 1}}>
      <FrameCtx.Provider value={300}><Machine x={0} y={0} w={380} h={300} name="F" inSig="SIG" inSlots={['t', 'eq']} s={90} /></FrameCtx.Provider>
    </div>
    <div style={{position: 'absolute', left: 1090, top: 660, width: 760, height: 6, borderRadius: 3, background: rgba(C.teal, 0.5)}} />
  </AbsoluteFill>
);
