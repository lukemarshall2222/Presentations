import React from 'react';
import {C, FONT, MONO, rgba, useS, H, In, Ring, Svg} from '../kit';
import {GoalView} from '../GoalView';
import {P, monoStack} from '../palette';
import {AreaModel, Illus, Lab, Question, lerp, clamp01} from '../motifs';
import {RackCorner, LeanAt, Pill, bump} from './common';
import {U32_MAX, U32_MAX_STR, NONLIN_MAX} from '../values';

// ---------------------------------------------------------------- S0203 Naming what comes back
export const S0203: React.FC = () => {
  const S = useS();
  const n = S.on('three') ? 3 : S.on('two') ? 2 : S.on('one') ? 1 : 0;
  const tac = n === 0 ? 'step' : n === 1 ? 'step as ⟨ r ⟩' : n === 2 ? 'step as ⟨ r, h_len ⟩' : 'step as ⟨ r, h_len, h_val ⟩';
  const hyps = [
    {named: 'r : List U32', anon: 'r✝ : List U32'},
    {named: 'h_len : r.length = n', anon: 'h✝ : r✝.length = n'},
    {named: 'h_val : ∀ i, r[i]! = 0', anon: 'h✝¹ : ∀ i, r✝[i]! = 0'},
  ];
  const names = ['r', 'h_len', 'h_val'];
  const cue = ['one', 'two', 'three'];
  return (
    <>
      <H color={C.teal}>Naming what comes back</H>
      <Illus x={100} y={262} o={S.lin('dagger', 10)} />
      <LeanAt x={100} y={302} t={tac} s={36} o={S.lin('dagger', 10)} />
      <GoalView x={100} y={370} w={980} s={32} title="after the step"
        hyps={hyps.map((h, i) => ({t: i < n ? h.named : n >= 1 ? h.anon.split('r✝').join('r') : h.anon, at: 'dagger', d: i * 4, hl: cue[i], hlUntil: i < 2 ? cue[i + 1] : 'many'}))}
        goals={[{t: '…', at: 'dagger', d: 14, c: C.dim}]} />
      {S.on('dagger') && n === 0 ? <Lab x={720} y={330} s={24} c={C.amber} o={S.lin('dagger', 10, 20)}>✝ : inaccessible, can't be named later</Lab> : null}
      {/* the queue of seats */}
      <In at="one" d={-14} x={1200} y={380} w={620}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 14}}>seats, in order</div>
      </In>
      {[0, 1, 2].map(i => {
        const seatOn = S.on('one', -14);
        if (!seatOn) return null;
        const taken = S.on(cue[i]) ? S.ease(cue[i], 18) : 0;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 1200 + i * 190, top: 440, width: 170, height: 70, borderRadius: 12, border: `3px ${taken >= 1 ? 'solid' : 'dashed'} ${rgba(C.gold, 0.6 + 0.4 * taken)}`, background: rgba(C.gold, 0.06 * taken), boxSizing: 'border-box'}} />
            <div style={{position: 'absolute', left: 1200 + i * 190, top: 520, width: 170, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>{['result', '1st part', '2nd part'][i]}</div>
            {taken > 0 ? <div style={{position: 'absolute', left: lerp(1200 + 3 * 190 + 40, 1200 + i * 190, taken), top: lerp(620, 452, taken), width: 170, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 800, color: C.gold}}>{names[i]}</div> : null}
          </React.Fragment>
        );
      })}
      {S.on('many') ? (
        <>
          <div style={{position: 'absolute', left: lerp(1840, 1774, S.ease('many', 16)), top: 452, fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 800, color: C.slate, opacity: S.lin('many', 8)}}>h_x</div>
          <div style={{position: 'absolute', left: 1200, top: 580, fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.gold, borderBottom: `3px solid ${C.gold}`, opacity: S.lin('many', 10, 14)}}>⚠ Too many ids provided</div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0204 Two notes
export const S0204: React.FC = () => {
  const S = useS();
  const fixed = S.on('split');
  const curve = S.on('cite') ? S.ease('cite', 16) * (fixed ? 1 - S.lin('split', 10, 6) : 1) : 0;
  const card: React.CSSProperties = {position: 'absolute', borderRadius: 18, background: P.panel, border: `2px solid ${rgba(C.slate, 0.35)}`, filter: 'brightness(0.82)', boxSizing: 'border-box', padding: '22px 30px'};
  const lines = fixed ? ['theorem f_spec … := by', '  unfold f', '  split', '  · step   -- g_spec', '  · …'] : ['theorem f_spec … := by', '  unfold f', '  step     -- f_spec ?'];
  return (
    <>
      <H color={C.slate}>Two notes</H>
      <In at="note1" x={100} y={310} w={860} h={430}>
        <div style={{...card, position: 'relative', width: 860, height: 430}}>
          <Lab x={30} y={18} s={22} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>the recursion trap</Lab>
          {lines.map((ln, i) => <LeanAt key={ln} x={30} y={64 + i * 50} t={ln} s={30} c={i === 0 ? C.gold : undefined} />)}
          <LeanAt x={30} y={340} t="def f … := if … then … else … f …" s={22} o={0.55} />
          {S.on('cite') && !fixed ? <Lab x={500} y={170} s={24} c={C.red} o={S.lin('cite', 10, 8)}>termination error</Lab> : null}
          {fixed ? <Lab x={500} y={170} s={24} c={C.green} o={S.lin('split', 10, 10)}>inner spec, not itself</Lab> : null}
        </div>
      </In>
      <Svg>
        {curve > 0 ? <path d={`M ${100 + 30 + 330} ${310 + 64 + 100 + 20} C ${100 + 600} ${310 + 64 + 120}, ${100 + 560} ${310 + 40}, ${100 + 30 + 300} ${310 + 64 + 18}`} fill="none" stroke={C.red} strokeWidth={4} opacity={curve} strokeDasharray="1200" strokeDashoffset={1200 * (1 - curve)} /> : null}
      </Svg>
      <In at="note2" x={1020} y={310} w={800} h={430}>
        <div style={{...card, position: 'relative', width: 800, height: 430}}>
          <Lab x={30} y={18} s={22} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>loops have lemmas</Lab>
          <LeanAt x={30} y={66} t="loop.spec_decr_nat" s={34} />
          <div style={{position: 'absolute', left: 30, top: 126, display: 'flex', gap: 12}}>
            <Pill c={C.blue}>measure : α → Nat</Pill><Pill c={C.teal}>inv</Pill><Pill c={C.gold}>post</Pill>
          </div>
          <LeanAt x={30} y={236} t="loop.spec" s={34} />
          <div style={{position: 'absolute', left: 30, top: 296}}><Pill c={C.violet} mono={false}>any well-founded measure</Pill></div>
        </div>
      </In>
      <RackCorner scene="S0204" />
    </>
  );
};

// ---------------------------------------------------------------- S0301 scalar_tac knows the bounds
const TYPES = ['U8', 'U16', 'U32', 'U64', 'U128', 'I8', 'I16', 'I32', 'I64', 'I128', 'Usize', 'Isize'];
export const S0301: React.FC = () => {
  const S = useS();
  const z = S.ease('zoom', 70); // 0 → 1: the line's right end goes from 10^3 to U32.max
  const lo = Math.log10(1000), hi = Math.log10(U32_MAX);
  const maxV = Math.pow(10, lerp(lo, hi, z));
  const X0 = 140, X1 = 1300, LY = 560;
  const px = (v: number) => X0 + (v / maxV) * (X1 - X0);
  const ticks = [1000, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9].filter(t => t <= maxV * 1.0001 && px(t) - X0 > 90);
  return (
    <>
      <H color={C.blue}>scalar_tac knows the bounds</H>
      <div style={{position: 'absolute', left: 100, top: 290, display: 'flex', gap: 10}}>
        {TYPES.map((t, i) => {
          const p = S.sp('types', i * 2);
          const up = t === 'U32' && S.on('u32') ? S.ease('u32', 14) : 0;
          return <div key={t} style={{opacity: S.on('types', i * 2) ? Math.min(1, p * 1.5) : 0, transform: `translateY(${-16 * up}px)`}}><Pill c={up > 0 ? C.gold : C.blue} s={26}>{t}</Pill></div>;
        })}
      </div>
      {S.on('zoom', -20) ? (
        <>
          <Svg>
            <line x1={X0} y1={LY} x2={X1} y2={LY} stroke={C.line} strokeWidth={5} strokeLinecap="round" opacity={S.lin('zoom', 10, -20)} />
            {ticks.map(t => (
              <g key={t} opacity={S.lin('zoom', 10, -20)}>
                <line x1={px(t)} y1={LY - 12} x2={px(t)} y2={LY + 12} stroke={C.dim} strokeWidth={3} />
                <text x={px(t)} y={LY + 48} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{t === 1000 ? '1,000' : `10${['⁴', '⁵', '⁶', '⁷', '⁸', '⁹'][Math.round(Math.log10(t)) - 4]}`}</text>
              </g>
            ))}
            <rect x={px(0)} y={LY - 40} width={Math.max(4, px(100) - px(0))} height={26} rx={8} fill={rgba(C.teal, 0.85)} opacity={S.lin('zoom', 10, -20)} />
          </Svg>
          <Lab x={px(0)} y={LY - 90} s={26} c={C.teal} o={S.lin('zoom', 10, -20) * (1 - z)}>x &lt; 100, so x + 1 ≤ 100</Lab>
          {z > 0.98 ? <Lab x={X1 - 330} y={LY - 80} s={30} c={C.gold} o={S.lin('zoom', 10, 70)}>U32.max = {U32_MAX_STR}</Lab> : null}
          {z > 0.98 ? <Lab x={X0} y={LY - 80} s={24} c={C.teal} o={S.lin('zoom', 10, 70)}>x + 1: a dot near 0</Lab> : null}
        </>
      ) : null}
      {S.on('zoom', -20) ? <GoalView x={100} y={690} w={760} s={28} hyps={[{t: 'h : x.val < 100', at: 'zoom', d: -20}]} goals={[{t: 'x.val + 1 ≤ U32.max', at: 'zoom', d: -16, closeAt: 'close'}]} /> : null}
      {S.on('close') ? <LeanAt x={900} y={760} t="scalar_tac" s={34} o={S.lin('close', 8)} /> : null}
      {S.on('weak') ? <div style={{position: 'absolute', left: 900, top: 840, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: S.lin('weak', 12)}}>Int ↔ Nat trouble? <span style={{fontFamily: monoStack(MONO), color: P.tactic}}>zify</span> · <span style={{fontFamily: monoStack(MONO), color: P.tactic}}>natify</span> · <span style={{fontFamily: monoStack(MONO), color: P.tactic}}>agrind</span></div> : null}
      <RackCorner scene="S0301" />
    </>
  );
};

// ---------------------------------------------------------------- S0302 simp_scalar tidies first
const Rewrite: React.FC<{y: number; cond: string; k: string; keep: string; drop: [string, string]}> = ({y, cond, k, keep, drop}) => {
  const S = useS();
  const tick = S.on(k) ? S.ease(k, 10) : 0;
  const fall = S.on(k) ? S.ease(k, 18, 14) : 0;
  const Dropped: React.FC<{t: string}> = ({t}) => <span style={{display: 'inline-block', whiteSpace: 'pre', color: C.slate, transform: `translateY(${70 * fall}px) rotate(${10 * fall}deg)`, opacity: 1 - fall}}>{t}</span>;
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: y, width: 270, height: 80, borderRadius: 14, border: `3px solid ${rgba(tick > 0 ? C.green : C.slate, 0.7)}`, background: rgba(C.green, 0.08 * tick), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.text, opacity: S.lin('two', 10)}}>
        {cond}{tick > 0 ? <span style={{color: C.green, fontFamily: FONT, fontWeight: 900, transform: `scale(${0.6 + 0.4 * tick})`}}>✓</span> : null}
      </div>
      {tick > 0 ? <Lab x={150} y={y + 90} s={20} c={C.green} o={tick}>scalar_tac proves it</Lab> : null}
      <div style={{position: 'absolute', left: 480, top: y + 6, fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 800, whiteSpace: 'pre', color: C.text, opacity: S.lin('two', 10)}}>
        <Dropped t={drop[0]} /><span style={{color: fall >= 1 ? C.gold : C.text}}>{keep}</span><Dropped t={drop[1]} />
      </div>
      {fall >= 1 ? <Lab x={480} y={y + 80} s={22} c={C.gold}>⇒ {keep}</Lab> : null}
    </>
  );
};
export const S0302: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.gold}>simp_scalar tidies first</H>
      <Lab x={140} y={290} s={24} c={C.dim} o={S.lin('two', 10)} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>side condition</Lab>
      <Lab x={480} y={290} s={24} c={C.dim} o={S.lin('two', 10)} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>expression</Lab>
      <Rewrite y={350} cond="a ≤ b" k="tick1" keep="a" drop={['min ', ' b']} />
      <Rewrite y={540} cond="a < n" k="tick2" keep="a" drop={['', ' % n']} />
      {S.on('extra') ? <LeanAt x={140} y={780} t="simp_scalar [my_lemma]" s={38} o={S.lin('extra', 10)} /> : null}
      <RackCorner scene="S0302" />
    </>
  );
};

