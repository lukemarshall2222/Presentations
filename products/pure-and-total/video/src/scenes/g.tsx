// Chapter 6, laws: slides 11-1 (pause) and 11-2 (a law follows); chapter 7, close: slide 12-1 (the tags).
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Tag, geo, ly, panelH, paint, WASH, mix, clamp01} from '../pat';

const TRAIT_LEMMA = [{t: 'trait Commutative: Sized {'}, {t: '    #[logic]'}, {t: '    fn op(self, other: Self) -> Self;'}, {t: ''}, {t: '    #[logic]'}, {t: '    #[ensures(self.op(other) == other.op(self))]', spec: true}, {t: '    fn commutative(self, other: Self);'}, {t: '}'}];
const TRAIT_LAW = TRAIT_LEMMA.map((l, i) => i === 4 ? {t: '    #[logic(law)]'} : l);
const FOO0 = (fixed: boolean) => [{t: '#[logic]'}, {t: 'fn foo<T: Commutative>(x: T, y: T) {'}, {t: '    let z = x.op(y);'},
  {t: fixed ? '    let _ = x.commutative(y);' : '    // let _ = x.commutative(y);'},
  {t: '    proof_assert!(z == y.op(x)); // does not work without uncommenting the above line'}, {t: '}'}];
const FOO1 = [{t: '#[logic]'}, {t: 'fn foo<T: Commutative>(x: T, y: T) {'}, {t: '    let z = x.op(y);'}, {t: '    proof_assert!(z == y.op(x)); // Works!'}, {t: '}'}];

