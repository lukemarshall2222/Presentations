// Chapter 1, continued: depth and isHeap, initHeap (snowFall), replace (pause 1), why going left is safe.
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {HeapTree, SmlListing, Exchange, Fx, Illus, Lab, Mono, Disc, Mark, treePos, ez, lerp, clamp01, paintSml, lineY, colX} from '../motifs';
import {Ring} from '../kit';
import {T0, IntH, N, L, show, at as subAt} from '../heap';
import {DEPTH, INITHEAP, REPLACE} from '../code';
import {ReplaceAnim, Question, wordF, code} from './common';

// ================================================================ S0103 Recursive functions
const POS3 = treePos(T0, 520, 165, 1220, 330);
const T5 = N(7, L(11), N(5, L(17), L(15)));
export const S0103: React.FC = () => {
  const S = useS();
  const fLeaf = S.at('leaf'), fPlus = S.at('plus'), fFive = S.at('five');
  const leaves = ['l', 'rl', 'rr'];
  // depth of every subtree, computed
  const dep = (p: string) => IntH.depth(subAt(T0, p));
  const badge = (p: string, v: number, x: number, y: number, o: number, c = C.gold) => (
    <div key={p + v} style={{position: 'absolute', left: x + 30, top: y - 72, width: 44, height: 44, borderRadius: 22, background: rgba(c, 0.22), border: `3px solid ${c}`, color: c, fontFamily: MONO, fontSize: 26, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o}}>{v}</div>
  );
  // climbing: leaves' 1s climb to their parent at fPlus, then the 9's 2 and the 11's 1 climb to the root at fPlus + 30
  const climb = [
    {from: 'rl', to: 'r', f: fPlus}, {from: 'rr', to: 'r', f: fPlus},
    {from: 'l', to: '', f: fPlus + 34}, {from: 'r', to: '', f: fPlus + 34},
  ];
  const fade = S.on('isheap') ? 1 - 0.75 * ez(S, S.at('isheap'), 12) : 1;
  const five = S.on('five') ? ez(S, fFive, 14) : 0;
  return (
    <>
      <H>Recursive functions</H>
      <SmlListing x={90} y={250} w={880} s={26} code={DEPTH} hl={[{at: 'code', a: 1, b: 2, c: C.blue, until: 'isheap'}, {at: 'isheap', a: 4, b: 9, c: C.blue}]} />
      <HeapTree t={T0} pos={POS3} label={p => p === 'r' && five > 0 ? <span style={{color: five > 0.5 ? C.red : C.text}}>{five > 0.5 ? 5 : 9}</span> : undefined}
        edgeC={(a, b) => (a === '' && b === 'r' && five > 0.5 ? C.red : undefined)} hi={p => (p === 'r' && five > 0.5 ? C.red : null)} />
      {five > 0 ? <div style={{position: 'absolute', left: (POS3[''].x + POS3.r.x) / 2 + 34, top: (POS3[''].y + POS3.r.y) / 2 - 64, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.red, opacity: five}}>
        <span style={{textDecoration: 'line-through', textDecorationThickness: 4, background: rgba(C.bg, 0.85), padding: '2px 8px', borderRadius: 8}}>7 ≤ 5</span></div> : null}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: fade}}>
        {S.f >= fLeaf ? leaves.map((p, k) => badge(p, 1, POS3[p].x, POS3[p].y, ez(S, fLeaf + k * 5, 10))) : null}
        {climb.map((c, k) => {
          if (S.f < c.f) return null;
          const t = ez(S, c.f, 18);
          const A = POS3[c.from], B = POS3[c.to];
          return <div key={'c' + k} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - ez(S, c.f + 18, 6)}}>{badge(c.from + 'm', dep(c.from), lerp(A.x, B.x, t), lerp(A.y, B.y, t), 1)}</div>;
        })}
        {S.f >= fPlus + 20 ? badge('r', dep('r'), POS3.r.x, POS3.r.y, ez(S, fPlus + 20, 8)) : null}
        {S.f >= fPlus + 54 ? badge('', dep(''), POS3[''].x, POS3[''].y, ez(S, fPlus + 54, 8), C.green) : null}
      </div>
      <Exchange x={100} y={660} input="depth t;" reply={`> val it = ${IntH.depth(T0)} : int`} f0={fPlus + 54} s={30} />
      <Exchange x={100} y={790} input={five > 0.5 ? 'isHeap N(7, L 11, N(5, L 17, L 15));' : 'isHeap t;'} reply={`> val it = ${five > 0.5 ? IntH.isHeap(T5) : IntH.isHeap(T0)} : bool`} f0={S.at('isheap') + 8} s={30}
        replyColor={five > 0.5 ? C.red : C.teal} />
    </>
  );
};

