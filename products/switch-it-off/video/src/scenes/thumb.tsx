import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, MONO, rgba} from '../kit';
import {Switch, ST} from '../motifs';

const ROW: [string, number, string?][] = [['requires v < 10', 1, ST.necessary], ['ensures r < 100', 0], ['lemma_square_bound(v);', 1, ST.necessary], ['assert(v < 20);', 0], ['v * v', 1, ST.necessary]];
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(800px 560px at 78% 45%, ${rgba(C.gold, 0.12)}, transparent 70%), ${C.bg}`, color: C.text}}>
    <div style={{position: 'absolute', left: 48, top: 54, fontFamily: 'Figtree', fontSize: 108, fontWeight: 800, lineHeight: 0.98}}>SWITCH<br />IT <span style={{color: C.gold}}>OFF</span></div>
    <div style={{position: 'absolute', left: 52, top: 330, fontFamily: 'Figtree', fontSize: 40, fontWeight: 800}}>Proof coverage for Verus</div>
    <div style={{position: 'absolute', left: 52, top: 390, fontFamily: 'Figtree', fontSize: 28, fontWeight: 700, color: C.dim}}>which parts of a verified crate<br />its proofs actually use</div>
    <div style={{position: 'absolute', left: 52, top: 600, fontFamily: MONO, fontSize: 26, color: C.teal}}>necessary · redundant · unused · trusted</div>
    {ROW.map(([t, on, mark], i) => (
      <div key={i} style={{position: 'absolute', left: 700, top: 120 + i * 96, width: 540, height: 78, borderRadius: 14, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.35)}`, display: 'flex', alignItems: 'center', opacity: on ? 1 : 0.55}}>
        <div style={{position: 'relative', width: 110, height: 78}}><Switch x={22} y={20} on={on} mark={mark} s={1.4} /></div>
        <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700}}>{t}</span>
      </div>
    ))}
  </AbsoluteFill>
);
