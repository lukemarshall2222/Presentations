// Chapters 4 and 5: The recursion trap; Loops (S0401–S0504).
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, Chip, interpolate, CL} from '../kit';
import {GoalView, GL} from '../GoalView';
import {CodePanel, CodeLine} from '../lean';
import {P, monoStack} from '../palette';
import {SpecTable, Illus, Lab, Fx, Cells, Counter} from '../motifs';
import {rustZero, zeroLoop, zeroLoopSpec} from '../code';
import {lineTop} from './a';

const REC_FN = `def my_recursive_fn (l : List U32) : Result U32 := do
  match l with
  | [] => ok 0#u32
  | x :: tl => …  my_recursive_fn tl  …`;

// ================================================================ S0401 Finished, then rejected
export const S0401: React.FC = () => {
  const S = useS();
  const ang = 8 * S.ease('error', 26, 6);
  const W = 860, Hh = 380;
  return (
    <>
      <H at={0}>Finished, then rejected</H>
      <CodePanel x={100} y={300} w={820} s={26} title="the function (sketch)" code={REC_FN} hl={[{at: 'match', a: 2, b: 2, c: C.amber}]} />
      <Illus x={100} y={540} t="for example" o={S.lin(0, 10)} />
      <div style={{position: 'absolute', left: 980, top: 300}}>
        <Fx w={W} h={Hh} effects={[skew({x: -ang, y: 0, origin: [0.5, 1]})]}>
          <div style={{position: 'absolute', left: 14, top: 10, width: W - 28, height: Hh - 24, borderRadius: 18, background: '#121a33', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
          <div style={{position: 'absolute', left: 40, top: 30, width: W - 80}}>
            <CodeLine t="theorem my_recursive_fn_spec … := by" s={26} abs={false} />
            <div style={{opacity: S.lin('proof', 10)}}><CodeLine t="  unfold my_recursive_fn" s={26} abs={false} /></div>
            <div style={{opacity: S.lin('proof', 10, 14)}}><CodeLine t="  step" s={26} abs={false} /></div>
          </div>
          <GoalView x={40} y={170} w={W - 80} s={26} goals={[{t: 'my_recursive_fn l ⦃ r => P r ⦄', closeAt: 'accept'}]} />
        </Fx>
      </div>
      <In at="error" x={980} y={720} w={W}>
        <div style={{background: rgba(C.red, 0.16), border: `2px solid ${C.red}`, borderRadius: 14, padding: '16px 24px', fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.red}}>error: fail to show termination for my_recursive_fn</div>
      </In>
      <In at="match" x={100} y={600}><T s={30} w={600}>It happens when the body starts with a <span style={{color: C.amber, fontFamily: MONO}}>match</span> or an <span style={{color: C.amber, fontFamily: MONO}}>if</span>.</T></In>
    </>
  );
};

// ================================================================ S0402 Pause: what did step use?
export const S0402: React.FC = () => {
  const S = useS();
  const ans = S.on('answer');
  const blink = Math.floor(S.f / 15) % 2 === 0 ? 1 : 0.2;
  return (
    <>
      <H at={0}>What did step use?</H>
      <In at="question" x={100} y={300}><T s={40} w={700} c={C.amber}>unfold f; step "finishes", then: termination error.</T><T s={40} w={700} style={{marginTop: 14}}>What did step use?</T></In>
      <Ring x={1600} y={420} />
      {ans ? <>
        <In at="answer" x={100} y={520} w={900}>
          <div style={{background: P.panel, border: `2px solid ${rgba(C.slate, 0.4)}`, borderRadius: 16, padding: '18px 26px'}}>
            <CodeLine t="@[step]" s={28} abs={false} />
            <CodeLine t="theorem my_recursive_fn_spec … := by" s={28} abs={false} />
            <CodeLine t="  unfold my_recursive_fn" s={28} abs={false} />
            <div style={{display: 'flex', alignItems: 'center'}}><CodeLine t="  step" s={28} abs={false} /><span style={{display: 'inline-block', width: 4, height: 34, background: C.gold, marginLeft: 6, opacity: blink}} /></div>
          </div>
        </In>
        <In at="looks" x={1100} y={540}><SpecTable x={0} y={0} w={700} rows={[{f: 'my_recursive_fn', spec: 'my_recursive_fn_spec', lit: 'looks'}]} /></In>
        <Svg>
          <Arrow x1={280} y1={700} x2={1100} y2={650} at="looks" d={10} color={C.gold} w={4} bend={-60} />
          <Arrow x1={1450} y1={680} x2={560} y2={590} at="self" color={C.red} w={4} bend={-120} />
        </Svg>
        <In at="self" d={14} x={1100} y={760}><T s={32} w={700} c={C.red}>the spec being written: circular</T></In>
      </> : null}
    </>
  );
};

// ================================================================ S0403 Split first
const FIXED = `unfold my_recursive_fn
split
. step    -- first branch
  ...
. step    -- second branch
  ...`;
export const S0403: React.FC = () => {
  const S = useS();
  const cut = S.ease('split', 20);
  return (
    <>
      <H at={0}>Split first</H>
      <In at="fix" x={100} y={300} w={760}><CodePanel x={0} y={0} w={760} s={30} title="the fixed proof" code={FIXED} show={i => i === 0 ? 1 : i === 1 ? S.lin('split', 8) : S.lin('calls', 8, (i - 2) * 6)} /></In>
      {/* the goal card, cleaved by the if */}
      <div style={{position: 'absolute', left: 960, top: 300, width: 860, height: 520}}>
        {cut < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - cut}}>
          <GoalView x={0} y={0} w={860} s={26} goals={[{t: '(match l with | [] => … | x :: tl => …) ⦃ r => P r ⦄'}]} noGoals={false} />
        </div> : null}
        {S.on('split') ? <>
          <div style={{position: 'absolute', left: 0, top: 120 * cut, width: 420, opacity: cut, transform: `rotate(${-3 * (1 - cut)}deg)`}}>
            <GoalView x={0} y={0} w={420} s={20} title="first branch" goals={[{t: 'ok 0#u32 ⦃ r => P r ⦄'}]} noGoals={false} />
          </div>
          <div style={{position: 'absolute', left: 440, top: 120 * cut, width: 420, opacity: cut, transform: `rotate(${3 * (1 - cut)}deg)`}}>
            <GoalView x={0} y={0} w={420} s={20} title="second branch" goals={[{t: '(… my_recursive_fn tl …) ⦃ … ⦄'}]} noGoals={false} />
          </div>
          <div style={{position: 'absolute', left: 428, top: -20, width: 4, height: 300 * cut, background: C.amber, borderRadius: 2, opacity: 1 - S.lin('calls', 10)}} />
        </> : null}
        <In at="calls" x={0} y={300}><T s={26} w={600}><span style={{color: C.teal, fontFamily: MONO}}>step</span> applies the real callees' specs</T></In>
        <In at="calls" d={8} x={440} y={340}><T s={24} c={C.dim} w={600}>(the recursive call is under its branch now)</T></In>
      </div>
      <Illus x={100} y={640} t="for example" o={S.lin(0, 10)} />
    </>
  );
};

