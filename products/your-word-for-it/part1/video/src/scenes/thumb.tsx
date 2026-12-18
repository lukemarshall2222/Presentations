// Thumbnail (1280x720): the substation at night, the title plate hung on its fence, and a signed permit.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {Yard, Fence, Permit, AMBER, AMBER_L, STEEL, dk, mono} from '../world';

export const Thumb: React.FC = () => {
  const sw = 1400, sh = 250, sy = 250;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
        <Yard ground={760} lit={1} />
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080} viewBox="0 0 1920 1080">
          <Fence x0={-40} x1={1960} ground={1010} h={470} gate={{cx: 960, w: 320}} mesh={0.55} tint={STEEL} step={250} cell={26} />
          <path d={`M960,${sy - 90} L${960 - sw / 2 + 80},${sy} M960,${sy - 90} L${960 + sw / 2 - 80},${sy}`} stroke="#a7afba" strokeWidth={4} />
          <circle cx={960} cy={sy - 90} r={11} fill="#c9d0da" stroke="#4c5461" strokeWidth={3} />
          <rect x={960 - sw / 2 + 10} y={sy + 14} width={sw} height={sh} rx={16} fill="#000" opacity={0.45} />
          <rect x={960 - sw / 2} y={sy} width={sw} height={sh} rx={16} fill={AMBER_L} stroke={dk(AMBER, 0.35)} strokeWidth={7} />
          <rect x={960 - sw / 2 + 18} y={sy + 18} width={sw - 36} height={sh - 36} rx={9} fill="none" stroke="#3a2a10" strokeWidth={5} />
          <text x={960} y={sy + sh / 2 + 50} fontFamily={FONT} fontSize={144} fontWeight={800} fill="#2b1f0c" textAnchor="middle" letterSpacing={-2}>Your Word for It</text>
          <Permit x={1250} y={650} w={420} s={1.45} rot={-5} title="PERMIT TO WORK" lines={['unsafe: checked by hand']} sig={1} signer="yours" clip />
        </svg>
        <div style={{position: 'absolute', left: 150, top: 640, padding: '14px 34px', borderRadius: 18, background: 'rgba(16,18,22,0.88)', border: `3px solid ${AMBER}`, fontFamily: mono, fontSize: 84, fontWeight: 700, color: AMBER_L}}>unsafe {'{ }'}</div>
        <div style={{position: 'absolute', left: 150, top: 800, padding: '10px 30px', borderRadius: 14, background: 'rgba(16,18,22,0.88)', fontFamily: FONT, fontSize: 60, fontWeight: 800, color: '#f3efe6'}}>unsafe Rust: the five powers</div>
      </div>
    </AbsoluteFill>
  );
};
