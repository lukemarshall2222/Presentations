// Scenes for section 2: Running example and the trap (S2-1, S2-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg} from '../kit';
import {Code, Trap, Tx, Lb, lerp, clamp01, mix, bump, txt, lineY, brace} from '../motifs';
import {SUM_TO} from './s0';

// S2-1: the row 1–10 folding back on itself into five elevens
export const F06: React.FC = () => {
  const S = useS();
  const TW = 120, G = 24, X0 = 252, Y0 = 360, Y1 = 520;
  const shift = 360 * S.ease('eleven', 16);
  // when each right-half tile swings under: 10 first (6.1 → 7.4), then 9, 8, 7, 6 from "second-to-last"
  const swing = (k: number) => k === 10 ? S.ease('6.1s', S.at('7.4s') - S.at('6.1s')) : S.ease('8.6s', 14, (9 - k) * 5);
  const gen = S.ease('15.8s', 12);
  const close = S.ease('19.0s', 8);
  const colX = (c: number) => X0 + shift + c * (TW + G);
  return (
    <>
      <In at="1.0s" x={100} y={130} from="left"><span style={{...txt(30, 700, C.blue), border: `2px solid ${rgba(C.blue, 0.7)}`, background: rgba(C.blue, 0.1), borderRadius: 999, padding: '6px 20px'}}>running example</span></In>
      {Array.from({length: 10}, (_, j) => {
        const k = j + 1;
        const at = S.at('4.7s') + Math.round(j * (S.at('5.4s') - S.at('4.7s')) / 9);
        if (!S.on(at)) return null;
        const p = S.sp(at);
        let x = X0 + j * (TW + G), y = Y0;
        if (k <= 5) x += shift;
        else {
          const sw = swing(k);
          const tx = colX(10 - k);
          x = lerp(x, tx, sw); y = lerp(Y0, Y1, sw) + 120 * bump(sw);
        }
        const lbl = k === 10 && gen > 0 ? 'n' : String(k);
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y + (1 - p) * 30, width: TW, height: TW, opacity: clamp01(p * 1.6) * (1 - close), borderRadius: 18, background: rgba(C.blue, 0.16), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{...txt(lbl === 'n' ? 56 : 52, 700, lbl === 'n' ? C.amber : C.text, true)}}>{lbl}</span>
          </div>
        );
      })}
      {/* the column sums */}
      {[0, 1, 2, 3, 4].map(c => S.on('11.6s', c * 3) ? (
        <div key={c} style={{position: 'absolute', left: colX(c) - 30, width: TW + 60, top: 670, textAlign: 'center', opacity: S.lin('11.6s', 8, c * 3) * (1 - close)}}>
          <span style={{...txt(gen > 0.5 ? 36 : 46, 700, gen > 0.5 ? C.amber : C.green, true)}}>{gen > 0.5 ? 'n + 1' : '11'}</span>
        </div>
      ) : null)}
      <Svg>
        {[0, 1, 2, 3, 4].map(c => S.on('11.6s', c * 3) ? <line key={c} x1={colX(c) + 12} y1={656} x2={colX(c) + TW - 12} y2={656} stroke={C.dim} strokeWidth={3} opacity={(1 - close)} /> : null)}
        {S.on('12.8s') ? <path d={brace(colX(0), colX(4) + TW, 760, 22, false)} fill="none" stroke={C.text} strokeWidth={3.5} opacity={S.lin('12.8s', 10) * (1 - close)} /> : null}
      </Svg>
      {S.on('12.8s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 790, textAlign: 'center', opacity: S.lin('12.8s', 10) * (1 - close)}}>
          <span style={{...txt(50, 700, C.text, true)}}>{gen > 0.5 ? <><span style={{color: C.amber}}>n/2</span> × <span style={{color: C.amber}}>(n + 1)</span></> : <>5 × 11</>}</span>
          {S.on('14.1s') && gen < 0.5 ? <span style={{...txt(50, 800, C.green, true), opacity: S.lin('14.1s', 8)}}> = 55</span> : null}
        </div>
      ) : null}
      {close > 0 ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 560, textAlign: 'center', opacity: close, transform: `scale(${0.8 + 0.2 * close})`}}>
          <span style={{...txt(130, 800, C.amber, true)}}>n(n+1)/2</span>
        </div>
      ) : null}
    </>
  );
};

// S2-2: the claim read into its slot symbol by symbol; the trap set, unexplained
const CLAIM = [{t: '2·s', k: '5.3s'}, {t: ' == ', k: '6.7s'}, {t: 'n·', k: '7.0s'}, {t: '(n+1)', k: '8.0s'}];
export const F07: React.FC = () => {
  const S = useS();
  const CX = 300, CY = 220, CS = 40, CW = 1000;
  const whole = S.ease('8.4s', 10);
  const quiver = S.lin('12.2s', 24);
  return (
    <>
      <In at="0.7s" x={0} y={0}><Code x={CX} y={CY} w={CW} s={CS} lines={SUM_TO} border={rgba(C.blue, 0.7)} /></In>
      {S.on('2.4s') ? (
        <div style={{position: 'absolute', left: CX, top: 680, width: CW, height: 120, opacity: S.lin('2.4s', 10), transform: `translateY(${(1 - S.ease('2.4s', 14)) * 40}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.06 + 0.12 * whole), boxShadow: whole > 0 ? `0 0 ${30 * whole}px ${rgba(C.amber, 0.35)}` : undefined}} />
          <div style={{position: 'absolute', left: 30, right: 30, top: 22, height: 76, borderRadius: 10, border: `2px dashed ${rgba(C.amber, 0.5 * (1 - whole))}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {CLAIM.map((c, i) => S.on(c.k) ? <span key={i} style={{...txt(58, 700, C.amber, true), whiteSpace: 'pre', opacity: S.lin(c.k, 6)}}>{c.t}</span> : null)}
          </div>
          <div style={{position: 'absolute', left: 0, top: -44, ...txt(30, 700, C.amber)}}>the claim</div>
        </div>
      ) : null}
      <Svg>
        {S.on('10.0s') ? <Trap x={CX + CW + 90} y={lineY(CY, CS, 3) + 10} s={1.5} o={S.lin('10.0s', 10)} quiver={quiver} /> : null}
        {[C.mc, C.dv, C.pa].map((c, i) => S.on('14.2s', i * 3) ? <circle key={i} cx={CX + CW / 2 - 60 + i * 60} cy={850} r={16} fill={c} opacity={S.lin('14.2s', 8, i * 3)} /> : null)}
      </Svg>
    </>
  );
};
