// Scenes for section 4: Two new rules
import React from 'react';
import {lut} from '@remotion/effects/lut';
import {C, H, MONO, rgba, useS} from '../kit';
import {Illus, Fx} from '../fx';
import {Term, Rule, Shelf, Tag, Slot, TCard, Cap, L, tw, chx, lerp, txt, clamp01} from '../motifs';

const ABST = {name: 'abst', c: C.blue, prem: ['Γ, x : σ ⊢ M : τ'], concl: 'Γ ⊢ λx : σ. M : σ → τ'};
const ABST2 = {name: 'abst2', c: C.teal, prem: ['Γ, α : ∗ ⊢ M : A'], concl: 'Γ ⊢ λα : ∗. M : Πα : ∗. A'};
const APPL = {name: 'appl', c: C.amber, prem: ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], concl: 'Γ ⊢ MN : τ'};
const APPL2 = {name: 'appl2', c: C.teal, prem: ['Γ ⊢ M : Πα : ∗. A', 'Γ ⊢ B : ∗'], concl: 'Γ ⊢ M B : A[α := B]'};

// ---------------------------------------------------------------- F12: (abst2)
export const F12: React.FC = () => {
  const S = useS();
  const W = 620;
  const rise = S.ease(0, 16);
  const over = S.on('4.0s') ? S.ease('4.0s', 18) : 0;
  const part = S.on('13.2s') ? S.ease('13.2s', 20) : 0;
  const pre = S.on('7.8s') ? S.ease('7.8s', 10) : 0;
  const lam = S.on('10.0s') ? S.ease('10.0s', 10) : 0;
  const ty = S.on('12.2s') ? S.ease('12.2s', 10) : 0;
  const nC = [...ABST2.concl].length, cut = [...'Γ ⊢ λα : ∗. M'].length;
  const bx = lerp(lerp(150, 650, over), 100, part), by = lerp(300, 250, part);
  const tx = lerp(lerp(1150, 650, over), 100, part), ty2 = lerp(300, 470, part);
  const diff = over * (1 - part);
  // instance
  const inst = S.on('inst') ? S.ease('inst', 14) : 0;
  const mv = S.on('15.0s') ? S.ease('15.0s', 20) : 0;
  const piG = S.on('22.6s') ? S.ease('22.6s', 14) : 0;
  const arG = S.on('23.5s') ? S.ease('23.5s', 14) : 0;
  const IX = 800, s = 36;
  const B1 = '⊢ λα : ∗. λx : α. x : ', BT = 'α → α', BP = 'Πα : ∗. ';
  const D1 = '⊢ λx : σ. M : ', DA = 'σ → ';
  const ctx = S.on('26.2s') ? S.ease('26.2s', 14) : 0;
  return (
    <>
      <H color={C.teal}>The second-order abstraction rule</H>
      <Rule x={bx} y={by + (1 - rise) * 60} w={W} {...ABST} s={26} o={rise} cO={1 - 0.75 * pre * (1 - part)} pO={[1 - 0.75 * pre * (1 - part)]} />
      <Rule x={tx} y={ty2 + (1 - rise) * 60} w={W} {...ABST2} s={26} o={rise} bgO={1 - 0.85 * diff} glow={diff * 0.6}
        pO={[pre]} cO={1} conclSpans={[{a: 0, b: cut, o: lam}, {a: cut, b: nC, o: ty}, {a: 4, b: 11, glow: diff * lam}, {a: cut + 3, b: cut + 10, glow: diff * ty}]}
        premSpans={[[{a: 3, b: 8, glow: diff * pre}]]} />
      <Cap x={650} y={490} at="4.0s" out="13.2s" s={28} c={C.dim}>same shape: premiss, line, conclusion</Cap>
      {/* the instance */}
      {inst > 0 ? (
        <div style={{opacity: inst}}>
          <Shelf x={IX} y={280} w={240} h={84} label="" o={1 - mv} />
          <Tag x={lerp(IX + 20, IX + tw('⊢ ', s) - 10, mv)} y={lerp(294, 430, mv)} t="α : ∗" s={32} typ o={1 - clamp01(mv * 2 - 1)} />
          <Term x={IX + 270} y={300} t="⊢ λx : α. x : α → α" s={s} o={1 - mv} />
          {mv > 0 ? <Term x={IX} y={440} t={B1} s={s} o={clamp01(mv * 2 - 1)} spans={[{a: 2, b: 9, glow: 1 - mv}]} /> : null}
          {mv > 0 ? <Term x={IX + tw(B1, s) + tw(BP, s) * piG} y={440} t={BT} s={s} o={clamp01(mv * 2 - 1)} /> : null}
          {piG > 0 ? <Term x={IX + tw(B1, s)} y={440 - (1 - piG) * 40} t={BP} s={s} o={piG} spans={[{a: 0, b: 2, glow: 1 - piG}]} /> : null}
          {/* the faint (abst) instance */}
          <Term x={IX} y={600} t="x : σ ⊢ M : τ" s={s} o={0.45} />
          <Term x={IX} y={680} t={D1} s={s} o={0.45} />
          <Term x={IX + tw(D1, s) + tw(DA, s) * arG} y={680} t="τ" s={s} o={0.45} />
          {arG > 0 ? <Term x={IX + tw(D1, s)} y={680 - (1 - arG) * 40} t={DA} s={s} o={0.45 + 0.45 * arG} /> : null}
          <L x={IX} y={560} s={24} c={C.dim}>(abst), for comparison</L>
          <Cap x={IX + 780} y={444} at="22.6s" s={28} c={C.teal}>a Π</Cap>
          <Cap x={IX + 780} y={684} at="23.5s" s={28} c={C.blue}>an arrow</Cap>
        </div>
      ) : null}
      {ctx > 0 ? (
        <>
          <Shelf x={800} y={840} w={600} h={96} o={ctx} label="Γ" />
          <Tag x={830} y={856} t="x : σ" s={32} o={ctx} />
          <Tag x={1060} y={856} t="α : ∗" s={32} typ o={S.lin('26.2s', 12, 6)} />
          <Cap x={1430} y={866} at="26.2s" s={28} c={C.teal}>type declarations too</Cap>
        </>
      ) : null}
      <Illus x={1620} y={150} at="4.0s" />
    </>
  );
};

