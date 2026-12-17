import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {Session} from '../motifs';
import {paintSpec} from '../modmotifs';

// the framed structure and its signature, computed like everything else
const s = new Session();
s.run('structure S = struct type t = int val x = 3 fun f(x) = if x=0 then 1 else x*f(x-1) end;');
const ROWS = s.rows('S');
const SPECS = s.specs('S');

/** Thumbnail: the series title, the part title, a framed structure S and the signature card beside it. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 116, top: 120, fontFamily: FONT, fontSize: 40, fontWeight: 800, letterSpacing: 6, textTransform: 'uppercase', color: C.blue}}>Standard Issue · Part 4</div>
    <div style={{position: 'absolute', left: 110, top: 190, fontFamily: FONT, fontSize: 132, fontWeight: 800, color: C.text, lineHeight: 1.02}}>A Structure Is<br />an <span style={{color: C.blue}}>Environment</span></div>
    <div style={{position: 'absolute', left: 116, top: 500, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.dim}}>Standard ML: structures, signatures and matching</div>
    {/* the framed structure */}
    <div style={{position: 'absolute', left: 116, top: 620, width: 820, height: 340, borderRadius: 20, border: `4px solid ${rgba(C.slate, 0.7)}`}}>
      <div style={{position: 'absolute', left: -4, right: -4, top: -4, height: 58, background: rgba(C.slate, 0.25), borderBottom: `4px solid ${rgba(C.slate, 0.7)}`, borderRadius: '18px 18px 0 0', textAlign: 'center', lineHeight: '56px', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.text}}>S</div>
      {[...ROWS].reverse().map((r, i) => (
        <div key={r.name} style={{position: 'absolute', left: 30, top: 80 + i * 82, width: 760, height: 68, borderRadius: 12, background: C.panel2, border: `2px solid ${C.line}`, borderLeft: `8px solid ${r.kind === 'val' ? C.gold : C.blue}`, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontSize: 34, whiteSpace: 'pre', boxSizing: 'border-box'}}>
          {r.kind === 'val' ? <><b style={{color: C.text}}>{r.name}</b><span style={{color: C.dim}}> = </span><b style={{color: C.gold}}>{r.value}</b><span style={{color: C.dim}}> : </span><b style={{color: C.blue}}>{r.type}</b></> : paintSpec(r.type)}
        </div>
      ))}
    </div>
    {/* its signature */}
    <div style={{position: 'absolute', left: 1000, top: 620, width: 800, height: 340, borderRadius: 20, border: `4px solid ${rgba(C.blue, 0.85)}`, background: rgba(C.blue, 0.08)}}>
      <div style={{position: 'absolute', left: 24, top: 10, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.slate}}>sig</div>
      {[...SPECS].reverse().map((l, i) => (
        <div key={l} style={{position: 'absolute', left: 30, top: 80 + i * 82, height: 68, lineHeight: '68px', fontFamily: MONO, fontSize: 36, fontWeight: 600, whiteSpace: 'pre'}}>{paintSpec(l)}</div>
      ))}
    </div>
  </AbsoluteFill>
);
