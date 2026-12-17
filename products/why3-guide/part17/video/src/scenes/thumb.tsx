import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {Code, W, SIGS, SIGC, PAPER, INK, mix} from './_shared';
/** Thumbnail: the six sewn signatures under the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, color: C.text}}>
      <div style={{position: 'absolute', left: 0, top: 74, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 170, lineHeight: 1, color: C.text}}>Why3 as a Library</div>
      <div style={{position: 'absolute', left: 0, top: 268, width: 1920, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 60, color: W.proved}}>formulas, tasks and provers, from OCaml</div>
      {SIGS.map((n, i) => <div key={n} style={{position: 'absolute', left: 150 + i * 272, top: 420, width: 262, height: 470, background: PAPER, borderRadius: '5px 16px 3px 3px', borderTop: `22px solid ${SIGC[i]}`, boxSizing: 'border-box', padding: '24px 18px', color: INK, boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 64, color: mix(SIGC[i], '#26221a', 0.4)}}>{i + 1}</div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, lineHeight: 1.15, marginTop: 12, color: INK}}>{i === 3 ? <>your own<br />transfor-<br />mation</> : i === 5 ? <>counter-<br />examples</> : n}</div></div>)}
      <div style={{position: 'absolute', left: 110, top: 806, width: 1710, height: 12, background: W.proved, borderRadius: 6}} />
      <div style={{position: 'absolute', left: 660, top: 926, width: 600}}><Code lang="ocaml" size={60} code="open Why3" w={600} style={{textAlign: 'center'}} /></div>
    </div>
  </AbsoluteFill>
);
