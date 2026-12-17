// Part 1: Reading elements.
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {monoStack} from '../palette';
import {Tray, trayGeom} from '../tray';
import {CODE, OUT, ERR, CAP} from '../values';

type K = string | number;
const mono = (c: string, t: React.ReactNode) => <span style={{fontFamily: monoStack(MONO), color: c}}>{t}</span>;

/** The two-slot card an Option comes back in: Some( v ) | None, with one slot lit. */
const OptCard: React.FC<{x: number; y: number; v?: React.ReactNode; lit?: 'some' | 'none'; p?: number; o?: number}> = ({x, y, v, lit, p = 1, o = 1}) => {
  const slot = (on: boolean, c: string): React.CSSProperties => ({padding: '14px 30px', borderRadius: 14, border: `3px solid ${on ? rgba(c, 0.95) : rgba(C.line, 1)}`, background: on ? rgba(c, 0.16 * p) : 'transparent', boxShadow: on ? `0 0 ${24 * p}px ${rgba(c, 0.45 * p)}` : undefined, minWidth: 150, textAlign: 'center'});
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 16, fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 700, padding: 14, borderRadius: 20, background: '#1b1e25', border: `2px solid ${rgba(C.teal, 0.45)}`}}>
      <div style={slot(lit === 'some', C.teal)}><span style={{color: C.teal}}>Some(</span><span style={{color: C.gold, display: 'inline-block', minWidth: 40}}>{v ?? ' '}</span><span style={{color: C.teal}}>)</span></div>
      <div style={{color: C.dim}}>|</div>
      <div style={slot(lit === 'none', C.teal)}><span style={{color: C.teal}}>None</span></div>
    </div>
  );
};

