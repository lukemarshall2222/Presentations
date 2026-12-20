// An evaluator: expressions as trees; evaluating with Option (Matter.js mobile); saying why (pause, lightning);
// one evaluator, two ways to fail (the plug socket).
import React from 'react';
// @ts-ignore matter-js ships no types here
import Matter from 'matter-js';
import {lightning} from '@remotion/effects/lightning';
import {C, H, Svg, useS, rgba, Ring} from '../kit';
import {LeanCard, leanGeom, Info, paintLean} from '../lean';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Ctor} from '../coupling';
import {PlugSocket} from '../socket';
import {useBaked} from '../gallery';
import {TreeNode, TreeEdges, TNode, SpanBox, ValChip, lerp, smooth, cl01, eo, mono} from '../world';
import {EXPR, ARITH, TWO_PLUS_THREE, FOURTEEN, EVAL_OPTION, SPLIT, EVAL_SPLIT_14, EVAL_12_0, EVAL_18_2, R_SOME5, R_NONE, EXC_SIG, EXC_ARM, EVAL_EXCEPT_14, R_ERR14,
  APPLY_EXC, EVAL_EXCEPT, GEN_EVALM, DIV_APPLY, DIV_EVALM, EVAL_M_POPT, EVAL_M_PEXC, EVAL_M_DOPT, EVAL_M_DEXC} from '../code';

const wOf = (L: string[], s: number) => Math.round(Math.max(...L.map(l => l.length)) * s * 0.6 + 2 * s * 0.8 + 8);
const cardH = (n: number, s: number) => 2 + s + n * s * 1.45 + 2;
const pop = (p: number) => ({o: cl01(p * 1.6), sc: 0.6 + 0.4 * eo(cl01(p))});

// the tree of fourteenDivided (S0601, called back in S0603)
const fourteenTree = (x0: number, y0: number, dx: number, dy: number): TNode[] => [
  {id: 'div', label: 'div', kind: 'op', x: x0, y: y0, kids: ['n14', 'minus']},
  {id: 'n14', label: '14', kind: 'num', x: x0 - dx, y: y0 + dy},
  {id: 'minus', label: 'minus', kind: 'op', x: x0 + dx, y: y0 + dy, kids: ['n45', 'times']},
  {id: 'n45', label: '45', kind: 'num', x: x0, y: y0 + 2 * dy},
  {id: 'times', label: 'times', kind: 'op', x: x0 + 2 * dx, y: y0 + 2 * dy, kids: ['n5', 'n9']},
  {id: 'n5', label: '5', kind: 'num', x: x0 + dx, y: y0 + 3 * dy},
  {id: 'n9', label: '9', kind: 'num', x: x0 + 3 * dx, y: y0 + 3 * dy},
];

