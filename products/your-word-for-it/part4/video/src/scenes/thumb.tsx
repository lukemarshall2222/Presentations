// Thumbnail (1280x720): the master plate with #name, and three nameplates cut from it.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {BenchTop, Plate, Raised, Cut, Clamp, BRASS} from '../world';

const NAMES = ['Pancakes', 'Waffle', 'Topping'];
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <svg viewBox="0 0 1280 720" width={1280} height={720} style={{position: 'absolute', inset: 0}}>
      <defs><clipPath id="thb"><rect x={600} y={0} width={680} height={720} /></clipPath>
        <linearGradient id="thf" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={C.bg} /><stop offset="1" stopColor={C.bg} stopOpacity={0} /></linearGradient></defs>
      <g clipPath="url(#thb)">
        <BenchTop x={600} y={0} w={680} h={720} />
        {/* the master */}
        <Plate x={690} y={70} w={500} h={150} tone="brass" bevel={14}>
          <rect x={86} y={34} width={328} height={84} rx={14} fill="none" stroke="#7a5418" strokeWidth={4} strokeDasharray="12 8" />
          <Raised x={250} y={98} s={64} t="#name" m a="middle" c="#8f6420" />
        </Plate>
        <Clamp x={690} y={145} dir={1} s={0.7} />
        {/* the three plates it made */}
        {NAMES.map((n, i) => (
          <Plate key={n} x={720 + i * 18} y={292 + i * 136} w={440} h={112} tone="nickel" bevel={12}>
            <Cut x={220} y={74} s={56} t={n} m a="middle" />
          </Plate>
        ))}
        {/* a short arrow: master to copies */}
        <path d="M940,232 V272" stroke={BRASS} strokeWidth={6} strokeLinecap="round" />
        <path d="M926,262 L940,280 L954,262" stroke={BRASS} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x={600} y={0} width={60} height={720} fill="url(#thf)" />
    </svg>
    <div style={{position: 'absolute', left: 48, top: 180, width: 600, fontFamily: FONT, fontWeight: 800, fontSize: 90, lineHeight: 1.02, color: C.text, letterSpacing: -1}}>
      Code That<br /><span style={{color: C.gold}}>Writes Code</span>
    </div>
    <div style={{position: 'absolute', left: 52, top: 392, width: 520, fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.dim}}>macros in Rust</div>
  </AbsoluteFill>
);
