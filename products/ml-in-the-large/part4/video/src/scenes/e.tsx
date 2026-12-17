// Chapter 5: Version 4 (S0501 the TE lens under barrelDistortion, S0502 pause 12 + waves, S0503 the code: close and instance).
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {waves} from '@remotion/effects/waves';
import {C, FONT, MONO, H, rgba, useS, Ring} from '../kit';
import {SmlListing, Exchange, Lab, Mono, Fx, ez, lerp, clamp01, paintSml} from '../motifs';
import {TYPE_V4, DECL_CASE, SCHEME_CODE} from '../code';
import {parse, typecheck4, typeReply, pr, workedLet, close, instance, apply, TLIST, TV, interpret4} from '../minml';
import type {Scheme, Ty} from '../minml';
import {wordF, Question, Reply, code} from './common';

// ================================================================ S0501 Type environments and type schemes
const TE_INT: Record<string, Scheme> = {x: {vars: [], t: 'INT'}, y: {vars: [], t: 'INT'}};
const TE_BOOL: Record<string, Scheme> = {x: {vars: [], t: 'INT'}, y: {vars: [], t: 'BOOL'}};
const XY_INT = pr(typecheck4(parse('x+y'), undefined, TE_INT));                    // int
const XY_BOOL = typeReply(e => typecheck4(e, undefined, TE_BOOL), 'x+y');          // Type Error: expected int
const LET1 = workedLet('let x = [] in 4 :: x end');
const NIL1 = (() => { const t = typecheck4(parse('[]')); return pr(t, () => "'a1"); })(); // 'a1 list
const EXS = 130, EXX = 330, EXY = 360, ECW = EXS * 0.6;
const LR = 150; // lens radius
/** x + y, with each variable's type under it (the lens shows this layer). */
const XY: React.FC<{tys?: [string, string]; plusRed?: number; dx?: number; dy?: number}> = ({tys, plusRed = 0, dx = 0, dy = 0}) => (
  <div style={{position: 'absolute', left: dx, top: dy}}>
    <div style={{position: 'absolute', left: EXX, top: EXY, fontFamily: MONO, fontSize: EXS, fontWeight: 700, whiteSpace: 'pre', color: C.text, lineHeight: 1}}>
      x <span style={{color: plusRed > 0.5 ? C.red : C.slate}}>+</span> y
    </div>
    {tys ? tys.map((t, i) => <div key={i} style={{position: 'absolute', left: EXX + i * 4 * ECW + ECW / 2 - 100, top: EXY + EXS + 4, width: 200, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: t === 'bool' ? C.amber : C.teal}}>{t}</div>) : null}
  </div>
);
export const S0501: React.FC = () => {
  const S = useS();
  const fT = S.at('te'), fI = S.at('int'), fB = S.at('bool'), fL = S.at('let'), fF = S.at('fresh');
  const te = S.on('te') ? ez(S, fT, 14) : 0;
  const isBool = S.on('bool');
  const yRow = isBool ? ez(S, fB, 10) : 0;
  // the lens: in on "int", sweeps x then y; on "bool" it returns to y
  const lensIn = S.on('int') ? ez(S, fI, 10) * (S.on('let') ? 1 - ez(S, fL, 10) : 1) : 0;
  const sweep = S.on('int') ? ez(S, fI + 6, 50) : 0;
  const xC = EXX + ECW / 2, yC = EXX + 4 * ECW + ECW / 2;
  const lensX = isBool ? lerp(lerp(xC, yC, sweep), yC, ez(S, fB, 14)) : lerp(xC - 60, yC, sweep);
  const lensY = EXY + EXS * 0.75;
  const red = isBool ? ez(S, fB + 20, 8) : 0;
  const tys: [string, string] = [pr('INT'), isBool && yRow > 0.5 ? pr('BOOL') : pr('INT')];
  const top = S.on('let') ? 1 - 0.6 * ez(S, fL, 12) : 1;
  const steps = [
    {cue: 's1', t: <>check {code('[]')}: <span style={{fontFamily: MONO, color: C.gold}}>{NIL1}</span></>},
    {cue: 's2', t: <>bind {code('x')} to the scheme <span style={{fontFamily: MONO, color: C.gold}}>{LET1.schemeOk}</span></>},
    {cue: 's3', t: <>at {code('4 :: x')}, {code('x')} gets <span style={{fontFamily: MONO, color: C.gold}}>{LET1.insts[0].tv} list</span>; <span style={{fontFamily: MONO, color: C.gold}}>{LET1.insts[0].tv} ↦ {LET1.insts[0].to}</span>; type <span style={{fontFamily: MONO, color: C.teal}}>{LET1.type}</span></>},
  ];
  return (
    <>
      <H>Type environments and schemes</H>
      <div style={{opacity: top}}>
        {te > 0 ? <Mono x={110} y={250} s={44} o={te}>{paintSml('tc(TE, e)')}</Mono> : null}
        {te > 0 ? (
          <div style={{position: 'absolute', left: 1290, top: 240, width: 520, opacity: te, boxSizing: 'border-box', padding: '18px 28px', borderRadius: 20, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.06)}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.gold, marginBottom: 8}}>TE</div>
            {S.on('int') ? <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>x <span style={{color: C.dim}}>↦</span> int</div> : null}
            {S.on('int') ? <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>y <span style={{color: C.dim}}>↦</span> <span style={{color: yRow > 0.5 ? C.amber : C.text}}>{yRow > 0.5 ? 'bool' : 'int'}</span></div> : null}
            {!S.on('int') ? <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>free variables ↦ type schemes</div> : null}
          </div>
        ) : null}
        {S.on('int') ? <XY plusRed={red} /> : null}
        {lensIn > 0 ? (
          <div style={{position: 'absolute', left: lensX - LR, top: lensY - LR, width: 2 * LR, height: 2 * LR, borderRadius: LR, overflow: 'hidden', opacity: lensIn, boxShadow: `0 0 0 5px ${C.gold}, 0 18px 40px rgba(0,0,0,0.5)`}}>
            <Fx x={0} y={0} w={2 * LR} h={2 * LR} effects={[barrelDistortion({amount: 0.55})]}>
              <div style={{position: 'absolute', inset: 0, background: C.panel}} />
              <XY tys={tys} plusRed={red} dx={-(lensX - LR)} dy={-(lensY - LR)} />
            </Fx>
          </div>
        ) : null}
        {lensIn > 0 ? <Lab x={lensX - 40} y={lensY + LR + 10} w={80} center s={26} c={C.gold} o={lensIn} style={{fontFamily: MONO}}>TE</Lab> : null}
        {S.on('int') && !isBool ? <Mono x={1290} y={560} s={36} o={ez(S, fI + 56, 12)}>{paintSml('x + y')}<span style={{color: C.dim}}> : </span><span style={{color: C.teal}}>{XY_INT}</span></Mono> : null}
        {isBool ? <Reply x={1290} y={560} t={XY_BOOL} s={30} o={ez(S, fB + 24, 12)} /> : null}
      </div>
      {S.on('let') ? (
        <>
          <Mono x={110} y={640} s={38} o={ez(S, fL, 12)}>{paintSml('let x = [] in 4 :: x end')}</Mono>
          {steps.map((st, i) => S.on(st.cue) ? (
            <div key={i} style={{position: 'absolute', left: 110, top: 720 + i * 72, display: 'flex', gap: 20, alignItems: 'baseline', fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, opacity: ez(S, S.at(st.cue), 12)}}>
              <span style={{fontFamily: MONO, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '0 12px'}}>{i + 1}</span><span>{st.t}</span>
            </div>
          ) : null)}
        </>
      ) : null}
      {S.on('fresh') ? <Lab x={1290} y={940} s={28} c={C.dim} o={ez(S, fF, 12)}>a fresh instance at every lookup</Lab> : null}
    </>
  );
};