/** The bounds-check chip: "100 < 5?" that flips to false on a cue. */
const Check: React.FC<{x: number; y: number; at: K; d?: number; flip: number}> = ({x, y, at, d = 0, flip}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const fl = S.ease(at, 10, d + flip);
  const rot = interpolate(fl, [0, 0.5, 1], [0, 90, 0]);
  const shown = fl >= 0.5;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p}) rotateX(${rot}deg)`, fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 700,
      padding: '10px 22px', borderRadius: 14, border: `3px solid ${shown ? C.red : rgba(C.gold, 0.8)}`, background: shown ? rgba(C.red, 0.16) : rgba(C.gold, 0.1), color: shown ? C.red : C.gold, whiteSpace: 'nowrap'}}>
      {shown ? 'false' : <>{'100 < 5?'}</>}
    </div>
  );
};

// ------------------------------------------------------------------ S0201 Index, or get
export const S0201: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 28;
  const cg = rustGeom(X, Y, s);
  const g = trayGeom(1240, 300, 5, 100, 100);
  const vals = [1, 2, 3, 4, 5].map(String);
  const travel = S.ease('get', 24, 6);
  const OX = 1240, OY = 620;
  return (<>
    <H at="two" color={C.violet}>Index, or get</H>
    <RustCard x={X} y={Y} s={s} at="two" code={CODE.v04}
      hl={[{line: 2, at: 'idx', from: 18, to: 23, color: C.teal}, {line: 5, at: 'get', from: 26, to: 34, color: C.teal}]} />
    <Tray g={g} vals={vals} ticks={S.ease('zero', 14)} tickFlash={S.on('zero') ? {i: 0, p: interpolate(S.f, [S.at('zero', 6), S.at('zero', 14), S.at('zero', 40)], [0, 1, 0], CL)} : undefined}
      lit={[...(S.on('idx') ? [{i: 2, c: C.teal, p: S.ease('idx', 12, 10)}] : []), ...(S.on('zero') && !S.on('idx') ? [{i: 2, c: C.gold, p: S.ease('zero', 10, 30) * 0.6}] : [])]} />
    {S.on('zero') ? <Lab x={g.cellX(2) - 30} y={g.y + g.H + 70} s={26} c={C.gold} o={S.ease('zero', 10, 30)}>the third</Lab> : null}
    {/* the bare route: a thin teal arrow straight into cell 2 */}
    {S.on('idx') ? <Svg><Arrow x1={cg.colX(24) + 14} y1={cg.lineY(2)} x2={g.cellCx(2) - 20} y2={g.cellTop - 8} at="idx" color={C.teal} w={4} bend={-120} /></Svg> : null}
    {S.on('idx') ? <Lab x={g.x - 10} y={g.y - 56} s={28} c={C.teal} mono o={S.ease('idx', 12, 14)}>&amp;v[2] → &amp;i32</Lab> : null}
    {/* the wrapped route: the same 3 comes back inside Some( ) | None */}
    {S.on('get') ? <>
      <OptCard x={OX} y={OY} v={travel >= 1 ? '3' : undefined} lit={travel >= 1 ? 'some' : undefined} p={S.ease('get', 10, 30)} o={S.ease('get', 10)} />
      {travel < 1 ? <div style={{position: 'absolute', left: interpolate(travel, [0, 1], [g.cellCx(2) - 14, OX + 178]), top: interpolate(travel, [0, 1], [g.cy - 30, OY + 30]) - Math.sin(travel * Math.PI) * 60, fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 700, color: C.gold}}>3</div> : null}
      <Lab x={OX} y={OY + 118} s={28} c={C.teal} mono o={S.ease('get', 12, 14)}>v.get(2) → Option&lt;&amp;i32&gt;</Lab>
    </> : null}
    <TerminalCard x={X} y={790} at="both" lines={OUT.v04} />
  </>);
};

// ------------------------------------------------------------------ S0202 Past the end (pause)
export const S0202: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const X = 110, Y = 260, s = 38;
  const g = trayGeom(1060, 300, 5, 100, 100);
  const vals = [1, 2, 3, 4, 5].map(String);
  return (<>
    <H at="code" color={C.violet}>Past the end</H>
    <div style={{opacity: dim}}>
      <RustCard x={X} y={Y} s={s} at="code" type="code" typeDur={50} code={CODE.v05} />
      <Tray g={g} vals={vals} lenTick={5} meta="len 5" />
    </div>
    <Question at="q">Five values. What does {mono(C.gold, '&v[100]')} do? And {mono(C.blue, 'v.get(100)')}?</Question>
    <Ring x={1700} y={850} />
    {/* after the ring: one check, two answers */}
    <Check x={760} y={440} at="panic" flip={14} />
    <TerminalCard x={X} y={560} s={24} at="panic" d={26} lines={OUT.v05a.map((t, i) => ({t, c: i < 2 ? C.red : undefined}))} />
    {S.on('panic') ? <Illus x={X + 32 + 14 * 0.6 * 24 - 10} y={520} t="differs every run" o={S.ease('panic', 10, 40)} /> : null}
    {S.on('panic') ? <Lab x={X} y={830} s={30} c={C.red} o={S.ease('panic', 10, 40)}>{mono(C.gold, '&v[100]')}  panics: the program stops</Lab> : null}
    <Check x={1340} y={g.y + g.H + 90} at="none" flip={12} />
    {S.on('none') ? <OptCard x={1340} y={700} lit="none" p={S.ease('none', 10, 26)} o={S.ease('none', 10, 22)} /> : null}
    {S.on('none') ? <Lab x={1340} y={830} s={30} c={C.green} o={S.ease('none', 10, 34)}>{mono(C.blue, 'v.get(100)')}  carries on</Lab> : null}
    {S.on('when') ? <Lab x={X} y={900} s={28} c={C.dim} o={S.ease('when', 14)}>{mono(C.gold, '[]')} when a bad index is a bug · {mono(C.blue, 'get')} when it can happen</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Hold a reference, then push (pause)
export const S0203: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const X = 110, Y = 250, s = 28;
  const mg = msgGeom(X, Y, s);
  const BX = X - 34;
  const top = mg.lineTop(3) + 6;
  const toImm = mg.lineY(4);
  const toLater = mg.lineTop(10) + mg.lh - 6;
  const grow = S.on('later') ? interpolate(S.ease('later', 22), [0, 1], [toImm, toLater]) : S.on('imm') ? interpolate(S.ease('imm', 16), [0, 1], [top, toImm]) : top;
  const caught = S.ease('mut', 12);
  return (<>
    <H at="code" color={C.violet}>Hold a reference, then push</H>
    <div style={{opacity: dim * (1 - after)}}>
      <RustCard x={X} y={Y} s={30} at="code" type="code" typeDur={70} code={CODE.v06} />
    </div>
    <Question at="q">Does it compile?</Question>
    <Ring x={1700} y={850} />
    <CompilerMessage x={X} y={Y} s={s} at="err" text={ERR.v06} stagger={3}>
      {S.on('mut') ? <div style={{position: 'absolute', left: 8, right: 8, top: mg.lineTop(6) - Y, height: 2 * mg.lh, borderRadius: 8, background: rgba(C.red, 0.14 * caught), border: `2px solid ${rgba(C.red, 0.7 * caught)}`}} /> : null}
    </CompilerMessage>
    {/* the borrow span: a teal bar down the gutter from line 4 to line 8 */}
    {S.on('imm') ? <Svg>
      <line x1={BX} y1={top} x2={BX} y2={grow} stroke={C.teal} strokeWidth={10} strokeLinecap="round" />
      <line x1={BX} y1={top} x2={BX + 22} y2={top} stroke={C.teal} strokeWidth={5} />
      {S.on('later') ? <line x1={BX} y1={toLater} x2={BX + 22} y2={toLater} stroke={C.teal} strokeWidth={5} opacity={S.ease('later', 10, 16)} /> : null}
      {S.on('mut') ? <circle cx={BX} cy={mg.lineY(6)} r={13 * caught} fill={C.red} /> : null}
    </Svg> : null}
    {S.on('imm') ? <Lab x={1612} y={mg.lineTop(4)} s={24} c={C.teal} o={S.ease('imm', 12, 6)}>borrow of {mono(C.text, 'first')}</Lab> : null}
    {S.on('later') ? <Lab x={1612} y={mg.lineTop(4) + 38} s={24} c={C.teal} o={S.ease('later', 12, 10)}>lasts to line 8</Lab> : null}
    {S.on('mut') ? <Lab x={1612} y={mg.lineTop(6) + 10} s={24} c={C.red} o={caught}>the push, caught inside</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 Why a push cares about the first element
export const S0204: React.FC = () => {
  const S = useS();
  // the old tray lives inside the regionBlur wrapper (its only use): local coordinates
  const FX = 130, FY = 300, FW = 640, FH = 250;
  const go = trayGeom(20, 70, 5, 100, 100);
  const old = trayGeom(FX + 20, FY + 70, 5, 100, 100);
  const gn = trayGeom(150, 660, 10, 100, 100);
  const slide = S.sp('bigger', 0, {damping: 16, stiffness: 110});
  const blur = S.ease('free', 26);
  const [[l5, c5], [l6, c6]] = CAP;
  // potting on: value i lifts from old cell i to new cell i
  const lift = (i: number) => S.on('copy') ? S.ease('copy', 16, i * 7) : 0;
  const six = S.on('copy') ? S.sp('copy', 5 * 7 + 18) : 0;
  const nVals = [1, 2, 3, 4, 5].map((v, i) => lift(i) >= 1 ? String(v) : null).concat([six > 0.02 ? '6' : null, null, null, null, null]);
  const ax = old.cellCx(0), ay0 = old.y - 96, ay1 = old.cellTop - 6;
  const broken = S.ease('free', 14, 18);
  return (<>
    <H at="full" color={C.violet}>Why a push cares about the first element</H>
    <Fx x={FX} y={FY} w={FW} h={FH} effects={S.on('free') ? [regionBlur({topLeft: [0, 0], bottomRight: [1, 1], blurRadius: 1 + 24 * blur, feather: 10})] : []}>
      <Tray g={go} vals={[1, 2, 3, 4, 5].map(String)} meta={`len ${l5}, cap ${c5}`} />
    </Fx>
    {S.on('free') ? <Lab x={FX + 20} y={FY + FH + 4} s={26} c={C.dim} o={blur}>freed</Lab> : null}
    {/* first's arrow into cell 0: red and broken once the block is freed */}
    <Lab x={ax - 40} y={ay0 - 50} s={32} c={broken > 0 ? C.red : C.teal} mono>first</Lab>
    <Svg>
      {broken <= 0 ? <Arrow x1={ax} y1={ay0} x2={ax} y2={ay1} at="full" color={C.teal} w={5} /> : <>
        <line x1={ax} y1={ay0} x2={ax - 6 * broken} y2={ay0 + 34} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
        <line x1={ax + 10 * broken} y1={ay0 + 52} x2={ax + 4 * broken} y2={ay1 - 14} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
        <polygon points={`${ax},${ay1} ${ax - 12},${ay1 - 20} ${ax + 12},${ay1 - 20}`} fill={C.red} transform={`translate(${4 * broken}, 0)`} />
      </>}
    </Svg>
    {S.on('why') ? <Lab x={old.x + old.W + 40} y={old.y + 40} s={28} c={C.dim} o={S.ease('why', 12) * (1 - S.ease('bigger', 10))}>side by side, in one block, full</Lab> : null}
    {/* the bigger tray: the values potted on, then the 6 */}
    {S.on('bigger') ? <div style={{opacity: Math.min(1, slide * 1.5), transform: `translateX(${(1 - slide) * 400}px)`}}>
      <Tray g={gn} vals={nVals} valO={[1, 1, 1, 1, 1, Math.min(1, six * 1.5), 0, 0, 0, 0]} valDy={[0, 0, 0, 0, 0, (1 - six) * -120, 0, 0, 0, 0]}
        meta={S.on('copy') && six > 0.5 ? `len ${l6}, cap ${c6}` : `cap ${c6}`} label="a bigger block" />
    </div> : null}
    {[0, 1, 2, 3, 4].map(i => {
      const p = lift(i);
      if (p <= 0 || p >= 1) return null;
      return <div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [old.cellCx(i), gn.cellCx(i)]) - 30, top: interpolate(p, [0, 1], [old.cy, gn.cy]) - 34 - Math.sin(p * Math.PI) * 50, width: 60, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 700, color: C.gold}}>{i + 1}</div>;
    })}
    {S.on('rule') ? <Lab x={gn.x} y={gn.y + gn.H + 30} s={30} c={C.text} o={S.ease('rule', 14)}>A reference into the old block would point at freed memory: the borrowing rule forbids it.</Lab> : null}
    <TerminalCard x={1300} y={270} at="measured" lines={OUT.cap.slice(0, 2)} cmd="cargo run" />
    {S.on('measured') ? <Illus x={1300} y={230} t="measured on this machine" o={S.ease('measured', 10, 10)} /> : null}
  </>);
};
