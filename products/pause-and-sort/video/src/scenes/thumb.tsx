// The thumbnail (1280×720): a dimmed still of P1-W2's plot (the gap's edges and the three flags), clipped to the plot so no working shows, beside the title.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, FrameCtx, rgba} from '../kit';
import {SceneFrame, timing} from '../Main';
import {sceneFrames} from '../timeline.mjs';
import {Background} from '../chrome';

export const Thumb: React.FC = () => {
  const id = 'S0204';
  const dur = sceneFrames(timing[id]);
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}><Background /></div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667) translate(60px, -40px)', transformOrigin: '0 0', clipPath: 'inset(190px 940px 0 0)'}}>
        <FrameCtx.Provider value={dur - 12}>
          <SceneFrame id={id} dur={dur} still />
        </FrameCtx.Provider>
      </div>
      <AbsoluteFill style={{background: `linear-gradient(90deg, ${rgba(C.bg, 0.25)}, ${rgba(C.bg, 0.55)} 55%, ${rgba(C.bg, 0.9)})`}} />
      <div style={{position: 'absolute', right: 60, top: 230, textAlign: 'right', fontFamily: FONT, fontSize: 112, fontWeight: 900, lineHeight: 0.98, color: C.text, letterSpacing: -1}}>Pause<br />and Sort</div>
      <div style={{position: 'absolute', right: 64, top: 480, display: 'flex', gap: 14}}>
        <div style={{width: 46, height: 46, borderRadius: 6, background: C.blue}} />
        <svg width={52} height={46}><polygon points="26,2 50,44 2,44" fill={C.red} /></svg>
      </div>
    </AbsoluteFill>
  );
};
