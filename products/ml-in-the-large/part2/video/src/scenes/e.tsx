// Chapter 6: building the system (S0601 the build board, S0602 the broken build, pause 6; S0603 separate compilation).
import React from 'react';
import {C, FONT, MONO, H, rgba, useS, Ring} from '../kit';
import {SmlListing, Lab, Mono, Mark, Illus, ez, lerp, clamp01, paintSml} from '../motifs';
import {BUILD, BROKEN, USES, lines} from '../code';
import {Question, BuildBoard, ModBox, DPath, wordF} from './common';
import type {BBlock, BWire} from './common';

const BW = 230, BH = 92;
// ================================================================ S0601 Assembly
export const S0601: React.FC = () => {
  const S = useS();
  const fN = S.at('nullary'), fV = S.at('val'), fS = S.at('sym'), fT = S.at('tt'), fL = S.at('lex'), fP = S.at('parser'), fC = S.at('check'), fR = S.at('trace'), fO = S.at('ok');
  const blocks: BBlock[] = [
    {id: 'Val', x: 1000, y: 300, t: 'Val', sub: 'ValFct()', c: C.gold, f: fV},
    {id: 'Sym', x: 1390, y: 300, t: 'Sym', sub: 'SymFct()', c: C.teal, f: fS},
    {id: 'IntMap', x: 740, y: 300, t: '', sub: 'IntMapFct()', c: C.slate, f: fT},
    {id: 'TTable', x: 900, y: 520, t: 'TTable', sub: 'SymTblFct(...)', c: C.blue, f: fT + 10},
    {id: 'Lex', x: 1520, y: 520, t: 'Lex', sub: 'LexFct(Sym)', c: C.violet, f: fL},
    {id: 'Parser', x: 1210, y: 740, t: 'Parser', sub: 'ParseFct(...)', c: C.blue, f: fP},
  ];
  const wires: BWire[] = [
    {a: 'IntMap', b: 'TTable', f: fT + 16}, {a: 'Val', b: 'TTable', f: fT + 20}, {a: 'Sym', b: 'TTable', f: fT + 24},
    {a: 'Sym', b: 'Lex', f: fL + 8}, {a: 'TTable', b: 'Parser', f: fP + 8}, {a: 'Lex', b: 'Parser', f: fP + 12},
  ];
  const t1 = S.on('trace') ? ez(S, fR, 20) : 0, t2 = S.on('trace') ? ez(S, fR + 14, 20) : 0;
  const trace = [
    {a: 'TTable', b: 'Parser', c: C.teal, p: t1}, {a: 'Sym', b: 'TTable', c: C.teal, p: S.on('trace') ? ez(S, fR + 10, 20) : 0},
    {a: 'Lex', b: 'Parser', c: C.amber, p: t2}, {a: 'Sym', b: 'Lex', c: C.amber, p: S.on('trace') ? ez(S, fR + 24, 20) : 0},
  ];
  const ok = S.on('ok') ? ez(S, fO, 12) : 0;
  const hl = [{at: 'val', a: 1, b: 1, until: 'sym'}, {at: 'sym', a: 2, b: 2, until: 'tt'}, {at: 'tt', a: 3, b: 6, until: 'lex'}, {at: 'lex', a: 7, b: 7, until: 'parser'}, {at: 'parser', a: 8, b: 10, until: 'check'}].map(h => ({...h, c: C.gold}));
  return (
    <>
      <H>Assembly</H>
      {S.on('nullary') ? (
        <div style={{opacity: ez(S, fN, 12)}}>
          <Lab x={100} y={260} s={26} c={C.dim} weight={600}>nullary functors: no formal parameters</Lab>
          <Mono x={100} y={300} s={28} c={C.text}>{paintSml('ValFct()   SymFct()   IntMapFct()')}</Mono>
        </div>
      ) : null}
      {S.on('build') ? <SmlListing x={80} y={380} w={640} s={22} code={BUILD} hl={hl} o={ez(S, S.at('build'), 14)} /> : null}
      <Lab x={740} y={250} s={22} c={C.dim} weight={700} o={S.on('val') ? ez(S, fV, 10) : 0} style={{letterSpacing: 2}}>THE BUILD BOARD</Lab>
      <BuildBoard blocks={blocks} wires={wires} bw={BW} bh={BH} trace={trace} tint={{Parser: {c: C.green, p: ok}, Sym: {c: C.teal, p: S.on('trace') ? ez(S, fR + 30, 12) : 0}}} />
      {S.on('trace') ? <Lab x={740} y={890} w={1100} s={28} c={C.text} weight={600} o={ez(S, fR + 20, 12)}><span style={{fontFamily: MONO, color: C.teal}}>TTable.Sym</span> and <span style={{fontFamily: MONO, color: C.amber}}>Lex.Sym</span> are both <span style={{fontFamily: MONO}}>Sym</span>: the sharing holds</Lab> : null}
      {S.on('ok') ? <Mark x={1460} y={720} ok s={52} o={ok} /> : null}
      {S.on('ok') ? <Lab x={1210} y={950} s={30} c={C.green} o={ok}>accepted</Lab> : null}
    </>
  );
};

