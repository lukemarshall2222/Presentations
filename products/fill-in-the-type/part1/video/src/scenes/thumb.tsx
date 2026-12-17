import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO} from '../kit';
import {monoStack} from '../palette';
import {V, VineV, Grapes, Leaf, Draw} from '../world';

/** Thumbnail: the title, and one vine wound through <T> that bears both kinds of grape. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <div style={{position: 'absolute', left: 100, top: 190, fontFamily: FONT, fontSize: 190, fontWeight: 800, color: C.text, lineHeight: 1.02}}>Fill In<br />the <span style={{color: C.teal}}>Type</span></div>
    <div style={{position: 'absolute', left: 108, top: 640, fontFamily: FONT, fontSize: 62, fontWeight: 700, color: C.dim}}>Generics in Rust</div>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <Draw d="M1010,960 C1060,820 1000,700 1110,640 C1230,580 1290,700 1380,700" p={1} c="#4b3826" w={34} /><Draw d="M1010,960 C1060,820 1000,700 1110,640 C1230,580 1290,700 1380,700" p={1} c={V.trunk} w={24} />
    </svg>
    <div style={{position: 'absolute', left: 1010, top: 250, width: 860, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 460, fontWeight: 700, color: C.teal, lineHeight: 1, letterSpacing: -30, textShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>&lt;T&gt;</div>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <Draw d="M1380,700 C1500,700 1500,560 1420,470 C1360,400 1400,270 1540,270 C1690,270 1700,180 1800,200" p={1} c="#4b3826" w={30} /><Draw d="M1380,700 C1500,700 1500,560 1420,470 C1360,400 1400,270 1540,270 C1690,270 1700,180 1800,200" p={1} c={V.trunk} w={20} /><Draw d="M1346,699 C1366,701 1390,701 1412,696" p={1} c={V.trunk} w={22} />
      <Draw d="M1800,200 C1850,212 1846,268 1808,262 C1782,256 1790,226 1810,232" p={1} c={V.leafL} w={9} />
      {([[1062, 800, -60, 1.1, V.leaf], [1040, 690, 50, 1, V.leafL], [1180, 600, -10, 1.15, V.leafD], [1290, 650, 30, 1.0, V.leaf], [1490, 640, 80, 1.1, V.leaf], [1404, 440, -80, 1.05, V.leafL], [1500, 282, -20, 1.15, V.leaf], [1640, 240, 20, 1.05, V.leafD], [1740, 196, -40, 0.95, V.leafL]] as any[]).map(([x, y, r, s, c], i) => <Leaf key={i} x={x} y={y} rot={r} s={s} c={c} />)}
      <Grapes x={1150} y={700} s={1.75} kind="pale" /><Grapes x={1600} y={740} s={1.75} kind="dark" /><Draw d="M1480,650 C1540,640 1590,660 1600,700" p={1} c={V.trunk} w={14} />
    </svg>
    <div style={{position: 'absolute', left: 1030, top: 958, width: 240, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 700, color: V.pale}}>i32</div>
    <div style={{position: 'absolute', left: 1480, top: 998 - 40, width: 240, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 700, color: V.darkL}}>char</div>
  </AbsoluteFill>
);
void VineV;
