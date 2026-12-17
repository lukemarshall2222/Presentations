// The thumbnail (1280×720): the title beside the house elevation with its bell board.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, rgba} from '../kit';
import {H, SERIF, HouseView, wirePts} from '../motifs';
import {TITLE} from '../script.mjs';

const ROOMS = [{f: 0, slot: 0, label: 'serial port'}, {f: 0, slot: 2, label: 'timer'}, {f: 1, slot: 1, label: 'blink'}, {f: 3, slot: 1, label: 'background'}];
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 25% 20%, ${rgba(H.brass, 0.16)}, transparent 55%), ${C.bg}`, color: C.text}}>
    <svg width={1280} height={720} style={{position: 'absolute', left: 0, top: 0}}>
      <HouseView ox={560} oy={200} k={0.6} id="th" rooms={ROOMS.map(r => ({...r, lit: 1, c: '#ffd98a', s: 26}))}
        wires={ROOMS.slice(0, 3).map((r, i) => ({pts: wirePts(r.f, r.slot, i, i), p: 1}))} board={{wins: [0, 1, 2].map(() => ({name: '', hideName: true, flag: 0}))}} />
    </svg>
    <div style={{position: 'absolute', left: 60, top: 150, width: 520, fontFamily: SERIF, fontSize: 92, fontWeight: 700, lineHeight: 0.98, color: H.enamel}}>{TITLE.replace(', ', ',\n').split('\n').map((l, i) => <div key={i}>{l}</div>)}</div>
    <div style={{position: 'absolute', left: 64, top: 390, width: 160, height: 5, background: H.brass, borderRadius: 3}} />
    <div style={{position: 'absolute', left: 64, top: 420, width: 480, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.dim, lineHeight: 1.25}}>An RTIC application,<br />declared in one module</div>
    <div style={{position: 'absolute', left: 64, top: 600, fontFamily: 'monospace', fontSize: 28, fontWeight: 700, color: H.enamelInk, background: H.brass, borderRadius: 6, padding: '4px 14px'}}>#[app]</div>
  </AbsoluteFill>
);
