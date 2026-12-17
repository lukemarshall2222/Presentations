// Chapters 4 (second half) and 5: the answer and level three, your own strategies, forward propagation, close.
import React from 'react';
import {C, FONT, MONO, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {Illus, Code, GoalChip, W, Lb, lerp, clamp01, MiniRings, Panel, Card2, lineMid, RingsSvg, RING_NAMES} from './_shared';
import {PAUSE_S44} from '../model';

// ---------------------------------------------------------------- S0405 Answer, and level three
const L3A = `start:
c Z3,4.8.4, 1 1000
c Eprover,2.0, 1 1000
c Spass,3.7, 1 1000
c Alt-Ergo,2.3.0, 1 1000
c CVC4,1.7, 1 1000
t split_vc start
c Z3,4.8.4, 5 2000 | Eprover,2.0, 5 2000 |
  Spass,3.7, 5 2000 | Alt-Ergo,2.3.0, 5 2000 |
  CVC4,1.7, 5 2000`;
const L3B = `t introduce_premises afterintro
afterintro:
t inline_goal afterinline
g trylongertime
afterinline:
t split_all_full start
trylongertime:
c Z3,4.8.4, 30 4000 | Eprover,2.0, 30 4000 |
  Spass,3.7, 30 4000 | Alt-Ergo,2.3.0, 30 4000 |
  CVC4,1.7, 30 4000`;
const QS = 26, QW = 830, QAX = 130, QBX = 1030, QY = 262;
const qy = (i: number) => QY + lineMid(i, QS, true);
const STEPS: [string, 'a' | 'b', number[], string][] = [
  ['one', 'a', [1, 2, 3, 4, 5, 6], 'five provers in turn, 1 s each'], ['split', 'a', [7], 'split_vc: each subgoal restarts at start:'], ['five', 'a', [8, 9, 10], 'all five in parallel, 5 s'],
  ['intro', 'b', [1, 2], 'introduce the premises'], ['inline', 'b', [3, 5], 'inline the goal'], ['saf', 'b', [6], 'if inlining worked: split_all_full, and restart'],
  ['long', 'b', [4, 7, 8, 9, 10], 'otherwise: all five in parallel, 30 s'], ['next', 'b', [1, 2], 'success or failure: the next line'],
];
export const S0405: React.FC = () => {
  const S = useS();
  const clear = S.lin('l3', 10);
  const cur = STEPS.reduce((a, s, i) => (S.on(s[0]) ? i : a), -1);
  const st = cur >= 0 ? STEPS[cur] : null;
  const hl = (c: 'a' | 'b') => (st && st[1] === c ? st[2] : []);
  // the green route: down the left margin of each card, as far as the narration has got
  const ya = S.on('five') ? lerp(qy(7), qy(10), S.ease('five', 24)) : S.on('split') ? lerp(qy(6), qy(7), S.ease('split', 12)) : S.on('one') ? lerp(qy(1), qy(6), S.lin('one', 30)) : 0;
  const yb = S.on('long') ? lerp(qy(6), qy(10), S.ease('long', 30)) : S.on('saf') ? lerp(qy(5), qy(6), S.ease('saf', 12)) : S.on('inline') ? lerp(qy(2), qy(5), S.ease('inline', 26)) : S.on('intro') ? lerp(qy(1), qy(2), S.ease('intro', 16)) : 0;
  const tally = (n: number, k: string, c: string[], x0 = 0) => <span style={{display: 'inline-flex', gap: 12, marginLeft: x0}}>{Array.from({length: n}, (_, i) => <span key={i} style={{width: 46, height: 46, borderRadius: 23, background: c[i], opacity: S.lin(k, 6, 6 + i * 8), display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 28}}>{c[i] === W.proved ? '✓' : '?'}</span>)}</span>;
  const U = W.unknown, G = W.proved;
  return (
    <>
      <H color={W.proved}>{clear > 0.5 ? 'Auto level 3' : 'The answer'}</H>
      <MiniRings />
      {clear < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - clear, color: C.text}}>
          <In at="ans" x={100} y={270} from="pop"><div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text}}>prover starts: <span style={{fontFamily: MONO, color: C.gold, fontSize: 96}}>{PAUSE_S44.total}</span></div></In>
          {([['G', 'g', PAUSE_S44.G, tally(3, 'g', [U, U, U]), 'three in turn, none proves it'], ['A', 'a', PAUSE_S44.A, tally(2, 'a', [U, G]), 'Z3 fails, Alt-Ergo succeeds'],
            ['B', 'b', PAUSE_S44.B, <>{tally(3, 'b', [U, U, U])}{tally(3, 'b', [G, U, U], 40)}</>, '3 in turn + 3 in parallel: Z3 wins']] as [string, string, number, React.ReactNode, string][]).map(([n, k, v, t, d], i) => (
            <In key={n} at={k} x={100} y={460 + i * 140} from="left">
              <div style={{display: 'flex', alignItems: 'center', color: C.text}}>
                <span style={{width: 84, height: 84, borderRadius: 42, background: 'radial-gradient(circle at 35% 30%, #ffffff, #cfd8ee 60%, #95a1c2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 42, fontWeight: 800, color: C.bg}}>{n}</span>
                <span style={{width: 110, textAlign: 'center', fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.gold}}>{v}</span>
                <span style={{width: 460, display: 'inline-flex'}}>{t}</span>
                <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.slate}}>{d}</span></div></In>
          ))}
        </div>
      ) : null}
      {clear >= 1 ? (
        <>
          <div style={{position: 'absolute', left: QAX, top: QY, opacity: S.lin('l3', 12, 10), color: C.text}}><Card2 code={L3A} kind="strat" size={QS} w={QW} title="Auto_level_3" tag="example output" hl={hl('a')} /></div>
          <div style={{position: 'absolute', left: QBX, top: QY, opacity: S.lin('l3', 12, 20), color: C.text}}><Card2 code={L3B} kind="strat" size={QS} w={QW - 20} title="… continued" tag="example output" hl={hl('b')} /></div>
          <Svg>
            {ya > 0 ? <><path d={`M${QAX - 26},${qy(1)} L${QAX - 26},${ya}`} stroke={W.proved} strokeWidth={8} strokeLinecap="round" fill="none" /><circle cx={QAX - 26} cy={ya} r={13} fill={W.proved} opacity={yb > 0 ? 0 : 1} /></> : null}
            {yb > 0 ? <><path d={`M${QAX - 26},${qy(10)} L${QAX - 26},${qy(10) + 62} L${QBX - 26},${qy(10) + 62} L${QBX - 26},${yb}`} stroke={W.proved} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.9} /><path d={`M${QBX - 26},${qy(10) + 62} L${QBX - 26},${qy(1)}`} stroke={W.proved} strokeWidth={8} strokeLinecap="round" fill="none" /><circle cx={QBX - 26} cy={yb} r={13} fill={W.proved} /></> : null}
            {/* the return to start:, routed right of the short lines */}
            {S.on('split') ? <g opacity={S.lin('split', 10, 6)}>
              <path d={`M${QAX + 310},${qy(7)} H${QAX + 500} Q${QAX + 520},${qy(7)} ${QAX + 520},${qy(7) - 20} V${qy(1) + 20} Q${QAX + 520},${qy(1)} ${QAX + 500},${qy(1)}`} fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="12 10" />
              <Arrow x1={QAX + 500} y1={qy(1)} x2={QAX + 140} y2={qy(1)} at="split" d={14} color={C.teal} w={5} dash />
            </g> : null}
            {S.on('next') ? <>
              <path d={`M${QBX + 560},${qy(1) - 5} H${QBX + 690} V${qy(2) - 3} H${QBX + 480}`} fill="none" stroke={W.proved} strokeWidth={6} strokeLinejoin="round" opacity={S.lin('next', 10, 4)} />
              <path d={`M${QBX + 560},${qy(1) + 7} H${QBX + 640} V${qy(2) + 4} H${QBX + 480}`} fill="none" stroke={W.unknown} strokeWidth={6} strokeLinejoin="round" opacity={S.lin('next', 10, 22)} />
              <Arrow x1={QBX + 482} y1={qy(2)} x2={QBX + 250} y2={qy(2)} at="next" d={10} color={W.proved} w={8} />
            </> : null}
          </Svg>
          {S.on('saf') ? <div style={{position: 'absolute', left: QBX + 28 + 2 * QS * 0.6 - 5, top: qy(6) - 21, width: 14 * QS * 0.6 + 10, height: 42, borderRadius: 8, border: `4px solid ${W.unknown}`, boxSizing: 'border-box', opacity: S.lin('saf', 8)}} /> : null}
          {st ? <div style={{position: 'absolute', left: 130, top: 850, fontFamily: FONT, fontSize: 42, fontWeight: 700, color: st[0] === 'saf' ? W.unknown : W.proved, whiteSpace: 'nowrap'}}>{st[3]}</div> : <Lb at="l3" d={20} x={130} y={850} s={42} c={W.proved} wt={700}>two more provers: Eprover and Spass, so five</Lb>}
          <Lb at="next" d={44} x={130} y={915} s={34} c={C.slate} wt={600}><span style={{color: W.proved}}>works</span> → <span style={{fontFamily: MONO}}>afterintro:</span> · <span style={{color: W.unknown}}>doesn't</span> → the next line, which is <span style={{fontFamily: MONO}}>afterintro:</span> (same place either way)</Lb>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0406 Your own strategies
const OWN = `start:
c Alt-Ergo,2.6.0, 2 2000
t split_vc start
c Z3,4.13.0, 20 4000`;
export const S0406: React.FC = () => {
  const S = useS();
  const yours = S.lin('yours', 34, 8);
  const ver = yours < 0.45 ? '4.8.4'.slice(0, Math.max(0, Math.round(5 * (1 - yours / 0.45)))) : '<your version>'.slice(0, Math.round(14 * (yours - 0.45) / 0.55));
  const j = S.ease('joins', 30);
  const rows = ['Split VC', 'Auto level 0', 'Auto level 1', 'Auto level 2', 'Auto level 3'];
  const row = (t: React.ReactNode, c = C.text, bg = 'transparent') => <div style={{height: 70, display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: FONT, fontSize: 34, fontWeight: 600, color: c, background: bg, whiteSpace: 'nowrap'}}>{t}</div>;
  const lx = 100, ty = 270;
  return (
    <>
      <H color={W.proved}>Your own strategies</H>
      <MiniRings />
      <In at="list" d={4} x={lx} y={ty} from="left"><Panel title="Strategies" w={560} h={600}>{rows.map(r => <div key={r}>{row(r)}</div>)}</Panel></In>
      <Illus x={lx} y={218} at="list" d={8} t="schematic" />
      <In at="list" d={40} x={760} y={ty}><Card2 code={`c Z3,${ver}, 1 1000`} kind="strat" size={36} w={800} title="built by why3 config" tag="illustration" /></In>
      <Lb at="yours" d={30} x={1580} y={320} w={260} s={30} c={C.gold} wt={700}>your provers, your versions</Lb>
      <In at="write" x={760} y={450}><Card2 code={OWN} kind="strat" size={36} w={800} show={S.lin('write', 70, 6)} title="my quick split" tag="illustration" /></In>
      <Lb at="write" d={30} x={760} y={735} s={30} c={C.slate} wt={600}>goes in your Why3 configuration file</Lb>
      {j > 0 ? <div style={{position: 'absolute', left: lerp(760, lx + 6, j), top: lerp(500, ty + 44 + 5 * 70 + 6, j), width: lerp(400, 546, j), opacity: Math.min(1, j * 3), borderRadius: 10, overflow: 'hidden', color: C.text}}>{row('my quick split', C.bg, C.gold)}</div> : null}
      <In at="ocaml" x={lx + 6} y={ty + 44 + 6 * 70 + 14} from="right">
        <div style={{width: 546, borderRadius: 10, background: '#05080f', border: `2px solid ${C.violet}`, boxSizing: 'border-box', color: C.text}}>{row(<>goal-oriented <span style={{marginLeft: 16, fontSize: 28, color: C.violet}}>OCaml</span></>)}</div></In>
      {S.on('ocaml') ? (
        <Svg>
          <g opacity={S.lin('ocaml', 14, 20)}>
            {[[1290, 830, 1190, 900], [1290, 830, 1390, 900], [1390, 900, 1330, 965], [1390, 900, 1450, 965]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke={C.slate} strokeWidth={4} />)}
            {([[1290, 830, '->'], [1190, 900, 'p'], [1390, 900, '/\\'], [1330, 965, 'q'], [1450, 965, 'r']] as [number, number, string][]).map(([x, y, t]) => <g key={x}><circle cx={x} cy={y} r={30} fill="#1b2444" stroke={C.violet} strokeWidth={4} /><text x={x} y={y + 10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text}>{t}</text></g>)}
            {(() => { const p = S.ease('ocaml', 70, 40), x = lerp(1290, 1390, p), y = lerp(830, 900, p); return <g><circle cx={x} cy={y} r={58} fill={rgba('#bcd4ff', 0.12)} stroke="#c9d6f5" strokeWidth={9} /><line x1={x + 42} y1={y + 42} x2={x + 92} y2={y + 92} stroke="#c9d6f5" strokeWidth={16} strokeLinecap="round" /></g>; })()}
          </g>
        </Svg>
      ) : null}
      <Lb at="ocaml" d={50} x={1540} y={850} w={300} s={30} c={C.violet} wt={700}>looks at the goal's shape, then picks a transformation</Lb>
      <Lb at="ocaml" d={24} x={760} y={870} w={340} s={30} c={C.slate} wt={600}>written in OCaml, on top of Why3's library</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0407 A strategy that writes proofs
const ADD = `use real.RealInfix
use real.Abs
use ufloat.USingle
let ghost addition_errors_basic (a b c : usingle)
  ensures {
    let exact = to_real a +. to_real b +. to_real c in
    let exact_abs = abs (to_real a) +. abs (to_real b) +. abs (to_real c) in
    abs (to_real result -. exact) <=. 2. *. eps *. exact_abs
  }
= a ++. b ++. c`;
export const S0407: React.FC = () => {
  const S = useS();
  const b1 = S.ease('up', 24, 20), b2 = S.ease('up', 28, 90);
  const N: [number, number, string][] = [[1620, 330, '++.'], [1500, 450, '++.'], [1750, 450, 'c'], [1410, 570, 'a'], [1590, 570, 'b']];
  const PT: [string, string][] = [['assert', 'error of result'], ['apply', 'addition lemma'], ['assert', 'error of a ++. b'], ['apply', 'addition lemma']];
  return (
    <>
      <H color={W.proved}>Forward propagation</H>
      <MiniRings />
      <In at="card" d={4} x={80} y={232}><Code code={ADD} size={24} w={1180} tag="example" hl={S.on('card', 170) ? [8] : []} hlColor={C.gold} /></In>
      <Svg>
        <g opacity={S.lin('card', 12, 20)}>
          {[[0, 1], [0, 2], [1, 3], [1, 4]].map(([a, b]) => <line key={a + '-' + b} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={C.line} strokeWidth={5} />)}
          {b1 > 0 ? <rect x={1500 - 76 * b1} y={412} width={152 * b1} height={76} rx={38} fill={rgba(C.gold, 0.32)} stroke={C.gold} strokeWidth={3} /> : null}
          {b2 > 0 ? <rect x={1620 - 140 * b2} y={284} width={280 * b2} height={92} rx={46} fill={rgba(C.gold, 0.32)} stroke={C.gold} strokeWidth={3} /> : null}
          {N.map(([x, y, t], i) => <g key={i}><circle cx={x} cy={y} r={34} fill={i < 2 ? '#24386e' : '#1b2444'} stroke={i < 2 ? C.blue : C.slate} strokeWidth={4} /><text x={x} y={y + 10} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>{t}</text></g>)}
        </g>
      </Svg>
      <Lb at="up" d={34} x={1270} y={436} s={24} c={C.gold} wt={700}>assert</Lb>
      <Lb at="up" d={34} x={1270} y={464} s={24} c={C.gold} wt={700}>apply lemma</Lb>
      <Lb at="up" d={104} x={1300} y={302} s={24} c={C.gold} wt={700}>assert</Lb>
      <Lb at="up" d={104} x={1300} y={330} s={24} c={C.gold} wt={700}>apply lemma</Lb>
      <Lb at="up" d={20} x={1660} y={540} s={24} c={C.gold} it wt={600}>band: error bound</Lb>
      {/* the proof tree it builds */}
      {PT.map(([a, t], i) => (
        <In key={i} at="tree" d={i * 9} x={80 + i * 445} y={684} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
            <div style={{width: 385, boxSizing: 'border-box', border: `3px solid ${S.on('auto', 10 + (3 - i) * 14) ? W.proved : W.unknown}`, borderRadius: 14, background: '#151c36', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 14}}>
              <GoalChip name={a} status={S.on('auto', 10 + (3 - i) * 14) ? 'proved' : 'unknown'} size={24} /><span style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, lineHeight: 1.15}}>{t}</span></div>
            {i < 3 ? <span style={{fontFamily: FONT, fontSize: 34, color: C.dim}}>→</span> : null}</div></In>
      ))}
      {['split_vc', 'select the postcondition', 'forward_propagation'].map((t, i) => (
        <In key={t} at="steps" d={[0, 24, 60][i]} x={[80, 330, 790][i]} y={800} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 14, color: C.text}}><span style={{width: 46, height: 46, borderRadius: 23, background: C.gold, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span>
            <span style={{fontFamily: i === 1 ? FONT : MONO, fontSize: 29, fontWeight: 700}}>{t}</span></div></In>
      ))}
      <Lb at="nobound" x={1240} y={805} s={29} c={C.teal} wt={700}>no bound? it proposes one it can prove</Lb>
      <In at="lemmas" x={80} y={890} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontSize: 30, color: C.slate, fontWeight: 600}}>lemmas for:
          {['+', '−', '×', 'negation', 'log', 'exp', 'iterated sum'].map((t, i) => <span key={t} style={{fontSize: 30, fontWeight: 700, color: C.text, border: `2px solid ${C.line}`, background: '#1b2444', borderRadius: 12, padding: '6px 20px', opacity: S.lin('lemmas', 6, 14 + i * 18)}}>{t}</span>)}</div></In>
    </>
  );
};

