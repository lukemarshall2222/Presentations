// Chapters 6 and 7: Too big to prove in one go; Before you write a spec (S0601–S0702).
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, interpolate, CL} from '../kit';
import {GoalView} from '../GoalView';
import {CodePanel, CodeLine, paintLean} from '../lean';
import {P, monoStack} from '../palette';
import {Illus, Lab, Fx, Counter, lerp} from '../motifs';
import {lineTop} from './a';

// the helper, as quoted from SymCrypt's Ntt.lean (not checked: Appendix A.5)
const FIVE = [
  'let i2 ← lift (core.num.U32.wrapping_mul a ntt.NEG_Q_INV_MOD_R)',
  'let inv ← lift (i2 &&& ntt.RMASK)',
  'let i3 ← inv * ntt.Q',
  'let i4 ← a + i3',
  'let a1 ← i4 >>> ntt.RLOG2',
];
const HELPER = ['private def reduce_add_mont_reduce (a : U32) : Result U32 := do', ...FIVE.map(l => '  ' + l), '  pure a1'].join('\n');

// ================================================================ S0601 Name a piece
export const S0601: React.FC = () => {
  const S = useS();
  const scroll = interpolate(S.f, [S.at('chain'), S.at('fix')], [0, -120], CL);
  const N = 22, A = 9; // the five real lines sit at A..A+4 of a long (dim, for example) chain
  const lit = S.lin('five', 12);
  const LH = 30, X = 100, Y = 280;
  const top5 = Y + 18 + A * LH + scroll;
  return (
    <>
      <H at={0}>Name a piece</H>
      <div style={{position: 'absolute', left: X, top: Y, width: 860, height: 640, overflow: 'hidden', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.slate, 0.35)}`}}>
        <div style={{position: 'absolute', left: 24, top: 18 + scroll}}>
          {Array.from({length: N}, (_, i) => {
            const real = i >= A && i < A + 5;
            const t = real ? FIVE[i - A] : `let t${i} ← …`;
            const o = real ? 0.35 + 0.65 * lit : 0.3;
            return <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 19, lineHeight: `${LH}px`, whiteSpace: 'pre', opacity: (real && S.on('name')) ? 1 - S.lin('name', 14) : o}}>{paintLean(t)}</div>;
          })}
        </div>
      </div>
      <Illus x={X} y={Y + 650} t="the chain: for example" o={S.lin(0, 10)} />
      <In at="chain" d={10} x={1000} y={Y} w={460}><GoalView x={0} y={0} w={460} h={300} s={22} goals={[{t: '(do let … ← …; …) ⦃ … ⦄'}]} noGoals={false} title="goal view, half height" /></In>
      {S.on('five') ? <>
        <div style={{position: 'absolute', left: X + 4, top: top5 - 4, width: 10, height: 5 * LH + 8, borderLeft: `5px solid ${C.gold}`, borderTop: `5px solid ${C.gold}`, borderBottom: `5px solid ${C.gold}`, borderRadius: '12px 0 0 12px', opacity: S.lin('five', 12, 10) * (1 - S.lin('name', 10, 20))}} />
        <Lab x={X + 22} y={top5 - 40} c={C.gold} s={24} mono o={S.lin('name', 10) * (1 - S.lin('name', 10, 20))}>reduce_add_mont_reduce</Lab>
      </> : null}
      <In at="name" d={14} x={1000} y={670} w={820}><CodePanel x={0} y={0} w={820} s={18} title="SymCrypt's Ntt.lean (as quoted)" code={HELPER} /></In>
      <In at="sym" x={1000} y={Y + 320} w={820}><T s={28} w={600}>SymCrypt: verified cryptography, proved with Aeneas</T></In>
    </>
  );
};

// ================================================================ S0602 The fold theorem
const LEFT = ['(do', ...FIVE.map(l => '  ' + l), '  f a1)'].join('\n');
const RIGHT = ['(do', '  let a1 ← reduce_add_mont_reduce a', '  f a1)'].join('\n');
const LEMMAS = [{k: 'assoc', t: 'bind_assoc_eq'}, {k: 'okx', t: 'bind_tc_ok'}, {k: 'pure', t: 'pure'}];
export const S0602: React.FC = () => {
  const S = useS();
  const p = (S.on('assoc') ? 1 / 3 * S.ease('assoc', 20) : 0) + (S.on('okx') ? 1 / 3 * S.ease('okx', 20) : 0) + (S.on('pure') ? 1 / 3 * S.ease('pure', 20) : 0);
  const fin = S.ease('match', 20);
  const q = Math.min(1, p + fin * (1 - p));
  const BW = 820, LBH = 330, RBH = 330;
  const box = (code: string) => (
    <div style={{position: 'absolute', inset: 0, background: '#1a2240', borderRadius: 16, padding: '18px 22px', boxSizing: 'border-box'}}>
      {code.split('\n').map((l, i) => <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 19, lineHeight: '34px', whiteSpace: 'pre'}}>{paintLean(l)}</div>)}
    </div>
  );
  return (
    <>
      <H at={0}>The fold theorem</H>
      <In at="sides" x={100} y={270} w={BW}>
        <Fx w={BW} h={LBH} effects={[colorCorrection({temperature: lerp(0.65, 0, q), contrast: lerp(1.55, 1, q), saturation: lerp(1.3, 1, q)})]}>{box(LEFT)}</Fx>
      </In>
      <In at="sides" d={10} x={1000} y={270} w={BW}>
        <Fx w={BW} h={RBH} effects={[colorCorrection({temperature: lerp(-0.65, 0, q), contrast: lerp(0.6, 1, q), exposure: lerp(0.4, 0, q)})]}>{box(RIGHT)}</Fx>
      </In>
      <div style={{position: 'absolute', left: 926, top: 400, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text, opacity: fin}}>=</div>
      <In at="simp" x={100} y={650} w={1720}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre', background: P.panel, borderRadius: 14, padding: '14px 24px', border: `2px solid ${rgba(C.teal, 0.4)}`}}>
          <span style={{color: P.tactic, fontWeight: 800}}>simp only </span><span style={{color: C.dim}}>[</span>
          <span style={{color: C.text}}>reduce_add_mont_reduce</span>
          {LEMMAS.map(l => <React.Fragment key={l.k}><span style={{color: C.dim}}>, </span><span style={{color: S.on(l.k) ? C.gold : C.slate, fontWeight: 700, background: S.on(l.k) ? rgba(C.gold, 0.15 * S.lin(l.k, 8)) : undefined, borderRadius: 6}}>{l.t}</span></React.Fragment>)}
          <span style={{color: C.dim}}>]</span>
        </div>
      </In>
      <In at="assoc" x={100} y={760}><T s={26} w={600}><span style={{color: C.gold}}>bind_assoc_eq</span>  <span style={{fontFamily: MONO}}>(x &gt;&gt;= f) &gt;&gt;= g = x &gt;&gt;= (fun a =&gt; f a &gt;&gt;= g)</span></T></In>
      <In at="okx" x={100} y={808}><T s={26} w={600}><span style={{color: C.gold}}>bind_tc_ok</span>  <span style={{fontFamily: MONO}}>(do let y ← .ok x; f y) = f x</span></T></In>
      <In at="pure" x={100} y={856}><T s={26} w={600}><span style={{color: C.gold}}>pure</span>  is ok, in Result</T></In>
      <In at="match" x={1300} y={800}><Illus t="both laws checked on a model" rel /></In>
    </>
  );
};

// ================================================================ S0603 Then prove the pieces
export const S0603: React.FC = () => {
  const S = useS();
  const sw = S.ease('swap', 18);
  const stepped = S.on('step');
  return (
    <>
      <H at={0}>Then prove the pieces</H>
      <div style={{position: 'absolute', left: 100, top: 290, width: 1040}}>
        <GoalView x={0} y={0} w={1040} s={22} hyps={[{t: 'a : U32'}, {t: 'a1 : U32', at: 'step'}, {t: 'h : (the helper\'s postcondition for a1)', at: 'step', d: 6}]}
          goals={[
            {t: '(do let i2 ← lift (…wrapping_mul a …); let inv ← …; let i3 ← …;', out: 'swap'},
            {t: '    let i4 ← …; let a1 ← i4 >>> ntt.RLOG2; f a1) ⦃ … ⦄', out: 'swap'},
            {t: '(do let a1 ← reduce_add_mont_reduce a; f a1) ⦃ … ⦄', at: 'swap', d: 6, out: 'step'},
            {t: 'f a1 ⦃ … ⦄', at: 'step', d: 8},
          ]} noGoals={false} />
      </div>
      <Counter x={1180} y={300} t={stepped ? '1 step ✓' : sw > 0.5 ? '1 step' : '5 steps'} c={sw > 0.5 ? C.green : C.amber} />
      <In at="swap" x={100} y={560}><CodeLine t="simp only [fold_reduce_add_mont_reduce]" s={28} abs={false} /></In>
      <In at="own" x={1180} y={420} w={640}>
        <div style={{background: P.panel, border: `2px solid ${rgba(C.green, 0.55)}`, borderRadius: 16, padding: '16px 22px'}}>
          <T s={24} w={700} c={C.dim} style={{textTransform: 'uppercase', letterSpacing: 1.5}}>the helper's own spec</T>
          <T s={26} w={600} style={{marginTop: 8}}>proved on its own, five binds long</T>
        </div>
      </In>
      <In at="own" d={10} x={1180} y={560} w={640}><GoalView x={0} y={0} w={640} s={22} goals={[{t: 'reduce_add_mont_reduce a ⦃ … ⦄', closeAt: S.at('own') + 30}]} title="its proof" /></In>
      <In at="step" x={100} y={640}><CodeLine t="step" s={30} abs={false} /></In>
    </>
  );
};

// ================================================================ S0701 Search first
const PLACES = [
  {k: 'same', t: 'same file / properties', a: 0.04, b: 0.2},
  {k: 'lib', t: 'library: U32.add_spec, Vec.push_spec, Array.index_usize_spec', a: 0.28, b: 0.52},
  {k: 'ext', t: 'FunsExternal.lean / TypesExternal.lean', a: 0.6, b: 0.72},
  {k: 'proved', t: 'already proved: @[step]', a: 0.78, b: 0.96},
];
const TICKS = [0.06, 0.11, 0.17, 0.3, 0.34, 0.39, 0.45, 0.5, 0.62, 0.69, 0.8, 0.83, 0.88, 0.93];
export const S0701: React.FC = () => {
  const S = useS();
  const X = 100, Y = 270, Hh = 560;
  const g = S.lin('look', 30, 20);
  return (
    <>
      <H at={0}>Search first</H>
      <div style={{position: 'absolute', left: X, top: Y, width: 300, height: Hh, background: P.panel, borderRadius: 12, border: `2px solid ${rgba(C.slate, 0.35)}`, overflow: 'hidden'}}>
        {Array.from({length: 40}, (_, i) => <div key={i} style={{height: 5, margin: '8px 16px', width: `${30 + ((i * 37) % 60)}%`, background: rgba(C.slate, 0.3), borderRadius: 3}} />)}
      </div>
      <div style={{position: 'absolute', left: X + 312, top: Y, width: 18, height: Hh, background: rgba(C.slate, 0.15), borderRadius: 9}} />
      {TICKS.map((t, i) => g > i / TICKS.length ? <div key={i} style={{position: 'absolute', left: X + 310, top: Y + t * Hh, width: 22, height: 6, background: C.gold, borderRadius: 3}} /> : null)}
      {PLACES.map(pl => S.on(pl.k) ? (
        <React.Fragment key={pl.k}>
          <div style={{position: 'absolute', left: X + 346, top: Y + pl.a * Hh, width: 14, height: (pl.b - pl.a) * Hh, borderRight: `4px solid ${C.teal}`, borderTop: `4px solid ${C.teal}`, borderBottom: `4px solid ${C.teal}`, borderRadius: '0 8px 8px 0', opacity: S.lin(pl.k, 10)}} />
          <In at={pl.k} x={X + 380} y={Y + ((pl.a + pl.b) / 2) * Hh - 20}><T s={30} w={700}>{pl.t}</T></In>
        </React.Fragment>
      ) : null)}
      <In at="look" x={X} y={Y + Hh + 20}><CodeLine t={'grep -r "@\\[step\\]" . --include="*.lean"'} lang="plain" s={28} c={C.text} abs={false} /></In>
      <In at="only" x={1180} y={680} w={640}>
        <div style={{background: P.panel, border: `2px solid ${rgba(C.gold, 0.5)}`, borderRadius: 16, padding: '18px 24px'}}>
          <T s={26} w={700} c={C.gold}>write a new spec only when</T>
          {['none exists', 'the existing one says less than you need', 'it is a helper you split out'].map((t, i) => <T key={i} s={26} w={500} style={{marginTop: 10}}>· {t}</T>)}
        </div>
      </In>
      <Illus x={X} y={Y - 40} t="a project file: for example" o={S.lin(0, 10)} />
    </>
  );
};

// ================================================================ S0702 A middle spec
const BOXES = [
  {t: 'Nist spec', sub: 'FIPS 203, the standard'},
  {t: 'Lean spec', sub: 'direct rendering, pure'},
  {t: 'Auxiliary spec', sub: 'follows the code, pure'},
  {t: 'Aeneas translation', sub: 'generated, in Result'},
];
export const S0702: React.FC = () => {
  const S = useS();
  const wb = S.ease('short', 30);
  const BW = 370, GAP = 80, X0 = 100, Y = 420;
  return (
    <>
      <H at={0}>A middle spec</H>
      <In at="hard" x={X0} y={280}><T s={32} w={600}>The standard and the generated code look nothing alike.</T></In>
      {BOXES.map((b, i) => {
        const temp = lerp(-1, 1, i / 3) * wb;
        return (
          <In key={i} at={i === 0 || i === 3 ? 'hard' : 'between'} d={i * 4} x={X0 + i * (BW + GAP)} y={Y} w={BW}>
            <Fx w={BW} h={200} effects={[whiteBalance({temperature: temp, tint: 0})]}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #b9bfcc, #8f97a8)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: '#0e1326'}}>{b.t}</div>
                <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#1d2540', marginTop: 8}}>{b.sub}</div>
              </div>
            </Fx>
          </In>
        );
      })}
      {[0, 1, 2].map(i => {
        const on = S.on('links', i * 14);
        const x = X0 + (i + 1) * BW + i * GAP;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x + 8, top: Y + 96, width: GAP - 16, height: 8, borderRadius: 4, background: on ? C.green : rgba(C.slate, 0.4)}} />
            <div style={{position: 'absolute', left: x + GAP / 2 - 12, top: Y + 52, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: on ? C.green : C.dim}}>{i + 1}</div>
          </React.Fragment>
        );
      })}
      <Svg>
        <Arrow x1={X0 + BW / 2} y1={Y + 220} x2={X0 + 3 * (BW + GAP) + BW / 2} y2={Y + 220} at="links" d={46} color={rgba(C.slate, 0.6)} w={4} dash bend={-90} />
      </Svg>
      {S.on('links', 60) ? <div style={{position: 'absolute', left: 960 - 40, top: Y + 270, fontFamily: FONT, fontSize: 70, fontWeight: 900, color: C.red, opacity: S.lin('links', 10, 60)}}>✕</div> : null}
      <In at="links" d={60} x={X0} y={Y + 380}><T s={30} w={600}>Prove each link separately: <span style={{color: C.green}}>neighbours look alike.</span></T></In>
    </>
  );
};
