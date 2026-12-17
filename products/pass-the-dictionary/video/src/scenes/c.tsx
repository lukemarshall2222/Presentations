// Chapter 4: Equality, defined once (S0401–S0405).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, Svg, Arrow, Chip, interpolate, CL} from '../kit';
import {DATA, TC, DictCard, Slot, MiniCard, HsLine, Hs, Ctx, Illus, Lab, Bool, lerp, clamp01, charW, dictColor} from '../motifs';

const V = DATA.value;
type SS = ReturnType<typeof useS>;
const SERIF = 'Georgia, "Times New Roman", serif';
const Reading: React.FC<{x: number; y: number; w?: number; o?: number; s?: number; children?: React.ReactNode}> = ({x, y, w, o = 1, s = 28, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: SERIF, fontStyle: 'italic', fontSize: s, color: C.slate, lineHeight: 1.3}}>{children}</div>
);

// ================================================================ S0401 Class Eq and member
const CLASS_EQ = `class Eq a where
  (==) :: a -> a -> Bool
instance Eq Int  where (==) = eqInt
instance Eq Char where (==) = eqChar`;
export const S0401: React.FC = () => {
  const S = useS();
  const g = S.ease('gen', 30);
  const ML = {x: 100, y: 640, s: 40};
  const from = {x: ML.x + charW(ML.s) * 9, y: ML.y};
  const to = {x: 100 + charW(44) * 10 + 30, y: 528};
  const travel = S.ease('gen', 26);
  return (
    <>
      <H color={C.amber}>Class Eq and member</H>
      <In at="class" x={100} y={250} w={860} from="left"><Hs x={0} y={0} w={860} s={30} code={CLASS_EQ} color={C.amber} /></In>
      <In at="class" d={16} x={1060} y={260} from="right"><DictCard x={0} y={0} w={330} name="Eq Int" slots={[{k: '==', v: 'eqInt', c: C.blue}]} color={C.blue} /></In>
      <In at="class" d={24} x={1440} y={260} from="right"><DictCard x={0} y={0} w={330} name="Eq Char" slots={[{k: '==', v: 'eqChar', c: C.amber}]} color={C.amber} /></In>
      <In at="class" d={30} x={1060} y={400} from="fade"><Lab x={0} y={0} s={22} style={{position: 'relative'}}>one method, one slot</Lab></In>
      <In at="infer" x={100} y={510} from="left"><Ctx name="member" t={DATA.type.member} s={44} ctxLit={[0.15 + 0.85 * g]} abs={false} /></In>
      <In at="infer" d={16} x={ML.x} y={ML.y} from="fade">
        <div style={{fontFamily: MONO, fontSize: ML.s, fontWeight: 700, whiteSpace: 'pre', color: C.slate}}>member : <span style={{opacity: 1 - travel}}>''</span>a list -&gt; <span>''</span>a -&gt; bool</div>
      </In>
      <In at="infer" d={20} x={ML.x + charW(ML.s) * 33} y={ML.y + 8} from="fade"><Chip color={C.slate} size={24}>Standard ML</Chip></In>
      {/* the eqtype marks lift off and become the named predicate */}
      {travel > 0 && travel < 1 ? (
        <div style={{position: 'absolute', left: lerp(from.x, to.x, travel), top: lerp(from.y, to.y, travel) - Math.sin(travel * Math.PI) * 80, fontFamily: MONO, fontSize: lerp(ML.s, 56, Math.sin(travel * Math.PI)), fontWeight: 800, color: C.gold, textShadow: `0 0 18px ${rgba(C.gold, 0.8)}`}}>''</div>
      ) : null}
      <In at="gen" d={24} x={100} y={720} w={1100} from="fade"><Reading x={0} y={0} s={30}>classes generalise eqtype variables</Reading></In>
      {[['member [1,2,3] 2', 'member [1,2,3] 2'], ["member \"Haskell\" 'k'", "member \"Haskell\" 'k'"]].map(([t, k], i) => (
        <In key={k} at="true" d={i * 10} x={100} y={810 + i * 70} from="left">
          <div style={{display: 'flex', gap: 24, alignItems: 'center'}}><HsLine abs={false} t={t} s={36} /><div style={{position: 'relative', width: 140, height: 50}}><Bool x={0} y={0} v={V[k]} s={30} /></div></div>
        </In>
      ))}
    </>
  );
};

