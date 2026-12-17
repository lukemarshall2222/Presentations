// Chapter 2, matching: 6-1 (out of order, pause), 7-1 (the hidden reference, pause).
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Note, PL, ly} from '../pat';
import {Roll, Head, Tick, Verdict, Err, ADD, ADD2, QUUX_BAD, P, P2, TEST_FOO, TEST_FOO2, QUUX2_OK, FROM_BOX, mix} from '../war';

// ---------------------------------------------------------------- 6-1 · out of order
export const S0201: React.FC = () => {
  const S = useS();
  const hx = mix(780, 1220, S.lin('add', 60, 30));
  const bad = S.on('add', 30) && hx > 1080;
  const inv = bad ? S.lin('add', 8, 72) * (1 - S.lin('quux', 10)) : 0;
  const R1 = 200, R2 = 380, RX = 780;
  const rollA = (dx = 0, dy = 0) => <Roll x={dx} y={dy} w={460} holes={[{x: 120, label: 'x'}, {x: 320, label: 'y', c: bad ? '#b02a2a' : undefined}]} />;
  const rollB = (dx = 0, dy = 0) => <Roll x={dx} y={dy} w={460} holes={[{x: 120, label: 'x'}, {x: 320, label: 'x', c: bad ? '#b02a2a' : undefined}]} />;
  return (
    <>
      <Title at="add">When the bodies don't match</Title>
      {/* part 1: add / add2, and a target with no body */}
      <Src x={100} y={190} w={640} s={22} title="bad_erasure.rs · add" lines={ADD} at="add" out="code" />
      <Src x={100} y={360} w={640} s={22} title="bad_erasure.rs · add2" lines={ADD2} at="add" d={6} out="code" />
      {S.on('add') && !S.on('code') ? (
        <>
          <Fx x={RX - 10} y={R1 - 10} w={480} h={130} effects={inv > 0.01 ? [invert({amount: inv})] : []}>{rollA(10, 10)}</Fx>
          <Fx x={RX - 10} y={R2 - 10} w={480} h={130} effects={inv > 0.01 ? [invert({amount: inv})] : []}>{rollB(10, 10)}</Fx>
          <Head x={hx} y={R1 - 16} h={310} o={1 - S.lin('quux', 10)} />
        </>
      ) : null}
      <In at="add" d={74} x={1270} y={R1 + 30} from="left" out="code"><T s={26} w={700} c={C.dim}>erased expression</T></In>
      <In at="add" d={80} x={1270} y={R2 + 30} from="left" out="code"><T s={26} w={700} c={C.red}>#[erasure] expression</T></In>
      <Err x={780} y={530} w={1040} s={22} lines={['error: failed #[erasure] check for add2']} at="add" d={84} out="code" />
      <Src x={100} y={610} w={640} s={20} title="bad_erasure.rs · quux2" lines={QUUX_BAD} at="quux" out="code" hl={[{at: 'quux', a: 2, b: 2, c: C.red}]} />
      <Err x={780} y={680} w={1040} s={22} lines={['error: #[erasure] target must have a body']} file="tests/should_fail/bad_erasure.rs · .stderr" at="quux" d={14} out="code" />
      {/* part 2: the pause beat */}
      <Src x={100} y={200} w={780} s={28} title="bad_erasure.rs · p" lines={P} at="code" d={10} />
      <Src x={100} y={430} w={780} s={28} title="bad_erasure.rs · p2" lines={P2} at="code" d={16} hl={[{at: 'ans', a: 1, b: 1, c: C.gold}]} />
      <In at="q" x={980} y={210} w={840} from="fade" out="ans"><T s={36} w={700}>Same struct, fields in the other order. Does <span style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>#[erasure(p)]</span> pass?</T></In>
      <Ring x={1400} y={520} />
      <OrderRows />
      <Err x={980} y={780} w={840} s={22} lines={['error: failed #[erasure] check for p2', {t: '   #[erasure] side (mismatched value)', c: C.red}]} file="tests/should_fail/bad_erasure.stderr" at="ans" d={60} />
    </>
  );
};

