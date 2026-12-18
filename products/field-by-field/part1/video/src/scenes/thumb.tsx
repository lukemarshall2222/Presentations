// Thumbnail (1280x720): the robin in the hand with its ring, and the title; drawn at 1920x1080 and scaled.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {RobinInHand, Strip, RING_CELLS, mono} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: 'radial-gradient(circle at 72% 45%, #2a2f3a 0%, #14161b 70%)'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <RobinInHand x={1080} y={330} s={1.6} ring={1} turn={1} />
      <Strip cells={RING_CELLS} x={90} y={690} s={1.55} />
    </svg>
    <div style={{position: 'absolute', left: 80, top: 120, fontFamily: FONT, fontSize: 168, lineHeight: 1.0, fontWeight: 800, color: C.text, textShadow: '0 6px 24px rgba(0,0,0,.6)'}}>Field<br />by Field</div>
    <div style={{position: 'absolute', left: 86, top: 900, fontFamily: mono, fontSize: 54, fontWeight: 700, color: C.violet, background: 'rgba(16,17,20,.75)', padding: '6px 20px', borderRadius: 12}}>#[derive(...)]</div>
  </AbsoluteFill>
);
