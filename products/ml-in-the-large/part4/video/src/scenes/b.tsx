// Chapter 2: Version 1, the bare type checker (S0201 the sealed Type, S0202 checker + build board + replies, S0203 pause 10).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, Ring} from '../kit';
import {SmlListing, Exchange, Lab, Mono, ModShape, ez, lerp, clamp01, paintSml} from '../motifs';
import {TYPE_V1, TYPECHECKER_V1, TYPE_FCT_V1, BUILD} from '../code';
import {interpret1} from '../minml';
import {wordF, Question, Wire, Toggle, BuildBoard, Reply, PATH_TC, PATH_EV, code} from './common';
import type {BBlock, BWire} from './common';

// ================================================================ S0201 An abstract Type
// Version 1's Type functor, ported: unTypeInt raises Type on anything but INT.
type T1 = 'INT' | 'BOOL';
const unTypeInt = (t: T1): string => { if (t !== 'INT') throw new Error('Type'); return '()'; };
const tryUn = (t: T1) => { try { return unTypeInt(t); } catch (e) { return `raise ${(e as Error).message}`; } };
const UN_BOOL = tryUn('BOOL'); // "raise Type"
const BX = {x: 1090, y: 290, w: 620, h: 380};
const HATCH = [{y: 80, l: 'mkTypeInt', r: 'unTypeInt'}, {y: 250, l: 'mkTypeBool', r: 'unTypeBool'}];
export const S0201: React.FC = () => {
  const S = useS();
  const fA = S.at('abs'), fM = S.at('mk'), fU = S.at('un'), fD = S.at('dep');
  const box = S.on('abs') ? ez(S, fA, 20) : 0;
  // mk: an int goes in through its hatch and becomes a sealed value of type Type
  const mkT = S.on('mk') ? ez(S, fM + 6, 30) : 0;
  const mkDoor = S.on('mk') ? (S.f < fM + 22 ? ez(S, fM, 10) : 1 - ez(S, fM + 30, 10)) : 0;
  // un: a sealed value holding BOOL is pushed at unTypeInt's hatch; the hatch stays shut and Type is raised
  const unT = S.on('un') ? ez(S, fU + 4, 26) : 0;
  const fRaise = wordF('S0201', 'raises') ;
  const raise = S.f >= fRaise + 6 ? ez(S, fRaise + 6, 12) : 0;
  const dep = S.on('dep') ? ez(S, fD, 18) : 0;
  const hl = [{at: 'abs', a: 3, b: 3, c: C.gold, until: 'mk'}, {at: 'mk', a: 5, b: 5, c: C.teal, until: 'un'}, {at: 'un', a: 6, b: 6, c: C.red, until: 'dep'}];
  return (
    <>
      <H>An abstract Type</H>
      <SmlListing x={100} y={260} w={800} s={30} code={TYPE_V1} hl={hl as any} o={S.on('sig') ? ez(S, S.at('sig'), 14) : 0} />
      {S.on('un') ? <Lab x={100} y={760} s={28} c={C.dim} weight={600} o={ez(S, fU + 30, 14) * (1 - dep)}>a common way of hiding implementation details</Lab> : null}
      {box > 0 ? (
        <div style={{position: 'absolute', left: BX.x, top: BX.y, width: BX.w, height: BX.h, opacity: box}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `4px solid ${C.gold}`, background: `repeating-linear-gradient(45deg, ${rgba(C.gold, 0.1)} 0 14px, ${rgba(C.gold, 0.03)} 14px 28px), ${C.panel}`}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.gold}}>type Type</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 208, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>abstract: sealed</div>
          {HATCH.map((h, i) => (
            <React.Fragment key={i}>
              {/* left hatch: mk puts a type in; right hatch: un takes one out */}
              <div style={{position: 'absolute', left: -14, top: h.y, width: 24, height: 70, borderRadius: 6, background: C.panel2, border: `3px solid ${C.teal}`, transformOrigin: 'left center', transform: `scaleX(${i === 0 ? 1 + 1.6 * mkDoor : 1})`}} />
              <div style={{position: 'absolute', right: -14, top: h.y, width: 24, height: 70, borderRadius: 6, background: C.panel2, border: `3px solid ${i === 0 && raise > 0 ? C.red : C.violet}`, boxShadow: i === 0 && raise > 0 ? `0 0 ${24 * raise}px ${rgba(C.red, 0.8)}` : undefined}} />
              <Lab x={-250} y={h.y + 16} w={220} s={24} c={C.teal} style={{textAlign: 'right', fontFamily: MONO}}>{h.l}</Lab>
              <Lab x={BX.w + 30} y={h.y + 16} s={24} c={C.violet} style={{fontFamily: MONO}}>{h.r}</Lab>
            </React.Fragment>
          ))}
        </div>
      ) : null}
      {/* mk: "int" travels into the left hatch and becomes a sealed capsule */}
      {S.on('mk') ? (() => {
        const x = lerp(BX.x - 330, BX.x + 120, mkT), y = BX.y + 80 + 35;
        const sealed = clamp01(mkT * 2 - 1);
        return <div style={{position: 'absolute', left: x - 70, top: y - 32, width: 140, height: 64, borderRadius: 32, boxSizing: 'border-box', border: `3px solid ${sealed > 0.5 ? C.gold : C.teal}`, background: sealed > 0.5 ? `repeating-linear-gradient(45deg, ${rgba(C.gold, 0.3)} 0 8px, ${rgba(C.gold, 0.1)} 8px 16px), ${C.panel}` : rgba(C.teal, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.text}}>{sealed > 0.5 ? 'Type' : 'int'}</div>;
      })() : null}
      {/* un: a sealed value (x-rayed: BOOL inside) stops at unTypeInt's shut hatch */}
      {S.on('un') ? (() => {
        const x = lerp(BX.x + 300, BX.x + BX.w - 90, unT), y = BX.y + 80 + 35;
        return <>
          <div style={{position: 'absolute', left: x - 70, top: y - 32, width: 140, height: 64, borderRadius: 32, boxSizing: 'border-box', border: `3px solid ${C.gold}`, background: `repeating-linear-gradient(45deg, ${rgba(C.gold, 0.22)} 0 8px, ${rgba(C.gold, 0.06)} 8px 16px), ${C.panel}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: rgba(C.text, 0.55)}}>BOOL</div>
          {raise > 0 ? <div style={{position: 'absolute', left: BX.x + BX.w - 330, top: BX.y + BX.h + 14, fontFamily: MONO, fontSize: 38, fontWeight: 800, color: C.red, opacity: raise * (1 - dep), transform: `scale(${0.7 + 0.3 * raise})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>{UN_BOOL}</div> : null}
          {raise > 0 ? <Lab x={BX.x + BX.w - 330} y={BX.y + BX.h + 62} s={22} c={C.dim} o={raise * (1 - dep)}>unTypeInt on a BOOL</Lab> : null}
        </>;
      })() : null}
      {dep > 0 ? (
        <>
          <ModShape x={BX.x} y={760} w={BX.w} h={190} kind="functor" label="functor TypeChecker" color={C.violet} p={dep} labelS={24} />
          <Lab x={BX.x + 70} y={808} s={26} c={C.text} o={dep} style={{fontFamily: MONO}}>{paintSml('structure Ex: EXPRESSION')}</Lab>
          <Lab x={BX.x + 70} y={852} s={26} c={C.text} o={dep} style={{fontFamily: MONO}}>{paintSml('structure Ty: TYPE')}</Lab>
          <Lab x={100} y={800} w={880} s={28} c={C.gold} weight={600} o={ez(S, fD + 20, 14)}>All the checker knows about types is this signature.</Lab>
          <Lab x={100} y={845} w={880} s={28} c={C.dim} weight={600} o={ez(S, fD + 34, 14)}>The representation can change without changing the checker.</Lab>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0202 The checker and the build
const BLINES = BUILD.replace(/^\n/, '').split('\n');
const STMT_START = [1, 2, 3, 4, 6, 7, 9, 14]; // 1-based first line of each declaration (the last is `open`)
const STMT_ID = ['Expression', 'Parser', 'Value', 'Evaluator', 'Ty', 'TyCh', 'Interpreter', 'open'];
// Part 2's board style: rows top to bottom, wires from an argument's bottom edge to its user's top edge.
const BXS = [990, 1290, 1590], BYS = [262, 470, 678];
const BLOCK_DEF: {id: string; col: number; row: number; sub: string; c: string}[] = [
  {id: 'Expression', col: 0, row: 0, sub: 'Expression()', c: C.gold},
  {id: 'Value', col: 1, row: 0, sub: 'Value()', c: C.violet},
  {id: 'Ty', col: 2, row: 0, sub: 'Type()', c: C.teal},
  {id: 'Parser', col: 0, row: 1, sub: 'Parser(...)', c: C.blue},
  {id: 'Evaluator', col: 1, row: 1, sub: 'Evaluator(...)', c: C.blue},
  {id: 'TyCh', col: 2, row: 1, sub: 'TypeChecker(...)', c: C.blue},
  {id: 'Interpreter', col: 1, row: 2, sub: 'Interpreter(...)', c: C.blue},
];
const ARGS: Record<string, string[]> = {Parser: ['Expression'], Evaluator: ['Expression', 'Value'], TyCh: ['Expression', 'Ty'], Interpreter: ['Ty', 'Value', 'Parser', 'TyCh', 'Evaluator']};
const R = {
  one: interpret1('1+2'), tru: interpret1('true'), prod: interpret1('2*3'), off: interpret1('2*3', {tc: false}),
};
export const S0202: React.FC = () => {
  const S = useS();
  const fT = S.at('tc'), fTy = S.at('type'), fB = S.at('build'), fO = S.at('open'), fR = S.at('replies'), fOff = S.at('off'), fN = S.at('next');
  const phaseA = S.on('build') ? 1 - ez(S, fB, 14) : ez(S, fT, 14);
  const fnO = S.on('type') ? ez(S, fTy, 14) : 0;
  // the build: each declaration appears and drops its block; open lights the last one
  const span = Math.max(40, fO - fB - 10);
  const fStmt = (k: number) => k === 7 ? fO : fB + 8 + Math.round((k * span) / 7);
  const lineShow = (i: number) => {
    let k = STMT_START.length - 1;
    while (k > 0 && STMT_START[k] > i + 1) k--;
    return S.f >= fStmt(k) ? ez(S, fStmt(k), 10) : 0;
  };
  const fBlock = (id: string) => fStmt(STMT_ID.indexOf(id)) + 4;
  const blocks: BBlock[] = BLOCK_DEF.map(b => ({id: b.id, x: BXS[b.col], y: BYS[b.row], t: b.id, sub: b.sub, c: b.c, f: fBlock(b.id)}));
  const wires: BWire[] = Object.entries(ARGS).flatMap(([u, as]) => as.map((a, k) => ({a, b: u, f: fBlock(u) + 8 + k * 3})));
  const litP = S.on('open') ? ez(S, fO, 12) : 0;
  const buildO = S.on('build') ? (S.on('replies') ? 1 - ez(S, fR, 12) : 1) : 0;
  const shrink = S.on('replies') ? ez(S, fR, 20) : 0;
  const fTrue = wordF('S0202', 'true'), fTwo = wordF('S0202', 'two', 1);
  const offP = S.on('off') ? ez(S, fOff + 18, 8) : 0;
  return (
    <>
      <H>The checker and the build</H>
      {phaseA > 0 ? (
        <div style={{opacity: phaseA}}>
          <SmlListing x={50} y={222} w={1040} s={19} code={TYPECHECKER_V1}
            hl={[{at: 'num', a: 11, b: 11, c: C.green, until: 'sum'}, {at: 'sum', a: 12, b: 12, c: C.teal, until: wordF('S0202', 'checks')}, {at: wordF('S0202', 'checks'), a: 17, b: 23, c: C.teal, until: 'rest'}, {at: 'rest', a: 13, b: 16, c: C.amber, until: 'type'}] as any} />
          {fnO > 0 ? <SmlListing x={1130} y={260} w={750} s={21} code={TYPE_FCT_V1} o={fnO} title="Version 1's types" /> : null}
          {fnO > 0 ? <Lab x={1130} y={640} w={750} s={26} c={C.dim} weight={600} o={ez(S, fTy + 16, 12)}>two constructors: <span style={{fontFamily: MONO, color: C.text}}>INT</span> and <span style={{fontFamily: MONO, color: C.text}}>BOOL</span></Lab> : null}
        </div>
      ) : null}
      {buildO > 0 ? <SmlListing x={50} y={232} w={925} s={20} code={BUILD} show={lineShow} o={buildO}
        lineStyle={i => i === 13 && S.on('open') ? {background: rgba(C.gold, 0.16 * ez(S, fO, 10))} : undefined} /> : null}
      {S.on('build') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '1880px 220px', transform: `scale(${lerp(1, 0.55, shrink)})`}}>
          <Lab x={990} y={222} s={22} c={C.dim} weight={700} o={ez(S, fB, 10)} style={{letterSpacing: 2}}>THE BUILD BOARD</Lab>
          <BuildBoard blocks={blocks} wires={wires} bw={230} bh={92} tint={{Interpreter: {c: C.gold, p: litP}}} />
        </div>
      ) : null}
      {S.on('replies') ? (
        <>
          <Exchange x={60} y={290} input='interpret "1+2";' reply={`> val it = "${R.one}" : string`} f0={fR + 4} s={24} />
          <Exchange x={60} y={395} input='interpret "true";' reply={`> val it = "${R.tru}" : string`} f0={Math.max(fR + 30, fTrue)} s={24} />
          <Exchange x={60} y={500} input='interpret "2*3";' reply={`> val it = "${R.prod}" : string`} f0={Math.max(fR + 60, fTwo)} s={24} />
        </>
      ) : null}
      {S.on('off') ? (
        <>
          <Exchange x={60} y={625} input="tc := false;" f0={fOff} s={24} />
          <Toggle x={560} y={642} label="tc" off={offP} s={0.8} o={ez(S, fOff, 8)} />
          <Exchange x={60} y={700} input='interpret "2*3";' reply={`> val it = "${R.off}" : string`} f0={fOff + 30} s={24} />
        </>
      ) : null}
      {S.on('next') ? <Lab x={60} y={860} s={30} c={C.gold} o={ez(S, fN, 14)}>Next, and easy: <span style={{fontFamily: MONO}}>true</span>, <span style={{fontFamily: MONO}}>false</span> and <span style={{fontFamily: MONO}}>*</span></Lab> : null}
    </>
  );
};

// ================================================================ S0203 Lists in the bare system (pause 10)
const L12 = {on: interpret1('[1,2]'), off: interpret1('[1,2]', {tc: false})};
export const S0203: React.FC = () => {
  const S = useS();
  const fQ = S.at('q'), fA = S.at('ans'), fOff = S.at('off');
  const qO = S.on('ans') ? 1 - ez(S, fA, 10) : ez(S, fQ, 12);
  const wire = S.on('ans') ? ez(S, fA, 18) : 0;
  const t1 = S.on('ans') ? ez(S, fA + 14, 40) : 0;
  const hit = S.f >= fA + 54;
  const offP = S.on('off') ? ez(S, fOff, 8) : 0;
  const t2 = S.on('off') ? ez(S, fOff + 12, 34) : 0;
  const hit2 = S.on('off') && S.f >= fOff + 46;
  const reply = hit2 ? L12.off : hit ? L12.on : null;
  const rO = hit2 ? ez(S, fOff + 46, 10) : hit ? ez(S, fA + 54, 10) * (S.on('off') ? 1 - ez(S, fOff, 6) : 1) : 0;
  return (
    <>
      <H>Lists in the bare system</H>
      {qO > 0 ? <Question x={110} y={300} w={1300} o={qO}>
        In the bare system, the type checker knows only integer constants and <span style={{fontFamily: MONO}}>+</span>. What does {code('interpret "[1,2]"')} reply?
      </Question> : null}
      <Ring x={1700} y={280} />
      {S.on('ans') ? (
        <>
          <Mono x={110} y={250} s={30} c={C.dim} o={wire}>{paintSml('interpret "[1,2]"')}</Mono>
          <Wire draw={1} branch={1} toggles={1} tcOff={offP} o={wire} input='"[1,2]"'
            token={{s: '"[1,2]"', path: S.on('off') ? PATH_EV : PATH_TC, t: S.on('off') ? t2 : t1, o: S.on('off') ? 1 : 1}}
            hot={{tc: hit && !S.on('off') ? C.red : undefined, ev: hit2 ? C.red : undefined}} />
          {reply ? <Reply x={160} y={880} w={1600} center t={reply} s={38} o={rO} /> : null}
          {hit && !S.on('off') ? <Lab x={160} y={940} w={1600} center s={26} c={C.dim} o={rO}>the type is worked out before the value</Lab> : null}
        </>
      ) : null}
    </>
  );
};
void Toggle; void Mono;