/** The answer: both bodies one call per row, with rose threads crossing between them. */
const OrderRows: React.FC = () => {
  const S = useS();
  if (!S.on('ans')) return null;
  const rowsP = ['a ← q()', 'b ← q()'], rowsP2 = ['b ← q()', 'a ← q()'];
  const X1 = 980, X2 = 1440, Y = 250;
  const row = (t: string, x: number, y: number, at: number) => (
    <In key={t + x} at="ans" d={at} x={x} y={y} from="up">
      <div style={{width: 340, padding: '12px 18px', boxSizing: 'border-box', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{t}</div>
    </In>
  );
  const thr = S.ease('ans', 20, 36);
  return (
    <>
      <In at="ans" x={X1} y={Y - 52} from="fade"><T s={26} w={800} c={C.dim}>p</T></In>
      <In at="ans" x={X2} y={Y - 52} from="fade"><T s={26} w={800} c={C.dim}>p2</T></In>
      {rowsP.map((t, i) => row(t, X1, Y + i * 110, 6 + i * 8))}
      {rowsP2.map((t, i) => row(t, X2, Y + i * 110, 14 + i * 8))}
      {[0, 1].map(i => <In key={i} at="ans" d={6 + i * 8} x={X1 - 60} y={Y + 14 + i * 110} from="fade"><T s={26} w={800} c={C.dim}>{i + 1}.</T></In>)}
      <Svg>
        {thr > 0 ? (
          <g opacity={thr} stroke={C.red} strokeWidth={4} fill="none">
            <path d={`M${X1 + 340} ${Y + 32} L${X1 + 340 + 100 * thr} ${Y + 32 + 110 * thr}`} />
            <path d={`M${X1 + 340} ${Y + 142} L${X1 + 340 + 100 * thr} ${Y + 142 - 110 * thr}`} />
          </g>
        ) : null}
      </Svg>
      <In at="ans" d={44} x={X1} y={Y + 240} w={800} from="up"><T s={28} w={700} c={C.text}>If <span style={{fontFamily: MONO}}>q</span> returns different values, the structs differ. <span style={{color: C.red}}>Order of evaluation counts.</span></T></In>
    </>
  );
};

// ---------------------------------------------------------------- 7-1 · the hidden reference
const GI = FROM_BOX[2].t.indexOf('Ghost<Perm');
const swap = (lines: PL[], i: number, t: string): PL[] => lines.map((l, k) => (k === i ? {t} : l));
export const S0202: React.FC = () => {
  const S = useS();
  const s = 19;
  const amp = S.on('ans', 8);              // the & slides in
  const rw = S.on('ans', 30);              // both sides rewritten
  const tfLines = rw ? swap(TEST_FOO, 7, '    <i32 as Quux>::quux(&p.0);') : TEST_FOO;
  const tf2Lines = rw ? swap(swap(TEST_FOO2, 3, '    let b = foo(a);'), 8, '    <i32 as Quux>::quux(&p.0);') : TEST_FOO2;
  const LX = 100, RX = 1000, Y = 180, W = 860;
  // outline boxes on the lines that differ (test_foo: lines 3 and 8; test_foo2: 4 and 9, 1-based)
  const mark = (x: number, i: number, c: string) => (
    <div key={x + '-' + i} style={{position: 'absolute', left: x + 6, top: Y + ly(s, i) - 2, width: W - 12, height: s * 1.5 + 4, boxSizing: 'border-box', borderRadius: 6, border: `2.5px solid ${c}`, background: rgba(c, 0.08)}} />
  );
  const mc = rw ? C.green : C.gold;
  return (
    <>
      <Title at="code">A method call, matched</Title>
      <Src x={LX} y={Y} w={W} s={s} title="erasure.rs · test_foo" lines={tfLines} at="code" />
      <Src x={RX} y={Y} w={W} s={s} title="erasure.rs · test_foo2" lines={tf2Lines} at="code" d={6} />
      {S.on('code', 20) ? <>{mark(LX, 2, mc)}{mark(LX, 7, mc)}{mark(RX, 3, mc)}{mark(RX, 8, mc)}</> : null}
      {/* the inserted reference */}
      {amp && !rw ? (
        <div style={{position: 'absolute', left: LX + s * 1.15 + 4 * s * 0.6 - 18, top: Y + ly(s, 7) - 6 + (1 - S.ease('ans', 12, 8)) * -40, opacity: S.ease('ans', 12, 8), fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.gold}}>&amp;</div>
      ) : null}
      {rw ? [2, 7].map(i => <div key={i} style={{position: 'absolute', left: LX + W + 8, top: Y + ly(s, i) - 4, color: C.text}}><Tick size={34} /></div>) : null}
      <Src x={RX} y={600} w={W} s={s} title="erasure.rs · quux2" lines={QUUX2_OK} at="code" d={14} out="box" hl={[{at: 'ans', a: 1, b: 1, c: C.gold, until: 'box'}]} />
      <In at="q" x={LX} y={590} w={860} from="fade" out="ans"><T s={34} w={700}>Does <span style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>#[erasure(test_foo)]</span> pass?</T></In>
      <Ring x={460} y={760} />
      <In at="ans" d={34} x={LX} y={600} w={860} from="up">
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, color: C.text}}>
          <T s={26} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.teal}}>y</span> erased · <span style={{fontFamily: MONO}}>quux2</span> → its target · <span style={{fontFamily: MONO}}>foo2</span> → <span style={{fontFamily: MONO}}>foo</span></T>
          <T s={26} w={600} c={C.dim}><span style={{fontFamily: MONO}}>p.0.quux()</span> is <span style={{fontFamily: MONO}}>&lt;i32 as Quux&gt;::quux(&amp;p.0)</span></T>
          <Verdict ok text="the lines match: it passes" s={28} />
        </div>
      </In>
      <Note x={LX} y={940} at="code" d={10}>tests/should_succeed/specification/erasure.rs</Note>
      {/* a real use */}
      <Src x={RX} y={620} w={W} s={s} title="creusot-std/src/std/ptr.rs · Perm::from_box" lines={FROM_BOX} at="box" from="up">
        <div style={{position: 'absolute', left: s * 1.15 + GI * s * 0.6, top: ly(s, 2) + s * 1.3, width: 'Ghost<Perm<*const T>>'.length * s * 0.6, height: 3, background: C.teal}} />
      </Src>
      <In at="box" d={16} x={RX} y={840} w={W} from="fade"><T s={24} w={700} c={C.teal}>the ghost half of the pair erases; what's left is Box::into_raw</T></In>
    </>
  );
};
void FONT; void Head;
