import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Tile, FaceCard} from '../motifs';
/** Thumbnail: a borrow's value tile beside its face-down card, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <Tile x={1180} y={360} v="5" w={220} h={300} s={110} />
      <FaceCard x={1450} y={360} w={220} h={300} />
      <div style={{position: 'absolute', left: 110, top: 330, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.violet}`}}>
        <T s={112} w={800} lh={1.02}>The Last</T>
        <T s={112} w={800} lh={1.02}>Value Written</T>
        <T s={42} w={600} c={C.dim} style={{marginTop: 14}}>Verifying Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
