// Chapters 0–1: cold open (refresher, the plan: the wire and its toggles) and the pieces (interface, syntax, the Interpreter functor).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {SmlListing, Lab, Mono, Mark, ModShape, ez, lerp, clamp01, paintSml, lineY} from '../motifs';
import {INTERPRETER_SIG, GRAMMAR, EXPRESSION_SIG, INTERPRETER_FCT} from '../code';
import {parse, astTree, showExp, interpret1, interpret2} from '../minml';
import {wordF, Wire, AstTree, astPos} from './common';

// ================================================================ S0001 In one minute
const ROWS: {kind: 'structure' | 'signature' | 'functor' | 'sharing'; cue: string; head: string; body: string}[] = [
  {kind: 'structure', cue: 'struct', head: 'structure', body: 'packages declarations under one name'},
  {kind: 'signature', cue: 'sig', head: 'signature', body: "a structure's type; can keep a type abstract"},
  {kind: 'functor', cue: 'functor', head: 'functor', body: 'builds a structure from structures'},
  {kind: 'sharing', cue: 'sharing', head: 'sharing', body: 'demands that two structures or types be the same'},
];
const FEATS = [
  {t: 'arithmetic on integers', w: 'arithmetic'},
  {t: 'if … then … else', w: 'if'},
  {t: 'lists', w: 'lists'},
  {t: 'higher-order functions', w: 'higher-order'},
  {t: 'recursion', w: 'recursion'},
];
export const S0001: React.FC = () => {
  const S = useS();
  const fM = S.at('mini');
  const fNo = wordF('S0001', 'cannot');
  return (
    <>
      <H>In one minute</H>
      {ROWS.map((r, i) => {
        const y = 290 + i * 150;
        const a = S.on(r.cue) ? ez(S, S.at(r.cue), 16) : 0;
        if (a <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: a, transform: `translateX(${(1 - a) * -30}px)`}}>
            {r.kind === 'sharing' ? (
              <>
                <ModShape x={110} y={y} w={66} h={84} kind="structure" color={C.teal} />
                <ModShape x={214} y={y} w={66} h={84} kind="structure" color={C.teal} />
                <div style={{position: 'absolute', left: 178, top: y + 14, width: 34, textAlign: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 800, color: C.teal}}>=</div>
              </>
            ) : <ModShape x={110} y={y} w={170} h={84} kind={r.kind} color={r.kind === 'signature' ? C.gold : r.kind === 'functor' ? C.violet : C.blue} />}
            <Lab x={330} y={y + 2} s={38} c={C.text} weight={800}>{r.head}</Lab>
            <Lab x={330} y={y + 48} s={28} c={C.dim} weight={500}>{r.body}</Lab>
          </div>
        );
      })}
      {S.on('mini') ? (
        <div style={{position: 'absolute', left: 1130, top: 270, width: 690, opacity: ez(S, fM, 16)}}>
          <div style={{boxSizing: 'border-box', borderRadius: 22, padding: '26px 34px', background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.green, 0.5)}`, borderTop: `6px solid ${C.green}`}}>
            <div style={{fontFamily: FONT, fontSize: 50, fontWeight: 800, color: C.text}}>Mini ML</div>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginBottom: 16}}>a small ML, written in ML with modules</div>
            {FEATS.map((ft, i) => {
              const fw = wordF('S0001', ft.w);
              const on = S.f >= fw ? ez(S, fw, 10) : 0;
              return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, height: 60, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: on > 0 ? C.text : rgba(C.text, 0.35)}}>
                <div style={{width: 40, height: 40, borderRadius: 10, border: `3px solid ${on > 0 ? C.green : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.green, fontWeight: 800, fontSize: 30}}><span style={{opacity: on, transform: `scale(${0.5 + 0.5 * on})`}}>✓</span></div>
                {ft.t}
              </div>;
            })}
            {(() => { const g = S.f >= fNo ? ez(S, fNo, 12) : 0; return (
              <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 60, marginTop: 8, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, opacity: 0.25 + 0.5 * g}}>
                <div style={{width: 40, height: 40, borderRadius: 10, border: `3px dashed ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.dim, fontWeight: 800}}>{g > 0 ? '–' : ''}</div>
                <span style={{textDecoration: g > 0.5 ? 'line-through' : undefined}}>declaring types or datatypes</span>
              </div>); })()}
          </div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0002 The plan
export const S0002: React.FC = () => {
  const S = useS();
  const fW = S.at('wire'), fB = S.at('branch'), fT = S.at('toggle'), fI = S.at('interp');
  const draw = S.on('wire') ? ez(S, fW, 40) : 0;
  const branch = S.on('branch') ? ez(S, fB, 30) : 0;
  const tog = S.on('toggle') ? ez(S, fT, 10) : 0;
  // the toggles flick off, then back on
  const fOff = fT + 30, fOn = fT + 90;
  const off = (d: number) => S.f < fOff + d ? 0 : S.f < fOn + d ? ez(S, fOff + d, 8) : 1 - ez(S, fOn + d, 8);
  return (
    <>
      <H>The plan</H>
      {S.on('interp') ? <Lab x={110} y={260} s={30} c={C.dim} weight={600} o={ez(S, fI, 14)}>an interpreter, not a compiler, with a type checker</Lab> : null}
      <Wire draw={draw} branch={branch} toggles={tog} tcOff={off(0)} evOff={off(14)} />
      {S.on('tiny') ? <Lab x={W2.x} y={W2.y} w={520} center s={26} c={C.gold} o={ez(S, S.at('tiny'), 12)}>both start tiny, and grow in steps</Lab> : null}
      {S.on('fixed') ? <Lab x={W2.x} y={W2.y + 40} w={520} center s={26} c={C.gold} o={ez(S, S.at('fixed'), 12)}>developed independently: signatures fixed</Lab> : null}
    </>
  );
};
const W2 = {x: 1110, y: 860};

// ================================================================ S0101 Interface and syntax
const ONE_PLUS_TWO = parse('1+2');
const TREE12 = astTree(ONE_PLUS_TWO);
const TPOS = astPos(TREE12, 1460, 560, 380, 190);
export const S0101: React.FC = () => {
  const S = useS();
  const fI = S.at('iface'), fG = S.at('grammar'), fD = S.at('datatype'), fL = S.at('let');
  const iface = S.on('iface') ? ez(S, fI, 16) : 0;
  const gram = S.on('grammar') ? ez(S, fG, 16) : 0;
  const away = S.on('datatype') ? ez(S, fD, 16) : 0;
  const exprIn = S.on('datatype') ? ez(S, fD + 6, 16) : 0;
  // "1+2": the characters lift out and regroup as the tree's nodes
  const fLift = fD + 40;
  const lift = S.f >= fLift ? ez(S, fLift, 26) : 0;
  const boxes = S.f >= fLift + 22 ? ez(S, fLift + 22, 14) : 0;
  const src = {x: 1300, y: 300};
  const chars = [{c: '1', k: '0'}, {c: '+', k: ''}, {c: '2', k: '1'}];
  const hlLet = S.on('let') ? ez(S, fL, 10) : 0;
  return (
    <>
      <H>Interface and syntax</H>
      <div style={{opacity: 1 - away}}>
        {iface > 0 ? <SmlListing x={110} y={250} w={700} s={30} code={INTERPRETER_SIG} o={iface} /> : null}
        {gram > 0 ? <SmlListing x={110} y={560} w={1440} s={25} code={GRAMMAR} o={gram} line={(i, ln) => <span style={{color: C.slate}}>{ln}</span>} /> : null}
        {iface > 0 ? <Lab x={880} y={300} s={28} c={C.dim} weight={600} o={iface}>string in, string out</Lab> : null}
        {iface > 0 ? <Lab x={880} y={345} s={28} c={C.dim} weight={600} o={iface}>two switches: eval and tc</Lab> : null}
      </div>
      {exprIn > 0 ? (
        <SmlListing x={110} y={236} w={780} s={20} code={EXPRESSION_SIG} o={exprIn}
          lineStyle={i => (lift > 0 && (i === 3 || i === 16)) || (hlLet > 0 && i === 11) ? {background: rgba(i === 11 ? C.teal : C.gold, 0.16), borderLeft: `6px solid ${i === 11 ? C.teal : C.gold}`} : undefined} />
      ) : null}
      {exprIn > 0 ? (
        <>
          <Mono x={src.x - 90} y={src.y - 40} s={64} c={C.green} o={exprIn * (1 - boxes)}>"<span style={{opacity: 1 - clamp01(lift * 3)}}>1+2</span>"</Mono>
          {chars.map((ch, i) => {
            if (lift <= 0) return null;
            const from = {x: src.x - 90 + 38.4 * (i + 1) + 19, y: src.y - 2};
            const to = TPOS[ch.k];
            const x = lerp(from.x, to.x, lift), y = lerp(from.y, to.y, lift);
            return <div key={i} style={{position: 'absolute', left: x - 30, top: y - 40, width: 60, textAlign: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.green, opacity: 1 - boxes}}>{ch.c}</div>;
          })}
          {boxes > 0 ? <AstTree t={TREE12} pos={TPOS} s={28} o={boxes} /> : null}
          {boxes > 0 ? <Mono x={1000} y={830} s={30} c={C.text} o={ez(S, fLift + 40, 14)}>{paintSml(showExp(ONE_PLUS_TWO))}</Mono> : null}
        </>
      ) : null}
      {hlLet > 0 ? <Mono x={1000} y={890} s={26} o={hlLet}>{paintSml('DECLexpr of string * Expression * Expression')}</Mono> : null}
      {hlLet > 0 ? <Lab x={1000} y={936} s={26} c={C.teal} o={hlLet}>a let: the name, the bound expression, the body</Lab> : null}
    </>
  );
};

// ================================================================ S0102 The Interpreter functor
const FS = 19, FX = 60, FY = 224, FW = 1040;
const PARAMS = [
  {name: 'Ty', sig: 'TYPE', chips: [{t: 'Type', g: 'ty'}]},
  {name: 'Value', sig: 'VALUE', chips: [{t: 'Value', g: 'val'}]},
  {name: 'Parser', sig: 'PARSER', chips: [{t: 'E', g: 'exp'}]},
  {name: 'TyCh', sig: 'TYPECHECKER', chips: [{t: 'Exp', g: 'exp'}, {t: 'Type', g: 'ty'}]},
  {name: 'Evaluator', sig: 'EVALUATOR', chips: [{t: 'Exp', g: 'exp'}, {t: 'Val', g: 'val'}]},
];
const GCOL: Record<string, string> = {exp: C.gold, ty: C.teal, val: C.violet};
const RAW = [C.blue, C.amber, C.red, C.green, C.slate, C.violet, C.teal];
// the handle rows (listing lines 22–27) and what each turns into; examples are computed replies
const HANDLES: {line: number; exn: string; ex?: {src: string; reply: string; note?: string}; rule?: string}[] = [
  {line: 22, exn: 'Evaluator.Unimplemented', ex: {src: 'interpret "[1,2]"', note: 'tc off', reply: interpret1('[1,2]', {tc: false})}},
  {line: 23, exn: 'TyCh.NotImplemented msg', ex: {src: 'interpret "[1,2]"', reply: interpret1('[1,2]')}},
  {line: 24, exn: 'Value.Value', rule: '"Run-time error"'},
  {line: 25, exn: 'Parser.Syntax msg', rule: '"Syntax Error: " ^ msg'},
  {line: 26, exn: 'Parser.Lexical msg', rule: '"Lexical Error: " ^ msg'},
  {line: 27, exn: 'TyCh.TypeError(_, msg)', ex: {src: 'interpret "[ [4], [[5]] ]"', note: 'once lists exist', reply: interpret2('[ [4], [[5]] ]')}},
];
export const S0102: React.FC = () => {
  const S = useS();
  const fP = S.at('params'), fS = S.at('share'), fB = S.at('body'), fH = S.at('handle');
  const fTc = wordF('S0102', 't'), fEv = wordF('S0102', 'eval');
  const boxesO = S.on('params') ? 1 - (S.on('handle') ? ez(S, fH, 12) : 0) : 0;
  // the six rows must all light before the scene ends, whatever the voiced length
  const step = Math.max(12, Math.min(34, Math.floor((S.dur - fH - 40) / HANDLES.length)));
  const hRow = S.on('handle') ? Math.min(HANDLES.length - 1, Math.floor((S.f - fH - 10) / step)) : -1;
  const hl = [
    {at: 'params', a: 2, b: 6, c: C.blue, until: 'share'},
    {at: 'share', a: 7, b: 9, c: C.gold, until: 'body'},
    {at: 'body', a: 14, b: 15, c: C.teal},
    {at: fTc, a: 16, b: 17, c: C.teal},
    {at: fEv, a: 18, b: 20, c: C.teal, until: 'handle'},
    ...HANDLES.map((h, i) => ({at: fH + 10 + i * step, a: h.line, b: h.line, c: C.amber})),
  ];
  return (
    <>
      <H>The Interpreter functor</H>
      <SmlListing x={FX} y={FY} w={FW} s={FS} code={INTERPRETER_FCT} hl={hl as any} />
      {boxesO > 0 ? PARAMS.map((p, i) => {
        const a = ez(S, fP + i * 8, 14) * boxesO;
        const y = 236 + i * 150;
        return (
          <ModShape key={i} x={1170} y={y} w={680} h={112} kind="structure" label={`${p.name}: ${p.sig}`} color={C.blue} p={a} labelS={24} o={a}>
            {p.chips.map((c, j) => {
              const g = S.on('share') ? ez(S, fS + 10 + (c.g === 'exp' ? 0 : c.g === 'ty' ? 40 : 70), 16) : 0;
              const raw = RAW[(i * 2 + j) % RAW.length];
              const col = g > 0.5 ? GCOL[c.g] : raw;
              return <div key={j} style={{position: 'absolute', left: 40 + j * 300, top: 34, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, padding: '4px 16px', borderRadius: 10, background: rgba(col, 0.22), border: `3px solid ${col}`, opacity: a}}>{p.name}.{c.t}</div>;
            })}
          </ModShape>
        );
      }) : null}
      {S.on('share') && boxesO > 0 ? (
        <Lab x={1170} y={985} s={24} c={C.gold} o={ez(S, fS + 20, 12) * boxesO}>one <span style={{fontFamily: MONO}}>Expression</span> type; one <span style={{fontFamily: MONO, color: C.teal}}>Type</span>; one <span style={{fontFamily: MONO, color: C.violet}}>Value</span></Lab>
      ) : null}
      {S.on('handle') ? HANDLES.map((h, i) => {
        const a = S.f >= fH + 10 + i * step ? ez(S, fH + 10 + i * step, 12) : 0;
        if (a <= 0) return null;
        const y = 250 + i * 128;
        const cur = i === hRow;
        return (
          <div key={i} style={{position: 'absolute', left: 1150, top: y, width: 720, opacity: a * (cur ? 1 : 0.6), transform: `translateX(${(1 - a) * 30}px)`}}>
            <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.amber}}>{h.exn}</div>
            {h.ex ? <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 600, color: C.dim, marginTop: 2}}>{h.ex.src}{h.ex.note ? <span style={{fontFamily: FONT}}>  ({h.ex.note})</span> : null}</div> : null}
            <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.text, marginTop: 2, whiteSpace: 'pre'}}>→ {h.ex ? `"${h.ex.reply}"` : h.rule}</div>
          </div>
        );
      }) : null}
    </>
  );
};
void Mark; void lineY;
