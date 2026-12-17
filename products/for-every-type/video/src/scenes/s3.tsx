// Scenes for section 3: What type does it have?
import React from 'react';
import {interpolateColors} from 'remotion';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {pattern} from '@remotion/effects/pattern';
import {C, H, rgba, useS} from '../kit';
import {Illus, Fx} from '../fx';
import {Term, Plate, Cap, L, tw, chx, ix, lerp, txt, clamp01, Span} from '../motifs';

/** Characters of `a` that differ from `b` roll over like counter wheels: a's glyph rises out, b's rises in. */
const Roll: React.FC<{x: number; y: number; a: string; b: string; p: number; s: number; o?: number; spans?: Span[]}> = ({x, y, a, b, p, s, o = 1, spans = []}) => {
  const A = [...a], B = [...b];
  const diff = (i: number) => A[i] !== B[i];
  const h = s * 0.9;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: tw(a, s), height: s * 1.3, opacity: o}}>
      <Term x={0} y={0} t={a} s={s} spans={[...spans, ...A.map((_, i) => diff(i) ? {a: i, b: i + 1, lift: p * h, o: 1 - p} : {a: i, b: i + 1})]} mask={i => (diff(i) ? clampR(i, s, p) : 1)} />
      <Term x={0} y={0} t={b} s={s} spans={B.map((_, i) => diff(i) ? {a: i, b: i + 1, lift: -(1 - p) * h, o: p} : {a: i, b: i + 1})} mask={i => (diff(i) ? 1 : 0)} />
    </div>
  );
};
const clampR = (_i: number, _s: number, p: number) => (p >= 1 ? 0 : 1);