// ================================================================ S0501 Every loop gets its own theorem
export const S0501: React.FC = () => {
  const S = useS();
  const s = 20;
  const LX = 860, LY = 280;
  const own = S.ease('own', 22);
  return (
    <>
      <H at={0}>Every loop gets its own theorem</H>
      <CodePanel x={100} y={LY} w={680} s={28} lang="rust" title="lib.rs" code={rustZero} />
      <In at="own" x={LX} y={LY} w={960}><CodePanel x={0} y={0} w={960} s={s} title="zero_loop (generated)" code={zeroLoop} hl={[{at: 'own', a: 13, b: 13, c: C.teal}]} /></In>
      <Svg>
        {/* the Rust loop's back edge, then the same edge on the Lean function */}
        <g opacity={1 - own}><Arrow x1={110} y1={LY + lineTop(28, 4) + 20} x2={110} y2={LY + lineTop(28, 2) + 20} at={0} color={C.amber} w={4} bend={60} /></g>
        <Arrow x1={LX + 10} y1={LY + lineTop(s, 12) + 16} x2={LX + 10} y2={LY + lineTop(s, 0) + 16} at="own" d={16} color={C.teal} w={4} bend={70} />
      </Svg>
      <In at="inv" x={100} y={820} w={1720}>
        <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
          <div style={{border: `2px solid ${C.gold}`, borderRadius: 12, padding: '10px 18px', background: rgba(C.gold, 0.1)}}><CodeLine t="(h : i.val ≤ x.length)" s={26} abs={false} /></div>
          <div style={{border: `2px solid ${C.gold}`, borderRadius: 12, padding: '10px 18px', background: rgba(C.gold, 0.1)}}><CodeLine t="⦃ x' => same length ∧ before i unchanged ∧ from i on zero ⦄" s={26} abs={false} /></div>
        </div>
        <T s={30} w={800} c={C.gold} style={{marginTop: 12}}>the invariant: true every time round</T>
      </In>
    </>
  );
};

