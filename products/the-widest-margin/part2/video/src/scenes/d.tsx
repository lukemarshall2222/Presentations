// Chapter 4: combining kernels.
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {Fx, Illus, Lbl, Txt, lerp, clamp01, KA, KB, KAB, KA_X, KB_X, ETA, dot, mixRgb, rgbHex, hueOf} from './_shared';

// ---------------------------------------------------------------- S0401 Sums and products
const CELL = 58, N5 = 5, MW = CELL * N5;
const MY = 400, XL = 130, XR = 1920 - 130 - MW, XC = 960 - MW / 2;
const EX = [2, 3];
const SUP = ['¹', '²', '³', '⁴', '⁵'];
const JA = [...KA_X[EX[0]], ...KB_X[EX[0]]], JB = [...KA_X[EX[1]], ...KB_X[EX[1]]];
if (dot(JA, JB) !== KAB[EX[0]][EX[1]]) throw new Error('joined features');
const Mat: React.FC<{M: number[][]; x: number; y: number; c: string; o?: number; hl?: boolean; to?: number}> = ({M, x, y, c, o = 1, hl, to = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: MW, height: MW, opacity: o, color: C.text}}>
    {M.map((row, i) => row.map((v, j) => {
      const lit = hl && i === EX[0] && j === EX[1];
      return <div key={`${i}${j}`} style={{position: 'absolute', left: j * CELL, top: i * CELL, width: CELL - 4, height: CELL - 4, borderRadius: 7, background: lit ? rgba(C.gold, 0.45) : rgba(c, 0.08 + 0.05 * v),
        border: lit ? `3px solid ${C.gold}` : 'none', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, color: C.text}}><span style={{opacity: to}}>{v}</span></div>;
    }))}
  </div>
);
const Wave: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <svg width={140} height={60} style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <path d={Array.from({length: 61}, (_, i) => `${i ? 'L' : 'M'}${i * 2.3},${30 - Math.sin(i * 0.55) * 22 * Math.sin((i / 60) * Math.PI)}`).join('')} fill="none" stroke={C.teal} strokeWidth={4} />
  </svg>
);
const Lips: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <svg width={140} height={60} style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <path d="M10,30 C40,4 58,14 70,20 C82,14 100,4 130,30 C100,56 40,56 10,30 Z" fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={4} />
    <line x1={14} y1={30} x2={126} y2={30} stroke={C.violet} strokeWidth={3} />
  </svg>
);
const Vec: React.FC<{v: number[]; c: string; x: number; y: number}> = ({v, c, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 6, color: C.text}}>
    {v.map((t, i) => <div key={i} style={{width: 62, height: 56, borderRadius: 8, background: rgba(c, 0.25), border: `2.5px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, color: C.text}}>{t}</div>)}
  </div>
);
export const S0401: React.FC = () => {
  const S = useS();
  const mv = S.ease('concat', 34, 4);
  const sum = S.on('concat', 30);
  const vc = S.ease('concat', 30, 60);
  return (
    <>
      <H color={C.red}>Sums and products</H>
      <In at="sum" d={8} x={100} y={258} from="fade">
        <div style={{display: 'flex', gap: 18, alignItems: 'center', color: C.text}}>
          <T s={28} c={C.dim}>if K₁ and K₂ are valid, so are</T>
          <Chip color={C.gold} size={28} mono>c·K₁, c &gt; 0</Chip><Chip color={C.gold} size={28} mono>K₁ + K₂</Chip><Chip color={C.gold} size={28} mono>K₁ · K₂</Chip>
        </div>
      </In>
      <In at="sum" d={60} x={0} y={0} from="fade">
        <Mat M={KA} x={XL} y={MY} c={C.teal} o={1 - 0.55 * mv} />
        <Mat M={KB} x={XR} y={MY} c={C.violet} o={1 - 0.55 * mv} />
        <Txt x={XL + MW / 2} y={MY - 50} center width={300} s={30} c={C.teal} mono>K_A</Txt>
        <Txt x={XR + MW / 2} y={MY - 50} center width={300} s={30} c={C.violet} mono>K_B</Txt>
        <Txt x={960} y={MY + MW / 2 - 40} center width={200} s={64} c={C.gold} o={1 - mv}>+</Txt>
      </In>
      {S.on('concat') ? <>
        <Mat M={sum ? KAB : KA} x={lerp(XL, XC, mv)} y={MY} c={sum ? C.gold : C.teal} o={sum ? 1 : 0.8} hl={S.on('concat', 90)} to={sum ? S.lin('concat', 8, 30) : 1 - S.lin('concat', 6)} />
        {!sum ? <Mat M={KB} x={lerp(XR, XC, mv)} y={MY} c={C.violet} o={0.8} to={1 - S.lin('concat', 6)} /> : null}
        <Txt x={960} y={MY - 50} center width={500} s={30} c={C.gold} mono o={S.lin('concat', 10, 30)}>K = K_A + K_B</Txt>
      </> : null}
      <Illus at="sum" d={60} x={XR + MW - 150} y={MY + MW + 134} />
      {/* features of two examples, joined end to end */}
      {S.on('concat', 50) ? <div style={{opacity: S.lin('concat', 12, 50)}}>
        <Vec v={KA_X[EX[0]]} c={C.teal} x={lerp(560, 700, vc)} y={790} />
        <Vec v={KB_X[EX[0]]} c={C.violet} x={lerp(1110, 700 + 2 * 68, vc)} y={790} />
        <Txt x={lerp(560, 700, vc) - 150} y={800} s={26} c={C.dim} mono>{`x${SUP[EX[0]]}`}</Txt>
      </div> : null}
      <Lbl at="concat" d={90} x={1000} y={790} s={28} mono c={C.text}>{`· (${JB.join(', ')}) = ${dot(JA, JB)}`}</Lbl>
      <Lbl at="concat" d={90} x={1000} y={834} s={24} c={C.dim}>{`x${SUP[EX[1]]}, joined the same way`}</Lbl>
      <Lbl at="concat" d={110} x={960} y={894} s={28} c={C.gold} center>a sum of kernels = a dot product of the joined features</Lbl>
      <Wave x={XL + MW / 2 - 70} y={MY + MW + 20} o={S.lin('sources', 12)} />
      <Lips x={XR + MW / 2 - 70} y={MY + MW + 20} o={S.lin('sources', 12, 10)} />
      <Lbl at="sources" d={6} x={XL + MW / 2} y={MY + MW + 84} s={24} c={C.teal} center>sound</Lbl>
      <Lbl at="sources" d={16} x={XR + MW / 2} y={MY + MW + 84} s={24} c={C.violet} center>video of the lips</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Learning the weights (hue)
const KN = ['polynomial', 'Gaussian', 'string'], KC = [C.blue, C.red, C.green];
const FINAL = [ETA.poly, ETA.gauss, ETA.string];
const BASE = mixRgb(KC, FINAL), BASE_H = hueOf(BASE);
const etaAt = (t: number) => {
  // equal weights, wandering toward the learned ones (illustration)
  const raw = [0, 1, 2].map(i => Math.max(0, lerp(1 / 3, FINAL[i], t) + (1 - t) * 0.22 * Math.sin(t * 9 + i * 2.1) * (t > 0 ? 1 : 0)));
  const s = raw.reduce((a, b) => a + b, 0);
  return raw.map(v => v / s);
};
const wrap = (d: number) => ((d + 540) % 360) - 180;
// a gate: the mix depends on where x is
const GATE = (x: number, y: number) => { const z = [1.6 * x - 0.4 * y, -1.2 * x + 0.9 * y + 0.3, 1.5 * y - 0.5]; const e = z.map(Math.exp); const s = e.reduce((a, b) => a + b, 0); return e.map(v => v / s); };
export const S0402: React.FC = () => {
  const S = useS();
  const t = S.ease('learn', 150, 20);
  const eta = etaAt(t);
  const deg = wrap(hueOf(mixRgb(KC, eta)) - BASE_H);
  const loc = S.ease('local', 30, 10);
  const SW = 430, SX = 1100, SY = 330;
  return (
    <>
      <H color={C.red}>Learning the weights</H>
      {KN.map((n, i) => (
        <In key={i} at="avg" d={i * 8} x={130} y={330 + i * 175} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 30, color: C.text, opacity: 1 - 0.7 * clamp01((0.06 - eta[i]) / 0.06) * (t > 0.9 ? 1 : 0)}}>
            <div style={{width: 120, height: 120, borderRadius: 18, background: KC[i], boxShadow: '0 10px 26px rgba(0,0,0,0.4)'}} />
            <div>
              <T s={30} w={700}>{n}</T>
              <div style={{position: 'relative', width: 420, height: 20, borderRadius: 10, background: C.panel2, marginTop: 14}}>
                <div style={{width: `${eta[i] * 100}%`, height: '100%', borderRadius: 10, background: KC[i]}} />
              </div>
              <T s={26} mono c={C.dim} style={{marginTop: 8}}>{`η = ${eta[i].toFixed(2)}`}</T>
            </div>
          </div>
        </In>
      ))}
      {/* the mixed swatch: its hue swings as the weights move (the video's only hue rotation) */}
      <In at="avg" d={30} x={SX} y={SY} from="pop">
        <Fx w={SW} h={SW} effects={!S.on('local', 10) && Math.abs(deg) > 0.2 ? [hue({degrees: deg})] : []} style={{opacity: 1 - loc}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: rgbHex(BASE)}} />
        </Fx>
        {S.on('local') ? <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SW, borderRadius: 26, overflow: 'hidden', opacity: loc, display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)'}}>
          {Array.from({length: 196}, (_, k) => { const i = k % 14, j = Math.floor(k / 14); return <div key={k} style={{background: rgbHex(mixRgb(KC, GATE(-1 + (2 * i) / 13, 1 - (2 * j) / 13)))}} />; })}
        </div> : null}
      </In>
      <Lbl at="avg" d={36} x={SX + SW / 2} y={SY - 58} s={32} mono c={C.text} center>K = Σ ηᵢ Kᵢ</Lbl>
      <Lbl at="learn" d={40} x={SX - 20} y={SY + SW + 20} s={24} c={C.dim}>ηᵢ ≥ 0, learned with the α's: multiple kernel learning</Lbl>
      <Lbl at="learn" d={120} x={SX - 20} y={SY + SW + 56} s={24} c={C.dim} out="local">Σ ηᵢ = 1: convex;  otherwise conic</Lbl>
      <Lbl at="local" d={30} x={SX - 20} y={SY + SW + 56} s={24} c={C.gold}>ηᵢ(x): a gate, a different mix in each region</Lbl>
      <Illus at="learn" x={SX + SW + 24} y={SY} />
    </>
  );
};
