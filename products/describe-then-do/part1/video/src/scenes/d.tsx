// One thing after another: do. Asking for a name, a sequence of statements, arrow or colon-equals, one character (pause).
import React from 'react';
// @ts-ignore: d3 ships no types here
import * as d3 from 'd3';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {LeanCard, leanGeom, paintLean, Nope, fixW} from '../lean';
import {Term, termG} from '../term';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {lerp, cl01, mono, mix, Token2D, BRASS, BRASS3} from '../world';
import {HELLONAME, SESSION_CMD, QUESTION, TYPED_DAVID, GREET_DAVID, ASSIGN_LINE, ASSIGN_MSG, ARROW_MSG} from '../code';

const CODE = HELLONAME.split('\n');
const STMTS = [2, 3, 5, 6, 7, 9];          // 1-based lines of the six statements
const LETS = [2, 3, 6, 7], ACTS = [5, 9];
const DO_COL = CODE[0].indexOf('do');

/** A box drawn round columns a..b of a code line (from leanGeom). */
const ColBox: React.FC<{g: ReturnType<typeof leanGeom>; line: number; a: number; b: number; c: string; o: number; fill?: number}> = ({g, line, a, b, c, o, fill = 0.18}) =>
  o > 0.01 ? <div style={{position: 'absolute', left: g.col(a) - 4, top: g.line(line) + 3, width: (b - a) * g.cw + 8, height: g.lh - 6, borderRadius: 7, background: rgba(c, fill * o), border: `2px solid ${rgba(c, 0.85 * o)}`}} /> : null;

