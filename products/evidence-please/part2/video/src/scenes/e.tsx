// Numbers you can type: Zero and One; OfNat takes a number; less than four (morph numeral); every number but zero.
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, useS, Svg, rgba, interpolate, CL, H} from '../kit';
import {LeanCard, Info, Nope, leanGeom} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {InstanceTable, IRow} from '../instances';
import {Numeral} from '../numeral';
import {Rings, ringsSize, Sketch, Trimmed, HiBox, Ln, lerp, cl01, smooth, mix, LIL, TEAL, GOLD, ROSE, GREEN, SLATE} from '../world';
import {ZERO_ONE, ONE_OUT, OFNAT_CLASS, LT4_DECL, LT4_INSTANCES, LT4_EVALS, LT4_THREE, LT4_ZERO, MSG_LT4, OFNAT_POS, ZERO_BAD, MSG_OFNAT0, SEVEN_OPS} from '../code';

const baseRows = (): IRow[] => [
  {id: 'ap', cls: 'Add', args: ['Pos'], impl: 'Pos.plus'},
  {id: 'ts2', cls: 'ToString', args: ['Pos'], impl: 'via toNat'},
  {id: 'mp', cls: 'Mul', args: ['Pos'], impl: 'Pos.mul'},
];

// ------------------------------------------------------------------ S0401 Zero and one
const ZO = ZERO_ONE.split('\n');
export const S0401: React.FC = () => {
  const S = useS();
  const pic = S.ease('fn', 14) * (1 - S.ease('three', 16));
  const strike1 = S.ease('bigger', 14, 26), strike2 = S.ease('clumsy', 14, 6);
  const io = S.on('bigger') ? smooth(S.lin('bigger', 24)) : 0;
  const opt = S.ease('opt', 18);
  const clumsy = S.ease('clumsy', 14) * (1 - S.ease('stop', 18, 20));
  const CX = 120, CY = 320, CS = 26;
  const g = leanGeom(CX, CY, CS);
  const ats = [S.at('zero'), S.at('zero', 6), S.at('one'), S.at('one'), S.at('one', 6), S.at('posone'), S.at('posone'), S.at('posone', 6), S.at('print'), S.at('print')];
  const rows: IRow[] = [...baseRows(), {id: 'op', cls: 'One', args: ['Pos'], impl: 'Pos.one', at: S.at('posone', 14)}];
  const labs = [{t: 'Zero', x: 940, k: 'zero'}, {t: 'One', x: 1140, k: 'one'}, {t: 'OfNat', x: 1320, k: 'three'}];
  const empty = S.ease('none', 14);
  return (<>
    <H at="tire" color={GOLD}>Zero and one</H>
    {/* the tiresome way */}
    <div style={{position: 'absolute', left: 120, top: 236, fontFamily: MONO, fontSize: 24, color: C.dim, opacity: S.ease('tire', 12) * (1 - S.ease('fn', 12)) * 0.9, whiteSpace: 'pre'}}>{SEVEN_OPS.split('\n')[1].trim()}</div>
    {/* a function from Nat to Pos, and its two problems */}
    {pic > 0 ? <div style={{position: 'absolute', inset: 0, opacity: pic}}>
      <div style={{position: 'absolute', left: 160, top: 330, fontFamily: MONO, fontSize: 48, fontWeight: 700, color: TEAL, whiteSpace: 'pre'}}>Nat <span style={{color: C.dim}}>→</span></div>
      <div style={{position: 'absolute', left: 360 - 16 * opt, top: 322, height: 74, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba(LIL, opt)}`, padding: `0 ${16 * opt}px`, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, whiteSpace: 'pre'}}>
        <span style={{color: LIL, opacity: opt, display: 'inline-block', width: opt * 7 * 28.8, overflow: 'hidden'}}>{'Option '}</span><span style={{color: TEAL}}>Pos</span>
      </div>
      {strike2 > 0 ? <div style={{position: 'absolute', left: 340, top: 357, width: 328 * strike2, height: 6, background: ROSE, borderRadius: 3}} /> : null}
      {S.on('cant') ? <Lab x={160} y={420} s={28} c={C.dim} o={S.ease('cant', 12)}>Pos has no zero</Lab> : null}
      {io > 0 ? <div style={{position: 'absolute', left: 820, top: 330, fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>
        <span style={{color: GOLD, opacity: io}}>0</span><span style={{color: C.dim, opacity: cl01(io * 2 - 0.5)}}>{' ↦ '}</span><span style={{color: GOLD, opacity: cl01(io * 2 - 1)}}>1</span><span style={{color: C.dim, fontFamily: FONT, fontSize: 26, opacity: cl01(io * 2 - 1)}}>{'  bigger than you asked'}</span>
        {strike1 > 0 ? <div style={{position: 'absolute', left: -10, top: 26, width: 450 * strike1, height: 5, background: ROSE, borderRadius: 3}} /> : null}
      </div> : null}
      {opt > 0 ? <div style={{position: 'absolute', left: 820, top: 410, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: opt}}>
        a box around every answer
        {strike2 > 0 ? <div style={{position: 'absolute', left: -10, top: 18, width: 360 * strike2, height: 5, background: ROSE, borderRadius: 3}} /> : null}
      </div> : null}
    </div> : null}
    {clumsy > 0 ? <div style={{opacity: clumsy, position: 'absolute', inset: 0, transform: `translateX(${-S.ease('stop', 18, 20) * 200}px)`}}>
      <Sketch x={160} y={530} w={760} s={28} title="calling it everywhere" lines={['toPos 3 + toPos 4 * toPos 2']} />
      {S.on('stop') ? <Lab x={160} y={680} s={28} c={ROSE} o={S.ease('stop', 12)}>clumsy: people stop using it</Lab> : null}
    </div> : null}
    {/* three classes */}
    {labs.map(l => { const p = S.sp('three', labs.indexOf(l) * 6); if (p <= 0.01) return null; const lit = S.ease(l.k, 10); return (
      <div key={l.t} style={{position: 'absolute', left: l.x, top: 250 + (1 - Math.min(1, p)) * 20, opacity: Math.min(1, p * 1.5), fontFamily: MONO, fontSize: 36, fontWeight: 700, color: LIL, border: `2.5px solid ${rgba(LIL, 0.55 + 0.4 * lit)}`, background: rgba(LIL, 0.08 + 0.1 * lit), borderRadius: 12, padding: '4px 18px'}}>{l.t}</div>); })}
    {empty > 0 ? <>
      <div style={{position: 'absolute', left: 930, top: 330, width: 180, height: 52, borderRadius: 10, border: `2.5px dashed ${rgba(C.dim, 0.8 * empty)}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, color: rgba(C.dim, empty)}}>Pos: none</div>
    </> : null}
    <LeanCard x={CX} y={CY} w={640} s={CS} at="zero" lines={ZO.map((t, i) => ({t, at: ats[i]}))} hl={[{at: 'posone', a: 7, b: 8, c: LIL, until: 'print'}]} />
    <InstanceTable x={1240} y={440} s={26} w={560} rows={rows} at="zero" />
    <Info x={CX + 670} y={g.line(10) - 14} w={150} s={28} at={S.at('print', 10)} lines={[ONE_OUT]} />
    {S.on('zero') ? <Illus x={CX + 500} y={CY - 40} t="simplified" o={S.ease('zero', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 A class that takes a number
const Bridge: React.FC<{x: number; y: number; a: string; b: string; p: number; t: number; rev: boolean}> = ({x, y, a, b, p, t, rev}) => {
  const W = 1060, Hh = 90;
  const fx = t > 0.01 ? [linearGradientTint({start: [0, 0.5], end: [1, 0.5], startColor: rev ? '#efe8ff' : LIL, endColor: rev ? LIL : '#efe8ff', amount: 0.8 * t})] : [];
  const aw = a.length * 36 * 0.6 + 48, bw = b.length * 36 * 0.6 + 60;
  const x1 = aw + 24, x2 = W - bw - 24;
  return (
    <Fx x={x} y={y} w={W} h={Hh} effects={fx} style={{opacity: Math.min(1, p * 1.5)}}>
      <div style={{position: 'absolute', left: 0, top: 18, fontFamily: MONO, fontSize: 36, fontWeight: 700, color: LIL, border: `2.5px solid ${rgba(LIL, 0.7)}`, borderRadius: 12, padding: '2px 18px'}}>{a.split(' ')[0]} <span style={{color: TEAL}}>{a.split(' ')[1]}</span> <span style={{color: GOLD}}>{a.split(' ')[2]}</span></div>
      <div style={{position: 'absolute', left: W - bw, top: 18, fontFamily: MONO, fontSize: 36, fontWeight: 700, color: LIL, border: `2.5px solid ${rgba(LIL, 0.7)}`, borderRadius: 12, padding: '2px 18px'}}>{b.split(' ')[0]} <span style={{color: TEAL}}>{b.split(' ')[1]}</span></div>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={W} height={Hh}>
        <line x1={x1 + 16} y1={Hh / 2} x2={x1 + 16 + (x2 - x1 - 32) * p} y2={Hh / 2} stroke={LIL} strokeWidth={7} strokeLinecap="round" />
        <polygon points={`${x1},${Hh / 2} ${x1 + 24},${Hh / 2 - 15} ${x1 + 24},${Hh / 2 + 15}`} fill={LIL} opacity={p} />
        <polygon points={`${x2},${Hh / 2} ${x2 - 24},${Hh / 2 - 15} ${x2 - 24},${Hh / 2 + 15}`} fill={LIL} opacity={p > 0.95 ? 1 : 0} />
      </svg>
    </Fx>
  );
};
export const S0402: React.FC = () => {
  const S = useS();
  const CX = 120, CY = 300, CS = 38;
  const g = leanGeom(CX, CY, CS);
  const drop = S.on('isnt', 16) ? S.sp('isnt', 16, {damping: 11, stiffness: 120}) : 0;
  const rows: IRow[] = [...baseRows(), {id: 'op', cls: 'One', args: ['Pos'], impl: 'Pos.one'}, {id: 'o7', cls: 'OfNat', args: ['?', {t: '7', c: GOLD}], impl: 'one number', at: S.at('one', 6)}];
  const t1 = S.ease('zero', 24), t2 = S.ease('one1', 24);
  return (<>
    <H at="every" color={GOLD}>A class that takes a number</H>
    <LeanCard x={CX} y={CY} w={920} s={CS} lines={OFNAT_CLASS.split('\n')} at={0} />
    <Illus x={CX + 760} y={CY - 40} t="simplified" />
    {/* the two parameters */}
    <HiBox x={g.col(12) - 4} y={g.line(1) + 2} w={g.cw * 10 + 8} h={g.lh - 4} c={TEAL} p={S.ease('first', 10)} />
    {S.on('first') ? <Lab x={g.col(12)} y={g.line(1) + g.lh + 34} s={28} c={TEAL} o={S.ease('first', 10)}>the type</Lab> : null}
    <HiBox x={g.col(23) - 4} y={g.line(1) + 2} w={g.cw * 9 + 8} h={g.lh - 4} c={GOLD} p={S.ease('isnt', 10)} />
    {S.on('isnt') ? <Lab x={g.col(23)} y={g.line(1) + g.lh + 34} s={28} c={GOLD} o={S.ease('isnt', 10)}>the literal itself</Lab> : null}
    {/* a 7 drops into the number's place */}
    {drop > 0 ? <div style={{position: 'absolute', left: g.col(24) - 4, top: lerp(150, g.line(1) + 2, Math.min(1.04, drop)), width: g.cw + 8, height: g.lh - 4, borderRadius: 6, background: '#1d1a12', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 800, color: GOLD, opacity: Math.min(1, drop * 2), boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>7</div> : null}
    {S.on('vals') ? <Lab x={CX} y={540} s={30} c={C.text} o={S.ease('vals', 12)}>types are values, so a class can take a plain number too</Lab> : null}
    {S.on('vals', 80) ? <Lab x={CX} y={590} s={26} c={C.dim} o={S.ease('vals', 12, 80)}><span style={{fontFamily: MONO, color: TEAL}}>(α : Type)</span> and <span style={{fontFamily: MONO, color: GOLD}}>(n : Nat)</span>: both just parameters</Lab> : null}
    <InstanceTable x={1240} y={420} s={26} w={560} rows={rows} at={S.at('one')} />
    {/* the bridges */}
    {S.on('conn') ? <>
      <Bridge x={120} y={660} a="OfNat α 0" b="Zero α" p={S.ease('conn', 20)} t={t1} rev={S.on('back')} />
      <Bridge x={120} y={800} a="OfNat α 1" b="One α" p={S.ease('conn', 20, 10)} t={t2} rev={false} />
    </> : null}
    {S.on('zero') ? <Lab x={120} y={760} s={24} c={C.dim} o={S.ease('zero', 12)}>one fact, reachable from either end</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 Less than four
const LI = LT4_INSTANCES.split('\n');
export const S0403: React.FC = () => {
  const S = useS();
  const D = {x: 120, y: 240, s: 26}, I = {x: 520, y: 240, s: 24}, E = {x: 120, y: 700, s: 26};
  const ge = leanGeom(E.x, E.y, E.s);
  const instAt = (k: number) => S.at('four', k * 10);
  const ilines = LI.map((t, i) => ({t, at: instAt(Math.floor(i / 3))}));
  // morph weights: each new instance makes the mesh twitch towards its shape; then 3, then 0
  const tw = (k: number) => interpolate(S.f, [instAt(k) + 2, instAt(k) + 8, instAt(k) + 16], [0, 0.32, 0], CL);
  const to3 = S.on('three') ? smooth(S.lin('three', 15)) : 0;
  const to0 = S.on('zero') ? smooth(S.lin('zero', 15)) : 0;
  const inf = [Math.max(tw(0), to0), tw(1), tw(2), Math.max(tw(3), to3 * (1 - to0))];
  const sh = S.on('four4', 8) && !S.on('four4', 22) ? Math.sin((S.f - S.at('four4', 8)) * 2.6) * 0.07 * (1 - (S.f - S.at('four4', 8)) / 14) : 0;
  const rotY = -0.35 + 0.08 * Math.sin(S.f / 45);
  const NX = 1150, NY = 230, NW = 640, NH = 520;
  const canvasIn = S.ease('any', 16);
  return (<>
    <H at="type" color={GOLD}>Less than four</H>
    <LeanCard x={D.x} y={D.y} w={360} s={D.s} lines={LT4_DECL.split('\n')} at="type" />
    <LeanCard x={I.x} y={I.y} w={460} s={I.s} lines={ilines} at="four" />
    <LeanCard x={E.x} y={E.y} w={360} s={E.s} at="three" lines={[{t: LT4_EVALS.split('\n')[0]}, {t: LT4_EVALS.split('\n')[1], at: 'zero'}, {t: LT4_EVALS.split('\n')[2], at: 'four4'}]} />
    <Info x={520} y={ge.line(1) - 14} w={260} s={26} at={S.at('three', 14)} lines={[LT4_THREE]} />
    <Info x={800} y={ge.line(1) - 14} w={260} s={26} at={S.at('zero', 14)} lines={[LT4_ZERO]} />
    <Nope x={520} y={ge.line(1) + 100} w={720} s={26} at="msg" msg={MSG_LT4} />
    <Trimmed x={1048} y={ge.line(1) + 248} o={S.ease('msg', 12)} />
    {S.on('zt') ? <Lab x={120} y={480} s={28} c={C.dim} o={S.ease('zt', 12)}>numerals <span style={{color: GOLD}}>0</span> to <span style={{color: GOLD}}>3</span> only</Lab> : null}
    {/* the numeral */}
    {canvasIn > 0 ? <div style={{position: 'absolute', inset: 0, opacity: canvasIn}}>
      <div style={{position: 'absolute', left: NX + 40, top: NY + 20, width: NW - 80, height: NH - 40, borderRadius: 28, background: `radial-gradient(closest-side, ${rgba(GOLD, 0.1)}, transparent)`}} />
      <Numeral x={NX} y={NY} w={NW} h={NH} inf={inf} rotY={rotY} dx={sh} />
      {/* one slot per instance, and a dashed fifth */}
      {[0, 1, 2, 3, 4].map(k => {
        const lit = k < 4 ? S.ease(instAt(k), 10, 6) : 0;
        const x = NX + 130 + k * 96, y = NY + NH + 10;
        const dashed = k === 4;
        const show = dashed ? S.ease('four4', 12) : 1;
        const cur = (k === 3 && S.on('three') && !S.on('zero')) || (k === 0 && S.on('zero'));
        return <div key={k} style={{position: 'absolute', left: x, top: y, width: 76, height: 62, boxSizing: 'border-box', borderRadius: 12, opacity: show,
          border: `2.5px ${dashed ? 'dashed' : 'solid'} ${dashed ? rgba(ROSE, 0.8) : rgba(GOLD, 0.25 + 0.7 * lit)}`, background: rgba(GOLD, 0.05 + 0.2 * lit + (cur ? 0.2 : 0)),
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: dashed ? ROSE : mix(C.dim, GOLD, lit)}}>{k}</div>;
      })}
      <Lab x={NX + 130} y={NY + NH + 84} s={22} c={C.dim}>one shape per instance</Lab>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 Every number but zero
const OP = OFNAT_POS.split('\n');
export const S0404: React.FC = () => {
  const S = useS();
  const CX = 120, CY = 240, CS = 28;
  const g = leanGeom(CX, CY, CS);
  const lines = OP.map((t, i) => ({t, at: i < 6 ? S.at('every', i * 4) : S.at('eight')}));
  const LX = 160, LY = 720, STEP = 100;
  const nl = S.ease('put', 16);
  const pat = (k: number) => S.ease('np1', 10, 4 + k * 3);
  const split = S.on('eight', 10) ? smooth(S.lin('eight', 18, 10)) : 0;
  const rings = S.on('eight', 24) ? 7 * smooth(S.lin('eight', 40, 24)) : 0;
  const zt = S.on('zero') ? smooth(S.lin('zero', 16)) : 0;
  const zr = S.ease('zero', 10, 16);
  return (<>
    <H at="every" color={GOLD}>Every number but zero</H>
    <LeanCard x={CX} y={CY} w={840} s={CS} lines={lines}
      hl={[{at: 'np1', a: 1, b: 1, c: TEAL, until: 'so'}, {at: 'so', a: 1, b: 1, c: LIL, until: 'bigger'}, {at: 'bigger', a: 3, b: 6, c: LIL, until: 'eight'}, {at: 'eight', a: 7, b: 7, c: GREEN}]}
      marks={[{at: 'np1', line: 1, a: 21, b: 28, c: TEAL}]} />
    {S.on('auto') ? <>
      <div style={{position: 'absolute', left: g.col(22) - 8, top: g.line(1) - 2, width: g.cw + 16, height: g.lh + 4, borderRadius: 999, border: `3px solid ${rgba(GOLD, S.ease('auto', 10))}`}} />
      <Lab x={g.col(22) - 30} y={g.line(1) - 46} s={24} c={GOLD} o={S.ease('auto', 10)}>n: an automatic implicit argument</Lab>
    </> : null}
    {/* the number line, lit where "something plus one" fits */}
    {nl > 0 ? <Svg style={{opacity: nl}}>
      <line x1={LX - 30} y1={LY} x2={LX + 9 * STEP + 30} y2={LY} stroke={rgba(GOLD, 0.5)} strokeWidth={4} strokeLinecap="round" />
      {Array.from({length: 10}, (_, k) => {
        const lit = k > 0 ? pat(k) : 0;
        const isZero = k === 0;
        const x = LX + k * STEP;
        return <g key={k}>
          <circle cx={x} cy={LY} r={22} fill={isZero ? rgba(ROSE, 0.25 * zr) : rgba(TEAL, 0.12 + 0.35 * lit)} stroke={isZero ? (zr > 0 ? ROSE : rgba(C.dim, 0.6)) : rgba(TEAL, 0.3 + 0.7 * lit)} strokeWidth={3} />
          <text x={x} y={LY + 10} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={isZero ? (zr > 0 ? ROSE : C.dim) : mix(GOLD, '#ffffff', 0.1)}>{k}</text>
          {k > 0 && lit > 0.5 ? <text x={x} y={LY + 58} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={TEAL} opacity={lit}>{k - 1}+1</text> : null}
        </g>;
      })}
      {S.on('np1') ? <text x={LX - 30} y={LY - 44} fontFamily={FONT} fontSize={26} fontWeight={700} fill={TEAL} opacity={S.ease('np1', 12) * (1 - S.ease('zero', 6))}>fits n + 1</text> : null}
    </Svg> : null}
    {/* 8 is 7 + 1: seven successors round Pos.one */}
    {S.on('eight') ? <div style={{position: 'absolute', left: LX + 8 * STEP - 30, top: LY - 110 - split * 10, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: GOLD, whiteSpace: 'pre', opacity: S.ease('eight', 8)}}>
      {split < 0.5 ? '8' : <span><span style={{color: TEAL}}>7</span> + 1</span>}
    </div> : null}
    {rings > 0 ? <>
      <Rings x={1240} y={440} n={rings} s={22} pad={13} />
      <Lab x={1240} y={590} w={ringsSize(7, 22, 13).w} center s={24} c={C.dim} o={cl01(rings / 7)}>Pos.succ, seven deep: <span style={{color: GOLD}}>8</span></Lab>
    </> : null}
    {/* zero: no "plus one" to be found */}
    {zt > 0 && zr < 1 ? <div style={{position: 'absolute', left: LX - 20 + (1 - zt) * 0, top: LY - 150 + zt * 122, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: mix(GOLD, ROSE, zr), opacity: 1 - zr}}>0</div> : null}
    {zr > 0 ? <Lab x={LX - 40} y={LY - 90} s={26} c={ROSE} o={zr}>no "+ 1" in 0</Lab> : null}
    <LeanCard x={120} y={820} w={520} s={28} at="zero" lines={[ZERO_BAD]} marks={[{at: S.at('zero', 12), line: 1, a: 18, b: 19, wave: true}]} />
    <Nope x={720} y={800} w={760} s={26} at="msg" msg={MSG_OFNAT0} />
    <Trimmed x={1500} y={812} o={S.ease('msg', 12)} />
  </>);
};
