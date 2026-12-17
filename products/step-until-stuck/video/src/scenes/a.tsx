// Chapters 0 and 1: Cold open; What you are proving about (S0001–S0103).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, interpolate, CL} from '../kit';
import {GoalView, GL} from '../GoalView';
import {CodePanel, CodeLine} from '../lean';
import {P, monoStack} from '../palette';
import {SpecTable, Illus, Lab} from '../motifs';
import {choose, rustChoose} from '../code';

/** Line geometry of a CodePanel with a title (s = font size): top of 0-based line i, relative to the panel's y. */
export const lineTop = (s: number, i: number, title = true) => (title ? s * 0.78 * 1.25 + s * 0.6 + 2 : 0) + s * 0.45 + s * 1.4 * i;

// ================================================================ S0001 A proof that writes itself, then doesn't
export const S0001: React.FC = () => {
  const S = useS();
  const r = S.at('run'), w = S.at('wall');
  const leftGoals: GL[] = [
    {t: 'x.val + y.val ≤ U32.max', at: 'spec', closeAt: r + 14},
    {t: 'z.val = x.val + y.val', at: 'spec', closeAt: r + 30},
    {t: 'w.val = 2 * z.val', at: 'spec', closeAt: r + 46},
  ];
  const rightGoals: GL[] = [
    'i1.val = i.val - 1',
    '(back x\').toList = l.toList.set i.val x\'',
    'x = l.toList[i.val]',
    'tl.toList.length = l.toList.length - 1',
    'i.val - 1 < tl.toList.length',
  ].map((t, k) => ({t, at: w + k * 9}));
  const typed = (k: string, n: number) => Math.round(n * S.lin(k, 12));
  return (
    <>
      <H at={0}>A proof that writes itself, then doesn't</H>
      <In at="spec" x={100} y={290}><CodeLine t={'my_function x ⦃ r => P r ⦄ := by'} s={30} abs={false} /></In>
      <In at="spec" x={100} y={340}><CodeLine t={'  ' + 'step*'.slice(0, typed('run', 5))} s={30} abs={false} /></In>
      {S.on('spec') ? <GoalView x={100} y={400} w={820} s={28} goals={leftGoals} /> : null}
      <In at="next" x={1000} y={290}><CodeLine t={'my_other_function x ⦃ r => Q r ⦄ := by'} s={30} abs={false} /></In>
      <In at="next" x={1000} y={340}><CodeLine t={'  ' + 'step*'.slice(0, typed('next', 5))} s={30} abs={false} /></In>
      {S.on('next') ? (
        <div style={{position: 'absolute', left: 1000, top: 400, width: 820, height: 236, overflow: 'hidden', borderRadius: 18}}>
          <GoalView x={0} y={0} w={820} s={28} goals={rightGoals} style={{minHeight: 236}} />
        </div>
      ) : null}
      {S.on('wall', 50) ? <div style={{position: 'absolute', left: 1000, top: 632, width: 820, height: 6, background: `linear-gradient(90deg, ${rgba(C.red, 0)}, ${rgba(C.red, 0.8)}, ${rgba(C.red, 0)})`, opacity: S.lin('wall', 10, 50)}} /> : null}
      <In at="wall" d={50} x={1000} y={656}><T s={26} c={C.red} w={700}>two more goals below the edge</T></In>
      <In at="strat" x={100} y={850}><T s={38} w={700}>A rhythm for most functions, <span style={{color: C.teal}}>and moves for when it fails.</span></T></In>
      <Illus x={1660} y={160} o={S.lin('spec', 10)} />
    </>
  );
};