// ------------------------------------------------------------------ S0401 Asking for a name
const NC = {x: 110, y: 214, w: 1000, s: 28};
const NT = {x: 110, y: 676, w: 1000, s: 28};
export const S0401: React.FC = () => {
  const S = useS();
  const g = leanGeom(NC.x, NC.y, NC.s, true);
  const lines = CODE.map((t, i) => ({t, at: 24 + i * 26}));
  const tl = [{t: SESSION_CMD, k: 'cmd' as const, at: 'run', d: 8}, {t: QUESTION}, {t: TYPED_DAVID, k: 'in' as const, at: 'david', d: 4}, {t: GREET_DAVID, at: 'david', d: 40}];
  const tg = termG({...NT, lines: tl, exit: 0});
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  return (<>
    <H at="real">One thing after another</H>
    <LeanCard x={NC.x} y={NC.y} w={NC.w} s={NC.s} title="HelloName.lean" lines={lines}
      hl={[{at: 'asks', a: 5, b: 5, until: 'greets'}, {at: 'greets', a: 9, b: 9, until: 'block'}]} />
    <ColBox g={g} line={1} a={DO_COL} b={DO_COL + 2} c={C.violet} o={e('block')} />
    <Lab x={1180} y={250} w={680} s={30} c={C.text} o={e('real', 20)}>a sequence of effects</Lab>
    <Lab x={1180} y={300} w={680} s={30} c={C.text} o={e('real', 110)}>decisions based on what was read</Lab>
    {S.on('called') ? <div style={{position: 'absolute', left: 1180, top: 400, width: 640, opacity: e('called'), transform: `translateY(${(1 - e('called')) * 14}px)`}}>
      <span style={{fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.violet, padding: '6px 18px', border: `2.5px solid ${C.violet}`, borderRadius: 12, background: rgba(C.violet, 0.12)}}>do</span>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, marginLeft: 16}}>notation</span>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 22, lineHeight: 1.3}}>a small language inside Lean, for putting IO actions together</div>
    </div> : null}
    {S.on('block') ? <Lab x={g.col(DO_COL + 3)} y={g.line(1) + 4} s={26} c={C.violet} o={e('block', 6)}>a do block</Lab> : null}
    <Term x={NT.x} y={NT.y} w={NT.w} s={NT.s} at="run" lines={tl} exit={0} />
    {S.on('run', 10) ? <Illus x={NT.x + tg.w + 20} y={NT.y + tg.h - 34} t="illustration of an interactive run" o={e('run', 10)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 A sequence of statements
const QC = {x: 270, y: 210, w: 1000, s: 28};
export const S0402: React.FC = () => {
  const S = useS();
  const g = leanGeom(QC.x, QC.y, QC.s, true);
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  // the stepping highlight: one statement after another
  const step = 18;
  const hl = [{at: 'first', a: 1, b: 1, until: 'do'} as any,
    ...STMTS.map((ln, i) => ({at: S.at('built', 10 + step * i), a: ln, b: ln, c: C.green, until: i === STMTS.length - 1 ? S.at('order', 30) : S.at('built', 10 + step * (i + 1))}))];
  // the rule: from under `do`, back to the indent, then down past the last statement
  const rp = e('indent', 0, 30);
  const x0 = g.col(DO_COL + 1), y0 = g.under(1) + 4, xr = g.col(1) + 2, y1 = g.line(9) + g.lh - 4;
  const L1 = x0 - xr, L2 = y1 - y0, LL = L1 + L2;
  const marker = (ln: number, i: number, kind: 'let' | 'action') => {
    const k = kind === 'let' ? 'either' : 'action';
    const o = e(k, 10 + 12 * i, 12);
    const c = kind === 'let' ? C.violet : C.blue;
    return o > 0 ? <div key={ln} style={{position: 'absolute', left: QC.x - 150, top: g.line(ln) + 5, width: 130, textAlign: 'right', opacity: o, transform: `translateX(${(1 - o) * -14}px)`}}>
      <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: c, padding: '2px 12px', border: `2px solid ${rgba(c, 0.8)}`, borderRadius: 9, background: rgba(c, 0.12)}}>{kind}</span>
    </div> : null;
  };
  return (<>
    <H at="first">A sequence of statements</H>
    <LeanCard x={QC.x} y={QC.y} w={QC.w} s={QC.s} title="HelloName.lean" lines={CODE} hl={hl} />
    <ColBox g={g} line={1} a={DO_COL} b={DO_COL + 2} c={C.violet} o={e('do')} />
    {rp > 0 ? <Svg><path d={`M${x0},${y0} H${xr} V${y1}`} fill="none" stroke={C.violet} strokeWidth={3} strokeLinecap="round" strokeDasharray={`${LL} ${LL}`} strokeDashoffset={LL * (1 - rp)} /></Svg> : null}
    {LETS.map((ln, i) => marker(ln, i, 'let'))}
    {ACTS.map((ln, i) => marker(ln, i, 'action'))}
    <Lab x={1320} y={260} w={540} s={30} c={C.text} o={e('either')}>a statement:</Lab>
    <Lab x={1320} y={304} w={540} s={30} c={C.text} o={e('either', 10)}><span style={{color: C.violet, fontFamily: mono}}>let</span>, or <span style={{color: C.blue}}>an action</span></Lab>
    {S.on('sql') ? <div style={{position: 'absolute', left: 1320, top: 440, width: 540, fontFamily: FONT, fontSize: 30, fontWeight: 700, lineHeight: 1.7, color: C.text}}>
      <div style={{opacity: e('sql')}}>SQL <span style={{color: C.dim}}>:</span> databases</div>
      <div style={{opacity: e('sql', 90)}}><span style={{color: C.dim}}>::</span> <span style={{fontFamily: mono, color: C.violet}}>do</span> <span style={{color: C.dim}}>:</span> imperative programs</div>
    </div> : null}
    <Lab x={1320} y={640} w={540} s={30} c={C.green} o={e('order')}>one at a time, in order</Lab>
  </>);
};