// ------------------------------------------------------------------ S0601 Expressions
const AC = {x: 100, y: 240, s: 24};
const AL = [...EXPR.split('\n'), '', ...ARITH.split('\n')];
const BC = {x: 900, y: 240, s: 24};
const BL = TWO_PLUS_THREE.split('\n');
const CC = {x: 100, y: 624, s: 24};
const CL4 = FOURTEEN.split('\n');
const TWO: TNode[] = [
  {id: 'plus', label: 'plus', kind: 'op', x: 1640, y: 280, kids: ['n2', 'n3']},
  {id: 'n2', label: '2', kind: 'num', x: 1550, y: 396},
  {id: 'n3', label: '3', kind: 'num', x: 1730, y: 396},
];
const T14 = fourteenTree(1000, 644, 125, 100);
const T14_LINE: Record<string, number> = {div: 4, n14: 4, minus: 5, n45: 5, times: 6, n5: 6, n9: 7};
const OPS = ['plus', 'minus', 'times', 'div'];
export const S0601: React.FC = () => {
  const S = useS();
  const hl = [{at: 'expr', a: 1, b: 3, c: C.blue, until: 'const'}, {at: 'const', a: 2, b: 2, c: C.gold, until: 'prim'}, {at: 'prim', a: 3, b: 3, c: C.violet, until: 'ops'}, {at: 'ops', a: 5, b: 9, c: C.violet, until: 'two'}];
  const aLines = AL.map((t, i) => ({t, at: i < 3 ? S.at('expr') + i * 4 : S.at('ops') + (i - 4) * 4}));
  const lineAt = (from: string, i: number, per: number) => S.at(from) + i * per;
  const bLines = BL.map((t, i) => ({t, at: lineAt('two', i, 8)}));
  const cLines = CL4.map((t, i) => ({t, at: lineAt('tree', i, 14)}));
  const twoP = S.on('two') ? S.ease(lineAt('two', 3, 8), 16) : 0;
  const nodeP = (id: string) => (S.on('tree') ? S.ease(lineAt('tree', T14_LINE[id] - 1, 14) + 4, 16) : 0);
  const opsP = (i: number) => (S.on('ops') ? S.ease('ops', 14, 6 + i * 8) : 0);
  return (<>
    <H at="kind">Expressions</H>
    <LeanCard x={AC.x} y={AC.y} s={AC.s} w={wOf(AL, AC.s)} lines={aLines} hl={hl} at="expr" />
    {/* the four operators, as nodes */}
    {OPS.map((k, i) => { const p = opsP(i); return p > 0 ? <TreeNode key={k} n={{id: k, label: k, kind: 'op', x: 980 + i * 170, y: 490}} o={pop(p).o} sc={pop(p).sc} /> : null; })}
    {S.on('ops') ? <Lab x={980 - 64} y={420} s={24} o={opsP(0)}>the operators: Arith</Lab> : null}
    {/* two plus three */}
    {S.on('two') ? <LeanCard x={BC.x} y={BC.y} s={BC.s} w={wOf(BL, BC.s)} lines={bLines} at="two" /> : null}
    <TreeEdges nodes={TWO} p={() => twoP} />
    {twoP > 0 ? TWO.map(n => <TreeNode key={n.id} n={n} o={pop(twoP).o} sc={pop(twoP).sc} />) : null}
    {/* fourteen divided, one node per line */}
    {S.on('tree') ? <LeanCard x={CC.x} y={CC.y} s={CC.s} w={wOf(CL4, CC.s)} lines={cLines} at="tree" /> : null}
    <TreeEdges nodes={T14} p={id => nodeP(id)} />
    {T14.map(n => { const p = nodeP(n.id); return p > 0 ? <TreeNode key={n.id} n={n} o={pop(p).o} sc={pop(p).sc} /> : null; })}
  </>);
};

