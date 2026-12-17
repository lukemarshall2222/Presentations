// Scenes for section 0: Cold open
import React from 'react';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tx, Cap, Pan, Wire, PropCard, Goal, Grid, lerp, txt, useFade} from '../motifs';

// ---------------------------------------------------------------- F01: a type with a number in it
const CX = 160, CY = 580, CWD = 150, CG = 18;
const cellX = (i: number) => CX + i * (CWD + CG);

export const F01: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const five = S.on('11.92s');
  const stretch = S.ease('11.92s', 18);
  const nCells = five ? 5 : 3;
  const pulse = S.on('4.16s') ? Math.sin(Math.PI * S.lin('4.16s', 18)) : 0;
  // which value sits in the row
  const drop = (k: string, i: number) => S.on(k) ? S.ease(k, 10) : 0;
  const first = 1 - (S.on('8.08s') ? S.lin('8.08s', 6) : 0);
  const pairOut = S.on('9.52s') ? S.ease('9.52s', 16) : 0;
  const again = S.on('13.52s');
  const greenRow = S.on('7.2s') && !S.on('8.08s') ? S.lin('7.2s', 8) * (1 - S.lin('8.08s', 6)) : 0;
  const numTxt = five ? '5' : '3';
  const rowW = (n: number) => n * CWD + (n - 1) * CG;
  return (
    <>
      <H color={C.lilac}>A type with a number in it</H>
      {/* the V card */}
      <Pan x={160} y={270} w={640} h={200} c={C.lilac} fill={`linear-gradient(180deg, ${rgba(C.lilac, 0.22)}, ${rgba(C.lilac, 0.08)})`} bw={3} />
      <Tx x={372} y={292} t={'V ' + numTxt} s={120} c={C.lilac} w={700} glow={pulse > 0 ? rgba(C.lilac, pulse) : undefined} style={{transform: five ? `scale(${1 + 0.12 * Math.sin(Math.PI * S.lin('11.92s', 10))})` : undefined}} />
      <Cap x={160} y={486} at="2.8s" out="15.12s" s={34} c={C.dim}>vectors of exactly {five ? 'five' : 'three'} numbers</Cap>
      {/* the row of cells */}
      {S.on('2.8s') ? Array.from({length: nCells}, (_, i) => {
        const grow = i < 3 ? S.ease('2.8s', 12, i * 3) : stretch;
        const gape = (i === 2 && S.on('8.72s') && !S.on('11.92s')) || (again && i >= 3);
        const bd = gape ? `3px dashed ${C.red}` : `3px solid ${rgba(C.paper, 0.6 + 0.4 * pulse)}`;
        return <div key={i} style={{position: 'absolute', left: cellX(i), top: CY, width: CWD * grow, height: 140, boxSizing: 'border-box', borderRadius: 12, border: bd, background: gape ? rgba(C.red, 0.08) : rgba(C.paper, 0.05 + 0.1 * pulse), boxShadow: pulse > 0 ? `0 0 ${24 * pulse}px ${rgba(C.paper, 0.5 * pulse)}` : undefined}} />;
      }) : null}
      {greenRow > 0 ? <div style={{position: 'absolute', left: cellX(0) - 8, top: CY - 8, width: rowW(3) + 16, height: 156, borderRadius: 16, border: `3px solid ${C.green}`, opacity: greenRow, boxShadow: `0 0 20px ${rgba(C.green, 0.5)}`}} /> : null}
      {/* ⟨4, 1, 7⟩ */}
      {['4', '1', '7'].map((d, i) => {
        const k = ['5.72s', '6.16s', '6.64s'][i];
        const p = drop(k, i) * first;
        return p > 0 ? <Tx key={i} x={cellX(i) + CWD / 2} y={CY + 22 - (1 - p) * 90} t={d} s={76} w={700} c={C.paper} o={p} center /> : null;
      })}
      {/* ⟨4, 1⟩ */}
      {['4', '1'].map((d, i) => {
        const k = ['8.08s', '8.4s'][i];
        const p = drop(k, i) * (1 - S.lin('11.92s', 6));
        return p > 0 ? <Tx key={i} x={cellX(i) + CWD / 2 + pairOut * 420} y={CY + 22 - (1 - p) * 90} t={d} s={76} w={700} c={C.paper} o={p * (1 - pairOut)} center /> : null;
      })}
      {/* ⟨4, 1, 7⟩ against V 5 */}
      {again ? ['4', '1', '7'].map((d, i) => {
        const p = S.ease('13.52s', 10, i * 3);
        return <Tx key={'a' + i} x={cellX(i) + CWD / 2} y={CY + 22 - (1 - p) * 90} t={d} s={76} w={700} c={C.paper} o={p} center />;
      }) : null}
      <Cap x={160} y={770} at="7.2s" out="8.08s" s={42} c={C.green} wt={700}>⟨4, 1, 7⟩ fits: it has type V 3</Cap>
      <Cap x={160} y={770} at="9.52s" out="11.92s" s={42} c={C.red} wt={700}>⟨4, 1⟩: wrong length, wrong type</Cap>
      <Cap x={160} y={770} at="13.52s" out="15.12s" s={42} c={C.red} wt={700}>⟨4, 1, 7⟩ no longer fits</Cap>
      <Cap x={160} y={770} at="15.12s" s={44} c={C.coral} wt={700}>a type that depends on a value</Cap>
      <Svg>
        <Wire x1={552} y1={440} x2={cellX(2) + CWD / 2} y2={CY - 4} h={-10} p={S.on('15.12s') ? S.ease('15.12s', 16) : 0} />
      </Svg>
      {/* P 3 */}
      {S.on('prop') ? (
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${(1 - S.ease('prop', 18)) * 120}px)`, opacity: S.lin('prop', 12)}}>
          <PropCard x={1060} y={270} w={700} h={400} t="P 3" s={120} slot={S.on('proof')} slotO={S.lin('proof', 12)}>
            {S.on('proof') ? <Goal x={350} y={321} t="P 3" s={34} o={S.lin('proof', 12)} center fill={S.on('24.64s') ? 'a proof' : undefined} boxW={S.on('24.64s') ? 220 : 64} /> : null}
          </PropCard>
        </div>
      ) : null}
      <Cap x={1060} y={700} at="19.44s" s={44} c={C.lilac} wt={700}>a type that is a statement</Cap>
      <Cap x={1060} y={770} at="20.56s" s={44} c={C.parch} wt={700}>3 is prime</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F02: the missing cell
const GX = 90, GY = 250, GW = 470, GH = 260;
export const F02: React.FC = () => {
  const S = useS();
  const tl = S.on('0.48s') ? S.lin('0.48s', 12) : 0;
  const coral = S.on('cell') ? S.lin('cell', 10) : 0;
  const fill = S.on('4.56s') ? S.lin('4.56s', 12) : 0;
  const slice = S.on('8.88s') ? S.ease('8.88s', 18) : 0;
  const more = S.on('10.72s') ? S.ease('10.72s', 24) : 0;
  const reP = S.on('12.24s') ? S.lin('12.24s', 14) : 0;
  const cellL = GX + 174, cellT = GY + 54 + GH, cellW = GW - 8, cellH = GH - 8;
  const merge = S.on('19.84s') ? S.ease('19.84s', 20) : 0;
  return (
    <>
      <H color={C.coral}>The missing cell</H>
      <Grid x={GX} y={GY} cw={GW} ch={GH} tl={tl} coral={coral} fill={fill * (1 - slice)} s={30} />
      <Tx x={GX + 170 + GW / 2} y={GY + 50 + GH / 2 - 26} t="{b|λx : nat.} f x" s={40} c={C.paper} center o={tl} />
      {tl > 0 ? <Illus x={GX + 174} y={GY + 54 + GH - 44} t="for example" at="0.48s" d={6} /> : null}
      <Svg>
        <Arrow x1={GX + 170 + GW / 2} y1={GY + 40} x2={GX + 170 + GW / 2} y2={GY + 86} at="2.24s" color={C.paper} w={3} dur={10} />
      </Svg>
      {/* slices */}
      {slice > 0 ? Array.from({length: 9}, (_, i) => {
        const sw = 96, gap = 12;
        const x = cellL + 10 + i * (sw + gap);
        const extra = i >= 4;
        const p = extra ? clampP(more * 5 - (i - 4)) : clampP(slice * 4 - i);
        if (p <= 0) return null;
        const o = extra ? p * Math.max(0, 0.75 - (i - 4) * 0.15) : p;
        const lbl = (L: string) => `${L} ${i}`;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: cellT + 10 + (1 - p) * 20, width: sw, height: cellH - 20, borderRadius: 8, background: rgba(C.coral, 0.3), border: `2px solid ${rgba(C.coral, 0.9)}`, opacity: o}}>
            <Tx x={sw / 2} y={cellH / 2 - 40} t={lbl('V')} s={30} c={C.paper} w={700} center o={1 - reP} />
            <Tx x={sw / 2} y={cellH / 2 - 40} t={lbl('P')} s={30} c={C.paper} w={700} center o={reP} />
          </div>
        );
      }) : null}
      {coral > 0 && slice <= 0 ? <div style={{position: 'absolute', left: cellL, top: cellT + cellH / 2 - 22, width: cellW, textAlign: 'center', opacity: fill, ...txt(30, 700, C.coral)}}>types depending on terms</div> : null}
      {slice > 0 ? <div style={{position: 'absolute', left: cellL, top: cellT + cellH + 14, width: cellW + 200, opacity: slice, ...txt(32, 600, C.coral)}}>one type for every value</div> : null}
      {/* captions */}
      <Cap x={1280} y={300} at="14.88s" s={44} c={C.lilac} wt={700}>a statement is a type</Cap>
      <Cap x={1280} y={380} at="16.64s" s={44} c={C.paper} wt={700}>a proof is a program</Cap>
      {S.on('18.4s') ? (
        <div style={{position: 'absolute', left: 1280 - 20, top: 500 - 14, width: 560, height: 160, borderRadius: 16, border: `3px solid ${rgba(C.green, merge)}`, background: rgba(C.green, 0.08 * merge)}} />
      ) : null}
      {S.on('18.4s') ? <div style={{position: 'absolute', left: 1280, top: 500, opacity: S.lin('18.4s', 12), ...txt(44, 700, merge > 0.5 ? C.green : C.parch)}}>checking a proof</div> : null}
      {S.on('19.84s') ? <div style={{position: 'absolute', left: lerp(1600, 1280, merge), top: 566, opacity: S.lin('19.84s', 10), ...txt(44, 700, C.green)}}>= type checking</div> : null}
      <Cap x={1280} y={670} at="19.84s" d={16} s={34} c={C.dim}>the same activity</Cap>
    </>
  );
};
const clampP = (v: number) => Math.max(0, Math.min(1, v));