// ------------------------------------------------------------------ S0403 Arrow or colon-equals
const AC = {x: 110, y: 210, w: 1240, s: 28};
type Bind = {name: string; def: number; uses: number[]; arrow: boolean};
const BINDS: Bind[] = [
  {name: 'stdin', def: 2, uses: [6], arrow: true},
  {name: 'stdout', def: 3, uses: [5, 9], arrow: true},
  {name: 'input', def: 6, uses: [7], arrow: true},
  {name: 'name', def: 7, uses: [9], arrow: false},
];
/** Where a name occurs on a line, as whole-word columns, skipping the binder itself. */
const useCol = (ln: number, name: string, skipFrom = 0) => {
  const t = CODE[ln - 1];
  const re = new RegExp(`(?<![A-Za-z0-9_.])${name}(?![A-Za-z0-9_])`, 'g');
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) if (m.index >= skipFrom) return m.index;
  return -1;
};
export const S0403: React.FC = () => {
  const S = useS();
  const g = leanGeom(AC.x, AC.y, AC.s, true);
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const maxLen = Math.max(...STMTS.map(l => CODE[l - 1].length));
  const X0 = g.col(maxLen) + 18;
  const thick = e('exec', 0, 24);
  // arcs, built with d3-path: out of the end of the binding line, round the right margin, back into the use line
  const arcs: React.ReactNode[] = [];
  const unders: React.ReactNode[] = [];
  let order = 0;
  BINDS.forEach((b, bi) => {
    const c = b.arrow ? C.blue : C.violet;
    const dc = useCol(b.def, b.name);
    unders.push(<div key={'d' + bi} style={{position: 'absolute', left: g.col(dc), top: g.under(b.def), width: b.name.length * g.cw * e('every', 30 * bi, 12), height: 3.5, borderRadius: 2, background: c}} />);
    b.uses.forEach((u, ui) => {
      const d0 = 30 * bi + 14 * ui, p = e('every', d0, 30);
      if (p <= 0) return;
      const uc = useCol(u, b.name, u === b.def ? dc + 1 : 0);
      const ya = g.mid(b.def), yb = g.mid(u);
      const xa = g.col(CODE[b.def - 1].length) + 10, xb = g.col(CODE[u - 1].length) + 10;
      const bulge = X0 + 40 + 26 * order + 18 * (u - b.def);
      const pth = d3.path();
      pth.moveTo(xa, ya - 4);
      pth.lineTo(X0, ya - 4);
      pth.bezierCurveTo(bulge, ya - 4, bulge, yb + 4, X0, yb + 4);
      pth.lineTo(xb + 14, yb + 4);
      const len = (X0 - xa) + (X0 - xb) + 2 * (bulge - X0) + (yb - ya);
      const w = 3.2 + (b.arrow ? 3.4 * thick : 0);
      arcs.push(<g key={`${bi}-${ui}`}>
        <path d={pth.toString()} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} opacity={0.9} />
        {b.arrow && thick > 0 ? <path d={pth.toString()} fill="none" stroke={c} strokeWidth={w + 5} strokeLinecap="round" strokeDasharray={`${len * 0.16} ${len * 2}`} opacity={0.45 * thick} /> : null}
        {p > 0.9 ? <polygon points="0,0 14,-8 14,8" fill={c} transform={`translate(${xb + 2},${yb + 4})`} /> : null}
      </g>);
      unders.push(<div key={`u${bi}${ui}`} style={{position: 'absolute', left: g.col(uc), top: g.under(u), width: b.name.length * g.cw * cl01(p * 2 - 1), height: 3.5, borderRadius: 2, background: c}} />);
      order++;
    });
  });
  // the binders: `←` lit blue, `:=` lilac
  const binder = (ln: number) => { const t = CODE[ln - 1]; const i = t.indexOf('←'); return i >= 0 ? {a: i, b: i + 1, arrow: true} : {a: t.indexOf(':='), b: t.indexOf(':=') + 2, arrow: false}; };
  const pulse = S.on('three') ? 1 + 0.6 * Math.sin(Math.PI * cl01((S.f - S.at('three')) / 24)) : 1;
  // the lifted line, with its types
  const lift = e('ioalpha', 0, 20), slide = e('ioalpha', 50, 20);
  const LX = 1390, LY = 640, ls = 28, lcw = ls * 0.6;
  const L6 = CODE[5].trim();
  const iIn = L6.indexOf('input'), iGet = L6.indexOf('stdin.getLine');
  return (<>
    <H at="inside">Arrow or colon-equals</H>
    <LeanCard x={AC.x} y={AC.y} w={AC.w} s={AC.s} title="HelloName.lean" lines={CODE} hl={[{at: 'name', a: 7, b: 7, c: C.violet}]} style={{background: '#111318'}} />
    {[2, 3, 6].map(ln => { const b = binder(ln); return <ColBox key={ln} g={g} line={ln} a={b.a} b={b.b} c={C.blue} o={e('arrow', (ln === 2 ? 0 : ln === 3 ? 6 : 12)) * pulse} fill={0.22} />; })}
    <ColBox g={g} line={7} a={binder(7).a} b={binder(7).b} c={C.violet} o={e('colon')} fill={0.22} />
    {unders}
    <Svg>{arcs}</Svg>
    <Lab x={LX} y={250} w={470} s={28} c={C.dim} o={e('normally') * (1 - e('means'))}>normally: a let reaches one expression</Lab>
    <Lab x={LX} y={330} w={470} s={28} c={C.text} o={e('indo') * (1 - e('means'))}>in a do block: every statement after it</Lab>
    {S.on('means') ? <div style={{position: 'absolute', left: LX, top: 240, width: 470, opacity: e('means'), fontSize: 28, lineHeight: 1.35}}>
      <div style={{fontFamily: mono, color: C.text}}>let x <span style={{color: C.blue}}>←</span> e</div>
      <div style={{fontFamily: FONT, fontWeight: 700, color: C.dim}}>run <span style={{fontFamily: mono, color: C.text}}>e : <span style={{color: C.teal}}>IO α</span></span>, then <span style={{fontFamily: mono, color: C.text}}>x : <span style={{color: C.teal}}>α</span></span></div>
    </div> : null}
    {S.on('name') ? <div style={{position: 'absolute', left: LX, top: 380, width: 470, opacity: e('name'), fontSize: 28, lineHeight: 1.35}}>
      <div style={{fontFamily: mono, color: C.text}}>let x <span style={{color: C.violet}}>:=</span> e</div>
      <div style={{fontFamily: FONT, fontWeight: 700, color: C.dim}}><span style={{fontFamily: mono, color: C.text}}>x</span> is the value of <span style={{fontFamily: mono, color: C.text}}>e</span></div>
    </div> : null}
    {lift > 0 ? <div style={{position: 'absolute', left: LX, top: LY, width: 470, height: 150, opacity: lift, transform: `translateY(${(1 - lift) * 20}px)`}}>
      <div style={{fontFamily: mono, fontSize: ls, whiteSpace: 'pre', color: C.text}}>{paintLean(L6, 'l6')}</div>
      <div style={{position: 'absolute', left: iGet * lcw, top: ls * 1.6, fontFamily: mono, fontSize: 26, fontWeight: 700, whiteSpace: 'pre'}}>
        <span style={{color: C.teal, opacity: 1 - slide, display: 'inline-block', transform: `translateY(${-slide * 14}px)`}}>IO </span><span style={{color: C.teal}}>String</span>
      </div>
      {S.on('ioalpha', 50) ? <div style={{position: 'absolute', left: iIn * lcw - 4, top: ls * 1.6, fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.teal, opacity: slide}}>String</div> : null}
      {S.on('ioalpha', 50) ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={470} height={150}>
        <path d={`M${(iGet + 4) * lcw},${ls * 2.1 + 18} Q${(iGet + iIn) * lcw / 2 + 30},${ls * 2.1 + 64} ${(iIn + 3) * lcw},${ls * 2.1 + 24}`} fill="none" stroke={rgba(C.teal, 0.8)} strokeWidth={2.5} strokeDasharray="6 6" opacity={slide} />
      </svg> : null}
    </div> : null}
    <Lab x={LX} y={880} w={470} s={26} c={C.dim} o={e('ordinary')}><span style={{fontFamily: mono, color: C.text}}>dropEndWhile</span>: an ordinary function, no IO</Lab>
  </>);
};

