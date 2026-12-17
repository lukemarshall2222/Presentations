import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {monoStack} from '../palette';
import {V} from '../values.mjs';

/** Thumbnail: the title, and Зд over its four bytes in seed-tray cells, a two-cell bracket per letter. */
export const Thumb: React.FC = () => {
  const cw = 150, gap = 14, X = 1080, Y = 640;
  return (
    <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Background />
      <div style={{position: 'absolute', left: 110, top: 190, fontFamily: FONT, fontSize: 170, fontWeight: 800, color: C.text, lineHeight: 1}}>Not by<br /><span style={{color: C.teal}}>Index</span></div>
      <div style={{position: 'absolute', left: 116, top: 590, fontFamily: FONT, fontSize: 50, fontWeight: 600, color: C.dim}}>Strings as bytes, and hash maps by key</div>
      <div style={{position: 'absolute', left: X - 18, top: Y - 16, width: 4 * cw + 3 * gap + 36, height: cw + 32, borderRadius: 16, background: 'linear-gradient(180deg, #3d5446, #26332c 22%, #26332c)', border: `2.5px solid ${rgba(C.green, 0.38)}`}} />
      {V.zdBytes.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: X + i * (cw + gap), top: Y, width: cw, height: cw, borderRadius: 10, background: 'linear-gradient(180deg, #121815, #1c2520)', boxShadow: 'inset 0 7px 12px rgba(0,0,0,0.65)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 700, color: C.gold}}>{b}</div>
      ))}
      {[0, 1].map(k => (
        <React.Fragment key={k}>
          <div style={{position: 'absolute', left: X + 2 * k * (cw + gap) + 6, top: Y - 60, width: 2 * cw + gap - 12, height: 20, borderTop: `6px solid ${C.teal}`, borderLeft: `6px solid ${C.teal}`, borderRight: `6px solid ${C.teal}`, borderRadius: '6px 6px 0 0'}} />
          <div style={{position: 'absolute', left: X + 2 * k * (cw + gap), width: 2 * cw + gap, top: Y - 260, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 180, fontWeight: 700, color: C.gold, lineHeight: 1}}>{V.zd.chars[k]}</div>
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
