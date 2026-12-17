// Chapter 1, where it lives: slides 2-1 (five pins) and 2-2 (the clamp).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Src, geo, ly, paint, Note, Title, Cap, Strand, Pearl, clamp01, mix} from '../pl';

// a small file with Pearlite in all five places (invented; checked by reading: the invariant holds on entry
// because len > 0, the loop exits with i + 1 == len, so the assertion and the ensures follow)
const FILE = [
  '#[requires(v@.len() > 0)]',
  '#[ensures(result@ < v@.len())]',
  'fn last_index(v: &Vec<u32>) -> usize {',
  '    let start = snapshot!(v@.len());',
  '    let mut i = 0;',
  '    #[invariant(i@ < v@.len())]',
  '    #[variant(v@.len() - i@)]',
  '    while i + 1 < v.len() { i += 1; }',
  '    proof_assert!(i@ + 1 == *start);',
  '    i',
  '}',
  '',
  '#[logic]',
  'fn half(n: Int) -> Int { n / 2 }',
];
// pin groups: cue, lines (0-based), label
const PINS: [string, number[], string][] = [
  ['p1', [0, 1], 'contracts'],
  ['p2', [5, 6], 'loop invariants and variants'],
  ['p3', [8], 'proof_assert!'],
  ['p4', [3], 'snapshot!'],
  ['p5', [13], 'a logic function\'s body'],
];
const FX = 140, FY = 200, FW = 1040, FS = 25;

// ---------------------------------------------------------------- 2-1 · five pins
export const S0101: React.FC = () => {
  const S = useS();
  const g = geo(FS, true);
  const lit = (i: number) => PINS.reduce((a, [k, ls]) => (ls.includes(i) && S.on(k) ? Math.max(a, S.lin(k, 10)) : a), 0);
  return (
    <>
      <Title at="file">Where Pearlite lives</Title>
      <Src x={FX} y={FY} w={FW} s={FS} title="last_index.rs · for example" at="file" lines={FILE.map((t, i) => ({t, c: undefined}))}>
        {FILE.map((_, i) => {
          const p = lit(i);
          // the rest of the file stays grey; pinned lines lift in lilac
          return <div key={i} style={{position: 'absolute', left: 0, top: ly(FS, i), width: '100%', height: g.lh, background: p > 0 ? rgba(C.violet, 0.16 * p) : rgba('#111318', S.on('p1') ? 0.45 : 0), borderLeft: p > 0 ? `5px solid ${rgba(C.violet, p)}` : undefined, pointerEvents: 'none'}} />;
        })}
      </Src>
      {PINS.map(([k, ls, label], j) => {
        if (!S.on(k)) return null;
        const yMid = FY + ly(FS, ls[0]) + (g.lh * ls.length) / 2;
        const push = S.sp(k, 0, {damping: 12, stiffness: 140});
        const px = FX + FW - 34, py = yMid - 20 * (1 - push) - 6;
        return (
          <React.Fragment key={k}>
            <Svg><line x1={px} y1={py} x2={px - 26} y2={py + 26} stroke={'#c9ced8'} strokeWidth={3} strokeLinecap="round" opacity={push} /></Svg>
            <Pearl x={px} y={py} r={13} o={Math.min(1, push * 1.5)} />
            <In at={k} d={4} x={FX + FW + 40} y={yMid - 22} w={600} from="left">
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <div style={{width: 34, height: 3, background: rgba(C.violet, 0.8)}} />
                <T s={32} w={700} c={C.text} style={{whiteSpace: 'nowrap'}}>{label.endsWith('!') ? <span style={{fontFamily: MONO, color: C.violet, fontSize: 30}}>{label}</span> : label}</T>
              </div>
            </In>
          </React.Fragment>
        );
      })}
      <Strand n={0} />
    </>
  );
};

