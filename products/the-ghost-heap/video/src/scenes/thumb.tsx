import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {G, MistFloor, Ground, GhostBox} from '../motifs';
/** Thumbnail: the ghost heap in mist above the program's floor, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <MistFloor x={1000} y={200} w={760} h={420} label={false}>
        <div style={{position: 'absolute', left: 260, top: 140}}><GhostBox w={240} h={150} label="g" sub="Ghost<T>" s={60} /></div>
      </MistFloor>
      <div style={{position: 'absolute', left: 1000, top: 760, width: 760}}><Ground x={0} y={0} w={760} label="the program" /></div>
      <div style={{position: 'absolute', left: 110, top: 330, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${rgba(G.light, 0.9)}`}}>
        <T s={112} w={800} lh={1.02}>The Ghost</T>
        <T s={112} w={800} lh={1.02}>Heap</T>
        <T s={42} w={600} c={C.dim} style={{marginTop: 14}}>Verifying Rust with Creusot</T>
      </div>
    </div>
  </AbsoluteFill>
);
