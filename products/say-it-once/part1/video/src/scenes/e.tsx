// Keeping a log: a sum that also collects (turbulentDisplace outside the frame of Lean's functions), the same shape in a
// tree, WithLog (the club printer and the coupling's strips), logging out of the way, and the seven-then-eight pause.
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, H, Svg, useS, rgba, Ring} from '../kit';
import {LeanCard, Info, leanGeom, paintLean} from '../lean';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Coupling, StepCard, Strip, couplingGeom} from '../coupling';
import {Code, Tok, codeW, codeH, VChip, TreeDraw, TNode, Printer, PaperStrip, Logger, cl01, lerp, smooth} from '../world';
import {SAF, SAF_EVAL, SAF_OUT, BINTREE, INORDER, SAF2, SAF2_EVAL, SAF2_OUT, SMALLTREE, INORDER_EVAL, INORDER_OUT, WITHLOG, ANDTHEN_WL, OK_WL, SAVE,
  SAF_WL, INORDER_WL, WL_OUT, SAVE_PAIR, SAVE_PAIR_OUT} from '../code';

// ------------------------------------------------------------------ S0401 A sum that remembers (turbulentDisplace)
const SL = [...SAF.split('\n'), '', SAF_EVAL];
const NUMS = [1, 2, 3, 4, 5];
const CHX = (i: number) => 200 + i * 96, CHY = 816, CTR = {x: 780, y: 690}, DONEX = (i: number) => 1000 + i * 66;
const FR = {x: 120, y: 618, w: 1200, h: 374};
const OUT = {x: FR.x + FR.w + 20, y: FR.y, w: 1860 - (FR.x + FR.w + 20), h: FR.h};
export const S0401: React.FC = () => {
  const S = useS();
  const ev = S.at('evens');
  const pass = (i: number) => ev + 24 + i * 36;           // chip i reaches the counter
  const totals = [1, 3, 6, 10, 15];
  let total = 0; NUMS.forEach((_, i) => { if (S.f >= pass(i)) total = totals[i]; });
  const rowIn = S.on('diff', 150) ? S.ease('diff', 12, 150) : 0;
  const mainLit = S.on('main') ? S.ease('main', 10) * (1 - S.lin('file', 10)) : 0;
  const sideLit = S.on('side') ? S.ease('side', 10) * (1 - S.lin('file', 10)) : 0;
  const frameIn = S.on('file') ? S.ease('file', 14) : 0;
  const fileIn = S.on('file', 20) ? S.sp('file', 20) : 0;
  const churn = S.on('outside') ? S.ease('outside', 30) : 0;
  const evo = S.on('outside') ? (S.f - S.at('outside')) * 5 : 0;
  const counter = (
    <div style={{position: 'absolute', left: CTR.x - 90, top: CTR.y - 46, width: 180, height: 92, boxSizing: 'border-box', borderRadius: 16, background: '#1b2130',
      border: `3px solid ${rgba(C.blue, 0.6 + 0.4 * mainLit)}`, boxShadow: mainLit > 0 ? `0 0 ${26 * mainLit}px ${rgba(C.blue, 0.6 * mainLit)}` : '0 10px 24px rgba(0,0,0,0.45)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: rowIn}}>
      <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, letterSpacing: 2}}>SUM</div>
      <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.gold, lineHeight: 1}}>{total}</div>
    </div>
  );
  const tray = (
    <div style={{position: 'absolute', left: CTR.x - 100, top: 890, width: 200, height: 76, boxSizing: 'border-box', borderRadius: '0 0 18px 18px', borderTop: 'none',
      border: `3px solid ${rgba(C.teal, 0.55 + 0.45 * sideLit)}`, background: rgba(C.teal, 0.06 + 0.1 * sideLit), opacity: rowIn,
      boxShadow: sideLit > 0 ? `0 0 ${24 * sideLit}px ${rgba(C.teal, 0.5 * sideLit)}` : undefined}} />
  );
  return (<>
    <H at="diff">A sum that remembers</H>
    <LeanCard x={100} y={200} w={codeW(SL, 24)} s={24} at="diff" lines={SL.map((t, i) => (i < 2 ? t : i === 9 ? {t, at: 'res'} : i === 8 ? {t, at: 'res'} : {t, at: S.at('diff', 20 + i * 12)}))}
      hl={[{at: 'evens', a: 8, b: 8, c: C.teal, until: 'res'}]} />
    <Info x={1180} y={200} w={420} s={32} at="res" d={24} lines={[SAF_OUT]} />
    {/* the numbers pass under the running sum; the even ones drop a copy into the tray */}
    {rowIn > 0 ? <>
      {counter}{tray}
      <Lab x={CTR.x - 230} w={110} y={910} s={24} c={C.teal} o={rowIn} style={{textAlign: 'right'}}>evens</Lab>
      {NUMS.map((n, i) => {
        const t0 = pass(i) - 22;
        const go1 = smooth(cl01((S.f - t0) / 22)), go2 = smooth(cl01((S.f - pass(i) - 6) / 20));
        const x = S.f < pass(i) + 6 ? lerp(CHX(i), CTR.x, go1) : lerp(CTR.x, DONEX(i), go2);
        const y = S.f < pass(i) + 6 ? CHY : lerp(CHY, CHY, go2);
        const isE = n % 2 === 0, drop = isE ? smooth(cl01((S.f - pass(i) - 2) / 16)) : 0;
        const k = n === 2 ? 0 : 1;
        return <React.Fragment key={i}>
          <VChip x={x} y={y} t={String(n)} s={36} o={rowIn} glow={Math.max(0, 1 - Math.abs(S.f - pass(i)) / 8)} />
          {drop > 0 ? <VChip x={lerp(CTR.x, CTR.x - 40 + k * 80, drop)} y={lerp(CHY, 926, drop)} t={String(n)} s={30} c={C.teal} /> : null}
        </React.Fragment>;
      })}
      <Svg><path d={`M${CTR.x},${CTR.y + 46} V${CHY - 30}`} stroke={rgba(C.blue, 0.5 * rowIn)} strokeWidth={3} strokeDasharray="6 6" /></Svg>
    </> : null}
    {S.on('res', 110) ? <Lab x={DONEX(0) - 30} y={CHY - 70} s={24} c={C.dim} o={S.ease('res', 12, 110) * (S.on('file') ? 1 - S.ease('file', 10) : 1)}>one walk through the data</Lab> : null}
    {mainLit > 0 ? <Lab x={CTR.x + 110} y={CTR.y - 20} s={28} c={C.blue} o={mainLit}>one main result</Lab> : null}
    {sideLit > 0 ? <Lab x={CTR.x + 120} y={910} s={28} c={C.teal} o={sideLit}>something on the side</Lab> : null}
    {/* the frame of Lean's functions: crisp; outside it, the file churns */}
    {frameIn > 0 ? <>
      <div style={{position: 'absolute', left: FR.x, top: FR.y, width: FR.w, height: FR.h, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${rgba(C.blue, 0.9 * frameIn)}`}} />
      <div style={{position: 'absolute', left: FR.x + 24, top: FR.y - 18, padding: '2px 14px', background: C.bg, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.blue, opacity: frameIn}}>Lean's functions</div>
    </> : null}
    {fileIn > 0 ? <Fx x={OUT.x} y={OUT.y} w={OUT.w} h={OUT.h} effects={[turbulentDisplace({amount: 42 * churn, size: 70, complexity: 2.5, evolution: evo, seed: 7, pinning: 'none', disabled: churn <= 0})]}>
      <svg width={OUT.w} height={OUT.h} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 9}, (_, r) => <line key={r} x1={20} y1={30 + r * 42} x2={OUT.w - 20} y2={30 + r * 42} stroke={rgba(C.slate, 0.16 * fileIn)} strokeWidth={2} />)}
        <g transform={`translate(${OUT.w / 2 - 80}, 80) scale(${0.85 + 0.15 * fileIn})`} opacity={Math.min(1, fileIn * 1.5)}>
          <path d="M0,0 H110 L160,50 V210 H0 Z" fill="#e8e2d2" stroke="#9c937c" strokeWidth={4} />
          <path d="M110,0 V50 H160" fill="#cfc6b0" stroke="#9c937c" strokeWidth={4} />
          {[0, 1, 2, 3].map(i => <rect key={i} x={22} y={78 + i * 30} width={[110, 90, 116, 70][i]} height={9} rx={4} fill="#8f8672" />)}
        </g>
        <text x={OUT.w / 2} y={340} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.slate} opacity={fileIn}>log.txt</text>
      </svg>
    </Fx> : null}
    {fileIn > 0 ? <Svg><path d={`M${CTR.x + 104},928 C1100,940 1250,930 ${OUT.x + 50},880`} stroke={rgba(C.slate, 0.6 * Math.min(1, fileIn))} strokeWidth={3} strokeDasharray="8 7" fill="none" /></Svg> : null}
    {churn > 0 ? <Lab x={OUT.x} y={OUT.y - 50} w={OUT.w} center s={24} c={C.slate} o={churn}>proofs about it: much harder</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 The same shape in a tree
const BL = BINTREE.split('\n'), IL = INORDER.split('\n'), S2L = SAF2.split('\n');
const TREE: TNode[] = [{id: 'b', x: 1460, y: 300, label: '2', kids: ['a', 'c']}, {id: 'a', x: 1300, y: 430, label: '1'}, {id: 'c', x: 1620, y: 430, label: '3'}];
const PartChip: React.FC<{x: number; y: number; l: string; n: string; o?: number; litL?: number; litN?: number}> = ({x, y, l, n, o = 1, litL = 0, litN = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', display: 'flex', opacity: o, fontFamily: MONO, fontWeight: 700, fontSize: 30, whiteSpace: 'pre'}}>
    <div style={{padding: '4px 12px', borderRadius: '12px 0 0 12px', border: `2.5px solid ${rgba(C.teal, 0.85)}`, background: rgba(C.teal, 0.12 + 0.2 * litL), color: C.teal,
      boxShadow: litL > 0 ? `0 0 ${18 * litL}px ${rgba(C.teal, 0.6 * litL)}` : undefined}}>{l}</div>
    <div style={{padding: '4px 12px', borderRadius: '0 12px 12px 0', borderTop: `2.5px solid ${rgba(C.gold, 0.85)}`, borderRight: `2.5px solid ${rgba(C.gold, 0.85)}`, borderBottom: `2.5px solid ${rgba(C.gold, 0.85)}`,
      background: rgba(C.gold, 0.12 + 0.2 * litN), color: C.gold, boxShadow: litN > 0 ? `0 0 ${18 * litN}px ${rgba(C.gold, 0.6 * litN)}` : undefined}}>{n}</div>
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const treeO = S.on('tree', 20) ? S.ease('tree', 14, 20) * (S.on('same') ? 1 - S.ease('same', 12) : 1) : 0;
  const visitAt = (k: number) => S.at('visit', k * 42);
  const lit: Record<string, number> = {};
  ['a', 'b', 'c'].forEach((id, k) => { lit[id] = S.on(visitAt(k)) ? Math.max(0.35, 1 - S.lin(visitAt(k), 30)) : S.on('branch') && !S.on('adds') ? S.ease('branch', 10) : 0; });
  const leafLit = S.on('leaf') ? S.ease('leaf', 10) * (1 - S.lin('branch', 10)) : 0;
  const pairLit = S.on('pair') ? S.ease('pair', 10) : 0;
  const pairN = S.on('pair', 40) ? S.ease('pair', 10, 40) : 0;
  const j = S.on('join') ? smooth(S.lin('join', 30)) : 0;
  const CX = [1240, 1460, 1680], CY = 600;
  const listX = 1330, numX = 1640, RY = 740;
  const sameLit = S.on('same', 24) ? S.ease('same', 10, 24) : 0;
  return (<>
    <H at="tree">The same shape in a tree</H>
    <LeanCard x={100} y={200} w={codeW(BL, 26)} s={26} at="tree" lines={BL} hl={[{at: 'leaf', a: 2, b: 2, c: C.slate, until: 'branch'}, {at: 'branch', a: 3, b: 3, c: C.gold, until: 'adds'}]} />
    <LeanCard x={100} y={380} w={codeW(IL, 24)} s={24} at="adds" lines={IL}
      hl={[{at: 'visit', a: 4, b: 6, c: C.blue, until: 'join'}, {at: 'join', a: 7, b: 8, c: C.gold, until: 'same'}, {at: S.at('same', 24), a: 5, b: 5, c: C.teal}]} />
    {treeO > 0 ? <TreeDraw nodes={TREE} o={treeO} lit={lit} leafLit={leafLit} /> : null}
    {S.on('leaf') && !S.on('adds') ? <Lab x={1080} y={510} s={26} c={C.slate} o={leafLit}>leaf: holds nothing</Lab> : null}
    {/* each visit leaves a two-part chip; then the lists join and the numbers add */}
    {[0, 1, 2].map(k => {
      if (!S.on(visitAt(k), 10)) return null;
      const o = S.ease(visitAt(k), 10, 10) * (S.on('same') ? 1 - S.ease('same', 12) : 1);
      if (j >= 1) return null;
      const x = lerp(CX[k], listX + (k - 1) * 70, j), y = lerp(CY, RY, j);
      return <PartChip key={k} x={lerp(CX[k], x, 1)} y={y} l={`[${k + 1}]`} n={String(k + 1)} o={o * (1 - Math.max(0, j - 0.85) / 0.15)} litL={pairLit * (1 - pairN)} litN={pairN} />;
    })}
    {S.on('pair', 10) && !S.on('join') ? <>
      <Lab x={1150} y={660} s={24} c={C.teal} o={pairLit}>what was saved</Lab>
      <Lab x={1560} y={660} s={24} c={C.gold} o={pairN}>the result</Lab>
    </> : null}
    {j >= 0.85 ? <>
      <VChip x={listX} y={RY} t="[1, 2, 3]" s={34} c={C.teal} o={cl01((j - 0.85) / 0.15)} />
      <VChip x={numX} y={RY} t="6" s={34} o={cl01((j - 0.85) / 0.15)} />
      <Lab x={listX - 120} w={240} center y={RY + 34} s={22} c={C.dim} o={cl01((j - 0.85) / 0.15)}>appended</Lab>
      <Lab x={numX - 120} w={240} center y={RY + 34} s={22} c={C.dim} o={cl01((j - 0.85) / 0.15)}>added</Lab>
    </> : null}
    <Info x={1180} y={840} w={520} s={26} at="join" d={46} lines={[INORDER_OUT]} title="Lean says (a small tree)" />
    {/* the rewrite with the same shape */}
    <LeanCard x={1000} y={200} w={codeW(S2L, 22)} s={22} at="same" lines={S2L} hl={[{at: S.at('same', 24), a: 5, b: 5, c: C.teal}]} />
    <Info x={1000} y={200 + codeH(6, 22) + 16} w={300} s={24} at="same" d={36} lines={[SAF2_OUT]} />
    {sameLit > 0 ? <Svg><path d={`M${100 + codeW(IL, 24)},${leanGeom(100, 380, 24).mid(5)} C${930},${leanGeom(100, 380, 24).mid(5)} 940,${leanGeom(1000, 200, 22).mid(5)} 1000,${leanGeom(1000, 200, 22).mid(5)}`}
      stroke={rgba(C.teal, 0.85 * sameLit)} strokeWidth={3} fill="none" strokeDasharray="7 6" /></Svg> : null}
  </>);
};
void SMALLTREE; void INORDER_EVAL; void SAF2_EVAL;

// ------------------------------------------------------------------ S0403 WithLog (the club printer; the coupling's strips)
const WL = WITHLOG.split('\n'), AW = ANDTHEN_WL.split('\n'), OS = [OK_WL, '', ...SAVE.split('\n')];
const PRN = {x: 1480, y: 420, w: 260};
const TPS = ['1  Hill Farm', '2  Reservoir', '3  Water Tower', 'time  2:41'];
export const S0403: React.FC = () => {
  const S = useS();
  const nm = S.at('name');
  const shown = S.on(nm, 20) ? Math.min(TPS.length, (S.f - nm - 20) / 22) : 0;
  const printed = TPS.slice(0, Math.ceil(Math.max(0, shown)));
  const logLit = S.on('fields') ? S.ease('fields', 10) * (1 - S.lin('fields', 10, 60)) : 0;
  const valLit = S.on('fields', 60) ? S.ease('fields', 10, 60) * (1 - S.lin('bind', 10)) : 0;
  const cIn = S.on('append', -16) ? S.sp('append', -16) : 0;
  const sp = S.on('append') ? S.lin('append', 60, 6) : 0;
  const cg = couplingGeom(100, 590, 0.86);
  const saveIn = S.on('save', 10) ? S.sp('save', 10) : 0;
  return (<>
    <H at="name">WithLog</H>
    <LeanCard x={100} y={200} w={codeW(WL, 26)} s={26} at="name" lines={WL} hl={[{at: 'fields', a: 2, b: 2, c: C.teal, until: S.at('fields', 60)}, {at: S.at('fields', 60), a: 3, b: 3, c: C.gold, until: 'bind'}]} />
    <LeanCard x={100} y={380} w={codeW(AW, 22)} s={22} at="bind" lines={AW} hl={[{at: 'bind', a: 2, b: 3, c: C.blue, until: 'append'}, {at: 'append', a: 4, b: 4, c: C.teal, until: 'ok'}]} />
    {/* the club's printer: one line per turnpoint, the flight time last */}
    <Illus x={PRN.x - 10} y={PRN.y + PRN.w * 0.55 + 22} o={S.ease('name', 10, 10)} />
    <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('name', 12, 6)}}>
      <Logger x={PRN.x - 250} y={PRN.y + 30} w={170} h={80} fs={28} lit={0.6} text="flight" />
      <Svg><path d={`M${PRN.x - 80},${PRN.y + 70} C${PRN.x - 40},${PRN.y + 70} ${PRN.x - 30},${PRN.y + 100} ${PRN.x},${PRN.y + 100}`} stroke="#3a3f4b" strokeWidth={7} fill="none" strokeLinecap="round" /></Svg>
      <PaperStrip cx={PRN.x + PRN.w / 2} y={PRN.y - 6} w={240} lineH={40} s={24} shown={shown} lines={printed.slice().reverse()} />
      <Printer x={PRN.x} y={PRN.y} w={PRN.w} busy={shown > 0 && shown < TPS.length ? 1 : 0} />
    </div>
    {logLit > 0 ? <Lab x={PRN.x + PRN.w + 4} y={PRN.y - 150} s={24} c={C.teal} o={logLit}>log</Lab> : null}
    {valLit > 0 ? <Lab x={PRN.x + PRN.w + 4} y={PRN.y - 40} s={24} c={C.gold} o={valLit}>val</Lab> : null}
    {cIn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, cIn * 1.5), transform: `translateY(${(1 - cIn) * 40}px)`}}>
      <Coupling x={cg.x} y={cg.y} s={cg.s} label="andThen" tag="WithLog" left="save 2" right="fun () => save 4" kind="strips" p={sp}
        strips={[['2'], ['4']]} value="()" />
    </div> : null}
    <LeanCard x={980} y={640} w={codeW(OS, 22)} s={22} at="ok" lines={OS.map((t, i) => (i === 0 ? t : {t, at: 'save'}))}
      hl={[{at: 'ok', a: 1, b: 1, c: C.gold, until: 'save'}, {at: 'save', a: 3, b: 4, c: C.teal}]} />
    {saveIn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, saveIn * 1.5), transform: `translateY(${(1 - saveIn) * 30}px)`}}>
      <StepCard x={1000} y={826} w={300} h={100} s={0.9} code={paintLean('save 7', 'sv')} />
      <div style={{position: 'absolute', left: 1150, top: 890, transform: 'translate(-50%, -50%)', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, padding: '0 8px', borderRadius: 8,
        boxShadow: S.on('save', 100) ? `0 0 ${22 * S.ease('save', 10, 100)}px ${rgba(C.gold, 0.6)}` : undefined, background: S.on('save', 100) ? rgba(C.gold, 0.14 * S.ease('save', 10, 100)) : undefined}}>()</div>
      <Strip x={1000} y={940} cells={['7']} cw={64} h={44} s={0.9} />
      <Lab x={1330} y={872} s={24} c={C.gold} o={S.on('save', 100) ? S.ease('save', 10, 100) : 0}>val: unit, written ()</Lab>
      <Lab x={1330} y={946} s={24} c={C.teal} o={S.on('save', 40) ? S.ease('save', 10, 40) : 0}>log: one entry</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 Logging out of the way
const WLL = [...SAF_WL.split('\n'), '', ...INORDER_WL.split('\n')];
const WC = {x: 100, y: 200, s: 26};
const span = (line: number, t: string, from = 0) => { const a = WLL[line - 1].indexOf(t, from); return {line, a, b: a + t.length}; };
const LOGTOK = [span(2, 'ok'), span(4, 'save i'), span(4, 'ok ()'), span(4, 'fun ()'), span(6, 'ok ('), span(6, ')', WLL[5].indexOf('sum')),
  span(9, 'ok'), span(12, 'save x'), span(12, 'fun ()'), span(14, 'ok ('), span(14, ')', WLL[13].indexOf('rightSum'))];
const MATH = [span(6, 'i + sum'), span(14, 'leftSum + x + rightSum')];
const ARROWS = [4, 5, 11, 12, 13].map(l => span(l, '~~>'));
export const S0404: React.FC = () => {
  const S = useS();
  const g = leanGeom(WC.x, WC.y, WC.s);
  const lineAt = (i: number) => (i < 6 ? S.at('both', 4 + i * 6) : S.at('both', 44 + (i - 7) * 5));
  const dim = S.on('say') ? S.ease('say', 14) : 0;
  const stepLit = (k: string, line: number) => (S.on(k) ? S.ease(k, 8) : 0) * (line === 4 ? 1 - S.lin('rest', 8) : line === 5 ? 1 - S.lin('plus', 8) : 1 - S.lin('inside', 8));
  const arrowLit = (k: number) => (S.on('inside', k * 10) ? S.ease('inside', 8, k * 10) : 0);
  const lift = S.on('one') ? Math.sin(Math.PI * cl01(S.lin('one', 26, 6))) * 8 : 0;
  const oneLit = S.on('one') ? S.ease('one', 10) : 0;
  const toks: Tok[] = [
    ...LOGTOK.map(t => ({...t, style: {opacity: 1 - 0.62 * dim, filter: dim > 0 ? `grayscale(${dim})` : undefined}})),
    ...MATH.map(t => ({...t, style: {textShadow: dim > 0 ? `0 0 ${12 * dim}px ${rgba(C.text, 0.5 * dim)}` : undefined, fontWeight: dim > 0.5 ? 800 : 400}})),
    ...ARROWS.map((t, k) => ({...t, style: {color: C.blue, background: rgba(C.blue, 0.22 * arrowLit(k)), borderRadius: 4, boxShadow: arrowLit(k) > 0 ? `0 0 ${14 * arrowLit(k)}px ${rgba(C.blue, 0.7 * arrowLit(k))}` : undefined}})),
  ];
  const bg = (i: number) => {
    const l = i + 1;
    if (l === 4) return stepLit('saf', 4) > 0 ? rgba(C.gold, 0.13 * stepLit('saf', 4)) : undefined;
    if (l === 5) return stepLit('rest', 5) > 0 ? rgba(C.gold, 0.13 * stepLit('rest', 5)) : undefined;
    if (l === 6) return stepLit('plus', 6) > 0 ? rgba(C.gold, 0.13 * stepLit('plus', 6)) : undefined;
    if (l === 12) return oneLit > 0 ? rgba(C.teal, 0.14 * oneLit) : undefined;
    return undefined;
  };
  const wlo = WL_OUT.split('\n');
  return (<>
    <H at="both">Logging out of the way</H>
    <Code x={WC.x} y={WC.y} w={codeW(WLL, WC.s)} s={WC.s} lines={WLL} toks={toks} show={i => (S.on(lineAt(i)) ? S.ease(lineAt(i), 10) : 0)}
      off={i => (i === 11 ? [0, -lift] : [0, 0])} lineBg={bg} />
    {dim > 0 ? <>
      <Lab x={1120} y={g.line(6) - 4} s={26} c={C.text} o={dim}>what it computes</Lab>
      <Svg><path d={`M1110,${g.mid(6)} H${g.col(WLL[5].length) + 14}`} stroke={rgba(C.text, 0.35 * dim)} strokeWidth={2} strokeDasharray="5 6" />
        <path d={`M1110,${g.mid(14)} H${g.col(WLL[13].length) + 14}`} stroke={rgba(C.text, 0.35 * dim)} strokeWidth={2} strokeDasharray="5 6" /></Svg>
      <Lab x={1120} y={g.line(14) - 4} s={26} c={C.text} o={dim}>what it computes</Lab>
      <Lab x={1120} y={g.line(9) + 4} s={24} c={C.slate} o={dim}>grey: the log's bookkeeping</Lab>
    </> : null}
    {S.on('inside', 40) ? <Lab x={1120} y={g.line(11)} w={720} s={26} c={C.blue} o={S.ease('inside', 10, 40)}>the appending happens inside andThen</Lab> : null}
    {oneLit > 0 ? <Lab x={1120} y={g.line(12) + 10} s={24} c={C.teal} o={oneLit}>saving the value: one line</Lab> : null}
    <Info x={1120} y={200} w={640} s={26} at="plus" d={30} lines={[{t: wlo[0], at: S.at('plus', 30)}, {t: wlo[1], at: S.at('one', 30)}]} />
  </>);
};

// ------------------------------------------------------------------ S0405 Seven, then eight (pause)
const SP = SAVE_PAIR;
const sp7 = SP.indexOf('save 7'), sp8 = SP.indexOf('save 8'), spd = SP.indexOf('ok "done"');
export const S0405: React.FC = () => {
  const S = useS();
  const g = useGapDim();
  const q = S.at('q');
  const shown = S.on('each') ? Math.min(2, S.lin('each', 18) + (S.on('each', 30) ? S.lin('each', 18, 30) : 0)) : 0;
  const doneIn = S.on('first', 30) ? S.lin('first', 18, 30) : 0;
  const n = shown + doneIn;
  const lines = ['7', '8', '"done"'].slice(0, Math.ceil(n));
  const tearO = S.on('first') ? S.ease('first', 12) : 0;
  const PR = {x: 1300, y: 780, w: 300};
  return (<>
    <div style={{opacity: g}}><H at="q">Seven, then eight</H></div>
    <LeanCard x={100} y={240} w={codeW([SP], 30)} s={30} at="q" lines={[SP]}
      marks={[{at: S.at('q', 40), line: 1, a: sp7, b: sp7 + 6, c: C.gold}, {at: S.at('q', 120), line: 1, a: sp8, b: sp8 + 6, c: C.gold}, {at: S.at('q', 196), line: 1, a: spd, b: spd + 9, c: C.gold}]} />
    <Illus x={100} y={196} t="for example" o={S.ease('q', 10, 10)} />
    <Question at={q + 236} y={760}><span>What is the log, and what is the value?</span></Question>
    <Ring x={1700} y={380} />
    <Info x={100} y={380} w={codeW([SAVE_PAIR_OUT], 30) + 20} s={30} at="ans" d={14} lines={[SAVE_PAIR_OUT]} />
    {/* the printer strip again: 7, then 8, a tear-off line between them, the value at the bottom */}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: S.on('ans', 20) ? S.ease('ans', 12, 20) : 0}}>
      <PaperStrip cx={PR.x + PR.w / 2} y={PR.y - 6} w={240} lineH={48} s={30} shown={n} lines={lines.slice().reverse()} tear={doneIn > 0 ? [2] : [2]} tearO={tearO} />
      <Printer x={PR.x} y={PR.y} w={PR.w} busy={S.on('each') && !S.on('first', 50) ? 1 : 0} />
    </div>
    {S.on('each', 10) ? <Lab x={PR.x + PR.w + 20} y={PR.y - 80} s={24} c={C.dim} o={S.ease('each', 10, 10)}>one entry a save</Lab> : null}
    {tearO > 0 ? <Lab x={PR.x - 300} y={PR.y - 150} w={280} s={24} c={C.blue} o={tearO} style={{textAlign: 'right'}}>first step's log, then the next one's</Lab> : null}
    {doneIn > 0 ? <Lab x={PR.x - 300} y={PR.y - 60} w={280} s={24} c={C.gold} o={doneIn} style={{textAlign: 'right'}}>the value</Lab> : null}
  </>);
};
void MONO;
