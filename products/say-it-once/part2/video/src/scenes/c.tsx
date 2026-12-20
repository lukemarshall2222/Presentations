// The Monad class: a type class in two sentences; Monad; the Option and Except instances; >>= (glow).
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {C, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, Info, paintLean} from '../lean';
import {Fx, Illus, Lab, Tick} from '../motifs';
import {SpanBox, lerp, smooth, cl01, eo, mix, mono} from '../world';
import {PLURAL, EVAL_FLAG, EVAL_FOUR, FLAGS, FOURS, MONAD, INST_OPTION, INST_EXCEPT, OPT_ANDTHEN, BIND_DECL, WAVY, BIND_READ} from '../code';

const ease3 = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// ------------------------------------------------------------------ S0101 Classes, in a sentence or two
const PC = {x: 100, y: 236, s: 26};
const PL = [...PLURAL.split('\n'), '', EVAL_FLAG, EVAL_FOUR];
const PG = leanGeom(PC.x, PC.y, PC.s);
const PW = Math.round(Math.max(...PL.map(l => l.length)) * PC.s * 0.6 + 2 * PC.s * 0.8 + 8);
const DS = 23; // diagram code size
const SLOT = {x: 1000, y: 370, w: 740};
const COPY = [{x: 870, tag: 'String', line: 5}, {x: 1370, tag: 'Nat', line: 8}];
const COPYW = 480, COPYY = 620, COPYH = 70;
export const S0101: React.FC = () => {
  const S = useS();
  const show = (n: number) => {
    // which lines are on: the class on "class", the instances on "instance", twice on "square", the evals on their cues
    if (n <= 2) return S.on('cls');
    if (n <= 8) return S.on('inst');
    if (n <= 11) return S.on('sq');
    if (n === 13) return S.on('every');
    if (n === 14) return S.on('twice');
    return S.on('cls');
  };
  const lines = PL.map((t, i) => (show(i + 1) ? t : ''));
  const cls = S.on('cls') ? S.ease('cls', 16) : 0;
  const hl = [{at: 'here', a: 1, b: 2, c: C.violet, until: 'str'}, {at: 'str', a: 4, b: 5, c: C.teal, until: 'nat'}, {at: 'nat', a: 7, b: 8, c: C.teal, until: 'twice'}];
  const sqc = PL[9].indexOf('[Plural α]');
  // the two filled copies of the slot: each instance's plural line flies into one
  const fly = (i: number) => (S.on('inst', 14 + i * 10) ? ease3(S.lin('inst', 30, 14 + i * 10)) : 0);
  // the reach from [Plural α] to the instance used
  const reach = (k: string) => (S.on(k, 6) ? S.ease(k, 18, 6) : 0);
  const rF = reach('every') * (1 - (S.on('twice') ? S.ease('twice', 8) : 0)), rN = reach('twice');
  const src = {x: PG.col(sqc + 5), y: PG.line(10)};
  const R = (tgt: number, p: number, c: string) => {
    if (p <= 0) return null;
    // up into the blank line above twice, out of the card, under the copies, up into the one used
    const tx = COPY[tgt].x + COPYW / 2, by = COPYY + COPYH, low = by + 34, ex = PC.x + PW + 16, r = 10;
    const yy = PG.mid(9);
    const d = `M${src.x},${PG.line(10) + 4} L${src.x},${yy + r} Q${src.x},${yy} ${src.x + r},${yy} L${ex - r},${yy} Q${ex},${yy} ${ex},${yy + r} L${ex},${low - r} Q${ex},${low} ${ex + r},${low} L${tx - r},${low} Q${tx},${low} ${tx},${low - r} L${tx},${by + 4}`;
    return <path d={d} fill="none" stroke={c} strokeWidth={3} strokeDasharray="1600" strokeDashoffset={1600 * (1 - p)} opacity={0.9} strokeLinejoin="round" />;
  };
  const copyLit = (i: number) => (i === 0 ? rF : rN);
  return (<>
    <H at="blank">Classes, in a sentence or two</H>
    <LeanCard x={PC.x} y={PC.y} s={PC.s} w={PW} lines={lines} hl={hl}
      marks={[{at: 'sq', line: 10, a: sqc, b: sqc + 10, c: C.teal}]} />
    <Illus x={PC.x + PW - 160} y={PC.y - 40} t="for example" o={cls} />
    {/* the class with its one empty slot */}
    <div style={{position: 'absolute', left: SLOT.x - 30, top: SLOT.y - 70, width: SLOT.w + 60, height: 160, opacity: cls, transform: `translateY(${(1 - cls) * 20}px)`,
      borderRadius: 18, border: `3px solid ${rgba(C.violet, 0.8)}`, background: rgba(C.violet, 0.07)}}>
      <div style={{position: 'absolute', left: 24, top: 12, fontFamily: mono, fontWeight: 700, fontSize: 26}}>{paintLean('class Plural (α : Type)', 'cp')}</div>
      <div style={{position: 'absolute', left: 24, right: 24, top: 64, height: COPYH, borderRadius: 12, border: `3px dashed ${rgba(C.slate, 0.9)}`, display: 'flex', alignItems: 'center', paddingLeft: 18,
        fontFamily: mono, fontSize: DS, color: C.dim}}><span style={{whiteSpace: 'pre'}}>{paintLean('plural : α → String', 'ps')}</span></div>
    </div>
    {/* two filled copies of the slot, tagged with their types */}
    {COPY.map((c, i) => {
      const p = fly(i);
      if (!S.on('inst', 8)) return null;
      const box = S.ease('inst', 14, 8 + i * 10);
      const lit = copyLit(i);
      return (
        <div key={i} style={{position: 'absolute', left: c.x, top: COPYY, width: COPYW, height: COPYH, opacity: box, borderRadius: 12,
          border: `3px ${p >= 1 ? 'solid' : 'dashed'} ${p >= 1 ? mix('#5ec4b6', '#ffbf5e', lit) : rgba(C.slate, 0.8)}`, background: rgba(lit > 0 ? C.gold : C.teal, 0.08 + 0.08 * lit),
          boxShadow: lit > 0 ? `0 0 ${24 * lit}px ${rgba(C.gold, 0.5 * lit)}` : undefined}}>
          <div style={{position: 'absolute', left: '50%', top: -44, transform: 'translateX(-50%)', fontFamily: mono, fontWeight: 700, fontSize: 24, color: C.teal, background: rgba(C.teal, 0.13), border: `2.5px solid ${rgba(C.teal, 0.8)}`, borderRadius: 9, padding: '1px 12px'}}>{c.tag}</div>
        </div>
      );
    })}
    {/* the instance lines in flight, from the code into the copies */}
    {COPY.map((c, i) => {
      const p = fly(i);
      if (p <= 0) return null;
      const t = PL[c.line - 1].trim();
      const lh0 = PG.lh, lh1 = DS * 1.45;
      const x0 = PG.col(2), y0 = PG.line(c.line);
      const x1 = c.x + 16, y1 = COPYY + (COPYH - lh1) / 2;
      const lh = lerp(lh0, lh1, p);
      return <div key={i} style={{position: 'absolute', left: lerp(x0, x1, eo(Math.min(1, p * 1.3))), top: lerp(y0, y1, smooth(p)), height: lh, fontFamily: mono, fontSize: lerp(PC.s, DS, p), lineHeight: `${lh}px`, whiteSpace: 'pre'}}>{paintLean(t, 'fl' + i)}</div>;
    })}
    <Svg>{R(0, rF, C.gold)}{R(1, rN, C.gold)}</Svg>
    <Info x={PC.x} y={PG.line(15) + 30} w={PW} s={24} title="Lean says" at={S.at('every', 26)} lines={[{t: FLAGS}, {t: FOURS, at: S.at('twice', 26)}]} />
  </>);
};

