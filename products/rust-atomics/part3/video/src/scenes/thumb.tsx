import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from '../chrome';
import {C, SERIF, MONO, FONT, O, P, Room, Sv, Tx, TH} from '../world';

const B: React.FC<{x: number; y: number; t: string; c: string}> = ({x, y, t, c}) => <g><rect x={x + 6} y={y + 10} width={400} height={116} rx={18} fill="rgba(0,0,0,0.45)" /><rect x={x} y={y} width={400} height={116} rx={18} fill="#23272f" stroke={c} strokeWidth={8} /><rect x={x} y={y} width={26} height={116} rx={10} fill={c} /><Tx x={x + 212} y={y + 78} s={58} f={MONO} w={700}>{t}</Tx></g>;
/** Thumbnail: the title, and the one arrow that makes it true. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background /><Room lamp={[60, 40]} />
    <div style={{position: 'absolute', left: 90, top: 110, fontFamily: SERIF, fontSize: 214, fontWeight: 700, lineHeight: 0.98}}><span style={{color: '#e8a072'}}>Happens</span><br /><span style={{color: '#8fb8ee'}}>Before</span></div>
    <div style={{position: 'absolute', left: 98, top: 590, fontFamily: FONT, fontSize: 64, fontWeight: 700, color: P.ink}}>memory ordering in Rust</div>
    <Sv>
      <B x={960} y={190} t="X = 10" c={TH.A} /><B x={960} y={420} t="Y = 20" c={O.rel} /><B x={1470} y={650} t="Y → 20" c={O.acq} /><B x={1470} y={880} t="X → 10" c={TH.B} />
      {[[1160, 306, 404], [1670, 766, 864]].map(([x, a, b]) => <g key={x}><line x1={x} x2={x} y1={a + 4} y2={b - 16} stroke={P.ink} strokeWidth={12} /><polygon points={`${x},${b + 10} ${x - 24},${b - 26} ${x + 24},${b - 26}`} fill={P.ink} /></g>)}
      <defs><linearGradient id="thumbg" gradientUnits="userSpaceOnUse" x1={1366} y1={478} x2={1460} y2={708}><stop offset="0" stopColor={O.rel} /><stop offset="1" stopColor={O.acq} /></linearGradient></defs>
      <path d="M1368,478 C1560,478 1640,530 1660,610" fill="none" stroke="url(#thumbg)" strokeWidth={18} strokeLinecap="round" /><polygon points="1666,646 1634,600 1690,590" fill={O.acq} />
      <Tx x={330} y={900} s={190} f={MONO} w={700} c={C.gold}>0 20</Tx><line x1={80} x2={590} y1={872} y2={800} stroke={C.red} strokeWidth={18} strokeLinecap="round" />
    </Sv>
  </AbsoluteFill>
);