// ================================================================ S0002 Title and road map
export const S0002: React.FC = () => {
  const S = useS();
  const g = S.ease('map', 26);
  const X0 = 960 - 700 * g, X1 = 960 + 700 * g, Y = 690;
  const stops = [
    {k: 'rhythm', t: 'the rhythm', sub: 'unfold, step', x: 360},
    {k: 'traps', t: 'the traps', sub: 'recursion, subtraction', x: 760},
    {k: 'big', t: 'the big cases', sub: 'loops, big functions, layers', x: 1160},
    {k: 'stuck', t: 'when stuck', sub: 'read the goal', x: 1560},
  ];
  return (
    <>
      <In at="title" x={0} y={210} w={1920}>
        <T s={130} w={800} center lh={1}>Step Until <span style={{color: C.teal}}>Stuck</span></T>
        <T s={40} w={500} c={C.dim} center style={{marginTop: 18}}>Proof strategies for Aeneas-generated Lean</T>
      </In>
      {/* the goal view's rule, stretched into the road map */}
      {S.on('map') ? <div style={{position: 'absolute', left: X0, top: Y, width: X1 - X0, height: 4, borderRadius: 2, background: P.rule}} /> : null}
      {!S.on('map') ? <In at="title" d={14} x={660} y={560} w={600}><GoalView x={0} y={0} w={600} s={26} goals={[]} title="goal view" noGoals={false} /></In> : null}
      {stops.map(st => S.on(st.k) ? (
        <React.Fragment key={st.k}>
          <div style={{position: 'absolute', left: st.x - 3, top: Y - 34 + 30 * (1 - S.sp(st.k)), width: 6, height: 34, background: C.teal, borderRadius: 3, opacity: S.lin(st.k, 8)}} />
          <In at={st.k} x={st.x - 200} y={Y - 128} w={400}><T s={40} w={800} center>{st.t}</T><T s={26} w={500} c={C.dim} center style={{marginTop: 4}}>{st.sub}</T></In>
        </React.Fragment>
      ) : null)}
    </>
  );
};

// ================================================================ S0101 Forty seconds of Aeneas
export const S0101: React.FC = () => {
  const S = useS();
  const s = 22, RX = 80, RY = 300, LX = 1130, LY = 300;
  const morph = S.ease('pure', 24);
  const yL = (i: number) => LY + lineTop(s, i) + s * 0.7;
  const yR = (i: number) => RY + lineTop(s, i) + s * 0.7;
  return (
    <>
      <H at={0}>Forty seconds of Aeneas</H>
      <CodePanel x={RX} y={RY} w={1020} s={s} lang="rust" title="lib.rs" code={rustChoose} />
      <CodePanel x={LX} y={LY} w={710} s={s} title="Tutorial.lean (generated)" code={choose}
        hl={[{at: 'ok', a: 7, b: 7, c: C.green, until: 'fail'}, {at: 'back', a: 6, b: 8, c: C.violet}]} />
      {/* return type: &'a mut T becomes Result (T × (T → (T × T))) */}
      <div style={{position: 'absolute', left: RX, top: 700, width: 1720}}>
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - morph}}><CodeLine t={"returns  &'a mut T"} lang="rust" s={34} abs={false} /></div>
        <div style={{position: 'absolute', left: 0, top: 0, opacity: morph}}><CodeLine t={'returns  Result (T × (T → (T × T)))'} s={34} abs={false} /></div>
      </div>
      <In at="ok" x={RX} y={780}><T s={30} w={600}><span style={{color: C.green, fontFamily: MONO}}>ok v</span>: it succeeded with v</T></In>
      <In at="fail" x={RX} y={830}><T s={30} w={600}><span style={{color: C.red, fontFamily: MONO}}>fail</span>: it would panic or overflow <span style={{color: C.dim}}>(choose has no failing path)</span></T></In>
      <Svg>
        <Arrow x1={LX + 30} y1={yL(5)} x2={RX + 30 + 34.5 * s * 0.6} y2={yR(0) + 12} at="paths" color={C.violet} bend={-90} w={4} />
        <Arrow x1={LX + 30} y1={yL(7)} x2={RX + 30 + 50.5 * s * 0.6} y2={yR(0) + 12} at="paths" d={10} color={C.violet} bend={-140} w={4} />
      </Svg>
      <In at="back" x={RX} y={880}><T s={30} w={600}><span style={{color: C.violet, fontFamily: MONO}}>back</span> puts the updated value back where it came from</T></In>
    </>
  );
};

// ================================================================ S0102 The standard shape
const TEMPLATE = `@[step]
theorem my_function_spec (x : U32) (h : precondition) :
  my_function x ⦃ result => postcondition result ⦄ := by
  unfold my_function
  step           -- applies specs of called functions
  -- finish remaining goals`;