// ================================================================ S0502 Shape one: a recursive loop function
// modelled (check/check.py): from i = 1 on [5, 7, 9, 11], measure 3, 2, 1, 0; result [5, 0, 0, 0]
export const S0502: React.FC = () => {
  const S = useS();
  const z0 = S.at('zero');
  const pass = S.on('zero') ? Math.min(3, Math.floor((S.f - z0) / 16) + (S.f - z0 >= 0 ? 0 : 0)) : 0;
  const done = (j: number) => S.on('zero') && S.f - z0 >= 16 * (j - 1) + 8;
  const vals = [5, 7, 9, 11].map((v, j) => j >= 1 && done(j) ? 0 : v);
  const zeroed = [1, 2, 3].filter(j => done(j)).length;
  const meas = 3 - zeroed;
  const CX = 260, CY = 420, CW = 150;
  const bL = CX + (1 + zeroed) * (CW + 14), bR = CX + 4 * (CW + 14) - 14;
  return (
    <>
      <H at={0}>Shape one: a loop function that calls itself</H>
      <In at="calls" x={100} y={270}><T s={30} w={600}>if <span style={{fontFamily: MONO, color: C.gold}}>i ≤ x.length</span>: same length · cells before i unchanged · <span style={{color: C.gold}}>cells from i on are zero</span></T></In>
      <Cells x={CX} y={CY} vals={vals} cw={CW} ch={110} s={50} lit={j => j >= 1 && done(j) ? 1 : 0} />
      {[0, 1, 2, 3].map(j => <Lab key={j} x={CX + j * (CW + 14)} y={CY + 122} w={CW} center mono s={22}>{`x[${j}]`}</Lab>)}
      <Lab x={CX + 1 * (CW + 14)} y={CY - 70} c={C.teal} s={26}>i starts at 1</Lab>
      {meas > 0 ? <>
        <div style={{position: 'absolute', left: bL, top: CY - 28, width: bR - bL, height: 16, borderTop: `4px solid ${C.amber}`, borderLeft: `4px solid ${C.amber}`, borderRight: `4px solid ${C.amber}`, borderRadius: '8px 8px 0 0'}} />
        <Lab x={bR + 20} y={CY - 44} c={C.amber} s={28} mono>{`x.length - i = ${meas}`}</Lab>
      </> : <Lab x={bR + 20} y={CY - 44} c={C.amber} s={28} mono o={S.lin('zero', 10, 60)}>x.length - i = 0</Lab>}
      <Illus x={1660} y={210} t="modelled run" o={S.lin('calls', 10)} />
      <In at="proof" x={100} y={640} w={760}>
        <CodePanel x={0} y={0} w={760} s={24} title="zero_loop_spec, condensed" code={`unfold zero_loop
simp
split
. step as ⟨ _, index_back ⟩
  step as ⟨ i1 ⟩
  step as ⟨ x1, _, hSame, hZero ⟩   -- the recursive call
  …`} hl={[{at: 'safe', a: 6, b: 6, c: C.teal}]} />
      </In>
      <In at="safe" d={8} x={900} y={700}><T s={28} w={600}>here <span style={{color: C.teal, fontFamily: MONO}}>step</span> uses the theorem being proved: <span style={{color: C.green}}>safe, because something shrinks</span></T></In>
      <In at="term" x={900} y={800} w={920}>
        <CodePanel x={0} y={0} w={920} s={28} title="the last two lines" code={`termination_by x.length - i.val
decreasing_by scalar_decr_tac`} hl={[{at: 'term', a: 1, b: 1, c: C.amber, until: 'dec'}, {at: 'dec', a: 2, b: 2, c: C.green}]} />
      </In>
    </>
  );
};

// ================================================================ S0503 Shape two: the loop combinator
const LSD = `theorem loop.spec_decr_nat
  (measure : α → Nat) (inv : α → Prop) (post : β → Prop)
  (body : α → Result (ControlFlow α β)) (x : α)
  (hBody : ∀ x, inv x → body x ⦃ r =>
    match r with
    | .done y => post y
    | .cont x' => inv x' ∧ measure x' < measure x ⦄)
  (hInv : inv x) :
  loop body x ⦃ post ⦄`;
