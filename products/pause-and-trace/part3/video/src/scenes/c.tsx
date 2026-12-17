// Chapters 3–4: Problem 3 (summing a tree with a continuation), Problem 4 (a conditional that isn't one).
import React from 'react';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {QScene, QStrip, Answer, Takeaway, Listing, Rows, Lab, Mono, Illus, Fx, Wrong, ez, lerp, clamp01, typedN} from '../series';
import {TREE, BT, sumtree, SUMCPS, EAGER, LAZY2} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
type SS = ReturnType<typeof useS>;
const sml = (n: number) => n < 0 ? `~${-n}` : String(n);

// ---------------------------------------------------------------- the example tree, drawn
type PNode = {i: number; x: number; y: number; px?: number; py?: number};
const layout = (t: BT, x: number, y: number, dx: number, dy: number, out: PNode[] = [], px?: number, py?: number): PNode[] => {
  if (!t) return out;
  out.push({i: t.i, x, y, px, py});
  layout(t.l, x - dx, y + dy, dx * 0.55, dy, out, x, y);
  layout(t.r, x + dx, y + dy, dx * 0.55, dy, out, x, y);
  return out;
};
const TreePic: React.FC<{x: number; y: number; dx?: number; dy?: number; r?: number; lit?: number[]; done?: number[]; o?: number}> = ({x, y, dx = 150, dy = 120, r = 34, lit = [], done = [], o = 1}) => {
  const P = layout(TREE, x, y, dx, dy);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}} width={1} height={1}>
      {P.filter(p => p.px !== undefined).map(p => <line key={'e' + p.i} x1={p.px} y1={p.py} x2={p.x} y2={p.y} stroke={C.line} strokeWidth={4} />)}
      {P.map(p => (
        <g key={p.i}>
          <circle cx={p.x} cy={p.y} r={r} fill={lit.includes(p.i) ? rgba(C.gold, 0.35) : done.includes(p.i) ? rgba(C.green, 0.25) : '#1b2444'} stroke={lit.includes(p.i) ? C.gold : done.includes(p.i) ? C.green : C.slate} strokeWidth={4} />
          <text x={p.x} y={p.y + r * 0.36} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={r}>{p.i}</text>
        </g>
      ))}
    </svg>
  );
};

// ================================================================ S0301 Problem 3, part 1
const SUMTREE = `datatype 'a btree = Empty
                  | Node of 'a * ('a btree) * ('a btree)

fun sumtree Empty = 0
  | sumtree (Node(i,l,r)) = i + (sumtree l) + (sumtree r)`;
export const S0301: React.FC = () => (
  <QScene k={3} n={9} part={1} parts={3} s={42} codeS={28} lang="ml" code={SUMTREE} y={220} text={[
    'Explain what it means to be tail recursive, and why ', {t: 'sumtree', mono: true}, ' is not.',
  ]} />
);

