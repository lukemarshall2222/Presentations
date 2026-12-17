// Scenes for section 7: Computing in λ2
import React from 'react';
import {C, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Term, Plate, TCard, Badge, Cap, L, Mark, tw, chx, ix, lerp, txt, clamp01} from '../motifs';

// ---------------------------------------------------------------- F21: two kinds of β
const Slab: React.FC<{x: number; y: number; holes: string[]; fill: number; filler: string; c: string; o?: number}> = ({x, y, holes, fill, filler, c, o = 1}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: 420, height: 90, opacity: o, borderRadius: 16, background: 'linear-gradient(180deg, #30343c, #24272e)', border: `2.5px solid #4a505c`}}>
    <L x={20} y={22} s={36} c={C.paper} mono wt={700}>M</L>
    {holes.map((h, i) => (
      <div key={i} style={{position: 'absolute', left: 110 + i * 150, top: 14, width: 120, height: 60, borderRadius: 12, background: fill > 0 ? rgba(c, 0.25 * fill) : '#0f1115', border: `2.5px dashed ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, fill > 0.5 ? c : rgba(c, 0.8), true)}}>{fill > 0.5 ? filler : h}</div>
    ))}
  </div>
) : null;

export const F21: React.FC = () => {
  const S = useS();
  const split = S.on('2.3s') ? S.ease('2.3s', 18) : 0;
  const FY = 240, MID = 620, FB = 1000;
  const up = S.ease(0, 14);
  const nWait = S.on('5.1s') ? S.ease('5.1s', 12) : 0, nFlow = S.on('6.6s') ? S.ease('6.6s', 18) : 0;
  const low = S.on('type') ? S.ease('type', 14) : 0;
  const bWait = S.on('10.2s') ? S.ease('10.2s', 12) : 0, bFlow = S.on('11.5s') ? S.ease('11.5s', 18) : 0;
  const ex = S.on('13.7s') ? S.ease('13.7s', 14) : 0;
  const E = '(λα : ∗. λx : α. x) nat →β λx : nat. x', es = 40, ex0 = 960 - tw(E, es) / 2;
  const aE = ix(E, 'α', 1);
  return (
    <>
      <H color={C.amber}>Two kinds of β</H>
      {/* the flask */}
      <div style={{position: 'absolute', left: 140, top: FY, width: 1640, height: FB - FY, borderRadius: 24, border: `3px solid #4a505c`, background: 'rgba(255,255,255,0.02)', opacity: up}} />
      <div style={{position: 'absolute', left: 140, top: MID - 2, width: 1640 * split, height: 5, background: '#6a7180'}} />
      <L x={170} y={FY + 14} s={26} c={C.dim} o={split}>TERMS</L>
      <L x={170} y={MID + 14} s={26} c={C.teal} o={split}>TYPES</L>
      {/* upper: the term flows into the holes */}
      <Term x={420} y={FY + 30} t="(λx : σ. M)N →β M[x := N]" s={42} o={up} />
      <Slab x={420} y={FY + 120} holes={['x', 'x']} fill={nFlow} filler="N" c={C.paper} o={S.on('5.1s') ? S.lin('5.1s', 10) : 0} />
      {nWait > 0 && nFlow < 1 ? <div style={{position: 'absolute', left: lerp(300, 560 + nFlow * 150, nFlow), top: lerp(FY + 140, FY + 134, nFlow), opacity: 1 - nFlow * 0.8, padding: '8px 20px', borderRadius: 12, background: '#2d3139', border: `2.5px solid ${C.paper}`, ...txt(32, 700, C.paper, true)}}>N</div> : null}
      <Cap x={880} y={FY + 146} at="6.6s" s={28} c={C.paper}>a term flows into the holes</Cap>
      {/* lower: the type flows into the holes */}
      <Term x={420} y={MID + 60} t="(λα : ∗. M)B →β M[α := B]" s={42} o={low} />
      <Slab x={420} y={MID + 150} holes={['α', 'α']} fill={bFlow} filler="B" c={C.teal} o={bWait} />
      {bWait > 0 && bFlow < 1 ? (
        <>
          <svg style={{position: 'absolute', left: 250, top: MID + 140, overflow: 'visible'}} width={10} height={10}><polygon points="0,0 90,0 60,40 30,40" fill={rgba(C.teal, 0.2)} stroke={C.teal} strokeWidth={3} opacity={bWait} /></svg>
          <div style={{position: 'absolute', left: lerp(270, 560 + bFlow * 150, bFlow), top: lerp(MID + 90, MID + 164, bFlow), opacity: 1 - bFlow * 0.8, padding: '8px 20px', borderRadius: 12, background: rgba(C.violet, 0.2), border: `2.5px solid ${C.violet}`, ...txt(32, 700, C.violet, true)}}>B</div>
        </>
      ) : null}
      <Cap x={880} y={MID + 176} at="11.5s" s={28} c={C.teal}>a type flows into the holes</Cap>
      {/* the example straddles the line */}
      {ex > 0 ? (
        <>
          <Plate x={ex0 - 24} y={MID - 34} w={tw(E, es) + 48} h={es * 1.3 + 16} c={C.line} fill="#1b1e24" o={ex} />
          <Term x={ex0} y={MID - 26} t={E} s={es} o={ex} spans={[{a: aE, b: aE + 1, glow: S.on('14.6s') ? 1 : 0}]} />
          {S.on('14.6s') ? <div style={{position: 'absolute', left: chx(ex0, es, aE) - 28, top: MID - 30, width: 56, height: 60, borderRadius: 30, border: `3px dashed ${C.teal}`, opacity: S.lin('14.6s', 8)}} /> : null}
          <Cap x={chx(ex0, es, aE) - 60} y={MID - 84} at="14.6s" s={26} c={C.teal}>the hole sits in the annotation</Cap>
        </>
      ) : null}
      {/* renaming, at both levels */}
      {S.on('17.4s') ? <Term x={1000} y={MID + 290} t="Πα : ∗. α → α ≡ Πβ : ∗. β → β" s={34} o={S.lin('17.4s', 12)} /> : null}
      {S.on('19.0s') ? <Term x={1240} y={FY + 140} t="λx : σ. x ≡ λy : σ. y" s={34} o={S.lin('19.0s', 12)} /> : null}
      <Cap x={1000} y={MID + 244} at="17.4s" s={26} c={C.dim}>bound type variables rename too</Cap>
      <Illus x={1620} y={150} at="2.3s" />
    </>
  );
};

// ---------------------------------------------------------------- F22: the chain
export const F22: React.FC = () => {
  const S = useS();
  const s = 36, X = 240;
  const lines = [
    {t: 'D nat suc two', c: '', k: '0.5s'},
    {t: '→β (λf : nat → nat. λx : nat. f(fx)) suc two', c: 'a type goes in', k: '5.4s'},
    {t: '→β (λx : nat. suc(suc x)) two', c: 'a function goes in', k: '7.0s'},
    {t: '→β suc(suc two)', c: 'a number goes in', k: '8.2s'},
  ];
  const ly = (i: number) => 400 + i * 110;
  const cards = [{t: 'nat', k: '1.8s', c: C.violet}, {t: 'suc', k: '2.6s', c: C.paper}, {t: 'two', k: '3.8s', c: C.paper}];
  const badge = S.on('13.3s') ? S.ease('13.3s', 12) : 0;
  const grow = S.on('15.4s') ? S.lin('15.4s', 66) : 0;
  const fold = S.on('17.6s') ? S.ease('17.6s', 12) : 0;
  const arrow = S.on('17.6s') ? S.ease('17.6s', 24, 8) : 0;
  const AX = 1600;
  const ride = arrow;
  return (
    <>
      <H color={C.amber}>The chain</H>
      {/* D and its three arguments queued */}
      {S.on('0.5s') ? <Term x={X} y={260} t="D" s={48} o={S.lin('0.5s', 10)} /> : null}
      {cards.map((c, i) => {
        if (!S.on(c.k)) return null;
        const used = S.on(['5.4s', '7.0s', '8.2s'][i]) ? S.ease(['5.4s', '7.0s', '8.2s'][i], 12) : 0;
        return <div key={i} style={{position: 'absolute', left: X + 80 + i * 130, top: 258 + used * 40, opacity: S.lin(c.k, 10) * (1 - used), padding: '8px 18px', borderRadius: 12, background: rgba(c.c, 0.18), border: `2.5px solid ${c.c}`, ...txt(32, 700, c.c, true)}}>{c.t}</div>;
      })}
      {lines.map((l, i) => {
        if (!S.on(l.k)) return null;
        const o = S.lin(l.k, 10);
        return (
          <React.Fragment key={i}>
            <Term x={X} y={ly(i) - (1 - S.ease(l.k, 12)) * 20} t={l.t} s={s} o={o} />
            {l.c ? <L x={X + tw(l.t, s) + 30} y={ly(i) + 6} s={26} c={C.dim} o={o}>{l.c}</L> : null}
            {badge > 0 ? <Badge x={AX - 140} y={ly(i) - 2} t="nat" s={28} o={badge * (i === 0 || arrow <= 0 ? 1 : ride >= (i / 3) - 0.01 ? 1 : 0.5)} /> : null}
            {/* a slow derivation tree growing beside each line */}
            {grow > 0 && fold < 1 ? (
              <div style={{position: 'absolute', left: AX + 60, top: ly(i) + 44, opacity: 1 - fold, transform: `scaleY(${1 - fold})`, transformOrigin: 'bottom'}}>
                {Array.from({length: 4}, (_, k) => k / 4 < grow ? <div key={k} style={{position: 'absolute', left: k * 18, top: -12 - k * 14, width: 200 - k * 36, height: 4, background: rgba(C.text, 0.6)}} /> : null)}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Cap x={AX + 60} y={330} at="15.4s" out="17.6s" s={26} c={C.dim}>derive each one…</Cap>
      {/* one arrow: Subject Reduction */}
      {arrow > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
          <line x1={AX} y1={ly(0) + 20} x2={AX} y2={lerp(ly(0) + 20, ly(3) + 30, arrow)} stroke={C.green} strokeWidth={6} strokeLinecap="round" />
          {arrow > 0.9 ? <polygon points={`${AX},${ly(3) + 46} ${AX - 13},${ly(3) + 22} ${AX + 13},${ly(3) + 22}`} fill={C.green} /> : null}
        </svg>
      ) : null}
      {arrow > 0 && arrow < 1 ? <Badge x={AX + 16} y={lerp(ly(0), ly(3), ride) - 2} t="nat" s={28} c={C.green} /> : null}
      <Cap x={AX - 250} y={ly(3) + 118} w={500} center at="17.6s" s={32} c={C.green} wt={700}>Subject Reduction</Cap>
      {S.on('20.1s') ? <Mark x={AX + 40} y={ly(3) + 34} ok s={46} o={S.lin('20.1s', 8)} /> : null}
      <Cap x={AX - 250} y={ly(3) + 166} w={500} center at="20.1s" s={26} c={C.dim}>computing never changes a type</Cap>
      <Illus x={1620} y={150} at="15.4s" />
    </>
  );
};
