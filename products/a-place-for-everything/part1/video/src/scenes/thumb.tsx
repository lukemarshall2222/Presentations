import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, rgba} from '../kit';
import {ModuleTree, TNode} from '../moduletree';
import {FrameCtx} from '../kit';

/** Thumbnail: the title and a small module tree, one branch opened by pub, the rest locked. */
const NODES: TNode[] = [
  {id: 'crate', kind: 'crate'},
  {id: 'front_of_house', kind: 'mod', parent: 'crate'},
  {id: 'hosting', kind: 'mod', parent: 'front_of_house', pub: true},
  {id: 'add_to_waitlist', kind: 'fn', parent: 'hosting', pub: true},
  {id: 'serving', kind: 'mod', parent: 'front_of_house'},
  {id: 'take_order', kind: 'fn', parent: 'serving'},
];
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <FrameCtx.Provider value={0}>
      <Background />
      <div style={{position: 'absolute', left: 110, top: 120, fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1}}>Private by<br /><span style={{color: C.violet}}>Default</span></div>
      <div style={{position: 'absolute', left: 116, top: 470, fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim}}>Packages, crates, modules and paths in Rust</div>
      <div style={{position: 'absolute', left: 116, top: 560, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.violet, background: rgba(C.violet, 0.12), border: `2px solid ${rgba(C.violet, 0.6)}`, borderRadius: 12, padding: '8px 20px'}}>pub mod hosting</div>
      <ModuleTree nodes={NODES} opts={{x: 760, y: 700, colW: 260, rowH: 84, s: 26}} />
    </FrameCtx.Provider>
  </AbsoluteFill>
);
