// Chapter 0, cold open: 1-1 (two rolls, and the title).
import React from 'react';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Src} from '../pat';
import {Roll, Piano, Tick, H_ORIG, H2, bell, clamp01, mix} from '../war';

// ---------------------------------------------------------------- 1-1 · two rolls
export const S0001: React.FC = () => {
  const S = useS();
  const leftRev = S.ease('left', 34, 8);
  const rightRev = S.ease('right', 34, 14);
  const fade = 1 - S.lin('strip', 16);                       // the proof marks leave the right roll
  const wobP = S.on('strip', 14) ? S.lin('strip', 56, 14) : 0;
  const wob = bell(wobP);
  const drift = clamp01(S.lin('strip', 30, 24));               // g2's hole ends up a little off its place
  const keys = S.on('left', 44) ? [Math.floor((S.f / 9) % 13), Math.floor((S.f / 9 + 5) % 13)] : [];
  const gapP = S.ease('gap', 20);
  return (
    <>
      <Src x={100} y={200} w={620} s={30} title="as you wrote it" lines={H_ORIG} at="left" out="title" />
      <Src x={1000} y={170} w={820} s={24} title="as you verified it" lines={H2} at="right" out="title" />
      {/* left: what runs */}
      {S.on('left') ? (
        <>
          <Roll x={100} y={610} w={520} reveal={leftRev} holes={[{x: 150, label: 'f'}, {x: 360, label: 'g'}]} />
          <In at="left" d={30} x={640} y={540} from="fade"><Piano x={0} y={0} s={0.62} press={keys} label="runs" /></In>
        </>
      ) : null}
      {/* right: what was proved; on "strip" its marks fade and the strip wobbles */}
      {S.on('right') ? (
        <Fx x={990} y={580} w={680} h={180} effects={wob > 0.02 ? [0.15, 0.5, 0.85].map((cx, k) => noiseDisplacement({center: [cx, 0.5], radius: 1, strength: 14 * wob, seed: Math.floor(S.f / 2) + k * 7, grainSize: 10, passes: 4, feather: 0.5})) : []}>
          <Roll x={30} y={30} w={600} reveal={rightRev}
            holes={[{x: 150, label: 'f2'}, {x: 450 + 22 * drift, label: drift > 0.5 ? 'g2 ?' : 'g2', c: drift > 0.5 ? C.red : undefined, hot: drift > 0.5 ? 1 : 0}]}
            paint={[{x: 230, w: 140, o: fade}]} pencil={[{x: 24, t: 'requires(...) · ensures(...)', o: fade}]} />
        </Fx>
      ) : null}
      <In at="right" d={40} x={1690} y={622} from="pop" out="strip">
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: C.text}}><Tick size={58} /><T s={24} w={800} c={C.green}>proved</T></div>
      </In>
      {/* the gap between them */}
      {S.on('gap') ? (
        <div style={{position: 'absolute', left: 790, top: 600, width: 200, height: 120, color: C.text, opacity: gapP * (1 - S.lin('title', 10))}}>
          <div style={{position: 'absolute', left: 10, top: 60, width: 180 * gapP, borderTop: `4px dashed ${C.red}`}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 200, textAlign: 'center', fontFamily: FONT, fontSize: 48, fontWeight: 800, color: C.red}}>?</div>
        </div>
      ) : null}
      <In at="strip" d={40} x={990} y={800} w={680} from="up" out="title"><T s={26} w={700} c={C.red} center>what's left may not be what was checked</T></In>
      {/* title */}
      <In at="title" x={360} y={220} w={1200} from="up">
        <div style={{padding: '28px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>What Actually Runs</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>The erasure check in Creusot</T>
        </div>
      </In>
    </>
  );
};
void mix; void MONO;
