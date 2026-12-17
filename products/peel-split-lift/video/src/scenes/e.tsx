import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, rgba, useS, H, In, Ring} from '../kit';
import {GoalView} from '../GoalView';
import {P, monoStack} from '../palette';
import {ToolRack, Fx, Illus, Lab, Question, lerp, clamp01} from '../motifs';
import {RackCorner, LeanAt, Pill} from './common';
import {DOUBLINGS, U32_MAX} from '../values';

// ---------------------------------------------------------------- S0702 simp, simp_all, tauto, decide
export const S0702: React.FC = () => {
  const S = useS();
  const hyps = (k: string, drop: boolean) => [
    {t: 'ha : a < 5', hl: drop ? undefined : k, hlUntil: drop ? undefined : 'tauto'},
    {t: 'hb : b < 10', out: drop ? k : undefined, hl: drop ? undefined : k, hlUntil: drop ? undefined : 'tauto', bad: drop ? k : undefined},
    {t: 'hc : c = a + b', hl: drop ? undefined : k, hlUntil: drop ? undefined : 'tauto'},
  ];
  const ticks = S.on('decide') ? Math.min(10, Math.floor((S.f - S.at('decide', 20)) / 6)) : -1;
  return (
    <>
      <H color={C.slate}>simp, simp_all, tauto, decide</H>
      <Illus x={100} y={262} o={S.lin('simpall', 10)} />
      <In at="simpall" x={100} y={300} w={560}>
        <div style={{position: 'relative', height: 330}}>
          <GoalView x={0} y={0} w={560} s={26} title="after simp_all" hyps={hyps('simpall', true).map(h => ({...h, out: h.out ? S.at('simpall') + 26 : undefined, bad: h.bad ? S.at('simpall') + 12 : undefined}))} goals={[{t: 'c < 15'}]} />
        </div>
      </In>
      {S.on('simpall', 40) ? <Lab x={110} y={600} s={24} c={C.red} o={S.lin('simpall', 10, 40)}>hb is gone, and still needed</Lab> : null}
      <In at="simpstar" x={700} y={300} w={560}>
        <div style={{position: 'relative', height: 330}}>
          <GoalView x={0} y={0} w={560} s={26} title="after simp [*]" hyps={hyps('simpstar', false)} goals={[{t: 'c < 15'}]} />
        </div>
      </In>
      {S.on('simpstar', 14) ? <Lab x={710} y={600} s={24} c={C.green} o={S.lin('simpstar', 10, 14)}>every hypothesis used, none removed</Lab> : null}
      {S.on('tauto') ? (
        <div style={{position: 'absolute', left: 1320, top: 320, display: 'flex', flexDirection: 'column', gap: 10, opacity: S.lin('tauto', 10)}}>
          <span style={{fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: P.goal}}>⊢ P ∧ Q → Q ∧ P</span>
          <span style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 800, color: P.tactic}}>tauto <span style={{fontFamily: FONT, color: C.green, opacity: S.lin('tauto', 8, 12)}}>✓</span></span>
        </div>
      ) : null}
      {S.on('decide') ? (
        <div style={{position: 'absolute', left: 1320, top: 480, opacity: S.lin('decide', 10)}}>
          <span style={{fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: P.goal}}>⊢ 2^10 = 1024</span>
          <div style={{marginTop: 14, fontFamily: monoStack(MONO), fontSize: 46, fontWeight: 800, color: C.amber}}>{ticks >= 0 ? DOUBLINGS[ticks] : 1}</div>
          {ticks >= 10 ? <div style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 800, color: P.tactic}}>decide <span style={{fontFamily: FONT, color: C.green}}>✓</span></div> : null}
        </div>
      ) : null}
      <RackCorner scene="S0702" />
    </>
  );
};

