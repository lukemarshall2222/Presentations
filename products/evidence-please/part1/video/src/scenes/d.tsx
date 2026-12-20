// Connectives: evidence chips joined into a pair; the weld split into the Or.inl cradle; the table's evidence cells;
// a less-than that rfl can't prove (pause).
import React, {useMemo} from 'react';
// @ts-ignore matter-js has no types here
import Matter from 'matter-js';
import {C, FONT, MONO, H, Svg, In, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, leanGeom, paintLean, fixW} from '../lean';
import {Illus, Lab, Tick, Question, useGapDim, useAfterGap} from '../motifs';
import {Ring} from '../kit';
import {NopeNode} from '../goal';
import {lerp, smooth, cl01, STEEL, STEEL2, WOOD, WOOD2} from '../world';
import {ADD_APPEND_P, ADD_APPEND_D, AND_INTRO, OR_INL, OR_INR, AND_OR, UNUSED_WARN, FIVE_DECIDE, TRUE_INTRO, RFL_LT, RFL_LT_ERR} from '../code';

const Chip: React.FC<{x: number; y: number; t: string; o?: number; mono?: boolean; w?: number; dashed?: number}> = ({x, y, t, o = 1, mono, w = 150, dashed = 0}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - 32, width: w, height: 64, opacity: o, borderRadius: 32,
    background: dashed > 0 ? rgba(C.gold, 0.12 * (1 - dashed)) : `radial-gradient(circle at 35% 30%, #ffe2a8, ${C.gold})`, border: dashed > 0 ? `3px dashed ${rgba(C.gold, 0.8)}` : '3px solid #ffe7b8',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono ? MONO : FONT, fontSize: 28, fontWeight: 800, color: dashed > 0.5 ? C.gold : '#3a2a10', boxShadow: dashed > 0 ? undefined : '0 10px 24px rgba(0,0,0,0.45)', whiteSpace: 'pre'}}>
    <span style={{opacity: 1 - dashed * 0.6}}>{t}</span>
  </div>
);