export const S0102: React.FC = () => {
  const S = useS();
  const s = 32, X = 100, Y = 290;
  const show = (i: number) => i === 0 ? S.lin('tag', 10) : i <= 2 ? S.lin('spec', 10) : i === 3 ? S.lin('unfold', 10) : i === 4 ? S.lin('each', 10) : S.lin('left', 10);
  const braceY = Y + lineTop(s, 2) + s * 1.45;
  return (
    <>
      <H at={0}>The standard shape</H>
      <CodePanel x={X} y={Y} w={1140} s={s} title="the spec and its proof" code={TEMPLATE} show={show}
        hl={[{at: 'unfold', a: 4, b: 4, c: C.teal, until: 'each'}, {at: 'each', a: 5, b: 5, c: C.teal, until: 'left'}]} />
      {/* "succeeds" under the braces */}
      {S.on('read') ? <div style={{position: 'absolute', left: X + s * 0.9 + 14 * s * 0.6 + 6, top: braceY, width: 33 * s * 0.6, height: 4, background: P.spec, opacity: S.lin('read', 10), borderRadius: 2}} /> : null}
      <In at="read" x={X + s * 0.9 + 14 * s * 0.6} y={Y - 52}><T s={28} c={P.spec} w={700}>it succeeds, and its result satisfies this</T></In>
      <In at="tag" x={1290} y={290}>
        <SpecTable x={0} y={0} w={540} rows={[{f: 'my_function', spec: 'my_function_spec', at: 'tag'}]} />
      </In>
      <Svg>
        <Arrow x1={X + 680} y1={Y + lineTop(s, 4) + s * 0.7} x2={1290} y2={400} at="each" d={8} color={C.teal} bend={-40} w={4} />
      </Svg>
      <In at="left" x={X} y={760}><T s={32} w={600} c={C.dim}>Whatever is left, you finish by hand.</T></In>
    </>
  );
};

// ================================================================ S0103 When the result comes with a way back
const CHOOSE_SPEC = `@[step]
theorem choose_spec {T : Type} (b : Bool) (x y : T) :
  choose b x y ⦃ z back =>
    (b → z = x ∧ ∀ z', back z' = (z', y)) ∧
    (¬b → z = y ∧ ∀ z', back z' = (x, z')) ⦄ := by ...`;
export const S0103: React.FC = () => {
  const S = useS();
  const s = 30, X = 420, Y = 330;
  const lvl = S.ease('otherwise', 18);
  const y3 = Y + lineTop(s, 3), y4 = Y + lineTop(s, 4);
  const zx = X + 2 + 6 + s * 0.9 + 17 * s * 0.6;
  return (
    <>
      <H at={0}>When the result comes with a way back</H>
      <CodePanel x={X} y={Y} w={1400} s={s} title="the spec for choose (sketch)" code={CHOOSE_SPEC}
        hl={[{at: 'ifb', a: 4, b: 4, c: C.blue, until: 'otherwise'}, {at: 'otherwise', a: 5, b: 5, c: C.amber}]} />
      {/* underline z and back separately */}
      {S.on('both') ? <>
        <div style={{position: 'absolute', left: zx, top: Y + lineTop(s, 2) + s * 1.3, width: s * 0.6, height: 4, background: C.gold, opacity: S.lin('both', 8)}} />
        <div style={{position: 'absolute', left: zx + 2 * s * 0.6, top: Y + lineTop(s, 2) + s * 1.3, width: 4 * s * 0.6, height: 4, background: C.violet, opacity: S.lin('both', 8, 8)}} />
      </> : null}
      <In at="both" x={zx - 40} y={Y - 64}><T s={26} w={700}><span style={{color: C.gold}}>z</span>: the result · <span style={{color: C.violet}}>back</span>: the way back</T></In>
      {/* the level indicator for b */}
      {S.on('ifb') ? (
        <div style={{position: 'absolute', left: 80, top: interpolate(lvl, [0, 1], [y3, y4]) - 2, opacity: S.lin('ifb', 10)}}>
          <Chip color={lvl < 0.5 ? C.blue : C.amber} size={28} mono>{lvl < 0.5 ? 'b = true' : 'b = false'}</Chip>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 130, top: y3 + 20, width: 4, height: y4 - y3 + 30, background: rgba(C.dim, 0.3), opacity: S.lin('ifb', 10)}} />
    </>
  );
};
