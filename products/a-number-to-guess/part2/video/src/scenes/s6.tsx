// Scenes for section 6: Outro (S6-1)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Cap, Rs, SheetShape, txt, lerp, clamp01, mix, WOOD} from '../motifs';

const IDEAS = [
  {k: '3.04s', c: C.blue, l: 'variables', code: 'let mut guess', icon: null},
  {k: '6.24s', c: C.violet, l: 'shadowing', code: 'let guess: u32', icon: 'sheet'},
  {k: '10.32s', c: C.red, l: 'Result', code: 'Err(_) => continue', icon: null},
  {k: '14.24s', c: C.gold, l: 'enums and match', code: 'Ordering::Less => …', icon: 'meter'},
  {k: '17.04s', c: C.teal, l: 'a crate and a trait', code: 'use rand::Rng;', icon: 'roll'},
  {k: '20.80s', c: C.green, l: 'loops', code: 'loop · break · continue', icon: 'repeat'},
];
const Icon: React.FC<{k: string | null}> = ({k}) => {
  if (k === 'sheet') return <div style={{position: 'relative', width: 70, height: 56}}><SheetShape w={66} h={40} flat /></div>;
  if (k === 'meter') return (
    <svg width={70} height={56}>
      <path d="M8,48 A30,30 0 0 1 62,48" fill="none" stroke={C.slate} strokeWidth={3} />
      <path d="M14,44 A24,24 0 0 1 26,26" fill="none" stroke={C.blue} strokeWidth={5} />
      <path d="M28,24 A24,24 0 0 1 42,24" fill="none" stroke={C.green} strokeWidth={5} />
      <path d="M44,26 A24,24 0 0 1 56,44" fill="none" stroke={C.gold} strokeWidth={5} />
      <line x1={35} y1={50} x2={35} y2={20} stroke={C.text} strokeWidth={3} />
    </svg>
  );
  if (k === 'roll') return (
    <svg width={70} height={56}>
      <rect x={4} y={18} width={62} height={24} rx={12} fill="#c9b48a" stroke="#8a7550" strokeWidth={2} />
      <rect x={40} y={14} width={8} height={32} fill="#6b4a2c" />
    </svg>
  );
  if (k === 'repeat') return (
    <svg width={70} height={56}>
      {[0, 1, 2, 3, 4].map(i => <line key={i} x1={2} y1={8 + i * 10} x2={68} y2={8 + i * 10} stroke={rgba(C.slate, 0.8)} strokeWidth={1.5} />)}
      <rect x={10} y={8} width={6} height={40} fill={C.green} /><rect x={20} y={8} width={2} height={40} fill={C.green} />
      <circle cx={28} cy={23} r={3} fill={C.green} /><circle cx={28} cy={33} r={3} fill={C.green} />
      <rect x={54} y={8} width={6} height={40} fill={C.green} /><rect x={48} y={8} width={2} height={40} fill={C.green} />
      <circle cx={42} cy={23} r={3} fill={C.green} /><circle cx={42} cy={33} r={3} fill={C.green} />
    </svg>
  );
  return null;
};

// ---------------------------------------------------------------- S6-1 Every line earns its place
export const F22: React.FC = () => {
  const S = useS();
  const X0 = 150, X1 = 960, Y0 = 268, DY = 110;
  const fr = S.ease('0.00s', 16);
  const shim = S.on('26.16s') ? Math.exp(-(S.f - S.at('26.16s')) / 8) * (S.on('27.36s') ? Math.max(0, 1 - S.lin('27.36s', 6)) : 1) : 0;
  return (
    <>
      <H at="0.00s" color={C.gold}>Every line earns its place</H>
      <div style={{opacity: fr}}>
        <Svg>
          <rect x={X0 - 30} y={Y0 - 50} width={18} height={5 * DY + 100} rx={6} fill={rgba(WOOD, 0.6)} stroke={WOOD} strokeWidth={2} />
          <rect x={X1 + 12} y={Y0 - 50} width={18} height={5 * DY + 100} rx={6} fill={rgba(WOOD, 0.6)} stroke={WOOD} strokeWidth={2} />
          {IDEAS.map((it, i) => {
            const y = Y0 + i * DY;
            const t = S.ease(it.k, 14);
            const sag = 38 * (1 - t);
            const wob = shim * 7 * Math.sin(S.f * 1.7 + i);
            const col = mix(rgba(C.slate, 0.55), it.c, t);
            return (
              <g key={i}>
                <path d={`M${X0},${y} Q${(X0 + X1) / 2},${y + 2 * sag + wob * 2} ${X1},${y}`} fill="none" stroke={col} strokeWidth={t > 0 ? 4 : 3} />
                <circle cx={X0} cy={y} r={7} fill={C.slate} /><circle cx={X1} cy={y} r={7} fill={C.slate} />
                {t > 0 ? <line x1={X1} y1={y} x2={X1 + 90} y2={y} stroke={it.c} strokeWidth={3} opacity={t} /> : null}
              </g>
            );
          })}
        </Svg>
        <Illus x={X0 - 30} y={Y0 + 5 * DY + 62} t="illustration" />
      </div>
      {IDEAS.map((it, i) => {
        const y = Y0 + i * DY;
        return (
          <In key={i} at={it.k} d={4} x={X1 + 100} y={y - 42} w={760} h={84} from="left">
            <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 14, border: `2.5px solid ${it.c}`, background: rgba(it.c, 0.1), display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px'}}>
              <div style={{...txt(32, 700, it.c), width: 270, fontStyle: 'italic'}}>{it.l}</div>
              <div style={{flex: 1, ...txt(28, 500, C.text, true)}}>{it.code === 'loop · break · continue' ? <><Rs t="loop" /> · <Rs t="break" /> · <Rs t="continue" /></> : <Rs t={it.code} />}</div>
              <Icon k={it.icon} />
            </div>
          </In>
        );
      })}
      <Cap at="24.40s" x={0} w={1920} center y={930} s={40} c={C.text}>About thirty lines, and every one earns its place.</Cap>
    </>
  );
};
