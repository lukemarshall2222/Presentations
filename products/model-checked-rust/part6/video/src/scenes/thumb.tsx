import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {ByteBox} from '../motifs';
/** Thumbnail: the counterexample buffer with its ghost byte, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', inset: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
      <div style={{position: 'absolute', left: 120, top: 200, display: 'flex', gap: 14}}>
        {[0x01, 0xff, 0x00, 0x05, 0xff, 0xff, 0xff, 0xff].map((b, i) => <ByteBox key={i} b={b} i={i} s={150} c={i >= 4 ? C.slate : undefined} />)}
        <ByteBox b={null} s={150} ghost />
      </div>
      <div style={{position: 'absolute', left: 120, top: 560, padding: '30px 50px', borderRadius: 30, background: rgba(C.bg, 0.92), border: `4px solid ${C.teal}`}}>
        <T s={140} w={800} lh={1.02}>Follow the Tests</T>
        <T s={44} w={600} c={C.dim} style={{marginTop: 10}}>Model-Checked Rust · video 6</T>
      </div>
    </div>
  </AbsoluteFill>
);
