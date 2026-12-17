// Scenes for section 6: A derivation in λ2
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, H, rgba, useS} from '../kit';
import {Illus, Fx} from '../fx';
import {Term, Flag, flagH, Shelf, Tag, Q, Mark, Cap, L, Plate, tw, chx, ix, lerp, txt, clamp01} from '../motifs';

const FS = 34;
// the flag stack: α : ∗, then f : α → α, then x : α, each nested inside the last
const FL = [
  {t: 'α : ∗', typ: true, x: 130, y: 270},
  {t: 'f : α → α', typ: false, x: 200, y: 370},
  {t: 'x : α', typ: false, x: 270, y: 470},
];
const POLE_END = 990;
const G = [
  'λα : ∗. λf : α → α. λx : α. f(fx) : ',
  'λf : α → α. λx : α. f(fx) : ',
  'λx : α. f(fx) : ',
  'f(fx) : ',
];
const BIND = ['λα : ∗.', 'λf : α → α.', 'λx : α.'];
const LX = 340;

// ---------------------------------------------------------------- F18: typing Twice, goal by goal
export const F18: React.FC = () => {
  const S = useS();
  // when each flag is raised (the binder lifts on k1, the flag stands on k2)
  const steps = [{k1: '7.3s', k2: '12.0s', body: '15.5s'}, {k1: '18.8s', k2: '18.8s', body: '18.8s'}, {k1: '20.1s', k2: '20.1s', body: '20.1s'}];
  const raised = (i: number) => (S.on(steps[i].k2) ? S.ease(steps[i].k2, i === 0 ? 16 : 12, i === 0 ? 0 : 6) : 0);
  const stage = S.on('20.1s', 10) ? 3 : S.on('18.8s', 10) ? 2 : S.on('15.5s') ? 1 : 0;
  const gx = stage === 0 ? 960 - tw(G[0] + '?', 40) / 2 : FL[stage - 1].x + 40;
  const gy = 900;
  const lifting = S.on('7.3s') && !S.on('12.0s') ? S.ease('7.3s', 14) : 0;
  const l1 = S.on('23.7s') ? S.ease('23.7s', 12) : 0, l2 = S.on('26.3s') ? S.ease('26.3s', 12) : 0;
  const L1y = 590, L2y = 680;
  return (
    <>
      <H color={C.teal}>Typing Twice, goal by goal</H>
      {/* the empty shelf of assumptions */}
      <Shelf x={1240} y={300} w={560} h={70} o={S.on('4.0s') ? S.lin('4.0s', 12) * (1 - (S.on('12.0s') ? S.lin('12.0s', 12) : 0)) : 0} label="" />
      <Cap x={1270} y={316} at="4.0s" out="12.0s" s={28} c={C.slate}>nothing assumed</Cap>
      {/* flags */}
      {FL.map((f, i) => {
        const r = raised(i);
        if (r <= 0) return null;
        const pole = r * (POLE_END - f.y - flagH(FS));
        return <Flag key={i} x={f.x} y={f.y + (1 - r) * 120} t={f.t} s={FS} typ={f.typ} o={Math.min(1, r * 2)} pole={pole} />;
      })}
      {/* a binder in flight from the goal to its flag */}
      {[0, 1, 2].map(i => {
        const k = steps[i].k2;
        if (!S.on(k) || S.on(k, 12)) return null;
        const p = S.ease(k, 12);
        const from = i === 0 ? 960 - tw(G[0] + '?', 40) / 2 : FL[i - 1].x + 40;
        return <Term key={i} x={lerp(from, FL[i].x + 16, p)} y={lerp(gy, FL[i].y + 8, p)} t={BIND[i]} s={lerp(40, FS, p)} o={1 - p} />;
      })}
      {/* the goal */}
      <Term x={gx} y={gy - lifting * 0} t={G[stage]} s={40} spans={stage === 0 ? [{a: 0, b: 8, lift: lifting * 34, glow: lifting, o: S.on('12.0s') ? 0 : 1}] : []} />
      <Q x={gx + tw(G[stage], 40)} y={gy - 2} s={46} o={S.on('26.3s') ? 1 - S.lin('26.3s', 10) : 1} />
      {S.on('26.3s') ? <Term x={gx + tw(G[stage], 40)} y={gy} t="α" s={40} o={S.lin('26.3s', 10, 6)} spans={[{a: 0, b: 1, glow: 1 - S.lin('26.3s', 20, 6)}]} /> : null}
      <Cap x={gx} y={gy + 64} at="15.5s" out="18.8s" s={26} c={C.dim}>the type of the body?</Cap>
      {/* plain simple types */}
      {l1 > 0 ? <Term x={LX} y={L1y} t="(1) fx : α" s={FS} o={l1} /> : null}
      {l2 > 0 ? <Term x={LX} y={L2y} t="(2) f(fx) : α" s={FS} o={l2} /> : null}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
        {l1 > 0 ? (
          <g stroke={C.amber} strokeWidth={3} fill="none" opacity={l1} strokeDasharray="5 6">
            <path d={`M${chx(LX, FS, 4)},${L1y + 4} C${chx(LX, FS, 4)},${FL[1].y + 80} ${FL[1].x + 200},${FL[1].y + 60} ${FL[1].x + 200},${FL[1].y + flagH(FS)}`} />
            <path d={`M${chx(LX, FS, 5)},${L1y + 4} C${chx(LX, FS, 5) + 20},${FL[2].y + 90} ${FL[2].x + 120},${FL[2].y + 70} ${FL[2].x + 120},${FL[2].y + flagH(FS)}`} />
          </g>
        ) : null}
        {l2 > 0 ? (
          <g stroke={C.amber} strokeWidth={3} fill="none" opacity={l2} strokeDasharray="5 6">
            <path d={`M${chx(LX, FS, 13) + 30},${L2y + 20} C${chx(LX, FS, 13) + 240},${L2y} ${FL[1].x + 420},${FL[1].y + 120} ${FL[1].x + 260},${FL[1].y + flagH(FS) / 2}`} />
            <path d={`M${chx(LX, FS, 13) + 30},${L2y + 26} C${chx(LX, FS, 13) + 120},${L2y + 10} ${chx(LX, FS, 13) + 120},${L1y + 30} ${chx(LX, FS, 10) + 10},${L1y + 24}`} />
          </g>
        ) : null}
      </svg>
      <Cap x={LX + 520} y={L1y + 4} at="23.7s" s={26} c={C.amber}>(appl), from f and x</Cap>
      <Cap x={LX + 520} y={L2y + 4} at="26.3s" s={26} c={C.amber}>(appl), from f and (1)</Cap>
      <Illus x={1620} y={150} at="7.3s" />
    </>
  );
};

