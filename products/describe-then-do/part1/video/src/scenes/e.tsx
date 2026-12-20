// Step by step: the streams, an expression as a statement, waiting for a line, what's left (pause), the greeting.
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {LeanCard, leanGeom, Info, paintLean} from '../lean';
import {Term, termG} from '../term';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {lerp, cl01, mono, smooth, BRASS, BRASS2} from '../world';
import {Ratchet, useRatchet, countAt, Sched} from '../ratchet';
import {HELLONAME, SESSION_CMD, QUESTION, TYPED_DAVID, GREET_DAVID, CHECK_GETSTDIN, GETSTDIN_TYPE, CHECK_GETSTDOUT, GETSTDOUT_TYPE,
  CHECK_PUTSTRLN, PUTSTRLN_TYPE, ACCESSOR, GETLINE_TYPE, DAVID_NL, DROP_DAVID, DROP_DAVID_OUT, DROP_BANG, DROP_BANG_OUT, DROP_DOTS, DROP_DOTS_OUT,
  INTERP, INTERP_OUT} from '../code';

const CODE = HELLONAME.split('\n');
const RX = 1570, RY = 400, RR = 140;            // the ratchet
const NP = {x: 1290, y: 760, w: 570};            // the names panel

/** Where an Info card's lines are (its header is one Figtree line at max(22, .72 s), then the mono lines). */
const infoG = (x: number, y: number, s: number) => {
  const top = y + 2 + s * 0.4 + Math.max(22, s * 0.72) * 1.21 + s * 0.2, lh = s * 1.45, cw = s * 0.6;
  return {lh, cw, line: (n: number) => top + (n - 1) * lh, col: (c: number) => x + 2 + s * 0.7 + c * cw};
};
const HiBox: React.FC<{x: number; y: number; w: number; h: number; c: string; o: number; fill?: number}> = ({x, y, w, h, c, o, fill = 0.18}) =>
  o > 0.01 ? <div style={{position: 'absolute', left: x - 4, top: y + 2, width: w + 8, height: h - 4, borderRadius: 7, background: rgba(c, fill * o), border: `2px solid ${rgba(c, 0.85 * o)}`}} /> : null;

/** The names bound so far: a row per name, its value chip dropping in on a cue. */
type Row = {n: string; v: React.ReactNode; c?: string; at?: number; strike?: number; gone?: number};
const Names: React.FC<{rows: Row[]; o?: number; extra?: React.ReactNode}> = ({rows, o = 1, extra}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: NP.x, top: NP.y, width: NP.w, opacity: o}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8}}>names so far</div>
      {rows.map((r, i) => {
        const p = r.at === undefined ? 1 : S.on(r.at) ? S.ease(r.at, 16) : 0;
        if (r.gone !== undefined && r.gone >= 1) return null;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', height: 50, fontFamily: mono, fontSize: 26, opacity: r.gone !== undefined ? 1 - r.gone : 1}}>
            <span style={{width: 120, color: C.text}}>{r.n}</span>
            <span style={{opacity: p, transform: `translateY(${(1 - p) * -26}px)`, display: 'inline-block', padding: '2px 12px', borderRadius: 9, border: `2px solid ${rgba(r.c ?? C.teal, 0.8)}`, background: rgba(r.c ?? C.teal, 0.12), color: r.c ?? C.teal, whiteSpace: 'pre'}}>{r.v}</span>
          </div>
        );
      })}
      {extra}
    </div>
  );
};
const useRat = (key: string, s: Sched) => {
  const S = useS();
  const ang = useRatchet(key, s, Math.ceil(S.dur) + 2);
  return {ang: ang ? ang[Math.min(ang.length - 1, Math.max(0, S.f))] : null, count: countAt(s, S.f)};
};
const RatchetAt: React.FC<{r: {ang: number[] | null; count: number}; o?: number}> = ({r, o = 1}) => (
  <Svg><Ratchet x={RX} y={RY} r={RR} ang={r.ang} count={r.count} o={o} /></Svg>
);

