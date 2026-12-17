// Chapter 1, erasing: 2-1 (same holes), 3-1 (three stations), 4-1 (keyed out), 5-1 (one call per row).
import React from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {gridlines} from '@remotion/effects/gridlines';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, PL} from '../pat';
import {Roll, Head, Tick, Verdict, Box, FOO, FOO2, H_ORIG, H2, F2, G2, mix, clamp01, INK} from '../war';

// ---------------------------------------------------------------- 2-1 · same holes
export const S0101: React.FC = () => {
  const S = useS();
  const rev = S.ease('rolls', 30);
  const hx = mix(900, 1520, S.lin('syntactic', 70, 10));
  const read = S.on('syntactic', 10) && hx > 1200;
  return (
    <>
      <Title at="code">Erase, then compare</Title>
      <Src x={100} y={200} w={720} s={28} title="erasure.rs · the original" lines={FOO} at="code" hl={[{at: 'attr', a: 1, b: 1, c: C.gold}]} />
      <Src x={100} y={440} w={720} s={28} title="erasure.rs · the verified copy" lines={FOO2} at="code" d={8} hl={[{at: 'attr', a: 1, b: 1, c: C.gold}]} />
      <Note x={100} y={690} at="code" d={12}>tests/should_succeed/specification/erasure.rs</Note>
      {S.on('rolls') ? (
        <>
          <Roll x={900} y={230} w={600} reveal={rev} holes={[{x: 300, label: 'x', hot: read ? 1 : 0}]} />
          <Roll x={900} y={470} w={600} reveal={rev} holes={[{x: 300, label: 'x', hot: read ? 1 : 0}]} paint={[{x: 400, w: 130}]} />
          <In at="rolls" d={20} x={1300} y={588} from="fade"><div style={{fontFamily: MONO, fontSize: 19, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>Ghost&lt;Int&gt;</div></In>
        </>
      ) : null}
      {S.on('syntactic') ? <Head x={hx} y={210} h={390} o={1 - S.lin('cap', 10)} /> : null}
      {read ? (
        <>
          <In at="syntactic" d={46} x={1530} y={255} from="pop"><Tick size={56} /></In>
          <In at="syntactic" d={46} x={1530} y={495} from="pop"><Tick size={56} /></In>
        </>
      ) : null}
      <Cap at="cap" y={790} s={34}>compared as written, not as computed</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 3-1 · three stations
const STATIONS: [string, string][] = [['erase', 'erase'], ['replace', 'replace'], ['normalize', 'normalize']];
const ERASED: [string, string][] = [['Ghost', C.teal], ['Snapshot', C.teal], ['ghost!', C.teal], ['snapshot!', C.teal], ['proof_assert!', C.teal], ['#[requires]', C.violet], ['#[ensures]', C.violet], ['#[invariant]', C.violet]];
const PTR: [string, string][] = [['Perm::as_ref(ptr)', '&*ptr'], ['Perm::as_mut(ptr)', '&mut *ptr'], ['Perm::from_ref(r)', 'r as *const T'], ['Perm::from_mut(r)', 'r as *mut T']];
export const S0102: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="stations">Three passes</Title>
      <In at="stations" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 100, top: 262, width: 1720, height: 6, borderRadius: 3, background: C.line}} />
      </In>
      {STATIONS.map(([k, t], i) => {
        const lit = S.on(k) ? S.lin(k, 10) : 0;
        const c = [C.teal, C.gold, C.blue][i];
        return (
          <In key={k} at="stations" d={i * 6} x={220 + i * 560} y={200} from="up">
            <div style={{width: 360, height: 124, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${lit ? c : C.line}`, background: lit ? rgba(c, 0.12 + 0.08 * lit) : C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: lit ? C.text : C.dim}}>
              {i + 1} · {t}
            </div>
          </In>
        );
      })}
      {/* erase: what it removes */}
      {ERASED.map(([t, c], i) => (
        <In key={t} at="erase" d={6 + i * 4} x={210 + (i % 2) * 230} y={360 + Math.floor(i / 2) * 56} from="pop">
          <Box c={c} s={21} mono>{t}</Box>
        </In>
      ))}
      {/* replace: a hole with its tag */}
      <In at="replace" x={780} y={360} from="up">
        <div style={{position: 'relative', width: 360, height: 220}}>
          <Roll x={0} y={0} w={360} h={100} holes={[{x: 180, label: 'f2'}]} />
          <div style={{position: 'absolute', left: 190, top: 96, width: 3, height: 36, background: C.gold}} />
          <div style={{position: 'absolute', left: 150, top: 132}}><Box c={C.gold} s={24} mono>→ f</Box></div>
        </div>
      </In>
      <In at="normalize" x={1340} y={380} w={360} from="fade"><T s={28} w={600} c={C.dim} center>in a moment</T></In>
      {/* the pointer rules */}
      {PTR.map(([a, b], i) => (
        <In key={a} at="ptr" d={i * 8} x={220} y={640 + i * 58} from="left">
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>
            <div style={{width: 360, color: C.teal}}>{a}</div><div style={{color: C.dim}}>→</div><div>{b}</div>
          </div>
        </In>
      ))}
      <Note x={220} y={880} at="ptr" d={36}>pointer-permission functions: fixed erasures</Note>
      {/* trusted: around the reader */}
      <In at="trusted" x={1300} y={720} from="fade">
        <div style={{position: 'relative', width: 520, height: 220, color: C.text}}>
          <Roll x={40} y={100} w={440} h={90} holes={[{x: 120, label: 'f'}, {x: 320, label: 'g'}]} />
          <div style={{position: 'absolute', left: 50, top: 66}}><Box c={C.orange} s={20} mono>#[trusted]</Box></div>
          <div style={{position: 'absolute', left: 170, top: -40, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.orange, whiteSpace: 'nowrap'}}>skips the check</div>
        </div>
      </In>
      <Svg>
        <Arrow x1={1350} y1={780} x2={1770} y2={780} bend={-110} at="trusted" d={10} color={C.orange} w={4} dur={22} />
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · keyed out
const blankAt = (lines: PL[], idx: number[]) => lines.map((l, i) => (idx.includes(i) ? {t: ''} : l));
const H2_E1: PL[] = [{t: '#[erasure(h)]'}, {t: 'fn h2(x: A) {'}, {t: '    let (y, _) = f2(x);'}, {t: '    g2(y, _)'}, {t: '}'}];
const H2_E2: PL[] = [{t: '#[erasure(h)]'}, {t: 'fn h2(x: A) {'}, {t: '    let y = f(x);'}, {t: '    g(y)'}, {t: '}'}];
export const S0103: React.FC = () => {
  const S = useS();
  const k1 = S.lin('step1', 16);          // key teal
  const k2 = S.lin('step1', 16, 18);      // then lilac
  const keyed = S.on('step1', 40);         // keying done: show the compact result
  const s2 = S.on('step2');
  const flip = S.on('step2', 12);
  const PX = 100, PY = 190, PW = 820, RY = 640;
  const roll = (full: boolean, x = 0, y = 0) => (
    <Roll x={x} y={y} w={1100} holes={[{x: 230, label: flip ? 'f' : 'f2', hot: s2 && !flip ? 1 : 0, c: flip ? '#9a6a00' : undefined}, {x: 820, label: flip ? 'g' : 'g2', hot: s2 && !flip ? 1 : 0, c: flip ? '#9a6a00' : undefined}]}
      paint={full ? [{x: 300, w: 70}, {x: 430, w: 230}, {x: 870, w: 70}] : []} pencil={full ? [{x: 24, t: 'requires(...)  ensures(...)'}] : []} />
  );
  return (
    <>
      <Title at="code">Step by step: erase, then replace</Title>
      <Src x={1000} y={200} w={820} s={22} title="f2" lines={F2} at="code" d={10} hl={[{at: 'step2', a: 1, b: 1, c: C.gold}]} />
      <Src x={1000} y={360} w={820} s={22} title="g2" lines={G2} at="code" d={16} hl={[{at: 'step2', a: 1, b: 1, c: C.gold}]} />
      {!keyed ? (
        <>
          {/* underlay: what is left once the colours are keyed out */}
          {S.on('step1') ? <Src x={PX} y={PY} w={PW} s={26} title="h2" lines={blankAt(H2, [1, 2, 5])} static_ /> : null}
          {S.on('step1') ? roll(false, PX, RY) : null}
          {/* overlay: the full verified function, keyed teal then lilac */}
          <Fx x={80} y={170} w={1160} h={600} effects={S.on('step1') ? [colorKey({keyColor: C.teal, similarity: 0.02 + 0.34 * k1, smoothness: 0.06, spillSuppression: 0}), ...(k2 > 0.01 ? [colorKey({keyColor: C.violet, similarity: 0.02 + 0.34 * k2, smoothness: 0.06, spillSuppression: 0})] : [])] : []}>
            <Src x={PX - 80} y={PY - 170} w={PW} s={26} title="h2" lines={H2} at="code" />
            {S.on('code', 10) ? roll(true, PX - 80, RY - 170) : null}
          </Fx>
        </>
      ) : (
        <>
          <Src x={PX} y={PY} w={PW} s={26} title="h2" lines={flip ? H2_E2 : H2_E1} static_ hl={[{at: 'step2', a: 3, b: 4, c: C.gold}]} />
          {roll(false, PX, RY)}
        </>
      )}
      <In at="step1" d={44} x={100} y={800} w={1100} from="up" out="step2"><T s={28} w={700} c={C.teal}>step 1 · contracts, ghost block and ghost halves erased</T></In>
      <In at="step2" d={14} x={100} y={800} w={1100} from="up"><T s={28} w={700} c={C.gold}>step 2 · each call replaced by its own erasure</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 5-1 · one call per row
export const S0104: React.FC = () => {
  const S = useS();
  const unf = S.ease('rows', 24, 8);
  const gl = S.on('rows') ? S.lin('rows', 14) * (1 - S.lin('match', 16, 40)) : 0;
  const slide = S.ease('match', 26);
  const GX = 760, GY = 200, GW = 1060, GH = 300;
  return (
    <>
      <Title at="nested">Step by step: A-normal form</Title>
      <Src x={100} y={200} w={560} s={28} title="h, the original" lines={H_ORIG} at="nested" />
      <In at="nested" d={8} x={100} y={420} from="fade"><div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 12px'}}><span style={{letterSpacing: 2}}>CORRECTED</span> · <span style={{fontFamily: MONO, color: C.text}}>g(f(x))</span></div></In>
      {/* nested boxes */}
      <In at="nested" d={14} x={100} y={490} from="up" dim="rows">
        <div style={{display: 'inline-flex', alignItems: 'center', padding: '14px 18px', borderRadius: 16, border: `3px solid ${C.blue}`, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>
          g(<div style={{display: 'inline-flex', alignItems: 'center', padding: '10px 14px', margin: '0 6px', borderRadius: 12, border: `3px solid ${C.gold}`}}>f(<span style={{margin: '0 6px'}}>x</span>)</div>)
        </div>
      </In>
      {/* the grid: one call per row */}
      {S.on('rows') ? (
        <Fx x={GX} y={GY} w={GW} h={GH} effects={gl > 0.01 ? [gridlines({gridSize: 50, lineWidth: 2, lineColor: rgba(C.slate, 0.55 * gl), backgroundColor: 'transparent'})] : []}>
          <div style={{position: 'absolute', left: 0, top: 0, width: GW, height: GH, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, color: C.text}} />
          <div style={{position: 'absolute', left: 60, top: 70, opacity: unf, transform: `translateY(${(1 - unf) * 40}px)`, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>let y = <span style={{color: C.gold}}>f(x)</span>;</div>
          <div style={{position: 'absolute', left: 60, top: 170, opacity: S.ease('rows', 24, 22), fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}><span style={{color: C.blue}}>g(y)</span></div>
          <div style={{position: 'absolute', left: 620, top: 82, opacity: unf, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>row 1</div>
          <div style={{position: 'absolute', left: 620, top: 182, opacity: S.ease('rows', 24, 22), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>row 2</div>
        </Fx>
      ) : null}
      {/* h's roll, and h2's beside it */}
      {S.on('rows') ? <Roll x={GX} y={560} w={760} reveal={S.ease('rows', 30, 30)} holes={[{x: 220, label: 'f', hot: S.on('match', 30) ? 1 : 0}, {x: 520, label: 'g', hot: S.on('match', 36) ? 1 : 0}]} /> : null}
      {S.on('match') ? <Roll x={mix(1920, GX, slide)} y={740} w={760} holes={[{x: 220, label: 'f', hot: S.on('match', 30) ? 1 : 0}, {x: 520, label: 'g', hot: S.on('match', 36) ? 1 : 0}]} /> : null}
      <In at="rows" d={30} x={GX - 10} y={530} from="fade"><T s={20} w={700} c={C.dim}>h</T></In>
      <In at="match" d={20} x={GX - 10} y={710} from="fade"><T s={20} w={700} c={C.dim}>h2, erased and replaced</T></In>
      <In at="match" d={46} x={1560} y={700} from="pop"><Verdict ok text="identical" s={30} /></In>
      <Cap at="rows" d={40} x={100} y={940} w={600} s={26} c={C.dim} out="match">nesting doesn't count; order does</Cap>
    </>
  );
};
void clamp01; void INK; void Head;
