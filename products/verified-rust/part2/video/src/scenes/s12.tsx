// Scenes for section 12: Summing a Vec
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, M, MONO, rgba, useS, H, Svg} from '../kit';
import {CodeCard, Contract, Term, Ln, paintRust} from '../verus';
import {Fx, Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, Dots, MBox} from '../motifs';

const SUM_LINES: Ln[] = [
  {t: 'spec fn sum(s: Seq<u32>) -> int', m: 's', at: '7.3s'},
  {t: '    decreases s.len(),', m: 's', at: '7.3s'},
  {t: '{', m: 's', at: '7.3s'},
  {t: '    if s.len() == 0 { 0 } else { sum(s.drop_last()) + s.last() }', m: 's', at: '7.3s'},
  {t: '}', m: 's', at: '7.3s'},
  {t: '', m: '', at: '14.1s'},
  {t: 'proof fn sum_bound(s: Seq<u32>)', m: 'p', at: '14.1s'},
  {t: '    ensures', m: 's', at: '14.1s'},
  {t: '        0 <= sum(s) <= s.len() * u32::MAX,', m: 's', at: '14.1s'},
  {t: '    decreases s.len(),', m: 's', at: '14.1s'},
  {t: '{', m: 'p', at: '14.1s'},
  {t: '    if s.len() > 0 {', m: 'p', at: '14.1s'},
  {t: '        sum_bound(s.drop_last());', m: 'p', at: '14.1s'},
  {t: '    }', m: 'p', at: '14.1s'},
  {t: '}', m: 'p', at: '14.1s'},
];
const CELLS = [7, 2, 9, 4, 1, 3];

