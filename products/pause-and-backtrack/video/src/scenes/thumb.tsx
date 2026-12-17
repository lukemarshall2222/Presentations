// The thumbnail (1280×720): a dimmed crop of P3-W2's stalactite tree (the infinite search), beside the title.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, FrameCtx, rgba} from '../kit';
import {SceneFrame, timing} from '../Main';
import {sceneFrames} from '../timeline.mjs';
import {Background} from '../chrome';

export const Thumb: React.FC = () => {
  const id = 'S0404';
  const dur = sceneFrames(timing[id]);
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}><Background /></div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.82) translate(-60px, -150px)', transformOrigin: '0 0', clipPath: 'inset(180px 860px 160px 0)'}}>
        <FrameCtx.Provider value={dur - 12}>
          <SceneFrame id={id} dur={dur} still />
        </FrameCtx.Provider>
      </div>
      <AbsoluteFill style={{background: `linear-gradient(90deg, ${rgba(C.bg, 0.2)}, ${rgba(C.bg, 0.5)} 50%, ${rgba(C.bg, 0.92)} 70%)`}} />
      <div style={{position: 'absolute', right: 60, top: 210, textAlign: 'right', fontFamily: FONT, fontSize: 112, fontWeight: 900, lineHeight: 0.98, color: C.text, letterSpacing: -1}}>Pause<br />and<br />Backtrack</div>
      <div style={{position: 'absolute', right: 64, top: 560, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.green}}>4 Prolog problems</div>
    </AbsoluteFill>
  );
};