// ------------------------------------------------------------------ S0501 Getting the streams
const SC = {x: 100, y: 200, w: 1000, s: 26};
export const S0501: React.FC = () => {
  const S = useS();
  const g = leanGeom(SC.x, SC.y, SC.s, true);
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const rat = useRat('S0501', [[0, 0], [S.at('then', 6), 1], [S.at('second', 26), 2]]);
  const gi = CODE[1].indexOf('IO.getStdin');
  return (<>
    <H at="now">Step by step</H>
    <LeanCard x={SC.x} y={SC.y} w={SC.w} s={SC.s} title="HelloName.lean" lines={CODE} hl={[{at: 'first', a: 2, b: 2, until: 'second'}, {at: 'second', a: 3, b: 3}]} />
    <HiBox x={g.col(gi)} y={g.line(2)} w={11 * g.cw} h={g.lh} c={C.blue} o={e('evals') * (1 - e('second'))} fill={0.25} />
    {S.on('lookup') ? <Lab x={g.col(gi + 13)} y={g.line(2) + 4} s={24} c={C.blue} o={e('lookup') * (1 - e('second'))}>looked up: a built-in primitive</Lab> : null}
    <Lab x={SC.x} y={636} w={1000} s={26} c={C.dim} o={e('arrowlet') * (1 - e('base'))}>a let with ←: evaluate the right side, then execute it</Lab>
    <LeanCard x={SC.x} y={650} w={SC.w} s={SC.s} at="base" lines={[CHECK_GETSTDIN, {t: CHECK_GETSTDOUT, at: S.at('second', 10)}]} />
    <Info x={SC.x} y={762} w={SC.w} s={SC.s} at="base" d={10} lines={[GETSTDIN_TYPE, {t: GETSTDOUT_TYPE, at: S.at('second', 18)}]} />
    {S.on('base', 30) ? <Lab x={SC.x + 640} y={656} w={360} s={24} c={C.teal} o={e('base', 30)}>BaseIO: an action that can't fail</Lab> : null}
    <Lab x={SC.x} y={928} w={1150} s={26} c={C.text} o={e('global') * (1 - e('second'))}>an action, not a global variable: <span style={{color: C.dim}}>{S.on('replace') ? 'a program can swap its streams for a while' : ''}</span></Lab>
    <RatchetAt r={rat} />
    <Names rows={[{n: 'stdin', v: 'IO.FS.Stream', at: S.at('returns', 6)}, ...(S.on('second', 32) ? [{n: 'stdout', v: 'IO.FS.Stream', at: S.at('second', 36)}] : [])]} o={e('returns')} />
    {S.on('type') ? <div style={{position: 'absolute', left: NP.x + 116, top: NP.y + 38, width: 196, height: 46, borderRadius: 11, boxShadow: `0 0 0 3px ${rgba(C.teal, 0.9 * e('type') * (1 - e('base')))}`}} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 An expression as a statement
const TY = {x: 100, y: 196, s: 26};
const BS = {x: 100, y: 470, s: 28};
const ORIG = CODE[4].trim();
export const S0502: React.FC = () => {
  const S = useS();
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const rat = useRat('S0502', [[0, 2], [S.at('exec', 6), 3]]);
  const ig = infoG(TY.x, TY.y + 100, TY.s);
  const pS = PUTSTRLN_TYPE.indexOf('IO.FS.Stream', 5), pStr = PUTSTRLN_TYPE.indexOf('String'), pIO = PUTSTRLN_TYPE.lastIndexOf('IO Unit');
  // the rewrite: `stdout.` moves to the first argument
  const rw = e('accessor', 0, 34);
  const cw = BS.s * 0.6;
  const qA = ORIG.indexOf('"'), qB = ACCESSOR.indexOf('"'), sB = ACCESSOR.indexOf('stdout'), pB = ACCESSOR.indexOf('putStrLn');
  const piece = (t: string, c0: number, c1: number, o = 1, col?: string) => (
    <span style={{position: 'absolute', left: lerp(c0, c1, smooth(rw)) * cw, top: 0, whiteSpace: 'pre', opacity: o, color: col}}>{col ? t : paintLean(t, t)}</span>
  );
  const fold = e('value', 0, 18);
  const tl = [{t: SESSION_CMD, k: 'cmd' as const, type: 1}, {t: QUESTION, at: 'exec', d: 10}];
  const boxW = ACCESSOR.length * cw + BS.s * 1.6;
  return (<>
    <H at="next">An expression as a statement</H>
    <LeanCard x={TY.x} y={TY.y} w={1000} s={TY.s} at="takes" lines={[CHECK_PUTSTRLN]} />
    <Info x={TY.x} y={TY.y + 100} w={1000} s={TY.s} at="takes" d={8} lines={[PUTSTRLN_TYPE]} />
    <HiBox x={ig.col(pS)} y={ig.line(1)} w={12 * ig.cw} h={ig.lh} c={C.teal} o={e('takes', 24) * (S.on('accessor') ? 1 + 0.4 * Math.sin(Math.PI * cl01((S.f - S.at('accessor')) / 20)) : 1)} />
    <HiBox x={ig.col(pStr)} y={ig.line(1)} w={6 * ig.cw} h={ig.lh} c={C.gold} o={e('takes', 50) * (1 - e('accessor'))} />
    <HiBox x={ig.col(pIO)} y={ig.line(1)} w={7 * ig.cw} h={ig.lh} c={C.blue} o={e('takes', 90) * (1 - e('accessor'))} />
    {/* the statement, rewritten in place */}
    <div style={{position: 'absolute', left: BS.x, top: BS.y, width: boxW, height: BS.s * 1.45 + 30, boxSizing: 'border-box', borderRadius: 14, background: '#111318',
      border: `2px solid ${fold > 0 ? rgba(C.teal, fold) : C.line}`, boxShadow: fold > 0 ? `0 0 ${24 * fold}px ${rgba(C.teal, 0.25 * fold)}` : undefined, opacity: e('next', 0, 12)}}>
      <div style={{position: 'absolute', left: BS.s * 0.8, top: 14, fontFamily: mono, fontSize: BS.s, lineHeight: `${BS.s * 1.45}px`, color: C.text}}>
        {piece('IO.FS.Stream.', 0, 0, rw, C.blue)}
        {piece('stdout', 0, sB, 1, S.on('accessor', 20) ? C.teal : C.text)}
        {piece('.', 6, 6, 1 - rw, C.text)}
        {piece('putStrLn', 7, pB, 1, C.blue)}
        {piece(ORIG.slice(qA), qA, qB, 1, C.gold)}
      </div>
    </div>
    <HiBox x={BS.x + BS.s * 0.8 + 0 * cw} y={BS.y + 14} w={6 * cw} h={BS.s * 1.45} c={C.green} o={e('quest', -110) * (1 - e('quest', -60))} fill={0.12} />
    {S.on('accessor', 20) ? <Illus x={BS.x + boxW - 180} y={BS.y + BS.s * 1.45 + 40} o={e('accessor', 20)} /> : null}
    <Lab x={BS.x} y={BS.y + 84} w={900} s={26} c={C.dim} o={e('evalfirst') * (1 - e('accessor'))}>first, evaluate it</Lab>
    <Lab x={BS.x} y={BS.y + 84} w={900} s={26} c={C.teal} o={e('accessor', 24) * (1 - e('value'))}>accessor notation: the stream is the first argument</Lab>
    <Lab x={BS.x} y={BS.y + 84} w={900} s={26} c={C.teal} o={e('value', 10)}>its value: an action that writes the question and a newline</Lab>
    <Term x={BS.x} y={680} w={1000} s={26} lines={tl} rows={2} />
    {S.on('exec', 14) ? <Lab x={BS.x + 1010} y={760} w={200} s={24} c={C.green} o={e('exec', 14)}>executed</Lab> : null}
    <RatchetAt r={rat} />
    <Names rows={[{n: 'stdin', v: 'IO.FS.Stream'}, {n: 'stdout', v: 'IO.FS.Stream'}]}
      extra={S.on('noname') ? <div style={{display: 'flex', alignItems: 'center', height: 50, opacity: e('noname')}}>
        <span style={{width: 120, height: 34, border: `2px dashed ${C.line}`, borderRadius: 8}} />
        <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginLeft: 16}}>no new name</span>
      </div> : null} />
  </>);
};

// ------------------------------------------------------------------ S0503 Waiting for a line
const WC = {x: 100, y: 196, w: 1000, s: 28};
const WT = {x: 100, y: 452, w: 1000, s: 26};
export const S0503: React.FC = () => {
  const S = useS();
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const rat = useRat('S0503', [[0, 3], [S.at('waits', 10), 3.5], [S.at('say', 30), 4]]);
  const tl = [{t: SESSION_CMD, k: 'cmd' as const, type: 1}, {t: QUESTION}, {t: TYPED_DAVID, k: 'in' as const, at: 'say', d: 6}];
  const tp = {...WT, lines: tl, rows: 3};
  const tg = termG(tp);
  const lp = S.on('say') ? S.lin('say', 70) : 0;
  const dg = leanGeom(WC.x, 690, 26);
  const pat = DROP_DAVID.indexOf('Char.isWhitespace');
  const nlLift = e('ws', 10, 20);
  const wg = leanGeom(WC.x, WC.y, WC.s);
  return (<>
    <H at="next">Waiting for a line</H>
    <LeanCard x={WC.x} y={WC.y} w={WC.w} s={WC.s} lines={[CODE[5], CODE[6]]} hl={[{at: 'next', a: 1, b: 1, until: 'letname'}, {at: 'letname', a: 2, b: 2}]} />
    <Info x={WC.x} y={330} w={WC.w} s={24} at="getline" lines={[GETLINE_TYPE]} />
    <Term {...tp} caret={{at: 'waits', until: 'say', line: 2, col: 0}} />
    {lp > 0 && lp < 1 ? (
      <Fx x={WT.x} y={WT.y} w={tg.w} h={tg.h} effects={[lightLeak({progress: lp, seed: 5, hueShift: 0})]}
        style={{opacity: 0.75 * Math.sin(Math.PI * lp) ** 0.5, WebkitMaskImage: 'radial-gradient(ellipse 70% 120% at 100% 50%, black 25%, transparent 100%)', maskImage: 'radial-gradient(ellipse 70% 120% at 100% 50%, black 25%, transparent 100%)'}}>
        <Term {...tp} x={0} y={0} />
      </Fx>
    ) : null}
    {S.on('nl') ? <div style={{position: 'absolute', left: tg.colX(5) + 4, top: tg.lineTop(2) + 4, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.gold, padding: '0 6px', border: `2px solid ${rgba(C.gold, 0.7)}`, borderRadius: 6, opacity: e('nl')}}>\n</div> : null}
    {S.on('waits', 10) ? <Lab x={WT.x + tg.w + 14} y={tg.lineTop(2)} w={200} s={24} c={C.dim} o={e('waits', 10) * (1 - e('say'))}>waiting…</Lab> : null}
    <LeanCard x={WC.x} y={690} w={WC.w} s={26} at="drop" lines={[DROP_DAVID]} />
    <HiBox x={dg.col(pat)} y={dg.line(1)} w={17 * dg.cw} h={dg.lh} c={C.blue} o={e('pattern')} />
    <Info x={WC.x} y={784} w={300} s={26} at="ws" d={20} lines={[DROP_DAVID_OUT]} />
    <Lab x={WC.x + 330} y={800} w={700} s={26} c={C.violet} o={e('only')}>let name := … is only evaluated, never executed</Lab>
    <Lab x={WC.x + 330} y={850} w={700} s={26} c={C.text} o={e('ws')}>a newline counts as whitespace</Lab>
    {S.on('letname') ? <div style={{position: 'absolute', left: wg.col(0) - 30, top: wg.line(2) + 6, fontFamily: FONT, fontSize: 24, color: C.violet, opacity: e('letname')}}>▸</div> : null}
    <RatchetAt r={rat} />
    <Names rows={[{n: 'stdin', v: 'IO.FS.Stream'}, {n: 'stdout', v: 'IO.FS.Stream'},
      ...(S.on('nl', 10) ? [{n: 'input', v: nlLift > 0 ? <>"David<span style={{display: 'inline-block', opacity: 1 - nlLift, transform: `translateY(${-30 * nlLift}px)`}}>\n</span>"</> : DAVID_NL, c: C.gold, at: S.at('nl', 14)}] : []),
      ...(S.on('ws', 30) ? [{n: 'name', v: 'David', c: C.gold, at: S.at('ws', 32)}] : [])]} />
  </>);
};

// ------------------------------------------------------------------ S0504 What's left? (pause)
const BC = {x: 100, y: 210, w: 1000, s: 30};
const DC = {x: 100, y: 468, w: 1110, s: 28};
const STR = 'Hello...   ';
export const S0504: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const bg = leanGeom(BC.x, BC.y, BC.s), dg = leanGeom(DC.x, DC.y, DC.s);
  const h0 = DROP_BANG.indexOf('"Hello') + 1;
  const ig = infoG(BC.x, 306, BC.s);
  const fn = DROP_DOTS.indexOf('fun c');
  const brk = e('quotes', 0, 16);
  // the caret walk: three spaces, then three dots, then o
  const goneAt = (i: number) => (i >= 8 ? S.at('spaces', 4 + (10 - i) * 9) : i >= 5 ? S.at('dots', 2 + (7 - i) * 9) : Infinity);
  const CW = 84, CX0 = 150, CY0 = 600;
  const caretI = S.on('spaces') ? (S.f < goneAt(8) + 9 ? 11 - cl01((S.f - S.at('spaces', 4)) / 27) * 3 : S.f < goneAt(5) + 9 ? 8 - cl01((S.f - S.at('dots', 2)) / 27) * 3 : 5) : 11;
  const oLit = S.on('dots', 30) ? S.ease('dots', 10, 30) : 0;
  return (<>
    <H at="drop">What's left?</H>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <LeanCard x={BC.x} y={BC.y} w={BC.w} s={BC.s} lines={[DROP_BANG]} />
      <Info x={BC.x} y={306} w={330} s={BC.s} at="plain" lines={[DROP_BANG_OUT]} />
      {brk > 0 ? <Svg>
        <path d={`M${bg.col(h0)},${bg.under(1) + 2} v8 H${bg.col(h0) + 5 * bg.cw * brk} v-8`} fill="none" stroke={C.gold} strokeWidth={3} />
        {brk > 0.9 ? <path d={`M${bg.col(h0 + 2.5)},${bg.under(1) + 10} C${bg.col(h0 + 2.5)},${bg.under(1) + 60} ${ig.col(5) + 60},${ig.line(1) + ig.lh / 2} ${ig.col(5) + 12},${ig.line(1) + ig.lh / 2}`} fill="none" stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 6" /> : null}
      </Svg> : null}
      <Lab x={BC.x + 360} y={340} w={700} s={28} c={C.text} o={e('quotes', 10)}>no quotation marks: a slice</Lab>
      <Lab x={BC.x + 360} y={384} w={700} s={28} c={C.gold} o={e('view')}>a view of part of the original string</Lab>
      <LeanCard x={DC.x} y={DC.y} w={DC.w} s={DC.s} at="now" lines={[DROP_DOTS]} />
      <div style={{position: 'absolute', left: dg.col(fn) - 4, top: dg.line(1) + 3, width: (DROP_DOTS.length - 1 - fn) * dg.cw + 8, height: dg.lh - 6, borderRadius: 7, border: `2px solid ${rgba(C.blue, 0.85 * e('test'))}`, background: rgba(C.blue, 0.15 * e('test'))}} />
    </div>
    {/* the string, a character to a cell, spaces shown as faint dots: still through the countdown */}
    {S.on('now', 30) ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: e('now', 30)}}>
      {STR.split('').map((ch, i) => {
        const g0 = goneAt(i);
        const out = S.f >= g0 ? cl01((S.f - g0) / 10) : 0;
        const x = CX0 + i * CW, y = CY0 - 30 * out;
        const isO = i === 4;
        return (
          <g key={i} opacity={1 - out}>
            <rect x={x} y={y} width={CW - 10} height={96} rx={10} fill={isO && oLit > 0 ? rgba(C.green, 0.18 * oLit) : '#14171d'} stroke={isO && oLit > 0 ? C.green : C.line} strokeWidth={2} />
            <text x={x + (CW - 10) / 2} y={y + 66} textAnchor="middle" fontFamily={mono} fontSize={56} fontWeight={700} fill={ch === ' ' ? rgba(C.text, 0.3) : isO && oLit > 0 ? C.green : C.text}>{ch === ' ' ? '·' : ch}</text>
          </g>
        );
      })}
      {S.on('spaces') && !S.on('dots', 40) ? <rect x={CX0 + caretI * CW - 8} y={CY0 - 8} width={5} height={112} rx={2} fill={C.gold} /> : null}
      <text x={CX0} y={CY0 + 140} fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim} opacity={dim}>· a space</text>
    </svg> : null}
    {S.on('dots', 40) ? <Info x={1110} y={600} w={320} s={BC.s} lines={[DROP_DOTS_OUT]} /> : null}
    <Question at="left" y={780}>What's left after dropping every character from the end that isn't a letter or a digit?</Question>
    <Ring x={1760} y={190} />
  </>);
};

