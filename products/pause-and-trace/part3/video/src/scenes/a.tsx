// Chapters 0–1: intro, Toolkit F (statements and assertions), Problem 1 (a loop from an invariant).
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from '../kit';
import {L, QScene, QStrip, Answer, Takeaway, Toolkit, Listing, Rows, Lab, Mono, Illus, codeX, codeY, ez, lerp, clamp01, typedN} from '../series';
import {F35} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const cw = (s: number) => s * 0.6;   // JetBrains Mono advance

// ================================================================ S0001 intro: by hand | in Prolog, across a seam
export const S0001: React.FC = () => {
  const S = useS();
  const title = 'Pause and Trace', sub = 'Loops, Continuations and Search';
  const n1 = typedN(S, title.length, S.at('title'), S.at('title', 22));
  const n2 = typedN(S, sub.length, S.at('title', 18), S.at('title', 44));
  const seam = ez(S, 'title', 30, 20);
  const hand: {t: string; at: string; y: number}[] = [{t: 'a loop', at: 'loop', y: 440}, {t: 'continuations', at: 'cont', y: 540}, {t: 'a conditional', at: 'cond', y: 640}];
  // the pen: writes each word, then crosses the seam on "hand it to Prolog" and becomes the ?- prompt
  const write = (k: string) => clamp01((S.f - S.at(k)) / 26);
  const lastHand = hand.filter(h => S.on(h.at)).pop();
  const cross = ez(S, 'prolog', 22);
  const penX0 = lastHand ? 330 + write(lastHand.at) * (lastHand.t.length * 30) : 330;
  const penY0 = lastHand ? lastHand.y + 40 : 480;
  const penX = lerp(penX0, 1060, cross), penY = lerp(penY0, 470, cross) - Math.sin(cross * Math.PI) * 120;
  const lines = [{t: 'unification.', at: 'unif'}, {t: 'search.', at: 'search'}];
  const blinkOn = !S.on('quiet') ? Math.floor(S.f / 15) % 2 === 0 : true;
  const strip = ez(S, 'quiet', 22);
  const steps = ['Question', '4 s', 'Answer', 'In plain words'];
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: FONT, fontSize: 110, fontWeight: 800, color: C.text}}>{title.slice(0, n1)}<span style={{opacity: 0}}>{title.slice(n1)}</span></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', fontFamily: FONT, fontSize: 56, fontWeight: 700, color: C.teal}}>{sub.slice(0, n2)}<span style={{opacity: 0}}>{sub.slice(n2)}</span></div>
      {/* the seam */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <line x1={960} y1={400} x2={960} y2={400 + 330 * seam} stroke={rgba(C.line, 1)} strokeWidth={4} strokeDasharray="10 10" />
      </svg>
      <Lab x={300} y={372} s={22} c={C.dim} o={seam} style={{letterSpacing: 3, textTransform: 'uppercase'}}>by hand</Lab>
      <Lab x={1060} y={372} s={22} c={C.dim} o={seam} style={{letterSpacing: 3, textTransform: 'uppercase'}}>left to Prolog</Lab>
      {/* left: three words in handwriting, one per phrase */}
      {hand.map(h => S.on(h.at) ? (
        <div key={h.t} style={{position: 'absolute', left: 300, top: h.y, fontFamily: FONT, fontStyle: 'italic', fontWeight: 600, fontSize: 60, color: C.gold, transform: 'rotate(-2deg)', clipPath: `inset(-20px ${100 - 100 * write(h.at)}% -20px -20px)`, whiteSpace: 'nowrap'}}>{h.t}</div>
      ) : null)}
      {/* the pen nib */}
      {S.on('loop') && cross < 1 ? <div style={{position: 'absolute', left: penX, top: penY, width: 14, height: 14, borderRadius: 7, background: C.gold, boxShadow: `0 0 14px ${C.gold}`, opacity: 1 - cross}} /> : null}
      {/* right: the prompt */}
      {cross > 0 ? lines.map((l, i) => {
        const shown = S.on(l.at) ? l.t.slice(0, typedN(S, l.t.length, S.at(l.at), S.at(l.at, 18))) : '';
        const active = i === lines.filter(x => S.on(x.at)).length - 1 || (i === 0 && !S.on('unif'));
        return (i === 0 || S.on(l.at)) ? (
          <div key={i} style={{position: 'absolute', left: 1060, top: 440 + i * 100, fontFamily: MONO, fontSize: 54, fontWeight: 700, color: C.text, opacity: i === 0 ? cross : 1, whiteSpace: 'pre'}}>
            <span style={{color: C.dim}}>?- </span><span style={{color: C.teal}}>{shown}</span>
            {active ? <span style={{display: 'inline-block', width: 28, height: 52, marginLeft: 4, transform: 'translateY(8px)', background: C.text, opacity: blinkOn ? 0.85 : 0}} /> : null}
          </div>
        ) : null;
      }) : null}
      {/* the four-step strip, as a sequence of statements */}
      {strip > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 800 + (1 - strip) * 40, opacity: strip, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
          {steps.map((t, i) => (
            <React.Fragment key={t}>
              <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: i === 1 ? C.amber : C.text, padding: '14px 30px', borderRadius: 14, background: rgba(i === 1 ? C.amber : C.blue, 0.14), border: `2.5px solid ${rgba(i === 1 ? C.amber : C.blue, 0.7)}`}}>{t}</div>
              {i < 3 ? <div style={{fontFamily: MONO, fontSize: 46, fontWeight: 700, color: C.dim}}>;</div> : null}
            </React.Fragment>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0101 Toolkit F: statements and assertions, with a rule bar
export const S0101: React.FC = () => {
  const S = useS();
  const bx = 1150, bw = 700, by = 480, s = 31;
  const prem = '{ P and E } S { P }';
  const concl = ['{ P }', ' while E do S ', '{ P and not E }'];
  const pIn = ez(S, 'rule', 18);
  const bar = ez(S, 'rule', 16, 10);
  const c0 = ez(S, 'every', 20), c1 = ez(S, 'every', 14, 14), c2 = ez(S, 'stops', 16);
  const cx0 = bx + (bw - (concl.join('').length) * cw(s)) / 2;
  const premX = bx + (bw - prem.length * cw(s)) / 2;
  // the P of the premise's postcondition is copied down to the conclusion's left end
  const pSrcX = premX + (prem.length - 3) * cw(s), pSrcY = by - 70;
  const pDstX = cx0 + 2 * cw(s), pDstY = by + 28;
  const variant = S.on('drops') ? Math.max(0, 3 - Math.floor((S.f - S.at('drops')) / 9)) : 3;
  return (
    <>
      <Toolkit title="Statements and assertions" w={1000} s={30} rows={[
        {at: 'stmts', k: 'Statements:', t: <>{m('x := e')} · {m('S1; S2')} · {m('if E then S1 else S2')} · {m('while E do S')} · {m('begin S end')}</>},
        {at: 'asrt', k: 'Assertions', t: <>{m('{ P }')} state what holds when control reaches that point: precondition before, postcondition after.</>},
        {at: 'rule', k: 'While rule:', t: <>if {m('{ P and E } S { P }')}, then {m('{ P } while E do S { P and not E }')}. P is the <b>invariant</b>: true before every test.</>},
        {at: 'term', k: 'Termination:', t: <>find a whole number, the <b>variant</b>, that is never negative and drops on every pass.</>},
      ]} />
      {/* the rule bar */}
      <Illus x={bx} y={250} o={pIn} />
      <Mono x={premX} y={by - 92 + (1 - pIn) * -30} s={s} o={pIn} c={C.text}>{prem}</Mono>
      <div style={{position: 'absolute', left: bx + bw / 2 - (bw / 2) * bar, top: by, width: bw * bar, height: 5, borderRadius: 3, background: C.teal}} />
      {/* the copied P travelling down */}
      {c0 > 0 && c0 < 1 ? <Mono x={lerp(pSrcX, pDstX, c0)} y={lerp(pSrcY, pDstY, c0)} s={s} c={C.gold}>P</Mono> : null}
      <Mono x={cx0} y={by + 28} s={s} c={C.text}>
        <span style={{opacity: c0 >= 1 ? 1 : 0, color: C.gold}}>{concl[0]}</span>
        <span style={{opacity: c1}}>{concl[1]}</span>
        <span style={{opacity: c2, color: C.gold}}>{concl[2]}</span>
      </Mono>
      <Lab x={bx} y={by + 100} s={22} c={C.dim} o={c2}>if the body keeps P, the loop keeps P, and leaves with E false</Lab>
      {/* the variant */}
      {S.on('term') ? (
        <div style={{position: 'absolute', left: bx + bw / 2 - 70, top: 720, width: 140, height: 140, borderRadius: 20, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 90, fontWeight: 700, color: C.amber, opacity: S.lin('term', 12)}}>{variant}</div>
      ) : null}
      <Lab x={bx + bw / 2 + 90} y={770} s={24} c={C.amber} o={S.on('term') ? S.lin('term', 12) : 0}>variant</Lab>
    </>
  );
};

// ================================================================ S0102 Problem 1 question
const FCASES = `f(v, w) = 0                   if v = 0 or w = 0
          f(v, w/2) * v       if v, w > 0 and w is even
          f(v-1, w-1) + v     if v, w > 0 and w is odd`;
export const S0102: React.FC = () => {
  const S = useS();
  return (
    <QScene k={1} n={9} y={150} s={34} w={1400} codeS={28} lang="plain" code={FCASES} text={[
      'Write an iterative program that computes ', {t: 'f(v0, w0)', mono: true}, ' for nonnegative ', {t: 'v0', mono: true}, ', ', {t: 'w0', mono: true},
      ', using variables ', {t: 'v, w, x, y', mono: true}, ' and a while loop whose invariant is the line below. The body should be a single if-then-else. ',
      'Put the precondition, the invariant and the postcondition in place, say which variable holds the result, and argue that the program terminates.',
    ]}>
      <div style={{marginTop: 18, fontFamily: MONO, fontSize: 30, color: C.dim, opacity: S.lin('inv', 14), whiteSpace: 'pre'}}>{'{ f(v, w) * x + y = f(v0, w0)  and  v ≥ 0  and  w ≥ 0 }'}</div>
    </QScene>
  );
};

// ================================================================ S0103 W1: starting and stopping
const P1STRIP = <>A loop for {m('f(v0, w0)')} with invariant {m('f(v, w) * x + y = f(v0, w0)')}</>;
const INV = 'f(v, w) * x + y = f(v0, w0)';
export const S0103: React.FC = () => {
  const S = useS();
  const s = 64, w1 = cw(s);
  const x0 = (1920 - INV.length * w1) / 2;
  const col = (i: number) => x0 + i * w1;
  // line A: the start
  const ya = 400;
  const assign = 'v := v0;   w := w0;   x := 1;   y := 0';
  const na = typedN(S, assign.length, S.at('start'), S.at('start', 30));
  const ax0 = (1920 - assign.length * cw(40)) / 2;
  const drop = ez(S, 'xy', 22);
  const xi = INV.indexOf('x'), yi = INV.indexOf('y', xi);
  const src1 = ax0 + assign.indexOf('1') * cw(40), src0 = ax0 + assign.indexOf('0;   ', assign.indexOf('y')) * cw(40);
  const ok = S.on('true') ? S.sp('true', 0, {damping: 10, stiffness: 180}) : 0;
  // line B: the exit
  const yb = 700;
  const zero = ez(S, 'zero', 16), coll = ez(S, 'zero', 22, 30);
  const leftEnd = INV.indexOf('y') + 1;  // "f(v, w) * x + y"
  const yPos = INV.indexOf('y');
  const shiftR = coll * (yPos * w1);     // the left side collapses onto y
  const ring = ez(S, 'res', 16);
  return (
    <>
      <QStrip k={1} n={9} text={P1STRIP} shrink />
      <Lab x={100} y={232} s={24} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>start</Lab>
      <Mono x={ax0} y={262} s={40} c={C.text}>{assign.slice(0, na)}</Mono>
      {/* the invariant at the start */}
      <Mono x={x0} y={ya} s={s} c={C.text}>
        {INV.split('').map((ch, i) => <span key={i} style={{opacity: (i === xi || i === yi) ? 1 - drop : 1, color: ch === 'x' || ch === 'y' ? C.gold : undefined}}>{ch}</span>)}
      </Mono>
      {drop > 0 ? <>
        <Mono x={lerp(src1, col(xi), drop)} y={lerp(262, ya, drop) - Math.sin(drop * Math.PI) * 50} s={s * lerp(40 / 64, 1, drop)} c={C.amber}>1</Mono>
        <Mono x={lerp(src0, col(yi), drop)} y={lerp(262, ya, drop) - Math.sin(drop * Math.PI) * 50} s={s * lerp(40 / 64, 1, drop)} c={C.amber}>0</Mono>
      </> : null}
      {ok > 0 ? <div style={{position: 'absolute', left: col(INV.length) + 30, top: ya - 4, fontFamily: FONT, fontSize: 80, fontWeight: 900, color: C.green, transform: `scale(${ok})`}}>✓</div> : null}
      <Lab x={x0} y={ya + 92} s={26} c={C.dim} o={S.on('true') ? S.lin('true', 12, 6) : 0}>{'f(v0, w0) · 1 + 0 = f(v0, w0): it says f of the inputs equals itself'}</Lab>
      {/* the invariant at the exit */}
      <Lab x={100} y={yb - 70} s={24} c={C.dim} o={S.lin('zero', 10)} style={{letterSpacing: 2, textTransform: 'uppercase'}}>exit: v = 0 or w = 0</Lab>
      <Mono x={x0} y={yb} s={s} c={C.text} o={S.on('zero') ? 1 : 0.35}>
        {INV.split('').map((ch, i) => {
          if (i < 7) return <span key={i} style={{color: zero > 0 ? C.dim : undefined, opacity: zero < 1 ? 1 : 0}}>{ch}</span>;
          if (i < yPos) return <span key={i} style={{opacity: 1 - coll}}>{ch}</span>;
          return <span key={i} style={{display: 'inline-block', transform: `translateX(${-shiftR}px)`, color: i === yPos ? C.gold : undefined}}>{ch}</span>;
        })}
      </Mono>
      {zero > 0.5 && coll < 1 ? <Mono x={x0 + 6 * w1} y={yb} s={s} c={C.amber} o={(zero - 0.5) * 2 * (1 - coll)}>0</Mono> : null}
      {ring > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <ellipse cx={x0 + w1 / 2} cy={yb + s * 0.66} rx={w1 * 1.2} ry={s * 0.75} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray={`${ring * 300} 400`} />
        </svg>
      ) : null}
      <Rows x={x0} y={yb + 110} w={1200} s={30} rows={[
        {at: 'zero', d: 34, t: <>loop test: {m('v <> 0 and w <> 0')}</>},
        {at: 'res', t: <>the result is in {m('y')}</>, c: C.green},
      ]} />
      <div style={{display: 'none'}}>{leftEnd}</div>
    </>
  );
};

// ================================================================ S0104 W2: the two branches
export const S0104: React.FC = () => {
  const S = useS();
  const s = 38, w1 = cw(s);
  const colX = [120, 1000];
  const head = 'f(v, w) * x + y';
  // even: = f(v, w/2) * v * x + y  →  = f(v, w/2) * (x * v) + y
  const e2 = '= f(v, w/2) * v * x + y';
  const e3a = '= f(v, w/2) * ', e3b = '(x * ', e3c = ') + y';
  const push = ez(S, 'push', 24);
  const vFrom = colX[0] + e2.indexOf('v * x') * w1, vTo = colX[0] + (e3a.length + e3b.length) * w1;
  // odd: = (f(v-1, w-1) + v) * x + y  →  = f(v-1, w-1) * x + (y + v * x)
  const o2 = '= (f(v-1, w-1) + v) * x + y';
  const o3a = '= f(v-1, w-1) * x + (y + ', o3c = ')';
  const add = ez(S, 'addy', 24);
  const vxFrom = colX[1] + o2.indexOf('v)') * w1, vxTo = colX[1] + o3a.length * w1;
  const dec = ez(S, 'dec', 14);
  const ghost = ez(S, 'order', 16);
  const rowY = [320, 430, 560];
  const Head: React.FC<{i: number; t: string; at: string; c: string}> = ({i, t, at, c}) => (
    <div style={{position: 'absolute', left: colX[i] - 30, top: 232, width: 800, opacity: S.on(at) ? S.lin(at, 10) : 0.25}}>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c}}>{t}</div>
    </div>
  );
  return (
    <>
      <QStrip k={1} n={9} text={P1STRIP} />
      <div style={{position: 'absolute', left: 960, top: 240, width: 3, height: 640, background: rgba(C.line, 0.9)}} />
      <Head i={0} t="w even" at="even" c={C.teal} />
      <Head i={1} t="w odd" at="odd" c={C.violet} />
      {/* even column */}
      <Mono x={colX[0]} y={rowY[0]} s={s} o={S.on('body') ? S.lin('body', 10) : 0}>{head}</Mono>
      <Mono x={colX[0]} y={rowY[1]} s={s} o={S.lin('even', 12)}>{e2}</Mono>
      <Lab x={colX[0]} y={rowY[1] + 56} s={23} c={C.dim} o={S.lin('even', 12, 8)}>{'f(v, w) = f(v, w/2) · v'}</Lab>
      {push > 0 ? <>
        <Mono x={colX[0]} y={rowY[2]} s={s} o={clamp01(push * 2)}>{e3a}<span style={{color: C.teal}}>{e3b}</span><span style={{opacity: 0}}>v</span><span style={{color: C.teal}}>{e3c.slice(0, 1)}</span>{e3c.slice(1)}</Mono>
        <Mono x={lerp(vFrom, vTo, push)} y={lerp(rowY[1], rowY[2], push) - Math.sin(push * Math.PI) * 40} s={s} c={C.amber}>v</Mono>
      </> : null}
      <Rows x={colX[0]} y={680} w={800} s={34} rows={[
        {at: 'push', d: 10, t: <>{m('x := x * v', C.teal)}</>, why: 'the extra v goes into x'},
        {at: 'half', t: <>{m('w := w div 2', C.teal)}</>, why: 'w is halved'},
      ]} whyW={330} />
      {/* odd column */}
      <Mono x={colX[1]} y={rowY[0]} s={s} o={S.on('body') ? S.lin('body', 10) : 0}>{head}</Mono>
      <Mono x={colX[1]} y={rowY[1]} s={s} o={S.lin('odd', 12)}>{o2}</Mono>
      <Lab x={colX[1]} y={rowY[1] + 56} s={23} c={C.dim} o={S.lin('odd', 12, 8)}>{'f(v, w) = f(v-1, w-1) + v'}</Lab>
      {add > 0 ? <>
        <Mono x={colX[1]} y={rowY[2]} s={s} o={clamp01(add * 2)}>{'= f(v-1, w-1) * x + '}<span style={{color: C.violet}}>{'(y + '}</span><span style={{opacity: 0}}>v * x</span><span style={{color: C.violet}}>{o3c}</span></Mono>
        <Mono x={lerp(vxFrom, vxTo, add)} y={lerp(rowY[1], rowY[2], add) - Math.sin(add * Math.PI) * 40} s={s} c={C.amber}>{add < 0.5 ? 'v' : 'v * x'}</Mono>
      </> : null}
      <Rows x={colX[1]} y={680} w={820} s={34} rows={[
        {at: 'addy', d: 10, t: <>{m('y := y + v * x', C.violet)}</>, why: 'the extra v, times x, goes into y'},
        {at: 'dec', t: <>{m('v := v - 1;  w := w - 1', C.violet)}</>, why: 'then both drop'},
      ]} whyW={330} />
      {/* the ghost of the old v beside y's update */}
      {ghost > 0 ? <>
        <div style={{position: 'absolute', left: colX[1] + 9 * cw(30.6) - 8, top: 672, width: 40, height: 52, borderRadius: 8, border: `2.5px dashed ${rgba(C.amber, ghost)}`}} />
        <Lab x={colX[1]} y={840} s={26} c={C.amber} o={ghost}>y must use the old v: update y before v</Lab>
      </> : null}
      {dec > 0 ? <Mono x={colX[1] + 9 * cw(30.6) - 14} y={638 - dec * 6} s={22} c={C.amber} o={ghost * 0.6}>old v</Mono> : null}
    </>
  );
};

