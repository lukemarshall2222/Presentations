// Defaults: a default type in a slot and the cast an unwanted one spreads (colorCorrection); HPlus α α α and its three cells;
// the default springs (Matter.js); the pause on fun x => x + 5; every operator as a class.
import React, {useMemo} from 'react';
// @ts-ignore no types are installed for matter-js
import Matter from 'matter-js';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, H, Svg, useS, rgba, interpolate, CL, MONO, FONT, Ring} from '../kit';
import {LeanCard, leanGeom, Info} from '../lean';
import {Fx, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {InstanceTable, IRow} from '../instances';
import {TypeCard, Slot, Tx, LnL, Cap, TPOS, TNAT, WARM, lerp, smooth, cl01, mix, dk, lt} from '../world';
import {DEFAULT_INST, DEFAULT_CALLS, DEFAULT_REPLIES, DEFAULT2_INST, DEFAULT2_CHECK, DEFAULT2_REPLY, FUN5, FUN5_REPLY, CHECK5, CHECK5_REPLY, CHECK5INT, CHECK5INT_REPLY, BITAND} from '../code';

const cardW = (lines: string[], s: number) => Math.round(Math.max(...lines.map(l => l.length)) * s * 0.6 + s * 1.6 + 8);
const {Engine, Bodies, Body, Composite, Constraint} = Matter;

/** One of the three α cells of HPlus α α α, as a solid block: grey and empty, or holding a type. */
export const Block: React.FC<{cx: number; cy: number; t?: string; fill?: number; w?: number; h?: number; o?: number; pin?: boolean; s?: number}> = ({cx, cy, t, fill = 0, w = 170, h = 110, o = 1, pin, s = 40}) => {
  const col = mix('#5b6170', TNAT, fill);
  const id = `blk${Math.round(cx)}${Math.round(cy)}${Math.round(w)}`;
  return (
    <g opacity={o} transform={`translate(${cx - w / 2},${cy - h / 2})`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lt(col, 0.14)} /><stop offset="0.6" stopColor={col} /><stop offset="1" stopColor={dk(col, 0.35)} /></linearGradient></defs>
      <rect x={5} y={10} width={w} height={h} rx={16} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={w} height={h} rx={16} fill={`url(#${id})`} stroke={dk(col, 0.45)} strokeWidth={3} />
      <rect x={10} y={6} width={w - 20} height={6} rx={3} fill="#fff" opacity={0.25} />
      {pin ? <><circle cx={w / 2} cy={-2} r={9} fill="#c9ced8" stroke="#6b7080" strokeWidth={2} /><circle cx={w / 2 - 2} cy={-4} r={3} fill="#fff" opacity={0.7} /></> : null}
      <Tx x={w / 2} y={h / 2 + s * 0.36} s={s} m c={fill > 0.5 ? '#f2fffd' : '#cfd3dc'} w={700}>{fill > 0.5 ? (t ?? 'Nat') : 'α'}</Tx>
    </g>
  );
};

// ------------------------------------------------------------------ S0301 An instance used anyway
const PROG = ['let total := sum xs', 'let avg := total / count', 'let scaled := avg * 2.5', 'let rounded := scaled.round', 'let label := toString rounded', 'show label'];
export const S0301: React.FC = () => {
  const S = useS();
  // the Python sketch: the default value slides into the empty argument
  const PY = {x: 100, y: 250};
  const slide = smooth(S.lin('python', 22, 6));
  const pyIn = S.ease('python', 12);
  // the type slot, filled by a type card the same way
  const TS = {x: 1340, y: 330};
  const natIn = smooth(S.lin('type', 20));
  const wrong = S.on('wrong') ? smooth(S.lin('wrong', 18)) : 0; // the slot is refilled (the wrong card for this program)
  const spread = S.on('wrong') ? S.lin('wrong', 70, 14) : 0;
  const err = S.ease('error', 12);
  const back = S.ease('sparingly', 14);
  const P = {x: 1010, y: 520, s: 26};
  const gP = leanGeom(P.x, P.y, P.s);
  const PW = 820;
  return (<>
    <H at="inputs">An instance used anyway</H>
    {S.on('strict') ? <Cap x={100} y={250} s={30} c={C.text} o={S.ease('strict', 12) * (1 - S.ease('python', 10))}>the search runs only when every input is known… <span style={{color: C.dim}}>sometimes too strict</span></Cap> : null}
    {/* Python, grey: a default value for an optional argument */}
    {S.on('python') ? <div style={{opacity: pyIn}}>
      <LnL x={PY.x} y={PY.y} t={'def greet(name="world"):'} s={30} c={C.slate} bg />
      <LnL x={PY.x} y={PY.y + 92} t={'greet(       )'} s={30} c={C.slate} bg />
      <Illus x={PY.x + 520} y={PY.y + 14} t="sketch" />
      <div style={{position: 'absolute', left: PY.x + 20 + 6 * 18 - 4, top: PY.y + 92 + 8, width: 7 * 18 + 8, height: 40, borderRadius: 8, border: `2px dashed ${rgba(C.slate, 0.8 * (1 - slide))}`}} />
      <div style={{position: 'absolute', left: lerp(PY.x + 20 + 15 * 18, PY.x + 20 + 6 * 18, slide), top: lerp(PY.y + 8, PY.y + 92 + 8, slide) - Math.sin(slide * Math.PI) * 40, fontFamily: MONO, fontSize: 30, lineHeight: 1.3, color: mix(C.slate, C.gold, slide), whiteSpace: 'pre'}}>"world"</div>
    </div> : null}
    {/* the type slot */}
    {S.on('python') ? <Svg style={{opacity: pyIn}}>
      <Slot cx={TS.x} cy={TS.y} w={220} h={120} label="a type slot" c={natIn > 0.9 ? TNAT : C.line} fill={natIn > 0.9 ? 1 : 0} />
      {natIn <= 0 ? <Tx x={TS.x} y={TS.y + 16} s={48} m c={C.slate}>?</Tx> : null}
      {natIn > 0 && wrong < 0.5 ? <TypeCard t="Nat" cx={lerp(TS.x + 260, TS.x, natIn)} cy={lerp(TS.y - 120, TS.y, natIn)} w={200} h={108} o={1 - wrong * 2} /> : null}
      {wrong > 0 ? <TypeCard t="Nat" cx={lerp(TS.x - 260, TS.x, wrong)} cy={lerp(TS.y - 120, TS.y, wrong)} w={200} h={108} glow={S.on('error') ? 1 - back : 0} c={mix(TNAT, '#c98a4d', spread * (1 - back))} /> : null}
    </Svg> : null}
    {S.on('default') ? <Cap x={100} y={470} w={820} s={32} c={C.text} o={S.ease('default', 12)}>default instance: <span style={{color: C.dim}}>used even when some inputs are unknown</span></Cap> : null}
    {S.on('check') ? <Cap x={100} y={590} w={820} s={30} c={C.green} o={S.ease('check', 12)}>a program can type-check instead of failing</Cap> : null}
    {S.on('harder') ? <Cap x={100} y={650} w={820} s={30} c={WARM} o={S.ease('harder', 12)}>but which type gets picked is harder to predict</Cap> : null}
    {S.on('sparingly') ? <Cap x={100} y={760} s={44} c={C.text} o={back} style={{fontWeight: 800}}>use sparingly</Cap> : null}
    {/* a small program under the slot; the cast spreads down it line by line */}
    {S.on('harder') ? <>
      <div style={{position: 'absolute', left: P.x, top: P.y, width: PW, height: PROG.length * gP.lh + P.s + 4, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, opacity: S.ease('harder', 12)}} />
      {PROG.map((t, i) => {
        const k = cl01(spread * 6.5 - i) * (1 - back);
        const temp = k * Math.min(1, 0.5 + 0.1 * i);
        return <Fx key={i} x={P.x + 4} y={gP.line(i + 1)} w={PW - 8} h={gP.lh} effects={[colorCorrection({temperature: temp, saturation: 1 + k * (1.2 + 0.5 * i), exposure: 0.2 * k})]}>
          <div style={{position: 'absolute', left: 0, top: 2, width: PW - 8, height: gP.lh - 4, background: '#4d4f55', borderRadius: 6}} />
          <div style={{position: 'absolute', left: P.s * 0.8 - 2, top: 0, fontFamily: MONO, fontSize: P.s, lineHeight: `${gP.lh}px`, whiteSpace: 'pre', color: '#e8edf7', opacity: S.ease('harder', 12)}}>{t}</div>
          
        </Fx>;
      })}
      <Illus x={P.x + PW - 112} y={P.y + PROG.length * gP.lh + P.s + 16} t="sketch" o={S.ease('harder', 12)} />
      {/* the connector from the slot down to line 1 */}
      <Svg><line x1={TS.x} y1={TS.y + 74} x2={TS.x} y2={P.y - 6} stroke={WARM} strokeWidth={3} strokeDasharray="6 6" opacity={S.ease('wrong', 10) * (1 - back)} /></Svg>
      {err > 0 ? <Svg>
        <path d={`M${P.x + 20},${gP.under(6) + 4} ${Array.from({length: 24}, (_, q) => `q4,${q % 2 ? 6 : -6} 8,0`).join(' ')}`} fill="none" stroke={C.red} strokeWidth={3} opacity={err} />
        <circle cx={P.x + PW - 40} cy={gP.mid(6)} r={20 * err} fill={C.red} />
        <Tx x={P.x + PW - 40} y={gP.mid(6) + 9} s={26} c="#fff" w={900} o={err}>✗</Tx>
      </Svg> : null}
      {err > 0 ? <Cap x={P.x + 260} y={gP.mid(6) - 17} s={24} c={C.red} o={err}>error here, far from the cause</Cap> : null}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Plain addition as a special case
const LIBROWS: IRow[] = [
  {id: 'l1', cls: 'Add', args: ['Nat'], faint: true},
  {id: 'l2', cls: 'Add', args: ['Int'], faint: true},
  {id: 'np', cls: 'HPlus', args: ['Nat', 'Pos', 'Pos'], impl: 'addNatPos'},
  {id: 'pn', cls: 'HPlus', args: ['Pos', 'Nat', 'Pos'], impl: 'addPosNat'},
];
const BX = [360, 580, 800], BY = 820;
export const S0302: React.FC = () => {
  const S = useS();
  const CD = {x: 80, y: 250, s: 26};
  const L = [...DEFAULT_INST.split('\n'), '', ...DEFAULT_CALLS.split('\n')];
  const lines = L.map((t, i) => ({t, at: i < 2 ? S.at('inst', i * 5) : i === 2 ? S.at('inst', 8) : i === 3 ? S.at('both') : i === 4 ? S.at('nat') : S.at('only')}));
  const W = cardW(L, CD.s);
  const R = DEFAULT_REPLIES.split('\n');
  const rows: IRow[] = [...LIBROWS, {id: 'aaa', cls: 'HPlus', args: ['α', 'α', 'α'], arrow: '←', impl: 'Add α', implC: C.teal, at: 'inst'}];
  // the three α cells, close up
  const cellsIn = S.ease('inst', 14, 10);
  const f1 = S.on('both') ? smooth(S.lin('both', 14, 6)) : 0, f3 = S.on('both') ? smooth(S.lin('both', 14, 22)) : 0;
  const reset = S.ease('only', 12);
  const one = S.on('only') ? smooth(S.lin('only', 14, 10)) : 0;
  const fillOf = (i: number) => (i === 0 ? (f1 * (1 - reset) + one * reset) : i === 1 ? f1 * (1 - reset) : f3 * (1 - reset));
  const qLit = S.ease('two', 10);
  return (<>
    <H at="here">Plain addition as a special case</H>
    {S.on('special') ? <Cap x={80} y={240} s={30} c={C.text} o={S.ease('special', 12) * (1 - S.ease('inst', 10))}>addition: all three types the same</Cap> : null}
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={W} lines={lines} at="inst" />
    <Info x={CD.x + W + 30} y={CD.y + 3 * 37.7} w={480} s={26} lines={[{t: R[0], at: S.at('both', 30)}, {t: R[1], at: 'nat'}, {t: R[2], at: S.at('two')}]} at="both" d={24} />
    <InstanceTable x={1300} y={250} s={26} rows={rows} at="here" tag={null} />
    {/* the row's three α cells, close up: filled by the call's argument types */}
    {cellsIn > 0 ? <Svg style={{opacity: cellsIn}}>
      <Tx x={BX[0] - 200} y={BY + 12} s={36} m c={C.teal}>HPlus</Tx>
      {BX.map((x, i) => <Block key={i} cx={x} cy={BY} fill={fillOf(i)} />)}
      <Tx x={BX[1]} y={BY - 86} s={26} c={C.dim}>the row's three cells, all α</Tx>
      {S.on('only', 20) ? <>
        {[1, 2].map(i => <g key={i} opacity={S.ease('only', 10, 20)}>
          <Tx x={BX[i]} y={BY + 96} s={30} m c={mix(C.slate, C.text, qLit)}>{i === 1 ? '?m.2' : '?m.3'}</Tx>
        </g>)}
      </> : null}
    </Svg> : null}
    {S.on('used') ? <Cap x={1000} y={790} w={820} s={30} c={C.text} o={S.ease('used', 12)}>used only when both argument types are known</Cap> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Making it the default: Matter.js springs
const TRACK_Y = 790, BW = 170, BH = 110, B0X = 470, GAP = 220;
const bakeSprings = (attrF: number, n: number) => {
  (Matter.Common as any)._seed = 7;
  const e = Engine.create({positionIterations: 10, velocityIterations: 8});
  e.gravity.y = 1;
  const floor = Bodies.rectangle(960, TRACK_Y + BH / 2 + 20, 2400, 40, {isStatic: true, friction: 0.02});
  const b0 = Bodies.rectangle(B0X, TRACK_Y, BW, BH, {friction: 0.02});
  const b1 = Bodies.rectangle(1130, TRACK_Y, BW, BH, {friction: 0.02, frictionAir: 0.02, inertia: Infinity});
  const b2 = Bodies.rectangle(1500, TRACK_Y, BW, BH, {friction: 0.02, frictionAir: 0.02, inertia: Infinity});
  Body.setStatic(b0, true);
  const k1 = Constraint.create({bodyA: b0, bodyB: b1, length: GAP, stiffness: 0, damping: 0.1});
  const k2 = Constraint.create({bodyA: b0, bodyB: b2, length: 2 * GAP, stiffness: 0, damping: 0.1});
  Composite.add(e.world, [floor, b0, b1, b2, k1, k2]);
  const out: {x1: number; x2: number; k: number}[] = [];
  for (let f = 0; f < n; f++) {
    const k = 0.08 * cl01((f - attrF) / 15);
    k1.stiffness = k; k2.stiffness = k;
    out.push({x1: b1.position.x, x2: b2.position.x, k});
    for (let j = 0; j < 4; j++) Engine.update(e, 1000 / 30 / 4);
  }
  return out;
};
/** A spring between two x positions on the track: a loose wavy line when slack, a tight coil when stiff. */
export const Spring: React.FC<{xa: number; xb: number; y: number; k: number; arch?: number}> = ({xa, xb, y, k, arch = 0}) => {
  const t = cl01(k / 0.08);
  const n = 140, pts: string[] = [];
  const coils = Math.max(6, Math.round(Math.abs(xb - xa) / 26));
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = lerp(xa, xb, u);
    const base = y - arch * Math.sin(u * Math.PI);
    const slack = (1 - t) * (22 * Math.sin(u * Math.PI) + 10 * Math.sin(u * Math.PI * 5));
    const coil = t * 13 * Math.sin(u * Math.PI * 2 * coils) * (u > 0.04 && u < 0.96 ? 1 : 0);
    pts.push(`${x.toFixed(1)},${(base + slack + coil).toFixed(1)}`);
  }
  return <polyline points={pts.join(' ')} fill="none" stroke={mix('#7b8292', '#d9dde6', t)} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />;
};
export const S0303: React.FC = () => {
  const S = useS();
  const attrF = S.at('attr');
  const sim = useMemo(() => bakeSprings(attrF, S.dur + 2), [attrF, S.dur]);
  const k = Math.max(0, Math.min(sim.length - 1, S.f));
  const st = sim[k];
  const CD = {x: 80, y: 250, s: 28};
  const L = [...DEFAULT2_INST.split('\n'), '', DEFAULT2_CHECK];
  const lines = L.map((t, i) => ({t, at: i === 0 ? S.at('attr') : i < 3 ? S.at('make', (i - 1) * 5) : i === 3 ? S.at('make', 10) : S.at('same')}));
  const W = cardW(L, CD.s);
  const fill1 = S.ease('attr', 14, 30), fill2 = S.ease('attr', 14, 34);
  const trIn = S.ease('almost', 16);
  return (<>
    <H at="almost">Making it the default</H>
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={W} lines={lines} at="make" hl={[{at: 'attr', a: 1, b: 1, c: C.gold, until: 'same'}]} />
    <Info x={CD.x + W + 40} y={CD.y + 4 * 40.6} w={520} s={30} lines={[DEFAULT2_REPLY]} at="nn" />
    {S.on('one') ? <Cap x={CD.x + W + 40} y={CD.y + 10} w={760} s={28} o={S.ease('one', 12)}>one argument given… <span style={{color: C.text}}>the other one has the same type</span></Cap> : null}
    <Svg style={{opacity: trIn}}>
      {/* the track */}
      <rect x={300} y={TRACK_Y + BH / 2 + 4} width={1400} height={14} rx={7} fill="#2b303b" stroke="#3d4452" strokeWidth={2} />
      {Array.from({length: 15}, (_, i) => <rect key={i} x={320 + i * 92} y={TRACK_Y + BH / 2 + 18} width={10} height={20} rx={3} fill="#252a34" />)}
      <Spring xa={B0X + BW / 2} xb={st.x1 - BW / 2} y={TRACK_Y + 10} k={st.k} />
      <Spring xa={B0X} xb={st.x2} y={TRACK_Y - BH / 2 - 16} k={st.k} arch={90} />
      <Block cx={B0X} cy={TRACK_Y} fill={1} pin />
      <Block cx={st.x1} cy={TRACK_Y} fill={fill1} />
      <Block cx={st.x2} cy={TRACK_Y} fill={fill2} />
      <Tx x={B0X} y={TRACK_Y + 120} s={24} c={C.dim}>given: Nat</Tx>
    </Svg>
    {S.on('attr', 10) ? <Cap x={B0X + 2 * GAP + 160} y={TRACK_Y - 200} s={26} c={C.gold} o={S.ease('attr', 12, 10)}>a default instance: the springs tighten</Cap> : null}
    {S.on('filled') ? <Cap x={300} y={TRACK_Y + 150} w={1400} center s={30} c={C.text} o={S.ease('filled', 12)}>the unknown types filled in by the default, <span style={{fontFamily: MONO, color: C.teal}}>HPlus α α α</span></Cap> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 A function with a five (pause)
export const S0304: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const CD = {x: 560, y: 330, s: 40};
  const W = cardW([FUN5], CD.s);
  const pull = S.on('same') ? S.sp('same', 6, {damping: 9, stiffness: 120, mass: 0.7}) : 0;
  const SX = 760, SY = 720;
  return (<>
    <H at="every">A function with a five</H>
    {S.on('every') ? <div style={{opacity: dim}}><Cap x={100} y={244} s={28} o={S.ease('every', 12) * (1 - S.ease('q', 10))}>every operator with a mixed and a same-type version has one</Cap></div> : null}
    <LeanCard x={CD.x} y={CD.y} s={CD.s} w={W} lines={[FUN5]} at="q" />
    <Question at="q" y={660}>The type of <span style={{fontFamily: MONO}}>fun x =&gt; x + 5</span>? Nothing says what <span style={{fontFamily: MONO}}>x</span> is.</Question>
    <Ring x={1680} y={420} />
    <Info x={CD.x} y={CD.y + 120} w={640} s={36} lines={[FUN5_REPLY]} at="nn" />
    {/* the springs again, small: x pulled beside 5 */}
    {S.on('same') ? <Svg style={{opacity: S.ease('same', 10)}}>
      <rect x={SX - 140} y={SY + 44} width={560} height={10} rx={5} fill="#2b303b" />
      <Spring xa={SX + 60} xb={lerp(SX + 400, SX + 160, pull) - 50} y={SY + 4} k={0.08 * Math.min(1, pull * 1.3)} />
      <Block cx={SX} cy={SY} w={110} h={76} s={30} fill={1} t="5" pin />
      <Block cx={lerp(SX + 400, SX + 160, pull)} cy={SY} w={110} h={76} s={30} fill={smooth(pull)} t="x" />
      <Tx x={SX - 230} y={SY + 10} s={26} a="end" c={C.dim}>x : the type of 5</Tx>
    </Svg> : null}
    {/* 5 alone is a Nat (OfNat Nat's default); as an Int, an Int */}
    <LeanCard x={1180} y={640} s={30} w={cardW([CHECK5INT], 30)} lines={[{t: CHECK5}, {t: CHECK5INT, at: 'int'}]} at="too" />
    <Info x={1180} y={780} w={cardW([CHECK5INT], 30)} s={30} lines={[{t: CHECK5_REPLY}, {t: CHECK5INT_REPLY, at: S.at('int', 8)}]} at="too" d={8} />
    {after <= 0 && S.on('q') ? null : null}
  </>);
};

// ------------------------------------------------------------------ S0305 Every operator is a name
const ARITH = [
  ['x + y', 'HAdd.hAdd x y', 'HAdd', 'Add'], ['x - y', 'HSub.hSub x y', 'HSub', 'Sub'], ['x * y', 'HMul.hMul x y', 'HMul', 'Mul'],
  ['x / y', 'HDiv.hDiv x y', 'HDiv', 'Div'], ['x % y', 'HMod.hMod x y', 'HMod', 'Mod'], ['x ^ y', 'HPow.hPow x y', 'HPow', 'Pow'], ['- x', 'Neg.neg x', 'Neg', ''],
];
const BITS = [
  ['x &&& y', 'HAnd.hAnd x y', 'HAnd', 'And'], ['x ||| y', 'HOr.hOr x y', 'HOr', 'Or'], ['x ^^^ y', 'HXor.hXor x y', 'HXor', 'Xor'],
  ['~~~x', 'Complement.complement x', 'Complement', ''], ['x >>> y', 'HShiftRight.hShiftRight x y', 'HShiftRight', 'ShiftRight'], ['x <<< y', 'HShiftLeft.hShiftLeft x y', 'HShiftLeft', 'ShiftLeft'],
];
const OpTable: React.FC<{x: number; y: number; cols: number[]; rows: string[][]; rowAt: number[]; clsAt: number[]; head: number; dropAt?: number; dropStep?: number; rename?: (i: number) => {name: string; bump: number; logic?: string; logicO: number} | null}> =
  ({x, y, cols, rows, rowAt, clsAt, head, dropAt, dropStep = 6, rename}) => {
  const S = useS();
  const RH = 66, s = 26;
  const W = cols.reduce((a, b) => a + b, 0);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, opacity: head}}>
      <div style={{display: 'flex', height: 46, alignItems: 'center', borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>
        {['Expression', 'Desugaring', 'Class'].map((h, i) => <div key={i} style={{width: cols[i], paddingLeft: 14}}>{h}</div>)}
      </div>
      {rows.map((r, i) => {
        const a = S.f >= rowAt[i] ? interpolate(S.f, [rowAt[i], rowAt[i] + 10], [0, 1], CL) : 0;
        if (a <= 0) return null;
        const ca = S.f >= clsAt[i] ? interpolate(S.f, [clsAt[i], clsAt[i] + 10], [0, 1], CL) : 0;
        const dp = dropAt !== undefined && r[3] ? interpolate(S.f, [dropAt + i * dropStep, dropAt + i * dropStep + 14], [0, 1], CL) : 0;
        const rn = rename ? rename(i) : null;
        const hasH = r[2].startsWith('H') && r[3];
        return (
          <div key={i} style={{display: 'flex', height: RH, alignItems: 'center', borderBottom: `1px solid ${rgba(C.line, 0.7)}`, opacity: a, transform: `translateY(${(1 - a) * 14}px)`, position: 'relative'}}>
            <div style={{width: cols[0], paddingLeft: 14, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>{r[0]}</div>
            <div style={{width: cols[1], paddingLeft: 14, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.blue}}>{r[1]}</div>
            <div style={{width: cols[2], paddingLeft: 14, position: 'relative', height: RH}}>
              <div style={{position: 'absolute', left: 14, top: dp > 0 ? 6 : (RH - s * 1.3) / 2, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.teal, opacity: ca, lineHeight: 1.3}}>
                {hasH ? <span style={{display: 'inline-block', transform: `translateY(${-dp * 12}px)`, opacity: 1 - 0.65 * dp}}>H</span> : null}
                {hasH ? <span style={{opacity: 1 - 0.0 * dp}}>{r[2].slice(1)}</span> : r[2]}
              </div>
              {dp > 0 ? <div style={{position: 'absolute', left: 14, top: 38, fontFamily: MONO, fontSize: 21, whiteSpace: 'pre', color: rn && rn.name !== r[3] ? C.teal : rgba(C.teal, 0.75), opacity: dp,
                transform: rn ? `translateX(${-Math.max(0, rn.bump) * 12}px) rotate(${-rn.bump * 6}deg)` : undefined}}>{rn ? rn.name : r[3]}</div> : null}
              {rn && rn.logic ? <div style={{position: 'absolute', left: 14 + 21 * 0.6 * 5 + 40, top: 26, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet, opacity: rn.logicO,
                transform: `translateX(${-Math.max(0, rn.bump) * 62}px)`}}>{rn.logic}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export const S0305: React.FC = () => {
  const S = useS();
  const p0 = S.at('plus'), m0 = S.at('mixed');
  const arowAt = ARITH.map((_, i) => i === 0 ? S.at('short') : i < 6 ? p0 + i * 14 : S.at('neg'));
  const aclsAt = ARITH.map((_, i) => i === 0 ? S.at('name') : i < 6 ? m0 + i * 12 : S.at('neg'));
  const o0 = S.at('ops');
  const browAt = BITS.map((_, i) => o0 + i * 16);
  const a0 = S.at('andop');
  const bump = (i: number) => interpolate(S.f, [a0, a0 + 5, a0 + 12, a0 + 20], [0, 1, -0.3, 0], CL);
  const rename = (i: number) => {
    if (i > 1) return null;
    const logicO = S.ease('logic', 12);
    const nm = S.f >= a0 + 8 ? (i === 0 ? 'AndOp' : 'OrOp') : (i === 0 ? 'And' : 'Or');
    return {name: nm, bump: bump(i), logic: i === 0 ? '∧' : '∨', logicO};
  };
  const hadd = S.ease('hadd', 12);
  // bit rows
  const T0 = S.at('twelve');
  const bits = (v: number) => Array.from({length: 8}, (_, i) => (v >> (7 - i)) & 1);
  const A = bits(12), B = bits(10), R = bits(12 & 10);
  const BXo = 1060, BYo = 770, CWb = 52;
  const bitRow = (row: number[], y: number, at: number, label: string, col: string) => {
    const o = S.f >= at ? interpolate(S.f, [at, at + 10], [0, 1], CL) : 0;
    if (o <= 0) return null;
    return <g opacity={o}>
      {row.map((b, i) => {
        const both = A[i] && B[i];
        const hl = both ? interpolate(S.f, [T0 + 24, T0 + 32], [0, 1], CL) : 0;
        return <g key={i}>
          <rect x={BXo + i * CWb} y={y} width={CWb - 6} height={44} rx={7} fill={b ? mix('#2a3140', '#4a3f22', hl) : '#1a1e26'} stroke={both ? mix(C.slate, C.gold, hl) : b ? C.slate : C.line} strokeWidth={2} />
          <Tx x={BXo + i * CWb + (CWb - 6) / 2} y={y + 32} s={26} m c={b ? (hl > 0.5 ? C.gold : C.text) : C.dim}>{String(b)}</Tx>
        </g>;
      })}
      <Tx x={BXo + 8 * CWb + 20} y={y + 32} s={28} m a="start" c={C.gold}>{label}</Tx>
    </g>;
  };
  return (<>
    <H at="op">Every operator is a name</H>
    <OpTable x={70} y={240} cols={[150, 330, 300]} rows={ARITH} rowAt={arowAt} clsAt={aclsAt} head={S.ease('op', 12)} dropAt={S.at('drop')} />
    {hadd > 0 ? <div style={{position: 'absolute', left: 70 + 150 + 14, top: 240 + 46 + 44, fontFamily: MONO, fontSize: 20, color: rgba(C.blue, 0.8), opacity: hadd, whiteSpace: 'pre'}}>Add.add x y</div> : null}
    {S.on('name') && !S.on('plus') ? <Cap x={70 + 480} y={240 + 46 + 66 + 14} s={24} c={C.dim} o={S.ease('name', 10)}>↑ overload this name</Cap> : null}
    <OpTable x={960} y={240} cols={[160, 440, 290]} rows={BITS} rowAt={browAt} clsAt={browAt} head={S.ease('bit', 12)} dropAt={S.at('logic')} dropStep={0} rename={rename} />
    {S.on('fixed') ? <Cap x={960} y={204} s={24} c={C.dim} o={S.ease('fixed', 10)}>for fixed-width types such as <span style={{fontFamily: MONO, color: C.teal}}>UInt8</span></Cap> : null}
    {/* twelve and ten */}
    <LeanCard x={80} y={800} s={32} w={cardW([BITAND], 32)} lines={[BITAND]} at="twelve" />
    <Info x={80 + cardW([BITAND], 32) + 30} y={792} w={190} s={32} lines={['8']} at="twelve" d={36} />
    <Svg>
      {bitRow(A, BYo, T0 + 4, '12', C.gold)}
      {bitRow(B, BYo + 56, T0 + 10, '10', C.gold)}
      {S.f >= T0 + 28 ? <line x1={BXo} y1={BYo + 112} x2={BXo + 8 * CWb - 6} y2={BYo + 112} stroke={C.dim} strokeWidth={2} opacity={interpolate(S.f, [T0 + 28, T0 + 36], [0, 1], CL)} /> : null}
      {bitRow(R, BYo + 124, T0 + 32, '= 8', C.gold)}
    </Svg>
  </>);
};
