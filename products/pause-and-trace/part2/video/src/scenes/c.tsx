// Chapter 3: Toolkit E (types in ML), Problem 3 (principal types, five declarations).
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, FONT, MONO, rgba, useS, Svg, interpolate, CL} from '../kit';
import {QScene, QStrip, Wrong, Takeaway, Toolkit, Listing, Rows, Lab, Mono, Illus, Fx, Pane, ez, lerp, clamp01, codeY, paintCode} from '../series';
import {demo, p3, p4, SRC} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const unq = (s: string) => s.replace(/^"|"$/g, '');

/** The equation ledger (Toolkit E, recalled in Problems 3 and 4): numbered lines, unknowns that can be crossed out. */
export const LedgerBox: React.FC<{x: number; y: number; w: number; title?: React.ReactNode; children?: React.ReactNode; o?: number; h?: number}> = ({x, y, w, title, children, o = 1, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 14, padding: '12px 20px 16px', background: '#f3ecd6', backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 52px, rgba(90,120,170,0.25) 52px 54px)', backgroundPositionY: 52, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', color: '#1d2340'}}>
    {title ? <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#6b5a2e', marginBottom: 24}}>{title}</div> : null}
    {children}
  </div>
);
/** One ledger line: shows from its cue. */
export const LLine: React.FC<{at: string; d?: number; children?: React.ReactNode; s?: number}> = ({at, d = 0, children, s = 30}) => {
  const S = useS();
  if (!S.on(at, d)) return <div style={{height: 54}} />;
  const p = ez(S, at, 12, d);
  return <div style={{height: 54, paddingTop: 8, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontSize: s, fontWeight: 700, opacity: p, clipPath: `inset(-20px ${(1 - p) * 100}% -20px 0)`}}>{children}</div>;
};
/** An unknown that is crossed out on a cue, with its solution written above. */
export const Unknown: React.FC<{t: string; at?: string; d?: number; sol?: string}> = ({t, at, d = 0, sol}) => {
  const S = useS();
  const p = at && S.on(at, d) ? ez(S, at, 12, d) : 0;
  return (
    <span style={{position: 'relative', display: 'inline-block', color: p > 0 ? '#8a8f9f' : '#2449a8'}}>
      {t}
      {p > 0 ? <span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 3, background: '#c23040', transform: `scaleX(${p})`, transformOrigin: 'left'}} /> : null}
      {p > 0 && sol ? <span style={{position: 'absolute', left: 0, top: -24, fontSize: '0.7em', color: '#c23040', fontFamily: MONO, opacity: p, whiteSpace: 'nowrap'}}>{sol}</span> : null}
    </span>
  );
};