// ---------------------------------------------------------------- 2-2 · the clamp
const LS = 23;
const ATTR = [
  '#[requires(forall<i: Int> 0 <= i && i < s@.len()',
  '           ==> s@[i]@ < 100)]',
  'fn check(s: &[u32]) { /* ... */ }',
];
const LOGIC_A = ['#[logic]', 'fn all_small(s: Seq<u32>) -> bool {', ' ', ' ', '}'];
const L3 = 'forall<i: Int> 0 <= i && i < s.len()';
const L4 = '    ==> s[i]@ < 100';
export const S0102: React.FC = () => {
  const S = useS();
  const g = geo(LS, true);
  const RX = 1000, RY = 250, RW = 820;
  const cl = S.ease('clamp', 22);
  // the jaws: "pearlite! {" slides in from the left, "}" from the right
  const shift = 12 * g.cw * cl; // the expression moves over to make room
  const x0 = RX + g.padL + 4 * g.cw;
  const y3 = RY + ly(LS, 2), y4 = RY + ly(LS, 3);
  const exprC = cl > 0.9 ? 1 : 0;
  const bad = S.on('body') && cl < 0.05;
  return (
    <>
      <Title at="attr">Two ways to write it</Title>
      <Src x={100} y={RY} w={820} s={LS} title="an attribute · for example" at="attr" lines={ATTR.map((t, i) => ({t, spec: i < 2}))} />
      <In at="attr" d={8} x={100} y={RY + 200} w={820} from="fade"><T s={28} w={700} c={C.violet}>full syntax, for free</T></In>
      <Src x={RX} y={RY} w={RW} s={LS} title="a logic function · for example" at="body" lines={LOGIC_A.map(t => ({t}))}>
        <div style={{position: 'absolute', left: g.padL + 4 * g.cw + shift, top: ly(LS, 2), fontFamily: MONO, fontSize: LS, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.text}}>{paint(L3, 'a')}</div>
        <div style={{position: 'absolute', left: g.padL + 4 * g.cw + shift, top: ly(LS, 3), fontFamily: MONO, fontSize: LS, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.text}}>{paint(L4, 'b')}</div>
        {bad ? <svg style={{position: 'absolute', left: g.padL + 4 * g.cw, top: ly(LS, 2) + g.lh - 8, overflow: 'visible'}} width={L3.length * g.cw} height={8}>
          <path d={`M0,4 ${Array.from({length: Math.ceil(L3.length * g.cw / 8)}, (_, q) => `Q${q * 8 + 2},${q % 2 ? 8 : 0} ${q * 8 + 4},4 T${q * 8 + 8},4`).join(' ')}`} fill="none" stroke={C.red} strokeWidth={2.5} opacity={S.lin('body', 8, 6)} />
        </svg> : null}
        {cl > 0 ? <>
          <div style={{position: 'absolute', left: mix(-200, g.padL + 4 * g.cw, cl), top: ly(LS, 2), fontFamily: MONO, fontSize: LS, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.violet, fontWeight: 800, opacity: cl}}>{'pearlite! {'}</div>
          <div style={{position: 'absolute', left: mix(RW + 60, g.padL + (4 + 12 + L4.length + 1) * g.cw, cl), top: ly(LS, 3), fontFamily: MONO, fontSize: LS, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.violet, fontWeight: 800, opacity: cl}}>{'}'}</div>
          <div style={{position: 'absolute', left: 0, top: ly(LS, 2), width: 6, height: g.lh * 2, background: rgba(C.violet, exprC)}} />
        </> : null}
      </Src>
      <In at="body" d={14} x={RX} y={RY + 260} w={RW} from="fade" out="clamp"><T s={26} w={700} c={C.red}>plain Rust can't parse forall</T></In>
      <In at="clamp" d={20} x={RX} y={RY + 260} w={RW} from="fade"><T s={26} w={700} c={C.violet}>wrapped in pearlite!, it can</T></In>
      <Cap at="erased" y={760}>none of it ends up in the compiled program</Cap>
      <Strand n={0} />
    </>
  );
};