// ================================================================ S0502 Using x twice (pause 12)
const SRC2 = 'let x = [] in (4::x)::x end';
const LET2 = workedLet(SRC2);
const XS = [SRC2.indexOf('x', 6), SRC2.lastIndexOf('x')]; // the two occurrences after the binding
const QS = 54, QX = 160, QY = 330, QW = QS * 0.6;
// the scheme's instances rolled out: 'a1 replaced by int, bool, int list (computed by apply)
const SCHEME_T: Ty = TLIST(TV(1));
const ROLL = (['INT', 'BOOL', TLIST('INT')] as Ty[]).map(t => pr(apply(new Map([[1, t]]), SCHEME_T)));
const SCH = {x: 1240, y: 250};
export const S0502: React.FC = () => {
  const S = useS();
  const fQ = S.at('q'), fA = S.at('ans'), fP = S.at('poly'), fF = S.at('form');
  const qO = S.on('ans') ? 1 - ez(S, fA, 10) : ez(S, fQ, 12);
  const a = S.on('ans') ? ez(S, fA + 4, 14) : 0;
  const inst = S.on('ans') ? ez(S, fA + 24, 18) : 0;
  const f2 = wordF('S0502', 'first'), f3 = wordF('S0502', 'whole');
  const pinB = S.on('ans') ? ez(S, fA + 40, 12) : 0;   // 'a3 ↦ int list, the asked one, first
  const pinA = S.f >= f2 ? ez(S, f2, 12) : 0;
  const typ = S.f >= f3 ? ez(S, f3, 12) : 0;
  const poly = S.on('poly') ? ez(S, fP, 40) : 0;
  const form = S.on('form') ? ez(S, fF, 14) : 0;
  const offs = S.on('poly') ? (S.f - fP) * 2.4 : 0;
  return (
    <>
      <H>Using x twice</H>
      {qO > 0 ? <Question x={160} y={300} w={1300} o={qO}>
        In {code(SRC2)}, the last {code('x')} gets the fresh instance <span style={{fontFamily: MONO, color: C.gold}}>{LET2.insts[1].tv} list</span>. What does unification bind <span style={{fontFamily: MONO, color: C.gold}}>{LET2.insts[1].tv}</span> to?
      </Question> : null}
      <Ring x={1700} y={280} />
      {a > 0 ? (
        <div style={{opacity: 1 - 0.55 * form}}>
          <Mono x={QX} y={QY} s={QS} o={a}>{paintSml(SRC2)}</Mono>
          <div style={{position: 'absolute', left: SCH.x, top: SCH.y, opacity: a, padding: '10px 24px', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.gold}}>{LET2.schemeOk}</div>
          <Lab x={SCH.x} y={SCH.y + 84} s={24} o={a}>the scheme of <span style={{fontFamily: MONO}}>x</span></Lab>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {XS.map((c, i) => {
              const tx = QX + c * QW + QW / 2;
              const d = `M${SCH.x + 40 + i * 120},${SCH.y + 66} C${SCH.x - 80},${QY - 90} ${tx + 40},${QY - 80} ${tx},${QY - 4}`;
              return <path key={i} d={d} fill="none" stroke={rgba(C.gold, 0.8)} strokeWidth={4} strokeDasharray="1200 1200" strokeDashoffset={1200 * (1 - inst)} />;
            })}
            {XS.map((c, i) => {
              const tx = QX + c * QW + QW / 2, ly = QY + QS + 30 + i * 130;
              return <line key={'l' + i} x1={tx} y1={QY + QS + 8} x2={tx} y2={ly} stroke={rgba(C.gold, 0.6)} strokeWidth={3} strokeDasharray="6 6" opacity={inst} />;
            })}
          </svg>
          {XS.map((c, i) => {
            const tx = QX + c * QW + QW / 2, ly = QY + QS + 30 + i * 130;
            const pin = i === 0 ? pinA : pinB;
            return <div key={i} style={{position: 'absolute', left: tx - 20, top: ly, display: 'flex', alignItems: 'center', gap: 22, opacity: inst, whiteSpace: 'nowrap'}}>
              <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold}}>{LET2.insts[i].tv} list</span>
              <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: pin, padding: '2px 10px', borderRadius: 8, background: rgba(C.teal, 0.16), border: `2px solid ${rgba(C.teal, 0.7)}`}}>{LET2.insts[i].tv} ↦ {LET2.insts[i].to}</span>
            </div>;
          })}
          {typ > 0 ? <Mono x={QX} y={700} s={44} o={typ}><span style={{color: C.dim}}>type: </span><span style={{color: C.teal}}>{LET2.type}</span></Mono> : null}
        </div>
      ) : null}
      {poly > 0 ? (
        <Fx x={700} y={330} w={1180} h={520} effects={[waves({colors: [C.teal, C.blue, C.violet, C.gold], thickness: 9, gap: 0, angle: 0, offset: offs, amplitude: 7, wavelength: 70, maskToSourceAlpha: true})]}>
          {ROLL.map((t, i) => {
            const p = clamp01(poly * 3 - i * 0.7);
            const x = lerp(SCH.x - 700 + 80, 60 + i * 360, p), y = lerp(-40, 380, p);
            return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 50, fontWeight: 800, color: '#fff', whiteSpace: 'pre', opacity: clamp01(p * 3)}}>{t}</div>;
          })}
        </Fx>
      ) : null}
      {poly > 0 ? <Lab x={760} y={860} s={26} c={C.dim} o={ez(S, fP + 40, 12)}>infinitely many types, one scheme</Lab> : null}
      {form > 0 ? (
        <div style={{position: 'absolute', left: 160, top: 900, opacity: form, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.text}}>
          <span style={{fontFamily: MONO, color: C.gold}}>∀</span><i>α</i><sub>1</sub> … <i>α</i><sub>n</sub>. <i>τ</i>
          <span style={{color: C.dim, fontSize: 30, marginLeft: 30}}>n ≥ 0; so far, every type variable in <i>τ</i> is among the <i>α</i>s</span>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0503 The code
const T1 = TLIST(TV(1));
const SCHEME = close(T1);                                      // ∀'a1. 'a1 list
const INSTS = [instance(SCHEME, 2), instance(SCHEME, 3)].map(t => pr(t)); // 'a2 list, 'a3 list
const ERR1 = interpret4('4 :: y'), ERR2 = interpret4('let x = [] in x + 1 end');
export const S0503: React.FC = () => {
  const S = useS();
  const fS = S.at('sig'), fD = S.at('decl'), fI = S.at('ident'), fC = S.at('close'), fN = S.at('inst'), fT = S.at('te'), fO = S.at('only'), fE = S.at('errs');
  const sig = ez(S, fS, 12);
  const decl = S.on('decl') ? ez(S, fD, 12) : 0;
  const sch = S.on('close') ? ez(S, fC, 12) : 0;
  const zoneO = S.on('errs') ? 1 - ez(S, fE, 10) : 1;
  // close: 'a1 slides from the type into the binder's brackets
  const slide = S.on('close') ? ez(S, fC + 16, 24) : 0;
  // instance: the bound 'a1 is replaced by a fresh one; the number ticks up for each lookup
  const nI = S.on('inst') ? (S.f < fN + 40 ? 0 : 1) : -1;
  const instP = S.on('inst') ? ez(S, fN + 8, 14) : 0;
  return (
    <>
      <H>The code</H>
      <SmlListing x={80} y={222} w={760} s={20} code={TYPE_V4} o={sig} hl={[{at: 'sig', a: 4, b: 6, c: C.green}] as any} />
      {decl > 0 ? <SmlListing x={80} y={452} w={880} s={19} code={DECL_CASE} o={decl}
        hl={[{at: 'decl', a: 1, b: 5, c: C.teal, until: 'ident'}, {at: 'ident', a: 6, b: 9, c: C.teal, until: 'close'}] as any} /> : null}
      {sch > 0 ? <SmlListing x={1000} y={222} w={880} s={18} code={SCHEME_CODE} o={sch}
        hl={[{at: 'close', a: 17, b: 23, c: C.gold, until: 'inst'}, {at: 'inst', a: 3, b: 15, c: C.gold, until: 'te'}] as any} /> : null}
      {S.on('te') ? <Lab x={80} y={735} s={26} c={C.text} o={ez(S, fT, 12)}>new parameter: <span style={{fontFamily: MONO}}>{paintSml('structure TE: ENVIRONMENT')}</span></Lab> : null}
      {S.on('only') ? <Lab x={80} y={780} s={26} c={C.amber} o={ez(S, fO, 12)}>close quantifies every type variable: right only while there is no <span style={{fontFamily: MONO}}>fn</span></Lab> : null}
      {S.on('close') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: zoneO}}>
          <Lab x={80} y={860} s={24} o={sch}>close</Lab>
          <div style={{position: 'absolute', left: 200, top: 850, fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
            <span style={{color: C.gold}}>∀</span>
            <span style={{display: 'inline-block', minWidth: 110, textAlign: 'center', borderBottom: `3px solid ${rgba(C.gold, 0.6)}`, color: C.gold}}>{slide > 0.95 ? SCHEME.vars.map(v => `'a${v}`).join(' ') : ''}</span>
            <span>. </span><span style={{color: C.teal}}>{pr(T1)}</span>
          </div>
          {slide > 0 && slide < 0.95 ? <div style={{position: 'absolute', left: lerp(200 + 26.4 * 5.5, 200 + 26.4 * 1.2, slide), top: 850 - 40 * Math.sin(slide * Math.PI), fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.gold}}>'a1</div> : null}
          {nI >= 0 ? (
            <div style={{position: 'absolute', left: 760, top: 850, display: 'flex', gap: 36, alignItems: 'center', opacity: instP, whiteSpace: 'nowrap'}}>
              <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>instance</span>
              <span style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.dim}}>→</span>
              <span style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.teal}}>{INSTS[nI]}</span>
              {nI === 1 ? <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>next lookup, next number</span> : null}
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on('errs') ? (
        <>
          <Exchange x={80} y={850} input='interpret "4 :: y";' reply={`> val it = "${ERR1}" : string`} f0={fE + 4} s={22} />
          <Exchange x={80} y={945} input='interpret "let x = [] in x + 1 end";' reply={`> val it = "${ERR2}" : string`} f0={Math.max(fE + 40, wordF('S0503', 'let'))} s={22} />
        </>
      ) : null}
    </>
  );
};
void Reply;