// ================================================================ S0301 Toolkit E: types in ML
export const S0301: React.FC = () => {
  const S = useS();
  const D = demo(), B = p4().build.map(unq);
  // row 5's expression builds from the right: v, then f(a3, v), then f(a2, …), then f(a1, …)
  const k = S.on('right') ? Math.min(3, Math.floor((S.f - S.at('right')) / 11)) : -1;
  const lx = 1270, ly = 330;
  const ledgerP = S.on('inf') ? ez(S, 'inf', 16) : 0;
  return (
    <>
      <Toolkit title="Types in ML" w={1110} s={27} rows={[
        {at: 'tv', k: 'Type variables:', t: <>{m("'a")}, {m("'b")} stand for any type: {m(`fn x => x : ${D.id}`)}.</>},
        {at: 'inf', k: 'Inference:', t: <>give every name a fresh type variable, write one equation per use ({m('f x')} needs {m('f : t1 -> t2')} where {m('x : t1')}), and solve the equations by unification.</>},
        {at: 'plus', k: 'Overloaded +:', t: <>with no other clue, {m('+')} and {m('>')} work on {m('int')}.</>},
        {at: 'dt', k: 'Datatypes:', t: <>{m('datatype t = A of int | B of bool')}: values {m('A 3')}, {m('B true')}; taken apart by patterns.</>},
        {at: 'reduce', k: 'reduce:', t: <><span style={{display: 'block'}}>{m(SRC.reduceDef)}</span>so {m('reduce f [a1, a2, a3] v')} = <span style={{fontFamily: MONO, fontSize: '0.9em', color: C.teal, fontWeight: 700}}>{k >= 0 ? B[k] : ''}</span></>},
      ]} />
      {/* the equation ledger for fn x => x + 1 */}
      {ledgerP > 0 ? <div style={{opacity: ledgerP}}>
        <Mono x={lx} y={ly - 70} s={36} c={C.text}>{paintCode('fn x => x + 1', 'ml')}</Mono>
        <LedgerBox x={lx} y={ly} w={540} title="equation ledger">
          <LLine at="unknown">x : <Unknown t="t1" at="solve" sol="int" /></LLine>
          <LLine at="eqn"><Unknown t="t1" at="solve" d={6} sol="int" /> = int <span style={{fontFamily: FONT, fontSize: 20, color: '#6b5a2e', fontWeight: 600}}>  from +</span></LLine>
          <LLine at="solve" d={18}><span style={{color: '#1d2340'}}>{`fn x => x + 1 : ${D.inc}`}</span></LLine>
        </LedgerBox>
        <Illus x={lx} y={ly + 210} t="illustration" />
      </div> : null}
    </>
  );
};

// ================================================================ S0302 Q1
export const S0302: React.FC = () => (
  <QScene k={3} n={5} part={1} parts={2} text={['What is a ', {t: 'principal type scheme', c: C.gold, at: 'q', b: true}, ', and why does it matter for type inference in ML?']} />
);