// ================================================================ S0104 Exceptions and local declarations
const T3 = IntH.initHeap(3);
const FX = {x: 960, y: 250, w: 880, h: 560};
const POS4 = treePos(T3, 600, 170, 140, 110); // inside the Fx box
const POS_OLD = treePos(T0, 170, 70, 1640, 140);
export const S0104: React.FC = () => {
  const S = useS();
  const f3 = S.at('init3'), f0 = S.at('init0');
  const lvl = (p: string) => 3 - p.length; // leaves first (paths of length 2), root last
  const settle = (p: string) => f3 + 40 + (lvl(p) - 1) * 26 + (p.length ? (p.charCodeAt(p.length - 1) % 2) * 6 : 0);
  const snowOn = S.f >= f3 - 4 && S.f < f3 + 190;
  const snowAmt = S.f < f3 ? 0 : ez(S, f3, 12) * (1 - ez(S, f3 + 150, 36));
  const t = Math.max(0, (S.f - f3) / 30);
  const fScope = S.at('scope');
  const red = S.on('init0');
  const L6 = lineY(250, 26, 6), L8 = lineY(250, 26, 8);
  return (
    <>
      <H>Exceptions and local declarations</H>
      <SmlListing x={90} y={250} w={800} s={26} code={INITHEAP}
        hl={[{at: 'let', a: 6, b: 8, c: C.blue, until: 'raise'}, {at: 'raise', a: 4, b: 4, c: red ? C.red : C.amber}, ...(red ? [{at: 'init0', a: 4, b: 4, c: C.red}] : [])]} />
      {S.on('scope') ? <div style={{position: 'absolute', left: colX(90, 26, 7) - 10, top: L6 - 24, width: colX(90, 26, 34) - colX(90, 26, 7) + 20, height: L8 - L6 + 48, border: `3px dashed ${C.blue}`, borderRadius: 12, opacity: ez(S, fScope, 12)}}>
        <Lab x={colX(90, 26, 34) - colX(90, 26, 7) + 36} y={4} s={24} c={C.blue}>scope of this t</Lab></div> : null}
      {/* the tree that initHeap 3 builds: zeros settle under snowFall, leaves first */}
      <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={snowOn && snowAmt > 0.01 ? [snowFall({time: t, flakes: 1400, size: 7, speed: 260, wind: 20, opacity: snowAmt, color: '#e8f0ff', seed: 3})] : []}>
        {S.on('code') ? <HeapTree t={T3} pos={POS4} r={40} s={34} empty={false}
          label={p => (S.f >= settle(p) ? <span style={{opacity: ez(S, settle(p), 10), display: 'inline-block', transform: `translateY(${(1 - ez(S, settle(p), 10)) * -30}px)`}}>{subAt(T3, p).i}</span> : '')}
          color={C.slate} o={ez(S, f3 - 6, 10) || 0.0001} /> : null}
      </Fx>
      {S.f >= f3 ? <Lab x={FX.x} y={FX.y + FX.h - 30} w={FX.w} center s={26} c={C.dim} weight={600} o={ez(S, settle('') + 10, 12)}>initHeap 3: depth 3, a zero at every node</Lab> : null}
      <Exchange x={90} y={620} input="initHeap 3;" reply={`> val it = ${show(T3)} : tree`} f0={settle('') + 6} s={26} />
      {/* the heap bound to t earlier, untouched in the corner */}
      {S.on('scope') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: ez(S, fScope + 10, 12)}}>
          <HeapTree t={T0} pos={POS_OLD} r={22} s={18} color={C.blue} />
          <Lab x={1560} y={86} s={22} c={C.dim}>the earlier t, untouched</Lab>
        </div>
      ) : null}
      <Exchange x={90} y={760} input="initHeap 0;" reply="uncaught exception InitHeap" replyColor={C.red} f0={f0} s={26} />
      {S.f >= f0 + 30 ? <Lab x={90} y={860} s={28} c={C.red} italic o={ez(S, f0 + 30, 12)}>uncaught: it reaches the top level</Lab> : null}
    </>
  );
};