// ---------------------------------------------------------------- the LUT: teal ⇒ lilac, other colours untouched
const hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const makeLut = (amt: number) => {
  const N = 17, from = hex(C.teal), to = hex(C.violet);
  const lines = ['TITLE "teal to lilac"', `LUT_3D_SIZE ${N}`, ''];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const c = [r / (N - 1), g / (N - 1), b / (N - 1)];
    // how teal is this colour: its hue direction against teal's, scaled by brightness
    const lum = Math.max(...c);
    if (lum < 0.02) { lines.push(c.map(v => v.toFixed(4)).join(' ')); continue; }
    const k = lum / Math.max(...from);
    const d = Math.hypot(c[0] - from[0] * k, c[1] - from[1] * k, c[2] - from[2] * k) / Math.max(0.15, lum);
    const w = amt * Math.exp(-Math.pow(d / 0.35, 2));
    lines.push(c.map((v, i) => clamp01(v + w * (to[i] - from[i]) * k).toFixed(4)).join(' '));
  }
  return lines.join('\n');
};
const LUT_FULL = makeLut(1);

// ---------------------------------------------------------------- F13: (appl2)
export const F13: React.FC = () => {
  const S = useS();
  const W = 660;
  const rise = S.ease(0, 16);
  const p1 = S.on('4.0s') ? S.ease('4.0s', 10) : 0, p2 = S.on('6.1s') ? S.ease('6.1s', 10) : 0, cc = S.on('8.2s') ? S.ease('8.2s', 10) : 0;
  // instance
  const inst = S.on('inst') ? S.ease('inst', 14) : 0;
  const drop = S.on('15.0s') ? S.ease('15.0s', 12) : 0;
  const lutOn = S.on('15.9s') && !S.on('17.9s');
  const swap = S.on('15.9s', 6);
  const fold = S.on('16.4s') ? S.ease('16.4s', 14) : 0;
  const s = 52, BX = 900, BY = 440;
  const head = 'I : ', pre = 'Πα : ∗. ';
  const tail = swap ? 'nat → nat' : 'α → α';
  const tailX = BX + tw(head, s) + tw(pre, s) * (1 - fold);
  const badgeW = tw(head + (fold < 1 ? pre : '') + tail, s) + 60;
  const slotX = BX + 30 + badgeW / 2 - 30, slotY = BY - 30;
  // side condition
  const app = S.on('20.1s') ? S.ease('20.1s', 30) : 0;
  const hit = S.on('22.2s');
  const back = hit ? S.ease('22.2s', 18) : 0;
  const red = hit ? Math.sin(Math.PI * S.lin('22.2s', 20)) : 0;
  const sideSlot = {x: 1400, y: 820};
  return (
    <>
      <H color={C.teal}>The second-order application rule</H>
      <Rule x={100} y={250} w={W} {...APPL} s={26} o={0.6 * rise} />
      <Rule x={100} y={250 + 200 * rise} w={W} {...APPL2} s={26} o={rise} pO={[p1, p2]} cO={cc}
        conclSpans={[{a: 10, b: 19, glow: S.on('11.4s') ? Math.sin(Math.PI * S.lin('11.4s', 24)) : 0}]} />
      <Cap x={100} y={640} at="11.4s" s={30} c={C.teal}><span style={{fontFamily: MONO, color: C.violet}}>A[α := B]</span>: A, with B in place of α</Cap>
      {/* the instance, with its badge's pour slot */}
      {inst > 0 ? (
        <div style={{opacity: inst}}>
          <div style={{position: 'absolute', left: BX - 30, top: BY - 30, width: badgeW, height: s * 1.3 + 60, borderRadius: 18, background: rgba(C.violet, 0.1), border: `2.5px solid ${C.violet}`}} />
          <Slot x={slotX} y={slotY} R={28} open={1 - 0.8 * drop * (1 - fold)} glow={drop * (1 - fold)} />
          <Term x={BX} y={BY} t={head} s={s} />
          {fold < 1 ? <Term x={BX + tw(head, s)} y={BY} t={pre} s={s} o={1 - clamp01(fold * 2)} /> : null}
          <Fx x={Math.round(tailX - 10)} y={BY - 10} w={Math.round(tw('nat → nat', s) + 20)} h={Math.round(s * 1.3 + 20)} effects={lutOn ? [lut({content: LUT_FULL})] : []}>
            <Term x={10} y={10} t={tail} s={s} spans={swap ? [] : [{a: 0, b: 1, c: C.teal}, {a: 4, b: 5, c: C.teal}]} />
          </Fx>
          {drop > 0 && drop < 1 ? <TCard x={slotX} y={lerp(slotY - 170, slotY, drop)} t="nat" s={30} o={1 - clamp01(drop * 2 - 1)} /> : null}
          {drop >= 1 && !swap ? null : null}
          <Term x={BX} y={BY + 110} t="nat : ∗" s={36} o={S.on('15.0s') ? S.lin('15.0s', 10) : 0} />
          {S.on('16.4s') ? <Term x={BX} y={BY + 170} t="I nat : nat → nat" s={36} o={S.lin('16.4s', 12, 6)} /> : null}
        </div>
      ) : null}
      {/* the LUT swatch */}
      {S.on('15.9s') ? (
        <div style={{position: 'absolute', left: 1500, top: 300, opacity: S.lin('15.9s', 8), display: 'flex', alignItems: 'center', gap: 14, padding: '10px 18px', borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`}}>
          <div style={{width: 50, height: 50, borderRadius: 8, background: C.teal, ...txt(32, 800, C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>α</div>
          <div style={{...txt(32, 700, C.dim)}}>⇒</div>
          <div style={{padding: '0 10px', height: 50, borderRadius: 8, background: C.violet, ...txt(30, 800, C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>nat</div>
        </div>
      ) : null}
      <Cap x={1500} y={380} at="15.9s" s={26} c={C.dim} w={320}>every α at once</Cap>
      {/* the side condition: a term won't fit the star */}
      {S.on('side') ? (
        <>
          <Slot x={sideSlot.x} y={sideSlot.y} R={46} o={S.lin('side', 12)} c={red > 0.1 ? C.red : C.teal} glow={red} />
          {S.on('20.1s') ? (
            <div style={{position: 'absolute', left: lerp(900, sideSlot.x - 60 - 50, app) - back * 120, top: sideSlot.y - 60 + back * 80, width: 120, height: 120, borderRadius: 99, opacity: 1 - back * 0.5, background: 'linear-gradient(180deg, #3a3f49, #2b2f37)', border: `3px solid ${C.paper}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.paper, true)}}>three</div>
          ) : null}
          <Cap x={1480} y={790} at="22.2s" s={34} c={C.teal} mono wt={700}>B : ∗</Cap>
          <Cap x={1480} y={840} at="22.2s" s={28} c={C.dim}>a type, or it won't fit</Cap>
        </>
      ) : null}
      <Illus x={1620} y={150} at="15.9s" />
    </>
  );
};