// ================================================================ instance resolution (S0402)
type RT = {ask: string; dict: string; sub: RT[]};
/** A type drawn as nested boxes; a request descends layer by layer, and the answer climbs back out. */
const Nest: React.FC<{tree: RT; x: number; y: number; w: number; h: number; f0: number; depth?: number}> = ({tree, x, y, w, h, f0, depth = 0}) => {
  const S = useS();
  const tIn = f0 + depth * 22;
  const maxD = (t: RT): number => 1 + Math.max(0, ...t.sub.map(maxD));
  const back = f0 + 22 * maxD(tree) + 10 + (maxD(tree) - 1 - depth) * 0;
  const lit = S.f >= tIn ? S.ease(tIn, 12) : 0;
  const done = S.f >= back ? S.ease(back, 14) : 0;
  const ty = tree.ask.replace(/^Eq /, '');
  const col = done > 0 ? C.green : C.gold;
  const leaf = tree.sub.length === 0;
  const pad = 26, top = 70;
  const n = tree.sub.length;
  const cw = n ? (w - pad * (n + 1)) / n : 0;
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${lit ? rgba(col, 0.5 + 0.5 * lit) : C.line}`, background: rgba(lit ? col : C.panel2, lit ? 0.08 * lit : 0.6)}}>
        <div style={{position: 'absolute', left: 16, top: 10, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.text}}>{ty}</div>
        {lit > 0 ? <div style={{position: 'absolute', right: 14, top: 12, opacity: lit, fontFamily: MONO, fontSize: 22, fontWeight: 800, color: done ? C.green : C.gold, background: rgba(done ? C.green : C.gold, 0.14), border: `2px solid ${done ? C.green : C.gold}`, borderRadius: 8, padding: '1px 10px'}}>{done ? `✓ ${tree.dict}` : `${tree.ask}?`}</div> : null}
        {leaf && lit > 0 ? <div style={{position: 'absolute', left: 16, bottom: 10, opacity: lit, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>an instance answers</div> : null}
      </div>
      {tree.sub.map((t, i) => <Nest key={i} tree={t} x={x + pad + i * (cw + pad)} y={y + top} w={cw} h={h - top - pad} f0={f0} depth={depth + 1} />)}
    </>
  );
};

const INST_EQ = `instance Eq a, Eq b => Eq (a,b) where
  (u,v) == (x,y) = (u == x) & (v == y)
instance Eq a => Eq [a] where
  [] == []     = True
  [] == y:ys   = False
  x:xs == []   = False
  x:xs == y:ys = (x == y) & (xs == ys)`;
export const S0402: React.FC = () => {
  const S = useS();
  const s = 26, X = 100, Y = 250;
  const ul = (line: number, a: number, b: number, at: string) => {
    const p = S.ease(at, 14, 10);
    const yy = Y + 2 + s * 0.5 + (line + 1) * s * 1.3 - 9;
    return <div key={line} style={{position: 'absolute', left: X + 2 + 6 + s * 0.9 + a * charW(s), top: yy, width: (b - a) * charW(s) * p, height: 4, background: C.gold, borderRadius: 2}} />;
  };
  const stages: [string, string][] = [['[Char]', 'hello'], ['[[Int]]', 'nested'], ['(Int,Char)', 'split']];
  const RX = 1060, RY = 270, RW = 760, RH = 470;
  const res: [string, string][] = [['"hello" == "goodbye"', '"hello" == "goodbye"'], ['[[1,2,3],[4,5,6]] == []', '[[1,2,3],[4,5,6]] == []'], ['member ["Haskell","Alonzo"] "Moses"', 'member ["Haskell","Alonzo"] "Moses"']];
  return (
    <>
      <H color={C.amber}>Instances that need instances</H>
      <In at="pair" x={X} y={Y} w={900} from="left"><Hs x={0} y={0} w={900} s={s} code={INST_EQ} color={C.amber} show={i => (i < 2 ? 1 : S.ease('list', 14))} /></In>
      {S.on('pair') ? ul(0, 9, 21, 'pair') : null}
      {S.on('list') ? ul(2, 9, 16, 'list') : null}
      <In at="pair" d={20} x={X} y={560} w={900} from="fade"><Reading x={0} y={0} w={900}>if equality is defined on a and on b, it is defined on (a,b)</Reading></In>
      <In at="list" d={20} x={X} y={604} w={900} from="fade"><Reading x={0} y={0} w={900}>if equality is defined on a, it is defined on lists of a</Reading></In>
      {/* the request descends through the type, and the answer climbs back out */}
      {stages.map(([k, at], i) => {
        if (!S.on(at)) return null;
        const next = stages[i + 1];
        const o = S.lin(at, 10) * (next && S.on(next[1]) ? 1 - S.lin(next[1], 8) : 1);
        if (o <= 0) return null;
        return <div key={k} style={{opacity: o}}><Nest tree={DATA.resolve[k]} x={RX} y={RY} w={RW} h={RH} f0={S.at(at) + 8} /></div>;
      })}
      <In at="hello" x={RX} y={RY + RH + 14} from="fade"><Lab x={0} y={0} s={22} style={{position: 'relative'}}>each layer of the type asks the next for its equality</Lab></In>
      {res.map(([t, k], i) => (
        <In key={k} at="false" d={i * 8} x={X} y={700 + i * 74} from="left">
          <div style={{display: 'flex', gap: 22, alignItems: 'center'}}><HsLine abs={false} t={t} s={32} /><div style={{position: 'relative', width: 150, height: 50}}><Bool x={0} y={0} v={V[k]} s={28} /></div></div>
        </In>
      ))}
    </>
  );
};

// ================================================================ S0403 Equality on an abstract type (pause 3)
const Cells: React.FC<{x: number; y: number; items: number[]; mark?: (i: number) => string | null; cw?: number}> = ({x, y, items, mark = () => null, cw = 90}) => (
  <>
    {items.map((v, i) => {
      const m = mark(i);
      return <div key={i} style={{position: 'absolute', left: x + i * (cw + 14), top: y, width: cw, height: 76, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${m || rgba(C.blue, 0.7)}`, background: rgba(m || C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 800}}>{v}</div>;
    })}
  </>
);
export const S0403: React.FC = () => {
  const S = useS();
  const pre = 1 - S.lin('question', 10);
  const hide = S.ease('hide', 16);
  const L = S.at('lists'), St = S.at('sets');
  const A = [1, 2], B = [2, 1, 1];
  const lp = V['list pairs'] as [number, number, boolean][];
  const LX = 160, LY = 560, CW = 90, STEP = 104;
  const SX = 1060, SY = 560;
  const m = V['set matches'];
  const arrows: {a: [number, number]; b: [number, number]; k: number}[] = [];
  m.ab.forEach(([i, j]: [number, number], k: number) => arrows.push({a: [SX + i * STEP + CW / 2, SY + 76], b: [SX + j * STEP + CW / 2, SY + 170], k}));
  m.ba.forEach(([j, i]: [number, number], k: number) => arrows.push({a: [SX + j * STEP + CW / 2, SY + 170], b: [SX + i * STEP + CW / 2, SY + 76], k: k + 2}));
  return (
    <>
      <H color={C.amber}>Equality on an abstract type</H>
      <div style={{opacity: pre}}>
        <In at="set" x={130} y={250} w={980} h={150} from="fade">
          <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `3px dashed ${rgba(C.slate, 0.7)}`}} />
          <div style={{position: 'absolute', left: 24, top: -18, background: C.bg, padding: '0 10px', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.slate}}>module</div>
          <div style={{position: 'absolute', left: 30, top: 44, fontFamily: MONO, fontSize: 44, fontWeight: 700, whiteSpace: 'pre'}}>
            <span style={{color: C.violet}}>data</span> <span style={{color: C.slate}}>Set</span> a = <span style={{opacity: 1 - 0.7 * hide, color: hide > 0.5 ? C.dim : C.slate}}>MkSet</span> [a]
          </div>
        </In>
        <In at="hide" x={1140} y={258} from="right">
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            <Chip color={C.green} size={26}>exported: Set</Chip>
            <Chip color={C.dim} size={26}>hidden: MkSet</Chip>
          </div>
        </In>
        <In at="inst" x={130} y={440} from="fade">
          <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
            <HsLine abs={false} t="instance Eq a => Eq (Set a) where" s={28} />
            <HsLine abs={false} t="  MkSet xs == MkSet ys = and (map (member xs) ys) & and (map (member ys) xs)" s={24} />
          </div>
        </In>
        <In at="inst" d={14} x={130} y={560} w={1500} from="fade"><Reading x={0} y={0} s={28}>equal if every member of each is a member of the other</Reading></In>
      </div>
      {/* the two questions alone, then their answers */}
      <In at="question" x={160} y={260} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}><Lab x={0} y={0} s={28} c={C.dim} w={130} style={{position: 'relative'}}>lists</Lab><HsLine abs={false} t="[1,2] == [2,1,1]" s={44} />{S.on(L, 40) ? <div style={{position: 'relative', width: 140, height: 50}}><Bool x={0} y={0} v={V['list [1,2] == [2,1,1]']} s={32} o={S.lin(L, 10, 40)} /></div> : null}</div>
      </In>
      <In at="question" d={6} x={160} y={350} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}><Lab x={0} y={0} s={28} c={C.dim} w={130} style={{position: 'relative'}}>sets</Lab><HsLine abs={false} t="MkSet [1,2] == MkSet [2,1,1]" s={44} />{S.on(St, 70) ? <div style={{position: 'relative', width: 140, height: 50}}><Bool x={0} y={0} v={V['set [1,2] == [2,1,1]']} s={32} o={S.lin(St, 10, 70)} /></div> : null}</div>
      </In>
      <Ring x={1640} y={560} />
      {/* lists: position by position */}
      {S.on('lists') ? (
        <div style={{opacity: S.lin('lists', 10)}}>
          <Lab x={LX} y={LY - 46} s={24}>as lists: position by position</Lab>
          <Cells x={LX} y={LY} items={A} cw={CW} mark={i => (S.on(L, 16 + i * 12) && i < lp.length ? (lp[i][2] ? C.green : C.red) : null)} />
          <Cells x={LX} y={LY + 130} items={B} cw={CW} mark={i => (S.on(L, 16 + i * 12) && i < lp.length ? (lp[i][2] ? C.green : C.red) : null)} />
          <Svg>
            {lp.map((pr, i) => <Arrow key={i} x1={LX + i * STEP + CW / 2} y1={LY + 80} x2={LX + i * STEP + CW / 2} y2={LY + 126} at={L} d={16 + i * 12} color={pr[2] ? C.green : C.red} w={4} head={false} />)}
          </Svg>
        </div>
      ) : null}
      {/* sets: every element finds an equal one in the other */}
      {S.on('sets') ? (
        <div style={{opacity: S.lin('sets', 10)}}>
          <Lab x={SX} y={SY - 46} s={24}>as sets: each member found in the other</Lab>
          <Cells x={SX} y={SY} items={A} cw={CW} mark={() => (S.on(St, 64) ? C.green : null)} />
          <Cells x={SX} y={SY + 170} items={B} cw={CW} mark={() => (S.on(St, 64) ? C.green : null)} />
          <Svg>
            {arrows.map((a, i) => <Arrow key={i} x1={a.a[0] + (i < 2 ? -10 : 10)} y1={a.a[1]} x2={a.b[0] + (i < 2 ? -10 : 10)} y2={a.b[1]} at={St} d={8 + i * 10} color={i < 2 ? C.teal : C.gold} w={3.5} bend={i < 2 ? 14 : -14} />)}
          </Svg>
          <Lab x={SX + 340} y={SY + 100} s={24} c={C.dim} o={S.lin(St, 10, 60)}>5 of 5 matched</Lab>
        </div>
      ) : null}
      <In at="owner" x={160} y={860} w={1600} from="fade"><T s={30} w={800} c={C.amber}>the set's owner, not the representation, decides what equal means</T></In>
      <In at="nest" x={160} y={930} from="left">
        <div style={{display: 'flex', gap: 22, alignItems: 'center'}}><HsLine abs={false} t="MkSet [MkSet [1,2]] == MkSet [MkSet [2,1], MkSet [1,2,2]]" s={30} /><div style={{position: 'relative', width: 140, height: 46}}><Bool x={0} y={0} v={V.setOfSets} s={26} /></div></div>
      </In>
    </>
  );
};

