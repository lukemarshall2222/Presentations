// Messages you may meet: a name folded over its equation (pause, def → abbrev unfolds it); a crash as a forged envelope
// (halftone), the instance table's first lookup that misses, filled from the caller; one space too many.
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom, paintLean, fixW} from '../lean';
import {Fx, Illus, Lab, Tick, Question, useGapDim, useAfterGap} from '../motifs';
import {Ring} from '../kit';
import {CodeFrame, Pt, Grow} from '../goal';
import {InstanceTable} from '../instances';
import {lerp, Envelope, PAPER, PAPER2, INK} from '../world';
import {UNFOLD, SIMP_ERR, DEC_ERR, ABBREV_LINE, UNSAFE, INHAB_ERR, UNSAFE_FIX, UNSAFE_FIX_OUT, UNSAFE_FIX_CALL, SPACE, SPACE_ERR} from '../code';

// ------------------------------------------------------------------ S0501 Behind a name (pause)
/** A folded note card: the cover shows the name; it swings open on its left hinge to show the equation inside. */
const NoteCard: React.FC<{x: number; y: number; w: number; h: number; open: number; name: string; inside: string; glow?: number}> = ({x, y, w, h, open, name, inside, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, perspective: 1400}}>
    {/* inside page */}
    <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: PAPER, boxShadow: `0 16px 34px rgba(0,0,0,0.5), 0 0 ${30 * glow}px ${rgba(C.green, 0.6 * glow)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', left: 16, top: 12, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: '#8a8273'}}>inside</div>
      <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 600, color: INK, whiteSpace: 'pre'}}>{inside}</div>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, background: PAPER2}} />
    </div>
    {/* the cover, hinged on the left edge */}
    <div style={{position: 'absolute', inset: 0, transformOrigin: 'left center', transform: `rotateY(${-178 * open}deg)`, transformStyle: 'preserve-3d'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#e9e2d2', border: '2px solid #cfc6b2', backfaceVisibility: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(0,0,0,0.35)'}}>
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#2c5c66'}}>{name}</div>
        <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: '#8a8273', marginTop: 10}}>just a name on the outside</div>
      </div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#ddd5c3', border: '2px solid #cfc6b2', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}} />
    </div>
  </div>
);
const TagPill: React.FC<{x: number; y: number; t: string; o: number; c?: string}> = ({x, y, t, o, c = C.violet}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, height: 44, padding: '0 16px', borderRadius: 999, background: rgba(c, 0.18), border: `2.5px solid ${c}`, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, opacity: o, whiteSpace: 'pre', boxShadow: '0 8px 18px rgba(0,0,0,0.4)'}}>{t}</div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const s = 28, CX = 100, CY = 250;
  const g = leanGeom(CX, CY, s);
  const L = UNFOLD.split('\n');
  const rest = L[0].slice('def'.length);
  const sw = S.ease('abbrev', 16);
  const word = <span style={{display: 'inline-block', position: 'relative', width: g.cw * lerp(3, 6, sw), height: g.lh, verticalAlign: 'top'}}>
    <span style={{position: 'absolute', left: 0, top: 0, opacity: 1 - sw}}>{paintLean('def', 'd')}</span>
    <span style={{position: 'absolute', left: 0, top: 0, opacity: sw, background: rgba(C.gold, 0.25 * (1 - S.ease('abbrev', 14, 30))), borderRadius: 4}}>{paintLean(ABBREV_LINE.slice(0, 6), 'a')}</span>
  </span>;
  const rows = [<span key="0">{word}<Pt t={rest} k="r" /></span>, ...L.slice(1).map((l, i) => <Pt key={i + 1} t={l} k={'l' + i} />)];
  const both = S.ease('both', 14);
  // the card
  const CW = 340, CH = 170, KX = 1440, KY = 260;
  const open = S.ease('abbrev', 26, 8);
  // tags: go to the card, bump the cover, turn back
  const trip = (cue: string, d = 0) => S.f < S.at(cue, d) ? 0 : interpolate(S.f - S.at(cue, d), [0, 16, 22, 38], [0, 1, 1, 0], CL);
  const tx0 = 1080, simpY = g.line(4), decY = g.line(7);
  const ts = trip('simp'), td = trip('decide');
  const fin = S.ease('both', 18);
  const simpX = S.on('both') ? lerp(tx0, KX + 30, fin) : lerp(tx0, KX - 110, ts);
  const simpYY = S.on('both') ? lerp(simpY, KY + CH + 24, fin) : simpY;
  const decX = S.on('both') ? lerp(tx0, KX + 170, fin) : lerp(tx0, KX - 140, td);
  const decYY = S.on('both') ? lerp(decY, KY + CH + 24, fin) : decY;
  const bump = Math.max(ts > 0.95 ? 1 : 0, td > 0.95 ? 1 : 0);
  return (<>
    <div style={{opacity: dim}}><H at="tactics" color={C.violet}>Behind a name</H></div>
    <CodeFrame x={CX} y={CY} w={960} s={s} at="tactics" rows={rows} border={both > 0.5 ? rgba(C.green, 0.7) : C.line}
      hl={[{line: 4, c: C.green, p: both}, {line: 7, c: C.green, p: both}, {line: 1, c: C.gold, p: S.ease('name', 12) * (1 - S.ease('simp', 12))}]} />
    <Tick x={1000} y={g.line(4) + 2} at="both" d={20} s={36} />
    <Tick x={1000} y={g.line(7) + 2} at="both" d={26} s={36} />
    <div style={{position: 'absolute', inset: 0, opacity: S.ease('name', 14), transform: `rotate(${bump ? -1.2 : 0}deg)`, transformOrigin: `${KX}px ${KY + CH}px`}}>
      <NoteCard x={KX} y={KY} w={CW} h={CH} open={open} name="OnePlusOneIsTwo" inside="1 + 1 = 2" glow={both} />
    </div>
    <TagPill x={simpX} y={simpYY - 2} t="simp" o={S.on('both') ? both : ts > 0 ? 1 : 0} />
    <TagPill x={decX} y={decYY - 2} t="decide" o={S.on('both') ? both : td > 0 ? 1 : 0} />
    <div style={{opacity: dim}}>
      <Nope x={100} y={600} w={900} s={26} at={S.at('simp', 16)} out="unfold" msg={[SIMP_ERR]} />
      <Nope x={100} y={720} w={900} s={26} at={S.at('decide', 16)} out="unfold" msg={DEC_ERR.split('\n')} />
      {S.on('decide', 16) && !S.on('unfold', 8) ? <Illus x={1000 - 190} y={728} t="output trimmed" o={S.ease('decide', 12, 16) * (1 - S.ease('unfold', 8))} /> : null}
      {S.on('neither') ? <Lab x={1100} y={500} w={720} s={24} c={C.dim} wt={600} o={S.ease('neither', 12) * (1 - S.ease('abbrev', 10))}>the tactics read the name, not what's behind it</Lab> : null}
      {S.on('unfold') ? <Lab x={1100} y={500} w={720} s={24} c={C.green} wt={700} o={S.ease('unfold', 12)}>abbrev: unfolded wherever it's used</Lab> : null}
    </div>
    <Question at="q" y={880}>Change one word in the definition. Which word?</Question>
    <Ring x={1700} y={720} />
    {void after}
  </>);
};

// ------------------------------------------------------------------ S0502 Crashing needs a value
export const S0502: React.FC = () => {
  const S = useS();
  const s = 28;
  const g = leanGeom(100, 250, s);
  const head = 'def unsafeThird ';
  const ins = '[Inhabited α] ';
  const tail = UNSAFE.slice(head.length);
  const grow = S.ease('ask', 16);
  // the world: envelope, False cell, forgery
  const world = S.ease('crash', 14) * (1 - S.ease('ask', 14));
  const cell = S.ease('novals', 14);
  const slide = S.ease('falseP', 22);
  const ht = S.ease('fake', 14);
  const refuse = S.ease('fake', 12, 22);
  const shake = S.f < S.at('fake', 22) ? 0 : Math.sin((S.f - S.at('fake', 22)) * 1.6) * 8 * Math.max(0, 1 - (S.f - S.at('fake', 22)) / 16);
  const ex = lerp(lerp(150, 370, slide), 200, refuse), ey = 600;
  const FXX = 110, FXY = 540, FXW = 620, FXH = 260;
  const env = (o: number) => <svg width={FXW} height={FXH} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible'}}><Envelope x={ex - FXX} y={ey - FXY} w={320} /></svg>;
  const CELLX = 740, CELLY = 580;
  return (<>
    <H at={0} color={C.red}>Crashing needs a value</H>
    <CodeFrame x={100} y={250} w={1060} s={s} rows={[<span key="r">
      <Pt t={head} k="h" />
      <span style={{display: 'inline-block', verticalAlign: 'top', background: rgba(C.gold, 0.15 * grow), borderRadius: 6}}><Grow t={ins} p={grow} s={s} k="i" /></span>
      <Pt t={tail} k="t" />
    </span>]} hl={S.on('compiles') ? [{line: 1, c: C.green, p: S.ease('compiles', 12)}] : []} />
    <Tick x={1100} y={g.line(1) + 2} at="compiles" s={36} />
    {S.on('unsafe') ? <Lab x={g.col(UNSAFE.indexOf('xs[2]!'))} y={g.line(1) + g.lh + 22} s={22} c={C.gold} wt={700} o={S.ease('unsafe', 12) * (1 - S.ease('refuses', 10))}>bang: no evidence needed</Lab> : null}
    <Nope x={100} y={350} w={1060} s={26} at="refuses" out="ask" msg={INHAB_ERR.split('\n')} />
    {S.on('refuses') && !S.on('ask', 8) ? <Illus x={1160 - 190} y={358} t="output trimmed" o={S.ease('refuses', 12) * (1 - S.ease('ask', 8))} /> : null}
    {/* a crash is a value of its type: a forged one, if the type has none */}
    {world > 0 ? <div style={{position: 'absolute', inset: 0, opacity: world}}>
      <div style={{position: 'absolute', left: FXX, top: FXY, width: FXW, height: FXH, transform: `translateX(${shake * 0}px)`}}>{env(1 - ht)}</div>
      <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={[halftone({dotSize: 11, dotSpacing: 10, colorMode: 'source', invert: true})]}>
        <div style={{opacity: 0.0001}} />
        {env(ht)}
      </Fx>
      <Lab x={110} y={830} w={560} s={22} c={C.dim} wt={600} o={S.ease('crash', 12, 8) * (1 - S.ease('falseP', 10))}>a crash still stands for some value of its type</Lab>
      {S.on('fake') ? <Lab x={110} y={830} w={560} s={24} c={C.red} wt={700} o={S.ease('fake', 12, 8)}>fake evidence: a forgery, not a value</Lab> : null}
      {/* the empty False cell (from the table of connectives) */}
      {cell > 0 ? <div style={{position: 'absolute', left: CELLX + shake, top: CELLY, width: 340, opacity: cell, borderRadius: 14, border: `2.5px solid ${refuse > 0.3 ? C.red : C.line}`, background: '#14161c', padding: '14px 20px', boxSizing: 'border-box'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{fontFamily: MONO, fontSize: 30, color: C.teal}}>False</span>
          <span style={{width: 150, height: 52, borderRadius: 10, border: `2.5px dashed ${refuse > 0.3 ? C.red : rgba(C.slate, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 20, color: C.slate, fontWeight: 600}}>none</span>
        </div>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, marginTop: 10}}>a type with no values</div>
      </div> : null}
      {refuse > 0 ? <div style={{position: 'absolute', left: CELLX + 290, top: CELLY - 30, fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.red, transform: `scale(${refuse})`}}>✗</div> : null}
    </div> : null}
    {/* Lean's table of types known to have a value */}
    <InstanceTable x={1230} y={250} at="table" s={24}
      rows={[
        {id: 'nat', cls: 'Inhabited', args: ['Nat'], impl: '0'},
        {id: 'str', cls: 'Inhabited', args: ['String'], impl: '""'},
        {id: 'list', cls: 'Inhabited', args: ['(List α)'], impl: '[]'},
        {id: 'caller', cls: 'Inhabited', args: ['α'], impl: 'from the caller', implC: C.slate, at: S.at('ask', 14)},
        {id: 'alpha', cls: 'Inhabited', args: ['α'], miss: true, out: S.at('ask', 4)},
      ]}
      lookups={[{at: 'unknown', to: 'alpha', per: 6}]}
      needs={[{from: 'caller', to: {x: 1200, y: 640, label: 'whoever calls'}, at: S.at('ask', 30)}]} />
    {S.on('table') ? <Lab x={1250} y={500} w={580} s={22} c={C.dim} wt={600} o={S.ease('table', 12, 10) * (1 - S.ease('ask', 10))}>types known to have a value, and one of each</Lab> : null}
    {/* the fixed version runs */}
    <LeanCard x={100} y={520} w={1060} s={26} at="compiles" lines={[UNSAFE_FIX_CALL]} />
    <Info x={100} y={596} w={360} s={26} at="compiles" d={12} lines={[UNSAFE_FIX_OUT]} />
    {S.on('compiles') ? <Illus x={1160 - 170} y={528} t="for example" o={S.ease('compiles', 12)} /> : null}
    {void UNSAFE_FIX}
  </>);
};

