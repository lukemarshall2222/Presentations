import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, MONO, rgba} from '../kit';
import {paint, WASH} from '../pat';

/** Thumbnail: the title, and a logic function on its lilac card with its modifier tags. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 70, top: 200, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.violet, 0.85)}`, color: C.text}}>
      <T s={92} w={800} lh={1.0}>Pure and<br />Total</T>
      <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>Logic functions in Creusot</T>
    </div>
    <div style={{position: 'absolute', left: 690, top: 250, width: 520, padding: '22px 26px', borderRadius: 16, background: `${WASH}, #111318`, border: `2px solid ${rgba(C.violet, 0.6)}`, fontFamily: MONO, fontSize: 24, lineHeight: 1.6, color: C.text, whiteSpace: 'pre'}}>
      {['#[logic]', 'fn all_ones(s: Seq<i32>)', '    -> bool', '{ … }'].map((l, i) => <div key={i}>{paint(l, i)}</div>)}
    </div>
    {['open', 'opaque', 'law'].map((t, i) => (
      <div key={t} style={{position: 'absolute', left: 720 + i * 160, top: 470, padding: '5px 14px', borderRadius: 8, background: rgba(C.violet, 0.16), border: `2px solid ${C.violet}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet, transform: `rotate(${(i - 1) * 4}deg)`}}>{t}</div>
    ))}
  </AbsoluteFill>
);