// ---------------------------------------------------------------- F19: types flow down
export const F19: React.FC = () => {
  const S = useS();
  const L1y = 590, L2y = 680;
  const close = [{k: 'x', w: '4.0s'}, {k: 'f', w: '7.3s'}, {k: '10.7s', w: '12.8s'}];
  const c = close.map(cl => (S.on(cl.k) ? S.ease(cl.k, 22) : 0));
  const lines = [
    {t: 'λx : α. f(fx) : α → α', add: 'α → ', x: FL[2].x + 30, y: 760, k: '4.0s'},
    {t: 'λf : α → α. λx : α. f(fx) : (α → α) → α → α', add: '(α → α) → ', x: FL[1].x + 30, y: 840, k: '7.3s'},
    {t: 'λα : ∗. λf : α → α. λx : α. f(fx) : Πα : ∗. (α → α) → α → α', add: 'Πα : ∗. ', x: FL[0].x + 30, y: 920, k: '12.8s'},
  ];
  // fold order: flag 2 (x) first, then 1 (f), then 0 (α)
  const flagState = (i: number) => c[2 - i];
  const D = 'D : Πα : ∗. (α → α) → α → α';
  const dIn = S.on('done') ? S.ease('done', 14) : 0;
  const cur = S.on('17.0s') ? S.lin('17.0s', 24) : 0;
  const DX = 1060, DY = 300, ds = 36;
  const L5 = lines[2], tyStart = ix(L5.t, 'Πα');
  const tyLen = [...L5.t].length - tyStart;
  return (
    <>
      <H color={C.teal}>Types flow down</H>
      {FL.map((f, i) => {
        const cs = flagState(i);
        if (cs >= 1) return null;
        const pole = (POLE_END - f.y - flagH(FS)) * (1 - cs);
        return <Flag key={i} x={f.x} y={f.y + cs * 60} t={f.t} s={FS} typ={f.typ} o={1 - cs} pole={pole} />;
      })}
      <Term x={LX} y={L1y} t="(1) fx : α" s={FS} o={1 - 0.5 * c[0]} />
      <Term x={LX} y={L2y} t="(2) f(fx) : α" s={FS} o={1 - 0.5 * c[0]} />
      {lines.map((l, i) => {
        if (c[i] <= 0) return null;
        const fold = c[i];
        const s = 30;
        const lit = S.on(l.k) ? S.lin(l.k, 10) : 0;
        const addAt = ix(l.t, l.add);
        return (
          <React.Fragment key={i}>
            {/* the folded flag, flying onto the front of the type */}
            {lit < 1 ? <Term x={lerp(FL[2 - i].x + 16, l.x + addAt * s * 0.6, fold)} y={lerp(FL[2 - i].y + 8, l.y, fold)} t={l.add} s={s} o={fold} spans={i === 2 ? [{a: 0, b: 7, c: C.teal}] : [{a: 0, b: 20, c: C.violet}]} /> : null}
            <Term x={l.x} y={l.y} t={l.t} s={s} o={lit} spans={[{a: addAt, b: addAt + [...l.add].length, glow: 1 - lit}]} />
          </React.Fragment>
        );
      })}
      {/* the card from before, and a cursor matching the two types */}
      {dIn > 0 ? (
        <>
          <Plate x={DX - 30} y={DY - 24 - (1 - dIn) * 40} w={tw(D, ds) + 60} h={ds * 1.3 + 48} c={C.teal} o={dIn} />
          <Term x={DX} y={DY - (1 - dIn) * 40} t={D} s={ds} o={dIn} spans={cur > 0 ? [{a: 4 + Math.floor(cur * (tyLen - 1)), b: 5 + Math.floor(cur * (tyLen - 1)), glow: cur < 1 ? 1 : 0, bg: cur < 1 ? rgba(C.teal, 0.3) : undefined}] : []} />
          <L x={DX} y={DY - 70} s={26} c={C.dim} o={dIn}>the type given earlier</L>
        </>
      ) : null}
      {cur > 0 ? <Term x={L5.x} y={L5.y} t={L5.t} s={30} spans={[{a: tyStart + Math.floor(cur * (tyLen - 1)), b: tyStart + 1 + Math.floor(cur * (tyLen - 1)), glow: cur < 1 ? 1 : 0, bg: cur < 1 ? rgba(C.teal, 0.3) : undefined}]} o={cur < 1 ? 1 : 0} /> : null}
      {S.on('18.0s') ? <Mark x={DX + tw(D, ds) + 80} y={DY + 22} ok s={54} o={S.lin('18.0s', 8)} /> : null}
      <Cap x={DX} y={DY + 80} at="18.0s" s={30} c={C.green}>now derived</Cap>
      <Illus x={1620} y={150} at="x" />
    </>
  );
};

