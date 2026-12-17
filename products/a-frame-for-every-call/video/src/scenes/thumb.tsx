import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, MONO, rgba} from '../kit';
import {FC} from '../motifs';

const FR = [{t: 'f(3)', n: 3}, {t: 'f(2)', n: 2}, {t: 'f(1)', n: 1}, {t: 'f(0)', n: 0}];
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(800px 560px at 78% 40%, ${rgba(C.blue, 0.16)}, transparent 70%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 48, top: 48, fontFamily: 'Figtree', fontSize: 92, fontWeight: 800, lineHeight: 1}}>A FRAME FOR<br /><span style={{color: C.blue}}>EVERY CALL</span></div>
    <div style={{position: 'absolute', left: 48, top: 270, fontFamily: MONO, fontSize: 30, color: C.teal}}>name → declaration → location → value</div>
    <div style={{position: 'absolute', left: 48, top: 520, fontFamily: 'Figtree', fontSize: 44, fontWeight: 800}}>Procedures, scope and the stack</div>
    <div style={{position: 'absolute', left: 48, top: 580, fontFamily: 'Figtree', fontSize: 28, fontWeight: 700, color: C.dim}}>by value · by reference · lexical vs dynamic · access links</div>
    {FR.map((f, i) => (
      <div key={i} style={{position: 'absolute', left: 900, top: 90 + i * 100, width: 300, height: 82, borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1 + i * 0.06), display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', boxSizing: 'border-box', fontFamily: MONO, fontWeight: 800, fontSize: 32}}>
        <span>{f.t}</span><span style={{color: C.amber}}>n = {f.n}</span>
      </div>
    ))}
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      {[1, 2, 3].map(i => <path key={i} d={`M900,${130 + i * 100} C850,${130 + i * 100} 850,${130 + (i - 1) * 100} 900,${130 + (i - 1) * 100}`} stroke={FC.ctl} strokeWidth={5} fill="none" />)}
    </svg>
  </AbsoluteFill>
);