// ---------------------------------------------------------------- S0303 Pause: which form?
export const S0303: React.FC = () => {
  const S = useS();
  const after = S.on('area');
  const snap = S.on('close') ? S.sp('close') : 0;
  return (
    <>
      <H color={C.amber}>Which form?</H>
      <GoalView x={100} y={300} w={980} s={34} hyps={[{t: 'hx : x.val < 100', at: 'goal'}, {t: 'hy : y.val < 100', at: 'goal', d: 4}]} goals={[{t: 'x.val * y.val ≤ 9801', at: 'goal', d: 8, closeAt: 'close'}]} />
      <Question x={100} y={590} at="q">Plain scalar_tac, or something more?</Question>
      <Ring x={1500} y={460} />
      {after ? (
        <>
          <AreaModel x={1180} y={300} side={99} a={99} b={99} at="area" maxPx={330} />
          <Lab x={100} y={800} s={28} c={C.gold} o={S.lin('area', 10, 40)}>99 × 99 = {NONLIN_MAX}: exactly the bound</Lab>
          {S.on('nonlin') ? <Lab x={100} y={850} s={28} c={C.amber} o={S.lin('nonlin', 10)}>a product of two unknowns: nonlinear</Lab> : null}
          {S.on('nonlin') ? <Lab x={100} y={895} s={24} c={C.dim} o={S.lin('nonlin', 10, 8)}>one side alone would be linear</Lab> : null}
          <div style={{position: 'absolute', left: 100, top: 700, fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 800, whiteSpace: 'pre', opacity: S.lin('area', 10)}}>
            <span style={{color: P.tactic}}>scalar_tac</span>
            {snap > 0 ? <span style={{display: 'inline-block', color: C.amber, transform: `translateX(${(1 - snap) * 80}px)`, opacity: Math.min(1, snap * 1.5)}}> +nonLin</span> : null}
          </div>
        </>
      ) : null}
      {after ? <RackCorner scene="S0303" at="area" /> : null}
    </>
  );
};
