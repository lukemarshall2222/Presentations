// Chapters 8 and 9: Three small traps; When you're stuck, read the goal (S0801–S0903).
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, Chip, interpolate, CL} from '../kit';
import {GoalView, GL} from '../GoalView';
import {CodePanel, CodeLine, paintLean} from '../lean';
import {P, monoStack} from '../palette';
import {Illus, Lab, Fx} from '../motifs';

// ================================================================ S0801 Subtraction stops at zero
export const S0801: React.FC = () => {
  const S = useS();
  return (
    <>
      <H at={0}>Subtraction stops at zero</H>
      {[{t: '#eval (3 : Nat) - 5', r: '0', c: C.amber, x: 160}, {t: '#eval (3 : Int) - 5', r: '-2', c: C.blue, x: 1000}].map((e, i) => (
        <React.Fragment key={i}>
          <In at="evals" d={i * 8} x={e.x} y={360} w={760}>
            <div style={{background: P.panel, borderRadius: 16, border: `2px solid ${rgba(e.c, 0.5)}`, padding: '24px 30px'}}><CodeLine t={e.t} s={44} abs={false} /></div>
          </In>
          <In at="trunc" d={i * 10} x={e.x + 40} y={520}><div style={{fontFamily: monoStack(MONO), fontSize: 110, fontWeight: 800, color: e.c}}>{e.r}</div></In>
        </React.Fragment>
      ))}
      <In at="trunc" d={24} x={160} y={720}><T s={40} w={700} c={C.amber}>Nat stops at zero.</T></In>
      <In at="trunc" d={24} x={1000} y={720}><T s={34} w={500} c={C.dim}>Int keeps going.</T></In>
    </>
  );
};

// ================================================================ S0802 Pause: the trap in n - 1
export const S0802: React.FC = () => {
  const S = useS();
  const ans = S.on('answer');
  return (
    <>
      <H at={0}>The trap in n minus one</H>
      <In at="spec" x={160} y={300} w={1500}>
        <div style={{background: P.panel, borderRadius: 16, border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '22px 30px'}}><CodeLine t="theorem my_spec (n : Nat) : some_function n ⦃ r => r = n - 1 ⦄" s={36} abs={false} /></div>
      </In>
      <In at="question" x={160} y={440}><T s={38} w={700} c={C.amber}>What does it claim when n = 0?</T></In>
      <Ring x={1620} y={560} />
      {ans ? <>
        <In at="answer" x={160} y={520}><CodeLine t="r = 0 - 1   ⇒   r = 0" s={40} abs={false} /></In>
        <In at="answer" d={10} x={760} y={530}><T s={30} w={600} c={C.red}>probably not what was meant</T></In>
      </> : null}
      {[{k: 'int', t: 'theorem my_spec (n : Int) : … ⦃ r => r = n - 1 ⦄'}, {k: 'pre', t: 'theorem my_spec (n : Nat) (h : n ≥ 1) : … ⦃ r => r = n - 1 ⦄'}, {k: 'add', t: 'z + y = x      -- instead of  z = x - y'}].map((fx, i) => (
        <In key={fx.k} at={fx.k} x={160} y={650 + i * 80} w={1600}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Chip color={C.green} size={26}>{`fix ${i + 1}`}</Chip><CodeLine t={fx.t} s={32} abs={false} /></div>
        </In>
      ))}
    </>
  );
};

// ================================================================ S0803 Two ways to index, and local switches
export const S0803: React.FC = () => {
  const S = useS();
  const bangGone = S.lin('today', 16, 10);
  const dot = (on: boolean, o: number) => <span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 11, background: on ? C.green : rgba(C.slate, 0.25), border: `2px solid ${on ? C.green : C.slate}`, opacity: o, boxShadow: on ? `0 0 14px ${C.green}` : undefined}} />;
  return (
    <>
      <H at={0}>Two ways to index, and local switches</H>
      {/* l[i]: tied to a bounds hypothesis */}
      <In at="two" x={140} y={300}><CodeLine t="h : i < l.length" s={30} c={P.hyp} abs={false} /></In>
      <In at="two" x={140} y={346}><div style={{width: 360, height: 2, background: P.rule}} /></In>
      <In at="two" x={200} y={380}><div style={{fontFamily: monoStack(MONO), fontSize: 64, fontWeight: 800, color: C.text}}>l[i]</div></In>
      <Svg><Arrow x1={260} y1={384} x2={220} y2={336} at="two" d={8} color={C.teal} w={3} head={false} /></Svg>
      <In at="two" x={140} y={480}><T s={26} c={C.dim} w={600}>needs a proof that i is in bounds</T></In>
      {/* l[i]!: nothing tied; out of range gives a default */}
      <In at="bang" x={700} y={380}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 64, fontWeight: 800, color: C.text}}>l[i]<span style={{opacity: 1 - bangGone, color: C.amber}}>!</span></div>
      </In>
      <In at="bang" d={8} x={700} y={480}><T s={26} c={C.dim} w={600}>no proof needed; out of range: <span style={{color: C.slate, border: `1px dashed ${C.slate}`, borderRadius: 8, padding: '0 10px'}}>default</span></T></In>
      <In at="today" x={700} y={300}><CodeLine t="h : i < l.length" s={30} c={P.hyp} abs={false} /></In>
      <In at="tut" x={140} y={570}><T s={28} w={600}>the tutorial's spec: <span style={{fontFamily: MONO, color: C.gold}}>x = l.toList[i.val]</span>, in bounds by its precondition</T></In>
      {/* the two attribute switches */}
      <In at="attr" x={140} y={680}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>{dot(false, 1)}<CodeLine t="attribute [-step] UScalar.cast.step_spec" s={30} abs={false} /></div>
      </In>
      <In at="on" x={140} y={740}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>{dot(true, 1)}<CodeLine t="attribute [local step] UScalar.cast_inBounds_spec" s={30} abs={false} /></div>
      </In>
      <In at="on" d={8} x={1240} y={746}><T s={24} c={C.dim} w={600}>for casts that can't overflow</T></In>
      <In at="safe" x={140} y={840}><T s={30} w={700}>simp_scalar, simp_lists: <span style={{color: C.green}}>rewriting, not searching</span> — many local lemmas are safe</T></In>
    </>
  );
};