// ------------------------------------------------------------------ S0301 And
export const S0301: React.FC = () => {
  const S = useS();
  const names = ['and', 'or', 'not', 'true', 'false', 'implies'];
  const back = 1 - 0.6 * S.ease('names', 16, 70);
  // the pair: two chips slide together under ∧ and are joined
  const pr = S.ease('pair', 22);
  const PX = 1500, PY = 420;
  const ax0 = PX - 330, bx0 = PX + 330;
  // R-F-L, R-F-L: the chips fly to sit under the two sides of the statement
  const card = {x: 100, y: 540, s: 28};
  const g = leanGeom(card.x, card.y, card.s);
  const fly = S.ease('rfl', 26);
  const sideA = [24, 33], sideB = [36, 64];
  const ta = [(g.col(sideA[0]) + g.col(sideA[1])) / 2, (g.col(sideB[0]) + g.col(sideB[1])) / 2];
  const CY2 = card.y + 2 * g.lh + card.s + 44;
  const ax = lerp(lerp(ax0, PX - 86, pr), ta[0], fly), ay = lerp(PY, CY2, fly);
  const bx = lerp(lerp(bx0, PX + 86, pr), ta[1], fly), by = lerp(PY, CY2, fly);
  const joined = interpolate(pr, [0.9, 1], [0, 1], CL) * (1 - S.ease('rfl', 8));
  // the #check reply lights piece by piece: one argument, then the other, then the pair
  const t0 = S.at('intro', 14);
  const seg = (k: number) => interpolate(S.f, [t0 + k * 18, t0 + k * 18 + 8], [0, 1], CL);
  const reply = AND_INTRO; // @And.intro : ∀ {a b : Prop}, a → b → a ∧ b
  const iA = reply.indexOf('a →'), iB = reply.indexOf('b →'), iP = reply.lastIndexOf('a ∧ b');
  const parts: [string, number][] = [[reply.slice(0, iA), -1], [reply.slice(iA, iA + 3), 0], [' ', -1], [reply.slice(iB, iB + 3), 1], [' ', -1], [reply.slice(iP), 2]];
  const pulse = (k: number) => interpolate(S.f, [t0 + k * 18, t0 + k * 18 + 6, t0 + k * 18 + 16], [1, 1.12, 1], CL);
  return (<>
    <H at={0} color={C.violet}>And</H>
    <div style={{position: 'absolute', left: 100, top: 232, display: 'flex', gap: 34, opacity: back}}>
      {names.map((n, i) => { const p = S.ease('names', 10, i * 6); return <div key={i} style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.violet, opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>{n}</div>; })}
    </div>
    {S.on('conn') ? <Lab x={100} y={292} s={26} c={C.dim} wt={600} o={S.ease('conn', 12) * back}>connectives: each one says what counts as its evidence</Lab> : null}
    {/* the reply, lit piece by piece */}
    <In at="intro" x={100} y={352} w={900}>
      <div style={{boxSizing: 'border-box', borderRadius: 14, background: rgba(C.teal, 0.07), border: `2px solid ${rgba(C.teal, 0.8)}`, padding: '10px 20px 14px'}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.teal, marginBottom: 6}}>Lean says</div>
        <div style={{fontFamily: MONO, fontSize: 28, whiteSpace: 'pre', lineHeight: 1.45}}>
          {parts.map(([t, k], i) => k < 0 ? <span key={i}>{paintLean(t, 'r' + i)}</span>
            : <span key={i} style={{background: rgba(C.gold, 0.25 * seg(k)), outline: `2px solid ${rgba(C.gold, seg(k))}`, borderRadius: 4}}>{paintLean(t, 'r' + i)}</span>)}
        </div>
      </div>
    </In>
    {/* the pair */}
    {pr > 0 ? <Svg>
      <text x={PX} y={PY - 70} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={56} opacity={pr * (1 - fly)}>∧</text>
      <rect x={PX - 14} y={PY - 7} width={28} height={14} rx={4} fill={C.gold} opacity={joined} />
    </Svg> : null}
    {pr > 0 ? <>
      <div style={{transform: `scale(${pulse(0)})`, transformOrigin: `${ax}px ${ay}px`}}><Chip x={ax} y={ay} t={fly > 0.5 ? 'rfl' : 'for A'} mono={fly > 0.5} o={Math.min(1, pr * 2)} /></div>
      <div style={{transform: `scale(${pulse(1)})`, transformOrigin: `${bx}px ${by}px`}}><Chip x={bx} y={by} t={fly > 0.5 ? 'rfl' : 'for B'} mono={fly > 0.5} o={Math.min(1, pr * 2)} /></div>
    </> : null}
    {pr > 0 && fly <= 0 ? <Lab x={PX - 200} y={PY + 52} w={400} center s={24} c={C.dim} wt={600} o={pr}>a pair: evidence for both</Lab> : null}
    {/* the statement and its two proofs */}
    <LeanCard x={card.x} y={card.y} w={1260} s={card.s} at="stmt" lines={ADD_APPEND_P.split('\n')}
      marks={[{at: 'rfl', line: 1, a: sideA[0], b: sideA[1], c: C.gold}, {at: 'rfl', line: 1, a: sideB[0], b: sideB[1], c: C.gold}]} />
    {fly > 0.95 ? <Svg>{ta.map((x, i) => <line key={i} x1={x} y1={g.under(1) + 6} x2={x} y2={CY2 - 34} stroke={C.gold} strokeWidth={2} strokeDasharray="5 6" opacity={interpolate(fly, [0.95, 1], [0, 0.8], CL)} />)}</Svg> : null}
    <LeanCard x={card.x} y={790} w={1260} s={card.s} at="own" lines={ADD_APPEND_D.split('\n')} />
    <Tick x={1380} y={802} at="own" d={30} s={40} />
  </>);
};