// ------------------------------------------------------------------ S0102 Monad
const MC = {x: 160, y: 400, s: 36};
const ML = MONAD.split('\n');
const MG = leanGeom(MC.x, MC.y, MC.s);
const MW = Math.round(Math.max(...ML.map(l => l.length)) * MC.s * 0.6 + 2 * MC.s * 0.8 + 8);
const TT = ML[0].indexOf('m : Type → Type');
const TAGS = [{k: 'o', t: 'Option'}, {k: 'e', t: 'Except String'}, {k: 's', t: 'State Nat'}];
const SL = {x: 1260, y: 470};
export const S0102: React.FC = () => {
  const S = useS();
  const t0 = S.at('cls');
  const ttP = S.on('tt') ? S.ease('tt', 14) : 0;
  const slotP = S.on('tt', 10) ? S.ease('tt', 16, 10) : 0;
  const hl = [{at: 'pure', a: 2, b: 2, c: C.blue, until: 'bind'}, {at: 'bind', a: 3, b: 3, c: C.blue, until: 'few'}];
  // "ok" and "andThen" slide in from the left onto pure and bind, then fade
  const word = (k: string, t: string, line: number) => {
    if (!S.on(k)) return null;
    const p = ease3(S.lin(k, 22)), gone = S.on(k, 26) ? S.ease(k, 14, 26) : 0;
    const x1 = MG.col(ML[line - 1].length + 2), y = MG.mid(line);
    return <div style={{position: 'absolute', left: lerp(-200, x1, p), top: y, transform: `translateY(-50%) scale(${1 - 0.3 * gone})`, transformOrigin: '0 50%', opacity: 1 - gone,
      fontFamily: mono, fontWeight: 700, fontSize: 30, color: C.blue, background: rgba(C.blue, 0.14), border: `2.5px solid ${rgba(C.blue, 0.8)}`, borderRadius: 10, padding: '2px 14px', whiteSpace: 'pre'}}>{t}</div>;
  };
  const seams = S.on('few') ? Math.sin(Math.PI * cl01(S.lin('few', 50))) : 0;
  const cardH = 2 + MC.s * 0.5 * 2 + ML.length * MG.lh + 2;
  return (<>
    <H at="cls">The Monad class</H>
    <LeanCard x={MC.x} y={MC.y} s={MC.s} w={MW} lines={ML.map((t, i) => ({t, at: t0 + i * 6}))} hl={hl} />
    <Illus x={MC.x + MW - 150} y={MC.y + cardH + 16} t="simplified" />
    <Svg>
      {ttP > 0 ? <SpanBox g={MG} n={1} a={TT} b={TT + 15} c={C.teal} o={ttP} /> : null}
      {/* faint seams: the real class's parts (illustration) */}
      {seams > 0 ? [0.36, 0.68].map((fx, i) => <line key={i} x1={MC.x + MW * fx} y1={MC.y - 6} x2={MC.x + MW * fx} y2={MC.y + cardH + 6} stroke={C.slate} strokeWidth={2.5} strokeDasharray="6 7" opacity={0.8 * seams} />) : null}
    </Svg>
    {seams > 0 ? ['Applicative', 'Bind', '…'].map((t, i) => (
      <Lab key={t} x={MC.x + MW * [0.02, 0.4, 0.72][i]} y={MC.y - 44} s={22} mono c={C.slate} o={seams}>{t}</Lab>
    )) : null}
    {seams > 0 ? <Illus x={MC.x + MW - 150} y={MC.y - 84} t="illustration" o={seams} /> : null}
    {word('okw', 'ok', 2)}
    {word('at', 'andThen', 3)}
    {/* the m slot, and three teal tags tried in it */}
    {slotP > 0 ? (<>
      <Svg>
        <path d={`M${MG.col(TT) + 8},${MG.line(1) - 4} C${MG.col(TT) + 8},${MC.y - 70} ${SL.x - 140},${SL.y - 120} ${SL.x - 30},${SL.y}`} fill="none" stroke={C.teal} strokeWidth={2.5} strokeDasharray="7 7" opacity={0.7 * slotP} />
      </Svg>
      <div style={{position: 'absolute', left: SL.x - 70, top: SL.y - 30, fontFamily: mono, fontWeight: 700, fontSize: 32, color: C.text, opacity: slotP}}>m</div>
      <div style={{position: 'absolute', left: SL.x - 20, top: SL.y - 44, width: 420, height: 88, borderRadius: 16, border: `3px dashed ${rgba(C.teal, 0.8)}`, opacity: slotP}} />
      <Lab x={SL.x - 20} y={SL.y + 60} s={24} c={C.dim} o={slotP} wt={600}>a type that takes a type</Lab>
    </>) : null}
    {TAGS.map((tg, i) => {
      if (!S.on(tg.k)) return null;
      const inP = ease3(S.lin(tg.k, 16));
      const next = TAGS[i + 1];
      const outP = next && S.on(next.k) ? ease3(S.lin(next.k, 14)) : 0;
      const x = SL.x + 10 + (1 - inP) * 260 - outP * 0, y = SL.y + outP * 190;
      return (
        <div key={tg.k} style={{position: 'absolute', left: x, top: y, transform: 'translateY(-50%)', opacity: Math.min(1, inP * 2) * (1 - outP), display: 'flex', alignItems: 'center', gap: 10,
          fontFamily: mono, fontWeight: 700, fontSize: 30, color: C.teal, background: '#13201f', border: `3px solid ${C.teal}`, borderRadius: 12, padding: '6px 14px', whiteSpace: 'pre'}}>
          {tg.t}
          {/* one open socket, waiting for a type */}
          <span style={{display: 'inline-block', width: 34, height: 34, borderRadius: 7, border: `2.5px dashed ${rgba(C.teal, 0.9)}`, background: '#0b1110'}} />
        </div>
      );
    })}
  </>);
};

