import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {A, G, Room, Board, Person, LOOK, Gavel, M} from '../world';
import {Paddle} from './c';

/** Thumbnail: the title, the price board, a bid in the air and the gavel about to fall. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0', color: C.text}}>
    <Room id="th" floor={900} lamp={[1350, 420]} />
    <div style={{position: 'absolute', left: 90, top: 120, fontFamily: FONT, fontSize: 218, fontWeight: 800, lineHeight: 1}}>All or<br />Nothing</div>
    <div style={{position: 'absolute', left: 100, top: 600, fontFamily: FONT, fontSize: 70, fontWeight: 700, color: A.brassL}}>Atomic operations<br />in Rust</div>
    <Board x={1230} y={170} w={560} h={330} name="AtomicU32" v="40" s={230} cords nameS={46} />
    <G>
      <Person {...LOOK.A} x={1080} y={1130} s={1.75} f={1} l={[-40, -118]} r={[58, -270]} front={<Paddle x={64} y={-330} n="45" s={1} />} />
      <rect x={1380} y={950} width={330} height={54} rx={16} fill={A.wood} /><rect x={1410} y={916} width={270} height={42} rx={14} fill={A.woodL} />
      <g transform="translate(1850,900)"><Gavel x={0} y={0} a={34} s={1.05} /></g>
    </G>
    <div style={{position: 'absolute', left: 100, top: 880, fontFamily: M, fontSize: 56, fontWeight: 700, color: C.teal, background: '#14201b', borderRadius: 14, padding: '10px 26px'}}>compare_exchange</div>
  </AbsoluteFill>
);
