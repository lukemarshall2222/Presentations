// Scenes for section 1: What to carry in
import React from 'react';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Padlock, Mark} from '../verus';
import {CornerMap, Lbl, txt, mono, lineY, lerp, clamp01} from '../motifs';

type K = string | number;
/** A refresher tile: a soft panel with its colour chip and title. */
const Tile: React.FC<{x: number; y: number; w: number; h: number; c: string; at: K; title: string; children?: React.ReactNode}> = ({x, y, w, h, c, at, title, children}) => (
  <In at={at} x={x} y={y} w={w} h={h}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(c, 0.06), border: `2px solid ${rgba(c, 0.45)}`}} />
    <div style={{position: 'absolute', left: 24, top: 22, width: 24, height: 24, borderRadius: 6, background: c}} />
    <div style={{position: 'absolute', left: 64, top: 14, ...txt(32, 800, C.text)}}>{title}</div>
    {children}
  </In>
);

/** A mode chip that can take a tick and hollow out. */
const MChip: React.FC<{c: string; t: string; tick: number; hollow: number}> = ({c, t, tick, hollow}) => (
  <div style={{position: 'relative', display: 'inline-block', padding: '8px 22px', borderRadius: 999, border: `3px solid ${c}`, background: rgba(c, 0.85 * (1 - hollow)), ...mono(30, hollow > 0.5 ? c : C.bg, 700)}}>
    {t}
    {tick > 0 ? <svg width={36} height={36} style={{position: 'absolute', right: -14, top: -30}}><path d="M6,19 L15,28 L31,8" fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="50" strokeDashoffset={50 * (1 - tick)} /></svg> : null}
  </div>
);

// ---------------------------------------------------------------- F03 What to carry in
/** S1-1: four refresher tiles: two-way contract arrows; mode chips that tick and hollow; an assert sliding
    past an assume; a dot hopping off the u64 segment to -2. */