// ---------------------------------------------------------------- F20: using it
type Ring = {t: string; c: string};
/** The type as nested rings: each ring has a label on its left and the next ring inside it. */
const Rings: React.FC<{x: number; y: number; rings: Ring[]; core: string; s?: number; off?: number[]}> = ({x, y, rings, core, s = 34, off = []}) => {
  const pad = 16;
  const width = (k: number): number => (k >= rings.length ? tw(core, s) + 2 * pad : tw(rings[k].t + ' ', s) + width(k + 1) + 2 * pad);
  const height = (k: number): number => s * 1.3 + 2 * pad * (rings.length - k + 1) - pad;
  const draw = (k: number, X: number, Y: number): React.ReactNode => {
    if (k >= rings.length) {
      return <div style={{position: 'absolute', left: X, top: Y, width: width(k), height: height(k), borderRadius: 12, background: rgba(C.violet, 0.16), border: `2.5px solid ${C.violet}`}}><Term x={pad - 2} y={(height(k) - s * 1.3) / 2 - 2} t={core} s={s} /></div>;
    }
    const o = 1 - (off[k] || 0);
    const w = width(k), h = height(k);
    return (
      <React.Fragment key={k}>
        <div style={{position: 'absolute', left: X, top: Y, width: w, height: h, borderRadius: 18, border: `3px solid ${rings[k].c}`, opacity: o, background: rgba(rings[k].c, 0.05)}} />
        <Term x={X + pad} y={Y + (h - s * 1.3) / 2} t={rings[k].t} s={s} o={o} />
        {draw(k + 1, X + w - width(k + 1) - pad, Y + pad)}
      </React.Fragment>
    );
  };
  return <>{draw(0, x, y)}</>;
};

