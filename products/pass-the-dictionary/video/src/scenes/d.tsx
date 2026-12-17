// Chapters 5 and 6: Subclasses; Open ends (S0501–S0603).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, interpolate, CL} from '../kit';
import {DATA, TC, Slot, MiniCard, HsLine, Hs, Ctx, Illus, Lab, lerp, clamp01, charW} from '../motifs';
import {SlotLine} from './c';

const SERIF = 'Georgia, "Times New Roman", serif';

// ================================================================ S0501 Num a subclass of Eq
export const S0501: React.FC = () => {
  const S = useS();
  const ab = S.ease('absorb', 26);
  const s = 44, X = 160, Y = 360;
  // where "Eq a," sits in the long type, and where "Num a" sits: the pill starts after "memsq ::" and a gap
  const pill0 = X + charW(s) * 8 + s * 0.35 + s * 0.3 + 2;
  const eqX = pill0, numX = pill0 + charW(s) * 5 + s * 0.3;
  return (
    <>
      <H color={C.violet}>Num a subclass of Eq</H>
      <In at="type" x={X} y={260} from="fade"><HsLine abs={false} t="memsq xs x = member xs (square x)" s={34} /></In>
      <In at="type" d={10} x={X} y={Y} from="left">
        <div style={{position: 'relative'}}>
          <div style={{opacity: 1 - clamp01(ab * 3)}}><Ctx name="memsq" t={DATA.type.memsq} s={s} abs={false} /></div>
          {ab > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: clamp01((ab - 0.25) * 2)}}><Ctx name="memsq" t={DATA.type.memsqSub} s={s} abs={false} /></div> : null}
        </div>
      </In>
      {ab > 0 && ab < 1 ? (
        <div style={{position: 'absolute', left: lerp(eqX, numX, ab), top: Y + s * 0.12 + 14 * Math.sin(ab * Math.PI), opacity: 1 - ab, transform: `scale(${1 - 0.5 * ab})`, transformOrigin: 'left center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.gold}}>Eq a,</div>
      ) : null}
      <In at="absorb" d={24} x={X} y={Y + 80} from="fade"><Lab x={0} y={0} s={26} c={C.green} style={{position: 'relative'}}>Num a implies Eq a, so the type can omit it</Lab></In>
      {/* the class line, with the superclass arrow */}
      <In at="sub" x={X} y={560} from="left">
        <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
          <HsLine abs={false} t="class Eq a => Num a where" s={40} />
          <HsLine abs={false} t="  (+), (*) :: a -> a -> a" s={30} />
          <HsLine abs={false} t="  negate   :: a -> a" s={30} />
        </div>
      </In>
      {S.on('sub') ? (
        <div style={{opacity: S.lin('sub', 12, 10)}}>
          <div style={{position: 'absolute', left: 1360, top: 520, width: 220, height: 84, borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 800}}>Eq</div>
          <div style={{position: 'absolute', left: 1360, top: 760, width: 220, height: 84, borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 800}}>Num</div>
          <Svg><Arrow x1={1470} y1={756} x2={1470} y2={612} at="sub" d={14} color={C.gold} w={5} /></Svg>
          <Lab x={1490} y={662} s={24} c={C.gold}>superclass</Lab>
          <Lab x={1200} y={870} w={540} center s={22}>every Num type must also be an Eq type</Lab>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0502 Many superclasses
const DIAMOND = `class Top a where fun1 :: a -> a
class Top a => Left a where fun2 :: a -> a
class Top a => Right a where fun3 :: a -> a
class Left a, Right a => Bottom a where fun4 :: a -> a`;
export const S0502: React.FC = () => {
  const S = useS();
  const N: Record<string, {x: number; y: number}> = {Top: {x: 1360, y: 270}, Left: {x: 1110, y: 470}, Right: {x: 1610, y: 470}, Bottom: {x: 1360, y: 670}};
  const W = 200, HH = 76;
  const E: [string, string][] = [['Left', 'Top'], ['Right', 'Top'], ['Bottom', 'Left'], ['Bottom', 'Right']];
  const paths = S.ease('paths', 14) * (1 - S.ease('nothing', 14));
  const dimAll = S.ease('nothing', 14);
  const nodeOn = (k: string) => S.ease('diamond', 12, {Top: 0, Left: 12, Right: 24, Bottom: 36}[k] as number);
  const nt = S.at('nothing');
  return (
    <>
      <H color={C.violet}>Many superclasses</H>
      <In at="diamond" x={100} y={270} w={880} from="left"><Hs x={0} y={0} w={880} s={22} code={DIAMOND} color={C.violet} show={i => S.ease('diamond', 12, i * 12)} /></In>
      <Svg>
        {E.map(([a, b], i) => {
          const A = N[a], B = N[b];
          return <g key={i} opacity={1 - 0.55 * dimAll}><Arrow x1={A.x + W / 2} y1={A.y} x2={B.x + W / 2} y2={B.y + HH + 4} at="diamond" d={14 + i * 12} color={paths > 0.05 ? C.amber : C.slate} w={4 + 3 * paths} /></g>;
        })}
      </Svg>
      {Object.entries(N).map(([k, p]) => (
        <div key={k} style={{position: 'absolute', left: p.x, top: p.y, width: W, height: HH, opacity: nodeOn(k) * (1 - 0.45 * dimAll), borderRadius: 16, border: `3px solid ${paths > 0.05 && k !== 'none' ? C.amber : C.violet}`, background: rgba(paths > 0.05 ? C.amber : C.violet, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 800}}>{k}</div>
      ))}
      <In at="paths" x={1080} y={790} w={780} from="fade"><div style={{opacity: 1 - dimAll}}><T s={28} w={700} c={C.amber} center>two routes from Bottom up to Top: an object layout must merge them</T></div></In>
      {/* the translation needs nothing new: one dictionary in the slot */}
      <In at="nothing" x={100} y={560} from="fade"><HsLine abs={false} t="fun :: Bottom a => a -> a" s={32} /></In>
      {S.on('nothing') ? <SlotLine x={100} y={640} s={32} segs={["fun'", {slot: 'bottomDa', at: nt + 26}, 'x']} o={S.lin('nothing', 10)} /> : null}
      <In at="nothing" d={10} x={100} y={736} from="fade"><Illus rel t="for example" /></In>
      <In at="nothing" d={40} x={100} y={800} w={880} from="fade"><T s={30} w={700} c={C.teal}>the right dictionary is passed at run time: no hashing schemes</T></In>
    </>
  );
};

// ================================================================ S0601 Laws as comments
const LAWS = `class Eq a where
  (==) :: a -> a -> Bool
  % (==) is an equivalence relation
class Num a where
  zero, one :: a
  (+), (*) :: a -> a -> a
  negate    :: a -> a
  % (zero, one, (+), (*), negate) form a ring`;
export const S0601: React.FC = () => {
  const S = useS();
  const tk = S.ease('ticks', 16), fade = S.ease('comments', 30);
  return (
    <>
      <H color={C.slate}>Laws as comments</H>
      <In at="laws" x={100} y={270} w={940} from="left"><Hs x={0} y={0} w={940} s={30} code={LAWS} color={C.slate} /></In>
      {tk > 0 ? (
        <div style={{position: 'absolute', left: 1120, top: 290, opacity: tk * (1 - 0.75 * fade)}}>
          <Lab x={0} y={0} s={24} style={{position: 'relative', marginBottom: 14}}>each instance would have to prove</Lab>
          {['reflexive', 'symmetric', 'transitive'].map((t, i) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, opacity: S.ease('ticks', 12, 6 + i * 8)}}>
              <div style={{width: 46, height: 46, borderRadius: 8, border: `3px dashed ${C.slate}`}} />
              <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>{t}</div>
            </div>
          ))}
          <div style={{marginTop: 22}}><Illus rel /></div>
        </div>
      ) : null}
      <In at="comments" x={1120} y={660} w={700} from="fade"><T s={32} w={800} c={C.dim}>here, only comments: nothing checks them</T></In>
      <In at="obj" x={1620} y={500} from="pop">
        <div style={{fontFamily: MONO, fontSize: 54, fontWeight: 800, color: C.slate, borderLeft: `4px solid ${C.slate}`, paddingLeft: 16}}>OBJ</div>
      </In>
      <In at="obj" d={8} x={1120} y={760} w={700} from="fade"><Lab x={0} y={0} w={700} s={24} style={{position: 'relative'}}>laws a system could check or use: like the object declarations of OBJ</Lab></In>
    </>
  );
};

// ================================================================ S0602 Constants, coercions, abstract types
export const S0602: React.FC = () => {
  const S = useS();
  const amb = S.at('ambig');
  const hover = (k: number) => S.sp(amb, 4 + k * 6);
  const bob = (k: number) => Math.sin((S.f - amb) / 9 + k * 1.7) * 6;
  const SY = 330;
  const cz = S.at('noimp');
  const push = S.ease('coerce', 30, 30);
  const stopX = lerp(1160, 1380, push);
  const carry = S.ease(cz, 26, 40);
  return (
    <>
      <H color={C.slate}>Constants, coercions, abstract types</H>
      <In at="one" x={100} y={SY} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <HsLine abs={false} t="one * one -->  mul" s={34} />
          <div style={{position: 'relative', width: 230, height: 64}}>
            <Slot x={0} y={0} w={230} h={64} />
            {S.on(amb) ? ['numDInt', 'numDFloat'].map((n, k) => (
              <MiniCard key={n} x={-130 + k * 260} y={lerp(40, -92, hover(k)) + bob(k)} w={220} h={52} s={24} name={n} o={Math.min(1, hover(k) * 1.5)} />
            )) : null}
          </div>
          <HsLine abs={false} t="one one" s={34} />
          {S.on(amb, 30) ? (
            <div style={{marginLeft: 40, opacity: S.lin(amb, 10, 30)}}>
              <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.red}}>ambiguous</div>
              <div style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>checker: {DATA.error['one * one']}</div>
            </div>
          ) : null}
        </div>
      </In>
      {S.on('three') ? <SlotLine x={100} y={440} s={34} segs={['3 * 3 -->  mul', {slot: 'numDInt', at: S.at('three') + 4}, '3 3']} o={S.lin('three', 8)} /> : null}
      <In at="three" d={10} x={100} y={520} from="fade"><Lab x={0} y={0} s={24} style={{position: 'relative'}}>constants are not overloaded: 3 is an Int, 3.14 a Float</Lab></In>
      {/* Coerce: two type variables, and no implicit crossing */}
      <In at="coerce" x={100} y={590} from="left">
        <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
          <HsLine abs={false} t="class Coerce a b where coerce :: a -> b" s={30} />
          <HsLine abs={false} t="instance Coerce Int Float where coerce = convertIntToFloat" s={30} />
        </div>
      </In>
      <In at="coerce" d={14} x={100} y={700} w={900} from="fade"><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 30, color: C.slate}}>Coerce a b reads like: a is a subtype of b</div></In>
      {S.on('coerce') ? (
        <div style={{opacity: S.lin('coerce', 10, 20)}}>
          <div style={{position: 'absolute', left: 1400, top: 800, width: 260, height: 90, boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${C.green}`, background: rgba(C.green, 0.08)}} />
          <Lab x={1400} y={898} w={260} center s={22} c={C.green}>a Float is expected</Lab>
          {/* the Int value stops at the slot's edge; only an explicit coerce carries it across */}
          <div style={{position: 'absolute', left: carry > 0 ? lerp(stopX - 240, 1420, carry) : stopX - 240, top: 815, width: 220, height: 60, borderRadius: 12, border: `3px solid ${carry > 0.5 ? C.green : C.blue}`, background: rgba(carry > 0.5 ? C.green : C.blue, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800}}>{S.on(cz, 40) ? 'coerce 3' : '3 :: Int'}</div>
          {S.on(cz) && carry < 0.3 ? <Lab x={1100} y={760} s={24} c={C.red} o={S.lin(cz, 8)}>no implicit coercion</Lab> : null}
        </div>
      ) : null}
      <In at="noimp" d={60} x={100} y={800} w={1000} from="fade">
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          <T s={26} w={700} c={C.dim}>like bounded quantification, but no implicit coercions</T>
          <T s={26} w={700} c={C.dim}>like an abstract data type: operations and types, one implementation per instance</T>
        </div>
      </In>
    </>
  );
};

// ================================================================ S0603 Kaes, and the run-time cost
export const S0603: React.FC = () => {
  const S = useS();
  const pe = S.at('pe');
  const press = S.ease(pe, 24, 10);
  const second = S.ease(pe, 20, 50);
  const notch = (S.on(pe, 30) ? 1 : 0) + (S.on(pe, 60) ? 1 : 0);
  const barH = 60 + notch * 90 * S.ease(pe, 14, notch === 2 ? 60 : 30);
  return (
    <>
      <H color={C.slate} sub="Stefan Kaes, 1988, found a very similar system independently">Kaes, and the run-time cost</H>
      {[['groups', 'classes group related operators'], ['general', 'more general: overloading on more than one type variable'], ['better', 'a better translation: no blow-up in program size']].map(([k, t], i) => (
        <In key={k} at={k} x={100} y={320 + i * 100} w={860} from="left">
          <div style={{display: 'flex', gap: 18, alignItems: 'center', borderRadius: 14, border: `2px solid ${rgba(C.teal, 0.5)}`, background: rgba(C.teal, 0.08), padding: '14px 20px'}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.bg, background: C.teal, borderRadius: 8, padding: '0 12px'}}>{i + 1}</div>
            <T s={28} w={700}>{t}</T>
          </div>
        </In>
      ))}
      <In at="cost" x={100} y={660} w={860} from="fade"><T s={30} w={800} c={C.amber}>the drawback: dictionaries are extra parameters at run time</T></In>
      {/* partial evaluation: the card baked in, one copy per dictionary */}
      {S.on('pe') ? (
        <div style={{opacity: S.lin('pe', 10)}}>
          <div style={{position: 'absolute', left: 1040, top: 300, opacity: 1 - 0.6 * press}}><HsLine abs={false} t={DATA.def.square} s={28} /></div>
          <Lab x={1040} y={346} s={20} o={press}>the generic version remains</Lab>
          <div style={{position: 'absolute', left: 1040, top: 420, display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, opacity: 1 - press}}>square'</div>
            <div style={{position: 'relative', width: 220 * (1 - press), height: 64, overflow: 'hidden', opacity: 1 - press}}>
              <Slot x={0} y={0} w={220} h={64} lit={1} />
              <MiniCard x={10} y={6} w={200} h={52} s={24} name="numDInt" />
            </div>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, opacity: 1 - press}}>x</div>
          </div>
          {press > 0 ? <div style={{position: 'absolute', left: 1040, top: 424, opacity: press}}><HsLine abs={false} t="squareInt x = mulInt x x" s={34} /></div> : null}
          {second > 0 ? <div style={{position: 'absolute', left: 1040, top: 500 + (1 - second) * 30, opacity: second}}><HsLine abs={false} t="squareFloat x = mulFloat x x" s={34} /></div> : null}
          <div style={{position: 'absolute', left: 1720, top: 640 - barH, width: 70, height: barH, borderRadius: 10, background: rgba(C.amber, 0.75)}} />
          <Lab x={1650} y={660} w={210} center s={22}>code size</Lab>
          <Illus x={1040} y={600} />
          <Lab x={1040} y={660} s={24} c={C.dim}>specialised copies: faster, but bigger</Lab>
        </div>
      ) : null}
      <In at="pe" d={80} x={100} y={760} w={1700} from="fade"><T s={28} w={700} c={C.dim}>the trade-offs were left to experience with Haskell</T></In>
    </>
  );
};