// ------------------------------------------------------------------ S0404 One character (pause)
const MC = {x: 100, y: 196, w: 860, s: 24};
export const S0404: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const g = leanGeom(MC.x, MC.y, MC.s, true);
  const e = (k: string, d = 0, dur = 14) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const lines = CODE.map((t, i) => (i === 5 ? {t, out: 'change'} : {t}));
  lines.splice(6, 0, {t: ASSIGN_LINE, at: 'change'} as any);
  const ci = ASSIGN_LINE.indexOf(':=');
  const msg = ASSIGN_MSG.split('\n');
  const last = msg[msg.length - 1].trim();
  const lit = e('token', 0, 18);
  // the lifted line, in two halves
  const [h1, h2] = [last.slice(0, last.indexOf('→') + 1), last.slice(last.indexOf('→') + 2)];
  const RX = 1000, RY = 250;
  const paintRW = (t: string, key: string) => t.split(/(IO\.RealWorld)/).map((p, i) => p === 'IO.RealWorld'
    ? <span key={key + i} style={{color: mix(C.teal, BRASS3, lit), background: rgba(BRASS, 0.2 * lit), borderRadius: 6}}>{p}</span>
    : <React.Fragment key={key + i}>{paintLean(p, key + i)}</React.Fragment>);
  const am = ARROW_MSG.split('\n');
  const pick = e('mismatch', 0, 12);
  return (<>
    <H at="q">One character</H>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <LeanCard x={MC.x} y={MC.y} w={MC.w} s={MC.s} title="HelloName.lean" lines={lines} />
      <ColBox g={g} line={6} a={ci} b={ci + 2} c={C.gold} o={e('change', 16)} fill={0.25} />
      {S.on('change', 16) ? <Illus x={g.col(ASSIGN_LINE.length + 2)} y={g.line(6) + 2} t="for example" o={e('change', 16)} /> : null}
      <Nope x={MC.x} y={620} w={MC.w} s={20} at="no" msg={msg} />
      {S.on('look') ? <div style={{position: 'absolute', left: RX, top: RY, width: 860, opacity: e('look', 0, 18), transform: `translateY(${(1 - e('look', 0, 18)) * 26}px)`, boxSizing: 'border-box', padding: '14px 22px', borderRadius: 14, border: `2px solid ${rgba(C.red, 0.7)}`, background: '#14161b'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8}}>the type Lean prints for <span style={{fontFamily: mono, color: C.text}}>input</span></div>
        <div style={{fontFamily: mono, fontSize: 30, whiteSpace: 'pre', lineHeight: 1.5}}>{paintRW(h1.replace('→', ''), 'a')}<span style={{color: C.text, background: rgba(C.blue, 0.25 * e('fn')), borderRadius: 6, outline: S.on('fn') ? `2px solid ${rgba(C.blue, e('fn'))}` : undefined}}>{fixW('→', 'ar')}</span></div>
        <div style={{fontFamily: mono, fontSize: 30, whiteSpace: 'pre', lineHeight: 1.5}}>{'  '}{paintRW(h2, 'b')}</div>
      </div> : null}
      {S.on('fn', 10) ? <Lab x={RX + 22} y={RY + 176} w={820} s={26} c={C.blue} o={e('fn', 10)}>a function: the real world in, a result with a world back</Lab> : null}
      {S.on('token') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Token2D x={RX + 790} y={RY + 70} r={40} n={1} ghost o={lit} /></svg> : null}
      {S.on('token', 10) ? <Lab x={RX + 600} y={RY - 40} w={260} center s={24} c={BRASS} o={e('token', 10)}>the world token</Lab> : null}
      {S.on('other') ? <div style={{position: 'absolute', left: RX, top: 540, width: 860, opacity: e('other'), boxSizing: 'border-box', padding: '12px 20px', borderRadius: 14, border: `2px solid ${rgba(C.red, 0.85)}`, background: rgba(C.red, 0.06)}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.red, marginBottom: 6}}>Lean says no <span style={{color: C.dim, fontWeight: 600}}>(the arrow in front of dropEndWhile)</span></div>
        {am.map((ln, i) => {
          const o = e('other', 8 + i * 10, 10);
          const hot = (i === 3 || i === 5) ? pick : 0;
          return <div key={i} style={{fontFamily: mono, fontSize: 22, lineHeight: 1.5, whiteSpace: 'pre', color: C.text, opacity: o}}>
            {hot > 0 ? <span style={{background: rgba(C.gold, 0.22 * hot), outline: `2px solid ${rgba(C.gold, hot)}`, borderRadius: 5}}>{ln}</span> : ln}
          </div>;
        })}
      </div> : null}
      {S.on('other') ? <Illus x={RX + 860 - 200} y={540 + 290} t="output trimmed" o={e('other', 30)} /> : null}
    </div>
    <Question at="compile">Change <span style={{fontFamily: mono, color: C.blue}}>←</span> to <span style={{fontFamily: mono, color: C.violet}}>:=</span> on the input line. Does the program still compile?</Question>
    <Ring x={1760} y={190} />
  </>);
};