export const F20: React.FC = () => {
  const S = useS();
  const ls = 30, LX0 = 100;
  const ly = (k: number) => 260 + k * 84;
  const ln = (k: string) => (S.on(k) ? S.lin(k, 12) : 0);
  const junk = S.on('5.4s') ? S.ease('5.4s', 14) : 0;
  const lift = S.on('6.9s') ? S.ease('6.9s', 20) : 0;
  const grain = S.on('9.1s') ? S.ease('9.1s', 14) : 0;
  const noiseOn = S.on('5.4s') && !S.on('9.1s', 14);
  const rings = S.on('appl2') ? S.ease('appl2', 14) : 0;
  const o1 = S.on('14.2s') ? S.ease('14.2s', 16) : 0, o2 = S.on('22.2s') ? S.ease('22.2s', 16) : 0, o3 = S.on('24.9s') ? S.ease('24.9s', 16) : 0;
  const fan = S.on('28.2s') ? S.ease('28.2s', 18) : 0;
  const nat = S.on('14.2s');
  const R: Ring[] = [
    {t: 'Πα : ∗.', c: C.teal},
    {t: nat ? '(nat → nat) →' : '(α → α) →', c: C.violet},
    {t: nat ? 'nat →' : 'α →', c: C.violet},
  ];
  const core = nat ? 'nat' : 'α';
  const lines = [
    {t: '(5)  ∅ ⊢ D : Πα : ∗. (α → α) → α → α', r: '', k: '1.8s'},
    {t: '(6)  Γ ⊢ D : Πα : ∗. (α → α) → α → α', r: 'Thinning', k: '9.1s'},
    {t: '(7)  Γ ⊢ nat : ∗', r: '(form)', k: '11.2s'},
    {t: '(8)  Γ ⊢ D nat : (nat → nat) → nat → nat', r: '(appl2)', k: '14.2s'},
    {t: '(9)  Γ ⊢ suc : nat → nat', r: '', k: '19.7s'},
    {t: '(10) Γ ⊢ D nat suc : nat → nat', r: '(appl)', k: '22.2s'},
    {t: '(11) Γ ⊢ D nat suc two : nat', r: '(appl)', k: '24.9s'},
  ];
  const RX = 1180, RY = 300;
  const removed = [{t: 'Πα : ∗.', c: C.teal, p: o1}, {t: '(nat → nat) →', c: C.violet, p: o2}, {t: 'nat →', c: C.violet, p: o3}];
  return (
    <>
      <H color={C.teal}>Using it</H>
      {/* junk declarations as casting sand */}
      {junk > 0 && grain < 1 ? (
        <Fx x={60} y={200} w={1060} h={200} style={{opacity: junk * (1 - grain)}} effects={noiseOn ? [noise({amount: 0.55, seed: 7})] : []}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1060, height: 200, borderRadius: 40, background: 'radial-gradient(ellipse at 50% 60%, #6e5f44, #4a3f2e 70%, rgba(60,50,36,0) 100%)'}} />
          {[{t: 'y : β → β', x: 780, y: 4}, {t: 'z : γ', x: 120, y: 124}, {t: 'δ : ∗', x: 760, y: 124}].map(j => <Tag key={j.t} x={j.x} y={j.y} t={j.t} s={30} junk o={1} />)}
        </Fx>
      ) : null}
      {junk > 0 && lift > 0 && grain < 1 ? Array.from({length: 14}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 300 + i * 50 + (i % 3) * 12, top: ly(0) + 40 + lift * (60 + (i % 4) * 40), width: 8, height: 8, borderRadius: 2, background: '#8a7a5c', opacity: (1 - lift) * 0.9}} />
      )) : null}
      <Cap x={LX0 + 1080} y={200} at="5.4s" out="9.1s" s={28} c={C.dim}>FOR EXAMPLE: junk</Cap>
      {lines.map((l, i) => {
        const o = ln(l.k);
        if (o <= 0) return null;
        const yy = i === 0 ? ly(0) - lift * 30 * (1 - grain) : ly(i);
        return (
          <React.Fragment key={i}>
            <Term x={LX0} y={yy} t={l.t} s={ls} o={o} />
            {l.r ? <L x={LX0 + tw(l.t, ls) + 30} y={yy + 4} s={26} c={l.r === 'Thinning' ? C.green : l.r === '(appl2)' || l.r === '(form)' ? C.teal : C.amber} o={o}>{l.r}</L> : null}
          </React.Fragment>
        );
      })}
      <Cap x={LX0 + 930} y={ly(1) + 4} at="9.1s" out="appl2" s={26} c={C.dim}>junk in the context doesn't matter</Cap>
      {/* the type as nested rings */}
      {rings > 0 ? (
        <div style={{opacity: rings}}>
          <Rings x={RX - o1 * (tw('Πα : ∗. ', 32) + 16) - o2 * (tw('(nat → nat) → ', 32) + 16) - o3 * (tw('nat → ', 32) + 16) + (o1 + o2 + o3) * 60} y={RY} rings={R} core={core} s={32} off={[o1, o2, o3]} />
          <L x={RX} y={RY - 50} s={24} c={C.dim}>the type, ring by ring</L>
        </div>
      ) : null}
      {/* removed rings fan out */}
      {removed.map((r, i) => r.p > 0 ? (
        <div key={i} style={{position: 'absolute', left: lerp(RX + 40 + i * 120, lerp(1180 + i * 40, [1180, 1370, 1680][i], fan), r.p), top: lerp(RY + 40, 760 + i * 30 * (1 - fan), r.p), transform: `rotate(${(i - 1) * 6 * fan}deg)`, opacity: Math.min(1, r.p * 2), padding: '6px 14px', borderRadius: 14, border: `3px solid ${r.c}`, background: '#1d2027'}}>
          <Term x={0} y={0} t={r.t} s={28} style={{position: 'relative'}} />
        </div>
      ) : null)}
      <Cap x={1180} y={880} at="28.2s" s={30} c={C.dim}>each argument peels one layer</Cap>
      <Illus x={1620} y={150} at="5.4s" />
    </>
  );
};