// ================================================================ S0602 A broken build
export const S0602: React.FC = () => {
  const S = useS();
  const fQ = S.at('q'), fA = S.at('ans'), fW = S.at('two'), fR = S.at('trace'), fD = S.at('red');
  const ans = S.on('ans') ? ez(S, fA, 12) : 0;
  const blocks: BBlock[] = [
    {id: 'IntMap', x: 740, y: 300, t: '', sub: 'IntMapFct()', c: C.slate, f: fA + 4},
    {id: 'Val', x: 1000, y: 300, t: 'Val', sub: 'ValFct()', c: C.gold, f: fA + 4},
    {id: 'SymA', x: 1260, y: 300, t: '', sub: 'SymFct()', c: C.teal, f: fA + 14},
    {id: 'SymB', x: 1580, y: 300, t: '', sub: 'SymFct()', c: C.amber, f: fW},
    {id: 'TTable', x: 900, y: 520, t: 'TTable', sub: 'SymTblFct(...)', c: C.blue, f: fA + 20},
    {id: 'Lex', x: 1520, y: 520, t: 'Lex', sub: 'LexFct(SymFct())', c: C.violet, f: fW + 8},
    {id: 'Parser', x: 1210, y: 740, t: 'Parser', sub: 'ParseFct(...)', c: C.blue, f: fW + 16},
  ];
  const wires: BWire[] = [
    {a: 'IntMap', b: 'TTable', f: fA + 24}, {a: 'Val', b: 'TTable', f: fA + 24}, {a: 'SymA', b: 'TTable', f: fA + 28},
    {a: 'SymB', b: 'Lex', f: fW + 12}, {a: 'TTable', b: 'Parser', f: fW + 20}, {a: 'Lex', b: 'Parser', f: fW + 20},
  ];
  const tr = (d: number) => (S.on('trace') ? ez(S, fR + d, 20) : 0);
  const trace = [{a: 'TTable', b: 'Parser', c: C.teal, p: tr(0)}, {a: 'SymA', b: 'TTable', c: C.teal, p: tr(10)}, {a: 'Lex', b: 'Parser', c: C.amber, p: tr(14)}, {a: 'SymB', b: 'Lex', c: C.amber, p: tr(24)}];
  const red = S.on('red') ? ez(S, fD, 12) : 0;
  return (
    <>
      <H>A broken build</H>
      <SmlListing x={80} y={S.on('ans') ? lerp(380, 300, ans) : 380} w={640} s={22} code={BROKEN} hl={[{at: 'ans', a: 5, b: 6, c: C.amber}]} />
      {S.on('q') ? <Question x={80} y={250} w={640} o={ez(S, fQ + 4, 10) * (1 - ans)}>What goes wrong?</Question> : null}
      <Ring x={1240} y={600} />
      {ans > 0 ? (
        <>
          <Lab x={740} y={250} s={22} c={C.dim} weight={700} o={ans} style={{letterSpacing: 2}}>THE BUILD BOARD, FROM THIS CODE</Lab>
          <BuildBoard blocks={blocks} wires={wires} bw={BW} bh={BH} trace={trace} tint={{Parser: {c: C.red, p: red}}} />
          {S.on('two') ? <Lab x={80} y={680} w={640} s={28} c={C.text} weight={600} o={ez(S, fW + 20, 12)}>two applications: two structures, two <span style={{fontFamily: MONO}}>sym</span> types</Lab> : null}
          {S.on('red') ? <Mark x={1460} y={720} ok={false} s={52} o={red} /> : null}
          {S.on('red') ? <Lab x={740} y={890} w={1100} s={28} c={C.red} o={ez(S, fD + 10, 12)}>rejected: <span style={{fontFamily: MONO}}>Lex.Sym.sym</span> is not <span style={{fontFamily: MONO}}>TTable.Sym.sym</span></Lab> : null}
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0603 Separate compilation
const FILES = ['symb.sig', 'val.sig', 'symtbl.sig', 'lex.sig', 'parse.sig'];
// ParseFct's uses are the ones in the listing; which files SymTblFct and LexFct read is an example
const MODS = [{t: 'functor SymTblFct', reads: [0, 1, 2]}, {t: 'functor LexFct', reads: [0, 3]}, {t: 'functor ParseFct', reads: [0, 1, 2, 3, 4]}];
export const S0603: React.FC = () => {
  const S = useS();
  const fU = S.at('use'), fF = S.at('fan'), fD = S.at('dup');
  const fan = S.on('fan') ? ez(S, fF, 14) : 0;
  const dup = S.on('dup') ? ez(S, fD, 14) : 0;
  const FY = (i: number) => 290 + i * 116, MY = (j: number) => 270 + j * 230;
  const MX = 1240, MW = 600, MH = 180;
  return (
    <>
      <H>Separate compilation</H>
      {/* the two opening sentences, each set as it is said */}
      {(() => {
        const away = 1 - (S.on('use') ? ez(S, fU, 12) : 0), fE = wordF('S0603', 'even');
        return (
          <>
            <Lab x={100} y={300} w={1400} s={40} c={C.text} weight={600} o={ez(S, 4, 12) * away}>Some implementations keep compiled code between sessions.</Lab>
            <Lab x={100} y={420} w={1720} s={40} c={C.text} weight={600} o={(S.f >= fE ? ez(S, fE, 12) : 0) * away}>Without that, <span style={{color: C.gold}}>signatures</span> and <span style={{color: C.violet}}>functors</span> still let you compile modules separately,</Lab>
            <Lab x={100} y={530} w={1400} s={34} c={C.dim} weight={600} o={(S.f >= fE ? ez(S, fE + 40, 12) : 0) * away}>though the result won't outlive the session.</Lab>
          </>
        );
      })()}
      {S.on('use') ? (
        <>
          <SmlListing x={470} y={270} w={740} s={19} code={USES} o={ez(S, fU, 14) * (1 - 0.85 * fan)} hl={[{at: 'use', a: 1, b: 5, c: C.gold}]} />
          {FILES.map((f, i) => (
            <div key={f} style={{position: 'absolute', left: 90, top: FY(i), width: 300, height: 84, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${rgba(C.gold, 0.8)}`, background: `linear-gradient(${rgba(C.gold, 0.16)}, ${rgba(C.gold, 0.06)}), ${C.bg}`, display: 'flex', alignItems: 'center', paddingLeft: 22, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.green, opacity: ez(S, fU + 6 + i * 5, 10)}}>"{f}"</div>
          ))}
        </>
      ) : null}
      {S.on('fan') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {MODS.map((m, j) => m.reads.map((i, k) => {
              const x1 = 392, y1 = FY(i) + 42, x2 = MX - 2, y2 = MY(j) + 50 + k * 18;
              return <DPath key={j + '-' + i} d={`M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`} p={ez(S, fF + 6 + (j * 5 + k) * 3, 18)} c={rgba(C.gold, 0.7)} w={3} />;
            }))}
          </svg>
          {MODS.map((m, j) => (
            <ModBox key={j} x={MX} y={MY(j)} w={MW} h={MH} name={m.t} c={C.violet} s={24} o={fan}>
              {m.reads.map((i, k) => <Mono key={i} x={26 + (k % 3) * 186} y={30 + Math.floor(k / 3) * 34} s={19} c={C.dim}>{`use "${FILES[i]}"`}</Mono>)}
            </ModBox>
          ))}
          <div style={{position: 'absolute', left: MX, top: MY(2) + MH + 24, opacity: fan}}><Illus x={0} y={0} t="for example" /></div>
          <Lab x={MX + 196} y={MY(2) + MH + 26} s={21} c={C.dim} weight={600} o={fan}>which files SymTblFct and LexFct read</Lab>
        </>
      ) : null}
      {/* a copy of a signature pasted into each module instead, crossed out */}
      {dup > 0 ? MODS.map((m, j) => (
        <div key={j} style={{position: 'absolute', left: MX + MW - 270, top: MY(j) + 96, width: 246, height: 66, boxSizing: 'border-box', borderRadius: 10, border: `2px dashed ${rgba(C.slate, 0.7)}`, background: rgba(C.bg, 0.8), opacity: ez(S, fD + j * 6, 10), fontFamily: MONO, fontSize: 18, color: C.dim, padding: '7px 12px', whiteSpace: 'pre', lineHeight: 1.3}}>
          {'a copy of\nsignature SymSig'}
          <svg width={246} height={66} style={{position: 'absolute', left: 0, top: 0}}><line x1={8} y1={58} x2={238} y2={8} stroke={C.red} strokeWidth={5} strokeLinecap="round" opacity={ez(S, fD + 20 + j * 6, 8)} /></svg>
        </div>
      )) : null}
      {S.on('dup') ? <Lab x={90} y={890} w={1100} s={30} c={C.text} weight={600} o={ez(S, fD + 30, 12)}>One file per signature: no copies to update when it changes.</Lab> : null}
    </>
  );
};
