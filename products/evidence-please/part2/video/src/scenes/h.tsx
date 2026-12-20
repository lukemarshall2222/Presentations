// Close: what a class gives you (four lines, four callbacks); control one (the course run, the evals, the table lighting).
import React from 'react';
import {C, FONT, MONO, useS, Svg, rgba, H} from '../kit';
import {LeanCard, Info} from '../lean';
import {Illus} from '../motifs';
import {InstanceTable, IRow} from '../instances';
import {Numeral} from '../numeral';
import {Course} from '../course';
import {COURSE14} from './a';
import {mix, cl01, LIL, TEAL, GOLD, ROSE, GREEN} from '../world';
import {PLUS_CLASS, CLOSE_EVALS, CLOSE_14, CLOSE_16} from '../code';

// ------------------------------------------------------------------ S0601 What a class gives you
const Row: React.FC<{y: number; o: number; children: React.ReactNode}> = ({y, o, children}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 120, top: y, width: 900, opacity: o, transform: `translateX(${(1 - o) * -30}px)`, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text, lineHeight: 1.25}}>{children}</div>
);
const M: React.FC<{c?: string; children: React.ReactNode}> = ({c = TEAL, children}) => <span style={{fontFamily: MONO, color: c}}>{children}</span>;
export const S0601: React.FC = () => {
  const S = useS();
  const Y = [250, 440, 630, 820];
  const r1 = S.ease('cls', 14), r2 = S.ease('cls', 14, 90), r3 = S.ease('num', 14), r4 = S.ease('sq', 14);
  // 1: the class card lifts with its shadow (plain CSS here)
  const lift = S.ease('cls', 30, 14);
  // 2: the older ToString row tinted, the newer on top
  const tRows: IRow[] = [
    {id: 'ts1', cls: 'ToString', args: ['Pos'], impl: 'posToString', tint: S.at('newest')},
    {id: 'ts2', cls: 'ToString', args: ['Pos'], impl: 'via toNat', at: S.at('ops', 10), lit: [{at: 'newest', c: GOLD}]},
  ];
  // 3: the numeral counts 0..3, then has no shape for 4
  const k = S.f - S.at('num', 6);
  const span = 22;
  const w = (d: number) => cl01(1 - Math.abs(k / span - d)) * (S.on('some') ? 1 - S.ease('some', 14) : 1);
  const inf = k < 0 ? [1, 0, 0, 0] : [Math.max(w(0), k < 0 ? 1 : 0), w(1), w(2), k / span >= 3 ? (S.on('some') ? 1 - S.ease('some', 14) : 1) : w(3)];
  const rotY = -0.3 + 0.08 * Math.sin(S.f / 40);
  // 4: the green search tree
  const t1 = S.ease('sq', 12, 10), t2 = S.ease('find', 14);
  return (<>
    <H at="cls" color={GOLD}>What a class gives you</H>
    <Row y={Y[0]} o={r1}><M c={LIL}>class</M>: the operations</Row>
    <Row y={Y[0] + 60} o={r2}><M c={LIL}>instance</M>: their code for one type</Row>
    <Row y={Y[2]} o={r3}><M c={LIL}>OfNat</M> <M>α</M> <M c={GOLD}>n</M>: numerals, one number at a time</Row>
    <Row y={Y[3]} o={r4}><M c={LIL}>[C α]</M>: found by search</Row>
    {S.on('ops') ? <div style={{position: 'absolute', left: 120, top: Y[1] + 34, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: S.ease('ops', 12)}}>
      plus, times, ToString, numerals: <span style={{color: GOLD}}>{S.on('newest') ? 'the newest instance wins' : ''}</span>
    </div> : null}
    {/* callbacks */}
    {r1 > 0 ? <div style={{position: 'absolute', left: 1180, top: 230, width: 460, height: 110, opacity: r1, transform: `translateY(${-12 * lift}px)`}}>
      <LeanCard x={0} y={0} w={460} s={24} lines={PLUS_CLASS.split('\n')} style={{boxShadow: `0 ${10 + 26 * lift}px ${24 + 30 * lift}px rgba(0,0,0,${0.45 + 0.25 * lift})`}} />
    </div> : null}
    <InstanceTable x={1180} y={420} w={460} s={22} rows={tRows} at="ops" />
    {r3 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: r3}}>
      <Numeral x={1160} y={570} w={340} h={250} inf={inf} rotY={rotY} scale={1.25} />
      {S.on('some') ? <div style={{position: 'absolute', left: 1500, top: 660, fontFamily: MONO, fontSize: 32, fontWeight: 800, color: ROSE, opacity: S.ease('some', 12, 8)}}>4 <span style={{fontFamily: FONT, fontSize: 26}}>✗ no instance</span></div> : null}
    </div> : null}
    {r4 > 0 ? <>
      <Svg><path d="M1300,850 C1300,880 1460,870 1460,905" fill="none" stroke={GREEN} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t2} /></Svg>
      <div style={{position: 'absolute', left: 1180, top: 810, opacity: t1, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: mix(GREEN, '#fff', 0.15), border: `2.5px solid ${GREEN}`, borderRadius: 10, background: mix('#14161c', GREEN, 0.16), padding: '3px 12px'}}>Add (PPoint Nat)</div>
      <div style={{position: 'absolute', left: 1400, top: 904, opacity: t2, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: mix(GREEN, '#fff', 0.15), border: `2.5px solid ${GREEN}`, borderRadius: 10, background: mix('#14161c', GREEN, 0.16), padding: '3px 12px'}}>Add Nat</div>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Control one
export const S0602: React.FC = () => {
  const S = useS();
  const run = S.ease('pos', 120, 10);
  const E = CLOSE_EVALS.split('\n');
  const rows: IRow[] = [
    {id: 'ts', cls: 'ToString', args: ['Pos'], impl: 'via toNat'},
    {id: 'mp', cls: 'Mul', args: ['Pos'], impl: 'Pos.mul'},
    {id: 'ap', cls: 'Add', args: ['Pos'], impl: 'Pos.plus'},
    {id: 'on', cls: 'OfNat', args: ['Pos', '(n + 1)'], impl: 'natPlusOne n'},
  ];
  // light top to bottom (newest is on top)
  rows.forEach((r, i) => { r.lit = [{at: S.at('found', 6 + (rows.length - 1 - i) * 10), c: GREEN}]; });
  return (<>
    <H at="pos" color={GOLD}>Control one</H>
    <Svg><Course x={110} y={240} w={820} h={620} ctrls={COURSE14} draw={1} run={run} lit={[1]} litP={S.ease('pos', 14, 20)} seed="cfo" r={32} /></Svg>
    <Illus x={110} y={884} t="illustration" />
    <LeanCard x={1010} y={260} w={480} s={32} at="plus" lines={[{t: E[0], at: 'plus'}, {t: E[1], at: 'times'}]} />
    <Info x={1510} y={258} w={160} s={28} at={S.at('plus', 12)} lines={[CLOSE_14]} />
    <Info x={1690} y={258} w={160} s={28} at={S.at('times', 12)} lines={[CLOSE_16]} />
    <Illus x={1010} y={420} t="for example" o={S.ease('plus', 12)} />
    <InstanceTable x={1010} y={500} w={620} s={26} rows={rows} at="reads" />
  </>);
};
