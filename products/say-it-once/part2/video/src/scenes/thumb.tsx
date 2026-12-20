// Thumbnail (1280x720): the title and one big coupling, bind passing a value on; drawn at 1920x1080 and scaled.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, MONO, rgba} from '../kit';
import {Coupling} from '../coupling';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: 'radial-gradient(circle at 70% 52%, #2a2f3a 0%, #14161b 70%)'}}>
    <div style={{position: 'absolute', left: 80, top: 110, fontFamily: FONT, fontSize: 176, lineHeight: 1.0, fontWeight: 800, color: C.text, textShadow: '0 6px 24px rgba(0,0,0,.6)'}}>Pure<br />and Bind</div>
    <Coupling x={880} y={500} s={1.06} label="bind" tag="any monad" kind="pass" p={0.8} frame={{k: 'some', v: '5'}} />
    <div style={{position: 'absolute', left: 86, top: 880, fontFamily: MONO, fontSize: 60, fontWeight: 700, color: C.blue, background: rgba('#101114', 0.75), border: `3px solid ${rgba(C.blue, 0.6)}`, padding: '4px 22px', borderRadius: 14, fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "calt" 0'}}>&gt;&gt;=</div>
  </AbsoluteFill>
);
