// Chapters 4–5: 9-1 (four ways to name), 10-1 (erases to nothing), 11-1 (it plays).
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Note, Cap, PL} from '../pat';
import {Roll, Piano, Box, PRIVATE, IS_SOME, ERASE, NEST_F, NEST_G, BORROW, CONJURE, PAPER, mix, clamp01} from '../war';

const SIMPLE: PL[] = [{t: '#[erasure(f)]'}, {t: 'fn g(x: usize, i: Ghost<Int>) { /* ... */ }'}];

// ---------------------------------------------------------------- 9-1 · four ways to name
export const S0401: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="path">Naming the target</Title>
      <Src x={100} y={180} w={700} s={20} title="1 · a path" lines={SIMPLE} at="path" />
      <Src x={860} y={180} w={960} s={20} title="2 · private, and the full path" lines={PRIVATE} at="private" />
      <In at="private" d={14} x={990} y={298} from="fade"><Box c={C.orange} s={18}>private</Box></In>
      <Src x={100} y={360} w={820} s={20} title="3 · bare, inside extern_spec! · creusot-std/src/std/option.rs" lines={IS_SOME} at="extern" hl={[{at: 'extern', a: 5, b: 5, c: C.gold}]} />
      <In at="extern" d={16} x={560} y={622} from="fade"><T s={24} w={700} c={C.gold}>= the same function</T></In>
      <Src x={1100} y={360} w={720} s={18} title="4 · erase!, from a distance · macros.rs" lines={ERASE} at="erase" />
      <In at="erase" d={8} x={100} y={720} from="up">
        <div style={{padding: '10px 18px', borderRadius: 10, border: `2px dashed ${C.slate}`, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text}}>fn spec::Queue::&lt;T&gt;::new</div>
      </In>
      <Svg>
        <Arrow x1={1180} y1={500} x2={470} y2={740} bend={-160} at="erase" d={14} color={C.slate} w={4} dash dur={24} />
      </Svg>
      <In at="erase" d={30} x={560} y={680} from="fade"><T s={22} w={700} c={C.dim}>declared from a distance</T></In>
      {/* nested functions */}
      <Src x={1100} y={600} w={330} s={18} title="f" lines={NEST_F} at="nested" hl={[{at: 'nested', a: 2, b: 2, c: C.gold}]} />
      <Src x={1470} y={600} w={350} s={18} title="g" lines={NEST_G} at="nested" d={6} hl={[{at: 'nested', a: 3, b: 3, c: C.gold}]} />
      <In at="nested" d={20} x={1100} y={800} w={720} from="fade"><T s={24} w={700} c={C.gold} center>inner functions: matched by name</T></In>
      <Note x={100} y={940} at="path" d={10}>1, 2 and 4: from creusot-std/src/macros.rs</Note>
    </>
  );
};