export const F03: React.FC = () => {
  const S = useS();
  // tile 1 geometry
  const T1 = {x: 100, y: 250, w: 1720, h: 310};
  const card = {x: 690, y: 372, s: 26};
  const reqY = lineY(card.y, card.s, 2) + card.s * 0.72, ensY = lineY(card.y, card.s, 3) + card.s * 0.72;
  const tick = S.ease('23.0s', 12), hollow = S.ease('23.8s', 14);
  // tile 3
  const slide = S.ease('30.9s', 24);
  // tile 4: number line
  const NX = 1260 + 60, U = 50, NY = 590 + 150;
  const X = (v: number) => NX + (v + 3) * U;
  const hop0 = S.at('39.7s'), hp = clamp01((S.f - hop0) / 30);
  const pos = 3 - Math.min(5, hp * 5);
  const fr = (hp * 5) % 1;
  const dotY = S.on('39.7s') && hp < 1 ? -Math.sin(fr * Math.PI) * 26 : 0;
  return (
    <>
      <H color={C.violet}>What to carry in</H>
      <CornerMap stage={0} tiles={[1, 1, 0, 0]} />

      <Tile x={T1.x} y={T1.y} w={T1.w} h={T1.h} c={C.violet} at="s1" title="A contract is checked at both ends" />
      <In at="s1" d={6} x={160} y={364} w={240} h={150}><div style={{position: 'absolute', inset: 0, borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`}} /><Lbl x={0} y={52} s={32} width={240} center>caller</Lbl></In>
      <In at="s1" d={6} x={1520} y={364} w={240} h={150}><div style={{position: 'absolute', inset: 0, borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`}} /><Lbl x={0} y={52} s={32} width={240} center>body</Lbl></In>
      <CodeCard x={card.x} y={card.y} w={520} s={card.s} at="s1" d={4} gut lines={[{t: 'fn double(x: u64) -> (r: u64)', m: 'e'}, {t: '    requires x < 1000,', m: 's'}, {t: '    ensures r == 2 * x,', m: 's'}]} />
      <Svg>
        <Arrow x1={400} y1={reqY} x2={card.x - 6} y2={reqY} at="4.1s" color={C.gold} w={5} dur={12} />
        <Arrow x1={card.x + 526} y1={reqY} x2={1514} y2={reqY} at="4.1s" d={14} color={C.gold} w={5} dur={12} />
        <Arrow x1={1514} y1={ensY} x2={card.x + 526} y2={ensY} at="8.6s" color={C.teal} w={5} dur={12} />
        <Arrow x1={card.x - 6} y1={ensY} x2={400} y2={ensY} at="8.6s" d={14} color={C.teal} w={5} dur={12} />
      </Svg>
      <In at="4.1s" x={420} y={reqY - 44} w={260} from="fade"><span style={txt(26, 700, C.gold)}>must show</span></In>
      <In at="4.1s" d={14} x={1236} y={reqY - 44} w={280} from="fade"><span style={txt(26, 700, C.gold)}>may assume</span></In>
      <In at="8.6s" x={1236} y={ensY + 8} w={280} from="fade"><span style={txt(26, 700, C.teal)}>must show</span></In>
      <In at="8.6s" d={14} x={420} y={ensY + 8} w={260} from="fade"><span style={txt(26, 700, C.teal)}>gets</span></In>

      <Tile x={100} y={590} w={560} h={240} c={C.teal} at="s2" title="Three modes" />
      {[{t: 'spec', c: M.sp, at: '15.4s', s: "what's true"}, {t: 'proof', c: M.pf, at: '17.5s', s: 'why'}, {t: 'exec', c: M.ex, at: '19.1s', s: 'does the work'}].map((m, i) => (
        <In key={m.t} at={m.at} x={128 + i * 178} y={680} w={170} from="pop">
          <MChip c={m.c} t={m.t} tick={i < 2 ? tick : 0} hollow={i < 2 ? hollow : 0} />
          <div style={{marginTop: 14, ...txt(24, 600, C.dim)}}>{m.s}</div>
        </In>
      ))}
      <In at="23.8s" x={128} y={790} w={520} from="fade"><span style={txt(24, 600, C.teal)}>spec + proof: checked, then erased</span></In>

      <Tile x={680} y={590} w={560} h={240} c={M.tr} at="s3" title="assume is not checked" />
      <In at="27.9s" x={712} y={692} w={420} from="left">
        <div style={{padding: '6px 14px', borderRadius: 10, background: rgba(M.tr, 0.16), border: `2px solid ${M.tr}`, ...mono(28, M.tr, 700)}}>assume(false);</div>
      </In>
      {S.on('27.9s') ? <div style={{position: 'absolute', left: 1000, top: 690}}><Padlock x={0} y={0} s={40} /></div> : null}
      {S.on('30.9s') ? (
        <div style={{position: 'absolute', left: 726, top: lerp(650, 760, slide), opacity: Math.min(1, slide * 3), ...mono(28, C.text, 600)}}>
          <span style={{color: C.teal, fontWeight: 700}}>assert</span>(2 + 2 == 5);
        </div>
      ) : null}
      <Mark x={1140} y={750} kind="ok" s={46} at="30.9s" d={24} />

      <Tile x={1260} y={590} w={560} h={240} c={M.ex} at="s4" title="Spec arithmetic is mathematics" />
      {S.on('s4') ? (
        <>
          <Svg style={{opacity: S.lin('s4', 12)}}>
            <line x1={X(-3) - 20} y1={NY} x2={X(6) + 20} y2={NY} stroke={M.sp} strokeWidth={3} />
            <line x1={X(0)} y1={NY} x2={X(6) + 20} y2={NY} stroke={M.ex} strokeWidth={12} strokeLinecap="round" />
            {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(v => <line key={v} x1={X(v)} y1={NY - 10} x2={X(v)} y2={NY + 10} stroke={C.dim} strokeWidth={2} />)}
            {[-2, 0, 3, 5].map(v => <text key={v} x={X(v)} y={NY + 40} fill={C.dim} fontFamily="JetBrains Mono" fontSize={24} textAnchor="middle">{v}</text>)}
            <text x={X(-3) - 20} y={NY - 22} fill={M.sp} fontFamily="JetBrains Mono" fontSize={24} fontWeight={700}>int</text>
            <text x={X(4)} y={NY - 22} fill={M.ex} fontFamily="JetBrains Mono" fontSize={24} fontWeight={700}>u64</text>
            <circle cx={X(pos)} cy={NY + dotY} r={11} fill={M.sp} stroke={C.bg} strokeWidth={2} />
          </Svg>
          <In at="39.7s" d={30} x={1290} y={790} w={520} from="fade"><span style={mono(24, M.sp, 700)}>a == 3, b == 5: a - b == -2</span></In>
        </>
      ) : null}
    </>
  );
};
