// Chapter 3: The modules system in practice (S0301–S0305): the parser's four units, wired by hand, rebuilt as
// functors and linked by application, sharing, and generativity.
import React from 'react';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, In, H, Ring, rgba, useS} from '../kit';
import {Session, Exchange, Reply, exReplyAt, Fx, Mono, Cap, Illus, Question, paintML, lerp, ERRC, TYC, VALC, KWC} from '../motifs';
import {Machine, Listing, SIGC, STRC, FUNC} from '../mod5';
import {PROGRAMS} from '../programs';
import {runAll, ex, val0, same, Pill} from './common';

/** A unit box: a structure (solid slate rim) or a piece known only by its signature (dashed blue rim), name on the lintel. */
export const Unit: React.FC<{x: number; y: number; w: number; h: number; name: string; dashed?: boolean; c?: string; o?: number; glow?: number; fill?: string; s?: number; children?: React.ReactNode}> = ({x, y, w, h, name, dashed, c = dashed ? SIGC : STRC, o = 1, glow = 0, fill, s = 24, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px ${dashed ? 'dashed' : 'solid'} ${rgba(c, 0.85)}`, background: fill ?? rgba(C.bg, 0.6), boxShadow: glow ? `0 0 ${36 * glow}px ${rgba(c, 0.9 * glow)}` : undefined}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{name}</div>
    {children}
  </div>
);
const SIG_TEXTS = PROGRAMS.parserSigs.split(';;').map(x => x.trim());

// ---------------------------------------------------------------- S0301 Four units
export const S0301: React.FC = () => {
  const S = useS();
  const nest = S.ease('nest', 30);
  const cardsO = 1 - S.lin('nest', 12);
  const PX = 330, PY = 280, PW = 1260, PH = 640;
  return (
    <>
      <H>Four units</H>
      {cardsO > 0 ? SIG_TEXTS.map((t, i) => (
        <Listing key={i} x={i % 2 ? 990 : 100} y={i < 2 ? 250 : 540} w={830} code={t} s={21} at="four" d={i * 5} o={cardsO} lh={1.36} />
      )) : null}
      {S.on('nest') ? (
        <div style={{position: 'absolute', inset: 0, opacity: nest}}>
          <Unit x={PX} y={PY} w={PW} h={PH} name="the parser : PARSER" s={28} />
          {[0, 1].map(i => {
            const ux = PX + 60 + i * 600, uy = PY + 100, uw = 540, uh = 480;
            return (
              <Unit key={i} x={ux} y={lerp(uy + 40, uy, nest)} w={uw} h={uh} name={i ? 'the symbol table : SYMBOLTABLE' : 'the abstract syntax : ABSTSYNTAX'} s={23}>
                <Unit x={uw / 2 - 170} y={uh - 210} w={340} h={170} name="symbols : SYMBOL" c={C.violet} s={23} fill={rgba(C.violet, 0.12)} />
              </Unit>
            );
          })}
        </div>
      ) : null}
      <In at="sigs" x={100} y={250} w={1700} from="fade"><Cap x={0} y={0} w={1700} s={30} c={C.text} o={1 - S.lin('four', 8)}>input string <span style={{color: C.amber}}>→</span> parser <span style={{color: C.amber}}>→</span> abstract syntax tree, with each symbol recorded in a symbol table</Cap></In>
      <In at="nest" d={30} x={PX} y={PY + PH + 14} w={600} from="fade"><Cap x={0} y={0} w={600} s={24}>a box inside another: used essentially by it</Cap></In>
      <In at="idealized" x={PX + PW - 300} y={PY + PH + 14} w={320} from="fade"><Illus x={0} y={0} t="abbreviated and idealized" /></In>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Wired by hand
const sH = runAll(new Session(), PROGRAMS.parserSigs);
runAll(sH, PROGRAMS.handWired);
const E32 = ex(sH, PROGRAMS.handEnter);
runAll(sH, PROGRAMS.handTwo);
const E32b = ex(sH, PROGRAMS.handEnter2);
same(E32.lines[0].k, 'val', 'hand-wired call type-checks');
same(E32b.lines[0].k, 'tyerr', 'with two Symbols it does not');
const IDNAME_T = val0(ex(sH, 'AbstSyntax.idname;')).type;           // AbstSyntax.term -> Symbol.symbol
const CALL = 'SymbolTable.lookup(AbstSyntax.idname(t), symtable)';
export const S0302: React.FC = () => {
  const S = useS();
  const two = S.ease('two', 24);
  const iL = S.lin('idname', 10) * (1 - S.lin('lookup', 10)), lL = S.lin('lookup', 10) * (1 - S.lin('two', 10));
  const SX = 110, SY = 330, SW = 330, SH = 150;
  const S2Y = 565;
  const AS = {x: 640, y: 300, w: 540, h: 260}, ST = {x: 1240, y: 300, w: 560, h: 260};
  const rowAt = (u: typeof AS) => ({x: u.x + 30, y: u.y + u.h - 100, w: u.w - 60});
  const ra = rowAt(AS), rt = rowAt(ST);
  const stTarget = {x: SX + SW, y: lerp(SY + SH / 2, S2Y + SH / 2, two)};
  const red = S.lin('two', 10, 20);
  return (
    <>
      <H>Wired by hand</H>
      <Unit x={SX} y={SY} w={SW} h={SH} name="structure Symbol" c={C.violet} fill={rgba(C.violet, 0.12)} glow={Math.max(iL, lL)} />
      <Mono x={SX + 30} y={SY + 70} s={22} c={C.dim}>type symbol …</Mono>
      {S.on('two') ? <Unit x={SX} y={lerp(SY, S2Y, two)} w={SW} h={SH} name="structure Symbol2" c={C.violet} fill={rgba(C.violet, 0.12)} o={two} glow={0} /> : null}
      <Unit x={600} y={250} w={1240} h={360} name="structure Parser" s={26} />
      <Unit x={AS.x} y={AS.y} w={AS.w} h={AS.h} name="structure AbstSyntax" />
      <Unit x={ST.x} y={ST.y} w={ST.w} h={ST.h} name="structure SymbolTable" />
      {[ra, rt].map((r, i) => (
        <div key={i} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: 54, borderRadius: 12, border: `2.5px solid ${rgba(STRC, 0.8)}`, background: rgba(STRC, 0.12), display: 'flex', alignItems: 'center', padding: '0 14px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 23, whiteSpace: 'pre'}}>
          {paintML(i === 1 && S.on('two') && two > 0.5 ? 'structure Symbol = Symbol2' : 'structure Symbol = Symbol')}
        </div>
      ))}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M ${ra.x} ${ra.y + 27} C ${ra.x - 120} ${ra.y + 27}, ${SX + SW + 120} ${SY + SH / 2}, ${SX + SW} ${SY + SH / 2}`} fill="none" stroke={iL > 0 ? C.gold : rgba(C.violet, 0.7)} strokeWidth={iL > 0 ? 6 : 4} />
        <path d={two > 0 ? `M ${rt.x + 40} ${rt.y + 54} L ${rt.x + 40} 640 L ${SX + SW} 640` : `M ${rt.x + 40} ${rt.y + 54} L ${rt.x + 40} 640 L ${SX + SW / 2} 640 L ${SX + SW / 2} ${SY + SH}`} fill="none" stroke={lL > 0 ? C.gold : rgba(C.violet, 0.7)} strokeWidth={lL > 0 ? 6 : 4} />
      </svg>
      <In at="line" x={130} y={740} w={1700} from="up">
        <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 600, whiteSpace: 'pre', color: red ? ERRC : C.text}}>
          <span style={{color: red ? ERRC : lL ? C.gold : C.text}}>SymbolTable.lookup</span>(<span style={{color: red ? ERRC : iL ? C.gold : C.text}}>AbstSyntax.idname</span>(t), symtable)
        </div>
      </In>
      {S.on('idname') && !S.on('two') ? <Cap x={130} y={806} w={1600} s={28} o={S.lin('idname', 10)}>idname : <span style={{fontFamily: MONO, color: TYC}}>{IDNAME_T}</span>{S.on('lookup') ? <>   ·   lookup takes a <span style={{fontFamily: MONO, color: TYC}}>Symbol.symbol</span>: the same Symbol</> : null}</Cap> : null}
      <Exchange x={130} y={870} e={S.on('two') ? E32b : E32} at="lookup" d={20} s={24} typed={S.on('two')} />
    </>
  );
};

