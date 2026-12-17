// Chapter 3: Version 2 (S0301 the type of [], S0302 the worked example + pause 11, S0303 extending the signatures).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, Ring, Svg, Arrow} from '../kit';
import {SmlListing, Sml1, Lab, Mono, Mark, Illus, ez, lerp, clamp01, paintSml} from '../motifs';
import {TYPE_UNIFY_V2, CONS_CASE, TYPE_FCT_V2} from '../code';
import {parse, typecheck2, typeReply, pr, unify, TLIST, TV, apply, workedNested, interpret2} from '../minml';
import type {Ty} from '../minml';
import {wordF, Question, Reply, code} from './common';

// ================================================================ S0301 The type of []
const EXPR = 'if ([] = [9]) then 5 else 7';
const ES = 64, EX = 160, EY = 450, CW = ES * 0.6;
const cx = (i: number) => EX + i * CW;
const NINE = pr(typecheck2(parse('[9]'))); // int list
const SUB = (() => { const S = unify(TLIST(TV(1)), typecheck2(parse('[9]'))); return pr(S.get(1)!); })(); // int
const TRUE_T = typeReply(e => typecheck2(e), 'true'), PLUS_T = typeReply(e => typecheck2(e), '1+2');
export const S0301: React.FC = () => {
  const S = useS();
  const fV = S.at('v2'), fL = S.at('lists'), fT = S.at('tv'), fC = S.at('cmp'), fX = S.at('ctx'), fU = S.at('unif');
  const ex = ez(S, fV + 10, 14) * (S.on('lists') ? 1 - 0.6 * ez(S, fL, 12) : 1);
  const e = S.on('lists') ? ez(S, fL, 16) : 0;
  const tile = S.on('tv') ? ez(S, fT, 14) : 0;
  const nine = S.on('tv') ? ez(S, wordF('S0301', 'nine', 1), 12) : 0;
  // compare: the 'a tile slides to meet int, fills, and returns with int in it
  const go = S.on('cmp') ? ez(S, fC, 22) : 0;
  const fill = S.on('cmp') ? ez(S, fC + 26, 12) : 0;
  const back = S.on('cmp') ? ez(S, fC + 50, 20) : 0;
  const tX0 = cx(6) - 200, tX1 = cx(9) - 14; // the tile's 'list' ends under [] at rest
  const tileX = lerp(tX0, tX1, go * (1 - back));
  const ctx = S.on('ctx') ? ez(S, fX, 18) : 0;
  const un = S.on('unif') ? ez(S, fU, 14) : 0;
  return (
    <>
      <H>The type of []</H>
      {/* so far: a type from the expression, or from its parts */}
      <div style={{opacity: ex}}>
        <Mono x={EX} y={250} s={36}>{paintSml('true')}<span style={{color: C.dim}}> : </span><span style={{color: C.teal}}>{TRUE_T}</span></Mono>
        <Lab x={EX} y={300} s={24}>from the expression</Lab>
        <Mono x={EX + 520} y={250} s={36}>{paintSml('1+2')}<span style={{color: C.dim}}> : </span><span style={{color: C.teal}}>{PLUS_T}</span></Mono>
        <Lab x={EX + 520} y={300} s={24}>from its parts</Lab>
      </div>
      {e > 0 ? <Mono x={EX} y={EY} s={ES} o={e}>{paintSml(EXPR)}</Mono> : null}
      {ctx > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${cx(3) + 6},${EY - 6} V${EY - 26} H${cx(13) - 6} V${EY - 6}`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" strokeDasharray="900 900" strokeDashoffset={900 * (1 - ctx)} />
          <text x={(cx(3) + cx(13)) / 2} y={EY - 40} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={30} opacity={ctx}>context</text>
        </svg>
      ) : null}
      {nine > 0 ? <Mono x={cx(9) - 10} y={EY + 110} s={40} c={C.teal} o={nine}>{NINE}</Mono> : null}
      {tile > 0 ? (
        <div style={{position: 'absolute', left: tileX, top: EY + 104, display: 'flex', alignItems: 'center', gap: 12, opacity: tile}}>
          <div style={{minWidth: 76, height: 58, padding: '0 8px', boxSizing: 'border-box', borderRadius: 10, border: `3px ${fill > 0.5 ? 'solid' : 'dashed'} ${C.gold}`, background: fill > 0.5 ? rgba(C.gold, 0.25) : rgba(C.gold, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: fill > 0.5 ? C.text : C.gold}}>{fill > 0.5 ? SUB : "'a"}</div>
          <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.teal, opacity: 1 - go * (1 - back)}}>list</span>
        </div>
      ) : null}
      {S.on('cmp') ? <Mono x={EX} y={EY + 220} s={54} c={C.gold} o={ez(S, fC + 30, 12)}>{"'a"}<span style={{color: C.dim}}> ↦ </span><span style={{color: C.text}}>{SUB}</span></Mono> : null}
      {S.on('cmp') ? <Lab x={EX} y={EY + 300} s={28} c={C.dim} o={ez(S, fC + 36, 12)}>the substitution that makes <span style={{fontFamily: MONO, color: C.text}}>'a list</span> and <span style={{fontFamily: MONO, color: C.text}}>{NINE}</span> the same</Lab> : null}
      {un > 0 ? (
        <>
          <Lab x={1180} y={EY + 220} s={56} c={C.text} weight={800} o={un}>unification</Lab>
          <Lab x={1180} y={EY + 296} w={640} s={28} c={C.dim} weight={600} o={ez(S, fU + 14, 12)}>central to symbolic computing; Prolog, for one, grew around it</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0302 A worked example (pause 11)
const W = workedNested();                 // {type, nils: ['a1..'a4], final, order}
const CONS = '[] :: (((5 :: []) :: []) :: [])';
const NIL_AT = (() => { const o: number[] = []; let i = -1; while ((i = CONS.indexOf('[]', i + 1)) >= 0) o.push(i); return o; })();
const RS = 48, RX = 160, RY = 380, RW = RS * 0.6;
const BAD_ELEM = pr(typecheck2(parse('[4]')));                                  // int list
const BAD_NEED = (() => { const t = typecheck2(parse('[ [[5]] ]')) as any; return pr(t.t); })(); // int list list
const BAD_REPLY = interpret2('[ [4], [[5]] ]');
export const S0302: React.FC = () => {
  const S = useS();
  const fE = S.at('ex'), fQ = S.at('q'), fA = S.at('ans'), fC = S.at('cons'), fB = S.at('bad');
  const exO = ez(S, fE, 14) * (S.on('q') ? 1 - ez(S, fQ, 10) : 1);
  const qO = S.on('q') ? (S.on('ans') ? 1 - ez(S, fA, 10) : ez(S, fQ, 12)) : 0;
  const ans = S.on('ans') ? ez(S, fA + 4, 14) : 0;
  const cons = S.on('cons') ? Math.min(CONS.length, Math.floor((S.f - fC) * 1.2)) : 0;
  const dim = S.on('bad') ? 1 - 0.65 * ez(S, fB, 12) : 1;
  const cues = ['s1', 's2', 's3', 's4'];
  const bad = S.on('bad') ? ez(S, fB + 8, 14) : 0;
  const badS4 = S.on('bad') ? ez(S, wordF('S0302', 'equal') , 12) : 0;
  const badR = S.on('bad') ? ez(S, wordF('S0302', 'reply'), 12) : 0;
  return (
    <>
      <H>A worked example</H>
      {exO > 0 ? <>
        <Mono x={160} y={330} s={80} o={exO}>{paintSml('[ [], [[5]] ]')}</Mono>
        <Lab x={160} y={460} s={32} c={C.green} o={exO * ez(S, fE + 40, 12)}>well typed: the [] can be a list of lists of integers</Lab>
      </> : null}
      {qO > 0 ? <Question x={160} y={330} w={1200} o={qO}>What type does {code('[ [], [[5]] ]')} get?</Question> : null}
      <Ring x={1700} y={280} />
      <div style={{opacity: dim}}>
        {ans > 0 ? <Mono x={160} y={240} s={50} o={ans}>{paintSml('[ [], [[5]] ]')}<span style={{color: C.dim}}> : </span><span style={{color: C.teal}}>{W.type}</span></Mono> : null}
        {cons > 0 ? <Mono x={RX} y={RY} s={RS}>{paintSml(CONS.slice(0, cons))}</Mono> : null}
        {cons > 0 ? <Lab x={RX} y={RY - 34} s={24} o={ez(S, fC, 10)}>rewritten with conses</Lab> : null}
        {/* each [] gets its variable on its cue: 'a1 on s1 (with 'a2), 'a3 on s2, 'a4 on s3 */}
        {NIL_AT.map((c, i) => {
          const cueFor = i === 0 || i === 1 ? 's1' : i === 2 ? 's2' : 's3';
          if (!S.on(cueFor) || cons < c + 2) return null;
          const a = ez(S, S.at(cueFor, i === 1 ? 20 : 0), 12);
          const bound = W.order.indexOf(i);       // which S binds it (0..3)
          const done = S.on(cues[bound]) ? ez(S, wordF('S0302', 's', bound), 12) : 0;
          return <div key={i} style={{position: 'absolute', left: RX + c * RW + RW - 60, top: RY + 70, width: 120, textAlign: 'center', opacity: a}}>
            <div style={{width: 3, height: 20, margin: '0 auto', background: C.gold}} />
            <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, padding: '2px 10px', borderRadius: 8, border: `2px solid ${rgba(C.gold, done > 0.5 ? 1 : 0.5)}`, background: rgba(C.gold, 0.1 + 0.2 * done)}}>{W.nils[i]}</span>
          </div>;
        })}
        {cues.map((cu, k) => {
          if (!S.on(cu)) return null;
          const i = W.order[k];
          const a = ez(S, wordF('S0302', 's', k), 12);
          return <div key={k} style={{position: 'absolute', left: RX, top: 580 + k * 84, display: 'flex', alignItems: 'center', gap: 26, opacity: a, transform: `translateX(${(1 - a) * -30}px)`}}>
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 10, padding: '2px 14px'}}>S{k + 1}</div>
            <div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.gold}}>{W.nils[i]}<span style={{color: C.dim}}> ↦ </span><span style={{color: C.text}}>{W.final[i]}</span></div>
          </div>;
        })}
      </div>
      {bad > 0 ? (
        <div style={{position: 'absolute', left: 1080, top: 560, width: 800, opacity: bad}}>
          <div style={{fontFamily: MONO, fontSize: 46, fontWeight: 700}}>{paintSml('[ [4], [[5]] ]')}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 34, opacity: badS4}}>
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.bg, background: C.red, borderRadius: 10, padding: '2px 14px'}}>S4</div>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.red}}>{BAD_ELEM} ≠ {BAD_NEED}</div>
          </div>
          <Lab x={0} y={170} s={24} c={C.dim} o={badS4}>the element against what the list needs</Lab>
        </div>
      ) : null}
      {badR > 0 ? <Reply x={1080} y={830} t={BAD_REPLY} s={22} o={badR} /> : null}
      {badS4 > 0 ? <Mark x={1690} y={652} ok={false} o={badS4} /> : null}
    </>
  );
};

// ================================================================ S0303 Extending the signatures
const TL = TYPE_UNIFY_V2.replace(/^\n/, '').split('\n');
const TYPE2 = TL.slice(0, 15).join('\n'), UNIFY2 = TL.slice(16).join('\n');
const NEW_A = [3, 4, 6, 7, 8, 9], NEW_B = [10, 11, 12, 13]; // 1-based lines new in Version 2
// Version 2's Type functor, ported: substitutions are functions; mkSubst(tv, ty) maps TYVAR tv to ty.
const showC = (t: Ty): string => t === 'INT' ? 'INT' : t === 'BOOL' ? 'BOOL' : (t as any).k === 'LIST' ? `LIST ${/^\w+$/.test(showC((t as any).t)) ? showC((t as any).t) : `(${showC((t as any).t)})`}` : `TYVAR ${(t as any).n}`;
const su = (t: Ty) => apply(new Map([[2, 'INT' as Ty]]), t); // mkSubst(2, INT)
const ARROWS: [Ty, Ty][] = [TV(2), 'INT', TLIST(TV(2))].map(t => [t, su(t)]);
export const S0303: React.FC = () => {
  const S = useS();
  const fS = S.at('sig'), fB = S.at('subst'), fU = S.at('unify'), fC = S.at('cons'), fF = S.at('fns'), fM = S.at('map');
  const typeO = S.on('cons') ? 1 - ez(S, fC, 12) : ez(S, fS, 10);
  const show = (i: number) => NEW_A.includes(i + 1) ? (S.on('sig') ? ez(S, fS + 10 + NEW_A.indexOf(i + 1) * 8, 10) : 0) : NEW_B.includes(i + 1) ? (S.on('subst') ? ez(S, fB + NEW_B.indexOf(i + 1) * 10, 10) : 0) : 1;
  const green = (i: number) => (NEW_A.includes(i + 1) || NEW_B.includes(i + 1)) ? {background: rgba(C.green, 0.12), borderLeft: `6px solid ${C.green}`} : undefined;
  const uO = S.on('unify') ? ez(S, fU, 14) * (S.on('fns') ? 1 - ez(S, fF, 12) : 1) : 0;
  const fPar = wordF('S0303', 'parameter');
  const consO = S.on('cons') ? ez(S, fC, 12) * (S.on('fns') ? 1 - ez(S, fF, 12) : 1) : 0;
  const fU1 = wordF('S0303', 'unifies', 0), fU2 = wordF('S0303', 'unifies', 1);
  const fnO = S.on('fns') ? ez(S, fF + 6, 12) : 0;
  return (
    <>
      <H>Extending the signatures</H>
      {typeO > 0 ? <SmlListing x={60} y={222} w={1040} s={22} code={TYPE2} show={show} lineStyle={green} o={typeO} /> : null}
      {uO > 0 ? (
        <>
          <SmlListing x={1150} y={250} w={720} s={22} code={UNIFY2} o={uO} style={{border: `3px solid ${rgba(C.gold, 0.8)}`, background: `repeating-linear-gradient(45deg, ${rgba(C.gold, 0.06)} 0 12px, transparent 12px 24px), #0d1328`}} />
          <Lab x={1150} y={510} s={26} c={C.gold} o={uO} italic>used, never opened</Lab>
          {S.f >= fPar ? <>
            <Sml1 x={1150} y={580} s={24} t="structure Unify: UNIFY" o={ez(S, fPar, 12) * uO} />
            <Sml1 x={1150} y={620} s={24} t="sharing Unify.Type = Ty" o={ez(S, fPar + 10, 12) * uO} />
            <Lab x={1150} y={668} s={22} o={ez(S, fPar + 16, 12) * uO}>one more parameter of the type checker</Lab>
          </> : null}
        </>
      ) : null}
      {consO > 0 ? <SmlListing x={60} y={222} w={1060} s={20} code={CONS_CASE} o={consO}
        hl={[{at: 'cons', a: 6, b: 7, c: C.teal, until: fU1}, {at: fU1, a: 8, b: 12, c: C.gold, until: fU2}, {at: fU2, a: 13, b: 16, c: C.gold}] as any} /> : null}
      {fnO > 0 ? <SmlListing x={60} y={222} w={1060} s={22} code={TYPE_FCT_V2} o={fnO}
        hl={[{at: 'fns', a: 7, b: 7, c: C.teal, until: 'map'}, {at: 'map', a: 9, b: 15, c: C.gold}] as any} /> : null}
      {S.on('map') ? (
        <>
          <Lab x={1200} y={300} s={30} c={C.text} weight={700} o={ez(S, fM, 12)} style={{fontFamily: MONO}}>{paintSml('mkSubst(2, INT)')}</Lab>
          {ARROWS.map(([a, b], i) => {
            const p = ez(S, fM + 14 + i * 22, 16);
            const y = 400 + i * 130;
            return <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: clamp01(p * 2)}}>
              <Mono x={1200} y={y} s={32} c={C.text}>{showC(a)}</Mono>
              <Svg><Arrow x1={1200 + showC(a).length * 19.2 + 24} y1={y + 24} x2={1560} y2={y + 24} at={fM + 14 + i * 22} color={C.gold} w={4} /></Svg>
              <Mono x={1580} y={y} s={32} c={C.teal} o={clamp01(p * 2 - 1)}>{showC(b)}</Mono>
            </div>;
          })}
          <Illus x={1200} y={800} o={ez(S, fM + 30, 12)} />
        </>
      ) : null}
    </>
  );
};
void FONT;