// ---------------------------------------------------------------- F09: a tempting guess
export const F09: React.FC = () => {
  const S = useS();
  const G = 'λα : ∗. λx : α. x  :  ∗ → (α → α)';
  const R = 'λβ : ∗. λx : β. x  :  ∗ → (β → β)';
  const s = 54, x = 960 - tw(G, s) / 2, y = 400, y2 = 600;
  const col = ix(G, ':', 2);
  const inner = S.on('3.8s') ? S.ease('3.8s', 12) : 0;
  const gIn = S.on('7.1s') ? S.ease('7.1s', 14) : 0;
  const l1 = S.on('9.0s') ? Math.sin(Math.PI * S.lin('9.0s', 22)) : 0;
  const l2 = S.on('9.0s') ? Math.sin(Math.PI * S.lin('9.0s', 22, 18)) : 0;
  const drop = S.on('11.6s') ? S.ease('11.6s', 14) : 0;
  const roll = S.on('11.6s') ? S.ease('11.6s', 16, 14) : 0;
  const wire = S.on('22.1s') ? S.ease('22.1s', 18) : 0;
  const tint = S.on('23.3s') ? S.ease('23.3s', 14) * (1 - S.lin('25.6s', 10)) : 0;
  const red = S.on('25.2s') ? S.ease('25.2s', 10) : 0;
  const FX = x - 30, FW = Math.round(tw(G, s) + 60), FY = y - 10, FH = Math.round(s * 1.3 + 70);
  const c = (chx(x, s, col) - FX) / FW;
  const live = S.on('23.3s') && !S.on('25.95s');
  const aT = ix(G, 'α', 1);
  return (
    <>
      <H color={C.violet}>A tempting guess, and why it fails</H>
      {inner > 0 ? (
        <>
          <Plate x={960 - 260} y={230} w={520} h={90} o={inner} c={rgba(C.violet, 0.5)} />
          <Term x={960 - tw('λx : α. x : α → α', 40) / 2} y={249} t="λx : α. x : α → α" s={40} o={inner} />
          <Cap x={960 + 290} y={256} at="3.8s" s={26} c={C.dim}>the inner part</Cap>
        </>
      ) : null}
      {gIn > 0 ? (
        <Fx x={FX} y={FY} w={FW} h={FH} effects={live && tint > 0.01 ? [linearGradientTint({
          start: [lerp(0.1, c - 0.1, red), 0.5], end: [lerp(c, c + 0.2, red), 0.5],
          startColor: C.teal, endColor: interpolateColors(red, [0, 1], [C.paper, C.red]), amount: 0.9 * tint,
        })] : []}>
          <Term x={30} y={10} t={G} s={s} o={gIn} mask={i => clamp01((S.f - S.at('7.1s') - i * 0.6) / 3)}
            spans={[{a: col + 3, b: col + 6, glow: l1}, {a: col + 7, b: col + 14, glow: l2}]}
            wires={[{a: 1, b: [aT], c: C.teal, below: true, p: wire, sw: 4}]} />
          {wire > 0 ? (
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={FW} height={FH}>
              <path d={`M${chx(30, s, aT)},${10 + s * 1.3 + 2} Q${chx(30, s, aT) + 30},${10 + s * 1.3 + 30} ${lerp(chx(30, s, aT) + 30, chx(30, s, col) - 4, wire)},${10 + s * 1.3 + 30}`} fill="none" stroke={C.teal} strokeWidth={4} />
              {wire > 0.95 ? <line x1={chx(30, s, col) - 4} y1={10 + s * 1.3 + 18} x2={chx(30, s, col) - 4} y2={10 + s * 1.3 + 42} stroke={C.teal} strokeWidth={5} strokeLinecap="round" /> : null}
            </svg>
          ) : null}
        </Fx>
      ) : null}
      {gIn > 0 && !S.on('rename') ? <div style={{position: 'absolute', left: x + tw(G, s) + 30, top: y + 4, width: 50, height: 58, borderRadius: 10, opacity: gIn, background: rgba(C.amber, 0.18), border: `2.5px solid ${C.amber}`, ...txt(40, 800, C.amber), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div> : null}
      {drop > 0 ? <Roll x={x} y={lerp(y, y2, drop)} a={G} b={R} p={roll} s={s} o={drop} /> : null}
      {S.on('14.6s') ? <Term x={chx(x, s, 7) - s * 0.3} y={(y + y2) / 2} t="≡" s={s} o={S.lin('14.6s', 10)} spans={[{a: 0, b: 1, c: C.green}]} /> : null}
      {S.on('19.7s') ? <Term x={chx(x, s, col + 8) - s * 0.3} y={(y + y2) / 2} t="≢" s={s} o={S.lin('19.7s', 10)} spans={[{a: 0, b: 1, c: C.red}]} /> : null}
      <Cap x={x - 20} y={y2 + 100} at="14.6s" s={30} c={C.green}>same term</Cap>
      <Cap x={chx(x, s, col + 3)} y={y2 + 100} at="19.7s" s={30} c={C.red}>different type</Cap>
      <Cap x={x} y={y - 70} at="23.3s" s={32} c={C.teal} wt={700}>α bound</Cap>
      <Cap x={chx(x, s, col + 5)} y={y - 70} at="25.2s" s={32} c={C.red} wt={700}>α escaped</Cap>
      <Illus x={1620} y={150} at="11.6s" />
    </>
  );
};

// ---------------------------------------------------------------- F10: the Π binder
export const F10: React.FC = () => {
  const S = useS();
  const OLD = 'λα : ∗. λx : α. x : ∗ → α → α';
  const NEW = 'λα : ∗. λx : α. x : Πα : ∗. α → α';
  const REN = 'λβ : ∗. λx : β. x : Πβ : ∗. β → β';
  const s = 52, x = 960 - tw(NEW, s) / 2, y = 400, y2 = 560;
  const off = S.ease(0, 16, 10);
  const pi = S.on('3.3s') ? S.ease('3.3s', 14) : 0;
  const pw = S.on('3.3s') ? S.ease('3.3s', 18, 10) : 0;
  const head = 'λα : ∗. λx : α. x : ';
  const nh = [...head].length;
  const iP = ix(NEW, 'Πα') + 1, t1 = ix(NEW, 'α', 3), t2 = ix(NEW, 'α', 4);
  const join = S.on('13.4s') ? S.ease('13.4s', 16) : 0;
  const pour = S.on('14.5s') ? S.ease('14.5s', 14) : 0;
  const drop = S.on('14.5s') ? S.ease('14.5s', 16, 8) : 0;
  const roll = S.on('14.5s') ? S.ease('14.5s', 14, 16) : 0;
  const gx = 960, gy = 258;
  const targets = [1, ix(NEW, 'α', 1), iP, t1, t2];
  const D = 'D : Πα : ∗. (α → α) → α → α';
  const O = '∘ : Πα, β, γ : ∗. (α → β) → (β → γ) → α → γ';
  const os = 40, ox = 960 - tw(O, os) / 2;
  const occ = (t: string, ch: string, from: number) => [...t].map((c, i) => (c === ch && i > from ? i : -1)).filter(i => i >= 0);
  const oStar = ix(O, '∗');
  const dW = S.on('17.3s') ? S.ease('17.3s', 18, 8) : 0;
  const oA = S.on('25.7s') ? S.ease('25.7s', 12) : 0, oB = S.on('26.4s') ? S.ease('26.4s', 12) : 0, oG = S.on('27.1s') ? S.ease('27.1s', 10) : 0;
  const treeO = 1 - (S.on('17.3s') ? S.lin('17.3s', 12) : 0);
  const dFade = 1 - (S.on('24.3s') ? 0.75 * S.lin('24.3s', 12) : 0);
  return (
    <>
      <H color={C.teal}>The Π binder</H>
      {/* the guess's ∗ → slides off, Π drops on */}
      <Term x={x} y={y} t={head} s={s} wires={[{a: 1, b: [ix(NEW, 'α', 1)], c: C.teal, below: true, sw: 4, p: 1 - join}]} />
      {off < 1 ? <Term x={x + tw(head + 'Πα : ∗. ', s) - tw('∗ → ', s)} y={y - off * 90} t="∗ →" s={s} o={1 - off} /> : null}
      <Term x={x + tw(head + 'Πα : ∗. ', s)} y={y} t="α → α" s={s} />
      {pi > 0 ? (
        <Term x={x + tw(head, s)} y={y - (1 - pi) * 80} t="Πα : ∗. α → α" s={s} o={pi} mask={i => (i < 8 ? 1 : 0)}
          wires={[{a: 1, b: [t1 - nh, t2 - nh], c: C.teal, below: true, sw: 4, p: pw * (1 - join)}]} />
      ) : null}
      <Cap x={x + tw(head, s) - 60} y={y + 110} w={700} at="7.6s" out="13.4s" s={30} c={C.teal}>for every type α, a function from α to α</Cap>
      {/* the sprue tree */}
      {join > 0 && treeO > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: treeO}} width={10} height={10}>
          <polygon points={`${gx - 34},${gy - 34} ${gx + 34},${gy - 34} ${gx + 10},${gy} ${gx - 10},${gy}`} fill={rgba(C.teal, 0.2)} stroke={C.teal} strokeWidth={4} opacity={join} />
          {targets.map((ti, k) => {
            const tx = chx(x, s, ti), ty = y - 4;
            const L0 = Math.hypot(tx - gx, ty - gy) * 1.2;
            return (
              <g key={k}>
                <path d={`M${gx},${gy} C${gx},${gy + 70} ${tx},${ty - 80} ${tx},${ty}`} fill="none" stroke={C.teal} strokeWidth={4} opacity={0.8} strokeDasharray={`${L0} ${L0}`} strokeDashoffset={L0 * (1 - join)} />
                {pour > 0 ? <path d={`M${gx},${gy} C${gx},${gy + 70} ${tx},${ty - 80} ${tx},${ty}`} fill="none" stroke={C.violet} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${L0} ${L0}`} strokeDashoffset={L0 * (1 - pour)} opacity={1 - (S.on('16.5s') ? S.lin('16.5s', 10) : 0)} /> : null}
              </g>
            );
          })}
        </svg>
      ) : null}
      {pour > 0 && pour < 1 ? <L x={gx - 16} y={gy - 90 + pour * 40} s={44} c={C.violet} mono wt={700} o={1 - pour}>β</L> : null}
      <Cap x={gx + 50} y={gy - 40} at="13.4s" out="16.5s" s={26} c={C.dim}>one pour fills every α</Cap>
      {drop > 0 ? <Roll x={x} y={lerp(y, y2, drop)} a={NEW} b={REN} p={roll} s={s} o={drop} /> : null}
      {S.on('16.5s') ? <Term x={960 - 0.3 * 56} y={(y + s * 1.3 + y2) / 2 - 0.65 * 56} t="≡" s={56} o={S.lin('16.5s', 10)} spans={[{a: 0, b: 1, c: C.green}]} /> : null}
      {/* more Π-types */}
      {S.on('17.3s') ? (
        <Term x={960 - tw(D, 44) / 2} y={720 + (1 - S.ease('17.3s', 14)) * 40} t={D} s={44} o={S.lin('17.3s', 12)}
          wires={[{a: ix(D, 'α'), b: occ(D, 'α', ix(D, 'α')), c: C.teal, below: true, p: dW, sw: 3, o: 0.95 * dFade}]} />
      ) : null}
      {S.on('24.3s') ? (
        <Term x={ox} y={850 + (1 - S.ease('24.3s', 14)) * 40} t={O} s={os} o={S.lin('24.3s', 12)}
          wires={[
            {a: ix(O, 'α'), b: occ(O, 'α', oStar), c: C.teal, below: true, p: oA, sw: 3, h: 18, o: 0.95 - 0.7 * oB},
            {a: ix(O, 'β'), b: occ(O, 'β', oStar), c: '#8be6d8', below: true, p: oB, sw: 3, h: 38, o: 0.95 - 0.7 * oG},
            {a: ix(O, 'γ'), b: occ(O, 'γ', oStar), c: '#1fa898', below: true, p: oG, sw: 3.5, h: 58},
          ]} />
      ) : null}
      <Illus x={1620} y={150} at="13.4s" />
      {void OLD}
    </>
  );
};

// ---------------------------------------------------------------- F11: why "Π"?
const TILE = 'λx : · . x ,', TS = 40, TP = 330, TH = 96;
const TileFace: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 0, width: TP, height: TH}}>
    <div style={{position: 'absolute', left: 8, top: 8, width: TP - 16, height: TH - 16, borderRadius: 14, background: '#262b35', border: `2.5px solid ${rgba(C.teal, 0.7)}`}} />
    <Term x={(TP - tw(TILE, TS)) / 2} y={(TH - TS * 1.3) / 2} t={TILE} s={TS} spans={[{a: 5, b: 6, c: C.violet}]} />
  </div>
);
export const F11: React.FC = () => {
  const S = useS();
  const T = 'Πα : ∗. α → α';
  const up = S.on('2.1s') ? S.ease('2.1s', 18) : 0;
  const s = lerp(96, 60, up);
  const ty = lerp(420, 240, up);
  const SX = 220, SY = 440, W = 1920 - SX;
  const grow = S.on('4.2s') ? S.ease('4.2s', 24) : 0;
  const scroll = S.on('4.2s') ? lerp(0, TP * 1.0, clamp01((S.f - S.at('4.2s')) / (S.at('11.8s') - S.at('4.2s')))) : 0;
  const sc = S.on('4.2s') ? scroll : 0;
  const live = S.on('4.2s') && !S.on('11.8s');
  const strip = S.on('2.1s') ? S.lin('2.1s', 10, 8) : 0;
  const labels = [{k: '8.7s', t: 'nat', n: 1}, {k: '10.2s', t: 'bool', n: 2}, {k: '11.5s', t: 'nat → bool', n: 3}];
  const big = S.on('14.2s') ? S.ease('14.2s', 16) : 0;
  const sig = S.on('16.5s') ? S.ease('16.5s', 18) : 0;
  const over = S.on('19.3s') ? S.ease('19.3s', 18) : 0;
  const n = Math.ceil(W / TP) + 2;
  return (
    <>
      <H color={C.teal}>Why “Π”?</H>
      <Term x={960 - tw(T, s) / 2} y={ty} t={T} s={s} />
      {/* the endless tuple */}
      {strip > 0 ? (
        <>
          <L x={SX - 50} y={SY - 6} s={90} c={C.dim} o={strip} mono wt={400}>(</L>
          {live ? (
            <Fx x={SX} y={SY} w={W} h={TH} style={{opacity: strip, WebkitMaskImage: `linear-gradient(90deg, #000 0, #000 ${lerp(TP, 1450, grow)}px, transparent ${lerp(TP + 1, 1700, grow)}px)`}}
              effects={[pattern({scale: 1, cropRight: W - TP, offsetU: sc / W})]}>
              <TileFace />
            </Fx>
          ) : (
            <div style={{position: 'absolute', left: SX, top: SY, width: W, height: TH, overflow: 'hidden', opacity: strip, WebkitMaskImage: S.on('4.2s') ? 'linear-gradient(90deg, #000 0, #000 1450px, transparent 1700px)' : undefined}}>
              {!S.on('4.2s') ? <TileFace /> : Array.from({length: n}, (_, k) => <div key={k} style={{position: 'absolute', left: k * TP - sc, top: 0}}><TileFace /></div>)}
            </div>
          )}
        </>
      ) : null}
      {labels.map(l => S.on(l.k) ? (
        <div key={l.t} style={{position: 'absolute', left: SX + l.n * TP - sc + TP / 2 - 150 + (l.n === 0 ? 0 : 0), top: SY - 66, width: 300, textAlign: 'center', opacity: S.lin(l.k, 10)}}>
          <Term x={150 - tw(l.t, 32) / 2} y={0} t={l.t} s={32} />
        </div>
      ) : null)}
      {S.on('11.5s') ? <L x={SX + 4 * TP - sc + TP / 2 - 20} y={SY - 70} s={40} c={C.dim} o={S.lin('11.5s', 10, 6)}>…</L> : null}
      <Cap x={SX} y={SY + TH + 20} at="4.2s" out="19.3s" s={28} c={C.dim}>one component for every type</Cap>
      {/* Π beside Σ */}
      {big > 0 ? (
        <>
          <div style={{position: 'absolute', left: lerp(760, SX - 200, over), top: lerp(660, SY - 40, over), width: 150, textAlign: 'center', opacity: big, ...txt(lerp(170, 140, over), 500, C.teal, true), lineHeight: 1}}>Π</div>
          <L x={lerp(760, SX - 200, over)} y={lerp(850, SY + 120, over)} w={150} center s={30} c={C.teal} o={big * (1 - over)}>product</L>
          <div style={{position: 'absolute', left: 1010 + sig * 300, top: 660, width: 150, textAlign: 'center', opacity: big * (1 - 0.6 * sig) * (1 - sig), ...txt(170, 500, C.amber, true), lineHeight: 1}}>Σ</div>
          <L x={1010 + sig * 300} y={850} w={150} center s={30} c={C.amber} o={big * (1 - sig)}>sum</L>
        </>
      ) : null}
      {over > 0 ? <div style={{position: 'absolute', left: SX - 10, top: SY - 84, width: (1880 - SX) * over, height: 6, borderRadius: 3, background: C.teal, opacity: 0.8}} /> : null}
      <Cap x={SX} y={SY + TH + 30} at="19.3s" s={40} c={C.teal} wt={700}>Π-types: product types</Cap>
      <Illus x={1620} y={150} at="2.1s" />
    </>
  );
};