// ================================================================ S0105 Replace the top
const POS5 = treePos(T0, 440, 165, 1080, 380);
const OUT5 = {x: 900, y: 300};
const R10 = IntH.replaceTrace(10, T0);
const T1 = R10.tree;
const R20 = IntH.replaceTrace(20, T1);
const POS_T = treePos(T0, 190, 90, 1650, 520);
export const S0105: React.FC = () => {
  const S = useS();
  const f10 = S.at('r10'), fSw = S.at('swap'), fSt = S.at('still'), fQ = S.at('q'), fA = S.at('ans');
  const phase1 = S.f < fA;
  const qO = S.on('q') ? ez(S, fQ, 10) : 0;
  const id = 'S0105';
  const ansF = [wordF(id, 'rises', 1), wordF(id, 'rises', 2), wordF(id, 'settles')];
  return (
    <>
      <H>Replace the top</H>
      <SmlListing x={60} y={240} w={720} s={23} code={REPLACE} hl={[{at: 'code', a: 1, b: 9, c: C.blue, until: 'r10'}, {at: 'r10', a: 11, b: 11, until: 'still'}, {at: 'still', a: 12, b: 12, until: 'q'}, {at: 'q', a: 13, b: 13}]} />
      {/* empty slots and edges, under the moving items */}
      <HeapTree t={T0} pos={POS5} empty color={C.slate} />
      {phase1 ? (
        <ReplaceAnim before={T0} item={10} steps={R10.steps} pos={POS5} outPos={OUT5} f0={f10 + 6} fSteps={[wordF(id, 'rises', 0), wordF(id, 'stops')]} outO={1 - qO} />
      ) : (
        <ReplaceAnim before={T1} item={20} steps={R20.steps} pos={POS5} outPos={OUT5} f0={fA + 10} fSteps={ansF} />
      )}
      {S.f >= f10 + 6 ? <Lab x={OUT5.x - 120} y={OUT5.y - 100} w={240} center s={28} c={C.teal} o={phase1 ? ez(S, f10 + 16, 10) * (1 - qO) : ez(S, fA + 16, 10)} style={{fontFamily: MONO}}>{phase1 ? `out1 = ${R10.out}` : `out2 = ${R20.out}`}</Lab> : null}
      {S.f >= wordF(id, 'stops') + 30 && phase1 ? <Lab x={POS5[''].x - 100} y={POS5.rr.y + 70} w={200} center s={32} c={C.amber} o={ez(S, wordF(id, 'stops') + 30, 10)} style={{fontFamily: MONO}}>t1</Lab> : null}
      {/* t, still the same */}
      {S.on('still') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: ez(S, fSt, 14) * (1 - qO)}}>
          <HeapTree t={T0} pos={POS_T} r={26} s={20} color={C.blue} />
          <Lab x={1560} y={436} w={360} center s={30} c={C.blue} style={{fontFamily: MONO}}>t</Lab>
        </div>
      ) : null}
      <Exchange x={60} y={730} input="t;" reply={`> val it = ${show(T0)} : tree`} f0={fSt + 12} s={24} o={1 - qO} />
      {/* the question */}
      {S.on('q') ? <Question x={60} y={740} w={760} o={qO * (S.on('ans') ? 0.6 : 1)}>
        <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('val (out2, t2) = replace(20, t1)')}</span><br />What are out2 and t2?</Question> : null}
      <Ring x={1700} y={250} />
      {S.f >= ansF[2] + 20 ? <Lab x={900} y={900} w={980} center s={28} c={C.green} o={ez(S, ansF[2] + 20, 12)} style={{fontFamily: MONO}}>{`t2 = ${show(R20.tree)}`}</Lab> : null}
    </>
  );
};