// ================================================================ S0901 Look at the goal
export const KEYS = [
  {s: '←', c: C.teal}, {s: '≤', c: C.blue}, {s: '*', c: C.violet}, {s: '&&&', c: C.amber},
  {s: '%', c: C.green}, {s: '[i]', c: C.gold}, {s: '∧', c: C.red}, {s: 'if', c: C.slate},
];
export const S0901: React.FC = () => {
  const S = useS();
  const CX = 960, CY = 600, R = 330;
  return (
    <>
      <H at={0}>Look at the goal</H>
      <In at="stops" x={CX - 330} y={CY - 110} w={660}>
        <GoalView x={0} y={0} w={660} s={28} goals={[]} noGoals={false} count={false} title="goal view">
          <div style={{height: 70, border: `3px dashed ${rgba(C.slate, 0.6)}`, borderRadius: 12, marginTop: 6}} />
        </GoalView>
      </In>
      {KEYS.map((k, i) => {
        const a = -Math.PI / 2 + (i / KEYS.length) * Math.PI * 2;
        const x = CX + Math.cos(a) * (R + 120), y = CY + Math.sin(a) * R * 0.78;
        return (
          <In key={i} at="shape" d={i * 6} x={x - 60} y={y - 40} w={120} from="pop">
            <div style={{width: 120, height: 80, borderRadius: 16, border: `3px solid ${k.c}`, background: rgba(k.c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 800, color: k.c}}>{k.s}</div>
          </In>
        );
      })}
    </>
  );
};

// ================================================================ S0902 Shape by shape
// stand-in goals: for example; the modular identity is checked in check/check.py
const ROWS = [
  {k: 'bind', key: 0, g: 'a bind, let x ← f args; …', t: 'step, or step with ‹thm›; no spec? write one', ex: '(do let z ← x + y; …) ⦃ … ⦄'},
  {k: 'lin', key: 1, g: 'linear arithmetic', t: 'scalar_tac or agrind; not omega', ex: 'x.val + 1 ≤ U32.max'},
  {k: 'non', key: 2, g: 'nonlinear arithmetic', t: 'scalar_tac +nonLin', ex: 'x.val * y.val ≤ 9801'},
  {k: 'tidy', key: 1, g: 'arithmetic to tidy first', t: 'simp_scalar, then scalar_tac', ex: 'min a b + 1 ≤ b + 1'},
  {k: 'bits', key: 3, g: 'bitwise &&& ||| >>> <<<', t: 'bv_tac 32; for Nat goals, bvify 32 first', ex: '(x &&& 255#u32).val ≤ 255'},
  {k: 'mod', key: 4, g: 'modular, a % n', t: 'zmodify, then ring; bounds stay in Nat/Int', ex: '(a * b) % n = ((a % n) * (b % n)) % n'},
  {k: 'list', key: 5, g: 'list or array get/set', t: 'agrind; if slow, split indices, simp_lists [*]', ex: '(l.set i v)[j]! = l[j]!'},
  {k: 'conj', key: 6, g: 'a conjunction A ∧ B ∧ C', t: 'split_conjs <;> agrind', ex: 'A ∧ B ∧ C'},
  {k: 'if', key: 7, g: 'an if', t: 'simp_ifs or split', ex: '(if c then a else b) = …'},
];
export const S0902: React.FC = () => {
  const S = useS();
  const X = 100, Y = 270, W = 1120, RH = 62;
  let cur = -1; ROWS.forEach((r, i) => { if (S.on(r.k)) cur = i; });
  const story = S.on('byhand');
  return (
    <>
      <H at={0}>Shape by shape</H>
      {ROWS.map((r, i) => {
        if (!S.on(r.k)) return null;
        const active = i === cur && !story;
        const amt = active ? 0.9 * S.lin(r.k, 10) : -0.85;
        const k = KEYS[r.key];
        return (
          <div key={r.k} style={{position: 'absolute', left: X, top: Y + i * RH, opacity: S.lin(r.k, 8)}}>
            <Fx w={W} h={RH - 8} effects={[vibrance({amount: amt})]}>
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 18, background: rgba(k.c, 0.16), border: `2px solid ${rgba(k.c, 0.6)}`, borderRadius: 12, padding: '0 16px'}}>
                <span style={{width: 70, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: k.c}}>{k.s}</span>
                <span style={{width: 330, flexShrink: 0, fontFamily: FONT, fontSize: 23, fontWeight: 600, color: C.text}}>{r.g}</span>
                <span style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>{r.t}</span>
              </div>
            </Fx>
          </div>
        );
      })}
      {cur >= 0 && !story ? (
        <div style={{position: 'absolute', left: 1260, top: 270, width: 560}}>
          <GoalView x={0} y={0} w={560} s={22} goals={[{t: ROWS[cur].ex}]} noGoals={false} title="stand-in goal" />
          <div style={{position: 'absolute', top: 130}}><Illus t="for example" rel /></div>
        </div>
      ) : null}
      <In at="byhand" x={1260} y={270} w={560}><CodePanel x={0} y={0} w={560} s={20} title="moving to bit-vectors by hand" code={`have h_bv : … := by bv_tac 32
natify at h_bv
simp_scalar at h_bv`} /></In>
      <In at="ring" x={1260} y={470} w={560}><CodePanel x={0} y={0} w={560} s={20} title="congruences in ZMod" code={`zmodify
ring
-- e.g.
-- (a * b) % n = ((a % n) * (b % n)) % n`} /></In>
      <In at="ring" d={10} x={1260} y={700}><Illus t="identity checked on a model" rel /></In>
    </>
  );
};

