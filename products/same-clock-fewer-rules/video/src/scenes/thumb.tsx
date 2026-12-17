import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Ship, SLATE_SAIL, SAND} from '../ship';

/** Thumbnail: the two ships, Ravenscar reefed tight and Jorvik with six bands let out, under the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <svg viewBox="0 0 1920 1080" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <Ship x={1110} y={900} scale={0.5} open={0} sailC={SLATE_SAIL} tags={0} rigTags={0} bob={0} water={false} />
      <Ship x={1600} y={900} scale={0.5} open={6} pure={1} pureLabel={1} tags={0} rigTags={0} bob={0} waterW={1300} calm={0.6} />
    </svg>
    <div style={{position: 'absolute', left: 56, top: 150, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(SAND, 0.85)}`, color: C.text}}>
      <T s={84} w={800} lh={1.0} c={C.text}>Same Clock,<br />Fewer Rules</T>
      <T s={30} w={600} c={C.dim} style={{marginTop: 12}}>The Jorvik tasking profile</T>
    </div>
  </AbsoluteFill>
);
