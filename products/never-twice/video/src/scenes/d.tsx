import React from 'react';
import {Easing, interpolateColors} from 'remotion';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill, interpolate, CL, rnd, Ring} from '../kit';
import {Box} from '../lib';
import {Bug, FixArrow, Unrun, Count, Fx, Lens} from '../motifs';

const Cap: React.FC<{at: string; d?: number; y?: number; c?: string; children: React.ReactNode}> = ({at, d = 0, y = 930, c = C.green, children}) => (
  <In at={at} d={d} x={100} y={y} w={1720}><T s={32} w={700} c={c} center>{children}</T></In>
);
const Gear: React.FC<{cx: number; cy: number; r: number; c: string; rot: number}> = ({cx, cy, r, c, rot}) => (
  <g transform={`translate(${cx},${cy}) rotate(${rot})`}>
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-14} y={-r - 22} width={28} height={30} rx={4} fill={c} transform={`rotate(${i * 30})`} />)}
    <circle r={r} fill={rgba(c, 0.35)} stroke={c} strokeWidth={8} /><circle r={r * 0.3} fill={C.bg} stroke={c} strokeWidth={6} />
  </g>
);

// ================================================================ 9 The tools that build and check
export const S0901: React.FC = () => {
  const S = useS();
  const rule = S.on('rule') ? S.ease('rule', 24) : 0;
  return (
    <Fill>
      <H color={C.gold} sub="found by an independent review of the deadlock proof">A cyclic wait</H>
      <In at="gears" x={0} y={0} w={1920} h={1080} from="fade">
        <Svg><Gear cx={760} cy={600} r={150} c={C.blue} rot={0} /><Gear cx={1102} cy={600} r={150} c={C.violet} rot={15} />
          <text x={760} y={830} fill={C.blue} fontFamily={FONT} fontWeight={800} fontSize={30} textAnchor="middle">sporadic Task A</text>
          <text x={1102} y={830} fill={C.violet} fontFamily={FONT} fontWeight={800} fontSize={30} textAnchor="middle">sporadic Task B</text></Svg>
        <div style={{position: 'absolute', left: 560, top: 330, width: 800}}><T s={28} w={600} c={C.dim} center>each released only by the other's message: neither ever turns</T></div>
      </In>
      {rule > 0 ? <div style={{position: 'absolute', left: 880, top: 380 + (1 - rule) * -200, width: 160, height: 360, borderRadius: 14, background: C.gold, opacity: rule, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={30} w={800} c={C.bg} center style={{transform: 'rotate(-90deg)', whiteSpace: 'nowrap'}}>refused</T></div> : null}
      <In at="rule" x={1300} y={420} w={520}><T s={28} w={700} c={C.red}>every protocol theorem passed</T></In>
      <Cap at="rule" d={30} y={900}>Now the Generator refuses it.</Cap>
    </Fill>
  );
};

export const S0902: React.FC = () => {
  const S = useS();
  const flip = S.on('flip') ? S.ease('flip', 24) : 0;
  return (
    <Fill>
      <H color={C.gold} sub="each list built tail first">States numbered in reverse</H>
      {[0, 1, 2, 3].map(i => {
        const rev = 3 - i;
        return <In key={i} at="list" d={(3 - i) * 8} x={300 + i * 340} y={420} w={300} h={220}><div style={{width: '100%', height: '100%', perspective: 1000}}><div style={{width: '100%', height: '100%', borderRadius: 18, background: C.panel2, border: `3px solid ${flip > 0.5 ? C.green : C.red}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotateY(${flip * 360}deg)`}}><T s={26} w={700} c={C.dim}>{['send Req', 'receive Rep', 'send Stop', 'end'][i]}</T><T s={84} w={800} mono c={flip > 0.5 ? C.green : C.red}>{flip > 0.5 ? i : rev}</T></div></div></In>;
      })}
      <In at="flip" d={30} x={300} y={720} w={1320}><Chip color={C.gold} size={28}>later: a failed table search answered "state 0" · the role tables are now verified</Chip></In>
    </Fill>
  );
};

export const S0903: React.FC = () => {
  const S = useS();
  const items = ["another Partition's signal", 'sizes modulo 2³²', 'a deadline under one tick', 'name clashes', 'a hop against the flow', 'an image never compared'];
  const closed = S.on('back');
  return (
    <Fill>
      <H color={C.gold} sub="found by the audits">Six things the Generator accepted</H>
      <div style={{position: 'absolute', left: 940, top: 330, width: 40, height: 560, background: closed ? C.gold : 'transparent', border: `4px solid ${C.gold}`, borderRadius: 10, transformOrigin: 'top', transform: `rotate(${closed ? 0 : -70}deg)`}} />
      <In at="turnstile" x={880} y={290} w={200}><T s={24} w={800} c={C.gold} center>validation</T></In>
      {items.map((t, i) => {
        const go = S.on('turnstile', i * 10) ? S.ease('turnstile', 24, i * 10) : 0;
        const back = closed ? S.ease('back', 20, i * 5) : 0;
        const x = 120 + go * 1140 - back * 1140 * 0.9;
        return S.on('turnstile', i * 10) ? <div key={t} style={{position: 'absolute', left: x, top: 340 + i * 90, width: 460, height: 70, borderRadius: 35, background: C.panel2, border: `3px solid ${closed && back > 0.5 ? C.red : C.slate}`, display: 'flex', alignItems: 'center', paddingLeft: 26}}><T s={26} w={700}>{t}</T>{closed && back > 0.5 ? <T s={26} w={800} c={C.red} style={{marginLeft: 'auto', marginRight: 22}}>refused</T> : null}</div> : null;
      })}
    </Fill>
  );
};

export const S0904: React.FC = () => {
  const S = useS();
  const rows: [string, string, string][] = [['lock stack, no Resources', '1', '0'], ['timer slots, a discarding Task', '3', '2'], ['channel storage, looked for under', 'p1_demo', 'the right crate']];
  return (
    <Fill>
      <H color="#c3a6ff" sub="the Config Checker recomputes what the Generator derived">Disagreements, and tables nobody read</H>
      <In at="cols" x={700} y={300} w={1120}><div style={{display: 'flex'}}><T s={24} w={800} c={C.dim} style={{width: 520}}>GENERATOR / CHECKER</T><T s={24} w={800} c={C.dim}>SHOULD BE</T></div></In>
      {rows.map(([a, b, c], i) => <In key={a} at="cols" d={6 + i * 8} x={100} y={350 + i * 110} w={1720} h={90}><div style={{display: 'flex', alignItems: 'center', height: '100%', borderRadius: 12, background: C.panel2, border: `2px solid ${C.line}`, padding: '0 24px'}}><T s={28} w={700} style={{width: 580}}>{a}</T><T s={34} mono w={700} c={C.red} style={{width: 520}}>{b}</T><T s={34} mono w={700} c={C.green}>{c}</T></div></In>)}
      {['zero table', 'copy table', 'vector order', 'window placement', 'a missing stack-bounds file'].map((t, i) => { const o = S.on('env') ? S.ease('env', 14, i * 8) : 0; return <In key={t} at="env" d={i * 3} x={100 + i * 348} y={760} w={320} h={170}><div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 10, background: '#f1e3bf', overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 80, background: '#e0cc98', clipPath: 'polygon(0 0, 100% 0, 50% 100%)', transformOrigin: 'top', transform: `scaleY(${1 - 2 * o})`}} /><div style={{position: 'absolute', bottom: 16, width: '100%'}}><T s={22} w={800} c="#4a3600" center>{t}</T></div></div></In>; })}
    </Fill>
  );
};

