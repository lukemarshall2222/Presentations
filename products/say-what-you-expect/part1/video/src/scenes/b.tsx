// A test that fails, and assert! (S0301-S0404).
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, FONT, MONO, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {monoStack, R} from '../palette';
import {Hall, Car, Barrier, Rail, Figure, Word, Out, W, mix} from '../world';
import {Verdict} from '../verdict';
import * as X from '../code';

// ------------------------------------------------------------------ S0301 Failing means panicking
export const S0301: React.FC = () => {
  const S = useS();
  const BY = 668, FY = 920, BAR = 1620, f = S.f;
  const t0 = S.at('thread', 6), t1 = S.at('panic', 6), t2 = S.at('on', 22);
  const fs = 0.82, bs = 0.62;
  const hitX = BAR - CAR_HALF * fs + 8;
  const run = interpolate(f, [t0, t1], [0, 1], CL), fp = run * run * (3 - 2 * run) * 0.35 + run * run * 0.65;
  const hit = f - t1, crushK = interpolate(hit, [0, 5], [0, 1], CL);
  const fx = mix(390, hitX, fp) + (hit > 0 ? 68 * crushK - 26 * interpolate(hit, [4, 16], [0, 1], CL) : 0);
  const bp = interpolate(f, [t0, t2], [0, 1], {...CL, easing: e => 1 - Math.pow(1 - e, 1.7)}), bx = mix(340, 1270, bp);
  const shake = hit > 0 ? Math.sin(hit * 2.1) * 9 * Math.exp(-hit / 5) : 0;
  const b = interpolate(hit, [-5, 0, 3, 13], [0, 1, 1, 0], CL);          // the zoom blur's strength
  const cam = interpolate(hit, [-8, 1, 8, 24], [0, 1, 1, 0], {...CL}), z = 1 + 0.13 * cam;
  const arm = S.ease('mark', 16), look = S.ease('main', 14);
  const IX = 1570, IY = 850;
  const world = (<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${IX}px ${IY}px`, transform: `scale(${z})`}}>
    <Hall y={610} lamps={[1620]} line={false} stripe={false} />
    {/* the observation window, with the main thread behind it */}
    <div style={{position: 'absolute', left: 1404, top: 200, width: 440, height: 250, borderRadius: 10, overflow: 'hidden', background: `linear-gradient(180deg, ${look > 0 ? '#5b7089' : '#3c4a5d'}, #27313f)`, border: `12px solid ${W.steel}`, boxSizing: 'border-box', boxShadow: `0 0 ${40 * look}px ${rgba('#bfe0ff', 0.4)}, 0 14px 30px rgba(0,0,0,0.5)`}}>
      <Figure x={208} y={236} s={0.82} arm={arm} />
      <div style={{position: 'absolute', left: -40, top: -40, width: 90, height: 340, background: 'rgba(255,255,255,0.10)', transform: 'rotate(18deg)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 16, background: '#1d232d'}} />
    </div>
    <Lab x={1404} y={456} w={440} center s={28} c={C.text}>main thread</Lab>
    <Rail x0={60} x1={BAR + 8} y={BY} s={0.75} marks={[{x: 1270, on: 1}]} />
    <Barrier x={BAR} y={BY + 3} h={165} w={110} />
    <Car x={bx} y={BY} s={bs} roll={bx} roof="exploration" roofW={320} roofS={44} />
    <Rail x0={60} x1={BAR + 8} y={FY} marks={[]} />
    <Barrier x={BAR} y={FY + 4} h={270} w={160} shake={shake} dent={crushK} />
    <Car x={fx} y={FY} s={fs} roll={fx} crushK={crushK} roof="another" roofW={230} roofS={44} />
    {hit > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>{Array.from({length: 12}, (_, i) => {
      const a = (-155 + i * 12) * Math.PI / 180, v = 12 + (i * 7) % 9, u = Math.min(hit, 22);
      const px = BAR - 8 + Math.cos(a) * v * u, py = FY - 110 + Math.sin(a) * v * u * 0.8 + 0.42 * u * u;
      return <rect key={i} x={px} y={Math.min(py, FY + 12 + (i % 4) * 9)} width={10 + (i % 3) * 5} height={7} fill={i % 2 ? '#c9ced8' : '#b9975a'} transform={`rotate(${i * 40 + u * 9} ${px} ${Math.min(py, FY + 12 + (i % 4) * 9)})`} />;
    })}</svg> : null}
  </div>);
  return (<>
    <div style={{position: 'absolute', inset: 0}}>
      {b > 0.01 ? <Fx x={0} y={0} w={1920} h={1080} effects={[zoomBlur({amount: 170 * b, center: [IX / 1920, IY / 1080], samples: 40})]}>{world}</Fx> : world}
    </div>
    <div style={{opacity: 1 - 0.75 * cam}}>
      <H>A test fails when it panics</H>
      <RustCard x={100} y={214} s={24} at="two" code={X.EXPLORATION} border={C.slate} hl={[{line: 1, at: 'two', d: 14, out: 'add', from: 3, to: 14}]} />
      <RustCard x={682} y={214} s={24} at="add" code={X.ANOTHER} border={C.slate} hl={[{line: 2, at: 'panic', color: C.red}]} />
      <Verdict x={578} y={290} v="ok" at="on" d={22} s={0.84} />
      <Verdict x={682 + 34 * 14.4 + 72} y={290} v="FAILED" at="mark" d={6} s={0.84} />
    </div>
  </>);
};
const CAR_HALF = 296; // from the car's middle to its front bumper

// ------------------------------------------------------------------ S0302 Reading the failure
export const S0302: React.FC = () => {
  const S = useS();
  const x = 130, y = 206, s = 21, w = Math.round(98 * s * 0.6 + 72), g = termGeom(x, y, s);
  const all = [...X.ANOTHER_RUN, X.RERUN], rows = all.length + 1, Hh = 46 + 44 + rows * g.lh;
  const G = [{k: 'which', a: 2, b: 4, t: 'which'}, {k: 'why', a: 7, b: 12, t: 'why'}, {k: 'names', a: 14, b: 16, t: 'names'}, {k: 'total', a: 17, b: 18, t: 'total'}];
  let y0 = g.lineTop(0), y1 = g.lineTop(1);
  G.forEach(q => { const p = S.ease(q.k, 18); y0 = mix(y0, g.lineTop(q.a) - 3, p); y1 = mix(y1, g.lineTop(q.b) + 3, p); });
  const off = S.ease('count', 16, 34), on = S.ease('which', 10) * (1 - off), dim = 0.66 * S.ease('rep', 16, 10) * (1 - off);
  const cy = (y0 + y1) / 2;
  const PX = 1452, rowP = g.lineY(9), th = all[8], fc = th.indexOf('src/'), lp = S.on('line') ? S.ease('line', 16) : 0;
  return (<>
    <H>Reading the failure</H>
    {/* the lamp's post, to the left of the bench */}
    <Svg>
      <rect x={84} y={y - 6} width={14} height={Hh + 12} rx={7} fill={W.steelD} /><rect x={86} y={y - 6} width={4} height={Hh + 12} rx={2} fill={W.steel} />
      <rect x={66} y={y + Hh} width={50} height={14} rx={4} fill={W.steelDD} />
    </Svg>
    <TerminalCard x={x} y={y} s={s} w={w} cmd="cargo test" cmdAt={0} at={0} stagger={1} lines={all} />
    <Word x={g.colX(all[1].indexOf('FAILED'))} y={g.lineTop(2)} s={s} t="FAILED" c={C.red} at={40} /><Word x={g.colX(all[2].lastIndexOf('ok'))} y={g.lineTop(3)} s={s} t="ok" c={C.green} at={40} />
    <Word x={g.colX(13)} y={g.lineTop(17)} s={s} t="FAILED" c={C.red} at={40} />
    {/* dimmed above and below the lamp's pool of light */}
    <div style={{position: 'absolute', left: x + 2, top: y + 47, width: w - 4, height: Math.max(0, y0 - y - 47), background: rgba(R.term, dim), opacity: 1}} />
    <div style={{position: 'absolute', left: x + 2, top: y1, width: w - 4, height: y + Hh - 4 - y1, background: rgba(R.term, dim), borderRadius: '0 0 14px 14px'}} />
    <div style={{position: 'absolute', left: x + 2, top: y0, width: w - 4, height: y1 - y0, background: `linear-gradient(90deg, rgba(255,226,160,${0.26 * on}), rgba(255,226,160,${0.05 * on}))`}} />
    <div style={{position: 'absolute', left: 62, top: cy - 34, width: 78, height: 68}}>
      <svg width={78} height={68} style={{overflow: 'visible'}}>
        <rect x={14} y={20} width={28} height={28} rx={5} fill="#79839a" stroke="#20242c" strokeWidth={2} /><circle cx={28} cy={34} r={6} fill="#20242c" />
        <path d="M42,24 L66,8 L72,8 L72,60 L66,60 L42,44 Z" fill="#c0482f" stroke="#20242c" strokeWidth={2} /><path d="M46,26 L66,13 L66,20 L46,30 Z" fill="#fff" opacity={0.3} />
        <ellipse cx={72} cy={34} rx={6} ry={26} fill={on > 0.4 ? '#ffeab0' : '#6a6f78'} />
      </svg>
      {on > 0 ? <div style={{position: 'absolute', left: 62, top: -16, width: 60, height: 100, background: `radial-gradient(ellipse at 10% 50%, rgba(255,234,176,${0.5 * on}), transparent 70%)`}} /> : null}
    </div>
    {/* one word for each part, in the margin */}
    {G.map(q => S.on(q.k) ? <Lab key={q.k} x={PX} y={g.lineTop(q.a) + (q.k === 'why' ? -10 : (q.b - q.a) * g.lh / 2 - 27)} s={44} c={C.gold} wt={800} o={S.ease(q.k, 12, 6)}>{q.t}</Lab> : null)}
    {lp > 0 ? <>
      <Svg><line x1={g.colX(th.length + 0.6)} y1={rowP} x2={mix(g.colX(th.length + 0.6), PX, lp)} y2={rowP} stroke={C.gold} strokeWidth={3} />
        <rect x={g.colX(fc) - 4} y={g.lineTop(9) + 1} width={15 * g.cw + 8} height={g.lh - 2} rx={5} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={lp} /></Svg>
      <div style={{position: 'absolute', left: PX, top: rowP - 26, width: 412, height: 96, opacity: S.ease('line', 12, 10), background: R.code, border: `2px solid ${rgba(C.violet, 0.5)}`, borderLeft: `6px solid ${C.violet}`, borderRadius: 10, boxSizing: 'border-box', padding: '8px 10px'}}>
        <div style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>src/lib.rs, line 17</div>
        <div style={{fontFamily: monoStack(MONO), fontSize: 21, marginTop: 6, whiteSpace: 'pre'}}>{paintRust(X.ANOTHER_PANIC)}</div>
      </div>
    </> : null}
    {S.on('msg') ? <div style={{position: 'absolute', left: g.colX(0) - 6, top: g.lineTop(10) + 1, width: 19 * g.cw + 12, height: g.lh - 2, border: `2.5px solid ${C.red}`, borderRadius: 5, boxSizing: 'border-box', opacity: S.ease('msg', 10)}} /> : null}
    {S.on('why') ? <Lab x={g.colX(24)} y={g.lineTop(8) + 3} s={20} c={C.dim} o={S.ease('why', 10, 12)} wt={600}>thread id: yours will differ</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0401 True, or panic
const ShearLink: React.FC = () => {
  const S = useS();
  const PIN = 930, Y = 560;
  const p1 = S.ease('true', 12), rel = S.ease('false', 10), p2 = S.ease('false', 10, 16);
  const snap = S.f - S.at('false', 26);
  const tens = Math.max(p1 * (1 - rel), p2);
  const held = snap < 0 ? Math.sin(S.f * 1.9) * 1.6 * (tens > 0.6 ? 1 : 0) * (S.f < S.at('true', 40) || S.on('false', 14) ? 1 : 0) : 0;
  const fly = snap > 0 ? interpolate(snap, [0, 12], [0, 210], {...CL, easing: e => 1 - (1 - e) * (1 - e)}) + 10 * Math.sin(Math.min(snap, 30) / 3) * Math.exp(-snap / 8) : 0;
  const rx = 10 * tens + held + fly;
  const isF = S.on('false', 10), tag = isF ? 'false' : 'true', tc = isF ? '#ff8f8f' : '#8ff0bd';
  const sag = 34 * (1 - tens) + (snap > 0 ? 60 * Math.min(1, snap / 10) : 0);
  const fall = Math.max(0, snap), drop = Math.min(330, fall * 4 + fall * fall * 0.9);
  return (
    <Svg>
      <defs>
        <linearGradient id="st401" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c6cddb" /><stop offset="0.5" stopColor="#8b93a1" /><stop offset="1" stopColor="#555d6b" /></linearGradient>
        <linearGradient id="br401" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6cf7e" /><stop offset="0.5" stopColor="#d9a23a" /><stop offset="1" stopColor="#8f6a22" /></linearGradient>
      </defs>
      <path d={`M-60,${Y} Q140,${Y + sag * 0.5} 330,${Y}`} fill="none" stroke="#6d7688" strokeWidth={16} /><path d={`M${1530 + rx},${Y} Q${1760 + rx / 2},${Y + sag} 2000,${Y}`} fill="none" stroke="#6d7688" strokeWidth={16} />
      {/* right half: a tongue that sits inside the fork */}
      <g transform={`translate(${rx},0)`}>
        <path d={`M${PIN - 60},${Y - 34} L${PIN + 130},${Y - 34} L${PIN + 160},${Y - 70} L1500,${Y - 70} C1540,${Y - 70} 1550,${Y - 30} 1550,${Y} C1550,${Y + 30} 1540,${Y + 70} 1500,${Y + 70} L${PIN + 160},${Y + 70} L${PIN + 130},${Y + 34} L${PIN - 60},${Y + 34} Z`} fill="url(#st401)" stroke="#2b303a" strokeWidth={4} />
        <circle cx={1500} cy={Y} r={22} fill="#20242c" />
        <rect x={PIN + 200} y={Y - 46} width={270} height={92} rx={10} fill="#14171d" stroke="#2b303a" strokeWidth={4} />
        {S.on('true') ? <text x={PIN + 335} y={Y + 20} textAnchor="middle" fontFamily={MONO} fontSize={58} fontWeight={700} fill={tc}>{tag}</text> : null}
        {snap > 0 ? <rect x={PIN - 11} y={Y - 34} width={22} height={68} fill="url(#br401)" stroke="#5b4212" strokeWidth={2} /> : null}
      </g>
      {/* left half: the fork, two cheeks with the pin through them */}
      <path d={`M380,${Y - 92} L${PIN + 62},${Y - 92} L${PIN + 62},${Y - 38} L800,${Y - 38} L800,${Y + 38} L${PIN + 62},${Y + 38} L${PIN + 62},${Y + 92} L380,${Y + 92} C330,${Y + 92} 318,${Y + 40} 318,${Y} C318,${Y - 40} 330,${Y - 92} 380,${Y - 92} Z`} fill="url(#st401)" stroke="#2b303a" strokeWidth={4} />
      <circle cx={366} cy={Y} r={22} fill="#20242c" />
      <rect x={420} y={Y - 46} width={350} height={92} rx={10} fill="#14171d" stroke="#2b303a" strokeWidth={4} />
      <text x={595} y={Y + 19} textAnchor="middle" fontFamily={MONO} fontSize={54} fontWeight={700} fill={C.blue}>assert!( )</text>
      {/* the pin */}
      {snap <= 0 ? <g><rect x={PIN - 11} y={Y - 132} width={22} height={264} rx={3} fill="url(#br401)" stroke="#5b4212" strokeWidth={2} /><rect x={PIN - 24} y={Y - 146} width={48} height={22} rx={5} fill="#d9a23a" stroke="#5b4212" strokeWidth={2} /></g> : <>
        <g transform={`translate(${-fall * 1.2},${-Math.min(46, fall * 5) + drop * 0}) rotate(${-Math.min(fall * 2, 16)} ${PIN} ${Y - 90})`}><path d={`M${PIN - 11},${Y - 132} L${PIN + 11},${Y - 132} L${PIN + 11},${Y - 44} L${PIN + 3},${Y - 36} L${PIN - 4},${Y - 46} L${PIN - 11},${Y - 38} Z`} fill="url(#br401)" stroke="#5b4212" strokeWidth={2} /><rect x={PIN - 24} y={Y - 146} width={48} height={22} rx={5} fill="#d9a23a" stroke="#5b4212" strokeWidth={2} /></g>
        <g transform={`translate(${fall * 0.8},${drop}) rotate(${Math.min(fall * 5, 84)} ${PIN} ${Y + 84})`}><path d={`M${PIN - 11},${Y + 132} L${PIN + 11},${Y + 132} L${PIN + 11},${Y + 40} L${PIN + 2},${Y + 48} L${PIN - 5},${Y + 38} L${PIN - 11},${Y + 46} Z`} fill="url(#br401)" stroke="#5b4212" strokeWidth={2} /></g>
      </>}
    </Svg>
  );
};
export const S0401: React.FC = () => {
  const S = useS();
  const link = S.ease('assert', 16) * (1 - S.lin('rect', 12));
  const snapd = S.on('false', 26), U = 70, RX = 1226, RY = 440;
  const slide = S.ease('eight', 34), sx = mix(1990, RX + 1.5 * U, slide), lg = S.on('rect') ? S.ease('rect', 24, 20) : 0;
  const g = rustGeom(100, 214, 26, 't');
  return (<>
    <Hall y={930} line={false} stripe={false} o={1} />
    <H><span style={{fontFamily: monoStack(MONO), color: C.blue}}>assert!</span>: true, or panic</H>
    <RustCard x={560} y={420} s={42} at="weak" out="assert" code={X.ANOTHER_PANIC} />
    {link > 0 ? <div style={{position: 'absolute', inset: 0, opacity: link}}>
      <ShearLink />
      <Lab x={420} y={770} s={40} c={C.green} o={S.ease('true', 14, 10) * (1 - S.lin('false', 8))}><span style={{fontFamily: monoStack(MONO)}}>true</span>: nothing happens</Lab>
      {snapd ? <div style={{position: 'absolute', left: 1020, top: 690, fontFamily: monoStack(MONO), fontSize: 60, fontWeight: 700, color: C.red, transform: `scale(${S.sp('false', 28)})`, transformOrigin: '0 50%'}}>panic!</div> : null}
    </div> : null}
    {S.on('rect') ? <>
      <RustCard x={100} y={214} s={26} at="rect" title="impl Rectangle" code={X.CAN_HOLD} hl={[{line: 1, at: 'q', from: 4, to: 28}, {line: 1, at: 'q', d: 34, from: 32, to: 58}]} />
      <RustCard x={100} y={452} s={25} at="rect" d={10} code={X.TEST_LARGER} hl={[{line: 11, at: 'ok', from: 4, to: 39, color: C.green}]} dimLines={[]} />
      <Svg>
        <defs><pattern id="gr401" width={U} height={U} patternUnits="userSpaceOnUse" x={RX} y={RY}><path d={`M${U},0 L0,0 L0,${U}`} fill="none" stroke={C.teal} strokeOpacity={0.25} strokeWidth={2} /></pattern></defs>
        <rect x={RX} y={RY + 7 * U * (1 - lg)} width={8 * U} height={7 * U * lg} fill={rgba(C.teal, 0.12)} /><rect x={RX} y={RY + 7 * U * (1 - lg)} width={8 * U} height={7 * U * lg} fill="url(#gr401)" stroke={C.teal} strokeWidth={5} />
        <text x={RX + 22} y={RY + 50} fill={C.teal} fontFamily={MONO} fontSize={32} fontWeight={700} opacity={lg}>larger</text>
        <text x={RX + 4 * U} y={RY + 7 * U + 40} fill={C.gold} fontFamily={MONO} fontSize={34} fontWeight={700} textAnchor="middle" opacity={lg}>8</text>
        <text x={RX + 8 * U + 26} y={RY + 3.5 * U + 12} fill={C.gold} fontFamily={MONO} fontSize={34} fontWeight={700} textAnchor="middle" opacity={lg}>7</text>
        {slide > 0 ? <g>
          <rect x={sx} y={RY + 6 * U} width={5 * U} height={U} rx={4} fill="#b5763f" stroke="#ffd19c" strokeWidth={4} /><rect x={sx + 4} y={RY + 6 * U + 4} width={5 * U - 8} height={12} fill="#fff" opacity={0.2} />
          <text x={sx + 2.5 * U} y={RY + 6 * U + 47} fill="#fff6ea" fontFamily={MONO} fontSize={32} fontWeight={700} textAnchor="middle">smaller 5×1</text></g> : null}
        {S.on('ok') ? <g opacity={S.ease('ok', 12)} stroke={C.green} strokeWidth={4}>
          {[[RX + 6, RX + 1.5 * U - 8], [RX + 6.5 * U + 8, RX + 8 * U - 6]].map(([a, b]) => <path key={a} d={`M${a},${RY + 6.5 * U} L${b},${RY + 6.5 * U} M${a + 12},${RY + 6.5 * U - 10} L${a},${RY + 6.5 * U} L${a + 12},${RY + 6.5 * U + 10} M${b - 12},${RY + 6.5 * U - 10} L${b},${RY + 6.5 * U} L${b - 12},${RY + 6.5 * U + 10}`} fill="none" />)}</g> : null}
      </Svg>
      <Verdict x={100 + 39 * 15 + 72} y={452 + 22 + 1.5 * 37.5} v="ok" at="ok" d={10} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 use super::*
export const S0402: React.FC = () => {
  const S = useS();
  const MODC = X.NEW_LIB.split('\n').slice(5, 8).join('\n') + '\n' + X.TEST_LARGER.split('\n').slice(0, 5).map(l => '    ' + l).join('\n');
  const mx = 84, my = 262, ms = 25, mg = rustGeom(mx, my, ms, 't');
  const WX = 760, WY = 222, WW = 1080, WH = 476, os = 24, L = X.RECT_OUTER.split('\n');
  const foc = S.ease('use', 16, 14), r = 17 * (1 - foc);
  const lift = S.ease('use', 24, 8), sup = S.on('super') ? S.ease('super', 12) : 0, star = S.on('star') ? S.ease('star', 12) : 0;
  const view = (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#34506e 0%,#26374c 55%,#1c2533 100%)'}}>
      <div style={{position: 'absolute', left: 22, top: 18, width: WW - 24 - 44, height: WH - 24 - 36, background: rgba('#12161e', 0.82), borderRadius: 10}} />
      {L.map((l, i) => {
        const k = l.indexOf('Rectangle'), h = l.indexOf('can_hold'), hot = star > 0 && ((i === 1 && k > 0) || h > 0), c0 = i === 1 ? k : h, n = i === 1 ? 9 : 8;
        return <div key={i} style={{position: 'absolute', left: 44, top: 30 + i * 34.5, fontFamily: monoStack(MONO), fontSize: os, lineHeight: '34.5px', whiteSpace: 'pre', color: R.ident}}>
          {hot ? <div style={{position: 'absolute', left: c0 * os * 0.6 - 5, top: 1, width: n * os * 0.6 + 10, height: 33, borderRadius: 6, background: rgba(C.gold, 0.25 * star), border: `2px solid ${rgba(C.gold, star)}`, boxSizing: 'border-box'}} /> : null}
          <span style={{position: 'relative'}}>{paintRust(l)}</span></div>;
      })}
    </div>);
  return (<>
    <Hall y={880} lamps={[380]} line={false} stripe={false} />
    <H>Seeing the code outside</H>
    {/* the window */}
    <div style={{position: 'absolute', left: WX - 14, top: WY - 14, width: WW + 28, height: WH + 28, borderRadius: 12, background: 'linear-gradient(180deg,#8f98a8,#5b6372)', boxShadow: `0 18px 40px rgba(0,0,0,0.5), 0 0 ${46 * sup}px ${rgba(C.violet, 0.6 * sup)}`}} />
    {r > 0.15 ? <Fx x={WX} y={WY} w={WW} h={WH} effects={[lensBlur({radius: r, irisShape: 'hexagon', repeatEdgePixels: true, samples: 256})]}>{view}</Fx>
      : <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, overflow: 'hidden'}}>{view}</div>}
    <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, boxSizing: 'border-box', border: '12px solid #747d8e', pointerEvents: 'none', boxShadow: 'inset 0 10px 26px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: WX - 14, top: WY + WH + 14, width: WW + 28, height: 4, background: 'rgba(255,255,255,0.2)'}} />
    <Lab x={WX} y={WY + WH + 24} s={24} o={0.9}>outside: the rest of src/lib.rs</Lab>
    {/* the sill, right across the room */}
    <div style={{position: 'absolute', left: -80, top: 868, width: 2080, height: 34, background: 'linear-gradient(180deg,#a4acbb,#6a7282)', boxShadow: '0 16px 30px rgba(0,0,0,0.55)'}} />
    <RustCard x={mx} y={my} s={ms} at="in" code={MODC} title="inside: mod tests" lineAt={[undefined, 'use']} w={632}
      hl={[{line: 1, at: 'use', color: C.gold}, {line: 1, at: 'super', from: 8, to: 13, color: C.violet}, {line: 1, at: 'star', from: 15, to: 16, color: C.gold}, {line: 5, at: 'err', out: 'use', from: 21, to: 30, color: C.red}, {line: 5, at: 'star', d: 8, from: 21, to: 30, color: C.green}]} />
    {S.on('err') && lift < 1 ? <div style={{position: 'absolute', left: 250, top: 796 + (1 - S.sp('err')) * 60, opacity: (1 - lift) * S.lin('err', 6), width: 1420, height: 72}}>
      <div style={{position: 'absolute', inset: 0, background: R.term, border: `2px solid ${rgba(C.red, 0.5)}`, borderLeft: `7px solid ${C.red}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 27, whiteSpace: 'pre', color: C.text, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}><span style={{color: C.red, fontWeight: 700}}>{X.E0422.slice(0, 12)}</span>{X.E0422.slice(12)}</div></div> : null}
    {sup > 0 ? <Lab x={300} y={800} s={38} c={C.text} o={sup} wt={600}><span style={{fontFamily: monoStack(MONO), color: C.violet, fontWeight: 700}}>super</span>: the module around this one</Lab> : null}
    {star > 0 ? <Lab x={1080} y={800} s={38} c={C.text} o={star} wt={600}><span style={{fontFamily: monoStack(MONO), color: C.gold, fontWeight: 700}}>*</span>: everything in it</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 And the other way round
export const S0403: React.FC = () => {
  const S = useS();
  const led = 'led' + (S.on('lit') ? 'on' : 'off');
  const x = 100, y = 216, s = 40, np = S.ease('not', 14);
  const opp = S.on('opp') ? S.ease('opp', 16) : 0, read = S.on('false') ? S.ease('false', 12) : 0, lit = S.on('lit') ? S.ease('lit', 10) : 0;
  const cross = S.ease('not', 30, 8), up = Math.sin(cross * Math.PI);
  const A = [[742, 530], [742, 676]], B = [[1196, 530], [1196, 676]];
  const e1 = [B[0][0] - 46 * up, mix(B[0][1], B[1][1], cross) - 70 * up], e2 = [B[1][0] - 46 * up, mix(B[1][1], B[0][1], cross) - 70 * up];
  const lead = (a: number[], b: number[], c: string) => <g>
    <path d={`M${a[0]},${a[1]} C${a[0] + 150},${a[1] + 12} ${b[0] - 170},${b[1] + 12} ${b[0]},${b[1]}`} fill="none" stroke="#0d0f13" strokeWidth={17} strokeLinecap="round" opacity={0.5} />
    <path d={`M${a[0]},${a[1]} C${a[0] + 150},${a[1] + 12} ${b[0] - 170},${b[1] + 12} ${b[0]},${b[1]}`} fill="none" stroke={c} strokeWidth={11} strokeLinecap="round" />
    {[a, b].map((q, i) => <g key={i} transform={`translate(${q[0]},${q[1]})`}><rect x={i ? -54 : 4} y={-13} width={50} height={26} rx={7} fill={c} stroke="#14161b" strokeWidth={3} /><circle r={11} fill="#cfd5e0" stroke="#14161b" strokeWidth={3} /></g>)}
  </g>;
  const tg = termGeom(100, 786, 25);
  const pre = 'assert!(', post = X.ASSERT_NOT.slice(9);
  const chW = s * 0.6;
  return (<>
    <H>And the other way round</H>
    {opp > 0 ? <div style={{position: 'absolute', left: x, top: y, width: 1010, height: 118, opacity: opp, transform: `translateY(${(1 - opp) * 30}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      <div style={{position: 'absolute', left: 32, top: 30, fontFamily: monoStack(MONO), fontSize: s, lineHeight: 1.5, whiteSpace: 'pre', color: R.ident}}>{paintRust(pre)}</div>
      {np > 0 ? <div style={{position: 'absolute', left: 32 + 8 * chW, top: 30 - (1 - np) * 50, fontFamily: monoStack(MONO), fontSize: s, lineHeight: 1.5, fontWeight: 700, color: C.gold, opacity: np}}>!</div> : null}
      <div style={{position: 'absolute', left: 32 + (8 + np) * chW, top: 30, fontFamily: monoStack(MONO), fontSize: s, lineHeight: 1.5, whiteSpace: 'pre', color: R.ident}}>{paintRust(post)}</div>
    </div> : null}
    {opp > 0 ? <div style={{opacity: opp}}>
      <Svg>
        <defs><linearGradient id="bx403" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5364" /><stop offset="1" stopColor="#2a303b" /></linearGradient>
          <radialGradient id={led} cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor={lit > 0 ? '#eafff2' : '#7d8894'} /><stop offset="0.5" stopColor={lit > 0 ? C.green : '#4a525e'} /><stop offset="1" stopColor={lit > 0 ? '#2b8f5c' : '#2d333d'} /></radialGradient>
          <radialGradient id="gl403"><stop offset="0" stopColor={C.green} stopOpacity={0.5} /><stop offset="1" stopColor={C.green} stopOpacity={0} /></radialGradient></defs>
        {/* the source: what the comparison says */}
        <rect x={100} y={446} width={610} height={306} rx={20} fill="url(#bx403)" stroke="#79839a" strokeWidth={3} /><rect x={108} y={452} width={594} height={10} rx={5} fill="#fff" opacity={0.15} />
        <rect x={240} y={566} width={330} height={130} rx={12} fill="#0d1014" stroke="#1b1f27" strokeWidth={6} />
        {A.map((a, i) => <g key={i}><rect x={700} y={a[1] - 22} width={26} height={44} rx={5} fill={i ? '#3b4250' : '#8c3b3b'} /><circle cx={a[0]} cy={a[1]} r={17} fill="#9aa3b5" stroke="#20242c" strokeWidth={3} /></g>)}
        {/* the LED: two legs into a collar and a dome */}
        {lit > 0 ? <circle cx={1420} cy={603} r={250 * lit} fill="url(#gl403)" /> : null}
        <path d={`M${B[0][0]},${B[0][1]} L1270,${B[0][1]} L1300,578 L1350,578 M${B[1][0]},${B[1][1]} L1270,${B[1][1]} L1300,628 L1350,628`} fill="none" stroke="#b9c0cc" strokeWidth={9} strokeLinejoin="round" />
        <path d="M1372,512 L1440,512 C1500,512 1534,552 1534,603 C1534,654 1500,694 1440,694 L1372,694 Z" fill={`url(#${led})`} stroke={lit > 0 ? '#c9ffe0' : '#788393'} strokeWidth={4} />
        <path d="M1392,534 L1440,534 C1470,534 1492,546 1503,566" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={8} strokeLinecap="round" />
        <path d="M1392,600 L1452,570 M1392,612 L1436,640" stroke="#20242c" strokeOpacity={0.6} strokeWidth={7} />
        <rect x={1346} y={496} width={30} height={214} rx={6} fill={lit > 0 ? '#46b87a' : '#59616f'} stroke="#20242c" strokeWidth={3} />
        {B.map((b, i) => <circle key={i} cx={b[0]} cy={b[1]} r={17} fill="#9aa3b5" stroke="#20242c" strokeWidth={3} />)}
        {lead(A[0], e1, '#c9564f')}{lead(A[1], e2, '#59698a')}
        {cross > 0.9 ? <g opacity={interpolate(cross, [0.9, 1], [0, 1], CL)}><circle cx={969} cy={611} r={38} fill={C.bg} stroke={C.gold} strokeWidth={5} /><text x={969} y={630} textAnchor="middle" fontFamily={MONO} fontSize={54} fontWeight={700} fill={C.gold}>!</text></g> : null}
      </Svg>
      <Lab x={100} y={492} w={610} center s={32} mono c={C.text}>smaller.can_hold(&larger)</Lab>
      <Lab x={240} y={590} w={330} center s={62} mono c={C.red} o={read}>false</Lab>
      {read > 0 ? <Lab x={1580} y={560} w={260} center s={62} mono c={lit > 0 ? C.green : C.slate} o={read}>{S.on('lit') ? 'true' : 'false'}</Lab> : null}
      {read > 0 ? <Lab x={1580} y={645} w={260} center s={26} o={read}>what <span style={{fontFamily: monoStack(MONO)}}>assert!</span> sees</Lab> : null}
    </div> : null}
    {S.on('two') ? <>
      <TerminalCard x={100} y={786} s={25} w={860} at="two" cmd="" lines={X.TWO_PASS.map((t, i) => ({t, at: 'two', d: i * 7}))} />
      <Word x={tg.colX(X.TWO_PASS[1].lastIndexOf('ok'))} y={tg.lineTop(1)} s={25} t="ok" c={C.green} at="two" d={12} /><Word x={tg.colX(X.TWO_PASS[2].lastIndexOf('ok'))} y={tg.lineTop(2)} s={25} t="ok" c={C.green} at="two" d={18} />
      <Verdict x={960} y={tg.lineY(1) - 5} v="ok" at="pass" s={0.66} /><Verdict x={960} y={tg.lineY(2) + 1} v="ok" at="pass" d={5} s={0.66} />
      {S.on('pass') ? <Lab x={1120} y={846} s={72} mono c={C.green} o={S.ease('pass', 14, 8)}>2 passed</Lab> : null}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 One sign flipped (pause)
export const S0404: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.1), after = useAfterGap();
  const x = 100, y = 214, s = 32, g = rustGeom(x, y, s, 't');
  const L = X.CAN_HOLD.split('\n'), col = 15;
  const code = [L[0], L[1].slice(0, col) + ' ' + L[1].slice(col + 1), L[2]].join('\n');
  const turn = S.ease('flip', 26, 30), c = turn > 0.5 ? C.red : R.punct;
  const rowsO = after > 0 ? 1 : 0;
  const tf = (v: boolean) => <span style={{color: v ? C.green : C.red, fontWeight: 700}}>{String(v)}</span>;
  const val = <span style={{color: C.dim}}>  ⇒  </span>;
  const R1 = 500, R2 = 734, RW = 1440;
  const part = (k: string, d: number, n: React.ReactNode) => <span style={{opacity: S.on(k, d) ? S.lin(k, 8, d) : 0}}>{n}</span>;
  return (<>
    <div style={{opacity: dim}}><H>One sign flipped</H></div>
    <RustCard x={x} y={y} s={s} at={0} title="impl Rectangle" code={code} border={turn > 0.5 ? C.red : C.violet} hl={[{line: 1, at: 'flip', from: 4, to: 28}]} />
    <div style={{position: 'absolute', left: g.colX(col), top: g.lineTop(1), width: g.cw, height: g.lh, lineHeight: `${g.lh}px`, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: s, fontWeight: turn > 0.5 ? 700 : 400, color: c, transform: `rotate(${turn * 180}deg) scale(${1 + 0.5 * Math.sin(turn * Math.PI)})`}}>{'>'}</div>
    <Question at="q" x={100} y={560} w={1240}>Which fails: <span style={{fontFamily: monoStack(MONO), color: C.blue, fontSize: 32}}>larger_can_hold_smaller</span>,<br />or <span style={{fontFamily: monoStack(MONO), color: C.blue, fontSize: 32}}>smaller_cannot_hold_larger</span>?</Question>
    <Ring x={1560} y={620} r={84} />
    {rowsO && S.on('first') ? <>
      <div style={{position: 'absolute', left: x, top: R1, width: RW, height: 212, opacity: S.lin('first', 8), transform: `translateY(${(1 - S.sp('first')) * 30}px)`, background: R.code, border: `2px solid ${rgba(C.red, 0.5)}`, borderRadius: 16, boxSizing: 'border-box', padding: '16px 30px', fontFamily: monoStack(MONO), whiteSpace: 'pre', color: C.text}}>
        <div style={{fontSize: 28, color: C.blue, lineHeight: 1.4}}>larger_can_hold_smaller</div>
        <div style={{fontSize: 36, lineHeight: 1.6}}>{part('r1', 0, <><span style={{color: C.gold}}>8</span> <span style={{color: C.red}}>{'<'}</span> <span style={{color: C.gold}}>5</span> </>)}{part('r1', 34, tf(false))}{part('r1b', 0, <>{val}{tf(false)}<span style={{color: C.dim, fontFamily: FONT, fontWeight: 600}}>, expected </span>{tf(true)}</>)}</div>
        <div style={{fontSize: 26, lineHeight: 1.6, color: C.red, marginTop: 6}}>{part('r1b', 24, <>{X.RECT_BUG_MSG}<span style={{color: C.dim}}>   {X.RECT_BUG_AT.slice(X.RECT_BUG_AT.indexOf('src'), -1)}</span></>)}</div>
      </div>
      <Verdict x={x + RW} y={R1 + 62} v="FAILED" at="r1b" d={16} />
    </> : null}
    {rowsO && S.on('r2') ? <>
      <div style={{position: 'absolute', left: x, top: R2, width: RW, height: 158, opacity: S.lin('r2', 8), transform: `translateY(${(1 - S.sp('r2')) * 30}px)`, background: R.code, border: `2px solid ${rgba(C.green, 0.45)}`, borderRadius: 16, boxSizing: 'border-box', padding: '16px 30px', fontFamily: monoStack(MONO), whiteSpace: 'pre', color: C.text}}>
        <div style={{fontSize: 28, color: C.blue, lineHeight: 1.4}}>smaller_cannot_hold_larger</div>
        <div style={{fontSize: 36, lineHeight: 1.6}}>{part('r2', 46, <><span style={{color: C.gold}}>5</span> <span style={{color: C.red}}>{'<'}</span> <span style={{color: C.gold}}>8</span> {tf(true)}</>)}{part('r2b', 0, <><span style={{color: C.dim}}>,  </span><span style={{color: C.gold}}>1</span> {'>'} <span style={{color: C.gold}}>7</span> {tf(false)}</>)}{part('r2c', 0, <>{val}{tf(false)}<span style={{color: C.dim, fontFamily: FONT, fontWeight: 600}}>, expected </span>{tf(false)}</>)}</div>
      </div>
      <Verdict x={x + RW} y={R2 + 79} v="ok" at="r2c" d={16} />
    </> : null}
    {S.on('both') ? <Lab x={x + 4} y={R2 + 184} s={38} c={C.text} o={S.ease('both', 14)}>Only one of the two caught it. <span style={{color: C.gold}}>Write both.</span></Lab> : null}
  </>);
};
