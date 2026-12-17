// Chapter 4: close. The five forms of the heap as a strip (callback to S0002), core vs modules.
import React from 'react';
import {C, H, useS} from '../kit';
import {Lab, ez} from '../motifs';
import {Form} from './common';

const SL = [240, 600, 960, 1320, 1680];
const KINDS = ['decls', 'structure', 'signature', 'functor', 'three'] as const;
const CAPS = ["the heap's declarations", 'the structure Heap', 'its signature HEAP, cut down', 'the functor Heap(Item: ITEM)', 'three heaps from one functor'];
export const S0401: React.FC = () => {
  const S = useS();
  const cy = 560;
  const fS = S.at('strip');
  const typed = (i: number) => {
    const c = `c${i + 1}`;
    if (!S.on(c)) return '';
    const n = Math.floor((S.f - S.at(c)) * 1.6);
    return CAPS[i].slice(0, n);
  };
  const fCore = S.at('core'), fMod = S.at('modules');
  return (
    <>
      <H>Two languages</H>
      {KINDS.map((k, i) => {
        const appear = i < 4 ? ez(S, fS + i * 5, 14) : S.on('c5') ? ez(S, S.at('c5'), 16) : 0;
        return (
          <React.Fragment key={k}>
            <Form kind={k} cx={SL[i]} cy={cy} w={300} h={210} p={i < 4 ? 1 : appear} o={appear} />
            <Lab x={SL[i] - 170} y={cy + 140} w={340} center s={24} c={C.text} weight={600}>{typed(i)}</Lab>
          </React.Fragment>
        );
      })}
      {S.on('core') ? (
        <div style={{opacity: ez(S, fCore, 12)}}>
          <div style={{position: 'absolute', left: SL[0] - 150, top: cy + 210, width: 300 * ez(S, fCore, 16), height: 8, borderRadius: 4, background: C.blue}} />
          <Lab x={SL[0] - 150} y={cy + 236} w={300} center s={30} c={C.blue}>core</Lab>
          <Lab x={100} y={cy + 300} w={1720} s={26} c={C.dim} weight={600}>values (functions among them), data types, type abbreviations, exceptions</Lab>
        </div>
      ) : null}
      {S.on('modules') ? (
        <div style={{opacity: ez(S, fMod, 12)}}>
          <div style={{position: 'absolute', left: SL[1] - 150, top: cy + 210, width: (SL[4] - SL[1] + 300) * ez(S, fMod, 22), height: 8, borderRadius: 4, background: C.violet}} />
          <Lab x={SL[1] - 150} y={cy + 236} w={SL[4] - SL[1] + 300} center s={30} c={C.violet}>modules</Lab>
          <Lab x={100} y={cy + 340} w={1720} s={26} c={C.dim} weight={600}>structures, signatures, functors · "module" informally means a structure or a functor</Lab>
        </div>
      ) : null}
    </>
  );
};