// ================================================================ S0106 Why going left is safe
export const S0106: React.FC = () => {
  const S = useS();
  const fN = S.at('node'), fSm = S.at('smallest'), fTk = S.at('taken'), fCh = S.at('chain');
  const P = {x: 620, y: 330}, Lt = {x: 400, y: 560}, Rt = {x: 860, y: 560};
  const tri = (c: {x: number; y: number}, lab: string, col: string, o: number) => (
    <g opacity={o}>
      <path d={`M${c.x},${c.y} L${c.x - 150},${c.y + 280} L${c.x + 150},${c.y + 280} Z`} fill={rgba(col, 0.12)} stroke={col} strokeWidth={4} strokeLinejoin="round" />
      <text x={c.x} y={c.y + 220} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={700} fill={col}>{lab}</text>
    </g>
  );
  const o0 = ez(S, fN, 14);
  const chain = [{t: 'top l', f: fCh}, {t: ' ≤ top r', f: fCh + 16}, {t: ' ≤ everything in r', f: fCh + 32}];
  const fEither = wordF('S0106', 'either'), fNor = wordF('S0106', 'nor');
  return (
    <>
      <H>Why going left is safe</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={P.x} y1={P.y} x2={Lt.x} y2={Lt.y} stroke={C.slate} strokeWidth={4} opacity={o0} />
        <line x1={P.x} y1={P.y} x2={Rt.x} y2={Rt.y} stroke={C.slate} strokeWidth={4} opacity={o0} />
        {tri(Lt, 'l', C.blue, o0)}
        {tri(Rt, 'r', C.teal, o0)}
        {/* "top l <= top r": the link that lights when the left branch is taken */}
        {S.on('taken') ? <path d={`M${Lt.x + 40},${Lt.y - 6} Q${(Lt.x + Rt.x) / 2},${Lt.y - 90} ${Rt.x - 40},${Rt.y - 6}`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="10 8" opacity={ez(S, fTk, 12)} /> : null}
      </svg>
      <Disc x={P.x} y={P.y} r={62} s={30} c={C.blue} o={o0}>top l</Disc>
      <Disc x={Lt.x} y={Lt.y} r={44} s={22} c={C.blue} o={o0}>top l</Disc>
      <Disc x={Rt.x} y={Rt.y} r={44} s={22} c={C.teal} o={o0}>top r</Disc>
      {/* i, going down the left side */}
      <div style={{position: 'absolute', left: lerp(P.x - 150, Lt.x - 150, ez(S, fN + 20, 30)) - 34, top: lerp(P.y - 40, Lt.y + 120, ez(S, fN + 20, 30)) - 34, opacity: o0}}>
        <Disc x={34} y={34} r={34} s={30} c={C.amber}>i</Disc>
      </div>
      <Illus x={100} y={900} o={o0} />
      {S.on('taken') ? <Lab x={(Lt.x + Rt.x) / 2 - 160} y={Lt.y - 128} w={320} center s={28} c={C.gold} o={ez(S, fTk, 12)} style={{fontFamily: MONO}}><span style={{background: rgba(C.bg, 0.95), padding: '2px 12px', borderRadius: 10, border: `2px solid ${rgba(C.gold, 0.6)}`}}>top l ≤ top r</span></Lab> : null}
      {/* everything in r is at least top r */}
      {S.on('smallest') ? (
        <div style={{position: 'absolute', left: Rt.x - 190, top: Rt.y - 40, width: 380, height: 370, border: `4px solid ${C.teal}`, borderRadius: 30, opacity: ez(S, fSm, 12), transform: `scale(${lerp(1.25, 1, ez(S, fSm, 16))})`}}>
          <div style={{position: 'absolute', right: -10, bottom: -54, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>all ≥ top r</div>
        </div>
      ) : null}
      {/* the chain, one link per clause */}
      <div style={{position: 'absolute', left: 1160, top: 380, fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'pre', lineHeight: 1.9}}>
        <div>{chain.map((c, k) => S.f >= c.f ? <span key={k} style={{color: k === 0 ? C.blue : k === 1 ? C.gold : C.teal, opacity: ez(S, c.f, 10)}}>{c.t}</span> : null)}</div>
        {S.f >= fEither ? <div style={{color: C.blue, opacity: ez(S, fEither, 10)}}>top l ≤ everything left in l</div> : null}
        {S.f >= fNor ? <div style={{color: C.amber, opacity: ez(S, fNor, 10)}}>top l &lt; i</div> : null}
      </div>
      {S.f >= fNor + 40 ? <Lab x={1160} y={700} s={28} c={C.green} w={680} o={ez(S, fNor + 40, 12)}>so the new node is still a heap</Lab> : null}
    </>
  );
};