// ------------------------------------------------------------------ S0602 Evaluating with Option (Matter.js mobile)
// 1 + 2 / 0 hangs as a mobile: plus from a hook, 1 and div on its arms, 2 and 0 under div. Values rise up the threads;
// when div meets its 0, its thread snaps, plus swings, and its own hook gives. Which threads snap comes from the
// evaluation (div by zero, then the whole sum); the physics is for looks. Baked once per tab.
const HK = {x: 1490, y: 300};
type MB = {id: string; label: string; kind: 'op' | 'num'; x: number; y: number; d: number};
const MBODIES: MB[] = [
  {id: 'plus', label: 'plus', kind: 'op', x: HK.x, y: HK.y + 110, d: 1},
  {id: 'one', label: '1', kind: 'num', x: HK.x - 115, y: HK.y + 110 + 32 + 140 + 32, d: 3.39},
  {id: 'div', label: 'div', kind: 'op', x: HK.x + 115, y: HK.y + 110 + 32 + 140 + 32, d: 1},
  {id: 'two', label: '2', kind: 'num', x: HK.x + 115 - 80, y: HK.y + 110 + 32 + 140 + 32 + 64 + 130, d: 1},
  {id: 'zero', label: '0', kind: 'num', x: HK.x + 115 + 80, y: HK.y + 110 + 32 + 140 + 32 + 64 + 130, d: 1},
];
// threads: [from body (-1 = the hook), offset on it, to body, offset on it]
type TH = {a: number; pa: [number, number]; b: number; pb: [number, number]};
const THREADS: TH[] = [
  {a: -1, pa: [0, 0], b: 0, pb: [0, -32]},
  {a: 0, pa: [-115, 32], b: 1, pb: [0, -32]},
  {a: 0, pa: [115, 32], b: 2, pb: [0, -32]},
  {a: 2, pa: [-80, 32], b: 3, pb: [0, -32]},
  {a: 2, pa: [80, 32], b: 4, pb: [0, -32]},
];
const SNAP_DIV = 2, SNAP_HOOK = 0;
type MobBake = {frames: Float32Array[]};
const bakeMobile = async (T: {snap1: number; snap2: number; n: number}): Promise<MobBake> => {
  const M = Matter as any;
  const eng = M.Engine.create();
  eng.gravity.y = 1;
  const bodies = MBODIES.map(b => M.Bodies.rectangle(b.x, b.y, b.kind === 'op' ? 128 : 92, 64, {frictionAir: 0.035, density: 0.001 * b.d, collisionFilter: {group: -1}}));
  M.Composite.add(eng.world, bodies);
  const cons = THREADS.map(t => {
    const pb = {x: t.pb[0], y: t.pb[1]};
    const A = t.a < 0 ? {pointA: {x: HK.x, y: HK.y}} : {bodyA: bodies[t.a], pointA: {x: t.pa[0], y: t.pa[1]}};
    const c = M.Constraint.create({...A, bodyB: bodies[t.b], pointB: pb, stiffness: 0.9, damping: 0.06});
    M.Composite.add(eng.world, c);
    return c;
  });
  const step = () => { for (let i = 0; i < 4; i++) M.Engine.update(eng, 1000 / 30 / 4); };
  for (let k = 0; k < 90; k++) step(); // settle
  const frames: Float32Array[] = [];
  for (let f = 0; f < T.n; f++) {
    const fr = new Float32Array(bodies.length * 3);
    bodies.forEach((b: any, i: number) => fr.set([b.position.x, b.position.y, b.angle], i * 3));
    frames.push(fr);
    if (f === T.snap1) M.Composite.remove(eng.world, cons[SNAP_DIV]);
    if (f === T.snap2) M.Composite.remove(eng.world, cons[SNAP_HOOK]);
    step();
  }
  return {frames};
};
const PC = {x: 100, y: 240, s: 24};
const OL = EVAL_OPTION.split('\n'), NL = SPLIT.split('\n');
const PG = leanGeom(PC.x, PC.y, PC.s);
const OW = wOf(OL, PC.s), NW = wOf(NL, PC.s);
// the re-form: old line (1-based) -> new line
const MOVE: [number, number][] = [[1, 7], [2, 8], [3, 9], [4, 10], [5, 11], [6, 12], [7, 2], [8, 3], [9, 4], [10, 5]];
const ReformCard: React.FC<{p: number}> = ({p}) => {
  const h = lerp(cardH(OL.length, PC.s), cardH(NL.length, PC.s), smooth(p));
  const w = lerp(OW, NW, smooth(p));
  return (<>
    <div style={{position: 'absolute', left: PC.x, top: PC.y, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
    {MOVE.map(([a, b]) => {
      // the match lines swing out to the right, move up, change, and slide back in; the rest move down meanwhile
      const out = a >= 6;
      const u1 = smooth(cl01(p / 0.3)), u2 = smooth(cl01((p - 0.3) / 0.35)), u3 = smooth(cl01((p - 0.7) / 0.3));
      const y = lerp(PG.line(a), PG.line(b), u2), x = PG.col(0) + (out ? 660 * (u1 - u3) : 0);
      const ta = OL[a - 1], tb = NL[b - 1], same = ta === tb;
      const xf = cl01((p - 0.44) / 0.12);
      return (<React.Fragment key={a}>
        <div style={{position: 'absolute', left: x, top: y, height: PG.lh, fontFamily: mono, fontSize: PC.s, lineHeight: `${PG.lh}px`, whiteSpace: 'pre', opacity: same ? 1 : 1 - xf}}>{paintLean(ta, 'a' + a)}</div>
        {same ? null : <div style={{position: 'absolute', left: x, top: y, height: PG.lh, fontFamily: mono, fontSize: PC.s, lineHeight: `${PG.lh}px`, whiteSpace: 'pre', opacity: xf}}>{paintLean(tb, 'b' + b)}</div>}
      </React.Fragment>);
    })}
    <div style={{position: 'absolute', left: PG.col(0), top: PG.line(1), height: PG.lh, fontFamily: mono, fontSize: PC.s, lineHeight: `${PG.lh}px`, whiteSpace: 'pre', opacity: cl01((p - 0.6) / 0.4)}}>{paintLean(NL[0], 'n1')}</div>
  </>);
};
export const S0602: React.FC = () => {
  const S = useS();
  const snap1 = S.at('zero', 6), snap2 = snap1 + 16;
  const B = useBaked(`s0602-${snap1}-${snap2}-${S.dur}`, () => bakeMobile({snap1, snap2, n: S.dur + 2}));
  if (!B) return null;
  const f = Math.max(0, Math.min(B.frames.length - 1, S.f));
  const fr = B.frames[f];
  const body = (i: number) => ({x: fr[i * 3], y: fr[i * 3 + 1], a: fr[i * 3 + 2]});
  const wpt = (i: number, off: [number, number]): [number, number] => {
    if (i < 0) return [HK.x, HK.y];
    const b = body(i), c = Math.cos(b.a), s = Math.sin(b.a);
    return [b.x + off[0] * c - off[1] * s, b.y + off[0] * s + off[1] * c];
  };
  const mobO = (S.on('fail') ? S.ease('fail', 16) : 0) * (S.on('split') ? 1 - S.ease('split', 12) : 1);
  // code: the card with highlights, then the re-form into applyPrim + evaluateOption
  const hl = [{at: 'const', a: 2, b: 2, c: C.blue, until: 'left'}, {at: 'left', a: 4, b: 4, c: C.blue, until: 'right'}, {at: 'right', a: 5, b: 5, c: C.blue, until: 'apply'},
    {at: 'apply', a: 6, b: 10, c: C.violet, until: 'zero'}, {at: 'zero', a: 10, b: 10, c: C.red, until: 'split'}];
  const rp = S.on('split') ? cl01(S.lin('split', 56)) : 0;
  // values rising up the threads
  const rise = (k: string, d = 0) => (S.on(k, d) ? smooth(S.lin(k, 18, d)) : 0);
  const chips = [
    {v: '1', from: 1, th: 1, p: rise('left')},
    {v: '2', from: 3, th: 3, p: rise('right')},
    {v: '0', from: 4, th: 4, p: rise('right', 6), bad: S.on('apply') ? S.ease('apply', 12, 10) : 0},
  ];
  const divLit = S.on('apply') ? Math.sin(Math.PI * cl01(S.lin('apply', 30, 8))) : 0;
  const noneO = S.f >= snap2 + 12 ? S.ease(snap2 + 12, 14) : 0;
  return (<>
    <H at="fail">Evaluating with Option</H>
    {rp <= 0 ? <LeanCard x={PC.x} y={PC.y} s={PC.s} w={OW} lines={OL} hl={hl} at="fail" />
      : rp < 1 ? <ReformCard p={rp} /> : <LeanCard x={PC.x} y={PC.y} s={PC.s} w={NW} lines={NL} />}
    {/* the mobile */}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: mobO}}>
      <Lab x={HK.x - 120} y={196} s={28} mono c={C.text}>1 + 2 / 0</Lab>
      <Illus x={HK.x + 60} y={200} t="for example" />
      <Svg>
        <path d={`M${HK.x - 70},${HK.y - 28} H${HK.x + 70}`} stroke="#7d8593" strokeWidth={8} strokeLinecap="round" />
        <path d={`M${HK.x},${HK.y - 28} V${HK.y - 10}`} stroke="#7d8593" strokeWidth={5} />
        <circle cx={HK.x} cy={HK.y - 2} r={9} fill="none" stroke="#b9c0cb" strokeWidth={4} />
        {THREADS.map((t, i) => {
          const [x1, y1] = wpt(t.a, t.pa), [x2, y2] = wpt(t.b, t.pb);
          const snapAt = i === SNAP_DIV ? snap1 : i === SNAP_HOOK ? snap2 : Infinity;
          if (S.f < snapAt) return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9ced8" strokeWidth={2.5} />;
          // snapped: two short loose ends that fade
          const k = cl01((S.f - snapAt) / 12);
          if (k >= 1) return null;
          return <g key={i} opacity={1 - k} stroke={C.red} strokeWidth={2.5}>
            <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * 0.25} y2={y1 + (y2 - y1) * 0.25 + 18 * k} />
            <line x1={x2} y1={y2} x2={x2 - (x2 - x1) * 0.25} y2={y2 - (y2 - y1) * 0.25 + 8 * k} />
          </g>;
        })}
      </Svg>
      {MBODIES.map((m, i) => {
        const b = body(i);
        if (b.y > 1200) return null;
        return <div key={m.id} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `rotate(${b.a}rad)`, transformOrigin: `${b.x}px ${b.y}px`}}>
          {m.id === 'plus' || m.id === 'div' ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <path d={`M${b.x - (m.id === 'plus' ? 115 : 80)},${b.y + 32} H${b.x + (m.id === 'plus' ? 115 : 80)}`} stroke="#9aa3b5" strokeWidth={5} strokeLinecap="round" />
          </svg> : null}
          <TreeNode n={{id: m.id, label: m.label, kind: m.kind, x: b.x, y: b.y}} lit={m.id === 'div' ? divLit : 0} bad={m.id === 'div' && S.on('zero') ? S.ease('zero', 10) : 0} />
        </div>;
      })}
      {chips.map((c, i) => {
        if (c.p <= 0) return null;
        const th = THREADS[c.th];
        const [x0, y0] = wpt(c.from, [0, -40]), [x1, y1] = wpt(th.a, th.pa);
        const x = lerp(x0, x1, c.p) + (c.p >= 1 ? 0 : 0), y = lerp(y0, y1, c.p) + 4;
        return <ValChip key={i} x={x} y={y} t={c.v} s={24} c={c.bad ? (c.bad > 0.5 ? C.red : C.gold) : C.gold} />;
      })}
      {noneO > 0 ? <div style={{position: 'absolute', left: HK.x, top: HK.y + 90, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * eo(noneO)})`, opacity: noneO}}><Ctor k="none" s={40} /></div> : null}
    </div>
    <Info x={PC.x} y={PC.y + cardH(NL.length, PC.s) + 26} w={1010} s={22} at="res"
      lines={[EVAL_SPLIT_14, R_NONE, {t: EVAL_12_0, at: S.at('res', 40)}, {t: R_NONE, at: S.at('res', 40)}, {t: EVAL_18_2, at: S.at('res', 70)}, {t: R_SOME5, at: S.at('res', 70)}]} />
    <Illus x={PC.x + 1010 + 16} y={PC.y + cardH(NL.length, PC.s) + 32} t="for example" o={S.on('res', 40) ? S.ease('res', 12, 40) : 0} />
  </>);
};

// ------------------------------------------------------------------ S0603 Saying why (pause, lightning)
const SG = {x: 100, y: 250, s: 26};
const SGG = leanGeom(SG.x, SG.y, SG.s);
const EA = {x: 100, y: 350, s: 26};
const EAL = EXC_ARM.split('\n');
const T3 = fourteenTree(1400, 420, 130, 128);
const ERRC = {x: 1488, y: 420};
const BOLT = {x: 1250, y: 0, w: 300, h: 388};
export const S0603: React.FC = () => {
  const S = useS();
  const gd = useGapDim();
  const treeIn = S.on('two') ? S.ease('two', 16) : 0;
  const ESA = EXC_SIG.indexOf('Except String'), ESB = ESA + 'Except String'.length;
  const typeHL = S.on('type') ? S.ease('type', 12) : 0;
  const t45 = S.on('times') ? S.ease('times', 14) : 0;
  const t0 = S.on('minus') ? S.ease('minus', 14) : 0;
  const boltK = S.on('top') ? S.lin('top', 16, 4) : 0;
  const boltO = boltK > 0 && boltK < 1 ? Math.sin(Math.PI * boltK) : 0;
  const bad = S.on('top') ? S.ease('top', 10, 10) : 0;
  const errO = S.on('top') ? S.ease('top', 14, 16) : 0;
  return (<>
    <div style={{opacity: gd}}><H at="two">Saying why</H></div>
    <LeanCard x={SG.x} y={SG.y} s={SG.s} w={wOf([EXC_SIG], SG.s)} lines={[EXC_SIG]} at="type" />
    {typeHL > 0 ? <Svg><SpanBox g={SGG} n={1} a={ESA} b={ESB} c={C.teal} o={typeHL} /></Svg> : null}
    <LeanCard x={EA.x} y={EA.y} s={EA.s} w={wOf(EAL, EA.s)} lines={EAL} at="div" hl={[{at: 'div', a: 3, b: 3, c: C.red}]} />
    <Info x={100} y={EA.y + cardH(EAL.length, EA.s) + 44} w={800} s={26} at="q" lines={[EVAL_EXCEPT_14, {t: R_ERR14, at: 'ans'}]} />
    <Question at="q" x={100} y={800} w={900}>What does <span style={{fontFamily: mono}}>fourteenDivided</span> report?</Question>
    <Ring x={1100} y={860} />
    {/* the tree (a callback), evaluated bottom up */}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: treeIn}}>
      <TreeEdges nodes={T3} />
      {T3.map(n => (
        <TreeNode key={n.id} n={n} val={n.id === 'times' ? '45' : n.id === 'minus' ? '0' : undefined} valP={n.id === 'times' ? t45 : n.id === 'minus' ? t0 : 0}
          lit={n.id === 'times' ? Math.sin(Math.PI * t45) : n.id === 'minus' ? Math.sin(Math.PI * t0) : 0} bad={n.id === 'div' ? bad : 0} />
      ))}
    </div>
    {boltO > 0 ? (
      <Fx x={BOLT.x} y={BOLT.y} w={BOLT.w} h={BOLT.h} effects={[lightning({lightningType: 'strike', origin: [0.5, 0], direction: [0.5, 1], coreRadius: 3, coreOpacity: boltO, glowRadius: 34, glowOpacity: 0.9 * boltO,
        glowColor: '#8fb8ff', coreColor: '#ffffff', seed: 11, conductivityState: 4, complexity: 7})]}>
        <div style={{width: BOLT.w, height: BOLT.h}} />
      </Fx>
    ) : null}
    {/* the error card hangs from div */}
    {errO > 0 ? <>
      <Svg style={{opacity: errO}}><path d={`M${1400 + 64},${420} H${ERRC.x + 6}`} stroke={C.red} strokeWidth={3} /></Svg>
      <div style={{position: 'absolute', left: ERRC.x, top: ERRC.y, transform: `translateY(-50%) translateY(${(1 - errO) * -16}px)`, opacity: errO, boxSizing: 'border-box',
        background: rgba(C.red, 0.12), border: `2.5px solid ${C.red}`, borderRadius: 12, padding: '6px 14px', boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}}>
        <div style={{fontFamily: mono, fontWeight: 700, fontSize: 22, color: C.red}}>error</div>
        <div style={{fontFamily: mono, fontSize: 22, color: C.text, whiteSpace: 'pre'}}>Tried to divide 14 by zero</div>
      </div>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0604 One evaluator, two ways to fail (the plug socket)
const OC = {x: 100, y: 240, s: 22};
const OCL = SPLIT.split('\n');
const XC = {x: 960, y: 240, s: 22};
const XCL = [...APPLY_EXC.split('\n'), '', ...EVAL_EXCEPT.split('\n')];
const OLIT = [1, 5, 7], XLIT = [1, 5, 6, 7, 8, 10];
const MC = {x: 100, y: 290, s: 24};
const MG = leanGeom(MC.x, MC.y, MC.s);
const GL = GEN_EVALM.split('\n');
const DL = [...DIV_APPLY.split('\n'), '', ...DIV_EVALM.split('\n')];
const SOCK = {x: 940, y: MG.mid(2)};
const PARK1: [number, number] = [1260, 480], PARK2: [number, number] = [1260, 640], PARK3: [number, number] = [1260, 580], PARK4: [number, number] = [1260, 740];
export const S0604: React.FC = () => {
  const S = useS();
  const OG = leanGeom(OC.x, OC.y, OC.s), XG = leanGeom(XC.x, XC.y, XC.s);
  const merge = S.on('one') ? smooth(S.lin('one', 22)) : 0;
  const pair = 1 - merge;
  const genIn = S.on('one') ? S.ease('one', 14, 12) : 0;
  const toDiv = S.on('pass') ? S.ease('pass', 14) : 0;
  const lit = S.on('diff') ? S.ease('diff', 14, 6) : 0;
  const oLines = OCL.map((t, i) => (OLIT.includes(i + 1) ? t : {t, dim: S.at('diff', 6)}));
  const xLines = XCL.map((t, i) => (XLIT.includes(i + 1) ? t : {t, dim: S.at('diff', 6)}));
  // the lit division arms drop out towards the plugs' parks
  const fly = S.on('one') ? smooth(S.lin('one', 20, 6)) : 0;
  const flyO = fly > 0 && fly < 1 ? 1 : 0;
  const armBox = (g: ReturnType<typeof leanGeom>, n0: number, n1: number, x: number, w: number) => ({x, y: g.line(n0), w, h: (n1 - n0 + 1) * g.lh});
  const A1 = armBox(OG, 5, 5, OC.x, wOf(OCL, OC.s)), A2 = armBox(XG, 5, 8, XC.x, wOf(XCL, XC.s));
  const leadO = genIn;
  const r1 = S.on('popt', 26) && !S.on('pexc', 40), r2 = S.on('pexc', 40);
  const r3 = S.on('pass', 56) && !S.on('fail', 40), r4 = S.on('fail', 40);
  return (<>
    <H at="diff">One evaluator, two ways to fail</H>
    {/* the two evaluators side by side; same lines go grey */}
    {pair > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: pair, transform: `translateX(${-merge * 200}px) scale(${1 - 0.1 * merge})`, transformOrigin: '100px 240px'}}>
      <LeanCard x={OC.x} y={OC.y} s={OC.s} w={wOf(OCL, OC.s)} lines={oLines} at="diff" />
      <LeanCard x={XC.x} y={XC.y} s={XC.s} w={wOf(XCL, XC.s)} lines={xLines} at="diff" d={4} />
      {lit > 0 ? <Svg style={{opacity: lit}}>
        {OLIT.map(n => <rect key={'o' + n} x={OC.x + 2} y={OG.line(n)} width={5} height={OG.lh} fill={C.gold} />)}
        {XLIT.map(n => <rect key={'x' + n} x={XC.x + 2} y={XG.line(n)} width={5} height={XG.lh} fill={C.gold} />)}
      </Svg> : null}
    </div> : null}
    {flyO ? <Svg>
      {[[A1, PARK1], [A2, PARK2]].map(([a, pk]: any, i) => (
        <rect key={i} x={lerp(a.x, pk[0], fly)} y={lerp(a.y, pk[1] - 38, fly)} width={lerp(a.w, 300, fly)} height={lerp(a.h, 76, fly)} rx={12} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={2.5} opacity={1 - 0.6 * fly} />
      ))}
    </Svg> : null}
    {/* one evaluator: applyPrim as an argument, then applyDiv */}
    {genIn > 0 && toDiv < 1 ? <div style={{opacity: 1 - toDiv}}><LeanCard x={MC.x} y={MC.y} s={MC.s} w={wOf(GL, MC.s)} lines={GL} at={S.at('one', 12)} hl={[{at: S.at('one', 20), a: 1, b: 2, c: C.teal, until: 'popt'}]} /></div> : null}
    {toDiv > 0 ? <div style={{opacity: toDiv}}><LeanCard x={MC.x} y={MC.y} s={MC.s} w={wOf(DL, MC.s)} lines={DL.map((t, i) => (i < 2 ? t : {t, at: S.at('pass', 6 + i * 2)}))} hl={[{at: S.at('pass', 10), a: 2, b: 2, c: C.teal, until: S.at('pass', 50)}]} /></div> : null}
    {leadO > 0 ? <Svg style={{opacity: leadO * 0.7}}><path d={`M${MC.x + wOf(DL, MC.s) + 14},${SOCK.y} H${SOCK.x - 64 - 8}`} stroke={C.teal} strokeWidth={2.5} strokeDasharray="8 7" /></Svg> : null}
    <PlugSocket x={SOCK.x} y={SOCK.y} at={S.at('one', 14)} name="applyPrim" label="the operator function" labelPos="below" labelW={240} labelBelow={44}
      relabel={[{name: 'applyDiv', label: 'just division', at: 'div'}]}
      plugs={[
        {name: 'applyPrimOption', tag: 'Option', park: PARK1, show: ['one', 24], in: 'popt', out: 'pexc', hide: 'div', dur: 22},
        {name: 'applyPrimExcept', tag: 'Except String', park: PARK2, show: ['one', 24], in: ['pexc', 16], out: ['div', 0], hide: ['div', 12], dur: 22},
        {name: 'applyDivOption', tag: 'Option', park: PARK3, show: ['div', 16], in: ['pass', 34], out: 'fail', dur: 22},
        {name: 'applyDivExcept', tag: 'Except String', park: PARK4, show: ['div', 16], in: ['fail', 20], dur: 22},
      ]} />
    {r1 || r2 ? <Info key={r2 ? 'p2' : 'p1'} x={MC.x} y={MC.y + cardH(GL.length, MC.s) + 30} w={760} s={22} at={r2 ? S.at('pexc', 40) : S.at('popt', 26)} out="div" lines={r2 ? [EVAL_M_PEXC, R_ERR14] : [EVAL_M_POPT, R_NONE]} /> : null}
    {r3 || r4 ? <Info key={r4 ? 'd2' : 'd1'} x={MC.x} y={MC.y + cardH(DL.length, MC.s) + 14} w={760} s={22} at={r4 ? S.at('fail', 40) : S.at('pass', 56)} lines={r4 ? [EVAL_M_DEXC, R_ERR14] : [EVAL_M_DOPT, R_NONE]} /> : null}
  </>);
};