// ---------------------------------------------------------------- 11-1 · pause
export const S0601: React.FC = () => {
  const S = useS();
  const fixed = S.on('fix');
  return (
    <>
      <Title at="q">Does the assertion prove?</Title>
      <Src x={100} y={210} w={900} s={20} wash title="Commutative" at="q" lines={TRAIT_LEMMA} />
      <Src x={100} y={530} w={1460} s={22} wash title="foo" at="q" d={8} lines={FOO0(fixed)}
        hl={[{at: 'ans', a: 5, b: 5, c: C.red, until: 'fix'}, {at: 'fix', a: 4, b: 5, c: C.green}]} />
      <Ring x={1660} y={330} />
      <Cap at="ans" d={6} y={830} x={100} w={1460} c={C.red} s={30}>not on its own: the lemma must be called first</Cap>
      <Cap at="fix" d={8} y={890} x={100} w={1460} c={C.green} s={30}>with the call, it proves</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 11-2 · a law follows
/** An `op` chip laid exactly over an occurrence in a code panel, casting a long shadow. */
const OpShadow: React.FC<{px: number; py: number; s: number; line: number; col: number; len: number; p: number; title?: boolean}> = ({px, py, s, line, col, len, p, title = true}) => {
  const g = geo(s, title);
  const x = px + g.padL + col * g.cw, y = py + ly(s, line, title);
  const W = 260, H = 160;
  return (
    <Fx x={x - 6} y={y} w={W} h={H} effects={p > 0.01 ? [longShadows({length: 48 * p, angle: 30, color: '#b39dff', opacity: 0.32 * p})] : []}>
      <div style={{position: 'absolute', left: 6, top: 0, fontFamily: MONO, fontSize: s, lineHeight: `${g.lh}px`, fontWeight: 800, color: C.violet, whiteSpace: 'pre'}}>{'op'.padEnd(len, ' ').slice(0, len)}</div>
    </Fx>
  );
};

export const S0602: React.FC = () => {
  const S = useS();
  const p = S.ease('shadow', 26);
  const TX = 100, TY = 200, TS = 20, FX = 100, FY = 520, FS = 22;
  const rules = [
    {t: 'no generic parameters of its own', src: 'error: Laws cannot have additional generic parameters or trait constraints', f: 'tests/should_fail/bad_law.rs'},
    {t: 'an impl may repeat law, or leave it off', src: 'impl: #[logic(open, law)] fn reflexive(…)', f: 'tests/should_succeed/traits/18_trait_laws.rs'},
    {t: "an impl can't add a law", src: 'error: Method `lo` should not be a `#[logic(law)]`, as specified by the trait declaration', f: 'tests/should_fail/bug/400.rs'},
  ];
  return (
    <>
      <Title at="tag">Laws</Title>
      <Src x={TX} y={TY} w={900} s={TS} wash title="Commutative" at="tag" lines={TRAIT_LAW} hl={[{at: 'tag', a: 5, b: 5, c: C.violet}]} />
      <Tag label="law" x={TX + 900 - 120} y={TY - 18} at="tag" d={10} s={22} />
      <Src x={FX} y={FY} w={900} s={FS} wash title="foo" at="tag" d={8} lines={FOO1} hl={[{at: 'shadow', a: 4, b: 4, c: C.green}]} />
      {/* wherever op is used, the law follows as a long shadow */}
      {S.on('shadow') ? (
        <>
          <OpShadow px={TX} py={TY} s={TS} line={2} col={7} len={2} p={p} />
          <OpShadow px={FX} py={FY} s={FS} line={2} col={14} len={2} p={p} />
          <OpShadow px={FX} py={FY} s={FS} line={3} col={25} len={2} p={p} />
        </>
      ) : null}
      <In at="shadow" d={20} x={FX} y={FY + panelH(FS, FOO1.length, true) + 18} w={900} from="fade"><T s={28} w={700} c={C.violet}>every use of op brings op(a, b) == op(b, a) along</T></In>
      {rules.map((r, i) => (
        <In key={i} at="rules" d={i * 22} x={1060} y={220 + i * 220} w={780} from="left">
          <T s={32} w={800}>{r.t}</T>
          <div style={{marginTop: 10, fontFamily: MONO, fontSize: 19, color: i === 1 ? C.dim : C.red, lineHeight: 1.4}}>{r.src}</div>
          <div style={{marginTop: 6, fontFamily: MONO, fontSize: 17, color: C.dim}}>{r.f}</div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- 12-1 · the tags
const ROWS = [
  {tag: '', mean: 'body visible in its module'},
  {tag: 'open', mean: 'body visible further'},
  {tag: 'opaque', mean: 'body visible to no one, except to prove its own contract'},
  {tag: 'prophetic', mean: 'may read ^; not from snapshots'},
  {tag: 'law', mean: 'a trait lemma that loads itself'},
];
export const S0701: React.FC = () => {
  const S = useS();
  const close = S.on('close');
  const dimT = S.lin('close', 16);
  return (
    <>
      <div style={{opacity: 1 - 0.75 * dimT}}>
        <In at="tags" x={100} y={140} from="fade"><T s={40} w={800}>The modifiers</T></In>
        {ROWS.map((r, i) => (
          <React.Fragment key={i}>
            <Tag label={r.tag} x={120} y={230 + i * 92} at="tags" d={i * 12} s={26} />
            <In at="tags" d={i * 12 + 6} x={420} y={236 + i * 92} w={1000} from="fade"><T s={32} w={600}>{r.mean}</T></In>
          </React.Fragment>
        ))}
        {['sealed', 'inline', 'indirect'].map((t, i) => (
          <Tag key={t} label={t} x={120 + i * 260} y={720} at="more" d={i * 8} s={24} c={C.slate} o={0.75} />
        ))}
        <In at="more" d={20} x={120} y={790} from="fade"><T s={28} w={600} c={C.dim}>three more, for special cases</T></In>
      </div>
      {close ? (
        <In at="close" d={10} x={360} y={330} w={1200} from="up">
          <div style={{padding: '34px 46px', borderRadius: 26, background: `${WASH}, ${rgba(C.bg, 0.94)}`, border: `3px solid ${rgba(C.violet, 0.8)}`, width: 'fit-content', margin: '0 auto'}}>
            <T s={104} w={800} lh={1.02}>Pure and Total</T>
            <T s={36} w={600} c={C.dim} style={{marginTop: 14}}>{paint('#[logic] fn all_ones(s: Seq<i32>) -> bool', 'c')}</T>
          </div>
        </In>
      ) : null}
    </>
  );
};
