// Thumbnail (1280x720): the launch pad in sunshine, the flight plan with the title, and main's type.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba, FrameCtx} from '../kit';
import {paintLean} from '../lean';
import {mono, LaunchSite, Clipboard} from '../world';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: C.bg}}>
    <FrameCtx.Provider value={0}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(-460,40)"><LaunchSite clear={1} clip={false} /></g>
        <g transform="translate(760,120) scale(1.06)">
          <Clipboard W={1040} H={680} title="Describe, Then Do" nT={99}
            extra={<text x={520} y={92 + 280} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill="#4f4a3e">Lean programs that talk to the world</text>} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 70, top: 890, fontFamily: mono, fontSize: 60, padding: '14px 32px', borderRadius: 18, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.teal, 0.8)}`, whiteSpace: 'pre'}}>{paintLean('main : IO Unit', 'm')}</div>
    </FrameCtx.Provider>
  </AbsoluteFill>
);