// ================================================================ S0303 W1: the most general type comes into focus
const Q1 = 'What is a principal type scheme, and why does it matter for ML\'s type inference?';
export const S0303: React.FC = () => {
  const S = useS();
  const D = demo();
  const cx = 960, cy = 590;
  const inst = D.instances.map((it, i) => ({...it, x: [cx - 520, cx + 520, cx][i], y: [cy - 40, cy - 40, cy + 240][i], sub: it.t.split(' -> ')[0]}));
  const focus = S.on('principal') ? ez(S, 'principal', 26) : 0;
  const cW = 330, cH = 92, iW = 400, iH = 80;
  return (
    <>
      <QStrip k={3} n={5} part={1} parts={2} text={Q1} shrink />
      <Rows x={100} y={225} w={1720} s={29} gap={14} rows={[
        {at: 'def', t: <><b style={{color: C.gold}}>Principal type:</b> a type, possibly with type variables, such that <i>every</i> type the expression can have is an instance of it.</>},
        {at: 'inst', t: <>{m('fun id x = x')} can have {m('int -> int')}, {m('bool -> bool')}, {m('int list -> int list')}, …; its principal type is {m(D.id)}.</>},
        {at: 'why', t: <><b style={{color: C.gold}}>Why it matters:</b> solving the equations with a most general unifier always finds the principal type, when there is a type at all. No annotations, no lucky guesses, and the function works at every instance.</>},
      ]} />
      {/* thin lines from the principal type to each instance, labelled with the substitution */}
      {focus > 0 ? <Svg>
        {inst.map((it, i) => <line key={i} x1={cx} y1={cy} x2={it.x} y2={it.y} stroke={rgba(C.gold, 0.7)} strokeWidth={3} strokeDasharray="10 8" opacity={focus} />)}
      </Svg> : null}
      {focus > 0 ? inst.map((it, i) => <Lab key={i} x={cx + (it.x - cx) * 0.42 - 110} y={cy + (it.y - cy) * 0.42 + (i === 2 ? -8 : -56)} w={220} center s={24} c={C.gold} o={focus} style={{fontFamily: MONO}}>{`'a := ${it.sub}`}</Lab>) : null}
      {/* the instances, in a ring; they go soft as the principal type sharpens */}
      {inst.map((it, i) => S.on('inst', i * 10) ? (
        <div key={i} style={{position: 'absolute', left: it.x - iW / 2, top: it.y - iH / 2, opacity: S.lin('inst', 12, i * 10)}}>
          <Fx w={iW} h={iH} effects={focus > 0 ? [lensBlur({radius: 7 * focus, samples: 96})] : []}>
            <div style={{position: 'absolute', inset: 6, borderRadius: 14, background: C.panel2, border: `2px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{it.t}</div>
          </Fx>
        </div>
      ) : null)}
      {focus > 0 ? (
        <div style={{position: 'absolute', left: cx - cW / 2, top: cy - cH / 2, opacity: clamp01(focus * 3)}}>
          <Fx w={cW} h={cH} effects={[lensBlur({radius: 16 * (1 - focus), samples: 96})]}>
            <div style={{position: 'absolute', inset: 6, borderRadius: 16, background: rgba(C.gold, 0.16), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.gold}}>{D.id}</div>
          </Fx>
        </div>
      ) : null}
      {S.on('mgu') ? <Lab x={cx + 180} y={cy - 18} s={27} c={C.green} o={S.lin('mgu', 12)}>ML always finds it</Lab> : null}
      <Takeaway at="mgu" d={50} s={29}>The principal type is the one every other type is an instance of, and ML always finds it.</Takeaway>
    </>
  );
};

// ================================================================ S0304 Q2: five declarations
const FIVE = `(a) fun inc n = n + 1
(b) fun app a b = b (a + 1)
(c) fun alt a (h::t) = if a > 3 then t else h
(d) fun foo f nil = nil
      | foo f (h::t) = (f h)::(foo f t)
(e) fun bar k = foo (foo inc) k          (inc from (a), foo from (d))`;
export const S0304: React.FC = () => (
  <QScene k={3} n={5} part={2} parts={2} y={230} s={40} code={FIVE} lang="ml" codeS={29} text={[
    'For each declaration, say whether it ', {t: 'type-checks', c: C.gold, at: 'q', b: true}, '. If it does, give the type ML infers; if not, explain the problem.',
  ]} />
);

// ================================================================ S0305 W2: equations and their solutions
const FIVE_W = FIVE.replace(/\s+\(inc from \(a\), foo from \(d\)\)$/, '');
const Q2 = 'Five declarations: does each type-check? If so, its type; if not, why not';
export const S0305: React.FC = () => {
  const S = useS();
  const P = p3();
  const lx = 100, ly = 225, s = 28;
  const ans: {line: number; at: string; t: string; c?: string}[] = [
    {line: 1, at: 'a', t: `inc : ${P.inc}`},
    {line: 2, at: 'b', t: `app : ${P.app}`},
    {line: 3, at: 'no', t: 'type error: the occurs check fails', c: C.red},
    {line: 4, at: 'd', t: `foo : ${P.foo}`},
    {line: 6, at: 'e', t: `bar : ${P.bar}`},
  ];
  const hl = [{at: 'a', a: 1, b: 1}, {at: 'b', a: 2, b: 2}, {at: 'c', a: 3, b: 3}, {at: 'd', a: 4, b: 5}, {at: 'e', a: 6, b: 6}];
  // (c): the two types slide together on a rail, refuse to snap, bounce apart and turn red
  const rx = 680, ry = 640;
  const slide = S.on('branches') ? interpolate(S.f, [S.at('branches'), S.at('branches', 16), S.at('branches', 30)], [0, 1, 0.35], CL) : 0;
  const red = S.on('branches', 16);
  // (e): the type grows the word list on both sides
  const grow = S.on('foothat') ? P.bar : S.on('fooinc') ? P.fooInc : P.inc;
  return (
    <>
      <QStrip k={3} n={5} part={2} parts={2} text={Q2} shrink />
      <Listing x={lx} y={ly} w={1720} s={s} code={FIVE_W} lang="ml" hl={hl} />
      {ans.map((a, i) => S.on(a.at) ? (
        <Mono key={i} x={1060} y={codeY(ly, s, a.line) - s * 0.62} s={s} c={a.c || C.blue} o={S.lin(a.at, 10)} style={{clipPath: `inset(0 ${(1 - S.lin(a.at, 16)) * 100}% 0 0)`}}>{a.t}</Mono>
      ) : null)}
      {/* (a) and (b): the equation ledger, recalled from the toolkit card */}
      {S.on('a') ? <LedgerBox x={100} y={560} w={540} o={S.lin('a', 12)} title="the equation ledger, as before">
        <LLine at="a" d={10} s={27}>n : <Unknown t="t1" at="a" d={40} sol="int" /> <span style={{fontFamily: FONT, fontSize: 19, color: '#6b5a2e', fontWeight: 600}}>from + 1</span></LLine>
        <LLine at="b" d={10} s={27}>a : <Unknown t="t2" at="b" d={40} sol="int" /> <span style={{fontFamily: FONT, fontSize: 19, color: '#6b5a2e', fontWeight: 600}}>from a + 1</span></LLine>
        <LLine at="b" d={30} s={27}>b : <Unknown t="t3" at="b" d={60} sol="int -> 'a" /> <span style={{fontFamily: FONT, fontSize: 19, color: '#6b5a2e', fontWeight: 600}}>applied to an int</span></LLine>
      </LedgerBox> : null}
      {/* (c): the rail */}
      {S.on('c') ? <div style={{opacity: S.lin('c', 12)}}>
        <Lab x={rx} y={ry - 76} s={22} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>(c) the two branches</Lab>
        <div style={{position: 'absolute', left: rx, top: ry + 26, width: 520, height: 6, borderRadius: 3, background: C.line}} />
        <div style={{position: 'absolute', left: rx + lerp(0, 58, slide), top: ry - 14, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: red ? C.red : C.blue, background: C.panel2, border: `3px solid ${red ? C.red : C.blue}`, borderRadius: 12, padding: '2px 16px'}}>{`t : ${P.alt.b}`}</div>
        <div style={{position: 'absolute', left: rx + 400 - lerp(0, 58, slide), top: ry - 14, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: red ? C.red : C.blue, background: C.panel2, border: `3px solid ${red ? C.red : C.blue}`, borderRadius: 12, padding: '2px 16px'}}>{`h : ${P.alt.a}`}</div>
        {red ? <Mono x={rx + 322} y={ry - 10} s={34} c={C.red} o={S.lin('branches', 10, 16)}>≠</Mono> : null}
      </div> : null}
      <Wrong x={rx} y={ry + 100} at="no" s={25} size={50} reason="a type can't equal a list of itself" />
      {/* (e): the type grows */}
      {S.on('e') ? <div style={{opacity: S.lin('e', 12)}}>
        <Lab x={1250} y={ry - 76} s={22} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>(e) foo, applied twice</Lab>
        <Mono x={1250} y={ry - 26} s={30} c={C.dim}>{S.on('foothat') ? 'foo (foo inc)' : S.on('fooinc') ? 'foo inc' : 'inc'}</Mono>
        <Mono x={1250} y={ry + 20} s={32} c={C.blue}>{grow.split(/(list)/).map((w, i) => w === 'list' ? <span key={i} style={{color: C.gold}}>{w}</span> : <span key={i}>{w}</span>)}</Mono>
      </div> : null}
      <Pane x={1250} y={ry + 90} w={590} s={22} lang="ml" o={S.on('foothat', 14) ? 1 : 0} lines={[
        {t: '- bar [[1,2],[],[3]];', at: 'foothat', d: 14},
        {t: `val it = ${P.barRun} : ${P.barRunT}`, reply: true, at: 'foothat', d: 34},
      ]} />
      <Takeaway at="foothat" d={44} s={30}>Each use adds an equation; a type error is an equation with no solution.</Takeaway>
    </>
  );
};
