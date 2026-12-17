// Scenes for section 0: Cold open (S0-1 two ways to sort, S0-2 title and the catalogue drawer)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H} from '../kit';
import {Mark} from '../creusot';
import {Illus} from '../fx';
import {Vol, lerp, clamp01, bell, txt, Drawer} from '../motifs';

type K = string | number;

// ---------------------------------------------------------------- S0-1
const VW = 110, VG = 36;
const slot = (x0: number, i: number) => x0 + VG + i * (VW + VG);

const SortBox: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 240, height: 170, opacity: o, borderRadius: 18, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 700, '#e9ecf2', true)}}>sort</div>
);

const Holder: React.FC<{x: number; y: number; slide: number; label?: string; lp: number; c: string; mark?: 'ok' | 'bad'; glow?: number}> = ({x, y, slide, label, lp, c, mark, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y + (1 - slide) * 40, width: 220, height: 56, opacity: slide, boxSizing: 'border-box', borderRadius: 8, background: 'linear-gradient(180deg, #6d5a33, #4a3c22)', border: '3px solid #c9a35f', boxShadow: glow ? `0 0 ${28 * glow}px ${rgba(c, 0.7 * glow)}` : '0 6px 12px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
    {label ? (
      <div style={{position: 'absolute', left: 6, right: 6, top: 5, bottom: 5, borderRadius: 4, background: rgba(c, 0.18 + 0.12 * glow), border: `2px solid ${c}`, transform: `translateX(${(1 - lp) * 230}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, ...txt(27, 800, c)}}>
        {label}{mark ? <span style={{fontSize: 28}}>{mark === 'ok' ? '✓' : '✗'}</span> : null}
      </div>
    ) : null}
  </div>
);

const Plank: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 14, borderRadius: 4, opacity: o, background: 'linear-gradient(180deg, #8a6f52, #6e573f)', boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}} />
);

/** One row: input shelf, sort box, output shelf. */
const Row: React.FC<{y: number; on: K; into: K; outs: {v: number; k: K}[]; drop?: boolean; bin?: K}> = ({y, on, into, outs, drop, bin}) => {
  const S = useS();
  if (!S.on(on)) return null;
  const ap = S.ease(on, 14);
  const LX = 120, BX = 660, RX = 1000;
  const boxCx = BX + 120;
  const ins = [3, 1, 2];
  const pw = 3 * (VW + VG) + VG;
  return (
    <>
      <Plank x={LX} y={y} w={pw} o={ap} />
      <SortBox x={BX} y={y - 170} o={ap} />
      {ins.map((v, i) => {
        const p = S.ease(into, 16, i * 4);
        const fall = bin !== undefined ? S.ease(bin, 22, i * 5) : 0;
        const x = lerp(slot(LX, i), boxCx - VW / 2, p);
        const inBox = p >= 1;
        if (inBox && (bin === undefined || fall <= 0)) return null;
        if (inBox && bin !== undefined) {
          // falls out of the bottom of the box into the bin, and fades
          return <Vol key={i} x={boxCx - VW / 2 + (i - 1) * 40} y={y - 20 + fall * 200} w={VW * 0.7} v={v} o={1 - clamp01((fall - 0.55) / 0.45)} tilt={(i - 1) * 25 * fall} />;
        }
        return <Vol key={i} x={x} y={y} w={VW} v={v} o={ap * (1 - clamp01((p - 0.75) / 0.25))} />;
      })}
      <Plank x={RX} y={y} w={pw} o={ap} />
      {outs.map((o, i) => {
        if (!S.on(o.k)) return null;
        const p = S.ease(o.k, 16);
        if (drop) return <Vol key={i} x={slot(RX, i)} y={y} w={VW} v={o.v} lift={(1 - p) * 160} o={clamp01(p * 2)} />;
        return <Vol key={i} x={lerp(boxCx - VW / 2, slot(RX, i), p)} y={y} w={VW} v={o.v} o={clamp01(p * 3)} />;
      })}
    </>
  );
};

export const F01: React.FC = () => {
  const S = useS();
  const Y1 = 480, Y2 = 850, RX = 1000;
  // the hopping ≤ along the stub tops (row 2)
  const hop1 = S.ease('14.56s', 10), hop2 = S.ease('15.68s', 12);
  const leX = lerp(slot(RX, 0) + VW + VG / 2, slot(RX, 1) + VW + VG / 2, hop2);
  const leY = Y2 - 30 - 70 - bell(hop2) * 40;
  const binO = S.on('19.28s') ? S.lin('19.28s', 10) : 0;
  const hs = S.ease('s2', 16);
  const bright = S.ease('32.24s', 14);
  return (
    <>
      <H color={C.blue}>Two ways to sort</H>
      <Illus x={1560} y={150} />
      <Row y={Y1} on="0.96s" into="2.48s" outs={[{v: 1, k: '4.00s'}, {v: 2, k: '4.32s'}, {v: 3, k: '4.72s'}]} />
      <Mark x={1500} y={Y1 - 160} kind="ok" at="6.00s" s={66} label="clearly right" />
      <Row y={Y2} on="s1" into="9.68s" outs={[{v: 0, k: '10.64s'}, {v: 0, k: '11.16s'}, {v: 0, k: '11.52s'}]} drop bin="19.28s" />
      {S.on('14.56s') ? <div style={{position: 'absolute', left: leX - 22, top: leY, opacity: hop1 * (1 - S.lin('17.36s', 12)), ...txt(48, 800, C.gold, true)}}>≤</div> : null}
      {binO > 0 ? (
        <div style={{position: 'absolute', left: 690, top: Y2 + 60, width: 180, height: 110, opacity: binO}}>
          <svg width={180} height={110}><path d="M10,6 L170,6 L152,104 L28,104 Z" fill={rgba('#000', 0.35)} stroke={C.dim} strokeWidth={4} strokeLinejoin="round" /></svg>
          <div style={{position: 'absolute', left: 196, top: 30, ...txt(30, 600, C.red), fontStyle: 'italic'}}>thrown away</div>
        </div>
      ) : null}
      {/* brass label holders on each output shelf's edge */}
      {S.on('s2') ? [Y1, Y2].map((y, r) => (
        <React.Fragment key={r}>
          <Holder x={RX + 10} y={y + 24} slide={hs} label="in order" lp={S.ease('25.44s', 14)} c={C.green} mark="ok" glow={r === 0 ? bright : 0} />
          <Holder x={RX + 244} y={y + 24} slide={hs} label="nothing lost" lp={S.ease('26.72s', 14)} c={r === 0 ? C.green : C.red} mark={r === 0 ? 'ok' : 'bad'} glow={r === 0 ? bright : 0} />
        </React.Fragment>
      )) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0-2
export const F02: React.FC = () => {
  const S = useS();
  const t1 = S.sp('1.32s'), t2 = S.sp('3.52s'), t3 = S.sp('4.48s');
  const tabs = [
    {t: 'the algorithm', c: C.blue, p: S.ease('6.96s', 16)},
    {t: 'the promise', c: C.violet, p: S.ease('9.60s', 16)},
    {t: 'the loop', c: C.violet, loop: true, p: S.ease('12.40s', 16)},
    {t: 'any ordered type', c: C.violet, p: S.ease('17.52s', 16)},
  ];
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: Math.min(1, t1 * 1.4), transform: `translateY(${(1 - t1) * 30}px)`}}>
        <div style={{...txt(118, 800, C.text), lineHeight: 1.05}}>In Order,</div>
        <div style={{...txt(118, 800, C.text), lineHeight: 1.05}}>Nothing Lost</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center', opacity: Math.min(1, t2 * 1.4), transform: `translateY(${(1 - t2) * 20}px)`, ...txt(46, 600, C.dim)}}>Proving a sort with <span style={{color: C.text}}>Creusot</span></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', opacity: Math.min(1, t3 * 1.4), ...txt(34, 500, C.dim), fontStyle: 'italic'}}>a verifier for Rust</div>
      {S.on('s1') ? <Drawer x={160} y={720} w={1600} tabs={tabs} slide={S.ease('s1', 22)} /> : null}
    </>
  );
};
