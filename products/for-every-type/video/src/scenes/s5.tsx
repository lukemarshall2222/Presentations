// Scenes for section 5: The system λ2
import React from 'react';
import {C, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Term, Plate, Rule, Shelf, Tag, tagH, Badge, Cap, L, Mark, tw, chx, ix, lerp, txt, clamp01} from '../motifs';

// ---------------------------------------------------------------- F14: five ways to build
const Mould: React.FC<{x: number; y: number; w: number; o: number; teal?: boolean; children?: React.ReactNode}> = ({x, y, w, o, teal, children}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y + (1 - o) * 30, width: w, height: 120, opacity: o, borderRadius: 16, background: 'linear-gradient(180deg, #30343c, #24272e)', border: `3px solid ${teal ? C.teal : '#4a505c'}`, boxShadow: 'inset 0 6px 14px rgba(0,0,0,0.5)'}}>{children}</div>
) : null;
const Cavity: React.FC<{x: number; y: number; w: number; label?: string}> = ({x, y, w, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 64, borderRadius: 12, background: '#0f1115', border: `2.5px dashed ${rgba(C.violet, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, rgba(C.violet, 0.9), true)}}>{label}</div>
);

export const F14: React.FC = () => {
  const S = useS();
  const G = 'T2 = V | T2 → T2 | Πα : ∗. T2';
  const m = (k: string) => (S.on(k) ? S.ease(k, 14) : 0);
  const card = (k: string) => (S.on(k) ? S.ease(k, 14) : 0);
  const cards = [
    {t: 'x', c: C.paper, k: '10.7s', x: 200, y: 520, sub: 'a variable'},
    {t: 'M N', c: C.amber, k: '12.4s', x: 760, y: 520, sub: 'to a term'},
    {t: 'M B', c: C.teal, k: '14.5s', x: 760, y: 630, sub: 'to a type'},
    {t: 'λx : σ. M', c: C.blue, k: '16.2s', x: 1300, y: 520, sub: 'over a term'},
    {t: 'λα : ∗. M', c: C.teal, k: '18.8s', x: 1300, y: 630, sub: 'over a type'},
  ];
  const tray = (k: string) => (S.on(k) ? S.ease(k, 14) : 0);
  const R1 = 'Πα : ∗. Πβ : ∗. α → β → α', R2 = 'Πα, β : ∗. α → β → α';
  const rs = 40, rx = 960 - tw(R1, rs) / 2;
  const near = S.on('28.2s') ? S.ease('28.2s', 22) : 0;
  const merge = S.on('29.4s') ? S.ease('29.4s', 8) : 0;
  return (
    <>
      <H color={C.teal}>Five ways to build</H>
      <Term x={960 - tw(G, 42) / 2} y={236} t={G} s={42} o={S.lin('4.9s', 12)} spans={[{a: 0, b: 2, c: C.violet}, {a: 5, b: 6, c: C.violet}, {a: 9, b: 11, c: C.violet}, {a: 14, b: 16, c: C.violet}, {a: 26, b: 28, c: C.violet}]} />
      <L x={120} y={250} s={26} c={C.dim} o={S.lin('4.9s', 12)}>types</L>
      <Mould x={200} y={320} w={400} o={m('4.9s')}><Cavity x={150} y={26} w={100} label="V" /></Mould>
      <Mould x={760} y={320} w={400} o={m('5.9s')}><Cavity x={30} y={26} w={140} label="T2" /><Term x={185} y={36} t="→" s={40} /><Cavity x={230} y={26} w={140} label="T2" /></Mould>
      <Mould x={1300} y={320} w={420} o={m('7.3s')} teal>
        <div style={{position: 'absolute', left: 20, top: 34}}><Term x={0} y={0} t="Πα : ∗." s={34} /></div>
        <Cavity x={210} y={26} w={180} label="T2" />
      </Mould>
      <Cap x={1300} y={448} at="7.3s" out="terms" s={26} c={C.teal}>new: a Π-type</Cap>
      {S.on('terms') ? <L x={120} y={474} s={26} c={C.dim} o={S.lin('terms', 12)}>terms</L> : null}
      {cards.map((c, i) => {
        const p = card(c.k);
        if (p <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: c.x, top: c.y + (1 - p) * 30, width: c.x === 200 ? 400 : c.x === 760 ? 420 : 470, height: 92, opacity: p}}>
            <Plate x={0} y={0} w={c.x === 200 ? 400 : c.x === 760 ? 420 : 470} h={92} c={c.c} />
            <Term x={24} y={20} t={c.t} s={40} spans={c.t === 'M N' ? [{a: 0, b: 3, c: C.amber}] : c.t === 'M B' ? [{a: 0, b: 1, c: C.teal}, {a: 2, b: 3, c: C.violet}] : c.t === 'x' ? [{a: 0, b: 1, c: C.paper}] : []} />
            <L x={c.x === 200 ? 200 : c.x === 760 ? 230 : 290} y={30} s={26} c={c.c}>{c.sub}</L>
          </div>
        );
      })}
      {/* trays */}
      {S.on('vars') ? (
        <>
          <div style={{position: 'absolute', left: 300, top: 790, width: 520, height: 70, borderRadius: '0 0 20px 20px', borderLeft: `4px solid ${C.paper}`, borderRight: `4px solid ${C.paper}`, borderBottom: `4px solid ${C.paper}`, opacity: S.lin('vars', 12)}} />
          <div style={{position: 'absolute', left: 1100, top: 790, width: 520, height: 70, borderRadius: '0 0 20px 20px', borderLeft: `4px solid ${C.teal}`, borderRight: `4px solid ${C.teal}`, borderBottom: `4px solid ${C.teal}`, opacity: S.lin('vars', 12)}} />
          <L x={300} y={870} s={26} c={C.paper} o={S.lin('vars', 12)}>term variables</L>
          <L x={1100} y={870} s={26} c={C.teal} o={S.lin('vars', 12)}>type variables</L>
          {['x', 'y'].map((v, i) => tray('22.2s') > 0 ? <Term key={v} x={480 + i * 120} y={lerp(700, 800, tray('22.2s'))} t={v} s={46} o={tray('22.2s')} /> : null)}
          {['α', 'β'].map((v, i) => tray('24.8s') > 0 ? <Term key={v} x={1280 + i * 120} y={lerp(700, 800, tray('24.8s'))} t={v} s={46} o={tray('24.8s')} spans={[{a: 0, b: 1, c: C.teal}]} /> : null)}
        </>
      ) : null}
      {/* runs of binders */}
      {S.on('runs') ? (
        <>
          {merge < 1 ? (
            <div style={{opacity: S.lin('runs', 10) * (1 - merge)}}>
              <Term x={rx} y={940} t={R1} s={rs} mask={i => (i < 8 ? 1 : 0)} spans={[{a: 0, b: 8, dx: near * tw('    ', rs)}]} />
              <Term x={rx} y={940} t={R1} s={rs} mask={i => (i >= 8 && i < 16 ? 1 : 0)} spans={[{a: 8, b: 16, dx: -near * tw('    ', rs)}]} />
              <Term x={rx} y={940} t={R1} s={rs} mask={i => (i >= 16 ? 1 : 0)} />
            </div>
          ) : null}
          {merge > 0 ? <Term x={rx + tw(R1, rs) - tw(R2, rs)} y={940} t={R2} s={rs} o={merge} spans={[{a: 0, b: 10, glow: 1 - merge}]} /> : null}
        </>
      ) : null}
      <Illus x={1620} y={150} at="4.9s" />
    </>
  );
};

// ---------------------------------------------------------------- F15: declare before you use
const SH = {x: 700, y: 380, w: 560, h: 420};
const slotY = (k: number) => SH.y + 24 + k * 96;
const TS = 34;
const tagW = (t: string) => tw(t, TS) + 36;
/** A dependency thread from one tag's right edge to another's, bulging right; arrowhead at the declaration. */
const Thread: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; c?: string; taut?: number; o?: number}> = ({x1, y1, x2, y2, p, c = C.teal, taut = 0, o = 1}) => {
  if (p <= 0) return null;
  const b = lerp(80 + Math.abs(y2 - y1) * 0.25, 6, taut);
  const d = `M${x1},${y1} C${x1 + b},${y1} ${x2 + b},${y2} ${x2 + 8},${y2}`;
  const L = Math.abs(y2 - y1) + 2 * b + 40;
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={c} strokeWidth={taut ? 3 : 3.5} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
      {p > 0.9 ? <polygon points={`${x2 + 6},${y2} ${x2 + 22},${y2 - 8} ${x2 + 22},${y2 + 8}`} fill={c} /> : null}
    </g>
  );
};
export const F15: React.FC = () => {
  const S = useS();
  const sh = S.on('14.6s') ? S.ease('14.6s', 12) : 0;
  const swap = S.on('25.0s') ? S.ease('25.0s', 20) : 0;
  const snap = S.on('28.1s') ? S.ease('28.1s', 10) : 0;
  const tags = [
    {t: 'α : ∗', typ: true, k: '16.6s', slot: lerp(0, 1, swap)},
    {t: 'x : α → α', typ: false, k: '18.2s', slot: lerp(1, 0, swap)},
    {t: 'β : ∗', typ: true, k: '21.5s', slot: 2},
    {t: 'y : (α → α) → β', typ: false, k: '22.4s', slot: 3},
  ];
  const TX = SH.x + 30;
  const tc = (i: number) => ({x: TX + tagW(tags[i].t), y: slotY(tags[i].slot) + tagH(TS) / 2});
  const th = (k: string, d = 6) => (S.on(k) ? S.ease(k, 16, d) : 0);
  const upArrow = S.on('11.4s') ? S.ease('11.4s', 16) : 0;
  return (
    <>
      <H color={C.slate}>Declare before you use</H>
      <Term x={300} y={250} t="M : σ" s={48} o={S.on('3.5s') ? S.lin('3.5s', 10) : 0} />
      <L x={300} y={316} s={26} c={C.dim} o={S.on('3.5s') ? S.lin('3.5s', 10) : 0}>a term has a type</L>
      <Term x={1300} y={250} t="σ : ∗" s={48} o={S.on('5.4s') ? S.lin('5.4s', 10) : 0} />
      <L x={1300} y={316} s={26} c={C.dim} o={S.on('5.4s') ? S.lin('5.4s', 10) : 0}>σ is a type</L>
      {/* the empty shelf, with its arrow up */}
      <Shelf x={SH.x} y={SH.y} w={SH.w} h={SH.h} o={S.on('rule') ? S.lin('rule', 12) : 0} label="" />
      {upArrow > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
          <line x1={SH.x - 60} y1={SH.y + SH.h - 20} x2={SH.x - 60} y2={lerp(SH.y + SH.h - 20, SH.y + 30, upArrow)} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
          {upArrow > 0.9 ? <polygon points={`${SH.x - 60},${SH.y + 14} ${SH.x - 74},${SH.y + 40} ${SH.x - 46},${SH.y + 40}`} fill={C.slate} /> : null}
        </svg>
      ) : null}
      <Cap x={SH.x - 420} y={SH.y + SH.h / 2 - 20} at="11.4s" s={30} c={C.slate} w={330}>declare before you use</Cap>
      <Cap x={SH.x + 10} y={SH.y + SH.h + 14} at="14.6s" out="16.6s" s={26} c={C.dim}>the empty context</Cap>
      {tags.map((t, i) => S.on(t.k) ? <Tag key={i} x={TX} y={slotY(t.slot) - (1 - S.ease(t.k, 12)) * 30} t={t.t} s={TS} typ={t.typ} o={S.lin(t.k, 10) * sh} glow={i === 1 && swap > 0 ? 0.4 * (1 - snap) : 0} /> : null)}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
        {/* x → α : thread up, stretching taut when x is moved above, then snapping */}
        {snap < 1 ? <Thread x1={tc(1).x + 4} y1={tc(1).y} x2={tc(0).x} y2={tc(0).y} p={th('18.2s')} taut={swap} c={swap > 0.5 ? C.amber : C.teal} /> : null}
        {snap > 0 ? (
          <g stroke={C.red} strokeWidth={4} fill="none" strokeLinecap="round" opacity={1}>
            <path d={`M${tc(1).x + 4},${tc(1).y} q${30 + 10 * snap},${10 * snap} ${20 + 6 * snap},${30 * snap}`} />
            <path d={`M${tc(0).x + 8},${tc(0).y} q${30 + 10 * snap},${-10 * snap} ${20 + 6 * snap},${-30 * snap}`} />
          </g>
        ) : null}
        <Thread x1={tc(3).x + 4} y1={tc(3).y - 6} x2={tc(0).x} y2={tc(0).y + 4} p={th('22.4s')} c={C.teal} o={swap > 0 ? 1 - swap : 1} />
        <Thread x1={tc(3).x + 4} y1={tc(3).y + 6} x2={tc(2).x} y2={tc(2).y} p={th('22.4s', 10)} c={'#8be6d8'} o={swap > 0 ? 1 - swap : 1} />
      </svg>
      {S.on('22.4s') ? <Term x={1420} y={540} t="dom = (α, x, β, y)" s={34} o={S.lin('22.4s', 12, 10) * (1 - (S.on('swap') ? S.lin('swap', 10) : 0))} spans={[{a: 0, b: 3, c: C.slate}]} /> : null}
      {S.on('29.8s') ? <Mark x={1460} y={560} s={56} o={S.lin('29.8s', 8)} /> : null}
      <Cap x={1510} y={540} at="29.8s" s={34} c={C.red} wt={700}>not a λ2-context</Cap>
      <Cap x={1420} y={460} at="28.1s" s={28} c={C.red} w={420}>x uses a type not yet declared</Cap>
    </>
  );
};

// ---------------------------------------------------------------- the rule wall (F16, F17)
export const RULES = {
  var: {name: 'var', c: C.paper, prem: [] as string[], concl: 'Γ ⊢ x : σ', side: 'if x : σ ∈ Γ'},
  appl: {name: 'appl', c: C.amber, prem: ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], concl: 'Γ ⊢ MN : τ'},
  abst: {name: 'abst', c: C.blue, prem: ['Γ, x : σ ⊢ M : τ'], concl: 'Γ ⊢ λx : σ. M : σ → τ'},
  form: {name: 'form', c: C.teal, prem: [] as string[], concl: 'Γ ⊢ B : ∗', side: 'free type variables of B declared in Γ'},
  appl2: {name: 'appl2', c: C.teal, prem: ['Γ ⊢ M : Πα : ∗. A', 'Γ ⊢ B : ∗'], concl: 'Γ ⊢ M B : A[α := B]'},
  abst2: {name: 'abst2', c: C.teal, prem: ['Γ, α : ∗ ⊢ M : A'], concl: 'Γ ⊢ λα : ∗. M : Πα : ∗. A'},
};
export const WX = [80, 660, 1240], WW = 560;

export const F16: React.FC = () => {
  const S = useS();
  const rs = 24;
  const row = S.on('0.7s') ? S.ease('0.7s', 14) : 0;
  const spread = S.on('2.5s') ? S.ease('2.5s', 16) : 0;
  const Y1 = 250, Y2 = 470;
  const ask = S.on('5.7s') ? S.ease('5.7s', 10) : 0;
  const scan = S.on('8.7s') ? S.lin('8.7s', 80) : 0;
  const scanX = lerp(60, 1840, scan);
  const grey = S.on('12.3s') ? S.ease('12.3s', 10) * (1 - (S.on('14.8s') ? S.ease('14.8s', 12) : 0)) : 0;
  const form = S.on('14.8s') ? S.ease('14.8s', 16) : 0;
  const sideHi = S.on('20.3s') ? S.ease('20.3s', 12) : 0;
  const passed = (x: number) => (S.on('8.7s') && scanX > x ? 1 : 0);
  const cards = [
    {r: RULES.var, x: WX[0], y: Y1}, {r: RULES.appl, x: WX[1], y: Y1}, {r: RULES.abst, x: WX[2], y: Y1},
    {r: RULES.appl2, x: lerp(WX[0] + 120, WX[1], spread), y: Y2}, {r: RULES.abst2, x: lerp(WX[1] + 120, WX[2], spread), y: Y2},
  ];
  const tree = S.on('leaves') ? S.ease('leaves', 16) : 0;
  const glowL = S.on('25.5s') ? Math.min(1, S.lin('25.5s', 10)) : 0;
  const ty = 760;
  return (
    <>
      <H color={C.teal}>The missing rule</H>
      {cards.map((c, i) => {
        const isA2 = c.r.name === 'appl2';
        const dim = passed(c.x + WW / 2) && !S.on('form') ? 0.45 : 1;
        return <Rule key={c.r.name} x={c.x} y={c.y + (1 - row) * 30} w={WW} {...c.r} s={rs} o={row * dim} grey={isA2 ? grey : 0}
          premSpans={isA2 ? [[], [{a: 0, b: 9, c: ask > 0 && !S.on('14.8s') ? C.amber : undefined, glow: ask * (S.on('14.8s') ? 0 : 0.6)}]] : []} />;
      })}
      {ask > 0 && !S.on('14.8s') ? <div style={{position: 'absolute', left: WX[1] + WW - 50, top: Y2 + 34, width: 36, height: 40, borderRadius: 8, opacity: ask, background: rgba(C.amber, 0.2), border: `2.5px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, C.amber)}}>?</div> : null}
      {spread > 0 && form < 1 ? <div style={{position: 'absolute', left: WX[0], top: Y2, width: WW, height: 170, borderRadius: 16, border: `2.5px dashed ${rgba(C.dim, 0.5 * spread * (1 - form))}`}} /> : null}
      {/* the scan along every conclusion */}
      {S.on('8.7s') && scan < 1 ? (
        <>
          <div style={{position: 'absolute', left: scanX, top: Y1 - 10, width: 4, height: Y2 + 190 - Y1, background: C.amber, boxShadow: `0 0 18px ${C.amber}`}} />
        </>
      ) : null}
      <Cap x={WX[0] + 20} y={Y2 + 60} at="8.7s" out="14.8s" s={28} c={C.amber} w={WW - 40}>no rule concludes something : ∗</Cap>
      {form > 0 ? <Rule x={WX[0]} y={lerp(Y2 - 220, Y2, form)} w={WW} {...RULES.form} s={rs} o={form} glow={sideHi * 0.8} /> : null}
      {sideHi > 0 ? (
        <>
          <div style={{position: 'absolute', left: WX[0] + 20, top: Y2 + 68, width: WW - 40, height: 40, borderRadius: 8, border: `2.5px solid ${rgba(C.teal, sideHi)}`}} />
          <Term x={WX[0] + 40} y={Y2 + 190} t="α : ∗ ⊢ α → α : ∗" s={30} o={sideHi} />
        </>
      ) : null}
      {/* a small derivation tree: the leaves are (var) and (form) */}
      {tree > 0 ? (
        <div style={{position: 'absolute', left: 700, top: ty, width: 1140, height: 240, opacity: tree}}>
          <L x={0} y={-4} s={24} c={C.dim}>FOR EXAMPLE, with Γ = α : ∗, f : Πβ : ∗. β → β</L>
          {[{t: 'Γ ⊢ f : Πβ : ∗. β → β', r: '(var)', x: 20}, {t: 'Γ ⊢ α : ∗', r: '(form)', x: 600}].map((l, i) => (
            <div key={i} style={{position: 'absolute', left: l.x, top: 46, padding: '4px 10px', borderRadius: 10, background: glowL ? rgba(C.green, 0.12 * glowL) : 'transparent', boxShadow: glowL ? `0 0 ${24 * glowL}px ${rgba(C.green, 0.5)}` : undefined, border: `2px solid ${rgba(C.green, glowL)}`, width: tw(l.t, 30) + 20, height: 44}}>
              <Term x={10} y={2} t={l.t} s={30} />
              <L x={tw(l.t, 30) + 30} y={6} s={24} c={glowL ? C.green : C.dim}>{l.r}</L>
            </div>
          ))}
          <div style={{position: 'absolute', left: 20, top: 112, width: 820, height: 3, background: C.text, transformOrigin: '0 0', transform: `scaleX(${tree})`}} />
          <L x={850} y={98} s={24} c={C.teal}>(appl2)</L>
          <Term x={420 - tw('Γ ⊢ f α : α → α', 30) / 2} y={126} t="Γ ⊢ f α : α → α" s={30} />
          <Cap x={20} y={190} at="25.5s" s={26} c={C.green}>the leaves: only (var) and (form)</Cap>
        </div>
      ) : null}
      <Illus x={1620} y={150} at="8.7s" />
    </>
  );
};