/** Animation S12-1: three earlier pieces turn into sum, sum_bound and vec_sum's contract. */
export const F34: React.FC = () => {
  const S = useS();
  const CX = 1120, CY = 520, CW = 96;
  const pieces = S.lin('4.2s', 12);
  const dotsO = pieces * (1 - S.lin('7.3s', 14));
  const cellsO = S.lin('7.6s', 12);
  const peel = S.on('13.0s') ? Math.sin(Math.PI * S.ease('13.0s', 24)) : 0;
  const monoO = pieces * (1 - S.lin('14.1s', 10));
  const loopO = pieces * (1 - S.lin('21.2s', 10));
  const vec = S.on('s4') ? S.ease('s4', 16) : 0;
  const take = S.on('30.0s') ? Math.min(6, 3 + Math.floor((S.f - S.at('30.0s')) / 30)) : 0;
  const total = CELLS.slice(0, take).reduce((a, b) => a + b, 0);
  return (
    <>
      <H color={C.teal}>Same journey, new data</H>
      <CodeCard x={100} y={250} w={880} s={20} gut lines={SUM_LINES} hl={[{at: '13.0s', a: 4, b: 4, c: C.gold, until: '14.1s'}, {at: '17.2s', a: 9, b: 9, c: C.gold, until: 's3'}]} />
      {/* the three earlier pieces */}
      <Svg>{dotsO > 0.01 ? <Dots cx={1130} y={262} n={4} r={9} gap={24} o={dotsO} /> : null}</Svg>
      {monoO > 0.01 ? <MBox x={1240} y={262} o={monoO} c={C.teal} s={22} t="triangle_is_monotonic" /> : null}
      {loopO > 0.01 ? <MBox x={1590} y={262} o={loopO} c={C.blue} s={22} t="loop_triangle" /> : null}
      {S.on('14.1s') && !S.on('s3') ? <MBox x={1240} y={262} o={S.lin('14.1s', 10) * (1 - S.lin('s3', 10))} c={C.teal} s={22} t="sum_bound" /> : null}
      {/* the cells */}
      {cellsO > 0 ? CELLS.map((v, i) => {
        const last = i === CELLS.length - 1;
        const lit = take > i && S.on('30.0s');
        return (
          <div key={i} style={{position: 'absolute', left: CX + i * CW + (last ? peel * 60 : 0), top: CY - (last ? peel * 60 : 0) - lerp(0, 120, vec) + lerp(0, 0, vec), width: CW, height: 70, boxSizing: 'border-box', border: `2px solid ${vec > 0.5 ? C.blue : C.violet}`, background: lit ? rgba(C.green, 0.3) : rgba(vec > 0.5 ? C.blue : C.violet, 0.16), opacity: cellsO * lerp(1, 1, vec), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(28, C.text, 700)}}>{v}</div>
        );
      }) : null}
      {vec > 0 ? CELLS.map((v, i) => (
        <div key={'s' + i} style={{position: 'absolute', left: CX + i * CW, top: CY + 30, width: CW, height: 60, boxSizing: 'border-box', borderRadius: 4, background: take > i && S.on('30.0s') ? rgba(C.green, 0.35) : rgba(C.violet, 0.3), border: `2px solid ${rgba(C.violet, 0.8)}`, transform: 'skewX(-24deg)', opacity: vec, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.text, 700)}}><span style={{display: 'inline-block', transform: 'skewX(24deg)', color: C.text}}>{v}</span></div>
      )) : null}
      {vec > 0 ? <Abs x={CX - 130} y={CY - 104} o={vec}><span style={mono(26, C.blue, 700)}>v</span></Abs> : null}
      {vec > 0 ? <Abs x={CX - 130} y={CY + 44} o={vec}><span style={mono(26, C.violet, 700)}>v@</span></Abs> : null}
      {S.on('30.0s') ? <Abs x={CX} y={CY + 106} o={S.lin('30.0s', 10)}><span style={mono(26, C.green, 700)}>v@.take(i)</span><span style={mono(26, C.text, 600)}>   total = {total}</span></Abs> : null}
      {S.on('7.6s') && !S.on('s4') ? <Abs x={CX} y={CY + 84} o={cellsO * (1 - S.lin('s4', 8))}><span style={mono(24, C.dim, 600)}>s</span></Abs> : null}
      {S.on('13.0s') && !S.on('s2') ? <Abs x={CX} y={CY + 120} o={S.lin('13.0s', 10) * (1 - S.lin('s2', 8))}><span style={mono(26, C.gold, 700)}>sum(s.drop_last()) + s.last()</span></Abs> : null}
      {/* the ceiling */}
      {S.on('17.2s') && !S.on('s4') ? (
        <>
          <div style={{position: 'absolute', left: CX - 20, top: CY - 70, width: 6 * CW + 40, height: 4, background: C.gold, opacity: S.lin('17.2s', 10) * (1 - S.lin('s4', 8)), transform: `translateY(${-30 * (1 - S.ease('17.2s', 16))}px)`}} />
          <Abs x={CX} y={CY - 118} o={S.lin('17.2s', 10) * (1 - S.lin('s4', 8))}><span style={mono(26, C.gold, 700)}>s.len() * u32::MAX</span></Abs>
        </>
      ) : null}
      {/* vec_sum's contract */}
      <Contract x={1080} y={700} w={760} s={22} at="21.2s" sig="fn vec_sum(v: &Vec<u32>) -> (total: u64)"
        req={[{t: 'v.len() <= 1_000_000', hl: '22.6s'}]} ens={[{t: 'total == sum(v@)'}]} />
      {S.on('24.3s') ? <div style={{position: 'absolute', left: 1080 + 3 + 22 * 0.6 + 37 * 22 * 0.85 * 0.6 - 4, top: 700 + 4, width: 3 * 22 * 0.85 * 0.6 + 8, height: 30, borderRadius: 6, border: `3px solid ${C.gold}`, opacity: S.lin('24.3s', 8)}} /> : null}
      <Illus x={1640} y={336} t="for example" at="7.6s" />
      {void cl01}
    </>
  );
};

// ---------------------------------------------------------------- S12-2
const LOOP: {t: string; m: 'e' | 's' | 'p'}[] = [
  {t: 'fn vec_sum(v: &Vec<u32>) -> (total: u64)', m: 'e'},
  {t: '    ensures total == sum(v@),', m: 's'},
  {t: '    let mut total: u64 = 0;', m: 'e'},
  {t: '    let mut i: usize = 0;', m: 'e'},
  {t: '    while i < v.len()', m: 'e'},
  {t: '        invariant', m: 's'},
  {t: '            i <= v.len() <= 1_000_000,', m: 's'},
  {t: '            total == sum(v@.take(i as int)),', m: 's'},
  {t: '        decreases v.len() - i,', m: 's'},
  {t: '        proof {', m: 'p'},
  {t: '            sum_bound(v@.take(i as int));', m: 'p'},
  {t: '            assert(v@.take(i + 1).drop_last() =~= v@.take(i as int));', m: 'p'},
  {t: '        }', m: 'p'},
  {t: '        total = total + v[i] as u64;', m: 'e'},
  {t: '        i = i + 1;', m: 'e'},
  {t: '    assert(v@.take(i as int) =~= v@);', m: 'p'},
  {t: '    total', m: 'e'},
];
const GHOST = [10, 11, 15];
const MC: Record<string, string> = {e: M.ex, s: M.sp, p: M.pf};

