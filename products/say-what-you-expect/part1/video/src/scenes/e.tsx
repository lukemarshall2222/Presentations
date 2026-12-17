// Tests that return Result, and the close (S0801-S0901).
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Question} from '../motifs';
import {monoStack, R} from '../palette';
import {Hall, Car, CarTopG, Out, Rail, TargetG, W, mix} from '../world';
import {Verdict} from '../verdict';
import * as X from '../code';

// ------------------------------------------------------------------ S0801 Fail without panicking
export const S0801: React.FC = () => {
  const S = useS();
  const y0 = 820, BX = 1190, BW = 330, BH = 128, OY = 720, EY = 886;
  const c1 = S.on('ok') ? S.lin('ok', 62) : 0, c2 = S.on('err') ? S.lin('err', 56) : 0, e = (p: number) => 1 - Math.pow(1 - p, 2.2);
  const pos = (p: number, ty: number) => { // straight along the rail, then a smooth turn into its box
    const x = mix(250, BX + BW / 2, p), u = interpolate(x, [820, 1180], [0, 1], CL), s = u * u * (3 - 2 * u); return [x, mix(y0, ty, s)]; };
  const car = (p: number, ty: number, idle: number) => { const a = pos(e(p), ty), b = pos(Math.min(1, e(p) + 0.01), ty), c = pos(Math.max(0, e(p) - 0.01), ty);
    return <CarTopG x={a[0] - idle} y={a[1]} rot={Math.atan2(b[1] - c[1], b[0] - c[0]) * 180 / Math.PI} s={0.98} />; };
  const inn = S.ease('need', 30, 10);
  const box = (y: number, c: string, on: number) => <g><rect x={BX} y={y - BH / 2} width={BW} height={BH} fill={rgba(c, 0.10 + 0.12 * on)} stroke={c} strokeWidth={7} opacity={0.55 + 0.45 * on} /><path d={`M${BX + 14},${y - BH / 2 + 30} L${BX + 14},${y - BH / 2 + 14} L${BX + 30},${y - BH / 2 + 14}`} fill="none" stroke={c} strokeWidth={4} /></g>;
  const okd = S.on('ok', 50) ? S.ease('ok', 12, 50) : 0, erd = S.on('err', 46) ? S.ease('err', 12, 46) : 0;
  return (<>
    <H>Failing without a panic</H>
    <RustCard x={100} y={212} s={24} at={0} code={X.RESULT_TEST} hl={[{line: 1, at: 'ret', from: 17, to: 35, color: C.teal}, {line: 5, at: 'ok', from: 8, to: 14, color: C.green}, {line: 7, at: 'err', from: 8, to: 61, color: C.red}]} />
    {S.on('ok') ? <div style={{position: 'absolute', left: 1120, top: 250, opacity: S.ease('ok', 14)}}><div style={{fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 700}}>{paintRust('Ok(())')}</div><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text, marginTop: 4}}>nothing in it: it passed</div></div> : null}
    {S.on('err') ? <div style={{position: 'absolute', left: 1120, top: 420, opacity: S.ease('err', 14)}}><div style={{fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 700}}>{paintRust('Err(…)')}</div><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text, marginTop: 4}}>a reason in it: it failed</div></div> : null}
    {/* the run-off area, from above: no barrier, two painted boxes */}
    <div style={{position: 'absolute', inset: 0, opacity: inn, transform: `translateY(${(1 - inn) * 50}px)`}}>
      <Svg>
        <rect x={-80} y={634} width={2080} height={336} fill="#20252e" /><rect x={-80} y={634} width={2080} height={5} fill="#fff" opacity={0.12} /><rect x={-80} y={965} width={2080} height={5} fill="#000" opacity={0.4} />
        <rect x={-80} y={y0 - 13} width={900} height={26} fill={W.steelD} /><rect x={-80} y={y0 - 13} width={900} height={6} fill="#aeb6c4" /><rect x={-80} y={y0 - 3} width={900} height={6} fill="#14171d" />
        {Array.from({length: 10}, (_, i) => <React.Fragment key={i}><rect key={i} x={20 + i * 84} y={y0 - 24} width={22} height={11} fill={W.steelDD} /><rect x={20 + i * 84} y={y0 + 13} width={22} height={11} fill={W.steelDD} /></React.Fragment>)}
        {[OY, EY].map((t, k) => <path key={k} d={`M830,${y0} C980,${y0} 1020,${t} ${BX - 12},${t}`} fill="none" stroke={W.hazard} strokeOpacity={0.45} strokeWidth={6} strokeDasharray="22 16" />)}
        {box(OY, C.green, okd)}{box(EY, C.red, erd)}
        {S.on('err') ? car(c2, EY, 0) : null}{car(c1, OY, 0)}
      </Svg>
      <Lab x={BX + BW + 196} y={OY - 28} s={38} mono c={C.green}>Ok(())</Lab><Lab x={BX + BW + 196} y={EY - 28} s={38} mono c={C.red}>Err(…)</Lab>
      <Verdict x={BX + BW + 3} y={OY} v="ok" at="ok" d={50} /><Verdict x={BX + BW + 3} y={EY} v="FAILED" at="err" d={46} />
    </div>
    {S.on('why') ? <Lab x={BX - 190} y={974} s={28} mono c={C.red} o={S.ease('why', 12, 16)}>{X.RESULT_ERR}</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0802 The question mark (pause)
export const S0802: React.FC = () => {
  const S = useS();
  const RY = 862, ST = [520, 1090, 1580], L = X.QUESTION.split('\n').slice(2, 5).map(l => l.trim());
  const shown = S.on('fails') ? S.ease('fails', 14) : S.on('parse') ? S.ease('parse', 16, 20) * (1 - S.lin('q', 10)) : 0;
  const go = S.on('fails') ? S.ease('fails', 38, 6) : 0, ab = S.on('ret') ? S.ease('ret', 10) : 0, off = S.on('ret') ? S.ease('ret', 30, 10) : 0;
  const s = 30, g = rustGeom(100, 212, s), qc = L[0].indexOf('?') + 4, any = S.on('any') ? S.ease('any', 14) : 0;
  const cx = mix(mix(-220, 250, S.on('parse') ? S.ease('parse', 30, 24) : 0), 300, go) + off * 8;
  return (<>
    <H>What <span style={{fontFamily: monoStack(MONO), color: C.gold}}>?</span> does in a test</H>
    <RustCard x={100} y={212} s={s} at={0} code={X.QUESTION} hl={[{line: 2, at: 'parse', from: 4, to: 35}]} />
    <Illus x={1370} y={218} t="for example" />
    <Verdict x={100 + 65 * 18 + 80} y={300} v="FAILED" at="rule" />
    {S.on('gain') ? <div style={{position: 'absolute', left: g.colX(qc) - 7, top: g.lineTop(2) + 1, width: g.cw + 14, height: g.lh - 2, borderRadius: 7, border: `3.5px solid ${C.gold}`, boxSizing: 'border-box', transform: `scale(${1 + 0.5 * Math.sin(Math.PI * S.lin('gain', 26, 40)) + 0.5 * Math.sin(Math.PI * S.lin('any', 26))})`, opacity: S.ease('gain', 12, 40)}} /> : null}
    <Question at="q" x={100} y={640} w={1200}>The first line parses the word <span style={{fontFamily: monoStack(MONO), color: R.str}}>"two"</span> as a number.<br />What happens to the test?</Question>
    <Ring x={1560} y={720} r={84} />
    {shown > 0 ? <div style={{position: 'absolute', inset: 0, opacity: shown}}>
      <Rail x0={-60} x1={1980} y={RY} marks={[{x: ST[0], on: 1}]} />
      {/* three stages: a gantry over the rail, with a lamp */}
      <Svg>{ST.map((x, i) => {
        const hot = i === 0 && go > 0.8, c = i === 0 ? (ab > 0 ? C.red : hot ? C.gold : '#3a404c') : '#3a404c';
        return <g key={x}><rect x={x - 74} y={RY - 216} width={16} height={216} fill={W.steelD} /><rect x={x + 58} y={RY - 216} width={16} height={216} fill={W.steelD} /><rect x={x - 86} y={RY - 246} width={172} height={38} rx={8} fill="#4a5364" stroke="#2b303a" strokeWidth={3} /><circle cx={x} cy={RY - 227} r={14} fill={c} stroke="#14171d" strokeWidth={3} />{c !== '#3a404c' ? <circle cx={x} cy={RY - 227} r={28} fill={rgba(c, 0.25)} /> : null}</g>; })}
        {/* the abort line, painted across the rail at the first stage */}
        <path d={`M${ST[0] + 92},${RY - 6} L${ST[0] + 122},${RY - 6} L${ST[0] + 84},${RY + 74} L${ST[0] + 54},${RY + 74} Z`} fill={ab > 0 ? C.red : '#5a3034'} /></Svg>
      {L.map((l, i) => <div key={l} style={{position: 'absolute', left: ST[i] - 300, width: 600, top: RY - 300, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 500, whiteSpace: 'pre', opacity: i === 0 ? 1 : 0.45}}>{paintRust(l)}</div>)}
      <Car x={cx} y={RY + off * 96} s={0.62} roll={cx} tilt={off * 7} dummy />
      {S.on('rule') ? <Lab x={ST[1] - 60} y={RY - 70} w={610} center s={32} c={C.dim} wt={600} o={S.ease('rule', 14)}>never reached</Lab> : null}
    </div> : null}
    {S.on('fails') ? <Out x={820} y={RY + 66} s={28} lines={[X.PARSE_ERR]} o={S.ease('fails', 14, 30)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0803 Checking for an Err
export const S0803: React.FC = () => {
  const S = useS();
  const p2 = S.on('want') ? S.ease('want', 16, 16) : 0, p1 = S.on('want') ? 1 - S.ease('want', 14) : 1; // out, then in
  const BARY = 520, stopY = BARY - 96 - 22;
  const low = S.on('cant') ? S.ease('cant', 40) : 0, hit = S.f - S.at('refuse', -6), lift = S.on('want') ? S.ease('want', 20) : 0;
  const py = mix(120, stopY, low) - (hit > 0 ? Math.abs(Math.sin(hit / 3)) * 16 * Math.exp(-hit / 6) : 0) - lift * 420;
  const bar = S.on('cant', 20) ? S.ease('cant', 16, 20) : 0;
  const ask = S.on('ask') ? S.ease('ask', 24) : 0, lit = S.on('ask', 24) ? S.ease('ask', 10, 24) : 0, as = S.on('assert') ? S.ease('assert', 24) : 0;
  const EX = 1060, EY = 790, EW = 520, probe = (1 - ask) * 150;
  const mono = monoStack(MONO);
  const [l1, l2] = X.IS_ERR.split('\n');
  return (<>
    <Hall y={940} line={false} stripe={false} />
    <H>Two things to know</H>
    {p1 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p1}}>
      <RustCard x={420} y={640} s={34} at="two" code={X.RESULT_TEST.split('\n').slice(0, 3).join('\n')} border={C.teal} hl={[{line: 1, at: 'cant', from: 17, to: 35, color: C.teal}]} />
      {bar > 0 ? <div style={{position: 'absolute', left: 960 - 660 * bar, top: BARY, width: 1320 * bar, height: 78, overflow: 'hidden', background: R.term, border: `3px solid ${C.red}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 32, whiteSpace: 'pre', color: C.text, boxShadow: `0 0 ${30 * Math.exp(-Math.max(0, hit) / 10) * (hit > 0 ? 1 : 0)}px ${C.red}`}}><span style={{color: C.red, fontWeight: 700}}>{X.SHOULD_PANIC_ERR.slice(0, 5)}</span>{X.SHOULD_PANIC_ERR.slice(5)}</div> : null}
      {S.on('cant') ? <div style={{position: 'absolute', left: 710, top: py, width: 500, height: 96, borderRadius: 14, background: 'linear-gradient(180deg,#f0a67a,#c9713f)', border: '4px solid #6d3717', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 46, fontWeight: 700, color: '#2a1206', boxShadow: '0 18px 30px rgba(0,0,0,0.5)'}}>
        {[90, 400].map(a => <div key={a} style={{position: 'absolute', left: a, top: -900, width: 8, height: 896, background: '#79839a'}} />)}#[should_panic]</div> : null}
    </div> : null}
    {p2 > 0 ? <div style={{position: 'absolute', inset: 0, opacity: p2}}>
      <RustCard x={100} y={214} s={36} at="want" d={14} code={l1 + '\n' + l2} lineAt={[undefined, 'assert']} hl={[{line: 0, at: 'ask', from: 4, to: 9, color: C.gold}]} />
      <Verdict x={100 + 33 * 21.6 + 72} y={290} v="ok" at="assert" d={26} />
      <Lab x={1010} y={244} s={36} c={C.text} wt={600} o={S.ease('want', 14, 60)}><span style={{fontFamily: mono, color: C.gold, fontWeight: 700}}>?</span> would hand the <span style={{fontFamily: mono, color: C.teal}}>Err</span> back,<br />and fail the test</Lab>
      <Illus x={104} y={386} t="for example" />
      {/* the value under test: a fuse marked Err(…), and the tester with its bulb */}
      <Svg>
        <defs><radialGradient id={'bu' + (lit > 0 ? 1 : 0)} cx="0.42" cy="0.36" r="0.7"><stop offset="0" stopColor={lit > 0 ? '#fffbe0' : '#5d6677'} /><stop offset="0.6" stopColor={lit > 0 ? '#ffd35e' : '#3a424f'} /><stop offset="1" stopColor={lit > 0 ? '#e39a1c' : '#2a303b'} /></radialGradient><radialGradient id="bg803"><stop offset="0" stopColor="#ffd35e" stopOpacity={0.5} /><stop offset="1" stopColor="#ffd35e" stopOpacity={0} /></radialGradient>
          <linearGradient id="fu803" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e7ebf1" /><stop offset="0.5" stopColor="#98a1b0" /><stop offset="1" stopColor="#59616f" /></linearGradient></defs>
        <rect x={EX - EW / 2 - 70} y={EY + 70} width={EW + 140} height={26} rx={5} fill="#39414f" />
        {[-1, 1].map(k => <g key={k}><path d={`M${EX + k * (EW / 2 - 40) - 26},${EY + 72} L${EX + k * (EW / 2 - 40) - 14},${EY + 40} L${EX + k * (EW / 2 - 40) + 14},${EY + 40} L${EX + k * (EW / 2 - 40) + 26},${EY + 72} Z`} fill="#596273" /><rect x={k < 0 ? EX - EW / 2 : EX + EW / 2 - 92} y={EY - 52} width={92} height={104} rx={12} fill="url(#fu803)" stroke="#2b303a" strokeWidth={4} /></g>)}
        <rect x={EX - EW / 2 + 88} y={EY - 44} width={EW - 176} height={88} fill="#12302c" stroke={C.teal} strokeWidth={4} /><rect x={EX - EW / 2 + 92} y={EY - 38} width={EW - 184} height={12} fill="#fff" opacity={0.14} />
        <text x={EX} y={EY + 18} textAnchor="middle" fontFamily={MONO} fontSize={54} fontWeight={700} fill={C.teal}>Err(…)</text>
        {/* the tester */}
        {lit > 0 ? <circle cx={420} cy={590} r={210 * lit} fill="url(#bg803)" /> : null}
        <circle cx={420} cy={590} r={70} fill={`url(#bu${lit > 0 ? 1 : 0})`} stroke="#c9ced8" strokeWidth={4} /><path d="M394,608 L408,574 L420,600 L432,574 L446,608" fill="none" stroke={lit > 0 ? '#a0610a' : '#79839a'} strokeWidth={5} /><rect x={386} y={652} width={68} height={34} rx={4} fill="#8b93a1" stroke="#2b303a" strokeWidth={3} />
        <rect x={250} y={684} width={340} height={196} rx={20} fill="#3d4757" stroke="#79839a" strokeWidth={4} /><rect x={262} y={692} width={316} height={10} rx={5} fill="#fff" opacity={0.14} />
        <rect x={280} y={724} width={280} height={92} rx={10} fill="#0d1014" />
        <text x={420} y={782} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={700} fill={C.blue}>.is_err()</text>
        {[[-1, '#c9564f', 846], [1, '#59698a', 862]].map(([k, c, y]) => { const tx = EX + +k * (EW / 2 - 46), ty = EY - 52 - probe, ux = tx - +k * 0 - 40, uy = ty - 150;
          return <g key={k}><path d={`M590,${+y - 20} C${k === -1 ? 720 : 760},${+y} ${k === -1 ? 690 : 1010},${uy - 130} ${ux - 12},${uy - 36}`} fill="none" stroke={c as string} strokeWidth={9} />
            <path d={`M${tx},${ty} L${ux + 8},${uy + 40}`} stroke="#dfe4ec" strokeWidth={8} strokeLinecap="round" /><path d={`M${ux + 12},${uy + 56} L${ux - 12},${uy - 36}`} stroke={c as string} strokeWidth={30} strokeLinecap="round" /><path d={`M${ux + 14},${uy + 64} L${ux + 8},${uy + 42}`} stroke="#20242c" strokeWidth={38} strokeLinecap="butt" /></g>; })}
      </Svg>
      {/* the reading, which drops into assert!( ) */}
      {lit > 0 ? <div style={{position: 'absolute', left: 1420, top: 480, width: 430, opacity: lit, textAlign: 'center'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, height: 110, borderRadius: 16, border: `4px solid ${as > 0 ? C.green : rgba(C.blue, 0.6)}`, background: R.code, boxSizing: 'border-box', opacity: S.on('assert') ? S.lin('assert', 8) : 0, fontFamily: mono, fontSize: 48, fontWeight: 700, lineHeight: '100px', whiteSpace: 'pre', color: C.blue}}>assert!(    )</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 22 + as * 118 - 60 * Math.sin(as * Math.PI) * 0.3, fontFamily: mono, fontSize: 48, fontWeight: 700, color: C.green, lineHeight: '60px', transform: `translateX(${as * 101}px)`}}>true</div>
      </div> : null}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0901 Say what you expect
const starPath = (r: number) => Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.44 : r; return `${i ? 'L' : 'M'}${Math.cos(a) * q},${Math.sin(a) * q}`; }).join(' ') + ' Z';
export const S0901: React.FC = () => {
  const S = useS();
  const s = 1.42, CX = 930, FY = 660, L = CX - 320 * s, T = FY - 212 * s;
  const inn = S.ease('sum', 40), dx = (1 - inn) * -1300;
  const st = [{k: 's1', a: ['assert!'], b: 'a condition'}, {k: 's2', a: ['assert_eq!', 'assert_ne!'], b: 'values'}, {k: 's3', a: ['should_panic'], b: 'panics'}, {k: 's4', a: ['Result'], b: 'steps that can fail'}];
  const XS = [300, 740, 1180, 1620], SY = 750;
  const slide = S.on('no') ? S.ease('no', 30) : 0, gone = S.on('write') ? S.ease('write', 26) : 0;
  const tg = [[366, 132], [226, 168], [236, 31]], put = S.on('write') ? tg.map((_, i) => S.sp('write', 14 + i * 6)) : [0, 0, 0];
  const sw = S.on('again') ? S.lin('again', 44, 4) : 0, sx = mix(-20, 660, sw);
  const NX = mix(1980, 1290, slide) + gone * 760;
  return (<>
    <H>Say what you expect</H>
    <div style={{position: 'absolute', left: CX - 800, top: FY - 60, width: 1600, height: 130, background: 'radial-gradient(ellipse, rgba(223,232,255,0.16), transparent 70%)'}} />
    <Car x={CX + dx} y={FY} s={s} roll={dx}>
      {put.map((p, i) => p > 0 ? <TargetG key={i} x={tg[i][0]} y={tg[i][1]} r={23} p={p} ring={S.on('again') && sx > tg[i][0] ? C.green : undefined} /> : null)}
      {sw > 0 && sw < 1 ? <><rect x={sx - 46} y={-14} width={46} height={226} fill="url(#sw901)" /><line x1={sx} y1={-16} x2={sx} y2={212} stroke="#bfe0ff" strokeWidth={3} /></> : null}
      <defs><linearGradient id="sw901" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8ec5ff" stopOpacity={0} /><stop offset="1" stopColor="#8ec5ff" stopOpacity={0.4} /></linearGradient></defs>
    </Car>
    <Svg>{st.map((q, i) => { const f = S.on(q.k) ? S.ease(q.k, 14) : 0, e = S.ease('sum', 16, 40 + i * 6), pop = S.on(q.k) ? 1 + 0.22 * Math.sin(Math.PI * S.lin(q.k, 14)) : 1;
      return <g key={q.k} transform={`translate(${XS[i]},${SY}) scale(${pop})`} opacity={e}><path d={starPath(50)} fill="#1b1f27" stroke="#6d7688" strokeWidth={5} strokeLinejoin="round" /><path d={starPath(50 * f)} fill={C.gold} /></g>; })}</Svg>
    {st.map((q, i) => S.on(q.k) ? <div key={q.k} style={{position: 'absolute', left: XS[i] - 215, width: 430, top: SY + 60, textAlign: 'center', opacity: S.ease(q.k, 12)}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: q.a.length > 1 ? 30 : 34, lineHeight: '46px', fontWeight: 700, color: i === 3 ? C.teal : i === 2 ? C.orange : C.blue, whiteSpace: 'pre'}}>{q.a.join(' ')}</div><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>{q.b}</div></div> : null)}
    {S.on('no') && gone < 1 ? <>
      <RustCard x={NX} y={196} s={24} at={0} code={X.CHECKS_NOTHING} border={C.slate} />
      <Illus x={NX + 4} y={396} t="for example" />
      <Verdict x={NX + 22 * 14.4 + 72} y={250} v="ok" at="no" d={24} s={0.84} /></> : null}
    {S.on('only') ? <div style={{position: 'absolute', left: 0, right: 0, top: 918, textAlign: 'center', fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, opacity: S.ease('only', 14), transform: `translateY(${(1 - S.ease('only', 18)) * 24}px)`}}>It only checks what you <span style={{color: C.gold}}>wrote down.</span></div> : null}
  </>);
};