// ================================================================ S0404 Translating equality
export type Seg = string | {slot: string; at: number};
/** One line of code with inline dashed slots; a card drops into each slot at its frame. */
export const SlotLine: React.FC<{x: number; y: number; segs: Seg[]; s?: number; o?: number}> = ({x, y, segs, s = 32, o = 1}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre'}}>
      {segs.map((g, i) => typeof g === 'string' ? <HsLine key={i} abs={false} t={g} s={s} /> : (
        <div key={i} style={{position: 'relative', width: 210, height: s * 1.7, margin: '0 8px'}}>
          <Slot x={0} y={0} w={210} h={s * 1.7} lit={S.on(g.at) ? 1 : 0} />
          {S.on(g.at) ? <MiniCard x={8} y={lerp(-100, s * 0.18, S.sp(g.at))} w={194} h={s * 1.35} s={s * 0.72} name={g.slot} /> : null}
        </div>
      ))}
    </div>
  );
};
const WRAP0 = ['[[Int]]', 'eqDList ([Int])', 'eqDList (eqDList (Int))'];  // the last stage is the computed dictionary
export const S0404: React.FC = () => {
  const S = useS();
  const mem = S.at('member'), two = S.at('two');
  const nst = S.at('nested');
  const stage = (k: number) => S.ease(nst, 14, 8 + k * 20);
  const want = DATA.term['[[1,2,3],[4,5,6]] == []'].tr as string;
  const target = want.slice(want.indexOf('(') + 1, want.indexOf(') [[')).trim();
  const WRAP = [...WRAP0, target];
  return (
    <>
      <H color={C.teal}>Translating equality</H>
      <In at="dict" x={100} y={240} from="left">
        <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
          <HsLine abs={false} t="data EqD a = EqDict (a -> a -> Bool)" s={28} />
          <HsLine abs={false} t="eq (EqDict e) = e" s={28} />
        </div>
      </In>
      <In at="dict" d={12} x={1060} y={240} from="right"><DictCard x={0} y={0} w={330} s={24} name="eqDInt :: EqD Int" slots={[{k: '==', v: 'eqInt', c: C.blue}]} color={C.blue} /></In>
      <In at="dict" d={20} x={1440} y={240} from="right"><DictCard x={0} y={0} w={380} s={24} name="eqDChar :: EqD Char" slots={[{k: '==', v: 'eqChar', c: C.amber}]} color={C.amber} /></In>
      <In at="member" x={100} y={350} from="fade">
        <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
          {(DATA.def.member as string[]).map((l: string) => <HsLine key={l} abs={false} t={l} s={26} />)}
        </div>
      </In>
      {S.on('member') ? <SlotLine x={100} y={450} s={30} segs={['member [1,2,3] 2 -->  member\'', {slot: 'eqDInt', at: mem + 30}, '[1,2,3] 2']} o={S.lin('member', 10)} /> : null}
      {S.on('two') ? <SlotLine x={100} y={540} s={30} segs={['3*4 == 12 -->  eq', {slot: 'eqDInt', at: two + 46}, '(mul', {slot: 'numDInt', at: two + 24}, '3 4) 12']} o={S.lin('two', 10)} /> : null}
      <In at="two" d={10} x={100} y={612} from="fade"><Lab x={0} y={0} s={22} style={{position: 'relative'}}>two dictionaries, from two classes</Lab></In>
      {/* an instance with a context: a function from dictionaries to a dictionary */}
      <In at="fun" x={100} y={680} from="left">
        <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
          <HsLine abs={false} t="eqDList :: EqD a -> EqD [a]" s={28} />
          <HsLine abs={false} t="eqDList eqDa = EqDict (eqList eqDa)" s={28} />
          <HsLine abs={false} t="eqDPair :: (EqD a, EqD b) -> EqD (a,b)" s={28} />
        </div>
      </In>
      {S.on('nested') ? (
        <div style={{position: 'absolute', left: 1150, top: 420, width: 680, height: 300, opacity: S.lin('nested', 10)}}>
          <Lab x={0} y={0} s={24}>the dictionary for [[Int]], one wrapper per layer</Lab>
          {WRAP.map((t, k) => {
            const inn = k === 0 ? 1 : stage(k - 1), out = k === WRAP.length - 1 ? 0 : stage(k);
            const o = inn * (1 - out);
            if (o <= 0) return null;
            return <div key={k} style={{position: 'absolute', left: 0, top: 70, opacity: o, transform: `translateY(${(1 - inn) * 20}px)`}}><HsLine abs={false} t={t} s={k === 0 ? 96 : 40} /></div>;
          })}
          {S.on(nst, 72) ? <div style={{position: 'absolute', left: 0, top: 160, opacity: S.lin(nst, 10, 72), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.green}}>✓ as in the computed translation</div> : null}
        </div>
      ) : null}
      <In at="nested" d={60} x={100} y={840} from="up"><HsLine abs={false} t={`"hello" == "goodbye" --> ${DATA.term['"hello" == "goodbye"'].tr}`} s={26} /></In>
      <In at="nested" d={70} x={100} y={884} from="up"><HsLine abs={false} t={`member ["Haskell","Alonzo"] "Moses" --> ${DATA.term['member ["Haskell","Alonzo"] "Moses"'].tr}`} s={26} /></In>
      <In at="beta" x={1150} y={720} from="fade">
        <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
          <Lab x={0} y={0} s={22} style={{position: 'relative'}}>beta reduction</Lab>
          <HsLine abs={false} t="eq (eqDList eqDa)  =  eqList eqDa" s={30} />
        </div>
      </In>
    </>
  );
};

