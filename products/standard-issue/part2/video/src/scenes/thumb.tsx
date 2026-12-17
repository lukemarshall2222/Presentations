import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {TypeChip} from '../motifs';

/** Thumbnail: the series title, the part title, and the prompt exchange with its type chip. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 116, top: 120, fontFamily: FONT, fontSize: 40, fontWeight: 800, letterSpacing: 6, textTransform: 'uppercase', color: C.blue}}>Standard Issue · Part 2</div>
    <div style={{position: 'absolute', left: 110, top: 190, fontFamily: FONT, fontSize: 140, fontWeight: 800, color: C.text, lineHeight: 1.02}}>Functions<br />Are <span style={{color: C.blue}}>Values</span></div>
    <div style={{position: 'absolute', left: 116, top: 560, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.dim}}>Standard ML: application, clauses, higher-order functions, polymorphism</div>
    <div style={{position: 'absolute', left: 116, top: 700, fontFamily: MONO, fontSize: 64, fontWeight: 600, lineHeight: 1.45, padding: '26px 46px', borderRadius: 22, background: '#0d1328', border: `2px solid ${C.line}`, whiteSpace: 'pre'}}>
      <div><span style={{color: C.dim}}>- </span><span style={{color: C.text}}>fourtimes 5;</span></div>
      <div><span style={{color: C.dim}}>&gt; </span><span style={{color: C.gold, fontWeight: 700}}>20</span><span style={{color: C.dim}}> : </span><TypeChip t="int" s={60} /></div>
    </div>
    <div style={{position: 'absolute', right: 100, top: 700, width: 680, display: 'flex', flexDirection: 'column', gap: 16}}>
      {[['twice', 'fn', 'int -> int'], ['listify', 'fn', "'a -> 'a list"], ['fourtimes', 'fn', 'int -> int']].reverse().map(([n, v, t]) => (
        <div key={n} style={{height: 64, borderRadius: 12, background: C.panel2, border: `2px solid ${C.line}`, borderLeft: `8px solid ${C.gold}`, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: MONO, fontSize: 28, whiteSpace: 'pre'}}>
          <b style={{color: C.text}}>{n}</b><span style={{color: C.dim}}> = </span><b style={{color: C.gold}}>{v}</b><span style={{color: C.dim}}> : </span><b style={{color: C.blue}}>{t}</b>
        </div>
      ))}
      <div style={{height: 8, borderRadius: 4, background: rgba(C.slate, 0.55)}} />
    </div>
  </AbsoluteFill>
);