// ------------------------------------------------------------------ S0103 Two instances
const IO = {x: 100, y: 330, s: 30}, IE = {x: 760, y: 330, s: 30}, HP = {x: 100, y: 740, s: 28};
const OL = INST_OPTION.split('\n'), EL = INST_EXCEPT.split('\n'), AL = OPT_ANDTHEN.split('\n');
const OG = leanGeom(IO.x, IO.y, IO.s), EG = leanGeom(IE.x, IE.y, IE.s), AG = leanGeom(HP.x, HP.y, HP.s);
const wOf = (L: string[], s: number) => Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 2 * s * 0.8 + 8);
export const S0103: React.FC = () => {
  const S = useS();
  const mv = S.on('moved') ? ease3(S.lin('moved', 30)) : 0;
  const landed = S.on('moved', 30);
  const hdrGone = S.on('moved') ? S.ease('moved', 16) : 0;
  const helperIn = S.on('helper') ? S.ease('helper', 14) : 0;
  const pureN = S.on('pure') ? Math.floor(OL[1].length * S.lin('pure', 16)) : 0;
  const excIn = S.on('exc');
  const excN = (i: number) => (excIn ? Math.floor(EL[i].length * cl01((S.f - S.at('exc') - i * 5) / 10)) : 0);
  const oLines = OL.map((t, i) => (i === 0 || i === 2 ? (S.on('moved') ? t : '') : i === 1 ? t.slice(0, pureN) : landed ? t : ''));
  const eLines = EL.map((t, i) => t.slice(0, excN(i)));
  const hl = [{at: 'bind', a: 5, b: 5, c: C.slate, until: 'some'}, {at: 'some', a: 6, b: 6, c: C.gold, until: 'lib'}];
  const oShown = S.on('moved') ? S.ease('moved', 12) : 0;
  return (<>
    <H at="helper">The helpers, moved into place</H>
    {oShown > 0 ? <LeanCard x={IO.x} y={IO.y} s={IO.s} w={wOf(OL, IO.s)} lines={oLines} hl={hl} style={{opacity: oShown}} /> : null}
    {excIn ? <LeanCard x={IE.x} y={IE.y} s={IE.s} w={wOf(EL, IE.s)} lines={eLines} hl={hl} /> : null}
    {/* the helper: its header dissolves, its body lifts out whole into bind */}
    {helperIn > 0 && !landed ? (<>
      <div style={{position: 'absolute', left: HP.x, top: HP.y, width: wOf(AL, HP.s), height: AG.line(5) - HP.y + HP.s * 0.5, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`,
        opacity: helperIn * (1 - hdrGone), boxShadow: '0 18px 44px rgba(0,0,0,0.5)', transform: `translateY(${(1 - helperIn) * 30}px)`}} />
      <div style={{position: 'absolute', left: AG.col(0), top: AG.line(1), height: AG.lh, lineHeight: `${AG.lh}px`, fontFamily: mono, fontSize: HP.s, whiteSpace: 'pre', opacity: helperIn * (1 - hdrGone),
        filter: `blur(${hdrGone * 6}px)`}}>{paintLean(AL[0], 'h0')}</div>
      {AL.slice(1).map((t, i) => {
        const n = i + 2;
        const x0 = AG.col(0), y0 = AG.line(n), x1 = OG.col(2), y1 = OG.line(n + 2);
        return <div key={i} style={{position: 'absolute', left: lerp(x0, x1, mv), top: lerp(y0, y1, mv) - Math.sin(Math.PI * mv) * 40, height: AG.lh, lineHeight: `${AG.lh}px`, fontFamily: mono, fontSize: HP.s, whiteSpace: 'pre',
          opacity: helperIn}}>{paintLean(t, 'hb' + i)}</div>;
      })}
    </>) : null}
    {helperIn > 0 && !S.on('moved') ? <Lab x={HP.x} y={HP.y - 44} s={24} c={C.dim}>the <span style={{fontFamily: mono, fontVariantLigatures: 'none'}}>andThen</span> helper for Option</Lab> : null}
    <Tick x={IO.x + wOf(OL, IO.s) - 50} y={IO.y - 52} at="lib" />
    <Tick x={IE.x + wOf(EL, IE.s) - 50} y={IE.y - 52} at="lib" d={6} />
    {S.on('lib') ? <Lab x={IO.x} y={OG.line(7) + 34} s={26} c={C.green} o={S.ease('lib', 12)}>in Lean's library</Lab> : null}
    {S.on('lib', 6) ? <Lab x={IE.x} y={EG.line(7) + 34} s={26} c={C.green} o={S.ease('lib', 12, 6)}>in Lean's library</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0104 Bind as an operator
const BC = {x: 160, y: 300, s: 34}, WC = {x: 160, y: 520, s: 34};
const BG = leanGeom(BC.x, BC.y, BC.s, true), WG = leanGeom(WC.x, WC.y, WC.s, true);
const DW = Math.round(BIND_DECL.length * 34 * 0.6 + 2 * 34 * 0.8 + 8);
const BOP = BIND_DECL.indexOf('>>='), N55 = 7;
const SC = {x: 1360, y0: 300, y1: 700, lo: 50, hi: 75};
const scY = (v: number) => lerp(SC.y1, SC.y0, (v - SC.lo) / (SC.hi - SC.lo));
export const S0104: React.FC = () => {
  const S = useS();
  const g = S.on('glow') ? S.ease('glow', 10) : 0;
  const settle = S.on('prec') ? S.ease('prec', 30) : 0;
  const gl = g * (1 - 0.6 * settle);
  const pr = S.on('prec') ? S.ease('prec', 16) : 0;
  const sc = S.on('prec', 8) ? S.ease('prec', 20, 8) : 0;
  const rd = S.on('read') ? S.ease('read', 16) : 0;
  const run = S.on('run') ? S.ease('run', 14) : 0, give = S.on('give') ? S.ease('give', 18) : 0;
  // the glowing layer: >>= drawn again on its own, exactly over the code's glyphs
  const gx = BG.col(BOP), gy = BG.line(1);
  const PAD = 40;
  const ticks = [{v: 70, t: '*'}, {v: 65, t: '+'}, {v: 55, t: '>>=   ~~>'}];
  const RX = 560, RY = 820;
  return (<>
    <H at="two">Bind, written infix</H>
    <LeanCard x={BC.x} y={BC.y} s={BC.s} w={DW} title="Lean's library" lines={[BIND_DECL]} at="two" />
    <LeanCard x={WC.x} y={WC.y} s={WC.s} w={DW} title="hand-made, for andThen" lines={[WAVY]} at="wavy"
      marks={[{at: 'wavy', line: 1, a: WAVY.indexOf('~~>'), b: WAVY.indexOf('~~>') + 3, c: C.blue}]} />
    {gl > 0 ? (
      <Fx x={gx - PAD} y={gy - PAD + 4} w={3 * BG.cw + 2 * PAD} h={BG.lh + 2 * PAD} effects={[glow({radius: 14, intensity: 1.6 * gl, threshold: 0, color: C.blue})]}>
        <div style={{position: 'absolute', left: PAD, top: PAD - 4, height: BG.lh, lineHeight: `${BG.lh}px`, fontFamily: mono, fontSize: BC.s, color: mix('#6aa9ff', '#d6e7ff', gl), whiteSpace: 'pre', fontWeight: 700}}>{'>>='}</div>
      </Fx>
    ) : null}
    <Svg>
      {pr > 0 ? <><SpanBox g={BG} n={1} a={N55} b={N55 + 2} c={C.gold} o={pr} /><SpanBox g={WG} n={1} a={N55} b={N55 + 2} c={C.gold} o={pr} /></> : null}
      {/* the precedence scale */}
      {sc > 0 ? <g opacity={sc}>
        <line x1={SC.x} y1={SC.y1 + 20} x2={SC.x} y2={lerp(SC.y1 + 20, SC.y0 - 20, sc)} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
        {ticks.map((tk, i) => {
          const p = cl01(sc * 1.6 - i * 0.25);
          return <g key={i} opacity={p}>
            <line x1={SC.x - 14} y1={scY(tk.v)} x2={SC.x + 14} y2={scY(tk.v)} stroke={tk.v === 55 ? C.gold : C.dim} strokeWidth={4} />
            <text x={SC.x - 30} y={scY(tk.v) + 10} textAnchor="end" fontFamily={mono} fontWeight={700} fontSize={30} fill={tk.v === 55 ? C.gold : C.dim}>{tk.v}</text>
            <text x={SC.x + 34} y={scY(tk.v) + 10} fontFamily={mono} fontWeight={700} fontSize={32} fill={C.blue} style={{whiteSpace: 'pre'}}>{tk.t}</text>
          </g>;
        })}
        <text x={SC.x} y={SC.y1 + 66} textAnchor="middle" fontFamily="Figtree" fontWeight={600} fontSize={24} fill={C.dim}>binds tighter ↑</text>
      </g> : null}
      {/* value, bind, function: run the value, then give its result to the function */}
      {give > 0 ? (() => { const mx = RX + 2 + 10, fx = RX + 2 + 6 * 20.4 + 10, y = RY + 22;
        return <path d={`M${mx},${y} C${mx},${y + 60} ${fx},${y + 60} ${fx},${y + 4}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="300" strokeDashoffset={300 * (1 - give)} />; })() : null}
    </Svg>
    {rd > 0 ? (
      <div style={{position: 'absolute', left: RX - 20, top: RY - 30, opacity: rd, display: 'flex', alignItems: 'center', gap: 30, fontFamily: mono, fontSize: 34, fontWeight: 700}}>
        <span style={{whiteSpace: 'pre', padding: '4px 12px', borderRadius: 10, background: rgba(C.gold, 0.12 * run), boxShadow: run > 0 ? `0 0 ${16 * run}px ${rgba(C.gold, 0.4 * run)}` : undefined}}>{paintLean(BIND_READ[0], 'r0')}</span>
        <span style={{fontFamily: 'Figtree', fontSize: 30, color: C.dim, fontWeight: 600}}>is</span>
        <span style={{whiteSpace: 'pre'}}>{paintLean(BIND_READ[1], 'r1')}</span>
      </div>
    ) : null}
    {rd > 0 ? <Illus x={RX + 520} y={RY - 18} t="illustration" o={rd} /> : null}
    {give > 0 ? <Lab x={RX - 20} y={RY + 84} s={24} c={C.gold} o={give} wt={600}>its result goes to f</Lab> : null}
  </>);
};
void interpolate; void CL; void eo; void smooth; void Info;