// ------------------------------------------------------------------ S0302 Or, and implies
// Matter.js weld split: a and b welded by two stiff constraints of length 0; the welds go on "take it apart";
// a is nudged off the ledge on "hands it to in-L" and falls into the Or.inl cradle; b slides to the ledge's far end.
const LEDGE = {x: 1450, y: 600, w: 440, h: 24};
const BW = 112, BH = 88;
const CRA = {x: 1135, y: 900}, CRB = {x: 1745, y: 900};
const bakeWeld = (apartF: number, handsF: number, N: number) => {
  const {Engine, Bodies, Composite, Constraint, Body} = Matter;
  const e = Engine.create(); e.gravity.y = 1;
  const st = {isStatic: true, friction: 0.6};
  const ledge = Bodies.rectangle(LEDGE.x, LEDGE.y, LEDGE.w, LEDGE.h, st);
  const lip = Bodies.rectangle(LEDGE.x + LEDGE.w / 2 - 8, LEDGE.y - 26, 16, 30, st);
  const cradle = (c: {x: number; y: number}) => [Bodies.rectangle(c.x, c.y, 190, 20, st), Bodies.rectangle(c.x - 95, c.y - 40, 16, 80, st), Bodies.rectangle(c.x + 95, c.y - 40, 16, 80, st)];
  const y0 = LEDGE.y - LEDGE.h / 2 - BH / 2;
  const a = Bodies.rectangle(LEDGE.x - BW / 2, y0, BW, BH, {friction: 0.1, frictionStatic: 0.5, restitution: 0.05, density: 0.004});
  const b = Bodies.rectangle(LEDGE.x + BW / 2, y0, BW, BH, {friction: 0.35, frictionStatic: 0.5, restitution: 0.05, density: 0.004});
  Body.setInertia(a, Infinity); Body.setInertia(b, Infinity); // blocks stay upright
  const welds = [-30, 30].map(dy => Constraint.create({bodyA: a, pointA: {x: BW / 2, y: dy}, bodyB: b, pointB: {x: -BW / 2, y: dy}, stiffness: 1, length: 0}));
  Composite.add(e.world, [ledge, lip, ...cradle(CRA), ...cradle(CRB), a, b, ...welds]);
  const out: {a: [number, number, number]; b: [number, number, number]}[] = [];
  for (let f = 0; f < N; f++) {
    if (f === apartF) { Composite.remove(e.world, welds); Body.setVelocity(a, {x: -0.9, y: 0}); Body.setVelocity(b, {x: 1.1, y: 0}); }
    if (f === handsF) Body.setVelocity(a, {x: -8, y: -3});
    if (f === handsF + 4) Body.setVelocity(b, {x: 5.5, y: 0});
    out.push({a: [a.position.x, a.position.y, a.angle], b: [b.position.x, b.position.y, b.angle]});
    for (let i = 0; i < 4; i++) Engine.update(e, 1000 / 30 / 4);
  }
  return out;
};
const Block: React.FC<{p: [number, number, number]; t: string}> = ({p, t}) => (
  <g transform={`translate(${p[0]},${p[1]}) rotate(${(p[2] * 180) / Math.PI})`}>
    <rect x={-BW / 2 + 4} y={-BH / 2 + 8} width={BW} height={BH} rx={10} fill="#000" opacity={0.35} />
    <rect x={-BW / 2} y={-BH / 2} width={BW} height={BH} rx={10} fill={C.gold} />
    <rect x={-BW / 2} y={-BH / 2} width={BW} height={16} rx={8} fill="#ffe2a8" opacity={0.8} />
    <rect x={-BW / 2} y={BH / 2 - 14} width={BW} height={14} rx={7} fill="#b9802c" opacity={0.6} />
    <text x={0} y={16} textAnchor="middle" fill="#3a2a10" fontFamily={MONO} fontWeight={700} fontSize={46}>{t}</text>
  </g>
);
const Cradle: React.FC<{c: {x: number; y: number}; label: string; close: number}> = ({c, label, close}) => (
  <g>
    <rect x={c.x - 103} y={c.y - 10} width={206} height={22} rx={6} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={3} />
    {[-1, 1].map(sd => <g key={sd} transform={`translate(${c.x + sd * 95},${c.y}) rotate(${sd * -38 * close})`}>
      <rect x={-8} y={-84} width={16} height={84} rx={6} fill={rgba(C.violet, 0.4)} stroke={C.violet} strokeWidth={3} />
    </g>)}
    <text x={c.x} y={c.y + 54} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={30}>{label}</text>
  </g>
);
export const S0302: React.FC = () => {
  const S = useS();
  const apartF = S.at('apart'), handsF = S.at('hands', 6), N = S.dur + 2;
  const B = useMemo(() => bakeWeld(apartF, handsF, N), [apartF, handsF, N]);
  const fr = B[Math.max(0, Math.min(B.length - 1, S.f))];
  const welded = !S.on('apart');
  const crack = S.ease('apart', 10);
  // the cradle closes once a has landed in it
  const landF = useMemo(() => { for (let f = handsF; f < B.length; f++) if (B[f].a[1] > CRA.y - 70 && Math.abs(B[f].a[0] - CRA.x) < 90) return f + 6; return N; }, [B]);
  const close = S.ease(landF, 14);
  const flag = S.sp('warns', 0, {damping: 12});
  const scene = S.ease('or', 18);
  const impl = S.ease('impl', 14), fn = S.ease('fn', 18);
  return (<>
    <H at="or" color={C.violet}>Or, and implies</H>
    <Info x={100} y={232} w={860} s={26} at="two" lines={[{t: OR_INL, at: 'inl'}, {t: OR_INR, at: 'inr'}]} />
    <LeanCard x={100} y={392} w={760} s={28} at="proof" lines={AND_OR.split('\n')} hl={[{at: 'match', a: 3, b: 3, c: C.gold, until: 'hands'}, {at: 'hands', a: 4, b: 4, c: C.violet}]} />
    <Info x={100} y={612} w={860} s={24} at="warns" c={C.orange} title="Lean warns" lines={[{t: UNUSED_WARN, c: C.text}]} />
    {S.on('warns') ? <Illus x={960 - 190} y={620} t="output trimmed" o={S.ease('warns', 12)} /> : null}
    {/* implication is a function: evidence in, evidence out */}
    {impl > 0 ? <div style={{position: 'absolute', left: 100, top: 760, opacity: impl * (1 - 0.5 * S.ease('proof', 12)), display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
      <div style={{color: C.text}}>implication:</div>
      <div style={{padding: '8px 18px', borderRadius: 999, background: rgba(C.gold, 0.15), border: `2px solid ${C.gold}`, color: C.gold, opacity: fn}}>evidence for this</div>
      <div style={{width: 120 * fn, height: 4, background: C.blue, position: 'relative'}}><div style={{position: 'absolute', right: -4, top: -8, width: 0, height: 0, borderLeft: `14px solid ${C.blue}`, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', opacity: fn}} /></div>
      <div style={{padding: '8px 18px', borderRadius: 999, background: rgba(C.gold, 0.15), border: `2px solid ${C.gold}`, color: C.gold, opacity: interpolate(fn, [0.6, 1], [0, 1], CL)}}>evidence for that</div>
    </div> : null}
    {impl > 0 ? <Lab x={100} y={840} s={24} c={C.blue} wt={700} o={fn * (1 - 0.5 * S.ease('proof', 12))}>a function</Lab> : null}
    {/* the weld split */}
    <Svg style={{opacity: scene}}>
      <rect x={LEDGE.x - LEDGE.w / 2} y={LEDGE.y - LEDGE.h / 2} width={LEDGE.w} height={LEDGE.h} rx={4} fill={WOOD} />
      <rect x={LEDGE.x - LEDGE.w / 2} y={LEDGE.y - LEDGE.h / 2} width={LEDGE.w} height={7} rx={3} fill="#a8855e" />
      <rect x={LEDGE.x + LEDGE.w / 2 - 16} y={LEDGE.y - 41} width={16} height={30} rx={3} fill={WOOD2} />
      <rect x={LEDGE.x - 12} y={LEDGE.y + 12} width={24} height={300} fill={WOOD2} />
      <rect x={LEDGE.x - 70} y={LEDGE.y + 300} width={140} height={14} rx={4} fill={WOOD2} />
      <Cradle c={CRA} label="Or.inl" close={close} />
      <Cradle c={CRB} label="Or.inr" close={0} />
      <Block p={fr.a} t="a" />
      <Block p={fr.b} t="b" />
      {/* the weld: a short gold bar, broken on "take it apart" */}
      {crack < 1 ? <g opacity={1 - crack}>
        <rect x={(fr.a[0] + fr.b[0]) / 2 - 10 - crack * 20} y={fr.a[1] - 6} width={20} height={12} rx={3} fill="#ffd27a" stroke="#8a5d1e" strokeWidth={2} />
      </g> : null}
      {flag > 0 ? <g transform={`translate(${fr.b[0] + 30},${fr.b[1] - BH / 2 - 6})`} opacity={Math.min(1, flag * 1.4)}>
        <line x1={0} y1={0} x2={0} y2={-80 * Math.min(1, flag)} stroke={C.dim} strokeWidth={3} />
        <path d={`M0,${-80 * Math.min(1, flag)} l46,14 l-46,14 Z`} fill={C.orange} />
      </g> : null}
    </Svg>
    <Lab x={LEDGE.x - 200} y={LEDGE.y + 24} w={400} center s={24} mono c={C.violet} o={scene * (welded ? 1 : 0.5)}>And.intro a b</Lab>
    {S.on('hands', 30) ? <Lab x={CRA.x - 120} y={CRA.y + 82} w={240} center s={22} c={C.dim} wt={600} o={S.ease('hands', 12, 30)}>a, handed to in-L</Lab> : null}
    {S.on('warns') ? <Lab x={LEDGE.x + 60} y={LEDGE.y - 210} s={22} c={C.orange} wt={700} o={S.ease('warns', 12, 6)}>b: never used</Lab> : null}
    <Illus x={1660} y={240} o={scene} />
  </>);
};

// ------------------------------------------------------------------ S0303 True, false, not
const ROWS: {name: string; lean: string; at: string | number; d?: number}[] = [
  {name: 'True', lean: 'True', at: 'true'},
  {name: 'False', lean: 'False', at: 'false'},
  {name: 'A and B', lean: 'A ∧ B', at: 0, d: 8},
  {name: 'A or B', lean: 'A ∨ B', at: 0, d: 14},
  {name: 'A implies B', lean: 'A → B', at: 0, d: 20},
  {name: 'not A', lean: '¬A', at: 'not'},
];
export const S0303: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 236, RH = 68, CX = [TX, TX + 250, TX + 460];
  const ry = (i: number) => TY + 54 + i * RH;
  const cell = (i: number, node: React.ReactNode) => <div style={{position: 'absolute', left: CX[2], top: ry(i), height: RH, display: 'flex', alignItems: 'center', gap: 16}}>{node}</div>;
  const gold = (t: string, k: string) => <span key={k} style={{fontFamily: MONO, fontSize: 24, fontWeight: 500, padding: '5px 14px', borderRadius: 999, background: rgba(C.gold, 0.14), border: `2px solid ${rgba(C.gold, 0.8)}`, whiteSpace: 'pre', color: C.text}}>{paintLean(t, k)}</span>;
  const prose = (t: React.ReactNode) => <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text}}>{t}</span>;
  const ev: React.ReactNode[] = [
    gold(TRUE_INTRO, 't'),
    <div key="f" style={{width: 200, height: 46, borderRadius: 10, border: `3px dashed ${rgba(C.slate, 0.85)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.slate}}>none</div>,
    gold('And.intro : A → B → A ∧ B', 'a'),
    <>{gold('Or.inl : A → A ∨ B', 'o1')}{prose('or')}{gold('Or.inr : B → A ∨ B', 'o2')}</>,
    prose('a function from evidence for A to evidence for B'),
    prose(<>a function from evidence for A to evidence for <span style={{fontFamily: MONO, color: C.teal}}>False</span></>),
  ];
  const arrow = S.ease('into', 26);
  const gone = S.ease('only', 18);
  const AX = 1650, AYc = ry(5) + RH / 2, FY = ry(1) + RH / 2, FX = CX[2] + 214;
  const pathLen = (AYc - FY) + (AX + 30 - FX);
  const ths = FIVE_DECIDE.split('\n');
  const dT = (i: number) => S.at('decide', 8 + i * 30);
  return (<>
    <H at={0} color={C.violet}>True, false, not</H>
    {/* header */}
    <div style={{position: 'absolute', left: TX, top: TY, width: 1720, height: 46, borderBottom: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.dim, letterSpacing: 1}}>
      {['Connective', 'Lean', 'Evidence'].map((h, i) => <div key={i} style={{position: 'absolute', left: CX[i] - TX, top: 6}}>{h}</div>)}
    </div>
    {ROWS.map((r, i) => {
      if (!S.on(r.at, r.d ?? 0)) return null;
      const p = S.ease(r.at, 14, r.d ?? 0);
      return (
        <div key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 12}px)`}}>
          <div style={{position: 'absolute', left: TX, top: ry(i) + RH - 1, width: 1720, height: 1, background: rgba(C.line, 0.7)}} />
          <div style={{position: 'absolute', left: CX[0], top: ry(i), height: RH, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>{r.name}</div>
          <div style={{position: 'absolute', left: CX[1], top: ry(i), height: RH, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 30, color: C.text, whiteSpace: 'pre'}}><span>{paintLean(r.lean, 'l' + i)}</span></div>
          {cell(i, ev[i])}
        </div>
      );
    })}
    {/* not A: an arrow from an A chip towards the empty False cell, with nothing to carry */}
    {S.on('into') ? <>
      <Svg>
        <path d={`M${AX + 30},${AYc - 30} L${AX + 30},${FY} L${FX + 6},${FY}`} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray={`${pathLen} ${pathLen}`} strokeDashoffset={pathLen * (1 - arrow)} />
        {arrow > 0.97 ? <polygon points={`${FX},${FY} ${FX + 16},${FY - 9} ${FX + 16},${FY + 9}`} fill={C.blue} /> : null}
      </Svg>
      <Chip x={AX + 30} y={AYc} t="A" mono w={84} o={S.ease('into', 10)} dashed={gone} />
    </> : null}
    {S.on('only') ? <Lab x={1240} y={ry(5) + 20} s={22} c={C.slate} wt={600} o={S.ease('only', 12, 10)}>nothing in, nothing out</Lab> : null}
    {/* decide handles them all */}
    <LeanCard x={100} y={724} w={1040} s={24} at="decide" lines={ths.map((t, i) => ({t, at: dT(i)}))}
      hl={ths.map((_, i) => ({at: dT(i) + 10, a: i + 1, b: i + 1, c: C.green, until: i < ths.length - 1 ? dT(i + 1) + 10 : dT(i) + 34}))} />
    {ths.map((_, i) => <Tick key={i} x={1160} y={leanGeom(100, 724, 24).line(i + 1) + 2} at={dT(i) + 12} s={30} />)}
  </>);
};