// ---------------------------------------------------------------- S0501 The record, kept
export const S0501: React.FC = () => {
  const S = useS();
  const k = ['r1', 'r2', 'r3', 'r4'];
  const w = k.map(c => S.ease(c, 20));
  const lit = k.map(c => S.on(c) ? 1 - 0.75 * S.lin(c, 30, 20) : 0);
  const pos: [number, number][] = [[330, 330], [1590, 330], [330, 690], [1590, 690]];
  const cap = ['which prover, version, limits, result', 'every night; smoke checked', 'read it, edit it, from scripts', 'what gets tried first'];
  const anchor: [number, number][] = [[900, 440], [1050, 400], [790, 620], [1190, 620]];
  const art = [
    <g key="a"><rect x={-95} y={-60} width={110} height={120} rx={5} fill="#efe6d2" />{[-30, -8, 14, 36].map(y => <line key={y} x1={-78} y1={y} x2={-4} y2={y} stroke="#5a4a30" strokeWidth={5} />)}<rect x={30} y={-28} width={110} height={54} rx={12} fill="#16301f" stroke={W.proved} strokeWidth={4} /><text x={85} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={W.proved}>goal</text></g>,
    <g key="b"><rect x={-150} y={-60} width={300} height={120} rx={8} fill="#efe8d6" /><path d="M-138,14 L40,14 L54,-44 L66,38 L78,14 L138,14" fill="none" stroke="#a3271f" strokeWidth={6} strokeLinejoin="round" /></g>,
    <g key="c" transform="rotate(-14)"><path d="M-40,-26 L110,-26 Q150,-20 160,14 L160,18 L-40,18 Z" fill="#c6d0e4" stroke="#5d6884" strokeWidth={4} /><rect x={-160} y={-32} width={140} height={58} rx={28} fill="#8c2f33" stroke="#5b1a1e" strokeWidth={5} /></g>,
    <g key="d"><circle cx={0} cy={32} r={16} fill="#c9d0e2" stroke="#59627e" strokeWidth={4} /><circle cx={-12} cy={-16} r={30} fill="#dfe6f7" stroke="#8b97b8" strokeWidth={4} /><circle cx={-80} cy={46} r={8} fill="#54628f" /><circle cx={80} cy={46} r={8} fill="#54628f" /><circle cx={-60} cy={-30} r={8} fill="#54628f" /><circle cx={66} cy={-30} r={8} fill="#54628f" /></g>,
  ];
  return (
    <>
      <Svg>
        <RingsSvg cx={960} cy={510} s={1.15} draw={[1, 1, 1, 1]} fill={k.map(() => S.lin('rings', 14))} warm={w} lit={lit} label={k.map(() => S.lin('rings', 14, 8))} uid="close" />
        {pos.map(([x, y], i) => S.on(k[i]) ? (
          <g key={i} opacity={w[i]}>
            <line x1={x + (i % 2 ? -190 : 190)} y1={y} x2={anchor[i][0]} y2={anchor[i][1]} stroke={rgba(W.proved, 0.7)} strokeWidth={4} /><circle cx={anchor[i][0]} cy={anchor[i][1]} r={8} fill={W.proved} stroke="#0d2a18" strokeWidth={3} />
            <g transform={`translate(${x} ${y})`}>{art[i]}</g>
          </g>) : null)}
      </Svg>
      {pos.map(([x, y], i) => (
        <In key={i} at={k[i]} d={6} x={x - 250} y={y + 76} w={500} from="fade"><div style={{textAlign: 'center', fontFamily: FONT, color: C.text}}>
          <div style={{fontSize: 38, fontWeight: 800, color: W.proved}}>{RING_NAMES[i]}</div><div style={{fontSize: 29, fontWeight: 600, color: C.slate}}>{cap[i]}</div></div></In>
      ))}
      <In at="line" x={0} y={900} w={1920} from="up"><div style={{textAlign: 'center', fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.text}}>Keep the record. Replay it. Let a strategy click.</div></In>
    </>
  );
};
