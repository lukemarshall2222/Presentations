import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, T, rgba} from '../kit';
import {Basin, Channel, Field, DYE} from '../valley';
import {V1} from './a';

/** Thumbnail: the title, and the valley with dye running into the shared basin from two sides. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <svg viewBox="0 0 1920 1080" width={880} height={495} style={{position: 'absolute', left: 380, top: 150}}>
      {V1.fields.map((F, i) => <Field key={i} {...F} />)}
      <Channel pts={V1.chans[0]} flow={{c: DYE.blue, p: 1}} />
      <Channel pts={V1.chans[1]} />
      <Channel pts={V1.chans[2]} flow={{c: DYE.green, p: 1}} />
      {V1.basins.map(([x, y], i) => <Basin key={i} x={x} y={y} rx={64} ry={26} />)}
      <Basin x={V1.shared[0]} y={V1.shared[1]} rx={118} ry={44} shared dye={DYE.green} dyeO={0.8} />
    </svg>
    <div style={{position: 'absolute', left: 60, top: 60, padding: '24px 32px', borderRadius: 22, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text}}>
      <T s={72} w={800} lh={1.0}>Read Twice,<br />Different Answer</T>
      <T s={28} w={600} c={C.dim} style={{marginTop: 12}}>Flow analysis in RavenSPARK</T>
    </div>
  </AbsoluteFill>
);