// ------------------------------------------------------------------ S0503 One space too many
export const S0503: React.FC = () => {
  const S = useS();
  const s = 64, cw = s * 0.6;
  const X = 160, Y = 300;
  const pre = '#eval ', name = 'woodlandCritters', arg = SPACE.slice(SPACE.indexOf('['));
  const gap = S.ease('space', 14);
  const ap = S.ease('applied', 14);
  const drain = S.ease('type', 16);
  const nameC = ap > 0 ? (drain > 0 ? C.text : C.blue) : C.text;
  const nameX = X + pre.length * cw, argX = nameX + name.length * cw + gap * cw;
  return (<>
    <H at={0} color={C.blue}>One space too many</H>
    <div style={{position: 'absolute', left: X, top: Y, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', lineHeight: 1}}>
      <span>{paintLean(pre.trim(), 'p')}</span>
    </div>
    <div style={{position: 'absolute', left: nameX, top: Y, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', lineHeight: 1, color: interpolate(ap * (1 - drain), [0, 1], [0, 1]) > 0.5 ? C.blue : C.text,
      textShadow: ap * (1 - drain) > 0 ? `0 0 ${24 * ap * (1 - drain)}px ${rgba(C.blue, 0.6)}` : undefined}}>{name}</div>
    <div style={{position: 'absolute', left: argX, top: Y, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', lineHeight: 1}}>
      <span style={{color: ap > 0.5 ? C.gold : C.slate}}>{arg[0]}</span><span style={{color: C.gold}}>{arg.slice(1, -1)}</span><span style={{color: ap > 0.5 ? C.gold : C.slate}}>{arg.slice(-1)}</span>
    </div>
    {/* the gap, marked */}
    {gap > 0 ? <Svg><rect x={nameX + name.length * cw + 4} y={Y - 6} width={Math.max(0, gap * cw - 8)} height={s + 12} rx={6} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={2} strokeDasharray="5 6" opacity={gap * (1 - S.ease('expected', 12))} /></Svg> : null}
    {S.on('space') ? <Lab x={nameX + name.length * cw - 70} y={Y - 50} w={180} center s={22} c={C.gold} wt={700} o={gap * (1 - S.ease('applied', 10))}>a space</Lab> : null}
    {S.on('calling') ? <Lab x={nameX} y={Y + s + 24} s={24} c={C.blue} wt={700} o={S.ease('calling', 12) * (1 - drain)}>called as a function</Lab> : null}
    {S.on('type') ? <div style={{position: 'absolute', left: nameX, top: Y + s + 20, fontFamily: MONO, fontSize: 34, color: C.teal, opacity: drain}}>{fixW('List String', 'ls')}<span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginLeft: 20}}>not a function</span></div> : null}
    {S.on('arg') ? <Lab x={argX - 40} y={Y + s + 24} w={360} s={24} c={C.gold} wt={700} o={S.ease('arg', 12)}>its argument: a list holding 1</Lab> : null}
    <Nope x={100} y={520} w={1400} s={24} at="expected" msg={SPACE_ERR.split('\n').map(l => l || ' ')} />
    {void nameC}
  </>);
};
