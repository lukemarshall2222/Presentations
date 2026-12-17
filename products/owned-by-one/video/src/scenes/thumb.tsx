import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Loft, Store, Bird, Field, boardXY} from '../dovecote';

/** Thumbnail: the title, and the dovecote with a bird landing on board seven. */
export const Thumb: React.FC = () => {
  const [bx, by] = boardXY(990, 470, 0.85, 2, 4);
  return (
    <AbsoluteFill>
      <Background />
      <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
        <Field ground={660} x0={700} x1={1280} />
        <Store x={990 + 150} y={470 - 165} w={120} h={110} boxes={[]} teal={1} />
        <Loft x={990} y={470} s={0.85} ground={660} hatch={1} glowB={2} glow={0.7} />
        <Bird x={bx} y={by} s={1} dir={-1} />
        <Bird x={bx + 160} y={by - 170} s={0.9} dir={-1} flap={0.9} />
      </svg>
      <div style={{position: 'absolute', left: 60, top: 200, padding: '26px 34px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text}}>
        <T s={84} w={800} lh={1.0}>Owned<br />by One</T>
        <T s={28} w={600} c={C.dim} style={{marginTop: 12}}>Interrupts and shared state<br />in RavenSPARK</T>
      </div>
    </AbsoluteFill>
  );
};
