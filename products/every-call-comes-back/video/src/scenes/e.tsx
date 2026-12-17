// Chapters 6–7: 9-1 (filling in the type, pause), 10-1 (wrapped dependencies), 11-1 (back to the hand).
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {burlap} from '@remotion/effects/burlap';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring, Arrow} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Tag, paint} from '../pat';
import {Throw, Hand, BoomGlyph, Err, clamp01, mix} from '../ecc';

// ---------------------------------------------------------------- 9-1 · filling in the type
export const S0601: React.FC = () => {
  const S = useS();
  const clear = S.lin('ans', 24);
  const block = mix(26, 1, clear);
  const label = clear > 0.5 ? '<i32 as Tr>::f' : '<T as Tr>::f';
  return (
    <>
      <Title at="g">Recursion through traits</Title>
      <Src x={100} y={210} w={760} s={26} title="g" at="g"
        lines={[{t: 'trait Tr {'}, {t: '    fn f();'}, {t: '}'}, {t: 'fn g<T: Tr>() {'}, {t: '    <T as Tr>::f();'}, {t: '}'}]} hl={[{at: 'g', a: 5, b: 5, c: C.gold}]} />
      <Src x={100} y={520} w={760} s={26} at="impl" lines={[{t: 'impl Tr for i32 {'}, {t: '    fn f() {'}, {t: '        g::<i32>();'}, {t: '    }'}, {t: '}'}]} hl={[{at: 'impl', a: 3, b: 3, c: C.gold}]} />
      <In at="g" d={10} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 1080, top: 260, width: 300, height: 90, borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>g::&lt;T&gt;</div>
        <Fx x={1440} y={250} w={420} h={110} effects={block > 1.5 ? [pixelate({blockSize: Math.round(block)})] : []}>
          <div style={{position: 'absolute', inset: 10, borderRadius: 16, border: `3px solid ${clear > 0.5 ? C.red : C.slate}`, background: rgba(clear > 0.5 ? C.red : C.slate, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{label}</div>
        </Fx>
        <Svg><Arrow x1={1384} y1={305} x2={1446} y2={305} at="g" d={14} color={C.text} w={4} /></Svg>
        <div style={{position: 'absolute', left: 1440, top: 370, width: 420, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, opacity: 1 - clear}}>which f? not known yet</div>
      </In>
      {S.on('ans') ? (
        <Svg>
          <Arrow x1={1640} y1={362} x2={1240} y2={360} at="ans" d={20} color={C.red} w={5} bend={-110} />
        </Svg>
      ) : null}
      <Ring x={1650} y={560} />
      <In at="q" x={1000} y={470} w={560} from="fade" out="ans"><T s={34} w={700}>Is that accepted?</T></In>
      <Err x={960} y={520} w={900} at="ans" d={20} s={19} file="tests/should_fail/terminates/complicated_traits_recursion.rs · the same shape"
        lines={['error: Mutually recursive functions: when calling', '       `<i32 as Foo>::foo`...', 'note: `<i32 as Foo>::foo` uses the impl `<i32 as Foo>`', '      via the call to `bar`...']} />
    </>
  );
};

// ---------------------------------------------------------------- 10-1 · wrapped dependencies
export const S0602: React.FC = () => {
  const S = useS();
  const wrapP = S.lin('crates', 20, 20);
  const methods = ['Tr::a', 'Tr::b', 'Tr::c'];
  return (
    <>
      <Title at="crates">What Creusot can't see</Title>
      <In at="crates" x={100} y={210} w={700} from="left">
        <div style={{borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.08), padding: 22, color: C.text}}>
          <T s={28} w={700} c={C.blue}>your crate</T>
          <div style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.6, marginTop: 10, whiteSpace: 'pre'}}>{['impl Tr for i32 { … }', 'fn main() { … }'].map((l, i) => <div key={i}>{paint(l, i)}</div>)}</div>
          <T s={22} w={600} c={C.dim} style={{marginTop: 8}}>bodies visible: checked</T>
        </div>
      </In>
      <In at="crates" d={8} x={1000} y={210} w={820} from="right">
        <div style={{position: 'relative', borderRadius: 18, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.08), padding: 22, color: C.text}}>
          <T s={28} w={700} c={C.slate}>dependency</T>
          <div style={{fontFamily: MONO, fontSize: 22, marginTop: 10}}>{paint('fn g<T: Tr>()', 'g')}</div>
          <div style={{position: "relative", height: 120}}><Fx w={760} h={120} effects={wrapP > 0.01 ? [burlap({amount: 0.85 * wrapP, size: 6, roughness: 0.7, seed: 3, color: '#3b2a17'})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: wrapP > 0.01 ? `rgba(166,124,74,${0.85 * wrapP})` : 'transparent'}} />
            <div style={{position: 'absolute', left: 18, top: 14, fontFamily: MONO, fontSize: 22, lineHeight: 1.5, color: C.text, opacity: 1 - wrapP, whiteSpace: 'pre'}}>{'{\n    // body\n}'}</div>
          </Fx></div>
          <T s={22} w={600} c={C.dim} style={{marginTop: 8}}>bodies wrapped: assumed checked there</T>
        </div>
      </In>
      {S.on('worst') ? (
        <>
          <Svg>
            {methods.map((m, i) => <Arrow key={i} x1={1240} y1={505} x2={1180 + i * 230} y2={615} at="worst" d={i * 6} color={C.gold} w={4} />)}
          </Svg>
          {methods.map((m, i) => <In key={i} at="worst" d={i * 6 + 8} x={1110 + i * 230} y={625} w={180} from="fade"><div style={{fontFamily: MONO, fontSize: 24, color: C.gold, textAlign: 'center'}}>{m}</div></In>)}
          <In at="worst" d={30} x={1000} y={685} w={820} from="fade"><T s={26} w={700} c={C.gold} center>assume the worst: it might call every method</T></In>
        </>
      ) : null}
      <Src x={100} y={500} w={760} s={24} title="an impl method" at="bounds"
        lines={[{t: 'impl Tr for i32 {'}, {t: '    fn f(self) -> Self'}, {t: '    where i32: Tr', c: rgba(C.dim, 0.55)}, {t: '    { self.f() }'}, {t: '}'}]} />
      <In at="bounds" d={16} x={100} y={760} w={900} from="fade"><T s={26} w={700} c={C.dim}>checked with the trait's own bounds: the extra where doesn't count</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 11-1 · back to the hand
export const S0701: React.FC = () => {
  const S = useS();
  const rows = [
    ['logic and ghost code', 'must terminate'],
    ['ordinary code', '"if it returns" by default; "it returns" with check(terminates)'],
    ['a variant', 'a value that can’t shrink forever'],
    ['forbidden', 'mutual recursion; types and traits that refer to themselves the wrong way'],
  ];
  const tl = S.lin('title', 14);
  return (
    <>
      <In at="card" x={100} y={170} w={1100} from="left">
        <div style={{borderRadius: 18, background: rgba(C.panel, 0.9), border: `2px solid ${C.line}`, padding: '18px 26px', color: C.text, opacity: 1 - 0.75 * tl}}>
          {rows.map(([a, b], i) => (
            <div key={i} style={{display: 'flex', gap: 18, padding: '12px 0', borderTop: i ? `1px solid ${C.line}` : undefined, opacity: i === 0 || S.on('rows', (i - 1) * 8) ? 1 : 0}}>
              <div style={{width: 280, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.gold}}>{a}</div>
              <div style={{flex: 1, fontFamily: FONT, fontSize: 26, fontWeight: 500}}>{b}</div>
            </div>
          ))}
        </div>
      </In>
      <Svg>
        {['logic', 'ghost', 'checked', 'variant'].map((l, i) => S.on('throws', i * 10) ? (
          <g key={l} opacity={1 - 0.75 * tl}>
            <Hand x={1320} y={260 + i * 150} label={l} c={C.blue} s={0.8} />
            <Throw hx={1320} hy={260 + i * 150} L={380} h={50} p={S.lin('throws', 40, i * 10)} kind="returns" s={0.65} />
          </g>
        ) : null)}
        {S.on('card') ? <g opacity={0.35 * (1 - tl)}><BoomGlyph x={1800} y={170} rot={30} s={0.8} /><text x={1800} y={225} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={20}>falso</text></g> : null}
      </Svg>
      <In at="title" x={260} y={380} w={1400} from="up">
        <div style={{padding: '30px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={96} w={800} lh={1.02} center>Every Call Comes Back</T>
          <T s={32} w={600} c={C.dim} center style={{marginTop: 12}}>Termination in Creusot</T>
        </div>
      </In>
    </>
  );
};
