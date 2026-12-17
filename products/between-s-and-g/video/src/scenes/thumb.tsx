import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {PLANE, Axes, RectU, PlanePts, S_RECT, G_RECT, P} from '../motifs';
/** Thumbnail: the car plane with S and G, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(-60 -40) scale(1.25)">
          <Axes p={PLANE} xl="" yl="" />
          <RectU p={PLANE} r={G_RECT} dash w={5} />
          <RectU p={PLANE} r={S_RECT} w={6} fill={0.1} />
          <PlanePts s={1.2} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 1100, top: 360, width: 720, padding: '30px 40px', borderRadius: 30, background: rgba(C.bg, 0.9), border: `4px solid ${P.hyp}`}}>
        <T s={104} w={800} center lh={1.02}>Between S and G</T>
      </div>
    </div>
  </AbsoluteFill>
);