/** Animation S12-2: the loop as a tower of blocks; each ghost block slides out and the block it propped cracks. */
export const F35: React.FC = () => {
  const S = useS();
  const X = 100, Y = 236, BH = 40, s = 20;
  const outs: [number, string, string, number, string][] = [ // ghost line, out at, back at, cracked line, crack at
    [10, 's1', '10.6s', 13, '8.2s'],
    [11, '12.2s', '21.6s', 7, '15.0s'],
    [15, '23.0s', '28.9s', 1, '24.6s'],
  ];
  const glow = S.on('2.5s') && !S.on('s1') ? S.lin('2.5s', 8) : 0;
  const pre = S.on('17.8s') && !S.on('s3');
  const preO = pre ? S.lin('17.8s', 8) * (1 - S.lin('21.8s', 8)) : 0;
  const dropC = S.ease('19.2s', 14);
  const match = S.on('21.0s');
  return (
    <>
      <H color={C.teal}>Every ghost line has a job</H>
      {LOOP.map((l, i) => {
        const o = outs.find(q => q[0] === i);
        const slid = o ? (S.on(o[1]) ? S.ease(o[1], 14) * (1 - S.ease(o[2], 14)) : 0) : 0;
        const cr = outs.find(q => q[3] === i);
        const crack = cr && S.on(cr[4]) && !S.on(outs[outs.indexOf(cr)][2]) ? S.lin(cr[4], 8) : 0;
        const ghost = GHOST.includes(i);
        const c = MC[l.m];
        return (
          <div key={i} style={{position: 'absolute', left: X + slid * 900, top: Y + i * (BH + 2), width: 880, height: BH, boxSizing: 'border-box', borderRadius: 6, background: crack ? rgba(C.red, 0.18 * crack) : '#14171e', border: `2px solid ${crack ? C.red : ghost ? rgba(C.teal, 0.6 + 0.4 * glow) : C.line}`, boxShadow: ghost && glow ? `0 0 ${18 * glow}px ${rgba(C.teal, 0.8)}` : undefined, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 6, top: 6, width: 6, height: BH - 16, borderRadius: 3, background: c}} />
            <div style={{position: 'absolute', left: 24, top: 0, lineHeight: `${BH - 4}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>{paintRust(l.t, i)}</div>
            {crack ? <svg style={{position: 'absolute', left: 560, top: 0}} width={120} height={BH}><path d="M0,4 L24,30 L48,8 L72,32 L96,6 L120,28" fill="none" stroke={C.red} strokeWidth={3} opacity={crack} /></svg> : null}
          </div>
        );
      })}
      {/* the prefix picture */}
      {preO > 0 ? (
        <>
          <Abs x={1100} y={330} o={preO}><span style={mono(26, C.violet, 700)}>v@.take(i + 1)</span><span style={mono(24, C.dim, 600)}>{S.on('19.2s') ? '.drop_last()' : ''}</span></Abs>
          {[7, 2, 9, 4].map((v, k) => <div key={k} style={{position: 'absolute', left: 1100 + k * 90 + (k === 3 ? dropC * 30 : 0), top: 380 + (k === 3 ? dropC * 80 : 0), width: 86, height: 60, boxSizing: 'border-box', border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.16), opacity: preO * (k === 3 ? 1 - dropC * 0.7 : 1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.text, 700)}}>{v}</div>)}
          <Abs x={1100} y={540} o={preO}><span style={mono(26, match ? C.green : C.violet, 700)}>v@.take(i)</span>{match ? <span style={mono(26, C.green, 700)}>  =~=  ✓</span> : null}</Abs>
          {[7, 2, 9].map((v, k) => <div key={'b' + k} style={{position: 'absolute', left: 1100 + k * 90, top: 590, width: 86, height: 60, boxSizing: 'border-box', border: `2px solid ${match ? C.green : C.violet}`, background: rgba(match ? C.green : C.violet, 0.16), opacity: preO, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.text, 700)}}>{v}</div>)}
          <Abs x={1400} y={604} o={preO}><span style={txt(24, 600, C.dim)}>i = 3, for example</span></Abs>
        </>
      ) : null}
      {S.on('28.3s') && !S.on('s4') ? (
        <>
          <Abs x={1100} y={330} o={S.lin('28.3s', 8) * (1 - S.lin('s4', 8))}><span style={mono(26, C.text, 700)}>after the loop: i == v.len()</span></Abs>
          {[7, 2, 9, 4, 1, 3].map((v, k) => <div key={'w' + k} style={{position: 'absolute', left: 1100 + k * 90, top: 400, width: 86, height: 60, boxSizing: 'border-box', border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.16), opacity: S.lin('28.3s', 8) * (1 - S.lin('s4', 8)), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.text, 700)}}>{v}</div>)}
          <div style={{position: 'absolute', left: 1100, top: 476, width: 6 * 90 - 4, height: 14, borderBottom: `4px solid ${C.gold}`, borderLeft: `4px solid ${C.gold}`, borderRight: `4px solid ${C.gold}`, opacity: S.lin('28.3s', 8) * (1 - S.lin('s4', 8))}} />
          <Abs x={1100} y={510} o={S.lin('28.3s', 8) * (1 - S.lin('s4', 8))}><span style={mono(26, C.gold, 700)}>v@.take(i as int) =~= v@</span></Abs>
        </>
      ) : null}
      <Illus x={1560} y={250} t="illustration" at="3.4s" />
      <Strip x={1060} w={800} items={[
        {at: '8.2s', until: '10.6s', err: 'possible arithmetic underflow/overflow', src: '        total = total + v[i] as u64;', caret: [16, 19]},
        {at: '15.0s', until: '21.6s', err: 'invariant not satisfied at end of loop body', src: '            total == sum(v@.take(i as int)),', caret: [12, 31]},
        {at: '24.6s', until: '28.9s', err: 'postcondition not satisfied', src: '    ensures total == sum(v@),', caret: [12, 16], label: 'failed this postcondition'},
        {at: '31.0s', results: [5, 0]},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S12-3
const SHIP: {t: string; m: 'e' | 's' | 'p'}[] = [
  {t: 'fn vec_sum(v: &Vec<u32>) -> (total: u64)', m: 'e'},
  {t: '    requires v.len() <= 1_000_000,', m: 's'},
  {t: '    ensures total == sum(v@),', m: 's'},
  {t: '{', m: 'e'},
  {t: '    let mut total: u64 = 0;', m: 'e'},
  {t: '    let mut i: usize = 0;', m: 'e'},
  {t: '    while i < v.len()', m: 'e'},
  {t: '        invariant', m: 's'},
  {t: '            i <= v.len() <= 1_000_000,', m: 's'},
  {t: '            total == sum(v@.take(i as int)),', m: 's'},
  {t: '        decreases v.len() - i,', m: 's'},
  {t: '    {', m: 'e'},
  {t: '        proof {', m: 'p'},
  {t: '            sum_bound(v@.take(i as int));', m: 'p'},
  {t: '            assert(v@.take(i + 1).drop_last() =~= v@.take(i as int));', m: 'p'},
  {t: '        }', m: 'p'},
  {t: '        total = total + v[i] as u64;', m: 'e'},
  {t: '        i = i + 1;', m: 'e'},
  {t: '    }', m: 'e'},
  {t: '    assert(v@.take(i as int) =~= v@);', m: 'p'},
  {t: '    total', m: 'e'},
  {t: '}', m: 'e'},
];

/** Animation S12-3: rain washes the ghost lines off; the plain loop runs. */
export const F36: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, s = 20, LH = 29, W = 880, HH = 22 * LH + 24;
  const rainOn = S.on('s1') && !S.on('8.7s');
  const rt = S.on('s1') ? (S.f - S.at('s1')) / 30 : 0;
  const close = S.ease('10.6s', 22);
  let keptIdx = 0;
  const rows = SHIP.map((l, i) => {
    const ghost = l.m !== 'e';
    const t0 = S.at('5.6s') + i * 3;
    const wash = ghost ? cl01((S.f - t0) / 14) : 0;
    const yFull = 12 + i * LH;
    const yTight = 12 + (ghost ? keptIdx : keptIdx++) * LH;
    const y = lerp(yFull, yTight, close);
    if (wash >= 1) return null;
    return (
      <div key={i} style={{position: 'absolute', left: 0, top: y + wash * 40, height: LH, width: W - 4, opacity: 1 - wash, filter: wash > 0 ? `blur(${wash * 3}px)` : undefined, transform: `scaleY(${1 + wash * 1.5})`, transformOrigin: 'top'}}>
        <div style={{position: 'absolute', left: 8, top: 4, width: 5, height: LH - 8, borderRadius: 3, background: MC[l.m]}} />
        <div style={{position: 'absolute', left: 24, top: 0, lineHeight: `${LH}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>{paintRust(l.t, i)}</div>
      </div>
    );
  });
  const chipWash = S.on('3.6s') ? S.lin('3.6s', 24) : 0;
  const big = 8000000007, u32 = 4294967295, SX0 = 1080, SX1 = 1800, VMAX = 9e9;
  const sx = (v: number) => SX0 + (SX1 - SX0) * v / VMAX;
  const scale = S.on('17.6s') ? S.lin('17.6s', 12) * (1 - S.lin('s4', 10)) : 0;
  return (
    <>
      <H color={C.blue}>What ships</H>
      <Fx x={X} y={Y} w={W} h={HH} effects={rainOn ? [rainFall({time: rt, drops: 2500, size: 2.2, speed: 4000, opacity: 0.5, seed: 3, appearance: 'soft-solid', color: '#b9c6e6'})] : []}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: lerp(HH, 11 * LH + 24, close), boxSizing: 'border-box', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`}}>{rows}</div>
      </Fx>
      {chipWash < 1 ? (
        <>
          <MBox x={1080} y={250} o={1 - chipWash} tr={`translateY(${chipWash * 60}px) scaleY(${1 + chipWash})`} c={C.violet} s={24} t="spec fn sum" />
          <MBox x={1340} y={250} o={1 - chipWash} tr={`translateY(${chipWash * 60}px) scaleY(${1 + chipWash})`} c={C.teal} s={24} t="proof fn sum_bound" />
        </>
      ) : null}
      <Term x={1080} y={360} w={760} s={22} at="0.9s" rows={[
        {t: 'verus vec_sum.rs --compile', cmd: true, at: '0.9s'},
        {t: 'verification results:: 5 verified, 0 errors', c: C.green, at: '1.8s'},
        {t: './vec_sum', cmd: true, at: '13.1s'},
        {t: '# pushes 4000000000, 4000000000, 7', c: C.dim, at: '13.5s'},
        {t: '8000000007', c: C.text, at: '16.0s'},
      ]} />
      {scale > 0 ? (
        <Svg>
          <g opacity={scale}>
            <line x1={SX0} y1={720} x2={SX1} y2={720} stroke={C.slate} strokeWidth={4} />
            <line x1={sx(u32)} y1={690} x2={sx(u32)} y2={750} stroke={C.red} strokeWidth={4} />
            <text x={sx(u32)} y={680} textAnchor="middle" fill={C.red} fontFamily={MONO} fontSize={24} fontWeight={700}>u32::MAX</text>
            <text x={sx(u32)} y={780} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24}>4294967295</text>
            <circle cx={sx(big)} cy={720} r={12} fill={C.gold} />
            <text x={sx(big)} y={680} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={24} fontWeight={700}>8000000007</text>
            {S.on('18.6s') ? <path d={`M${SX0},800 V812 H${SX1} V800`} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('18.6s', 8)} /> : null}
            {S.on('18.6s') ? <text x={(SX0 + SX1) / 2} y={846} textAnchor="middle" fill={C.green} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={S.lin('18.6s', 8)}>u64 holds it (and runs off this scale)</text> : null}
          </g>
        </Svg>
      ) : null}
      {S.on('20.4s') ? <Abs x={1080} y={700} w={780} o={S.lin('20.4s', 12)}><span style={txt(32, 700, C.text)}>What ships is the loop you'd have written anyway.</span></Abs> : null}
      {S.on('23.2s') ? <Abs x={1080} y={800} w={780} o={S.lin('23.2s', 12)}><span style={txt(32, 700, C.teal)}>What doesn't ship is the reason it's right.</span></Abs> : null}
      <Illus x={1560} y={940} t="illustration" at="s1" />
    </>
  );
};
