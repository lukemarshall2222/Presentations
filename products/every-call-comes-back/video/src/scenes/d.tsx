// Chapter 5, types and traits: 7-1 (a type that looks into itself, pause), 7-2 (positive positions),
// 8-1 (two disguises).
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Tag, ly} from '../pat';
import {Err, errH, clamp01, mix} from '../ecc';

const Box: React.FC<{x: number; y: number; w: number; h: number; c?: string; label?: string; s?: number; children?: React.ReactNode}> = ({x, y, w, h, c = C.green, label, s = 28, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.1), boxSizing: 'border-box', color: C.text}}>
    {label ? <div style={{position: 'absolute', left: 12, top: 6, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c}}>{label}</div> : null}
    {children}
  </div>
);

// ---------------------------------------------------------------- 7-1 · a type that looks into itself
export const S0501: React.FC = () => {
  const S = useS();
  const m = S.ease('mirror', 30);
  const rose = S.on('mirror') ? S.lin('mirror', 20, 30) : 0;
  const lc = rose > 0.5 ? C.red : C.gold;
  return (
    <>
      <Title at="peano">Types that refer to themselves</Title>
      <Src x={100} y={200} w={760} s={26} title="Peano" at="peano" lines={[{t: 'pub enum Peano {'}, {t: '    Zero,'}, {t: '    Suc(Box<Peano>),'}, {t: '}'}]} />
      <In at="peano" d={10} x={0} y={0} from="fade">
        {[0, 1, 2].map(i => <Box key={i} x={100 + i * 170} y={440} w={150} h={80} label={i < 2 ? 'Suc' : 'Zero'} />)}
        <Svg>{[0, 1].map(i => <Arrow key={i} x1={250 + i * 170} y1={480} x2={268 + i * 170} y2={480} at="peano" d={14} color={C.green} w={4} />)}</Svg>
        <div style={{position: 'absolute', left: 100, top: 535, width: 700, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.green}}>each successor holds a smaller Peano</div>
      </In>
      <Src x={1000} y={200} w={820} s={26} title="L" at="L" lines={[{t: 'pub struct L(Mapping<L, bool>);', c: rose > 0.5 ? C.red : undefined}]} />
      {S.on('L') ? (
        <In at="L" d={8} x={0} y={0} from="fade">
          <Fx x={1000} y={330} w={820} h={340} effects={m > 0.01 ? [mirror({direction: 'horizontal', position: mix(1, 0.5, m)})] : []}>
            <Box x={20} y={20} w={380} h={300} c={lc} label="L" s={40}>
              <Box x={60} y={70} w={290} h={200} c={lc} label="Mapping<L, bool>" s={22}>
                <div style={{position: 'absolute', left: 20, top: 60, fontFamily: MONO, fontSize: 22, color: C.dim}}>input:</div>
                <Box x={20} y={92} w={110} h={80} c={lc} label="L" s={30} />
                <div style={{position: 'absolute', left: 150, top: 118, fontFamily: MONO, fontSize: 28, color: C.text}}>→ bool</div>
              </Box>
            </Box>
          </Fx>
          <div style={{position: 'absolute', left: 1000, top: 680, width: 820, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>an L holds a function whose input is another L</div>
        </In>
      ) : null}
      <Ring x={760} y={760} />
      <In at="q" x={100} y={640} w={800} from="fade" out="ans"><T s={34} w={700}>Does Creusot accept the type L?</T></In>
      <Err x={100} y={640} w={860} at="ans" s={20} file="tests/should_fail/recursive_types/omega.rs · the same type, named Bad"
        lines={['error: Illegal recursive type', ' 4 | pub struct Bad(Mapping<Bad, bool>);', '   Recursive occurrence of Bad under opaque type', '   `creusot_std::logic::Mapping`']} />
    </>
  );
};

// ---------------------------------------------------------------- 7-2 · positive positions
export const S0502: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="map">Only as contents</Title>
      <In at="map" x={100} y={230} w={900} from="fade">
        <div style={{position: 'relative', height: 220}}>
          <Box x={0} y={40} w={200} h={110} c={C.slate} label="A" s={44} />
          <Box x={460} y={40} w={200} h={110} c={C.green} label="B" s={44} />
          <svg width={700} height={220} style={{position: 'absolute', left: 0, top: 0}}><path d="M 214 95 L 440 95" stroke={C.text} strokeWidth={5} /><polygon points="446,95 426,84 426,106" fill={C.text} /></svg>
          <div style={{position: 'absolute', left: 230, top: 40, fontFamily: MONO, fontSize: 26, color: C.dim}}>Mapping&lt;A, B&gt;</div>
          <div style={{position: 'absolute', left: 0, top: 168, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.red}}>input: L can't go here</div>
          <div style={{position: 'absolute', left: 460, top: 168, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.green}}>result: positive</div>
        </div>
      </In>
      <Tag label="#[trusted(positive(B))]" x={560} y={222} at="map" d={16} s={20} c={C.green} />
      <Note x={100} y={460} at="map" d={20}>creusot-std/src/logic/mapping.rs</Note>
      <Src x={100} y={540} w={1060} s={26} title="List · corrected" at="list"
        lines={[{t: 'pub enum List<T>(T, Option<Box<List<T>>>);', c: rgba(C.red, 0.9)}, {t: 'pub struct List<T>(T, Option<Box<List<T>>>);'}]} />
      {S.on('list') ? (
        <>
          <div style={{position: 'absolute', left: 100 + 26 * 1.15, top: 540 + ly(26, 0) + 19, width: 26 * 0.6 * 44, height: 3, background: C.red, opacity: S.lin('list', 10, 8)}} />
          <In at="list" d={14} x={1190} y={600} w={640} from="fade"><T s={28} w={700} c={C.green}>accepted: Option holds its contents directly</T></In>
          <In at="list" d={6} x={1190} y={556} w={640} from="fade"><T s={22} w={600} c={C.red}>an enum can't use tuple syntax</T></In>
        </>
      ) : null}
      <Tag label="#[trusted(positive(T))]" x={100} y={720} at="trust" s={24} c={C.orange} />
      <In at="trust" d={10} x={520} y={724} w={900} from="fade"><T s={28} w={700} c={C.orange}>a promise, not a check</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 8-1 · two disguises
export const S0503: React.FC = () => {
  const S = useS();
  const TW = [
    {t: 'pub trait Tr<T>: Sized {'}, {t: '    #[logic]'}, {t: '    #[ensures(false)]', spec: true}, {t: '    fn f(&self, x: &T)'}, {t: '    where'}, {t: '        Self: Tr<Self>;'}, {t: '}'},
  ];
  const VI = [
    {t: 'pub trait P { type A; }'}, {t: 'pub struct S<T: P<A: P>>(pub T::A);'}, {t: 'pub struct Bad(Box<S<Sneaky>>);'}, {t: 'impl P for Sneaky {'}, {t: '    type A = Bad;'}, {t: '}'},
  ];
  const s = 22, y1 = 210;
  return (
    <>
      <Title at="two">Two more disguises</Title>
      <Src x={100} y={y1} w={800} s={s} title="tests/should_fail/terminates/trait_where.rs (excerpt)" at="trait" lines={TW} hl={[{at: 'trait', a: 6, b: 6, c: C.red}]} />
      {S.on('trait') ? (
        <Svg>
          <Arrow x1={100 + 22 * 1.15 + 22 * 0.6 * 23 + 8} y1={y1 + ly(s, 5) + 16} x2={100 + 22 * 1.15 + 22 * 0.6 * 24 + 8} y2={y1 + ly(s, 0) + 26} at="trait" d={12} color={C.red} w={4} bend={180} />
        </Svg>
      ) : null}
      <Err x={100} y={y1 + 330} w={800} at="trait" d={20} s={20} lines={['error: Illegal recursive trait', 'note: `Tr` is a bound of `Tr::f`']} />
      <Src x={1000} y={y1} w={820} s={s} title="tests/should_fail/recursive_types/via_impls.rs (excerpt)" at="assoc" lines={VI} hl={[{at: 'assoc', a: 5, b: 5, c: C.red}]} />
      <Err x={1000} y={y1 + 330} w={820} at="assoc" d={20} s={20} lines={['error: Illegal recursive associated type', 'note: `Bad` occurs in the definition of', '      `<Sneaky as P>::A`']} />
      <Cap at="assoc" d={50} y={760} s={28} c={C.dim}>both would let a proof of false slip in</Cap>
    </>
  );
};
