// Strings and multiplication: showing a Pos; the newest instance wins; times (pause).
import React from 'react';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, useS, Svg, rgba, interpolate, CL, H, Ring} from '../kit';
import {LeanCard, Info, leanGeom} from '../lean';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {InstanceTable, IRow} from '../instances';
import {Rings, ringsSize, Ln, lerp, cl01, smooth, LIL, TEAL, GOLD, GREEN, SLATE} from '../world';
import {POS_TO_STRING, THERE_ARE_LONG, TO_NAT, THERE_ARE_7, SEVEN_OUT, MUL_POS, MUL_OUT} from '../code';
import {plusRows} from './c';

// ------------------------------------------------------------------ S0301 Showing a Pos
const PT = POS_TO_STRING.split('\n');
export const S0301: React.FC = () => {
  const S = useS();
  const CX = 120, CY = 300, CS = 26;
  const lines = PT.map((t, i) => ({t, at: i < 5 ? S.at('reveal', i * 6) : S.at('use', (i - 5) * 6)}));
  const br = S.on('wraps') ? 2 * smooth(S.lin('wraps', 30, 8)) : 0;
  // the long output runs off the right edge; the frame follows it and comes back
  const OUT = THERE_ARE_LONG, OS = 40;
  const typed = S.on('over') ? Math.round(OUT.length * cl01((S.f - S.at('over')) / 26)) : 0;
  const pan = S.on('over') ? interpolate(S.f, [S.at('over', 6), S.at('over', 30), S.at('over', 36), S.at('over', 56)], [0, 1, 1, 0], {...CL, easing: (t: number) => t * t * (3 - 2 * t)}) : 0;
  const PANX = 330;
  const where = S.ease('interp', 12), pr = S.ease('print', 12);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${-pan * PANX}px)`}}>
      <H at="another" color={GOLD}>Showing a Pos</H>
      {/* where ToString is used */}
      <div style={{position: 'absolute', left: 120, top: 228, display: 'flex', gap: 28, alignItems: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>
        <span style={{opacity: S.ease('another', 12, 6)}}><span style={{color: LIL, fontFamily: MONO}}>ToString</span> decides how a value is shown:</span>
        <span style={{opacity: where, transform: `translateY(${(1 - where) * 14}px)`, fontFamily: MONO, color: C.text, border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 10, padding: '2px 12px'}}>{'s!"… {x} …"'}</span>
        <span style={{opacity: pr, transform: `translateY(${(1 - pr) * 14}px)`, fontFamily: MONO, color: C.text, border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 10, padding: '2px 12px'}}><span style={{color: C.blue}}>IO.println</span> x</span>
      </div>
      <LeanCard x={CX} y={CY} w={960} s={CS} at="reveal" lines={lines}
        hl={[{at: 'top', a: 1, b: 1, c: GOLD, until: 'wraps'}, {at: 'wraps', a: 2, b: 2, c: LIL, until: 'use'}, {at: 'use', a: 7, b: 8, c: LIL, until: 'over'}]}
        marks={[{at: 'top', line: 1, a: 15, b: 29, c: GOLD}]} />
      {/* the nested rings, drawn as text: each inner ring gains brackets */}
      {S.on('wraps') ? <div style={{position: 'absolute', inset: 0, opacity: S.ease('wraps', 12)}}>
        <Rings x={1200} y={420} n={3} brackets={br} s={24} pad={22} />
        <Lab x={1200} y={530} s={24} c={C.dim}>outermost: no brackets (at the top)</Lab>
        <div style={{position: 'absolute', left: 1200, top: 576, fontFamily: MONO, fontSize: 24, color: GOLD, opacity: cl01(br - 1)}}>Pos.succ (Pos.succ (Pos.succ Pos.one))</div>
        <Illus x={1200} y={624} t="illustration" />
      </div> : null}
      {/* the output: one long line */}
      {S.on('over') ? <div style={{position: 'absolute', left: 120, top: 760}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: TEAL, marginBottom: 8}}>Lean says</div>
        <div style={{fontFamily: MONO, fontSize: OS, color: GOLD, whiteSpace: 'pre', borderTop: `2px solid ${rgba(TEAL, 0.6)}`, borderBottom: `2px solid ${rgba(TEAL, 0.6)}`, padding: '10px 0'}}>{OUT.slice(0, typed)}<span style={{opacity: typed < OUT.length ? 0.8 : 0, background: C.text}}> </span></div>
      </div> : null}
      {S.on('over') ? <Lab x={120} y={920} s={30} c={C.text} o={S.ease('over', 12, 40)}>informative, but overwhelming</Lab> : null}
    </div>
  );
};

// ------------------------------------------------------------------ S0302 The newest instance wins
const TN = TO_NAT.split('\n');
export const S0302: React.FC = () => {
  const S = useS();
  const CX = 120, CY = 260, CS = 28;
  const g = leanGeom(CX, CY, CS);
  const at = [S.at('tonat'), S.at('tonat', 6), S.at('tonat', 12), S.at('second'), S.at('second'), S.at('second', 6), S.at('seven'), S.at('seven'), S.at('eval')];
  const lines = TN.map((t, i) => ({t, at: at[i]}));
  const tAmt = S.ease('recent', 24);
  const rows: IRow[] = [
    ...plusRows(),
    {id: 'ap', cls: 'Add', args: ['Pos'], impl: 'Pos.plus'},
    {id: 'ts1', cls: 'ToString', args: ['Pos'], impl: 'posToString', at: 6, fx: tAmt > 0.01 ? [tint({color: '#9aa3b5', amount: 0.6 * tAmt})] : undefined, lit: [{at: 'more', until: 'recent', c: GOLD}]},
    {id: 'ts2', cls: 'ToString', args: ['Pos'], impl: 'via toNat', at: S.at('second', 12), lit: [{at: 'more', until: S.at('recent', 8), c: GOLD}]},
  ];
  const ev = S.ease('every', 14);
  return (<>
    <H at="every" color={GOLD}>The newest instance wins</H>
    <LeanCard x={CX} y={CY} w={660} s={CS} at={at[0]} lines={lines} hl={[{at: 'second', a: 5, b: 6, c: LIL, until: 'seven'}]} />
    <InstanceTable x={1180} y={250} s={26} w={620} rows={rows} lookups={[{at: S.at('recent', 12), to: 'ts2', per: 8, hold: 30}]} />
    {S.on('recent', 20) ? <Lab x={1180} y={560} s={26} c={C.dim} o={S.ease('recent', 12, 20)}>the older row stays, but isn't chosen</Lab> : null}
    <Info x={820} y={g.line(8) - 22} w={330} s={28} at={S.at('seven', 10)} lines={[THERE_ARE_7]} />
    <Info x={820} y={g.line(8) + 92} w={200} s={28} at={S.at('eval', 10)} lines={[SEVEN_OUT]} />
    {/* every Pos has a matching Nat */}
    {ev > 0 ? <div style={{position: 'absolute', inset: 0, opacity: ev}}>
      {[0, 1, 2].map(n => {
        const x = 1180 + [0, 180, 380][n], y = 720;
        return <React.Fragment key={n}>
          <Rings x={x} y={y} n={n} s={20} pad={12} />
          <Lab x={x} w={ringsSize(n, 20, 12).w} center y={y + 50} s={30} c={GOLD} mono>{n + 1}</Lab>
        </React.Fragment>;
      })}
      <Illus x={1180} y={860} t="illustration" />
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Times (pause)
const MP = MUL_POS.split('\n');
export const S0303: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const CX = 120, CY = 300, CS = 28;
  const g = leanGeom(CX, CY, CS);
  const lines = MP.map((t, i) => ({t, at: i < 6 ? S.at('inst', i * 5) : S.at('now', (i - 6) * 6)}));
  const rows: IRow[] = [
    ...plusRows(),
    {id: 'ap', cls: 'Add', args: ['Pos'], impl: 'Pos.plus'},
    {id: 'ts2', cls: 'ToString', args: ['Pos'], impl: 'via toNat'},
    {id: 'mp', cls: 'Mul', args: ['Pos'], impl: 'Pos.mul', at: S.at('inst', 24)},
  ];
  const res = [{k: 'a', t: '7', l: 8}, {k: 'b', t: '49', l: 9}, {k: 'c', t: '14', l: 10}];
  const shorthand = S.ease('times', 14);
  return (<>
    <div style={{opacity: dim}}><H at="mul" color={GOLD}>Times</H></div>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      {shorthand > 0 ? <div style={{position: 'absolute', left: 120, top: 228, opacity: shorthand, fontFamily: MONO, fontSize: 32, color: C.text, whiteSpace: 'pre'}}>
        x <span style={{color: GOLD}}>*</span> y   <span style={{fontFamily: FONT, color: C.dim, fontSize: 28}}>is shorthand for</span>   <span style={{color: C.blue}}>HMul.hMul</span> x y
      </div> : null}
      <InstanceTable x={1180} y={250} s={26} w={620} rows={rows} />
    </div>
    <LeanCard x={CX} y={CY} w={900} s={CS} at="inst" lines={lines} />
    <Question at="now" x={120} y={780} w={900}>Seven times one, seven times seven, two times seven: what does Lean print?</Question>
    <Ring x={1500} y={780} />
    {res.map(r => S.on(r.k) ? <div key={r.k} style={{position: 'absolute', left: g.col(36), top: g.line(r.l) + 2, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: GOLD, transform: `translateX(${(1 - S.ease(r.k, 10)) * 20}px)`, opacity: S.ease(r.k, 8)}}>{'↦ '}{r.t}</div> : null)}
    <Info x={120} y={770} w={360} s={30} at="each" lines={[MUL_OUT]} />
  </>);
};