export const S0905: React.FC = () => {
  const S = useS();
  const warm = S.on('warm') ? S.ease('warm', 40) : 0;
  const cold = (f: number, r: number) => (f === 1 && r > 6 && r < 12) || (f === 2 && r > 13 && r < 18) || (f === 0 && r > 15 && r < 19);
  return (
    <Fill>
      <H color="#c3a6ff" sub="what the Profile Lint actually read">A heat map of the source</H>
      {['kernel/entry.rs', 'part0/control.rs', 'pm/therapy.rs'].map((fname, f) => (
        <In key={fname} at="heat" d={f * 4} x={140 + f * 580} y={310} w={540} h={600}>
          <T s={24} mono w={700} c={C.dim}>{fname}</T>
          {Array.from({length: 20}, (_, r) => { const isCold = cold(f, r); const v = isCold ? (S.on('cold') ? warm : 0.6) : 0.85 + 0.15 * rnd(fname + r); const w = 160 + rnd('w' + fname + r) * 340; return <div key={r} style={{marginTop: 6, height: 20, width: w, borderRadius: 5, background: interpolateColors(v, [0, 0.5, 1], ['#1f3fa0', '#4a6fd0', '#ff9d4d'])}} />; })}
        </In>
      ))}
      <In at="cold" d={10} x={1300} y={930} w={600}><T s={24} w={700} c="#7da2ff">blue: never read · orange: read</T></In>
      <In at="cold" x={140} y={930} w={1100}><T s={26} w={700}>feature-gated code · loops in macro tokens · attributes in three places</T></In>
    </Fill>
  );
};

export const S0906: React.FC = () => {
  const S = useS();
  const patched = S.on('patch');
  return (
    <Fill>
      <H color={C.gold} sub="in the timing analysis">Three Kernel entries that cost nothing</H>
      <Svg><path d="M760 420 L800 860 L1120 860 L1160 420" fill="none" stroke={C.gold} strokeWidth={8} /><rect x={900} y={852} width={120} height={16} fill={patched ? C.green : C.bg} stroke={patched ? C.green : C.red} strokeWidth={4} /></Svg>
      {['deferred dispatch', 'dispatch taken twice', 'stale supervisor call'].map((t, i) => {
        const p = S.on('coins', i * 14) ? S.ease('coins', 30, i * 14) : 0;
        const pp = patched ? S.ease('patch', 20, 10 + i * 8) : 0;
        const y = patched ? 300 + pp * (500 - i * 80) : 300 + p * 760;
        return S.on('coins', i * 14) ? <div key={t} style={{position: 'absolute', left: 880 - (i - 1) * 4, top: y, width: 160, height: 70, borderRadius: 35, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: !patched && p > 0.95 ? 0 : 1}}><T s={18} w={800} c={C.bg} center>{t}</T></div> : null;
      })}
      <In at="patch" d={30} x={1240} y={560} w={560}><T s={26} w={700} c={C.amber}>terms added; the proof of how often they happen is still open</T></In>
    </Fill>
  );
};

