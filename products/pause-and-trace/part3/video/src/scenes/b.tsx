// Chapter 2: Toolkit G (tail calls and continuations), Problem 2 (tail calls by continuations).
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, rgba, useS, Arrow, Svg} from '../kit';
import {QScene, QStrip, Answer, Takeaway, Toolkit, Listing, Lab, Mono, Illus, Fx, Wrong, codeX, codeY, ez, lerp, clamp01, typedN} from '../series';
import {BRIGADE, FIB10, COST10} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const cw = (s: number) => s * 0.6;
type SS = ReturnType<typeof useS>;

/** A dashed hole in an expression, one character wide. */
const Hole: React.FC<{x: number; y: number; s: number; o?: number; c?: string}> = ({x, y, s, o = 1, c = C.amber}) => (
  <div style={{position: 'absolute', left: x + 1, top: y + s * 0.18, width: cw(s) * 1.6, height: s * 1.05, borderRadius: 6, border: `3px dashed ${c}`, opacity: o}} />
);

// ================================================================ S0201 Toolkit G: tail calls and continuations
export const S0201: React.FC = () => {
  const S = useS();
  const s = 28, dx = 1140, dy = 470;
  const expr0 = 'x :: ', call = 'append l1 l2';
  const lift = ez(S, 'mid', 22);
  const fold = ez(S, 'fin', 24);
  const idIn = ez(S, 'id', 22);
  // the folded line: appendc l1 l2 (fn r => k (x :: r))
  const pre = 'appendc l1 l2 (', fnTxt = 'fn r => k (x :: r)', post = ')';
  return (
    <>
      <Toolkit title="Tail calls and continuations" w={1010} s={28} rows={[
        {at: 'tail', k: 'Tail call:', t: <>a call whose result is the caller's result: nothing is left to do after it. <b>Tail recursive:</b> every recursive call is a tail call, so it needs no stack growth.</>},
        {at: 'cont', k: 'Continuation k:', t: <>a function that receives a result and does the rest of the computation.</>},
        {at: 'cps', k: 'CPS transformation:', t: <>add a parameter {m('k')}. Where the function returned a value {m('e')}, call {m('k e')}. A call in the middle of an expression, {m('C[f a]')}, becomes {m("f' a (fn r => C[r] handled the same way)")}.</>},
        {at: 'id', k: 'To start it:', t: <>pass the identity, {m('fn r => r')}.</>},
        {at: 'args', k: 'ML evaluates arguments first:', t: <>every argument is evaluated before the function is called.</>},
      ]} />
      {/* the device: a call lifted out of its expression */}
      <Lab x={dx} y={dy - 210} s={22} c={C.dim} o={S.lin('cps', 12)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>an expression with a call inside</Lab>
      <Mono x={dx} y={dy - 60} s={s} o={S.lin('cps', 12) * (1 - fold)}>
        <span>{expr0}</span><span style={{opacity: 0}}>{call}</span>
      </Mono>
      {/* the call itself, lifting out on "a recursive call sat in the middle" */}
      <Mono x={dx + expr0.length * cw(s) + lerp(0, 2.5 * cw(s), lift)} y={dy - 60 - 80 * lift} s={s} c={lift > 0 ? C.teal : C.text} o={S.lin('cps', 12) * (1 - fold)}>{call}</Mono>
      {lift > 0.3 && fold < 1 ? <Hole x={dx + expr0.length * cw(s)} y={dy - 60} s={s} o={clamp01((lift - 0.3) * 2) * (1 - fold)} /> : null}
      {lift > 0.3 ? <Lab x={dx + expr0.length * cw(s) + 60} y={dy - 6} s={20} c={C.amber} o={clamp01((lift - 0.3) * 2) * (1 - fold)}>the hole: what's left to do</Lab> : null}
      {/* folded: the call comes first, the hole-expression becomes its continuation */}
      {fold > 0 ? <>
        <Mono x={dx} y={dy + 40} s={s} o={fold}>
          <span style={{color: C.teal}}>{pre}</span><span style={{color: C.amber}}>{fnTxt}</span><span style={{color: C.teal}}>{post}</span>
        </Mono>
        <Lab x={dx} y={dy + 100} s={21} c={C.dim} o={fold}>the hole became {m('r', C.amber)}; the answer goes on to {m('k', C.amber)}</Lab>
      </> : null}
      {/* start it with the identity */}
      {S.on('id') ? <>
        <Mono x={dx} y={dy + 190} s={s} o={S.lin('id', 10)}>{'append l1 l2 = appendc l1 l2 '}</Mono>
        <div style={{position: 'absolute', left: dx + 29 * cw(s) - 4, top: dy + 190, width: 11 * cw(s), height: s * 1.4, borderRadius: 8, border: `3px dashed ${rgba(C.gold, 0.8 * (1 - idIn))}`, opacity: S.lin('id', 10)}} />
        <Mono x={dx + 29 * cw(s) + (1 - idIn) * 220} y={dy + 190 + (1 - idIn) * 70} s={s} c={C.gold} o={idIn}>{'(fn r => r)'}</Mono>
        <Lab x={dx + 29 * cw(s)} y={dy + 240} s={20} c={C.gold} o={idIn}>k: the identity</Lab>
      </> : null}
    </>
  );
};

// ================================================================ S0202 Problem 2, part 1 question
const DEFS = `fun append nil l = l
  | append (x::l1) l2 = (x::(append l1 l2))

fun reverse nil = nil
  | reverse (x::l) = append (reverse l) [x]

fun fib 0 = 1
  | fib 1 = 1
  | fib n = (fib n) + (fib (n-1))`;
export const S0202: React.FC = () => (
  <QScene k={2} n={9} part={1} parts={2} y={170} s={40} codeS={30} lang="ml" code={DEFS} text={[
    'Transform these definitions into tail-recursive form with the continuation-passing style transformation.',
  ]} />
);

// ================================================================ S0203 W1: append and reverse, and a bucket brigade
const P2STRIP = (k: number) => k === 1 ? <>{m('append')}, {m('reverse')} and {m('fib')} in continuation-passing style</> : <>CPS {m('reverse')} or the accumulator {m('rev')}: which is more efficient?</>;
const W1CODE = `fun appendc nil l k = k l
  | appendc (x::l1) l2 k = appendc l1 l2 (fn r => k (x::r))
fun append l1 l2 = appendc l1 l2 (fn r => r)

fun reversec nil k = k nil
  | reversec (x::l) k = reversec l (fn r => appendc r [x] k)
fun reverse l = reversec l (fn r => r)`;
const show = (v: number[]) => '[' + v.join(',') + ']';
/** A brigade figure: a head and a body card carrying its label. */
const Figure: React.FC<{x: number; y: number; label: string; c?: string; o?: number; w?: number; held?: string; sub?: string}> = ({x, y, label, c = C.teal, o = 1, w = 230, held, sub}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, opacity: o}}>
    <div style={{width: 46, height: 46, borderRadius: 23, margin: '0 auto', background: rgba(c, 0.3), border: `3px solid ${c}`}} />
    <div style={{marginTop: 6, boxSizing: 'border-box', borderRadius: 14, padding: '10px 12px', background: rgba(c, 0.14), border: `3px solid ${c}`, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{label}</div>
    {sub ? <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 19, color: C.dim, marginTop: 6}}>{sub}</div> : null}
    {held ? <div style={{position: 'absolute', left: w / 2 - 70, top: -58, width: 140, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold}}>{held}</div> : null}
  </div>
);
export const S0203: React.FC = () => {
  const S = useS();
  const ls = 27;
  const line = (i: number) => i <= 2 ? (S.f - S.at('app') - i * 5) / 12 : i === 3 ? 1 : (S.f - S.at('rev') - (i - 4) * 5) / 12;
  // the brigade: append [1,2] [3]
  const by = 640, kx = 1620;
  const fx = (j: number) => kx - 300 - j * 300;          // j = 0: the figure nearest k (1 :: _), j = 1: 2 :: _
  const join = (j: number) => ez(S, 'pass', 18, j * 14);
  const hand = S.on('callk') ? (S.f - S.at('callk')) / 22 : -1;   // 0..3: [3] → fig 2 → fig 1 → k
  const step = Math.floor(hand);
  const frac = clamp01(hand - step);
  const vals = BRIGADE.handed.map(show);                      // [3], [2,3], [1,2,3]
  const stationX = [fx(1) - 300, fx(1), fx(0), kx];
  const carried = hand < 0 ? null : hand >= 3 ? {x: kx, v: vals[2]} : {x: lerp(stationX[step], stationX[step + 1], frac), v: vals[Math.min(step, 2)]};
  const aside = (j: number) => clamp01(hand - (2 - j));   // figure j steps aside once it has passed its value on
  return (
    <>
      <QStrip k={2} n={9} part={1} parts={2} text={P2STRIP(1)} shrink />
      <Listing x={100} y={210} w={1300} s={ls} lang="ml" code={W1CODE} show={line} hl={[{at: 'pass', a: 2, b: 2, c: C.amber, until: 'callk'}, {at: 'callk', a: 1, b: 1, c: C.amber, until: 'rev'}, {at: 'rev', a: 5, b: 6, c: C.teal, until: 'all'}]} />
      {S.on('all') ? [1, 2, 5, 6].map((ln, i) => (
        <Lab key={ln} x={1420} y={codeY(210, ls, ln + 1) - 16} s={21} c={C.green} o={S.lin('all', 10, i * 4)}>{ln === 1 || ln === 5 ? 'k called last' : 'tail call ✓'}</Lab>
      )) : null}
      {/* bucket brigade */}
      <Illus x={100} y={by - 80} o={join(0)} t="illustration: append [1,2] [3]" />
      {join(0) > 0 ? <>
        <Figure x={kx} y={by} label="k" c={C.gold} sub="the identity" o={join(0)} />
        {[0, 1].map(j => join(j) > 0 ? (
          <Figure key={j} x={fx(j) + (1 - join(j)) * -60} y={by + aside(j) * 120} label={`${BRIGADE.made[j]} :: _`} o={join(j) * (1 - 0.7 * aside(j))} sub={aside(j) > 0.5 ? 'passed it on' : 'puts ' + BRIGADE.made[j] + ' on the front'} />
        ) : null)}
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <line x1={fx(1) - 360} y1={by + 140} x2={kx + 120} y2={by + 140} stroke={rgba(C.line, 1)} strokeWidth={3} strokeDasharray="8 10" opacity={join(0)} />
        </svg>
      </> : null}
      {carried ? (
        <div style={{position: 'absolute', left: carried.x - 90, top: by - 70, width: 180, textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: hand >= 3 ? C.green : C.gold, textShadow: '0 4px 18px rgba(0,0,0,0.7)'}}>{carried.v}</div>
      ) : null}
      {hand >= 3 ? <Lab x={kx - 120} y={by + 196} s={22} c={C.green} o={clamp01(hand - 3)}>k returns it: [1,2,3]</Lab> : null}
    </>
  );
};

// ================================================================ S0204 W2: fib, a bug, and the fix
const FIBC = `fun fibc 0 k = k 1
  | fibc 1 k = k 1
  | fibc n k = fibc (n-1) (fn a => fibc (n-2) (fn b => k (a + b)))
fun fib n = fibc n (fn r => r)`;
export const S0204: React.FC = () => {
  const S = useS();
  const s = 30, x0 = 100, y0 = 236;
  const bad = '  | fib n = (fib n) + (fib (n-1))';
  const fixed = '  | fib n = fib (n-1) + fib (n-2)';
  const nf = typedN(S, fixed.length, S.at('fix'), S.at('fix', 26));
  const loopP = ez(S, 'loop', 36);
  // the loop: from the call "fib n" (col 12) back to the head "fib n" (col 4)
  const callX = codeX(x0 - 28, s, 13), headX = codeX(x0 - 28, s, 6), ly = y0 + 70;
  const ka = ez(S, 'ka', 18), kb = ez(S, 'kb', 18);
  return (
    <>
      <QStrip k={2} n={9} part={1} parts={2} text={P2STRIP(1)} />
      <Lab x={x0} y={y0 - 10} s={22} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>as given</Lab>
      <Mono x={x0} y={y0 + 30} s={s} c={C.text}>{bad}</Mono>
      <Wrong x={x0 + bad.length * cw(s) + 30} y={y0 + 18} at="bug" reason="calls fib n again: never finishes" />
      {loopP > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <path d={`M ${callX + 40} ${ly + 10} C ${callX + 40} ${ly + 90}, ${headX + 40} ${ly + 90}, ${headX + 40} ${ly + 12}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="420" strokeDashoffset={420 * (1 - clamp01(loopP * 1.2))} />
          <polygon points={`${headX + 40},${ly + 4} ${headX + 30},${ly + 22} ${headX + 50},${ly + 22}`} fill={C.red} opacity={clamp01(loopP * 1.2 - 0.9) * 10} />
        </svg>
      ) : null}
      <Lab x={x0} y={y0 + 140} s={22} c={C.dim} o={S.lin('fix', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>intended</Lab>
      <Mono x={x0} y={y0 + 176} s={s} c={C.green}>{fixed.slice(0, nf)}</Mono>
      <Listing x={x0} y={y0 + 270} w={1200} s={26} lang="ml" code={FIBC} show={i => (S.f - S.at('fibc') - i * 6) / 12} hl={[{at: 'ka', a: 3, b: 3, c: C.amber}]} />
      {/* two brigade figures, a callback to append's */}
      <Lab x={1400} y={y0 + 140} s={21} c={C.dim} o={ka} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>the brigade again: two continuations</Lab>
      <Figure x={1610} y={y0 + 190} w={420} label="a ⇒ compute fib (n-2)" o={ka} c={C.teal} sub="takes fib (n-1)" />
      <Figure x={1610} y={y0 + 380} w={420} label="b ⇒ k (a + b)" o={kb} c={C.violet} sub="takes fib (n-2)" />
      <Answer x={1410} y={y0 + 590} w={400} at="ten" s={34}>{m('fib 10 = 89', C.text)}</Answer>
      <div style={{display: 'none'}}>{FIB10}</div>
      <Takeaway at="ten" d={18}>CPS turns "what's left to do" into a function, so every call can be the last thing done.</Takeaway>
    </>
  );
};

// ================================================================ S0205 Problem 2, part 2 question
const REV = `fun rev nil l = l
  | rev (x::l1) l2 = rev l1 (x::l2)
fun reverse l = rev l nil`;
export const S0205: React.FC = () => (
  <QScene k={2} n={9} part={2} parts={2} s={44} codeS={34} lang="ml" code={REV} text={[
    'Contrast your CPS ', {t: 'reverse', mono: true}, ' with this accumulator version. Which is more efficient?',
  ]} />
);

// ================================================================ S0206 W3: counted
const Counter: React.FC<{S: SS; at: string; to: number; dur?: number}> = ({S, at, to, dur = 40}) => <>{Math.round(to * ez(S, at, dur))}</>;
export const S0206: React.FC = () => {
  const S = useS();
  const n = 10, cps = COST10.cps, rev = COST10.rev;
  const tx = 100, ty = 240;
  const cols = [380, 380, 380, 380];
  const cell = (t: React.ReactNode, i: number, head?: boolean, c?: string) => (
    <div style={{width: cols[i], fontFamily: head ? FONT : (i === 0 ? MONO : FONT), fontSize: head ? 24 : 32, fontWeight: head ? 800 : 700, color: c || (head ? C.dim : C.text), letterSpacing: head ? 1.2 : 0, textTransform: head ? 'uppercase' : undefined}}>{t}</div>
  );
  // closures as blocks: one per closure made, appearing as the second count rises
  const made = Math.round(cps.closure * ez(S, 'k55', 40));
  const shadow = ez(S, 'k55', 40);
  const bx = 980, by = 570, bs = 30, gap = 8, perRow = 14;
  return (
    <>
      <QStrip k={2} n={9} part={2} parts={2} text={P2STRIP(2)} shrink />
      <div style={{position: 'absolute', left: tx, top: ty, opacity: S.lin('count', 12)}}>
        <div style={{display: 'flex', borderBottom: `2px solid ${C.line}`, paddingBottom: 8}}>{['on a list of n', 'cons cells built', 'closures built', 'time'].map((h, i) => cell(h, i, true))}</div>
        <div style={{display: 'flex', marginTop: 14}}>{cell('CPS reverse', 0)}{cell('n(n+1)/2', 1)}{cell('n + n(n−1)/2', 2)}{cell('grows like n²', 3, false, C.amber)}</div>
        <div style={{display: 'flex', marginTop: 14}}>{cell('rev', 0)}{cell('n', 1)}{cell('0', 2)}{cell('grows like n', 3, false, C.green)}</div>
      </div>
      {/* n = 10, counted */}
      <Lab x={tx} y={470} s={26} c={C.dim} o={S.lin('c55', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>{`n = ${n}, counted`}</Lab>
      <div style={{position: 'absolute', left: tx, top: 520, display: 'flex', gap: 40, opacity: S.lin('c55', 10)}}>
        {[{l: 'CPS reverse: cons cells', v: <Counter S={S} at="c55" to={cps.cons} />, on: true}, {l: 'closures', v: <Counter S={S} at="k55" to={cps.closure} />, on: S.on('k55')}].map((c, i) => (
          <div key={i} style={{opacity: c.on ? 1 : 0.0}}>
            <div style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>{c.l}</div>
            <div style={{fontFamily: MONO, fontSize: 84, fontWeight: 700, color: C.amber, lineHeight: 1.1}}>{c.v}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: tx, top: 690, display: 'flex', gap: 40, opacity: S.lin('rev', 10)}}>
        {[{l: 'rev: cons cells', v: <Counter S={S} at="rev" to={rev.cons} dur={20} />}, {l: 'closures', v: rev.closure}].map((c, i) => (
          <div key={i}>
            <div style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>{c.l}</div>
            <div style={{fontFamily: MONO, fontSize: 84, fontWeight: 700, color: C.green, lineHeight: 1.1}}>{c.v}</div>
          </div>
        ))}
      </div>
      {/* the closures on the heap, each casting a long shadow: the cost the stack no longer shows */}
      <Lab x={bx} y={by - 70} s={22} c={C.dim} o={S.lin('k55', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>closures on the heap</Lab>
      <div style={{position: 'absolute', left: bx - 24, top: by - 24, width: perRow * (bs + gap) + 150, height: 4 * (bs + gap) + 110, borderRadius: 18, background: '#2a3462', border: `2px solid ${rgba(C.line, 1)}`, opacity: S.lin('k55', 10)}} />
      {S.on('k55') ? (
        <Fx x={bx - 10} y={by - 10} w={perRow * (bs + gap) + 140} h={4 * (bs + gap) + 140} effects={[longShadows({length: 90 * shadow, angle: 45, color: '#070a16', opacity: 0.9})]}>
          {Array.from({length: made}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: 10 + (i % perRow) * (bs + gap), top: 10 + Math.floor(i / perRow) * (bs + gap), width: bs, height: bs, borderRadius: 6, background: C.violet, border: `2px solid ${rgba('#ffffff', 0.4)}`}} />
          ))}
        </Fx>
      ) : null}
      {S.on('rev') ? <Lab x={bx} y={by + 262} s={24} c={C.green} o={S.lin('rev', 10)}>rev: no closures, nothing to cast a shadow</Lab> : null}
      <Answer x={100} y={820} w={560} at="moved" d={-2} s={34}>{m('rev', C.text)} is more efficient</Answer>
      <Takeaway at="alg" d={4}>CPS moves the stack into closures; an accumulator removes the work.</Takeaway>
    </>
  );
};
void Arrow; void Svg;