// ================================================================ S0105 W3: the program, a trace, and why it stops
const PROG = `{ v0 ≥ 0 and w0 ≥ 0 }
v := v0;  w := w0;  x := 1;  y := 0;
{ invariant: f(v, w) * x + y = f(v0, w0) and v ≥ 0 and w ≥ 0 }
while v <> 0 and w <> 0 do
    if w mod 2 = 0 then
        begin  x := x * v;  w := w div 2  end
    else
        begin  y := y + v * x;  v := v - 1;  w := w - 1  end;
{ y = f(v0, w0) }`;
export const S0105: React.FC = () => {
  const S = useS();
  const ls = 26, lx = 100, ly = 220;
  const rowCues = ['try35', 'r1', 'r2', 'r3', 'r4'];
  const shownRows = rowCues.filter(k => S.on(k)).length;
  const cur = Math.max(0, shownRows - 1);
  const hl = rowCues.slice(1).map((k, i) => ({at: k, a: F35[i + 1].branch === 'even' ? 6 : 8, b: F35[i + 1].branch === 'even' ? 6 : 8, c: F35[i + 1].branch === 'even' ? C.teal : C.violet, until: rowCues[i + 2] ?? 'eleven'}));
  const tx = 1200, ty = 236, rw = 80;
  const barX = 1700, barBase = 860, unit = 64;
  const wNow = F35[cur].w;
  const wPrev = F35[Math.max(0, cur - 1)].w;
  const wAnim = shownRows > 1 ? lerp(wPrev, wNow, ez(S, rowCues[cur], 14)) : F35[0].w;
  const floor = S.on('stop') ? S.lin('stop', 10) : 0;
  return (
    <>
      <QStrip k={1} n={9} text={P1STRIP} />
      <Listing x={lx} y={ly} w={1050} s={ls} lang="pascal" code={PROG.split('\n').map(l => l.startsWith('{') ? '\u200b' : l).join('\n')} hl={hl} show={i => (S.f - S.at('prog') - i * 3) / 10} />
      {/* the assertions, in grey (drawn over the listing's blank lines) */}
      {PROG.split('\n').map((l, i) => l.startsWith('{') ? (
        <Mono key={i} x={codeX(lx, ls, 0) - 4} y={codeY(ly, ls, i + 1) - ls * 0.71} s={ls} c={C.dim} weight={500} style={{lineHeight: 1.42, fontStyle: 'italic'}}>{l.slice(0, Math.round(l.length * clamp01((S.f - S.at('prog') - i * 3) / 10)))}</Mono>
      ) : null)}
      {/* the trace table */}
      <div style={{position: 'absolute', left: tx, top: ty, opacity: S.on('try35') ? S.lin('try35', 10) : 0}}>
        <div style={{display: 'flex', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, borderBottom: `2px solid ${C.line}`, paddingBottom: 6}}>
          {['v', 'w', 'x', 'y'].map(h => <div key={h} style={{width: rw, textAlign: 'center'}}>{h}</div>)}
        </div>
        {F35.slice(0, shownRows).map((r, i) => (
          <div key={i} style={{display: 'flex', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: i === shownRows - 1 ? C.text : C.dim, marginTop: 8, opacity: ez(S, rowCues[i], 10)}}>
            {[r.v, r.w, r.x, r.y].map((v, j) => <div key={j} style={{width: rw, textAlign: 'center', color: j === 3 && i === 4 ? C.green : undefined}}>{v}</div>)}
            <div style={{fontFamily: FONT, fontSize: 20, color: r.branch === 'even' ? C.teal : C.violet, marginLeft: 10, alignSelf: 'center'}}>{r.branch ? `${F35[i - 1].w} ${r.branch}` : 'start'}</div>
          </div>
        ))}
      </div>
      {/* the variant w as a bar */}
      <div style={{position: 'absolute', left: barX - 20, top: barBase - 5 * unit - 50, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.amber, opacity: S.on('try35') ? 1 : 0}}>variant w</div>
      <div style={{position: 'absolute', left: barX, top: barBase - wAnim * unit, width: 70, height: wAnim * unit, background: rgba(C.amber, 0.75), borderRadius: '8px 8px 0 0', opacity: S.on('try35') ? 1 : 0}} />
      <Mono x={barX + 84} y={barBase - wAnim * unit - 22} s={30} c={C.amber} o={S.on('try35') ? 1 : 0}>{Math.round(wAnim)}</Mono>
      <div style={{position: 'absolute', left: barX - 30, top: barBase, width: 150, height: 4 + 4 * floor, background: floor > 0 ? C.green : C.line, boxShadow: floor > 0 ? `0 0 ${18 * floor}px ${C.green}` : undefined}} />
      <Lab x={barX - 30} y={barBase + 16} s={21} c={floor > 0 ? C.green : C.dim} o={S.on('try35') ? 1 : 0}>0: never below</Lab>
      <Answer x={1200} y={580} w={430} at="eleven" s={36}>{m('y = 11 = f(3, 5)', C.text)}</Answer>
      <Rows x={lx} y={770} w={1060} s={27} gap={8} rows={[
        {at: 'stop', t: <>{m('w')} is a whole number, never negative, and drops on every pass, so at most {m('w0')} passes.</>},
        {at: 'halve', t: <span style={{color: C.dim, fontWeight: 500}}>({m('v ≥ 0', C.dim)} is kept because the odd branch runs only when {m('v > 0', C.dim)}.)</span>},
      ]} />
      <Takeaway at="halve" d={10}>Each branch moves part of {m('f')} out of the unknown {m('f(v, w)')} and into {m('x')} or {m('y')}.</Takeaway>
    </>
  );
};
void codeX; void codeY; void interpolate; void CL;
