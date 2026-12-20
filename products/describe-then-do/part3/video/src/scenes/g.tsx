// Nested actions (S0401); same order, or not at all (S0402); the if as a line, pause (S0403); lines, or braces and semicolons, `lines` (S0404).
import React from 'react';
import {lines as linesFx} from '@remotion/effects/lines';
import {C, FONT, MONO, H, Svg, useS, rgba, Ring} from '../kit';
import {LeanCard, leanGeom, Info, Nope, paintLean, fixW} from '../lean';
import {Illus, Lab, Fx, useGapDim, Question} from '../motifs';
import {lerp} from '../world';
import {DUMP, DUMP_NESTED, FILESTREAM, FILESTREAM_NESTED, LIFTED, HANDLE_NESTED, GETNUMS, TEST_NESTED, NESTED_IF_MSG, TEST_WRITTEN, OUT_ABC,
  TEST2, OUT_TEST2, LIFTED_A, LIFTED_B, L1, L2, L3, LAYOUT_OUT} from '../code';

// ------------------------------------------------------------------ a code card whose pieces move
// Same look and geometry as LeanCard (leanGeom works on it), but every piece of text is placed at a (row, column) that may be
// fractional, so pieces can slide between lines while the card grows or shrinks.
type Item = {t: string; r: number; c: number; o?: number; col?: string; ghost?: boolean; glow?: number};
type Bar = {r: number; n?: number; c: string; o: number};
const TokCard: React.FC<{x: number; y: number; w: number; s: number; rows: number; items: Item[]; bars?: Bar[]; title?: string; o?: number; border?: string}> =
  ({x, y, w, s, rows, items, bars = [], title, o = 1, border = C.line}) => {
  const lh = s * 1.45, cw = s * 0.6, padL = s * 0.8, padT = s * 0.5;
  const titleH = title ? s * 1.1 + s * 0.68 + 1 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: titleH + 2 * padT + rows * lh + 4, boxSizing: 'border-box', borderRadius: 16, background: '#111318',
      border: `2px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden', opacity: o}}>
      {title ? <div style={{fontFamily: MONO, fontSize: s * 0.72, lineHeight: `${s * 1.1}px`, fontWeight: 700, color: C.dim, padding: `${s * 0.34}px ${s * 0.8}px`, borderBottom: `1px solid ${C.line}`, background: C.panel, whiteSpace: 'nowrap'}}>{title}</div> : null}
      {bars.map((b, i) => b.o > 0.001 ? <div key={`b${i}`} style={{position: 'absolute', left: 0, right: 0, top: titleH + padT + b.r * lh, height: (b.n ?? 1) * lh, background: rgba(b.c, 0.13 * b.o)}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 5, height: '100%', background: rgba(b.c, b.o)}} /></div> : null)}
      {items.map((it, i) => (it.o ?? 1) <= 0.001 ? null : (
        <div key={i} style={{position: 'absolute', left: padL + it.c * cw, top: titleH + padT + it.r * lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre',
          opacity: it.o ?? 1, color: it.ghost ? C.dim : it.col, fontStyle: it.ghost ? 'italic' : undefined,
          textShadow: it.glow ? `0 0 ${16 * it.glow}px ${rgba(C.gold, it.glow)}` : undefined}}>
          {it.ghost || it.col ? fixW(it.t, i) : paintLean(it.t, i)}
        </div>))}
    </div>
  );
};
const whole = (ls: string[], r0 = 0, o = 1): Item[] => ls.map((t, i) => ({t, r: r0 + i, c: 0, o}));
const at = (line: string, tok: string) => { const i = line.indexOf(tok); if (i < 0) throw new Error(`no ${tok} in ${line}`); return i; };

// ------------------------------------------------------------------ S0401 Nested actions
const DC = {x: 80, y: 230, s: 24, w: 880};
const FC4 = {x: 80, y: 600, s: 22, w: 1080};
export const S0401: React.FC = () => {
  const S = useS();
  const e = (k: string, dur: number, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  // ---- dump: two lines merge (paren), then Lean's view of the lifted line (lift, fresh, puts), then back
  const D5 = DUMP[5], D6 = DUMP[6], N5 = DUMP_NESTED[5];
  const cA = at(D5, 'IO.getStdout'), nA = at(N5, 'IO.getStdout'), nP = at(N5, ')'), wD = at(D6, '.write'), wN = at(N5, '.write');
  const p1 = e('paren', 16), p2 = e('paren', 14, 16);
  const q1 = e('lift', 12), q2 = e('lift', 18, 10), fr = S.on('fresh') ? Math.min(1, S.ease('fresh', 10)) * (1 - e('puts', 10)) : 0;
  const rr = e('puts', 18), z = e('puts', 18, 56);
  let dItems: Item[] = [], dRows = 8;
  const base = whole(DUMP.slice(0, 5));
  if (!S.on('paren')) dItems = whole(DUMP);
  else if (!S.on('lift')) {
    dRows = 8 - p2;
    dItems = [...base,
      {t: D5.slice(0, cA), r: 5, c: 0, o: 1 - Math.min(1, p1 * 2)},
      {t: 'IO.getStdout', r: lerp(5, 6, p1) - p2, c: lerp(cA, nA, p1)},
      {t: '(←', r: 6 - p2, c: 4, o: p1}, {t: ')', r: 6 - p2, c: nP, o: p1},
      {t: 'stdout', r: 6 - p2, c: 4, o: 1 - Math.min(1, p1 * 2)},
      {t: D6.slice(wD), r: 6 - p2, c: lerp(wD, wN, p1)},
      {t: DUMP[7], r: 7 - p2, c: 0}];
  } else {
    const open = q1 * (1 - z);
    dRows = 7 + open;
    const nr = 5 + open;
    dItems = [...base,
      {t: '    let ', r: 5, c: 0, o: q2 * (1 - z), ghost: true},
      {t: '✝', r: 5, c: 8, o: q2 * (1 - z), ghost: !fr, col: fr ? C.gold : undefined, glow: fr},
      {t: '←', r: 5, c: 10, o: q2 * (1 - z), ghost: true},
      {t: 'IO.getStdout', r: lerp(nr, 5, q2), c: lerp(nA, 12, q2), o: 1 - z},
      {t: '(←', r: nr, c: 4, o: (1 - q2)}, {t: ')', r: nr, c: nP, o: (1 - q2)},
      {t: '✝', r: lerp(5, nr, rr), c: lerp(8, 4, rr), o: rr > 0 ? 1 - z : 0, ghost: true},
      {t: N5.slice(wN), r: nr, c: lerp(wN, 5, rr), o: 1 - z},
      {t: N5, r: nr, c: 0, o: z},
      {t: DUMP_NESTED[6], r: 6 + open, c: 0}];
  }
  const dBars: Bar[] = [];
  if (S.on('stdout') && !S.on('paren')) dBars.push({r: 5, n: 2, c: C.gold, o: S.ease('stdout', 10)});
  const lens = S.on('lift') ? q2 * (1 - z) : 0;
  // ---- fileStream: the same merge on "called"
  const F = FILESTREAM, FN = FILESTREAM_NESTED;
  const c1 = e('called', 16), c2 = e('called', 14, 16);
  let fItems: Item[], fRows = 9;
  if (!S.on('called')) fItems = whole(F);
  else {
    fRows = 9 - 2 * c2;
    const cE = at(F[1], 'filename.pathExists'), nE = at(FN[1], 'filename.pathExists'), tO = at(F[2], ' then'), tN = at(FN[1], ' then');
    const cS = at(F[3], 'IO.getStderr'), nS = at(FN[2], 'IO.getStderr'), pO = at(F[4], '.putStrLn'), pN = at(FN[2], '.putStrLn');
    fItems = [
      {t: F[0], r: 0, c: 0},
      {t: F[1].slice(0, cE), r: 1, c: 0, o: 1 - Math.min(1, c1 * 2)},
      {t: 'filename.pathExists', r: lerp(1, 2, c1) - c2, c: lerp(cE, nE, c1)},
      {t: '  if not ', r: 2 - c2, c: 0},
      {t: 'fileExists', r: 2 - c2, c: 9, o: 1 - Math.min(1, c1 * 2)},
      {t: '(←', r: 2 - c2, c: 9, o: c1}, {t: ')', r: 2 - c2, c: nE + 19, o: c1},
      {t: ' then', r: 2 - c2, c: lerp(tO, tN, c1)},
      {t: F[3].slice(0, cS), r: 3 - c2, c: 0, o: 1 - Math.min(1, c1 * 2)},
      {t: 'IO.getStderr', r: lerp(3, 4, c1) - 2 * c2, c: lerp(cS, nS, c1)},
      {t: 'stderr', r: 4 - 2 * c2, c: 4, o: 1 - Math.min(1, c1 * 2)},
      {t: '(←', r: 4 - 2 * c2, c: 4, o: c1}, {t: ')', r: 4 - 2 * c2, c: nS + 12, o: c1},
      {t: F[4].slice(pO), r: 4 - 2 * c2, c: lerp(pO, pN, c1)},
      ...F.slice(5).map((t, i) => ({t, r: 5 + i - 2 * c2, c: 0})),
    ];
  }
  const fBars: Bar[] = [];
  if (S.on('exists') && !S.on('called')) fBars.push({r: 1, n: 2, c: C.gold, o: S.ease('exists', 10)}, {r: 3, n: 2, c: C.gold, o: S.ease('exists', 10, 8)});
  const gD = leanGeom(DC.x, DC.y, DC.s), gF = leanGeom(FC4.x, FC4.y, FC4.s);
  // the "named, used once" links: from where a name is bound to its one use
  const link = (g: ReturnType<typeof leanGeom>, r1: number, c1_: number, r2: number, c2_: number, o: number, n: number) => {
    const y1 = g.line(r1 + 1) + g.lh * 0.9, y2 = g.line(r2 + 1) + g.lh * 0.9;
    return <g opacity={o}>
      <line x1={g.col(c1_)} y1={y1} x2={g.col(c1_ + n)} y2={y1} stroke={C.gold} strokeWidth={3} />
      <line x1={g.col(c2_)} y1={y2} x2={g.col(c2_ + n)} y2={y2} stroke={C.gold} strokeWidth={3} />
    </g>;
  };
  const handleRing = S.on('handle') ? S.ease('handle', 14) : 0;
  const longO = S.on('handle') ? S.ease('handle', 14, 20) * (1 - (S.on('helps') ? S.ease('helps', 14) * 0.6 : 0)) : 0;
  return (<>
    <H color={C.violet}>Nested actions</H>
    <TokCard x={DC.x} y={DC.y} w={DC.w} s={DC.s} rows={dRows} items={dItems} bars={dBars} />
    <TokCard x={FC4.x} y={FC4.y} w={FC4.w} s={FC4.s} rows={fRows} items={S.on('called', 30) ? whole(FN) : fItems} bars={fBars} />
    <Svg>
      <defs><marker id="ar4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill={C.gold} /></marker></defs>
      {S.on('stdout') && !S.on('paren') ? link(gD, 5, 8, 6, 4, S.ease('stdout', 12, 6), 6) : null}
      {S.on('exists') && !S.on('called') ? link(gF, 1, 6, 2, 9, S.ease('exists', 12, 6), 10) : null}
      {S.on('exists') && !S.on('called') ? link(gF, 3, 8, 4, 4, S.ease('exists', 12, 14), 6) : null}
    </Svg>
    {S.on('stdout') && !S.on('paren') ? <Lab x={1000} y={gD.line(6) - 4} s={26} c={C.gold} w={520} o={S.ease('stdout', 12, 10)} wt={600}>a name, bound and then used once, straight away</Lab> : null}
    {/* Lean's view of the lifted line */}
    {lens > 0 ? <>
      <Illus x={DC.x + DC.w + 24} y={gD.line(6) + 4} t="illustration: Lean's view" o={lens} />
      <Lab x={DC.x + DC.w + 24} y={gD.line(6) + 52} s={26} c={C.dim} w={760} o={lens} wt={600}>lifted to the nearest enclosing <span style={{fontFamily: MONO, color: C.violet}}>do</span>, executed there</Lab>
    </> : null}
    {fr > 0 ? <Lab x={DC.x + DC.w + 24} y={gD.line(6) + 102} s={26} c={C.gold} w={760} o={fr} wt={600}><span style={{fontFamily: MONO}}>✝</span>  a fresh name, which you never get to see</Lab> : null}
    {S.on('called') ? <div style={{position: 'absolute', left: 1220, top: 640, width: 620, opacity: S.ease('called', 14, 20), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.35}}>
      <span style={{fontFamily: MONO, color: C.violet, background: rgba(C.violet, 0.12), border: `2px solid ${rgba(C.violet, 0.6)}`, borderRadius: 10, padding: '2px 12px'}}>(← …)</span>  a nested action
      <div style={{fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 14}}>saves a name that's used only once</div>
    </div> : null}
    {/* the handle: ringed and left as it is */}
    {handleRing > 0 ? <div style={{position: 'absolute', left: gF.col(4) - 10, top: gF.line(6) - 2, width: (FN[5].length - 4) * gF.cw + 20, height: gF.lh + 4, borderRadius: 10, border: `3px solid ${rgba(C.gold, handleRing)}`}} /> : null}
    {longO > 0 ? <>
      <div style={{position: 'absolute', left: FC4.x, top: FC4.y + 300 - 2 * 31.9 + 34, fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.slate, opacity: longO}}>{fixW(HANDLE_NESTED[0], 'h')}</div>
      <Illus x={FC4.x + (HANDLE_NESTED[0].length) * 13.2 + 20} y={FC4.y + 300 - 2 * 31.9 + 34} t="illustration" o={longO} />
    </> : null}
    {S.on('helps') ? <Lab x={1180} y={gF.line(6) + 2} s={26} c={C.gold} o={S.ease('helps', 12)}>a name helps</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 Same order, or not at all
const GC = {x: 80, y: 230, s: 22, w: 480};
const TC = {x: 620, y: 230, s: 26, w: 1020};
export const S0402: React.FC = () => {
  const S = useS();
  const e = (k: string, dur: number, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const introO = S.on('two') ? 1 - S.ease('two', 12) : 1;
  // ---- the test line: actions float up (run), and back down (refuse)
  const T1 = TEST_NESTED[1], W3 = TEST_WRITTEN[3];
  const u1 = e('run', 12), u2 = e('run', 22, 10), b1 = e('refuse', 16), b2 = e('refuse', 12, 14);
  const open = u1 * (1 - b2), lift = u2 * (1 - b1);
  const ar = 1 + 2 * open;
  const aA = at(T1, 'getNumA'), aB = at(T1, 'getNumB'), pA = at(T1, '(← getNumA)'), pB = at(T1, '(← getNumB)'), mid0 = at(T1, ' == 5'), mid1 = at(W3, ' == 5');
  const midT = ' == 5 then 0 else ';
  const zeroGlow = S.on('brun', 46) && !S.on('refuse') ? S.ease('brun', 10, 46) : 0;
  const yDim = S.on('brun', 50) && !S.on('refuse') ? S.ease('brun', 10, 50) : 0;
  const items: Item[] = [
    {t: TEST_NESTED[0], r: 0, c: 0},
    {t: T1.slice(0, pA), r: ar, c: 0},
    {t: '  let x ← ', r: 1, c: 0, o: lift}, {t: '  let y ← ', r: 2, c: 0, o: lift},
    {t: 'getNumA', r: lerp(ar, 1, lift), c: lerp(aA, 10, lift)}, {t: 'getNumB', r: lerp(ar, 2, lift), c: lerp(aB, 10, lift)},
    {t: '(←', r: ar, c: pA, o: 1 - lift}, {t: ')', r: ar, c: pA + 10, o: 1 - lift},
    {t: '(←', r: ar, c: pB, o: 1 - lift}, {t: ')', r: ar, c: pB + 10, o: 1 - lift},
    {t: 'x', r: ar, c: pA, o: lift},
    {t: ' == 5 then ', r: ar, c: lerp(mid0, mid1, lift)},
    {t: '0', r: ar, c: lerp(mid0, mid1, lift) + 11, glow: zeroGlow},
    {t: ' else ', r: ar, c: lerp(mid0, mid1, lift) + 12},
    {t: 'y', r: ar, c: mid1 + midT.length, o: lift * (1 - 0.65 * yDim)},
    {t: TEST_NESTED[2], r: 2 + 2 * open, c: 0},
  ];
  const tRows = 3 + 2 * open;
  const gT = leanGeom(TC.x, TC.y, TC.s, true);
  const wave = S.on('refuse', 30) ? S.ease('refuse', 12, 30) : 0;
  const under = S.on('inside') && !S.on('run') ? S.ease('inside', 12) : 0;
  const outO = S.on('brun') ? 1 - (S.on('refuse') ? S.ease('refuse', 14) : 0) : 0;
  const smallO = S.on('refuse', 40) ? S.ease('refuse', 16, 40) : 0;
  return (<>
    <H color={C.violet}>Same order, or not at all</H>
    {/* the opening: a nested action is only a statement of its do */}
    {introO > 0 ? <div style={{opacity: introO}}>
      <TokCard x={160} y={300} w={640} s={26} rows={1} items={[{t: '  (← IO.getStdout).write buf', r: 0, c: 0}]} />
      {S.on('short') ? <div style={{opacity: S.ease('short', 14)}}>
        <div style={{position: 'absolute', left: 840, top: 316, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.dim}}>=</div>
        <TokCard x={910} y={270} w={640} s={26} rows={2} items={[{t: LIFTED[0], r: 0, c: 0, ghost: true}, {t: '✝.write buf', r: 1, c: 0, ghost: true}]} />
        <Illus x={910} y={366} t="illustration" />
      </div> : null}
      {S.on('order') ? <>
        {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 1566, top: 288 + i * 37.7, width: 34, height: 34, borderRadius: 17, background: C.gold, color: '#14161c', fontFamily: FONT, fontSize: 22, fontWeight: 800, textAlign: 'center', lineHeight: '34px', opacity: S.ease('order', 10, i * 10)}}>{i + 1}</div>)}
        <Lab x={910} y={420} s={26} c={C.dim} w={900} wt={600} o={S.ease('order', 12, 16)}>its effects happen in the same order, one statement at a time</Lab>
      </> : null}
      {S.on('mixed') ? <div style={{position: 'absolute', left: 160, top: 520, width: 1400, display: 'flex', gap: 0, opacity: S.ease('mixed', 14)}}>
        <div style={{flex: 1, borderRight: `3px solid ${C.slate}`, padding: '10px 30px'}}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold}}>executing</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8}}>the statements of a <span style={{fontFamily: MONO, color: C.violet}}>do</span>, in order</div>
        </div>
        <div style={{flex: 1, padding: '10px 30px'}}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.teal}}>evaluating</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8}}>an expression, to a value</div>
        </div>
      </div> : null}
      {S.on('mixed') ? <div style={{position: 'absolute', left: 660, top: 660, width: 400, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red, opacity: S.ease('mixed', 12, 16)}}>never mixed</div> : null}
      {S.on('rules') ? <Lab x={160} y={780} s={30} c={C.text} w={1400} o={S.ease('rules', 12)}>So no nested action may sit where only an expression is evaluated.</Lab> : null}
    </div> : null}
    {/* the helpers and the test */}
    <LeanCard x={GC.x} y={GC.y} w={GC.w} s={GC.s} title="test.lean, lines 1–7" lines={GETNUMS} at="two" hl={[{at: 'a', a: 1, b: 3}, {at: 'b', a: 5, b: 7}, {at: 'test', a: 1, b: 7, c: C.line}]} />
    {S.on('test') ? <TokCard x={TC.x} y={TC.y} w={TC.w} s={TC.s} rows={tRows} items={items} title="test.lean, lines 9–11" o={S.ease('test', 12)} /> : null}
    <Svg>
      {under > 0 ? <>
        <line x1={gT.col(pA)} y1={gT.under(2)} x2={gT.col(pA) + 11 * gT.cw * under} y2={gT.under(2)} stroke={C.gold} strokeWidth={3.5} />
        <line x1={gT.col(pB)} y1={gT.under(2)} x2={gT.col(pB) + 11 * gT.cw * under} y2={gT.under(2)} stroke={C.gold} strokeWidth={3.5} />
      </> : null}
      {wave > 0 ? <path d={`M${gT.col(pB)},${gT.under(2) + 2} ${Array.from({length: Math.ceil(11 * gT.cw * wave / 8)}, (_, q) => `Q${gT.col(pB) + q * 8 + 2},${gT.under(2) + (q % 2 ? 6 : -2)} ${gT.col(pB) + q * 8 + 4},${gT.under(2) + 2} T${gT.col(pB) + q * 8 + 8},${gT.under(2) + 2}`).join(' ')}`} fill="none" stroke={C.red} strokeWidth={3} /> : null}
    </Svg>
    {S.on('inside') && !S.on('run') ? <Lab x={TC.x} y={gT.line(4) + 10} s={26} c={C.gold} wt={600} o={under}>two nested actions, inside an <span style={{fontFamily: MONO, color: C.violet}}>if</span> expression</Lab> : null}
    {S.on('meant') && !S.on('refuse') ? <Illus x={TC.x + TC.w - 260} y={TC.y - 40} t="if Lean allowed it" o={S.ease('meant', 12)} /> : null}
    {outO > 0 ? <div style={{opacity: outO}}>
      <Info x={TC.x} y={480} w={420} s={24} title="#eval test (written out)" paint={false} c={C.slate}
        lines={[{t: OUT_ABC[0], at: 'brun'}, {t: OUT_ABC[1], at: 'brun', c: C.red} as any, {t: OUT_ABC[2], at: S.at('brun', 40)}]} at="brun" />
      {S.on('brun', 18) ? <div style={{position: 'absolute', left: TC.x + 8, top: 480 + 38 + 34.8 - 4, width: 46, height: 42, borderRadius: 21, border: `3px solid ${C.red}`, opacity: S.ease('brun', 10, 18)}} /> : null}
      {S.on('brun', 18) ? <Lab x={TC.x + 450} y={540} s={26} c={C.red} w={560} wt={600} o={S.ease('brun', 12, 18)}>B runs, though its number isn't needed</Lab> : null}
    </div> : null}
    <Nope x={TC.x} y={gT.line(4) + 40} w={1240} s={22} msg={NESTED_IF_MSG} at="msg" />
    {smallO > 0 ? <>
      <LeanCard x={GC.x} y={720} w={720} s={22} title="written out: Lean accepts this" lines={TEST_WRITTEN} at={S.at('refuse', 40)} />
      <Info x={840} y={760} w={320} s={22} title="#eval test" paint={false} c={C.slate} lines={OUT_ABC} at={S.at('refuse', 48)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 The if as a line (pause)
const T2 = {x: 80, y: 240, s: 30, w: 900};
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const e = (k: string, dur: number, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const g0 = leanGeom(T2.x, T2.y, T2.s);
  // after the gap: getNumA's action lifts above the if (a), then the else branch shows its own lift and dims (belongs)
  const la = e('a', 16), lb = e('belongs', 16);
  const rowsA = la;                    // a ghost row opened above the if
  const rowsB = lb;                    // a ghost row opened at the top of the else branch
  const L1_ = TEST2[1], L4 = TEST2[4];
  const cA = at(L1_, '(← getNumA)'), cB = at(L4, '{← getNumB}');
  const ifR = 1 + rowsA, thenR = 2 + rowsA, elseR = 3 + rowsA, eb = 4 + rowsA + rowsB;
  const elseDim = S.on('never') ? 1 - 0.6 * S.ease('never', 14) : 1;
  const items: Item[] = [
    {t: TEST2[0], r: 0, c: 0},
    {t: '  ' + LIFTED_A[0], r: 1, c: 0, o: la, ghost: true},
    {t: L1_.slice(0, cA), r: ifR, c: 0},
    {t: '(← getNumA)', r: ifR, c: cA, o: 1 - la * 0.75},
    {t: L1_.slice(cA + 11), r: ifR, c: cA + 11},
    {t: TEST2[2], r: thenR, c: 0},
    {t: TEST2[3], r: elseR, c: 0, o: elseDim},
    {t: '    ' + LIFTED_B[0], r: elseR + 1, c: 0, o: lb * elseDim, ghost: true},
    {t: L4, r: eb, c: 0, o: elseDim},
  ];
  const rows = 5 + rowsA + rowsB;
  const ghost = e('own', 16);
  const gl = (r: number) => g0.line(r + 1);
  const box = e('lift', 16);
  const thenRun = S.on('ans') ? S.ease('ans', 12) : 0;
  return (<>
    <H color={C.violet}>The if as a line</H>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <TokCard x={T2.x} y={T2.y} w={T2.w} s={T2.s} rows={rows} items={items} title={undefined}
        bars={[{r: ifR, c: C.violet, o: S.on('stmt') && !S.on('own') ? S.ease('stmt', 10) : 0}, {r: thenR, c: C.green, o: thenRun}]} />
      <Illus x={T2.x + T2.w - 170} y={T2.y - 40} t="for example" />
      {/* ghost dos after then and else (callback to S2-6) */}
      {ghost > 0 ? <>
        <div style={{position: 'absolute', left: g0.col(L1_.length + 1), top: gl(ifR), lineHeight: `${g0.lh}px`, fontFamily: MONO, fontSize: T2.s, fontWeight: 700, color: C.violet, opacity: 0.5 * ghost, whiteSpace: 'pre'}}>do</div>
        <div style={{position: 'absolute', left: g0.col(TEST2[3].length + 1), top: gl(elseR), lineHeight: `${g0.lh}px`, fontFamily: MONO, fontSize: T2.s, fontWeight: 700, color: C.violet, opacity: 0.5 * ghost * elseDim, whiteSpace: 'pre'}}>do</div>
        <Illus x={T2.x} y={T2.y + 5 * g0.lh + 60 + (rowsA + rowsB) * g0.lh} t="illustration: Lean doesn't print the ghost dos" o={ghost} />
      </> : null}
      {/* each branch's bracket: where its nested actions are lifted to */}
      {box > 0 ? <Svg style={{opacity: box}}>
        <path d={`M${T2.x - 14},${gl(thenR) + 4} L${T2.x - 26},${gl(thenR) + 4} L${T2.x - 26},${gl(thenR + 1) - 4} L${T2.x - 14},${gl(thenR + 1) - 4}`} fill="none" stroke={C.green} strokeWidth={4} />
        <path d={`M${T2.x - 14},${gl(elseR + 1) + 4} L${T2.x - 26},${gl(elseR + 1) + 4} L${T2.x - 26},${gl(eb + 1) - 4} L${T2.x - 14},${gl(eb + 1) - 4}`} fill="none" stroke={C.blue} strokeWidth={4} opacity={elseDim} />
      </Svg> : null}
      {box > 0 && !S.on('q') ? <Lab x={T2.x + T2.w + 40} y={gl(elseR) - 10} s={28} c={C.text} w={780} o={box}>a nested action is lifted only to the top of its own branch</Lab> : null}
      {S.on('a') ? <Lab x={T2.x + T2.w + 40} y={gl(1)} s={26} c={C.dim} w={780} o={la} wt={600}>↑ lifted to the nearest <span style={{fontFamily: MONO, color: C.violet}}>do</span>: above the <span style={{fontFamily: MONO, color: C.violet}}>if</span>, so A prints first</Lab> : null}
      {S.on('belongs') ? <Lab x={T2.x + T2.w + 40} y={gl(elseR + 1)} s={26} c={C.dim} w={780} o={lb} wt={600}>↑ lifted only to the top of the else branch, which never runs</Lab> : null}
      <Info x={T2.x + T2.w + 40} y={620} w={500} s={26} title="#eval test2" paint={false} c={C.slate} at="a"
        lines={[{t: OUT_TEST2[0], at: 'a'}, {t: OUT_TEST2[1], at: 'ans'}]} />
      {S.on('never') ? <Lab x={T2.x + T2.w + 40} y={760} s={26} c={C.red} o={S.ease('never', 12, 10)} wt={600}>no B</Lab> : null}
    </div>
    <Question at="q" y={780}>What does <span style={{fontFamily: MONO}}>test2</span> print?</Question>
    <Ring x={1640} y={850} r={66} />
  </>);
};

// ------------------------------------------------------------------ S0404 Lines, or braces and semicolons
const LS = 22, LLH = LS * 1.45;
const P1 = {x: 60, y: 220, w: 860}, P2 = {x: 1000, y: 220, w: 860}, P3 = {x: 60, y: 660, w: 960};
export const S0404: React.FC = () => {
  const S = useS();
  const e = (k: string, dur: number, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const rule = e('lines', 24);
  const g1 = leanGeom(P1.x, P1.y, LS), g2 = leanGeom(P2.x, P2.y, LS), g3 = leanGeom(P3.x, P3.y, LS);
  const h1 = 4 + LS + L1.length * LLH;
  const top0 = 2 + LS * 0.5;
  // L2's semicolons and braces light (semi, braces)
  const semis = L2.map((t, i) => (t.trimEnd().endsWith(';') ? i : -1)).filter(i => i >= 0);
  const marks2 = [
    ...semis.map((i, k) => ({at: 'semi', line: i + 1, a: L2[i].length - 1, b: L2[i].length, c: C.gold})),
    {at: 'braces', line: 2, a: L2[1].length - 1, b: L2[1].length, c: C.gold}, {at: 'braces', line: 9, a: 0, b: 1, c: C.gold},
  ];
  const semi3 = at(L3[2], ';');
  const trimMarks = (ls: string[]) => ls.map((t, i) => (t.includes('.trimAscii') ? {at: 'trim', line: i + 1, a: at(t, '.trimAscii') + 1, b: at(t, '.trimAscii') + 10, c: C.teal} : null)).filter(Boolean) as any[];
  const rare = e('rare', 14);
  return (<>
    <H color={C.violet}>Lines, or braces and semicolons</H>
    {/* the first program, ruled like a lined page: a rule under every line, and the margin at the common indentation */}
    <Fx x={P1.x} y={P1.y} w={P1.w} h={h1} effects={rule > 0.01 ? [linesFx({colors: [rgba(C.blue, 0.55 * rule), rgba(C.blue, 0.55 * rule)], direction: 'horizontal', thickness: 2, gap: LLH - 2, offset: -(top0 + LLH - 11), maskToSourceAlpha: true})] : []}>
      <LeanCard x={0} y={0} w={P1.w} s={LS} lines={L1} marks={trimMarks(L1)} />
    </Fx>
    {S.on('indent') ? <Svg><line x1={g1.col(2) - 4} y1={g1.line(3)} x2={g1.col(2) - 4} y2={g1.line(3) + (6 * LLH) * e('indent', 16)} stroke={rgba(C.red, 0.7)} strokeWidth={2.5} /></Svg> : null}
    {S.on('lines') ? <Lab x={P1.x + 4} y={P1.y + h1 + 14} s={24} c={C.blue} wt={600} o={rule * (1 - e('same', 10))}>each statement on its own line, all at the same indentation</Lab> : null}
    {S.on('nearly') ? <Lab x={P2.x} y={P2.y + 120} s={28} c={C.dim} w={820} o={e('nearly', 12) * (1 - e('semi', 10))} wt={600}>Nearly all Lean is written this way.</Lab> : null}
    {S.on('control') ? <Lab x={P2.x} y={P2.y + 180} s={26} c={C.dim} w={820} o={e('control', 12) * (1 - e('semi', 10))} wt={600}>For control over layout, or two small actions on one line:</Lab> : null}
    {/* the second: semicolons and braces instead */}
    <div style={{opacity: 1 - 0.5 * rare}}>
      <LeanCard x={P2.x} y={P2.y} w={P2.w} s={LS} lines={L2} at="semi" from="left" marks={[...marks2, ...trimMarks(L2)].map(m => ({...m, b: m.b + 0.0}))} />
    </div>
    {S.on('semi') ? <Svg>{semis.map((i, k) => S.on('semi', 8 + k * 6) ? <circle key={i} cx={g2.col(L2[i].length - 0.5)} cy={g2.mid(i + 1)} r={17 * S.ease('semi', 10, 8 + k * 6)} fill="none" stroke={rgba(C.gold, 0.8)} strokeWidth={2.5} /> : null)}
      {S.on('braces') ? [[2, L2[1].length - 0.5], [9, 0.5]].map(([ln, c], k) => <circle key={`b${k}`} cx={g2.col(c)} cy={g2.mid(ln)} r={18 * S.ease('braces', 10, k * 6)} fill="none" stroke={rgba(C.gold, 0.8)} strokeWidth={2.5} />) : null}
    </Svg> : null}
    {S.on('semi') ? <Lab x={P2.x + 4} y={P2.y + 4 + LS + L2.length * LLH + 14} s={24} c={C.gold} wt={600} o={e('semi', 12, 10) * (1 - e('same', 10))}><span style={{fontFamily: MONO}}>;</span> for a newline, <span style={{fontFamily: MONO}}>{'{ }'}</span> for the indentation</Lab> : null}
    {/* the third: one semicolon, one rule fewer */}
    <LeanCard x={P3.x} y={P3.y} w={P3.w} s={LS} lines={L3} at="same" marks={[{at: 'same', line: 3, a: semi3, b: semi3 + 1, c: C.gold}, ...trimMarks(L3)]} />
    {S.on('same') ? <Svg style={{opacity: e('same', 14, 8)}}>{L3.map((t, i) => i === 0 || i === 2 ? null : <line key={i} x1={P3.x + 2} y1={g3.line(i + 2) - 1} x2={P3.x + P3.w - 2} y2={g3.line(i + 2) - 1} stroke={rgba(C.blue, 0.55)} strokeWidth={2} />)}</Svg> : null}
    {S.on('same') ? <>
      <Info x={P1.x + 360} y={P1.y + h1 + 10} w={500} s={22} title="its output (input: David)" paint={false} c={C.slate} lines={LAYOUT_OUT} at={S.at('same', 20)} />
      <Info x={P2.x + 360} y={P2.y + 4 + LS + L2.length * LLH + 10} w={500} s={22} title="its output (input: David)" paint={false} c={C.slate} lines={LAYOUT_OUT} at={S.at('same', 28)} />
      <Info x={P3.x + P3.w + 40} y={P3.y + 30} w={500} s={22} title="its output (input: David)" paint={false} c={C.slate} lines={LAYOUT_OUT} at={S.at('same', 36)} />
    </> : null}
    {S.on('trim') ? <Lab x={P3.x + P3.w + 40} y={P3.y + 170} s={26} c={C.teal} w={800} o={e('trim', 12)} wt={600}><span style={{fontFamily: MONO}}>trimAscii</span> trims spaces from both ends</Lab> : null}
    {S.on('rare') ? <Lab x={P3.x + P3.w + 40} y={P3.y + 230} s={26} c={C.dim} w={800} o={rare} wt={600}>braces with <span style={{fontFamily: MONO, color: C.violet}}>do</span>: very rare in idiomatic Lean</Lab> : null}
  </>);
};