// ================================================================ S0903 When nothing works
export const S0903: React.FC = () => {
  const S = useS();
  const still = S.on('still');
  const hyps: GL[] = [{t: 'h1 : a = b + 1'}, {t: 'h2 : b < 10'}, {t: 'h3 : c = 2 * a'}, {t: 'h4 : d = c'}];
  return (
    <>
      <H at={0}>When nothing works</H>
      {!still ? (
        <div style={{position: 'absolute', left: 100, top: 290, width: 1000}}>
          <GoalView x={0} y={0} w={1000} s={28} hyps={hyps} goals={[
            {t: 'd < 2 * (b + 1) + 1', out: 'simp'},
            {t: '2 * (b + 1) < 2 * (b + 1) + 1', at: 'simp', d: 18, closeAt: 'agrind'},
          ]} />
        </div>
      ) : (
        <div style={{position: 'absolute', left: 100, top: 290, width: 1000}}>
          <GoalView x={0} y={0} w={1000} s={28} hyps={[{t: 'h : P x'}, {t: 'key : Q x', at: 'have', c: C.gold}]} goals={[{t: 'R (f x)'}]} noGoals={false} />
        </div>
      )}
      {!still ? <Svg>{hyps.map((_, i) => <Arrow key={i} x1={700} y1={360 + i * 40} x2={600} y2={540} at="simp" d={i * 3} color={rgba(C.teal, 0.8)} w={3} bend={30} />)}</Svg> : null}
      <In at="simp" x={1180} y={300}><CodeLine t="simp [*]" s={34} abs={false} /></In>
      <In at="agrind" x={1180} y={360}><CodeLine t="agrind" s={34} abs={false} /></In>
      <In at="agrind" d={8} x={1180} y={420} w={640}><T s={24} c={C.dim} w={600}>simplifying with every hypothesis first sometimes lets grind through</T></In>
      <In at="have" x={1180} y={520}><CodeLine t="have key : Q x := …" s={30} abs={false} /></In>
      {still ? <In at="weak" x={1180} y={620} w={640}>
        <div style={{background: P.panel, borderRadius: 14, padding: '14px 20px', border: `2px solid ${rgba(C.red, 0.3 + 0.7 * Math.abs(Math.sin((S.f - S.at('weak')) / 6)) * (S.f - S.at('weak') < 40 ? 1 : 0))}`}}>
          <CodeLine t="theorem t (x : α) (h : P x) : …" s={26} abs={false} />
          <T s={22} c={C.dim} w={600} style={{marginTop: 6}}>is h strong enough to be true?</T>
        </div>
      </In> : null}
      <Illus x={100} y={250} t="for example" o={S.lin(0, 10)} />
    </>
  );
};