// ---------------------------------------------------------------- F17: six rules
export const F17: React.FC = () => {
  const S = useS();
  const rs = 24;
  const wall = S.on('1.4s') ? S.ease('1.4s', 12) : 0;
  const top = S.on('2.9s') ? S.ease('2.9s', 10) : 0;
  const Y1 = 240, Y2 = 440;
  const tw2 = (i: number) => (S.on('4.6s') ? S.ease('4.6s', 14, i * 3) : 0);
  const stitch = S.on('5.7s') ? S.ease('5.7s', 12) : 0;
  const M = S.on('legal') ? S.ease('legal', 12) : 0;
  const outl = S.on('7.8s') ? S.ease('7.8s', 12) : 0;
  const ctx = S.on('9.7s') ? S.ease('9.7s', 12) : 0;
  const ty = S.on('11.1s') ? S.ease('11.1s', 10) : 0;
  const JX = 760, JY = 780;
  const bottom = [RULES.form, RULES.appl2, RULES.abst2];
  return (
    <>
      <H color={C.teal}>Six rules</H>
      {/* pins */}
      {[0, 1, 2].map(i => [Y1, Y2].map(y => <div key={i + '-' + y} style={{position: 'absolute', left: WX[i] + WW / 2 - 9, top: y - 14, width: 18, height: 18, borderRadius: 9, background: '#59606e', opacity: wall, zIndex: 2}} />))}
      {[RULES.var, RULES.appl, RULES.abst].map((r, i) => <Rule key={r.name} x={WX[i]} y={Y1} w={WW} {...r} s={rs} o={wall * (0.45 + 0.55 * top)} glow={top * 0.3} />)}
      {bottom.map((r, i) => tw2(i) > 0 ? <Rule key={r.name} x={WX[i]} y={Y2 - (1 - tw2(i)) * 50} w={WW} {...r} s={rs} o={tw2(i)} /> : null)}
      {stitch > 0 ? [0, 1, 2].map(i => (
        <svg key={i} style={{position: 'absolute', left: WX[i] + WW - 60, top: Y1 + 140, overflow: 'visible'}} width={10} height={10}>
          <line x1={0} y1={0} x2={0} y2={(Y2 - Y1 - 140) * stitch} stroke={C.teal} strokeWidth={4} strokeDasharray="6 6" />
        </svg>
      )) : null}
      <Cap x={1500} y={Y2 + 200} at="5.7s" out="legal" s={28} c={C.teal}>a twin for each</Cap>
      {/* a term earning the word legal */}
      {M > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: M}}>
          <Plate x={JX - 40} y={JY - 40} w={440} h={130} c={C.line} fill="rgba(22,24,29,0.92)" />
          {outl > 0 ? <div style={{position: 'absolute', left: JX - 20, top: JY - 14, width: 110, height: 76, borderRadius: 10, border: `2.5px dashed ${rgba(C.slate, outl)}`}} /> : null}
          {outl > 0 ? <div style={{position: 'absolute', left: JX + 200, top: JY - 14, width: 110, height: 76, borderRadius: 10, border: `2.5px dashed ${rgba(C.violet, outl)}`}} /> : null}
          <Term x={JX + 100} y={JY} t="M" s={48} />
          {ctx > 0 ? <Term x={JX - 6} y={JY + (1 - ctx) * 60} t="Γ ⊢" s={48} o={ctx} /> : null}
          {ty > 0 ? <Term x={JX + 158} y={JY - (1 - ty) * 30} t=": ρ" s={48} o={ty} /> : null}
          {ctx > 0 ? <Shelf x={JX - 40} y={JY + 120} w={420} h={60} o={ctx} label="" /> : null}
          {ctx > 0 ? <L x={JX - 10} y={JY + 130} s={28} c={C.slate} o={ctx}>a valid context Γ</L> : null}
          <Cap x={JX + 440} y={JY + 6} at="11.1s" s={44} c={C.green} wt={800}>legal</Cap>
        </div>
      ) : null}
      <Illus x={1620} y={150} at="7.8s" />
    </>
  );
};
