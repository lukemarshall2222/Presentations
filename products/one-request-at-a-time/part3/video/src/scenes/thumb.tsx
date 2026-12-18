// Thumbnail (1280x720, drawn at 1920x1080 and scaled): the title, and the shop's door with its sign turned to
// Closed, four aprons hung beside it.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT} from '../kit';
import {Door, Hooks, Interior} from '../shop';

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><clipPath id="thumbroom"><rect x={1060} y={120} width={800} height={860} rx={24} /></clipPath></defs>
      <g clipPath="url(#thumbroom)">
        <Interior x={1060} y={120} w={800} h={860} base={900} light={0.7} />
        <Door x={1230} y={900} s={1.15} light={0.75} sign={{turn: 1, w: 190, h: 74, string: 34}} />
        <Hooks x={1630} y={330} n={4} gap={134} s={0.75} hung={[1, 1, 1, 1]} />
      </g>
      <rect x={1060} y={120} width={800} height={860} rx={24} fill="none" stroke="#3a404d" strokeWidth={3} />
    </svg>
    <div style={{position: 'absolute', left: 100, top: 230, fontFamily: FONT, fontSize: 156, fontWeight: 800, color: C.text, lineHeight: 1.02}}>When to<br /><span style={{color: C.gold}}>Let Go</span></div>
    <div style={{position: 'absolute', left: 106, top: 600, width: 900, fontFamily: FONT, fontSize: 50, fontWeight: 600, color: C.dim, lineHeight: 1.25}}>shutting down a thread pool<br />cleanly, in Rust</div>
  </AbsoluteFill>
);