export const S0503: React.FC = () => {
  const S = useS();
  const s = 28, X = 100, Y = 270;
  const ty = (i: number) => Y + lineTop(s, i) + s * 0.7;
  const cw = s * 0.6, x0 = X + 2 + 6 + s * 0.9;
  const ing = [{k: 'measure', c: C.amber, col: 3, n: 7}, {k: 'inv', c: C.teal, col: 23, n: 3}, {k: 'post', c: C.violet, col: 40, n: 4}];
  return (
    <>
      <H at={0}>Shape two: the loop combinator</H>
      <CodePanel x={X} y={Y} w={1080} s={s} title="Aeneas/Std/WP.lean" code={LSD} hl={[{at: 'body', a: 4, b: 7, c: C.gold}]} />
      {ing.map(g => S.on(g.k) ? <div key={g.k} style={{position: 'absolute', left: x0 + g.col * cw - 4, top: Y + lineTop(s, 1) - 2, width: g.n * cw + 8, height: s * 1.4 + 4, border: `3px solid ${g.c}`, borderRadius: 8, background: rgba(g.c, 0.12), opacity: S.lin(g.k, 8), transform: `translateY(${(1 - S.sp(g.k)) * -30}px)`}} /> : null)}
      <In at="shape" x={1260} y={280} w={560}>
        <div style={{background: P.panel, border: `2px solid ${rgba(C.slate, 0.4)}`, borderRadius: 16, padding: '18px 24px'}}>
          <T s={26} w={700}>loop body x</T>
          <T s={24} w={500} c={C.dim} style={{marginTop: 8}}>the body returns</T>
          <div style={{marginTop: 8}}><CodeLine t=".done y   -- stop with y" s={24} abs={false} /></div>
          <div><CodeLine t=".cont x'  -- go round with x'" s={24} abs={false} /></div>
        </div>
      </In>
      <In at="body" d={10} x={1260} y={560}><div style={{border: `3px solid ${C.violet}`, borderRadius: 14, padding: '10px 22px', fontFamily: MONO, fontSize: 28, color: C.violet}}>exit: post y</div></In>
      <Svg>
        <Arrow x1={X + 560} y1={ty(5)} x2={1260} y2={590} at="body" d={10} color={C.violet} w={4} bend={-30} />
        <Arrow x1={X + 860} y1={ty(6)} x2={X + 760} y2={ty(3)} at="body" d={20} color={C.teal} w={4} bend={-120} />
      </Svg>
      <In at="body" d={20} x={1260} y={660} w={560}><T s={26} w={600}><span style={{color: C.teal}}>round again</span> with <span style={{fontFamily: MONO}}>inv x'</span> and a smaller measure</T></In>
      <In at="general" x={X} y={Y + lineTop(s, 9) + 50}><CodeLine t="loop.spec   -- the general version: any well-founded measure" s={26} o={0.6} abs={false} /></In>
    </>
  );
};

// ================================================================ S0504 The recipe
const COND = zeroLoopSpec.split('\n');
const pick: (number | string)[] = [2, 3, 4, 5, 6, '  …', 10, 11, 12, '  …', 25, 26, 27];
export const S0504: React.FC = () => {
  const S = useS();
  const s = 18, X = 960, Y = 260;
  const lines = pick.map(i => typeof i === 'string' ? i : COND[i]);
  const ly = (k: number) => Y + lineTop(s, k) + s * 0.7;
  const steps = [
    {k: 'name', t: 'name the invariant', to: [0, 1]},
    {k: 'choose', t: 'choose a measure', to: [11]},
    {k: 'apply', t: 'apply the lemma', to: []},
    {k: 'keeps', t: 'keep the invariant, lower the measure', to: [8, 12]},
    {k: 'gives', t: 'give the postcondition when done', to: [10]},
  ];
  return (
    <>
      <H at={0}>The recipe</H>
      <CodePanel x={X} y={Y} w={880} s={s} title="zero_loop_spec (selected lines)" code={lines.join('\n')} />
      {steps.map((st, j) => (
        <In key={st.k} at={st.k} x={100} y={300 + j * 110}><Chip color={j === 2 ? C.slate : C.gold} size={30}>{`${j + 1}  ${st.t}`}</Chip></In>
      ))}
      <Svg>
        {steps.flatMap((st, j) => st.to.map((k, q) => <Arrow key={st.k + q} x1={740} y1={325 + j * 110} x2={X - 4} y2={ly(k)} at={st.k} d={6 + q * 6} color={C.gold} w={3} bend={20} />))}
      </Svg>
      <In at="apply" d={6} x={100} y={300 + 2 * 110 + 62}><T s={22} c={C.dim} w={600}>in the loop shape: loop.spec_decr_nat</T></In>
    </>
  );
};