// ---------------------------------------------------------------- 10-1 · erases to nothing
export const S0402: React.FC = () => {
  const S = useS();
  const p = S.on('dissolve', 10) ? S.lin('dissolve', 50, 10) : 0;   // the dissolve sweeps across the hole
  const gone = S.on('dissolve', 64);
  const close = S.ease('dissolve', 20, 66);
  const RX = 1000, RY = 260, RW = 820;
  const holes = [{x: 140, label: 'a()'}, {x: gone ? mix(410, 410, close) : 410, label: 'x.borrow()', o: gone ? 0 : 1}, {x: gone ? mix(680, 410, close) : 680, label: 'b()'}];
  return (
    <>
      <Title at="code">Erases to nothing</Title>
      <Src x={100} y={190} w={820} s={22} title="creusot-std/src/ghost.rs · Ghost::borrow" lines={BORROW} at="code" hl={[{at: 'code', a: 3, b: 3, c: C.gold}]} />
      <In at="code" d={12} x={100} y={560} from="fade"><T s={22} w={700} c={C.dim}>a method on <span style={{fontFamily: MONO, color: C.text}}>Ghost</span></T></In>
      {/* the roll, with the borrow call between two others */}
      <In at="code" d={20} x={0} y={0} from="fade">
        <Roll x={RX} y={RY} w={RW} holes={gone ? holes.filter(h => h.o !== 0) : holes.map(h => ({...h, o: h.label === 'x.borrow()' ? 0 : 1}))} />
      </In>
      {/* the dissolving hole, drawn on its own patch of paper so the halftone stays on it */}
      {!gone && S.on('code', 20) ? (
        <Fx x={RX + 300} y={RY} w={220} h={108} effects={p > 0.01 ? [halftoneLinearGradient({firstStopDotSize: 0, secondStopDotSize: 12, firstStopPosition: [mix(-0.5, 1.1, p), 0.5], secondStopPosition: [mix(-0.1, 1.5, p), 0.5], gridSize: 10, colorMode: 'source'} as any)] : []}>
          <div style={{position: 'absolute', left: 80, top: 37, width: 60, height: 30, borderRadius: 15, background: '#0d0f13', color: C.text}} />
          <div style={{position: 'absolute', left: 0, top: 71, width: 220, textAlign: 'center', fontFamily: MONO, fontSize: 19, fontWeight: 800, color: '#2b2620'}}>x.borrow()</div>
        </Fx>
      ) : null}
      <In at="code" d={26} x={RX} y={RY + 130} from="fade"><div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', display: 'inline-block'}}>for example</div></In>
      <In at="dissolve" d={70} x={RX} y={RY + 190} w={RW} from="up"><T s={28} w={700} c={C.gold}>#[erasure(_)]: the call is dropped</T></In>
      {/* conjure */}
      <Src x={1000} y={620} w={820} s={20} title="ghost.rs · Ghost::conjure" lines={CONJURE} at="conjure" hl={[{at: 'conjure', a: 4, b: 4, c: C.violet}]} />
      <In at="conjure" d={20} x={100} y={680} w={820} from="left"><T s={30} w={700} c={C.violet}>never callable in proved code</T></In>
      <In at="conjure" d={30} x={100} y={740} w={820} from="left"><T s={24} w={600} c={C.dim}>trusted: there's nothing to compare</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 11-1 · it plays
const RECAP: [string, string][] = [
  ['attach', '#[erasure(f)] on the verified function'],
  ['erase', 'ghosts, snapshots, assertions, contracts'],
  ['replace', 'every call by its own erasure'],
  ['compare', 'in A-normal form, so order counts'],
  ['across crates', 'two builds, _creusot_erasure, --erasure-check'],
  ['naming', 'private · bare in extern_spec! · erase! · _'],
];
export const S0501: React.FC = () => {
  const S = useS();
  const merge = S.ease('recap', 30, 20);
  const feed = S.on('line') ? S.lin('line', 70, 10) : 0;
  const titleO = S.lin('title', 16);
  // the roll moves left into the piano, so its holes play in order: f, then g
  const press: number[] = [];
  if (feed > 0.45 && feed < 0.62) press.push(4);
  if (feed > 0.88) press.push(9);
  const rx = 900 - 700 * feed;
  return (
    <>
      {RECAP.map(([k, v], i) => (
        <In key={k} at="recap" d={i * 16} x={100} y={150 + i * 64} w={1500} from="left">
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20, whiteSpace: 'nowrap'}}>
            <div style={{width: 220, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.gold}}>{k}</div>
            <T s={i >= 4 ? 24 : 26} w={600} mono={i >= 4}>{v}</T>
          </div>
        </In>
      ))}
      {/* the two rolls from 1-1 slide together into one, and feed into the piano */}
      <In at="recap" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 720, top: 0, width: 1200, height: 1080, overflow: 'hidden', color: C.text}}>
          <Roll x={rx - 720} y={mix(560, 650, merge)} w={600} holes={[{x: 150, label: 'f'}, {x: 450, label: 'g'}]} />
          {merge < 1 ? <Roll x={rx - 720} y={mix(760, 650, merge)} w={600} holes={[{x: 150, label: 'f'}, {x: 450, label: 'g'}]} o={1 - merge} /> : null}
        </div>
      </In>
      <In at="recap" d={10} x={500} y={580} from="fade"><Piano x={0} y={0} s={1.1} press={press} /></In>
      <Cap at="line" y={880} s={34}>A proof is about the code it saw. The erasure check makes sure that code is the code you ship.</Cap>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: rgba(C.bg, 0.75 * titleO), color: C.text}}>
          <div style={{position: 'absolute', left: 460, top: 380, width: 1000, opacity: titleO, padding: '30px 44px', boxSizing: 'border-box', borderRadius: 24, background: rgba(C.bg, 0.95), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
            <T s={84} w={800} lh={1.02} center>What Actually Runs</T>
            <T s={30} w={600} c={C.dim} center style={{marginTop: 12}}>The erasure check in Creusot</T>
          </div>
        </div>
      ) : null}
    </>
  );
};