// ------------------------------------------------------------------ S0505 The greeting
const GC = {x: 100, y: 200, w: 1000, s: 30};
export const S0505: React.FC = () => {
  const S = useS();
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const rat = useRat('S0505', [[0, 4], [S.at('exec', 6), 5]]);
  const tl = [{t: SESSION_CMD, k: 'cmd' as const, type: 1}, {t: QUESTION}, {t: TYPED_DAVID, k: 'in' as const, type: 1}, {t: GREET_DAVID, at: 'exec', d: 10}];
  // the interpolation, drawn large: the hole opens, David drops in, the string closes up
  const s = 44, cw = s * 0.6, X = 130, Y = 330;
  const fill = e('braces', 0, 26), close = e('result', 0, 20);
  const gone = e('five', 0, 14);
  const dx = (S.on('braces') ? (1 - fill) * 0 : 0);
  const flyP = S.on('braces') ? S.ease('braces', 26) : 0;
  const fx = lerp(NP.x + 140, X + (10 - 2 * close) * cw, flyP), fy = lerp(NP.y + 34 + 3 * 50, Y, flyP);
  // the six statements, small, with a notch beside each executed one
  const ST = [2, 3, 5, 6, 7, 9];
  const ml = leanGeom(170, 330, 22);
  return (<>
    <H at="one">The greeting</H>
    <LeanCard x={GC.x} y={GC.y} w={GC.w} s={GC.s} lines={[CODE[8]]} />
    {gone < 1 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: (1 - gone) * e('interp', 0, 12)}}>
      <div style={{position: 'absolute', left: X, top: Y, fontFamily: mono, fontSize: s, lineHeight: 1.3, whiteSpace: 'pre', color: C.gold}}>
        <span style={{position: 'absolute', left: 0, opacity: 1 - close, color: C.violet}}>s!</span>
        <span style={{position: 'absolute', left: (2 - 2 * close) * cw}}>"Hello, </span>
        <span style={{position: 'absolute', left: (10 - 2 * close) * cw + dx, opacity: 1 - fill, color: C.text}}>{'{'}<span style={{color: C.text}}>name</span>{'}'}</span>
        <span style={{position: 'absolute', left: (16 - fill - 2 * close) * cw}}>!"</span>
      </div>
      {flyP > 0 ? <div style={{position: 'absolute', left: fx, top: fy, fontFamily: mono, fontSize: lerp(26, s, flyP), lineHeight: 1.3, color: C.gold, whiteSpace: 'pre'}}>David</div> : null}
      <LeanCard x={GC.x} y={440} w={GC.w} s={28} at="result" d={14} lines={[INTERP]} />
      {S.on('result', 14) ? <Illus x={GC.x + GC.w - 170} y={452} t="for example" o={e('result', 14)} /> : null}
      <Info x={GC.x} y={530} w={420} s={28} at="result" d={28} lines={[INTERP_OUT]} />
      <Lab x={GC.x + 450} y={548} w={560} s={26} c={C.teal} o={e('evaluates')}>evaluated: an action that prints that line</Lab>
    </div> : null}
    {gone > 0 ? <div style={{position: 'absolute', inset: 0, opacity: gone}}>
      <LeanCard x={170} y={330} w={930} s={22} lines={ST.map(l => CODE[l - 1])} />
      <Svg>{ST.map((l, i) => {
        const done = l !== 7, y = ml.mid(i + 1);
        const p = S.on('five', 10 + i * 6) ? S.ease('five', 10, 10 + i * 6) : 0;
        return done ? <polygon key={l} points={`${120},${y - 12} ${148},${y} ${120},${y + 12}`} fill={BRASS} stroke={BRASS2} strokeWidth={2} opacity={p} /> : <text key={l} x={112} y={y + 8} fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.dim} opacity={p}>eval</text>;
      })}</Svg>
      <Lab x={170} y={590} w={930} s={28} c={C.text} o={e('five', 50)}>five executed, one only evaluated: done</Lab>
    </div> : null}
    <Term x={GC.x} y={680} w={GC.w} s={26} lines={tl} rows={4} exit={0} />
    <RatchetAt r={rat} />
    <Names rows={[{n: 'stdin', v: 'IO.FS.Stream'}, {n: 'stdout', v: 'IO.FS.Stream'}, {n: 'input', v: DAVID_NL, c: C.gold}, {n: 'name', v: 'David', c: C.gold}]} />
  </>);
};
