import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, MONO, rgba} from '../kit';
import {Pearl, PEARLS} from '../pl';
/** Thumbnail: the title, and Pearlite's additions as a necklace of pearls. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      {PEARLS.map((p, i) => {
        const a = (-90 + i * (360 / PEARLS.length) + 20) * Math.PI / 180;
        return <Pearl key={p} x={1440 + 300 * Math.cos(a)} y={540 + 300 * Math.sin(a)} r={30} label={p} ls={34} ly={-62} />;
      })}
      <div style={{position: 'absolute', left: 110, top: 300, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.violet}`}}>
        <T s={116} w={800} lh={1.02}>Written,</T>
        <T s={116} w={800} lh={1.02}>Never Run</T>
        <T s={42} w={600} c={C.dim} style={{marginTop: 14}}>Pearlite, the language of Creusot's specs</T>
      </div>
    </div>
  </AbsoluteFill>
);