// ------------------------------------------------------------------ S0304 A less-than (pause)
export const S0304: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const L = RFL_LT.split('\n');
  const card = {x: 100, y: 250, s: 32};
  const g = leanGeom(card.x, card.y, card.s);
  const no = S.ease('no', 12);
  const box = (line: number, col: number, c: string) => <rect x={g.col(col) - 4} y={g.line(line) + 4} width={g.cw + 8} height={g.lh - 8} rx={6} fill={rgba(c, 0.18)} stroke={c} strokeWidth={3} opacity={no} />;
  const msg = RFL_LT_ERR, cut = msg.indexOf('`(Nat');
  return (<>
    <div style={{opacity: dim}}><H at="rfl" color={C.gold}>A less-than</H></div>
    <LeanCard x={card.x} y={card.y} w={820} s={card.s} at="rfl" lines={[L[0], L[1], {t: L[2], at: 'q'}, {t: L[3], at: 'decide'}]}
      hl={[{at: 'decide', a: 4, b: 4, c: C.green}]} />
    {no > 0 ? <Svg>{box(1, 19, C.green)}{box(2, 20, C.green)}{box(3, 15, C.red)}</Svg> : null}
    {S.on('eq') ? <Lab x={1010} y={262} s={28} c={C.dim} wt={600} o={S.ease('eq', 12)}>R-F-L fits <span style={{fontFamily: MONO, color: C.text}}>x = x</span><br />and there's no <span style={{fontFamily: MONO, color: C.text}}>=</span> in <span style={{fontFamily: MONO, color: C.text}}>5 {'<'} 18</span></Lab> : null}
    <Tick x={930} y={g.line(1) + 4} at="no" d={6} s={40} />
    <Tick x={930} y={g.line(2) + 4} at="no" d={10} s={40} />
    <Tick x={930} y={g.line(4) + 4} at="decide" d={14} s={40} />
    <NopeNode x={100} y={520} w={1320} s={26} at="msg" lines={[<span key="m">{msg.slice(0, cut)}<span style={{color: C.slate, opacity: 0.7}}>{msg.slice(cut)}</span></span>]} />
    {S.on('msg') ? <Illus x={1420 - 190} y={528} t="output trimmed" o={S.ease('msg', 12)} /> : null}
    <Question at="q" y={700}>Does <span style={{fontFamily: MONO, color: C.violet}}>rfl</span> prove <span style={{fontFamily: MONO}}>5 {'<'} 18</span>?</Question>
    <Ring x={1620} y={430} />
    {void after}
  </>);
};