export const S0907: React.FC = () => {
  const S = useS();
  const slip = S.on('belt') ? S.ease('belt', 40) : 0;
  const tip = S.on('scale') ? S.ease('scale', 20) : 0;
  const stamp = S.on('stamp');
  return (
    <Fill>
      <H color={C.gold} sub="wrong inputs and a wrong word">The Analyzer took the wrong records</H>
      <div style={{position: 'absolute', left: 100, top: 360, width: 900, height: 60, borderRadius: 30, background: 'repeating-linear-gradient(90deg,#2a3150 0 30px,#1b2140 30px 60px)'}} />
      {[0, 1, 2].map(i => { const other = i === 1; return <div key={i} style={{position: 'absolute', left: 100 + i * 240 + slip * 300, top: 280, width: 200, height: 76, borderRadius: 10, background: C.panel2, border: `3px solid ${other ? C.violet : C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={20} w={700} c={other ? C.violet : C.teal}>{other ? 'other config' : 'record'}</T></div>; })}
      <In at="scale" x={1100} y={300} w={720} h={300}><svg width={720} height={300}><line x1={360} y1={60} x2={360} y2={260} stroke={C.dim} strokeWidth={8} /><g transform={`rotate(${-12 * tip} 360 70)`}><line x1={100} y1={70} x2={620} y2={70} stroke={C.text} strokeWidth={8} /><rect x={60} y={80} width={130} height={70} fill={rgba(C.gold, 0.6)} /><rect x={530} y={80} width={130} height={110} fill={rgba(C.gold, 0.9)} /><text x={125} y={125} fill={C.text} fontFamily={MONO} fontSize={24} textAnchor="middle">first</text><text x={595} y={145} fill={C.bg} fontFamily={MONO} fontSize={24} textAnchor="middle">largest</text></g></svg></In>
      <In at="scale" d={14} x={1100} y={610} w={720}><T s={26} w={700} c={C.red} center>it kept the first, not the largest</T></In>
      {stamp ? <In at="stamp" x={360} y={620} w={520} h={180} from="pop"><div style={{width: '100%', height: '100%', border: `8px solid ${S.on('stamp', 24) ? C.red : C.amber}`, borderRadius: 18, transform: 'rotate(-8deg)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={70} w={800} c={S.on('stamp', 24) ? C.red : C.amber}>{S.on('stamp', 24) ? 'FAIL' : 'REJECTED'}</T></div></In> : null}
    </Fill>
  );
};

export const S0908: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.gold} sub="a timed-automata export for the Uppaal model checker">An export that had never been checked</H>
      {Array.from({length: 50}, (_, i) => { const passed = i % 5 === 1 && i < 55 && [1, 6, 11, 16, 21, 26, 31, 36, 41, 46, 3].includes(i); const red = S.on('red', i * 0.6); return <In key={i} at="tiles" d={i * 0.5} x={140 + (i % 10) * 170} y={320 + Math.floor(i / 10) * 112} w={150} h={96}><div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 10, background: C.panel2, border: `2px solid ${passed ? C.green : C.line}`}}>{passed ? <div style={{position: 'absolute', left: 8, top: 6, fontSize: 16, fontWeight: 800, color: C.green, fontFamily: FONT}}>passed</div> : null}{red ? <div style={{position: 'absolute', right: 10, bottom: 10, width: 22, height: 22, borderRadius: 11, background: C.red}} /> : null}</div></In>; })}
      <In at="red" d={34} x={140} y={900} w={1100}><T s={28} w={700} c={C.red}>a deadline miss reachable in all 50, including the 11 the Analyzer passes</T></In>
      <In at="token" x={1300} y={880} w={520}><Chip color={C.amber} size={24} solid>fixed in two versions · not rerun since</Chip></In>
    </Fill>
  );
};

export const S0909: React.FC = () => {
  const S = useS();
  const face = Math.floor(rnd('die' + Math.floor(S.f / 3)) * 6) + 1;
  const found = Math.round(437 * (S.on('count') ? S.ease('count', 40) : 0));
  const enumOn = S.on('enum');
  return (
    <Fill>
      <H color={C.teal} sub="can a conversation over a channel deadlock?">437 disagreements</H>
      <In at="die" x={140} y={360} w={220} h={220}><div style={{width: '100%', height: '100%', borderRadius: 30, border: `6px solid #5fd3f3`, position: 'relative'}}>{[[0.5, 0.5], [0.25, 0.25], [0.75, 0.75], [0.75, 0.25], [0.25, 0.75], [0.25, 0.5]].slice(0, face).map(([x, y], i) => <div key={i} style={{position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`, width: 30, height: 30, marginLeft: -15, marginTop: -15, borderRadius: 15, background: '#5fd3f3'}} />)}</div></In>
      <In at="die" d={6} x={140} y={600} w={300}><T s={26} w={700} c="#5fd3f3">100,000 generated protocols</T></In>
      <In at="die" d={10} x={560} y={330} w={480} h={180}><Node color={C.teal} s={32} sub="accepts">the checker</Node></In>
      <In at="die" d={10} x={560} y={560} w={480} h={180}><Node color={C.green} s={32} sub="refuses">the verified side</Node></In>
      <In at="count" x={1160} y={360} w={640} h={340}><Card color={C.red} pad={26}><T s={26} w={700} c={C.dim}>accepted by one, refused by the other</T><T s={120} w={800} mono c={C.red}>{enumOn ? 0 : found}</T><T s={24} w={700} c={C.dim}>{enumOn ? 'after the fix' : 'an unbounded stream accepted with a bound of 1'}</T></Card></In>
      <In at="enum" x={1160} y={740} w={640} h={160}><Card color={C.green} pad={22}><T s={24} w={700} c={C.dim}>an enumeration of small protocols agrees</T><T s={56} w={800} mono c={C.green}><Count at="enum" to={1305724} dur={40} /></T></Card></In>
    </Fill>
  );
};

export const S0910: React.FC = () => {
  const ts = ['a dropped role state', 'a label with two payloads', 'reserved words as names', 'bounds from an unverified explorer'];
  return (
    <Fill>
      <H color={C.teal} sub="in the Protocol Checker">Four smaller refusals</H>
      {ts.map((t, i) => <In key={t} at="stamps" d={i * 10} x={120 + i * 430} y={440} w={400} h={300} from="pop"><div style={{width: '100%', height: '100%', borderRadius: 18, border: `7px solid ${C.red}`, transform: `rotate(${[-6, 4, -3, 7][i]}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, padding: 20, boxSizing: 'border-box'}}><T s={44} w={800} c={C.red}>REFUSED</T><T s={26} w={700} center>{t}</T></div></In>)}
    </Fill>
  );
};

export const S0911: React.FC = () => {
  const S = useS();
  const step = S.on('cols') ? Math.floor(interpolate(S.f, [S.at('cols'), S.at('cols') + 60], [0, 6], CL)) : 0;
  const diff = (r: number, c: number) => r < step && ((r === 1 && c === 0) || (r === 3 && c === 0) || (r === 4 && c === 0));
  const regs = ['SP', 'xPSR', 'LR', 'PC', 'S0–S15'];
  return (
    <Fill>
      <H color={C.slate} sub="tested against two emulators">Even the model of the processor</H>
      {['Lean model', 'Unicorn', 'QEMU'].map((t, c) => <In key={t} at="cols" d={c * 4} x={200 + c * 520} y={320} w={480} h={520}><Card color={c ? C.slate : '#8a9cff'} pad={22}><T s={30} w={800} c={c ? C.slate : '#8a9cff'}>{t}</T>
        {regs.map((r, i) => <div key={r} style={{marginTop: 12, height: 58, borderRadius: 8, border: `2px solid ${diff(i, c) ? C.red : C.line}`, background: diff(i, c) ? rgba(C.red, 0.15) : '#0d1328', display: 'flex', alignItems: 'center', padding: '0 16px', opacity: i < step ? 1 : 0.3}}><T s={22} mono w={700} style={{width: 120}}>{r}</T><T s={22} mono c={C.dim}>{i < step ? '0x2000_7F' + (diff(i, c) ? 'C4' : 'C0') : '…'}</T></div>)}</Card></In>)}
      <In at="cols" d={20} x={200} y={290} w={1520}><T s={20} w={600} c={C.dim} style={{textAlign: 'right'}}>register values illustrative</T></In>
      <In at="agree" x={200} y={870} w={1520}><div style={{display: 'flex', gap: 40, justifyContent: 'center'}}><Chip color={C.green} size={32}><Count at="agree" to={15604} /> handler states agree</Chip><Chip color={C.green} size={32}><Count at="agree" to={243049} /> encodings agree</Chip></div></In>
    </Fill>
  );
};

// ================================================================ 10 Bugs in the proofs themselves
export const S1001: React.FC = () => (
  <Fill>
    <H color="#8a9cff" sub="defects of the evidence, not of the kernel">A tick on nothing</H>
    <In at="frame" x={560} y={320} w={800} h={560} from="pop"><div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `22px solid #8a6a3a`, outline: `4px solid #b8935a`, borderRadius: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, background: rgba('#000', 0.3)}}><T s={130} w={800} c={C.green}>✓</T><T s={40} mono c={C.dim}>ensures true</T></div></In>
  </Fill>
);

export const S1002: React.FC = () => {
  const S = useS();
  const code = 'rec X { D(u32): d -> b; rec Y { continue X } }';
  const n = S.on('type') ? Math.floor(S.lin('type', 50) * code.length) : 0;
  return (
    <Fill>
      <H color="#5fd3f3" sub="found by a search written for the purpose">Stricter than the checker it described</H>
      <In at="type" x={160} y={360} w={1600} h={140}><div style={{height: '100%', borderRadius: 16, background: '#0d1328', border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 40}}><T s={46} mono>{code.slice(0, n)}</T></div></In>
      <Svg><Arrow x1={1260} y1={510} x2={330} y2={510} at="arrow" color={C.gold} w={6} bend={-120} /><line x1={940} y1={380} x2={940} y2={540} stroke={C.red} strokeWidth={5} strokeDasharray="10 8" opacity={S.lin('arrow', 10, 20)} /></Svg>
      <In at="arrow" d={10} x={600} y={680} w={700}><T s={28} w={700} c={C.gold} center>continue X, out through the nested rec</T></In>
      <In at="arrow" d={20} x={160} y={800} w={760} h={110}><Card color={C.teal} pad={20}><T s={30} w={800} c={C.green}>checker: accepted ✓</T></Card></In>
      <In at="arrow" d={26} x={1000} y={800} w={760} h={110}><Card color={C.red} pad={20}><T s={30} w={800} c={C.red}>specification: refused ✗</T></Card></In>
    </Fill>
  );
};

export const S1003: React.FC = () => {
  const S = useS();
  const cut = S.on('cut');
  return (
    <Fill>
      <H color="#8a9cff" sub="two conditions no real configuration could meet">A lock with no key</H>
      <In at="lock" x={160} y={360} w={520} h={420}><Card color="#8a9cff" pad={26}><div style={{fontSize: 110, textAlign: 'center'}}>🔒</div><T s={28} w={700} center>"every Task has a release slot"</T><T s={22} w={600} c={C.dim} center style={{marginTop: 10}}>a discarding sporadic Task has none</T></Card></In>
      {Array.from({length: 7}, (_, i) => { const p = S.on('keys', i * 7) ? S.ease('keys', 18, i * 7) : 0; const fit = cut && S.on('cut', i * 5); const x = 1700 - p * 900; return S.on('keys', i * 7) ? <div key={i} style={{position: 'absolute', left: fit ? 760 + i * 150 : x + (p > 0.95 && !fit ? 60 * Math.sin((S.f - S.at('keys') - i * 7) / 2) : 0), top: 820 - i * 70, width: 130, height: 54, borderRadius: 10, background: C.panel2, border: `3px solid ${fit ? C.green : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: fit ? 1 : p > 0.95 ? 0.5 : 1}}><T s={18} w={700} mono c={fit ? C.green : C.dim}>config {i + 1}{fit ? ' 🔑' : ''}</T></div> : null; })}
      <In at="keys" d={50} x={760} y={330} w={1000}><T s={26} w={700} c={C.red}>another: stated for every 8-bit identifier, false of every generated configuration</T></In>
      <Cap at="cut" d={30} y={930}>Now proven for each generated configuration: an impossible condition fails the build.</Cap>
    </Fill>
  );
};

export const S1004: React.FC = () => {
  const S = useS();
  const plate = S.on('plate') ? S.ease('plate', 20) : 0;
  return (
    <Fill>
      <H color="#8a9cff" sub="&quot;every table accessor returns&quot;">An accessor that does not</H>
      {[0, 1, 2, 3].map(i => <In key={i} at="slots" d={i * 4} x={260 + i * 360} y={400} w={300} h={380}><div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 18, background: C.panel2, border: `3px solid ${C.slate}`}}><div style={{position: 'absolute', left: 120, top: 60, width: 60, height: 14, borderRadius: 7, background: C.bg}} />{i === 2 ? <div style={{position: 'absolute', left: 126, top: 36, width: 48, height: 48, borderRadius: 24, background: C.red, opacity: S.lin('slots', 10, 20)}} /> : null}<div style={{position: 'absolute', bottom: 20, width: '100%'}}><T s={22} mono c={C.dim} center>index(n)</T></div></div></In>)}
      <In at="slots" d={26} x={260} y={800} w={1400}><T s={28} w={700} c={C.red} center>four of them fail out of range</T></In>
      {plate > 0 ? <div style={{position: 'absolute', left: 240, top: 370 + (1 - plate) * -60, width: 1440, height: 80, borderRadius: 14, background: rgba(C.green, 0.8), opacity: plate, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={32} w={800} c={C.bg}>asked only in range · every caller proven to stay in range</T></div> : null}
    </Fill>
  );
};

export const S1005: React.FC = () => {
  const S = useS();
  const instr = ['restore the Job\'s registers', 'restore the stack pointer', 'interrupts back on', 'one more instruction', 'return to the Job'];
  const pc = S.on('replay') ? interpolate(S.f, [S.at('replay'), S.at('replay') + 40], [0, 4.99], {...CL, posterize: 8} as any) : 0;
  const land = S.on('land') ? S.ease('land', 14) : 0;
  const hover = S.on('stamp') && !S.on('land');
  return (
    <Fill>
      <H color="#8a9cff" sub="the once-an-hour window, again">A theorem that did not cover the window</H>
      {instr.map((t, i) => <In key={t} at="replay" d={i * 3} x={300} y={330 + i * 100} w={760} h={84}><div style={{width: '100%', height: '100%', borderRadius: 12, background: i >= 2 && land > 0.5 ? rgba(C.green, 0.15) : Math.floor(pc) === i ? rgba(C.gold, 0.2) : C.panel2, border: `2px solid ${i >= 2 && land > 0.5 ? C.green : Math.floor(pc) === i ? C.gold : C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 24}}><T s={28} w={700}>{t}</T></div></In>)}
      {S.on('stamp') ? <div style={{position: 'absolute', left: 1150, top: hover ? 520 + 20 * Math.sin(S.f / 4) : 560 + land * 0, width: 360, height: 150, border: `7px solid ${land > 0.5 ? C.green : '#8a9cff'}`, borderRadius: 16, transform: `rotate(-6deg) scale(${1.3 - 0.3 * land})`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: hover ? 0.6 : 1}}><T s={52} w={800} c={land > 0.5 ? C.green : '#8a9cff'}>{land > 0.5 ? 'proven' : 'Taken?'}</T></div> : null}
      <Cap at="land" d={16} y={880}>Now the window is proven too, and the Analyzer charges for it.</Cap>
    </Fill>
  );
};

export const S1006: React.FC = () => {
  const S = useS();
  const sweep = S.on('field') ? S.lin('field', S.dur * 0.6) : 0;
  const red = S.on('red');
  const grey = S.on('red') ? S.lin('red', 30, 10) : 0;
  return (
    <Fill>
      <H color="#8a9cff" sub="deadlines met at the machine level, under a stack of assumptions">Assumptions no run satisfies</H>
      <In at="field" x={100} y={320} w={420} h={600}><Card color="#8a9cff" pad={22}><T s={26} w={800} c="#8a9cff">assumptions</T>{['arrivals', 'the execution a Job needs', 'the run follows the machine', 'lock'].map((t, i) => <div key={t} style={{marginTop: 14, height: 70, borderRadius: 10, background: i === 3 && red ? rgba(C.red, 0.2) : C.panel2, border: `2px solid ${i === 3 && red ? C.red : C.line}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px'}}><span style={{fontSize: 28}}>🔒</span><T s={24} w={700} c={i === 3 && red ? C.red : C.text}>{t}</T></div>)}</Card></In>
      <Svg>
        {Array.from({length: 260}, (_, i) => { const x = 620 + rnd('ex' + i) * 1160, y = 330 + rnd('ey' + i) * 560; return <circle key={i} cx={x} cy={y} r={7} fill={interpolateColors(grey, [0, 1], [C.teal, '#3a4260'])} />; })}
        {S.on('field') ? <circle cx={620 + sweep * 1160} cy={610 + 200 * Math.sin(sweep * 9)} r={120} fill={rgba(C.gold, 0.15)} stroke={C.gold} strokeWidth={4} /> : null}
      </Svg>
      <In at="red" d={10} x={620} y={920} w={1160}><T s={26} w={700} c={C.red}>cannot hold of any run in which a Job takes a lock twice</T></In>
      <In at="empty" x={900} y={540} w={600}><T s={52} w={800} c={C.red} center>none found</T></In>
      <In at="fix" x={100} y={250} w={1720}><T s={26} w={700} c={C.green} style={{textAlign: 'right'}}>restated for each execution, and checked against real runs</T></In>
    </Fill>
  );
};

export const S1007: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.green} sub="every set of assumptions names a real execution, or is listed as open">The witness register</H>
      <In at="ledger" x={260} y={320} w={1400} h={600}><div style={{width: '100%', height: '100%', borderRadius: 16, background: '#f1e3bf', padding: 30, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20}}>
        {Array.from({length: 12}, (_, i) => { const open = [3, 7, 10].includes(i); const tagged = S.on('tags', i * 4); return <div key={i} style={{borderRadius: 12, background: '#fff6e0', border: '2px solid #c8b080', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}><span style={{fontSize: 40}}>🔒</span>{tagged ? <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 20, color: '#fff', background: open ? C.amber : '#2f9e5a', borderRadius: 8, padding: '2px 10px'}}>{open ? 'open' : 'witness'}</span> : null}</div>; })}
      </div></In>
      <In at="tags" d={50} x={260} y={940} w={1400}><T s={26} w={700} c={C.dim} center>the build checks the register · three are open</T></In>
    </Fill>
  );
};

export const S1008: React.FC = () => {
  const S = useS();
  const cards = ['a property worded the wrong way round', 'a premise a proof could not do without', 'a bound that does not follow from validation', 'a statement false as first written', 'a Kernel entry\'s cost stated too low', 'the blocking term defined three ways', 'a finding reported open after it was proven'];
  const tear = S.on('dates') ? S.lin('dates', 40) : 0;
  return (
    <Fill>
      <H color="#8a9cff" sub="smaller statements, corrected">The corkboard</H>
      <div style={{position: 'absolute', left: 100, top: 300, width: 1720, height: 640, borderRadius: 16, background: '#5a4030', border: '10px solid #3a2a1e'}} />
      {cards.map((t, i) => <In key={t} at="board" d={i * 9} x={150 + (i % 4) * 410} y={340 + Math.floor(i / 4) * 290} w={370} h={230} from="down"><div style={{width: '100%', height: '100%', background: '#fbf6e8', transform: `rotate(${[-3, 2, -1, 3, -2, 1, -3][i]}deg)`, padding: 22, boxSizing: 'border-box', boxShadow: '0 10px 20px rgba(0,0,0,0.4)', position: 'relative'}}><div style={{position: 'absolute', left: '50%', top: -10, width: 22, height: 22, borderRadius: 11, background: C.red}} /><T s={26} w={700} c="#2a2a2a">{t}</T></div></In>)}
      <In at="dates" x={1380} y={630} w={370} h={230}><div style={{position: 'relative', width: '100%', height: '100%'}}>{Array.from({length: 6}, (_, k) => <div key={k} style={{position: 'absolute', inset: 0, background: '#fff', border: '2px solid #bbb', transform: `translate(${tear * k * 30}px, ${tear * k * -20}px) rotate(${tear * k * 8}deg)`, opacity: 1 - tear * k * 0.12, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={26} w={800} c="#333">wrong dates · 45 files</T></div>)}</div></In>
    </Fill>
  );
};

// ================================================================ 11 Checks that passed for the wrong reason
export const S1101: React.FC = () => {
  const S = useS();
  const amt = S.on('xray') ? S.ease('xray', 30) * (S.on('relabel', 10) ? 1 - S.ease('relabel', 20, 10) : 1) : 0;
  const relab = S.on('relabel');
  const rows = Array.from({length: 40}, (_, i) => ({empty: i % 9 !== 4 && i < 31, i}));
  return (
    <Fill>
      <H color="#e8eefc" sub="every step of the verification job becomes a piece of evidence">A pass that never ran</H>
      <Fx x={160} y={310} w={1600} h={620} effects={amt > 0.01 ? [thermalVision({amount: amt})] : []}>
        <div style={{position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, padding: 10, background: C.bg}}>
          {rows.map(({empty, i}) => <div key={i} style={{height: 64, borderRadius: 10, background: empty ? '#0a0d18' : C.panel2, border: `2px solid ${C.line}`, padding: '8px 12px', boxSizing: 'border-box'}}>
            <T s={20} w={800} c={relab && empty ? C.amber : C.green}>{relab && empty ? 'inconclusive' : 'PASS'}</T>
            {!empty ? [0, 1].map(k => <div key={k} style={{marginTop: 5, height: 9, width: `${60 + k * 12}%`, borderRadius: 6, background: '#fff3c8'}} />) : null}
          </div>)}
        </div>
      </Fx>
      <In at="xray" d={30} x={160} y={950} w={1600}><T s={26} w={700} c={C.dim} center>31 passes with nothing inside them · the day-one mistake, in a bigger form</T></In>
    </Fill>
  );
};

export const S1102: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color="#e8eefc" sub="code that is assumed rather than proven">The gate on trusted code</H>
      <In at="keys" x={160} y={340} w={700} h={500}><Card color="#e8eefc" pad={28}><T s={28} w={800}>register entries</T>{['cell_with_own', 'mmio_write', '"" (empty name)', 'debugger_attached'].map((t, i) => <div key={t} style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 16}}><span style={{fontSize: 34}}>🔑</span><T s={28} mono c={i === 2 ? C.red : C.text}>{t}</T></div>)}</Card></In>
      <In at="keys" d={20} x={960} y={360} w={820}><T s={30} w={700} c={C.red}>an empty name covered every construct of its kind</T></In>
      <In at="count" x={960} y={500} w={820} h={300}><Card color={C.amber} pad={28}><T s={28} w={700} c={C.dim}>tightened, it found trusted constructs in no entry</T><T s={140} w={800} mono c={C.amber}><Count at="count" to={69} dur={30} /></T></Card></In>
    </Fill>
  );
};

export const S1103: React.FC = () => {
  const S = useS();
  const fixed = S.on('mark');
  return (
    <Fill>
      <H color="#c3a6ff" sub="how a mutant was counted as caught">Any fall counted as a kill</H>
      <In at="trip" x={160} y={380} w={600} h={380}><Card color={C.red} pad={26}><Bug s={90} /><T s={30} w={800} style={{marginTop: 20}}>a mutant</T><T s={26} w={600} c={C.red}>trips at the door: it does not compile</T></Card></In>
      <In at="trip" d={14} x={900} y={380} w={860} h={380}><Card color="#c3a6ff" pad={26}><T s={30} w={800}>the judge's board</T><T s={80} w={800} mono c={fixed ? C.dim : C.red} style={{marginTop: 20, textDecoration: fixed ? 'line-through' : undefined}}>killed +1</T>{fixed ? <T s={30} w={800} c={C.green} style={{marginTop: 10}}>waits for the prover's own refusal mark</T> : null}</Card></In>
    </Fill>
  );
};

export const S1104: React.FC = () => {
  const S = useS();
  const z = interpolate(S.f, [S.at('zoom'), S.at('zoom') + 30], [1, 1.9], {...CL, easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'} as any);
  return (
    <Fill style={{overflow: 'hidden'}}>
      <H color={C.violet} sub="the build does not fail on an unfinished proof">Counting the word sorry</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 600px', transform: `scale(${z})`}}>
        <In at="strings" x={300} y={470} w={600} h={180}><Card color={C.gold} pad={24}><T s={22} w={700} c={C.dim}>the job searched for</T><T s={70} mono w={700}>'sorry'</T></Card></In>
        <In at="strings" d={10} x={1020} y={470} w={600} h={180}><Card color={C.violet} pad={24}><T s={22} w={700} c={C.dim}>Lean prints</T><T s={70} mono w={700}>`sorry`</T></Card></In>
      </div>
    </Fill>
  );
};

export const S1105: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.amber} sub="pause and try">What did the gate report?</H>
      <In at="q" x={160} y={360} w={600} h={300}><Card color={C.violet} pad={26}><T s={26} w={700} c={C.dim}>unfinished proofs counted</T><T s={150} w={800} mono c={S.on('ans') ? C.red : C.text}>{S.on('ans') ? 0 : '?'}</T></Card></In>
      <In at="q" d={6} x={1000} y={340} w={700} h={420}><Card color={C.slate} pad={24}>{['Sched/Select.lean', 'Sched/Deadline.lean', 'Sched/Late.lean', 'Hw/Model.lean', 'Tools/LinkFlow.lean'].map((f, i) => <div key={f} style={{marginTop: 12, padding: '6px 12px', borderRadius: 8, background: i === 2 && S.on('ans') ? rgba(C.red, 0.25 + 0.15 * Math.sin(S.f / 5)) : 'transparent'}}><T s={28} mono c={i === 2 && S.on('ans') ? C.red : C.text}>{f}{i === 2 && S.on('ans') ? '   ← sorry' : ''}</T></div>)}</Card></In>
      <Ring x={460} y={830} r={60} />
      <Cap at="fix" d={6} y={880}>Zero, every time. Now both spellings are counted.</Cap>
    </Fill>
  );
};

export const S1106: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color="#c3a6ff" sub="the job and its harnesses">Four smaller ones</H>
      <In at="crates" x={100} y={320} w={840} h={290}><Card color="#c3a6ff" pad={24}><T s={28} w={800}>copied per mutant</T><div style={{display: 'flex', gap: 10, marginTop: 20}}>{Array.from({length: 7}, (_, i) => <div key={i} style={{width: 80, height: 80, borderRadius: 8, background: '#8a6a3a', opacity: S.on('crates', i * 4) ? 1 : 0.15}} />)}</div><T s={36} w={800} mono style={{marginTop: 14}}>7.2 GB</T></Card></In>
      <In at="frac" x={980} y={320} w={840} h={290}><Card color="#c3a6ff" pad={24}><T s={28} w={800}>a heading's step count</T><T s={110} w={800} mono c={C.red}><Count at="frac" from={26} to={31} dur={30} sep={false} />/26</T></Card></In>
      <In at="lock" x={100} y={640} w={840} h={290}><Card color="#c3a6ff" pad={24}><T s={28} w={800}>a lock held across the whole program</T><div style={{position: 'relative', marginTop: 30, height: 70, borderRadius: 10, background: rgba(C.blue, 0.4), border: `6px solid ${C.gold}`}}><span style={{position: 'absolute', right: -20, top: -30, fontSize: 50}}>🔒</span></div><T s={24} w={600} c={C.dim} style={{marginTop: 14}}>the model checker explored almost nothing</T></Card></In>
      <In at="fold" x={980} y={640} w={840} h={290}><Card color="#c3a6ff" pad={24}><T s={28} w={800}>a mutation looking for a function</T><div style={{marginTop: 24, height: 70, borderRadius: 35, border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 24px'}}><T s={28} mono c={C.dim}>🔍 timer_core</T></div><T s={24} w={700} c={C.red} style={{marginTop: 14}}>0 results: the compiler had folded it away</T></Card></In>
    </Fill>
  );
};

export const S1107: React.FC = () => {
  const S = useS();
  const tog = S.on('toggle') ? Math.floor((S.f - S.at('toggle')) / 15) % 2 : 0;
  const morph = S.on('morph') ? S.ease('morph', 30) : 0;
  const acct = Math.round(77984 + (44066 - 77984) * morph);
  const g = S.on('gauge') ? S.ease('gauge', 30) : 0;
  const rejudge = S.on('gauge', 70) ? S.ease('gauge', 30, 70) : 0;
  const pct = 12 - (12 - 7.6) * rejudge;
  return (
    <Fill>
      <H color={C.slate} sub="the rig's cycle test">Where the linker put one loop</H>
      <In at="grid" x={100} y={320} w={760} h={330}><div style={{position: 'relative', width: '100%', height: '100%', display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 4}}>{Array.from({length: 32}, (_, i) => <div key={i} style={{borderRadius: 4, background: '#151b30', border: `1px solid ${C.line}`}} />)}
        <div style={{position: 'absolute', left: tog ? 285 : 190, top: 84, width: 200, height: 76, borderRadius: 8, background: rgba(C.gold, 0.6), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} w={800} c={C.bg}>the loop</T></div>
        <div style={{position: 'absolute', left: 378, top: -10, width: 4, height: 350, background: C.red}} /></div></In>
      <In at="toggle" x={100} y={670} w={760}><T s={44} w={800} mono c={tog ? C.red : C.green}>{tog ? '10.6' : '5.5'} cycles / iteration</T></In>
      <In at="morph" x={940} y={320} w={880} h={200}><Card color={C.slate} pad={22}><T s={24} w={700} c={C.dim}>a Task's account · code diff: <span style={{color: C.text}}>(empty)</span></T><T s={80} w={800} mono>{acct.toLocaleString('en-US')}</T></Card></In>
      <In at="gauge" x={940} y={560} w={880} h={300}><Card color={C.amber} pad={22}><T s={24} w={700} c={C.dim}>excess over the measured account</T>
        <div style={{position: 'relative', marginTop: 40, height: 40, borderRadius: 20, background: C.line}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(pct / 15) * 100 * g}%`, borderRadius: 20, background: pct > 10 ? C.red : C.green}} /><div style={{position: 'absolute', left: `${(10 / 15) * 100}%`, top: -18, width: 6, height: 76, background: C.text}} /><span style={{position: 'absolute', left: `${(10 / 15) * 100}%`, top: -60, fontSize: 30}}>🔒</span></div>
        <T s={44} w={800} mono c={pct > 10 ? C.red : C.green} style={{marginTop: 26}}>{pct.toFixed(pct > 10 ? 0 : 2)}% · limit 10%</T></Card></In>
      <In at="lock" x={100} y={900} w={1720}><T s={30} w={700} c={C.dim} center>the method changed, not the limit</T></In>
    </Fill>
  );
};

export const S1108: React.FC = () => {
  const S = useS();
  const fail = new Set([0, 2, 3, 5, 7, 9, 11, 12, 14, 17, 19]);
  return (
    <Fill>
      <H color={C.slate} sub="after the interface change that hid Resource cells">Lookups by old names</H>
      <FixArrow x1={540} y1={330} x2={1380} y2={330} a="API change" b="rig scripts" at="dir" bend={-30} />
      <In at="dir" x={160} y={420} w={760} h={420}><Card color={C.slate} pad={24}><T s={28} w={800}>three scripts look up</T>{['TICK_COUNT', 'PACE_LOG', 'SENSE_COUNT'].map((n, i) => <div key={n} style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 20}}><T s={30} mono>{n}</T><T s={28} w={800} c={S.on('blank', i * 6) ? C.red : C.dim}>→ {S.on('blank', i * 6) ? '(null)' : '…'}</T></div>)}</Card></In>
      <In at="board" x={1000} y={420} w={760} h={420}><Card color={C.red} pad={24}><T s={28} w={800}>20 rig steps</T><div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginTop: 20}}>{Array.from({length: 20}, (_, i) => <div key={i} style={{height: 60, borderRadius: 8, background: fail.has(i) && S.on('board', i) ? C.red : rgba(C.green, 0.5)}} />)}</div><T s={26} w={700} c={C.red} style={{marginTop: 16}}>11 failed</T></Card></In>
      <In at="board" d={30} x={160} y={880} w={1600}><Chip color={C.amber} size={26} solid>nothing ties the scripts' names to the Generator's yet</Chip></In>
    </Fill>
  );
};

export const S1109: React.FC = () => {
  const S = useS();
  const items = ['a late Job before the first wrap', 'paint on a running core', '512 stale events', 'a symbolic bound accepted', 'instrumentation the safe state broke', 'a utilisation that only seemed to jump'];
  const lit = Math.min(5, S.on('last') ? 5 : S.on('arrow') ? 4 : Math.floor(interpolate(S.f, [S.at('lamp'), S.at('arrow')], [0, 4], CL)));
  return (
    <Fill>
      <H color={C.slate} sub="judges that accepted too much, or judged the wrong thing">Six exhibits</H>
      {items.map((t, i) => { const on = i === lit; return (
        <React.Fragment key={t}>
          {on ? <div style={{position: 'absolute', left: 140 + i * 280 - 30, top: 290, width: 300, height: 640, background: `linear-gradient(180deg, ${rgba(C.gold, 0.3)}, transparent)`, clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)'}} /> : null}
          <In at="lamp" d={i * 3} x={140 + i * 280} y={600} w={250} h={300}><div style={{width: '100%', height: '100%', borderRadius: 14, background: on ? rgba(C.gold, 0.15) : C.panel2, border: `3px solid ${on ? C.gold : C.line}`, padding: 18, boxSizing: 'border-box', opacity: on ? 1 : 0.55, display: 'flex', alignItems: 'flex-end'}}><T s={26} w={700}>{t}</T></div></In>
        </React.Fragment>); })}
      {S.on('arrow') ? <In at="arrow" x={1260} y={430} w={300}><Chip color={C.red} size={24}>← the corrected safe state</Chip></In> : null}
    </Fill>
  );
};
