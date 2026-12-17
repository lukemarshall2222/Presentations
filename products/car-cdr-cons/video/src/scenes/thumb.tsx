import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {ListTree, read, PAREN} from '../motifs';

const EXPR = "((it seems that) you (like) me)";
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(760px 560px at 78% 50%, ${rgba(C.blue, 0.13)}, transparent 70%), ${C.bg}`, color: C.text, fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "calt" 0'}}>
    <div style={{position: 'absolute', left: 52, top: 70, fontFamily: FONT, fontSize: 116, fontWeight: 900, lineHeight: 0.98}}>CAR,<br />CDR,<br /><span style={{color: C.gold}}>CONS</span></div>
    <div style={{position: 'absolute', left: 56, top: 448, fontFamily: FONT, fontSize: 40, fontWeight: 800}}>Functional programming with lists</div>
    <div style={{position: 'absolute', left: 56, top: 506, width: 600, fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.dim, lineHeight: 1.3}}>Scheme, quoting, a symbolic differentiator, and how lists live in memory</div>
    <div style={{position: 'absolute', left: 56, top: 630, fontFamily: MONO, fontSize: 26, color: C.teal}}>
      {"(d 'v '(* v (+ u v w)))".split('').map((ch, i) => <span key={i} style={{color: ch === '(' || ch === ')' ? PAREN[0] : undefined}}>{ch}</span>)}
    </div>
    <ListTree v={read(EXPR)} x={706} y={190} dx={33} dy={62} s={28} dot={8} lw={4} />
  </AbsoluteFill>
);
