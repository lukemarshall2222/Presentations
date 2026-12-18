import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, FONT, MONO, Room, Sv, W, O, ARCH} from '../world';

/** One instruction as letter tiles; `hot` marks the extra letter. */
const Word: React.FC<{x: number; y: number; w: string; hot: number; c: string; s?: number}> = ({x, y, w, hot, c, s = 112}) => <g>
  {w.split('').map((ch, i) => <g key={i} transform={`translate(${x + i * (s + 10)},${y})`}>
    <rect x={6} y={10} width={s} height={s} rx={16} fill="rgba(0,0,0,0.45)" />
    <rect width={s} height={s} rx={16} fill={i === hot ? c : '#f4ead2'} stroke={i === hot ? '#fff' : 'rgba(0,0,0,0.4)'} strokeWidth={i === hot ? 6 : 2} />
    <text x={s / 2} y={s * 0.72} textAnchor="middle" fontFamily={MONO} fontSize={s * 0.66} fontWeight={800} fill={W.ink}>{ch}</text>
  </g>)}
</g>;
/** Thumbnail: the title, and the two letters that fix the lock. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background /><Room lamp={[60, 40]} />
    <div style={{position: 'absolute', left: 90, top: 100, fontFamily: FONT, fontSize: 190, fontWeight: 800, lineHeight: 0.98, color: C.text}}>Two Letters<br /><span style={{color: C.gold}}>Short</span></div>
    <div style={{position: 'absolute', left: 98, top: 520, fontFamily: FONT, fontSize: 58, fontWeight: 700, color: C.dim}}>atomics on a real processor</div>
    <Sv>
      <Word x={980} y={660} w="swpab" hot={3} c={O.acq} />
      <Word x={980} y={830} w="stlrb" hot={2} c={O.rel} />
      <text x={100} y={760} fontFamily={MONO} fontSize={64} fontWeight={800} fill={ARCH.m4.c}>ARM64</text>
      <text x={100} y={860} fontFamily={FONT} fontSize={52} fontWeight={700} fill={O.acq}>Acquire → a</text>
      <text x={100} y={940} fontFamily={FONT} fontSize={52} fontWeight={700} fill={O.rel}>Release → l</text>
    </Sv>
  </AbsoluteFill>
);