// ---------------------------------------------------------------- S0303 Rebuilding after a bug fix
type UB = {id: string; name: string; fun: string; x: number; y: number; dep: boolean};
const UNITS: UB[] = [
  {id: 'sym', name: 'Symbol', fun: 'SymbolFun', x: 130, y: 380, dep: false},
  {id: 'abs', name: 'AbstSyntax', fun: 'AbstSyntaxFun', x: 600, y: 270, dep: false},
  {id: 'tab', name: 'SymbolTable', fun: 'SymbolTableFun', x: 600, y: 490, dep: true},
  {id: 'par', name: 'Parser', fun: 'ParserFun', x: 1100, y: 380, dep: true},
];
const UW = 360, UH = 120;
const EDGES: [string, string][] = [['abs', 'sym'], ['tab', 'sym'], ['par', 'abs'], ['par', 'tab']];
const sL = runAll(new Session(), PROGRAMS.parserSigs);
runAll(sL, PROGRAMS.parserFuns); runAll(sL, PROGRAMS.piecesSig); runAll(sL, PROGRAMS.parserFun); runAll(sL, PROGRAMS.link);
same(String(sL.stampOf('Pieces.SymbolTable.Symbol.symbol') === sL.stampOf('Pieces.AbstSyntax.Symbol.symbol')), 'true', 'linked pieces share one Symbol');
const L33a = `functor SymbolFun() : SYMBOL = struct … end
functor AbstSyntaxFun(Symbol : SYMBOL) : ABSTSYNTAX = struct … end
functor SymbolTableFun(Symbol : SYMBOL) : SYMBOLTABLE = struct … end
functor ParserFun(Pieces : PARSER_PIECES) : PARSER = struct … end`;
const L33b = PROGRAMS.link.split(';;').map(x => x.trim()).join('\n');
const center = (u: UB) => ({x: u.x + UW / 2, y: u.y + UH / 2});
const byId = (id: string) => UNITS.find(u => u.id === id)!;
const UnitBox: React.FC<{u: UB; grey?: boolean; o?: number}> = ({u, grey, o = 1}) => (
  <div style={{position: 'absolute', left: u.x, top: u.y, width: UW, height: UH, opacity: o, borderRadius: 18, boxSizing: 'border-box', border: `3px solid ${grey ? '#6b7280' : '#e8ecf7'}`, background: grey ? '#2a2f3a' : '#e8ecf7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: MONO, fontWeight: 700}}>
    <div style={{fontSize: 30, color: grey ? '#9aa1ae' : '#141a2e'}}>{u.name}</div>
    <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: grey ? '#9aa1ae' : '#4a5270'}}>{grey ? 'recompile' : 'compiled'}</div>
  </div>
);
/** The units as functor machines (the recurring machine, small), with their application order lit by `lit`. */
const MiniMachines: React.FC<{at: string; lit?: (id: string) => number; blur?: (id: string) => number}> = ({at, lit = () => 0, blur}) => (
  <>
    {UNITS.map(u => {
      const m = <Machine x={u.x + 40} y={u.y - 10} w={UW - 80} h={UH + 20} name={u.fun} inSig="" inSlots={u.id === 'sym' ? [] : u.id === 'par' ? ['pcs'] : ['sym']} outSlots={[{sym: 'sym', abs: 'syn', tab: 'tab', par: 'par'}[u.id]!]} at={at} s={24} glow={lit(u.id)} />;
      const b = blur?.(u.id) ?? 0;
      return b > 0 ? <Fx key={u.id} x={u.x - 60} y={u.y - 60} w={UW + 120} h={UH + 120} effects={[zoomBlur({amount: 60 * b, center: [0.5, 0.5], samples: 24})]}><div style={{position: 'absolute', left: -(u.x - 60), top: -(u.y - 60), width: 1920, height: 1080}}>{m}</div></Fx> : <React.Fragment key={u.id}>{m}</React.Fragment>;
    })}
  </>
);
const Wires: React.FC<{p?: (i: number) => number; c?: string}> = ({p = () => 1, c = rgba(C.slate, 0.8)}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    {EDGES.map(([a, b], i) => {
      const A = center(byId(a)), B = center(byId(b));
      const q = p(i);
      if (q <= 0) return null;
      // drawn from the used unit to its user: Symbol feeds the syntax and the table, which feed the parser
      const x1 = B.x + UW / 2, y1 = B.y, x2 = A.x - UW / 2, y2 = A.y;
      return <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, q)} y2={lerp(y1, y2, q)} stroke={c} strokeWidth={5} strokeLinecap="round" />;
    })}
  </svg>
);
export const S0303: React.FC = () => {
  const S = useS();
  const machines = S.on('never');
  const sweep = S.lin('sweep', 40);
  const count = Math.round(4800 * S.ease('sweep', 50, 10));
  const PATCH = center(byId('tab'));
  const lit = (id: string) => id === 'sym' ? S.lin('l1', 10) : id === 'abs' || id === 'tab' ? S.lin('l2', 10) : S.lin('l3', 10);
  return (
    <>
      <H>Rebuilding after a bug fix</H>
      {!machines ? (
        <>
          <Wires />
          {UNITS.filter(u => !u.dep).map(u => <UnitBox key={u.id} u={u} />)}
          {/* the dependents: grey underneath, white on top, swept away round the patch */}
          {UNITS.filter(u => u.dep).map(u => <UnitBox key={u.id + 'g'} u={u} grey />)}
          <Fx x={0} y={200} w={1920} h={560} effects={S.on('sweep') ? [radialWipe({progress: sweep, center: [PATCH.x / 1920, (PATCH.y - 200) / 560], startAngle: 0, feather: 10})] : []}>
            <div style={{position: 'absolute', left: 0, top: -200, width: 1920, height: 1080}}>{UNITS.filter(u => u.dep).map(u => <UnitBox key={u.id} u={u} />)}</div>
          </Fx>
          {S.on('patch') ? <div style={{position: 'absolute', left: PATCH.x + 110, top: PATCH.y - 70, opacity: S.lin('patch', 8), transform: `scale(${1.4 - 0.4 * S.sp('patch')}) rotate(-12deg)`}}><Pill c={C.amber} s={26} style={{background: '#2b1d0c'}}>bug fix</Pill></div> : null}
          {S.on('sweep') ? <div style={{position: 'absolute', left: 1540, top: 420, opacity: S.lin('sweep', 10)}}>
            <div style={{fontFamily: MONO, fontSize: 54, fontWeight: 800, color: C.amber}}>{count.toLocaleString('en-US')}</div>
            <Cap x={0} y={66} w={320} s={22}>lines to recompile</Cap>
            <Illus x={0} y={110} />
          </div> : null}
        </>
      ) : (
        <>
          <Wires p={i => i < 2 ? S.ease('l2', 18, i * 6) : S.ease('l3', 18, (i - 2) * 6)} c={rgba(C.gold, 0.9)} />
          <MiniMachines at="never" lit={lit} />
          {S.on('loader') ? <div style={{position: 'absolute', left: 120, top: 220, width: 1400, height: 430, borderRadius: 26, border: `3px dashed ${rgba(C.gold, 0.8)}`, opacity: S.lin('loader', 10)}}>
            <div style={{position: 'absolute', right: 24, top: 10}}><Pill c={C.gold} s={26}>a linking loader</Pill></div>
          </div> : null}
        </>
      )}
      <Listing x={100} y={680} w={1010} code={L33a} s={19} at="never" d={10} />
      <Listing x={1150} y={680} w={680} code={L33b} s={19} at="link" hl={[{at: 'l1', a: 1, b: 1, out: 'l2'}, {at: 'l2', a: 2, b: 5, out: 'l3'}, {at: 'l3', a: 6, b: 6}]} />
    </>
  );
};

