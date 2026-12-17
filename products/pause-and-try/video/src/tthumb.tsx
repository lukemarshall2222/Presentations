import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from './chrome';
import {C, FONT, MONO, FrameCtx, rgba} from './kit';

/** ∗ is drawn as a raised * (the mono ∗ sits too low).
    A segment of a formula line: text and its colour. */
export type Seg = [string, string];
/** The series thumbnail, 1280×720 (drawn at 1920×1080 and scaled): title top left, a subtitle,
    and one telling formula on a card bottom right, in the video's own colours. */
export const TThumb: React.FC<{title: React.ReactNode; sub: string; lines: Seg[][]; accent: string; s?: number}> = ({title, sub, lines, accent, s = 64}) => (
  <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
    <Background />
    <FrameCtx.Provider value={900}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', left: 96, top: 70, width: 14, height: 300, borderRadius: 7, background: accent}} />
        <div style={{position: 'absolute', left: 140, top: 70, fontFamily: FONT, fontWeight: 800, fontSize: 150, lineHeight: 1.0, color: C.text}}>{title}</div>
        <div style={{position: 'absolute', left: 144, top: 410, fontFamily: FONT, fontWeight: 600, fontSize: 52, color: C.dim}}>{sub}</div>
        <div style={{position: 'absolute', right: 80, bottom: 80, padding: `${s * 0.6}px ${s * 0.9}px`, borderRadius: 26, background: C.panel, border: `3px solid ${rgba(accent, 0.7)}`, boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
          {lines.map((l, i) => (
            <div key={i} style={{fontFamily: `${MONO}, ${FONT}`, fontSize: s, fontWeight: 700, lineHeight: 1.45, color: C.text, whiteSpace: 'pre'}}>
              {l.map(([t, c], j) => <span key={j} style={{color: c}}>{t.split("∗").map((p, k) => <React.Fragment key={k}>{k ? <span style={{position: "relative", top: "-0.22em", color: c}}>*</span> : null}{p}</React.Fragment>)}</span>)}
            </div>
          ))}
        </div>
      </div>
    </FrameCtx.Provider>
  </AbsoluteFill>
);
