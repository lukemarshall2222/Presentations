import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba, FONT} from '../kit';
import {Net} from './a';
/** Thumbnail: a long, thin network and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Net x={120} y={280} w={940} h={520} sizes={[6, 5, 5, 5, 5, 5, 3]} r={16} lineO={0.4} lit={l => (l > 0 && l < 6 ? C.teal : null)} /></svg>
      <div style={{position: 'absolute', left: 1140, top: 400, width: 680, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`, color: C.text, fontFamily: FONT}}>
        <T s={120} w={800} center lh={1.02}>Long and Thin</T>
      </div>
    </div>
  </AbsoluteFill>
);