// ---------------------------------------------------------------- S0304 Sharing
const sP = runAll(new Session(), PROGRAMS.parserSigs);
runAll(sP, PROGRAMS.parserFuns);
const E34no = ex(sP, PROGRAMS.parserFunNoSharing);
runAll(sP, PROGRAMS.piecesSig);
const E34ok = ex(sP, PROGRAMS.parserFun);
runAll(sP, PROGRAMS.piecesSigT);
const E34t = ex(sP, PROGRAMS.parserFunT);
same(E34no.lines[0].k, 'tyerr', 'ParserFun without sharing is rejected');
same(E34ok.lines[0].k + E34t.lines[0].k, 'typetype', 'ParserFun with structure or type sharing is accepted');
const ERR34 = E34no.lines[0] as any;
const SYMROWS = ['type symbol', 'val mksymbol', 'val eqsymbol'];
export const S0304: React.FC = () => {
  const S = useS();
  const M = {x: 440, y: 270, w: 1040, h: 500};
  const merge = S.ease('sharing', 30, 20) * (1 - S.ease('typeshare', 20));
  void 0;
  const tmerge = S.ease('typeshare', 30, 24);
  const typeOn = S.on('typeshare');
  const red = S.on('red') && !S.on('sharing');
  const ok = S.on('sharing');
  const A = {x: 500, y: 350, w: 440, h: 330}, B = {x: 980, y: 350, w: 440, h: 330};
  const subW = 300, subH = typeOn ? 170 : 110;
  const subY = A.y + A.h - subH - 20;
  const aX = A.x + (A.w - subW) / 2, bX = B.x + (B.w - subW) / 2;
  const mid = (A.x + B.x + B.w) / 2 - subW / 2;
  return (
    <>
      <H>Sharing</H>
      <Machine {...M} name="ParserFun" inSig="PIECES" outSig="PARSER" inSlots={['pcs']} outSlots={['par']} at="inside" s={30} nameTop c={red ? ERRC : ok ? C.green : FUNC} />
      <Unit x={A.x} y={A.y} w={A.w} h={A.h} name="AbstSyntax : ABSTSYNTAX" dashed s={22} />
      <Unit x={B.x} y={B.y} w={B.w} h={B.h} name="SymbolTable : SYMBOLTABLE" dashed s={22} />
      {/* each piece's Symbol: two sub-boxes, which sharing merges into one */}
      {[aX, bX].map((x0, i) => {
        const x = typeOn ? x0 : lerp(x0, mid, merge);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: subY, width: subW, height: subH, borderRadius: 14, border: `3px ${ok && !typeOn ? 'solid' : 'dashed'} ${rgba(C.violet, 0.9)}`, background: rgba(C.violet, 0.12), opacity: i === 1 && merge > 0.98 ? 0 : 1}}>
            <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, marginTop: 6}}>Symbol : SYMBOL</div>
            {typeOn ? SYMROWS.map((r, k) => {
              const dx = k === 0 ? (mid - x0) * tmerge : 0;
              return <div key={k} style={{position: 'absolute', left: 16 + dx, top: 42 + k * 40, fontFamily: MONO, fontSize: 21, whiteSpace: 'pre', padding: '2px 8px', borderRadius: 8, background: k === 0 ? rgba(C.green, 0.15 * tmerge) : undefined, border: k === 0 && tmerge > 0 ? `2px solid ${rgba(C.green, tmerge)}` : '2px solid transparent'}}>{paintML(r)}</div>;
            }) : null}
          </div>
        );
      })}
      {ok && !typeOn && merge > 0.98 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={A.x + A.w / 2} y1={A.y + 80} x2={mid + 60} y2={subY} stroke={rgba(C.violet, 0.8)} strokeWidth={4} />
        <line x1={B.x + B.w / 2} y1={B.y + 80} x2={mid + subW - 60} y2={subY} stroke={rgba(C.violet, 0.8)} strokeWidth={4} />
      </svg> : null}
      <In at="inside" d={14} x={M.x + 40} y={M.y + M.h - 64} w={M.w - 80} from="fade">
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, whiteSpace: 'pre', color: red ? ERRC : ok ? C.green : C.text}}>lookup(idname(t), symtable)</div>
      </In>
      {red ? <div style={{position: 'absolute', left: 130, top: 800, fontFamily: MONO, fontSize: 24, color: ERRC, lineHeight: 1.45, opacity: S.lin('red', 10, 10), whiteSpace: 'pre'}}>
        <div>Looking for a: <b>{ERR34.want}</b></div><div>I have found a: <b>{ERR34.got}</b></div>
        <div style={{fontFamily: FONT, fontWeight: 700, marginTop: 6}}>ParserFun is rejected</div>
      </div> : null}
      {ok ? <div style={{position: 'absolute', left: 130, top: 800, opacity: S.lin('sharing', 10)}}>
        <div style={{fontFamily: MONO, fontSize: 26, whiteSpace: 'pre', lineHeight: 1.5}}>
          {paintML(typeOn ? 'sharing type SymbolTable.Symbol.symbol = AbstSyntax.Symbol.symbol' : 'sharing SymbolTable.Symbol = AbstSyntax.Symbol')}
        </div>
        <div style={{fontFamily: MONO, fontSize: 26, marginTop: 8, opacity: S.lin(typeOn ? 'typeshare' : 'sharing', 10, 40)}}>
          <span style={{color: C.dim}}>&gt; </span>{(typeOn ? (E34t.lines[0] as any) : (E34ok.lines[0] as any)).text.replace('ParserFunT', 'ParserFun')}<span style={{fontFamily: FONT, color: C.green, fontWeight: 800}}>   type-checks</span>
        </div>
      </div> : null}
      {ok ? <Cap x={1500} y={810} w={380} s={24} c={C.text} o={S.lin(typeOn ? 'typeshare' : 'sharing', 10)}>{typeOn ? 'type sharing: just the one type' : 'structure sharing: the same Symbol'}</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0305 When sharing fails (pause beat 3)
const sG = new Session();
const twice = PROGRAMS.twice.split(';;').map(x => x.trim());
sG.run(twice[0] + ';'); const ST1 = sG.stampOf('symbol');
sG.run(twice[2] + ';'); const ST2 = sG.stampOf('symbol');
same(String(ST1 !== ST2), 'true', 'each evaluation of a datatype declaration makes a new type');
const sQ = runAll(new Session(), PROGRAMS.parserSigs);
runAll(sQ, PROGRAMS.parserFuns); runAll(sQ, PROGRAMS.piecesSig);
const E35 = ex(sQ, PROGRAMS.twoSymbols);
runAll(sQ, PROGRAMS.twoSymbolsUnchecked);
const QA = sQ.stampOf('P2.SymbolTable.Symbol.symbol'), QB = sQ.stampOf('P2.AbstSyntax.Symbol.symbol');
same(String(QA !== QB), 'true', 'two SymbolFun() applications: two types');
same(E35.lines[0].k, 'tyerr', 'the sharing fails');
/** Serial numbers in order of creation (the engine's stamps are internal; their order is what's shown). */
const serial = (a: number, b: number): [number, number] => (a < b ? [1, 2] : [2, 1]);
const [N1, N2] = serial(ST1, ST2), [QN_T, QN_A] = serial(QA, QB);
const Q35 = `struct
  structure SymbolTable = SymbolTableFun(SymbolFun())
  structure AbstSyntax  = AbstSyntaxFun(SymbolFun())
end`;
const Stamp: React.FC<{n: number; c?: string; p?: number}> = ({n, c = C.amber, p = 1}) => (
  <span style={{display: 'inline-block', marginLeft: 12, padding: '0 12px', borderRadius: 8, border: `3px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 800, transform: `rotate(-8deg) scale(${1.6 - 0.6 * p})`, opacity: p}}>#{n}</span>
);
export const S0305: React.FC = () => {
  const S = useS();
  const qOn = S.on('question');
  const fadeQ = 1 - S.lin('question', 10);
  const ans = S.on('answer') && !S.on('fix');
  const near = S.ease('fails', 30);
  const fixOn = S.on('fix');
  const reK = ['l1', 'l2', 'l2b', 'l3'];
  // the applications run again in quick succession, each with a zoom blur: reapplied, not recompiled
  const pulse = (i: number) => { const t0 = S.at('reapply', 6 + i * 16); const x = (S.f - t0) / 14; return x > 0 && x < 1 ? Math.sin(x * Math.PI) : 0; };
  const blurOf = (id: string) => pulse(['sym', 'tab', 'abs', 'par'].indexOf(id));
  return (
    <>
      <H>When sharing fails</H>
      {!qOn || fadeQ > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: fadeQ}}>
          {[0, 1].map(i => (
            <In key={i} at="stamp" d={i * 40} x={160} y={330 + i * 150} w={1500} from="left">
              <div style={{fontFamily: MONO, fontSize: 42, whiteSpace: 'pre', display: 'flex', alignItems: 'center'}}>
                {paintML('datatype symbol = Symbol of string')}
                <span style={{marginLeft: 40, fontFamily: FONT, fontSize: 30, color: C.dim}}>makes the type</span>
                <span style={{marginLeft: 16, color: TYC, fontWeight: 700}}>symbol</span>
                <Stamp n={i ? N2 : N1} p={S.sp('stamp', i * 40 + 14)} />
              </div>
            </In>
          ))}
          <In at="stamp" d={90} x={160} y={650} w={1500} from="fade"><Cap x={0} y={0} w={1500} s={32} c={C.text}>the same letters, two different types: each evaluation makes a new one</Cap></In>
        </div>
      ) : null}
      {qOn && !fixOn ? (
        <Question x={130} y={250} w={1250} o={S.lin('question', 10, 6) * (1 - S.lin('fix', 10))} k="Pause and try · accepted as PARSER_PIECES?">
          <div style={{fontFamily: MONO, fontSize: 30, whiteSpace: 'pre', lineHeight: 1.45}}>{Q35.split('\n').map((l, i) => <div key={i}>{paintML(l)}</div>)}</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 10}}>{S.on('fails') ? <span style={{color: ERRC, fontWeight: 700}}>sharing SymbolTable.Symbol = AbstSyntax.Symbol</span> : paintML('sharing SymbolTable.Symbol = AbstSyntax.Symbol', C.dim)}</div>
        </Question>
      ) : null}
      {ans ? (
        <div style={{position: 'absolute', inset: 0}}>
          {[0, 1].map(i => {
            const x0 = i ? 1240 : 340, x = lerp(x0, i ? 1020 : 640, near);
            return (
              <div key={i} style={{position: 'absolute', left: x, top: 640, width: 300, height: 120, borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700}}>{i ? 'AbstSyntax.Symbol' : 'SymbolTable.Symbol'}</div>
                <div style={{fontFamily: MONO, fontSize: 30, marginTop: 6}}><span style={{color: TYC, fontWeight: 700}}>symbol</span><Stamp n={i ? QN_A : QN_T} p={S.sp('answer', 6)} /></div>
              </div>
            );
          })}
          {S.on('fails') ? <div style={{position: 'absolute', left: 980, top: 610, width: 4, height: 180, background: ERRC, opacity: S.lin('fails', 8, 8)}} /> : null}
          <div style={{position: 'absolute', left: 340, top: 810, fontFamily: MONO, fontSize: 24, color: ERRC, opacity: S.lin('fails', 10, 8), whiteSpace: 'pre', fontWeight: 700}}>{(E35.lines[0] as any).text}</div>
        </div>
      ) : null}
      {fixOn ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('fix', 12)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {EDGES.map(([a, b], i) => { const A = center(byId(a)), B = center(byId(b)); return <line key={i} x1={B.x + UW / 2} y1={B.y} x2={A.x - UW / 2} y2={A.y} stroke={rgba(C.gold, 0.9)} strokeWidth={5} />; })}
          </svg>
          <MiniMachines at="fix" lit={id => id === 'sym' ? S.lin('fix', 10, 10) * (1 - S.lin('reapply', 10)) : 0} blur={blurOf} />
          {S.on('fix') ? <div style={{position: 'absolute', left: center(byId('sym')).x - 60, top: byId('sym').y - 70, opacity: S.lin('fix', 8, 6), transform: 'rotate(-10deg)'}}><Pill c={C.amber} s={24} style={{background: '#2b1d0c'}}>fixed</Pill></div> : null}
          <Listing x={1150} y={680} w={680} code={L33b} s={19} at="fix" hl={reK.map((k, i) => ({at: S.at('reapply', 6 + i * 16), a: [1, 3, 4, 6][i], b: [1, 3, 4, 6][i], out: i < 3 ? S.at('reapply', 6 + (i + 1) * 16) : undefined}))} />
          <In at="reapply" d={70} x={100} y={720} w={980} from="fade"><Cap x={0} y={0} w={980} s={30} c={C.text}>reapplied, not recompiled: no unit turns grey</Cap></In>
        </div>
      ) : null}
      <Ring x={1700} y={330} />
    </>
  );
};