// ---------------------------------------------------------------- S0703 Pause: why not omega?
export const S0703: React.FC = () => {
  const S = useS();
  const after = S.on('tofu');
  const read = S.on('scalar') ? S.ease('scalar', 16) : 0;
  return (
    <>
      <H color={C.amber}>Why not omega?</H>
      <GoalView x={100} y={300} w={980} s={34} hyps={[{t: 'x : U32', at: 'goal'}, {t: 'h : x.val < 100', at: 'goal', d: 4}]} goals={[{t: 'x.val + 1 ≤ U32.max', at: 'goal', d: 8, closeAt: S.on('scalar', 30) ? 'scalar' : undefined}]} />
      <Question x={100} y={590} at="q">Why scalar_tac here, and not omega?</Question>
      <Ring x={1500} y={460} />
      {after ? (
        <div style={{position: 'absolute', left: 100, top: 700, opacity: S.lin('tofu', 10)}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12}}>{read > 0.5 ? 'as scalar_tac sees it' : 'as omega sees it'}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 800, color: P.goal, whiteSpace: 'pre'}}>
            <span>x.val</span>
            {read > 0 ? <span style={{opacity: read}}><Pill c={C.blue} s={24}>U32</Pill></span> : <span style={{display: 'inline-block', width: 60}} />}
            <span>+ 1 ≤</span>
            {read > 0.5 ? <span style={{color: C.gold}}>{U32_MAX}</span> : <span style={{display: 'inline-block', width: 46, height: 58, border: `4px solid ${C.dim}`, borderRadius: 4}} />}
          </div>
        </div>
      ) : null}
      {S.on('scalar', 40) ? <Lab x={100} y={900} s={30} c={C.amber} o={S.lin('scalar', 12, 40)}>keep omega out of Aeneas proofs</Lab> : null}
      {after ? <RackCorner scene="S0703" at="tofu" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0801 Per file, on and off
const Card: React.FC<{t: string; x: number; y: number; o?: number; grey?: number; c?: string}> = ({t, x, y, o = 1, grey = 0, c = C.teal}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '8px 14px', borderRadius: 10, background: rgba(grey > 0 ? C.dim : c, 0.12), border: `2px solid ${rgba(grey > 0 ? C.dim : c, 0.75)}`, fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, color: grey > 0 ? C.dim : C.text, whiteSpace: 'nowrap'}}>{t}</div>
);
const ATTRS = [
  {k: 'off', t: 'attribute [-step] UScalar.cast.step_spec'},
  {k: 'on', t: 'attribute [local step] UScalar.cast_inBounds_spec'},
  {k: 'more', t: 'attribute [local simp] my_custom_lemma'},
  {k: 'more', t: 'attribute [local simp_scalar] my_scalar_lemma', d: 18},
  {k: 'more', t: 'attribute [local simp_lists] my_list_lemma', d: 36},
];
export const S0801: React.FC = () => {
  const S = useS();
  const off = S.on('off') ? S.ease('off', 18, 10) : 0;
  const on = S.on('on') ? S.ease('on', 18, 10) : 0;
  const FX = 100, FY = 300;
  return (
    <>
      <H color={C.green}>Per file, on and off</H>
      <div style={{position: 'absolute', left: FX, top: FY, width: 1150, height: 640, borderRadius: 18, border: `3px dashed ${rgba(C.green, 0.6)}`, opacity: S.lin('file', 10)}} />
      <div style={{position: 'absolute', left: FX + 24, top: FY - 22, background: C.bg, padding: '0 12px', fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.green, opacity: S.lin('file', 10)}}>MyProof.lean · this file only</div>
      {ATTRS.map((a, i) => S.on(a.k, a.d ?? 0) ? <LeanAt key={i} x={FX + 30} y={FY + 30 + i * 46} t={a.t} s={26} o={S.lin(a.k, 10, a.d ?? 0)} /> : null)}
      {/* the step spec slot */}
      <div style={{position: 'absolute', left: FX + 30, top: FY + 290, width: 520, height: 300, borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.teal, 0.4)}`, opacity: S.lin('file', 10)}}>
        <Lab x={16} y={10} s={20} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>step specs</Lab>
      </div>
      <Card t="UScalar.cast.step_spec" x={FX + 50} y={FY + 340 + 265 * off} o={S.lin('file', 10) * (1 - 0.3 * off)} grey={off} />
      <Card t="U32.add_spec" x={FX + 50} y={FY + 400 - 60 * off + 60 * on} o={S.lin('file', 10)} />
      {S.on('on') ? <Card t="UScalar.cast_inBounds_spec" x={FX + 50 - 200 * (1 - on)} y={FY + 340} o={on} c={C.green} /> : null}
      {/* other slots, one card each */}
      {['simp', 'simp_scalar', 'simp_lists'].map((n, i) => (
        <div key={n} style={{position: 'absolute', left: FX + 590, top: FY + 290 + i * 104, width: 520, height: 90, borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.gold, 0.35)}`, opacity: S.lin('file', 10)}}>
          <Lab x={16} y={8} s={20} c={C.dim} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>{n}</Lab>
          {S.on('more', i * 18) ? <Card t={['my_custom_lemma', 'my_scalar_lemma', 'my_list_lemma'][i]} x={16} y={38} o={S.lin('more', 10, i * 18)} c={C.gold} /> : null}
        </div>
      ))}
      {/* another file, unchanged */}
      <In at="local" x={1320} y={FY} w={500}>
        <div style={{position: 'relative', height: 300, borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.4)}`, padding: 20, boxSizing: 'border-box'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.slate}}>Other.lean</div>
          <div style={{marginTop: 14, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>step specs</div>
          <div style={{position: 'relative', height: 120}}><Card t="UScalar.cast.step_spec" x={0} y={12} /><Card t="U32.add_spec" x={0} y={66} /></div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.green}}>unchanged: the switch is local</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0802 A setup line from older files (brightness)
export const S0802: React.FC = () => {
  const S = useS();
  const dim = S.on('dep') ? S.ease('dep', 30) : 0;
  const bang = S.on('today') ? S.ease('today', 14, 40) : 0;
  return (
    <>
      <H color={C.slate}>A setup line from older files</H>
      <In at="older" x={100} y={300} w={900}>
        <div style={{position: 'relative', height: 520, borderRadius: 18, background: P.panel, border: `2px solid ${rgba(C.slate, 0.4)}`}}>
          <Lab x={24} y={16} s={22} c={C.dim} mono>OldProof.lean</Lab>
          <Fx x={20} y={60} w={860} h={80} effects={[brightness({amount: -0.62 * dim})]}>
            <div style={{position: 'absolute', left: 10, top: 10, fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 800, color: C.text}}>#setup_aeneas_simps</div>
          </Fx>
          {dim > 0 ? <div style={{position: 'absolute', left: 560, top: 80, opacity: dim}}><Pill c={C.dim} mono={false} s={22}>deprecated</Pill></div> : null}
          {['prefer l[i]!  over  l[i]', 'set  ⇒  set!', 'two lemmas off'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 40, top: 180 + i * 70, fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.slate, opacity: S.lin('older', 10, 40 + i * 30) * (1 - 0.5 * dim)}}>· {t}</div>
          ))}
        </div>
      </In>
      <In at="today" x={1060} y={300} w={760}>
        <div style={{position: 'relative', height: 260}}>
          <Lab x={0} y={-8} s={22} c={C.green} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>today's default</Lab>
          <GoalView x={0} y={30} w={760} s={30} hyps={[{t: 'hi : i < l.length', at: 'today', d: 20}]} goals={[{t: bang >= 1 ? 'l[i] = v' : 'l[i]! = v'}]} noGoals={false} />
        </div>
      </In>
      {bang > 0 ? <Lab x={1060} y={600} s={26} c={C.green} o={bang}>in bounds: the ! drops off</Lab> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0901 The full rack
export const S0901: React.FC = () => {
  const S = useS();
  const pull = S.ease('pull', 40);
  const sc = lerp(2.1, 1.35, pull);
  const x = lerp(-180, 160, pull), y = lerp(80, 250, pull);
  return (
    <>
      <ToolRack x={x} y={y} scale={sc} scene="S0901" labelAt={{peel: 'peel', solve: 'solve', rewrite: 'rewrite', lift: 'lift', split: 'split'}} />
      <div style={{position: 'absolute', left: 1300, top: 300, opacity: S.lin('pull', 10, 30)}}>
        <GoalView x={0} y={0} w={520} s={24} hyps={[{t: 'h : x.val < 100'}]} goals={[{t: 'x.val + 1 ≤ U32.max', closeAt: 'pull'}]} />
      </div>
      {S.on('line') ? <div style={{position: 'absolute', left: 160, top: 920, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, opacity: S.lin('line', 14)}}>Read the goal, then pick the tool made for it.</div> : null}
    </>
  );
};
