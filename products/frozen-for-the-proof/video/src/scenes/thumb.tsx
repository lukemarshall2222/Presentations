import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Drop, TileRow, START} from '../motifs';
/** Thumbnail: the amber drop holding the array as it came in, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Drop x={1080} y={330} w={700} h={330}>
        <TileRow vs={START.map(String)} s={110} gap={24} amber />
      </Drop>
      <div style={{position: 'absolute', left: 110, top: 330, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${rgba('#e9a23b', 0.95)}`}}>
        <T s={112} w={800} lh={1.02}>Frozen for</T>
        <T s={112} w={800} lh={1.02}>the Proof</T>
        <T s={42} w={600} c={C.dim} style={{marginTop: 14}}>Verifying Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