// ================================================================ S0405 What it costs
export const S0405: React.FC = () => {
  const S = useS();
  const fast = S.ease('fast', 22), over = S.ease('over', 22);
  const lv = S.at('level');
  const rock = S.f < lv ? 0 : Math.exp(-(S.f - lv) / 22) * Math.sin((S.f - lv) / 7);
  const settle = S.ease('level', 50);
  const ang = (-7 * fast + 14 * over) * (1 - settle) + 6 * rock * (1 - clamp01((S.f - lv - 60) / 30));
  const PX = 960, PY = 760, LEN = 1300;
  return (
    <>
      <H color={C.amber}>What it costs</H>
      <In at="seesaw" x={100} y={250} w={1720} from="fade"><T s={34} w={700} c={C.teal} center>everything at compile time: no special demands on the run-time system</T></In>
      <In at="seesaw" d={10} x={0} y={0} from="fade">
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <polygon points={`${PX},${PY} ${PX - 70},${PY + 150} ${PX + 70},${PY + 150}`} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
        </svg>
        <div style={{position: 'absolute', left: PX - LEN / 2, top: PY - 16, width: LEN, height: 20, borderRadius: 10, background: C.slate, transform: `rotate(${ang}deg)`, transformOrigin: '50% 50%'}}>
          <div style={{position: 'absolute', left: 0, bottom: 26, width: 430, transform: `rotate(${-ang}deg)`, transformOrigin: '50% 100%'}}>
            <div style={{boxSizing: 'border-box', borderRadius: 16, padding: '16px 20px', border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12)}}>
              <T s={22} w={800} c={C.blue} style={{letterSpacing: 2, textTransform: 'uppercase'}}>type known in advance</T>
              <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, marginTop: 6}}>eqInt <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>is called directly</span></div>
            </div>
          </div>
          <div style={{position: 'absolute', right: 0, bottom: 26, width: 470, transform: `rotate(${-ang}deg)`, transformOrigin: '50% 100%'}}>
            <div style={{boxSizing: 'border-box', borderRadius: 16, padding: '16px 20px', border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.12)}}>
              <T s={22} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a dictionary on every call</T>
              <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, marginTop: 6}}>member' <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>passes eqDa on</span></div>
            </div>
          </div>
        </div>
      </In>
      <In at="fast" x={170} y={960} from="fade"><Lab x={0} y={0} s={26} c={C.blue} style={{position: 'relative'}}>single operations: slightly faster</Lab></In>
      <In at="over" x={1290} y={960} from="fade"><Lab x={0} y={0} s={26} c={C.amber} style={{position: 'relative'}}>overloaded functions: an overhead</Lab></In>
      <In at="level" d={30} x={760} y={350} w={400} from="fade"><T s={30} w={800} c={C.text} center>needed more experience</T></In>
      <Illus x={1660} y={330} />
    </>
  );
};
