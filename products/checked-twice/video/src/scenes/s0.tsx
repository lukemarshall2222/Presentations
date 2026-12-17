// Scenes for section 0: Cold open (S0-1)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg} from '../kit';
import {Lb, Tx, G, LockI, lerp, clamp01, txt} from '../motifs';

// S0-1: the claim lifted to show the pyramid of claim blocks it stands on
const AX = 960, AY = 265;           // apex centre in world coordinates
const BW = 220, BH = 92, GAP = 14;
const rowY = (r: number) => 340 + (r - 1) * 118;
const rowX = (r: number, i: number) => AX - ((r + 1) * BW + r * GAP) / 2 + i * (BW + GAP);
const LIFT: Record<string, [number, number, string, string]> = {
  task: [1, 0, 'the right Task runs', '14.32s'],
  lock: [2, 2, 'a lock is always released', '16.00s'],
  reg: [3, 1, 'this register means what the code thinks', '18.48s'],
};
const BAND: Record<number, [string, string, string]> = {1: [C.verus, C.creusot, '25.76s'], 2: [C.verus, C.creusot, '25.76s'], 3: [C.lean, C.kani, '27.36s'], 4: [C.checkers, C.checkers, '30.64s'], 5: [C.slate, C.slate, '33.52s']};

export const F01: React.FC = () => {
  const S = useS();
  const pull = S.ease('11.20s', 34);
  const recede = S.ease('40.40s', 30);
  const sc = lerp(lerp(1.75, 1, pull), 0.55, recede);
  const Y = lerp(lerp(440, AY, pull), 610, recede);
  const world = `translate(${AX}px, ${Y}px) scale(${sc}) translate(${-AX}px, ${-AY}px)`;
  const tl = (1 - S.lin('11.20s', 14));
  const typed = clamp01((S.f - S.at('6.64s')) / 26);
  const sentence = 'Every Job finishes within its bound.';
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: world, transformOrigin: '0 0'}}>
        {/* the claim, typed in, then the apex block */}
        {S.on('6.64s') ? (
          <div style={{position: 'absolute', left: AX - 330, top: AY - 40, width: 660, height: 80, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: rgba(C.text, 0.08 * pull), border: `2.5px solid ${rgba(C.text, 0.6 * pull)}`}}>
            <div style={{...txt(34, 800, C.text)}}>{sentence.slice(0, Math.round(sentence.length * typed))}</div>
          </div>
        ) : null}
        {/* the Timeline under it, three Jobs each ending before its deadline */}
        {S.on('7.76s') && tl > 0 ? (
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: tl}}>
            <line x1={AX - 300} y1={AY + 110} x2={AX - 300 + 600 * S.ease('7.76s', 14)} y2={AY + 110} stroke={C.amber} strokeWidth={3} />
            {[0, 1, 2].map(i => {
              const x0 = AX - 280 + i * 200, p = S.ease('7.76s', 14, 10 + i * 12);
              return p > 0 ? (
                <g key={i}>
                  <rect x={x0} y={AY + 82} width={120 * p} height={24} rx={4} fill={rgba(C.text, 0.8)} />
                  <path d={`M${x0 + 150},${AY + 76} l-7,-12 l14,0 Z`} fill={C.red} opacity={p} />
                  <line x1={x0 + 150} y1={AY + 76} x2={x0 + 150} y2={AY + 110} stroke={C.red} strokeWidth={2} opacity={p} />
                </g>
              ) : null;
            })}
          </svg>
        ) : null}
        {/* rows of smaller claims, built downward */}
        {[1, 2, 3, 4, 5].map(r => Array.from({length: r + 1}, (_, i) => {
          const k = S.at('11.80s') + (r - 1) * 7 + i;
          if (S.f < k) return null;
          const p = S.sp(k);
          const lift = Object.values(LIFT).find(v => v[0] === r && v[1] === i);
          const lp = lift ? S.ease(lift[3], 14) : 0;
          const band = BAND[r];
          const bc = S.on(band[2]) ? (i % 2 ? band[1] : band[0]) : rgba(C.dim, 0.5);
          const bp = S.lin(band[2], 10);
          const lockOn = r === 5 && [0, 2, 4].includes(i) && S.on('39.24s', i * 3);
          return (
            <div key={`${r}-${i}`} style={{position: 'absolute', left: rowX(r, i), top: rowY(r) - 14 * lp, width: BW, height: BH, borderRadius: 12, opacity: Math.min(1, p * 1.5),
              transform: `scale(${0.8 + 0.2 * p})`, boxSizing: 'border-box', background: lp > 0 ? rgba(C.text, 0.12) : rgba(C.panel2, 0.9),
              border: `2px solid ${rgba(C.text, lp > 0 ? 0.6 : 0.18)}`, borderLeft: `${8 + 2 * bp}px solid ${bc}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 12px'}}>
              {lift ? <div style={{...txt(24, 700, C.text), whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.15, opacity: lp}}>{lift[2]}</div> : null}
              {lockOn ? <div style={{position: 'absolute', right: -10, top: -18, opacity: S.lin('39.24s', 8, i * 3)}}><LockI s={1} /></div> : null}
            </div>
          );
        }))}
        {/* one grey tool bracket, spanning only two rows */}
        {S.on('21.92s') ? (() => {
          const p = S.ease('21.92s', 26);
          const y0 = rowY(1) - 10, y1 = rowY(2) + BH + 10;
          const x = rowX(2, 0) - 50;
          return (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.6 * S.lin('25.76s', 10)}}>
              <g transform={`translate(0,${(1 - p) * -120})`} opacity={clamp01(p * 2)}>
                <rect x={x} y={y0} width={14} height={y1 - y0} rx={7} fill={C.dim} />
                <line x1={x} y1={y0 + 2} x2={x + 30} y2={y0 + 2} stroke={C.dim} strokeWidth={5} strokeLinecap="round" />
                <line x1={x} y1={y1 - 2} x2={x + 30} y2={y1 - 2} stroke={C.dim} strokeWidth={5} strokeLinecap="round" />
                <text x={x - 20} y={(y0 + y1) / 2 + 12} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={34} textAnchor="end">one tool</text>
              </g>
            </svg>
          );
        })() : null}
      </div>
      {/* band legend, while the edges take their colours */}
      {S.on('25.76s') && !S.on('40.40s') ? (
        <div style={{position: 'absolute', left: 1520, top: 330, display: 'flex', flexDirection: 'column', gap: 14, opacity: 1 - S.lin('40.40s', 8)}}>
          {([['source', [C.verus, C.creusot], '25.76s'], ['compiled code', [C.lean, C.kani], '27.36s'], ['binary', [C.checkers], '30.64s'], ['boards', [C.slate], '33.52s']] as [string, string[], string][]).map(([t, cs, k]) => (
            S.on(k) ? <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: S.lin(k, 10)}}>
              {cs.map(c => <div key={c} style={{width: 14, height: 36, borderRadius: 4, background: c}} />)}
              <span style={{...txt(30, 700, C.text)}}>{t}</span>
            </div> : null
          ))}
        </div>
      ) : null}
      {/* the title */}
      <Lb at="40.40s" x={0} y={170} w={1920} center s={120} wt={800}>Checked Twice</Lb>
      <Lb at="40.40s" d={8} x={0} y={322} w={1920} center s={36} wt={500} c={C.dim}>What IronOxide proves, what it tests on real boards, and how</Lb>
      <Lb at="41.68s" x={0} y={392} w={1920} center s={46} wt={700} c={C.amber}>How do you know?</Lb>
    </>
  );
};
