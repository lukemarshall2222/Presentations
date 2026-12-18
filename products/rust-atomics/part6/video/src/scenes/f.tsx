// S6 close
import React from 'react';
import {FONT, useS, F, mix, seg, Sv, FieldBg, Kite} from '../world';
import {Illus} from '../series';
import {FieldOfFlyers} from './a';

/** The six summary lines, shortened to fit along a windsock. */
export const SUMMARY = [
  'Count up with Relaxed',
  'Count down with Release; only the last acquires',
  'Abort long before the count could wrap',
  'A weak pointer keeps the memory, not the value',
  'All the Arcs count as one weak pointer',
  'Two counters agree under a lock held for one load',
];
/** A windsock on its pole: limp (hanging) at lift 0, streaming out to the right at lift 1. */
const Windsock: React.FC<{x: number; y: number; lift: number; t: string; f: number; i: number; o?: number}> = ({x, y, lift, t, f, i, o = 1}) => {
  const L = 760 * mix(0.3, 1, lift), ang = mix(82, -2, lift) + Math.sin(f / 9 + i) * 2.5 * lift;
  const flut = (k: number) => Math.sin(f / 5 + k * 1.3 + i) * 5 * lift;
  const segs = 6, w0 = 56, w1 = 30;
  const top: string[] = [], bot: string[] = [];
  for (let k = 0; k <= segs; k++) { const u = k / segs, wx = u * L, ww = mix(w0, w1, u) * mix(0.55, 1, lift); top.push(`${wx},${-ww / 2 + flut(k)}`); bot.unshift(`${wx},${ww / 2 + flut(k)}`); }
  return <g opacity={o}>
    <rect x={x - 5} y={y - 8} width={10} height={1000 - y} fill={F.woodD} />
    <g transform={`translate(${x},${y}) rotate(${ang})`}>
      <polygon points={[...top, ...bot].join(' ')} fill={F.kite} stroke={F.kiteD} strokeWidth={3} />
      {[1, 2, 3, 4, 5].map(k => <line key={k} x1={k * L / 6} x2={k * L / 6} y1={-30} y2={30} stroke="#f3efe6" strokeWidth={10} opacity={0.35} />)}
      <text x={24} y={10} fontFamily={FONT} fontSize={28} fontWeight={700} fill="#fff7ec" opacity={seg(lift, 0.6, 1)}>{t}</text>
    </g>
  </g>;
};
export const S0601: React.FC = () => {
  const S = useS();
  const all = S.ease('l6', 30, 30);
  return <>
    <FieldBg hy={980} id="s0601" />
    <Sv>
      {SUMMARY.map((t, i) => <Windsock key={i} x={130} y={150 + i * 140} lift={Math.max(S.ease(`l${i + 1}`, 24), all)} t={t} f={S.f} i={i} />)}
      <Kite x={1500} y={330} s={0.9} rot={Math.sin(S.f / 20) * 4} />
    </Sv>
    <Illus x={1700} y={940} />
  </>;
};
export const S0602: React.FC = () => {
  const S = useS();
  // flyers wink out, fewer and fewer, until thread 6's last one lets go; the kite comes down and the stake goes
  const fin = [10, 22, 30, 38, 46, 54, 70, 62];
  const lastGone = 78;
  const kd = S.ease(84, 40);
  return <>
    <FieldOfFlyers f={S.f} fin={fin} mainOn={false} lastGone={lastGone} kiteDown={kd} seed="s0602" markers={[0, 0, 0, 0, 0, 0, 0, 0]} stakeLift={S.ease(118, 30) * 9}
      extra={<>{[0, 1, 2, 3, 4, 5].map(i => <group key={i} position={[-6.5 + i * 2.6, 0, -4]}>
        <mesh position={[0, 1.2, 0]}><cylinderGeometry args={[0.04, 0.04, 2.4, 8]} /><meshStandardMaterial color={F.woodD} /></mesh>
        <mesh position={[0.7 + Math.sin(S.f / 6 + i) * 0.03, 2.3, 0]} rotation={[0, 0, Math.PI / 2 + Math.sin(S.f / 7 + i) * 0.05]}><coneGeometry args={[0.18, 1.4, 16, 1, true]} /><meshStandardMaterial color={F.kite} side={2} /></mesh>
      </group>)}</>} />
    <div style={{position: 'absolute', inset: 0, background: '#0d1015', opacity: S.lin(S.dur - 26, 20)}} />
  </>;
};