// ================================================================ S0302 W1: work waiting after each call
const P3STRIP = (k: number) => [<>What is tail recursion, and why isn't {m('sumtree')} tail recursive?</>, <>Define {m('sumtree_cps')}: a continuation, tail recursive, the same sum</>, <>Which continuation do you start {m('sumtree_cps')} with?</>][k - 1];
/** sumtree's waiting work, as the plain recursion visits the tree: each snapshot is the column of unfinished sums. */
const waiting = (() => {
  const snaps: string[][] = [];
  const stack: string[] = [];
  const go = (t: BT): number => {
    if (!t) return 0;
    stack.push(`${t.i} + □ + sumtree r`); snaps.push([...stack]);
    const sl = go(t.l);
    stack[stack.length - 1] = `${t.i} + ${sl} + □`; snaps.push([...stack]);
    const sr = go(t.r);
    stack.pop();
    return t.i + sl + sr;
  };
  go(TREE);
  return snaps;
})();
export const S0302: React.FC = () => {
  const S = useS();
  const k = S.on('left') ? Math.min(3, Math.floor((S.f - S.at('left')) / 40)) : -1;   // first four snapshots
  const col = k >= 0 ? waiting[k] : [];
  const blink = S.on('neither') ? (Math.floor((S.f - S.at('neither')) / 6) === 1 ? 0.2 : 1) : 1;
  const nodesLit = col.map(s => +s.split(' ')[0]);
  return (
    <>
      <QStrip k={3} n={9} part={1} parts={3} text={P3STRIP(1)} shrink />
      <Rows x={100} y={240} w={1000} s={32} rows={[
        {at: 'def', t: <><b style={{color: C.teal}}>Tail recursive:</b> every recursive call is the very last thing the function does; its result is returned as is.</>},
      ]} />
      <Listing x={100} y={420} w={1000} s={26} lang="ml" code={`fun sumtree Empty = 0\n  | sumtree (Node(i,l,r)) = i + (sumtree l) + (sumtree r)`} hl={[{at: 'left', a: 2, b: 2, c: C.amber}]} o={S.lin('def', 12, 10)} />
      <Rows x={100} y={600} w={1000} s={28} rows={[
        {at: 'left', d: 20, t: <>after {m('sumtree l')} returns: still {m('i + _')} and all of {m('sumtree r')}</>},
        {at: 'left', d: 90, t: <>after {m('sumtree r')} returns: still an addition</>},
        {at: 'neither', t: <>neither call is in tail position: each frame waits</>, c: C.red},
      ]} />
      {/* the tree, with an unfinished sum hovering over each node the descent has reached */}
      <TreePic x={1480} y={560} lit={nodesLit} o={S.lin('def', 12, 10)} />
      <Lab x={1240} y={250} s={22} c={C.dim} o={k >= 0 ? 1 : 0} style={{letterSpacing: 2, textTransform: 'uppercase'}}>waiting, newest at the bottom</Lab>
      {col.map((s, i) => (
        <div key={i} style={{position: 'absolute', left: 1240, top: 290 + i * 62, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, padding: '6px 16px', borderRadius: 10, background: rgba(C.slate, 0.1), border: `2px dashed ${rgba(C.slate, 0.5)}`, whiteSpace: 'pre'}}>
          {s.split('□').map((part, j, a) => <React.Fragment key={j}>{part}{j < a.length - 1 ? <span style={{display: 'inline-block', width: 26, height: 30, verticalAlign: -5, borderRadius: 5, border: `3px solid ${C.amber}`, opacity: blink}} /> : null}</React.Fragment>)}
        </div>
      ))}
      <Takeaway at="neither" d={14}>A call with work waiting after it is not a tail call.</Takeaway>
    </>
  );
};

// ================================================================ S0303 Problem 3, part 2
export const S0303: React.FC = () => (
  <QScene k={3} n={9} part={2} parts={3} s={46} text={[
    'Using the CPS transformation, define ', {t: 'sumtree_cps', mono: true}, ', which takes a continuation as well as the tree, is tail recursive, and otherwise computes the sum the same way ', {t: 'sumtree', mono: true}, ' does.',
  ]} />
);

// ================================================================ S0304 W2: the continuation as a to-do list
const CPSCODE = `fun sumtree_cps Empty k = k 0
  | sumtree_cps (Node(i,l,r)) k =
      sumtree_cps l (fn sl =>
        sumtree_cps r (fn sr => k (i + sl + sr)))`;
/** The to-do list after the first n events of the run. */
const todoAt = (n: number) => {
  const items: {id: number; text: string; done?: string}[] = [];
  SUMCPS.ev.slice(0, n).forEach(e => {
    if (e.kind === 'add') items.push({id: e.id, text: e.text});
    else { const it = items.find(x => x.id === e.id)!; it.done = e.text || `got ${e.value}`; }
  });
  return items;
};
const Todo: React.FC<{x: number; y: number; items: {id: number; text: string; done?: string}[]; newest?: number; s?: number; title?: string; w?: number}> = ({x, y, items, newest, s = 25, title = 'to-do list', w = 640}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', borderRadius: 18, padding: '16px 22px', background: '#f3ecd6', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
    <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#7a6a45', marginBottom: 6}}>{title}</div>
    {items.map(it => (
      <div key={it.id} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '5px 0', borderTop: '1.5px solid #d8cba5', fontFamily: FONT, fontSize: s, fontWeight: 700, color: it.done ? '#9a8f75' : '#2c2416', background: it.id === newest ? 'rgba(255,207,92,0.35)' : undefined}}>
        <div style={{width: 24, height: 24, flex: '0 0 auto', borderRadius: 5, border: '3px solid #7a6a45', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2f8f4e', fontSize: 22, fontWeight: 900}}>{it.done ? '✓' : ''}</div>
        <div style={{textDecoration: it.done ? 'line-through' : undefined, whiteSpace: 'nowrap'}}>{it.text}</div>
        {it.done ? <div style={{marginLeft: 'auto', fontFamily: MONO, fontSize: s * 0.85, color: '#2f8f4e', whiteSpace: 'nowrap', textDecoration: 'none'}}>{it.done}</div> : null}
      </div>
    ))}
  </div>
);
export const S0304: React.FC = () => {
  const S = useS();
  const N = SUMCPS.ev.length;
  const runP = S.on('order') ? clamp01((S.f - S.at('order')) / Math.max(30, S.at('diff') - S.at('order') + 30)) : 0;
  const n = Math.round(runP * N);
  const items = todoAt(n);
  const last = n > 0 ? SUMCPS.ev[n - 1] : null;
  const lit = last ? [last.node] : [];
  const doneNodes = SUMCPS.ev.slice(0, n).filter(e => e.kind === 'tick' && e.text).map(e => e.node);
  return (
    <>
      <QStrip k={3} n={9} part={2} parts={3} text={P3STRIP(2)} shrink />
      <Listing x={100} y={220} w={1000} s={28} lang="ml" code={CPSCODE} show={i => (S.f - S.at('empty') - i * 8) / 14} hl={[{at: 'suml', a: 3, b: 3, c: C.teal, until: 'sr'}, {at: 'sr', a: 4, b: 4, c: C.violet, until: 'order'}]} />
      {/* the two kinds of entry */}
      <Illus x={1130} y={218} />
      <Rows x={100} y={470} w={1000} s={27} gap={10} rows={[
        {at: 'suml', t: <>a node's first continuation: {m('then sum the right subtree', C.teal)}</>},
        {at: 'sr', t: <>its second: {m('then add i + sl + sr and pass it on', C.violet)}</>},
        {at: 'order', t: <>left first, then right, then {m('(i + sl) + sr')}, as {m('sumtree')} does</>},
      ]} />
      <TreePic x={560} y={640} dx={130} dy={90} r={28} lit={lit} done={doneNodes} o={S.lin('order', 12)} />
      {S.on('order') ? <Todo x={1130} y={262} w={720} items={items} newest={last && last.kind === 'add' ? last.id : undefined} s={25} /> : null}
      {S.on('diff') ? <Wrong x={100} y={880} at="diff" s={24} size={44} reason={<span style={{color: C.dim}}>a loop with a running total is tail recursive too, but it is a different computation, not this transformation</span>} /> : null}
    </>
  );
};

// ================================================================ S0305 Problem 3, part 3
export const S0305: React.FC = () => (
  <QScene k={3} n={9} part={3} parts={3} s={48} text={[
    'What continuation do you start ', {t: 'sumtree_cps', mono: true}, ' with, to compute what ', {t: 'sumtree', mono: true}, ' computes?',
  ]} />
);

// ================================================================ S0306 W3: nothing left to do
export const S0306: React.FC = () => {
  const S = useS();
  const turn = ez(S, 'nothing', 20, 24);
  return (
    <>
      <QStrip k={3} n={9} part={3} parts={3} text={P3STRIP(3)} shrink />
      <Lab x={1160} y={240} s={22} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the to-do list again</Lab>
      <div style={{position: 'absolute', left: 1160, top: 280, width: 640, boxSizing: 'border-box', borderRadius: 18, padding: '18px 24px', background: '#f3ecd6', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#7a6a45', marginBottom: 8}}>to-do list</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, borderTop: '1.5px solid #d8cba5', paddingTop: 8, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: '#2c2416'}}>
          <div style={{width: 26, height: 26, borderRadius: 5, border: '3px solid #7a6a45'}} />
          <div style={{position: 'relative', height: 44, flex: 1}}>
            <div style={{position: 'absolute', left: 0, top: 2, opacity: 1 - clamp01(turn * 2), whiteSpace: 'nowrap'}}>{S.on('nothing') ? 'nothing left: return it' : 'the first continuation: ?'}</div>
            <div style={{position: 'absolute', left: 0, top: 0, opacity: clamp01(turn * 2 - 1), fontFamily: MONO, fontSize: 34, color: '#2f6fd6', whiteSpace: 'nowrap'}}>fn x =&gt; x</div>
          </div>
        </div>
      </div>
      <Answer x={100} y={250} w={960} at="nothing" d={40} s={34}>the identity: {m('sumtree_cps t (fn x => x)', C.text)}</Answer>
      <Lab x={100} y={470} s={22} c={C.dim} o={S.lin('ten', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>on this tree</Lab>
      <Mono x={100} y={510} s={25} o={S.lin('ten', 10)}>{'Node(1, Node(2, Empty, Node(4, Empty, Empty)),\n        Node(3, Empty, Empty))'}</Mono>
      <TreePic x={520} y={680} dx={150} dy={100} r={30} o={S.lin('ten', 10)} />
      {[{t: 'sumtree t', v: sumtree(TREE), x: 1160}, {t: 'sumtree_cps t (fn x => x)', v: SUMCPS.sum, x: 1160}].map((r, i) => (
        <div key={i} style={{position: 'absolute', left: r.x, top: 560 + i * 110, display: 'flex', alignItems: 'baseline', gap: 22, opacity: S.lin('ten', 12, 8 + i * 8)}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: C.text}}>{r.t}</div>
          <div style={{fontFamily: MONO, fontSize: 60, fontWeight: 700, color: C.green}}>{r.v}</div>
        </div>
      ))}
      <Takeaway at="ten" d={20}>Start a CPS function with "nothing left to do": {m('fn x => x')}.</Takeaway>
    </>
  );
};

// ================================================================ S0401 Problem 4 question
const COND = `fun cond(true, left, right) = left
  | cond(false, left, right) = right

fun fact n = cond(n=0, 1, n * (fact (n-1)))`;
export const S0401: React.FC = () => (
  <QScene k={4} n={9} s={44} codeS={32} lang="ml" code={COND} y={220} text={[
    'This doesn\'t work as a replacement for ', {t: 'if-then-else', mono: true}, '. Explain exactly why, using ', {t: 'fact 2', mono: true}, '.',
  ]} />
);

// ================================================================ S0402 W: arguments first, a chain of cond boxes
const CondBox: React.FC<{n: number; lit?: number; o?: number}> = ({n, lit = 0, o = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 300, height: 180, opacity: o, boxSizing: 'border-box', borderRadius: 16, padding: '12px 14px', background: 'linear-gradient(180deg, #24305a, #1a2346)', border: `3px solid ${C.blue}`}}>
    <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{`fact ${sml(n)}`}<span style={{color: C.dim, fontSize: 22}}> = cond(</span></div>
    <div style={{display: 'flex', gap: 8, marginTop: 12}}>
      {[`${sml(n)}=0`, '1', `${sml(n)} * fact ${sml(n - 1)}`].map((t, i) => (
        <div key={i} style={{flex: i === 2 ? '1.8 1 0' : '1 1 0', minWidth: 0, height: 74, boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${i === 0 && lit ? C.green : i === 2 ? C.amber : C.slate}`, background: i === 0 && lit ? rgba(C.green, 0.25 * lit) : rgba(C.slate, 0.08), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 19, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: 1.15, padding: '0 4px'}}>
          {i === 0 && lit ? <span style={{color: C.green}}>true</span> : t}
        </div>
      ))}
    </div>
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const calls = EAGER.calls;                                     // 2, 1, 0, -1, -2, …
  const widths = [300, 300, 300, 260, 190, 135, 96, 68, 48, 34, 24];
  const xs: number[] = []; let x = 100; widths.forEach((w, i) => { xs.push(x); x += w + (i < 4 ? 40 : 22); });
  const top = 250;
  const appear = (i: number) => {
    const at = [S.at('f2'), S.at('f2', 50), S.at('f1'), S.at('eq', 40), S.at('fm')];
    if (i < at.length) return at[i];
    return S.at('forever') + (i - at.length) * 7;
  };
  const shown = widths.map((_, i) => i < calls.length && S.f >= appear(i));
  const rough = ez(S, 'forever', 40, 10);
  const exhausted = ez(S, 'forever', 12, 50);
  const lit0 = S.on('eq') ? S.lin('eq', 10) : 0;
  const box = (i: number) => {
    const w = widths[i], sc = w / 300;
    const p = clamp01((S.f - appear(i)) / 8);
    return (
      <div key={i} style={{position: 'absolute', left: xs[i], top: top + (180 - 180 * sc) / 2, width: w, height: 180 * sc, transform: `translateY(${(1 - p) * 20}px)`, opacity: p}}>
        <div style={{transform: `scale(${sc})`, transformOrigin: '0 0'}}><CondBox n={calls[i]} lit={calls[i] === 0 ? lit0 : 0} /></div>
      </div>
    );
  };
  const cable = (i: number) => {
    const w = widths[i], sc = w / 300;
    const x1 = xs[i] + w - 14 * sc, y1 = top + 90 + 60 * sc, x2 = xs[i + 1], y2 = top + 90;
    const p = clamp01((S.f - appear(i + 1) + 8) / 8);
    return <path key={'c' + i} d={`M ${x1} ${y1} C ${x1 + 30} ${y1 + 30}, ${x2 - 30} ${y2}, ${lerp(x1, x2, p)} ${lerp(y1, y2, p)}`} fill="none" stroke={C.amber} strokeWidth={4 * Math.max(0.5, sc)} />;
  };
  const nearN = 4;   // boxes 0..3 sit outside the frayed end
  const fixCode = `fun cond(true, left, right) = left ()
  | cond(false, left, right) = right ()

fun fact n = cond(n=0, fn () => 1, fn () => n * fact (n-1))`;
  return (
    <>
      <QStrip k={4} n={9} text={<>Why {m('cond')} can't replace {m('if-then-else')}: evaluate {m('fact 2')}</>} shrink />
      <Lab x={100} y={205} s={26} c={C.text} o={S.lin('args', 10)}>ML evaluates <b style={{color: C.amber}}>every argument</b> before the call</Lab>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {widths.slice(0, nearN).map((_, i) => shown[i + 1] ? cable(i) : null)}
      </svg>
      {widths.slice(0, nearN).map((_, i) => shown[i] ? box(i) : null)}
      {/* the far end of the chain: more boxes, smaller and faster, fraying as the stack runs out */}
      <Fx x={xs[nearN] - 60} y={top - 20} w={1916 - (xs[nearN] - 60)} h={230} effects={rough > 0 ? [roughenEdges({amount: rough, border: 10 + 50 * rough, scale: 0.12, seed: 40})] : []}>
        <div style={{position: 'absolute', left: -(xs[nearN] - 60), top: -(top - 20), width: 1920, height: 1080}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
            {widths.slice(nearN - 1, -1).map((_, j) => { const i = j + nearN - 1; return shown[i + 1] ? cable(i) : null; })}
          </svg>
          {widths.slice(nearN).map((_, j) => shown[j + nearN] ? box(j + nearN) : null)}
        </div>
      </Fx>
      <Lab x={1500} y={455} s={28} c={C.red} o={exhausted}>stack exhausted</Lab>
      {S.on('eq') ? <Lab x={xs[2]} y={top + 196} s={22} c={C.green} o={S.lin('eq', 10)}>0 = 0, yet its third argument still runs</Lab> : null}
      <Rows x={100} y={top + 250} w={800} s={26} gap={8} rows={[
        {at: 'never', t: <>The base case is never chosen: the recursive branch runs <i>before</i> {m('cond')} can choose.</>},
      ]} />
      {/* built-in if: only the chosen branch opens */}
      {S.on('if') ? (() => {
        const o = S.lin('if', 12), open = ez(S, 'if', 16, 30);
        return (
          <div style={{position: 'absolute', left: 1000, top: 560, width: 820, opacity: o}}>
            <div style={{fontFamily: MONO, fontSize: 28, color: C.text}}><b style={{color: C.violet}}>if</b> 0 = 0 <span style={{color: C.green}}>(true)</span></div>
            <div style={{display: 'flex', gap: 24, marginTop: 14}}>
              {[{k: 'then', t: '1', open: true}, {k: 'else', t: '0 * fact ~1', open: false}].map(b => (
                <div key={b.k} style={{flex: 1, height: 96, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${b.open ? C.green : C.slate}`, background: b.open ? rgba(C.green, 0.2 * open) : '#141a33', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, color: b.open ? C.text : C.dim, position: 'relative', overflow: 'hidden'}}>
                  <span style={{opacity: b.open ? open : 0.25}}>{b.k} {b.t}</span>
                  {!b.open ? <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, #232b4d 0 10px, #1a213f 10px 20px)', opacity: 0.85}} /> : null}
                </div>
              ))}
            </div>
            <div style={{fontFamily: FONT, fontSize: 21, color: C.dim, marginTop: 8}}>the test first, then only the chosen branch</div>
          </div>
        );
      })() : null}
      <Listing x={100} y={top + 360} w={860} s={22} o={S.lin('thunk', 10)} lang="ml" code={fixCode} show={i => (S.f - S.at('thunk') - i * 6) / 14} title="the fix: delay the branches" />
      {S.on('thunk') ? <Lab x={100} y={top + 590} s={22} c={C.green} o={S.lin('thunk', 10, 40)}>{`cond calls only the one it picks: fact 2 = ${LAZY2}`}</Lab> : null}
      <Takeaway at="thunk" d={30}>A function evaluates all its arguments first; {m('if')} evaluates only one branch.</Takeaway>
    </>
  );
};
void Wrong; void typedN;
