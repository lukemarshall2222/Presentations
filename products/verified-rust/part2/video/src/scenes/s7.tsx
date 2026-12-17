// Scenes for section 7: Early exits, for loops, iterators
import React from 'react';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, MONO, FONT, rgba, useS, H, Svg} from '../kit';
import {CodeCard, Ln} from '../verus';
import {Fx, Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, Track, trackPt, Car, Flag, MBox, colX, lineY} from '../motifs';

const S22 = 22;

/** Animation S7-1: a side gate in the track for break; the checkpoint splits; a second flag on the road out. */
export const F21: React.FC = () => {
  const S = useS();
  const X = 100, Y = 236;
  const plain = S.on('27.5s');
  const lines: Ln[] = [
    {t: 'while idx < n', m: 'e'},
    {t: '    invariant_except_break', m: 's', out: '27.5s'},
    {t: '    invariant', m: 's', at: '27.5s', c: C.red},
    {t: '        idx <= n,', m: 's'},
    {t: '        sum == triangle(idx as nat),', m: 's'},
    {t: '    ensures', m: 's'},
    {t: '        sum == triangle(n as nat)', m: 's'},
    {t: '            || (sum == 0xffff_ffff', m: 's'},
    {t: '            && triangle(n as nat) > u32::MAX),', m: 's'},
    {t: '    decreases n - idx,', m: 's'},
    {t: '{', m: 'e'},
    {t: '    idx = idx + 1;', m: 'e'},
    {t: '    if sum as u64 + idx as u64 > u32::MAX as u64 {', m: 'e'},
    {t: '        proof {', m: 'p'},
    {t: '            triangle_is_monotonic(idx as nat, n as nat);', m: 'p'},
    {t: '        }', m: 'p'},
    {t: '        sum = 0xffff_ffff;', m: 'e'},
    {t: '        break;', m: 'e'},
    {t: '    }', m: 'e'},
    {t: '    sum = sum + idx;', m: 'e'},
    {t: '}', m: 'e'},
  ];
  // visible line index (1-based) after the swap: lines 2/3 share one slot
  const cx = 1340, cy = 420, rx = 270, ry = 100;
  const trk = S.lin('s1', 12);
  const gate = S.ease('11.8s', 14);
  const [gx, gy] = trackPt(cx, cy, rx, ry, 0.36);
  const car = S.on('s1') ? (S.on('11.8s') ? 1 : 0) : 0;
  const carT = S.on('s1') ? 0.05 + 0.31 * S.ease('s1', 54) : 0;
  const [cxp, cyp] = trackPt(cx, cy, rx, ry, carT);
  const outP = S.ease('11.8s', 24);
  const split = S.ease('16.9s', 14);
  const ens = S.ease('24.0s', 14);
  const either = S.lin('25.8s', 10);
  const MX = 1770, MY = 420;
  const [fx, fy] = trackPt(cx, cy, rx, ry, 0);
  const roadA = `M${fx},${fy} C${fx + 220},${fy - 40} ${MX - 120},${MY - 60} ${MX},${MY}`;
  const roadB = `M${gx},${gy} C${gx + 140},${gy + 40} ${MX - 100},${MY + 60} ${MX},${MY}`;
  const ptr = S.ease('30.2s', 14);
  const hint = ['(hint: if this is not supposed to be true at the break,', 'use `invariant_except_break` for it instead of `invariant`,', 'and use `ensures` for what is true at the break)'];
  const ret = S.ease('36.3s', 16);
  const tick = S.on('39.7s');
  const breakY = lineY(Y, S22, 17) + 16;
  return (
    <>
      <H color={C.blue}>Leaving early</H>
      <CodeCard x={X} y={Y} w={790} s={S22} gut lines={lines}
        hl={[{at: '4.5s', a: 13, b: 13, c: C.blue, until: '9.9s'}]}
        marks={[{at: '7.8s', out: '9.9s', line: 17, a: 14, b: 25, c: C.gold}, {at: '30.2s', line: 18, a: 8, b: 14}]} />
      <Svg>
        {S.on('s1') ? (
          <g opacity={trk}>
            <Track cx={cx} cy={cy} rx={rx} ry={ry} lane={34} />
            {/* road out from the flag, and from the side gate */}
            <path d={roadA} fill="none" stroke={either > 0 ? rgba(C.green, 0.5 + 0.3 * either) : '#2a2f3a'} strokeWidth={either > 0 ? 20 : 26} strokeLinecap="round" />
            {gate > 0 ? <path d={roadB} fill="none" stroke={either > 0 ? rgba(C.green, 0.5 + 0.3 * either) : '#2a2f3a'} strokeWidth={either > 0 ? 20 : 26} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - gate} /> : null}
            <line x1={MX} y1={MY} x2={1850} y2={MY} stroke="#2a2f3a" strokeWidth={26} strokeLinecap="round" />
            {/* the gate */}
            <g transform={`translate(${gx} ${gy + 18}) rotate(${-gate * 70})`}><rect x={0} y={-4} width={56} height={8} rx={3} fill={plain && S.on('30.2s') ? C.red : C.gold} /></g>
            {gate > 0 ? <text x={gx - 30} y={gy + 64} fill={C.gold} fontFamily={MONO} fontSize={24} fontWeight={700}>break</text> : null}
            {S.on('15.0s') ? <text x={gx + 70} y={gy + 70} fill={C.amber} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={S.lin('15.0s', 8)}>idx {'<'} n ?</text> : null}
            {/* the car */}
            {S.on('s1') ? (() => {
              const pOut = car ? outP : 0;
              const x = lerp(cxp, MX - 40, pOut), y = lerp(cyp, MY + 10, pOut);
              return <Car x={x} y={y} ang={pOut > 0 ? -10 : 20} />;
            })() : null}
            {/* the checkpoint flag(s) */}
            <Flag x={fx - 6} y={fy - 16} h={90} color={plain ? C.red : C.teal} />
            {ens > 0 ? <Flag x={MX} y={MY - 14} h={90} color={C.violet} o={ens} /> : null}
            {/* return chute */}
            {ret > 0 ? <path d={`M${cx},${cy} L${lerp(cx, 1010, ret)},${lerp(cy, 300, ret)}`} stroke={C.blue} strokeWidth={14} strokeLinecap="round" opacity={0.8} /> : null}
          </g>
        ) : null}
        {ptr > 0 ? <path d={`M920,${640} C760,${640} 520,${breakY} ${colX(X, S22, 15)},${breakY}`} fill="none" stroke={C.red} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ptr} /> : null}
        {ptr > 0 ? <path d={`M920,${640} C1000,${600} ${gx - 40},${gy + 90} ${gx + 10},${gy + 30}`} fill="none" stroke={C.red} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ptr} /> : null}
      </Svg>
      {split > 0 ? <Abs x={fx + 20} y={fy - 150} o={split} style={{padding: '4px 12px', borderRadius: 8, background: rgba(plain ? C.red : C.teal, 0.16), border: `2px solid ${plain ? C.red : C.teal}`}}><div style={mono(24, plain ? C.red : C.text, 700)}>{plain ? 'invariant' : 'invariant_except_break'}</div>{!plain ? <div style={txt(22, 600, C.dim)}>every lap, not at the break</div> : null}</Abs> : null}
      {ens > 0 ? <Abs x={MX - 80} y={MY - 160} o={ens} style={{padding: '4px 12px', borderRadius: 8, background: rgba(C.violet, 0.16), border: `2px solid ${C.violet}`}}><span style={mono(24, C.text, 700)}>ensures</span></Abs> : null}
      {S.on('36.3s') ? (
        <Abs x={900} y={250} o={S.lin('36.3s', 10)} style={{padding: '6px 14px', borderRadius: 10, background: rgba(C.teal, 0.12), border: `2px solid ${C.teal}`}}>
          <div style={txt(22, 700, C.dim)}>the function's ensures</div>
          <div style={mono(24, C.text, 600)}>return {tick ? <span style={{color: C.green, fontFamily: FONT, fontWeight: 800}}>✓</span> : null}</div>
        </Abs>
      ) : null}
      <Illus x={1450} y={560} t="track, gate, flags: illustration" at="s1" />
      {S.on('30.2s') ? (
        <Abs x={920} y={610} w={900} o={S.lin('30.2s', 10)} style={{boxSizing: 'border-box', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.6)}`, padding: '12px 16px'}}>
          <div style={mono(22, C.text, 700)}><span style={{color: C.red}}>error</span>: loop invariant not satisfied</div>
          <div style={mono(22, '#c9ced8', 500)}><span style={{color: C.blue}}>{'   | '}</span>{'        sum == triangle(idx as nat),'}</div>
          <div style={mono(22, C.red, 700)}><span style={{color: C.blue}}>{'   | '}</span>{'        ' + '^'.repeat(28) + ' failed this invariant'}</div>
          <div style={mono(22, C.dim, 500)}>{'  ...'}</div>
          <div style={mono(22, '#c9ced8', 500)}><span style={{color: C.blue}}>{'   | '}</span>{'        break;'}</div>
          <div style={mono(22, C.red, 700)}><span style={{color: C.blue}}>{'   | '}</span>{'        ^^^^^^ at this loop exit'}</div>
          {hint.map((h, i) => S.on('33.8s') ? <div key={i} style={{...mono(22, C.dim, 500), opacity: S.lin(S.at('33.8s') + i * 14, 10)}}>{'   = ' + h}</div> : null)}
        </Abs>
      ) : null}
    </>
  );
};

/** Animation S7-2: four lines fold like an accordion into 0..n; a half-open ruler; the wall again. */
export const F22: React.FC = () => {
  const S = useS();
  const X = 100, Y = 236;
  const L: Ln[] = [
    {t: 'fn for_loop_triangle(n: u32) -> (sum: u32)', m: 'e'}, {t: '    requires', m: 's'}, {t: '        triangle(n as nat) <= u32::MAX,', m: 's'}, {t: '    ensures', m: 's'}, {t: '        sum == triangle(n as nat),', m: 's'},
    {t: '{', m: 'e'}, {t: '    let mut sum: u32 = 0;', m: 'e'}, {t: '    for idx in 0..n', m: 'e'}, {t: '        invariant', m: 's'}, {t: '            sum == triangle(idx as nat),', m: 's'},
    {t: '            triangle(n as nat) <= u32::MAX,', m: 's', dim: '23.1s'}, {t: '    {', m: 'e'}, {t: '        assert(sum + idx + 1 <= u32::MAX) by {', m: 'p'}, {t: '            triangle_is_monotonic((idx + 1) as nat, n as nat);', m: 'p'},
    {t: '        }', m: 'p'}, {t: '        sum = sum + idx + 1;', m: 'e'}, {t: '    }', m: 'e'}, {t: '    sum', m: 'e'}, {t: '}', m: 'e'},
  ];
  const strips = [{t: 'let mut idx: u32 = 0;', k: '6.6s'}, {t: 'idx = idx + 1;', k: '7.4s'}, {t: 'idx <= n,', k: '8.4s'}, {t: 'decreases n - idx,', k: '9.2s'}];
  const go = S.ease('11.1s', 20);
  const rangeX = colX(X, S22, 15), rangeY = lineY(Y, S22, 8);
  const ruler = S.lin('s2', 10);
  const RX0 = 1080, RW = 640, RY = 640;
  const tick = (i: number) => RX0 + (i / 6) * RW;
  const mk = S.on('16.0s') ? Math.min(5, Math.floor((S.f - S.at('16.0s')) / 6)) : -1;
  const wall = S.lin('21.2s', 10);
  return (
    <>
      <H color={C.blue}>for loops</H>
      <CodeCard x={X} y={Y} w={880} s={S22} gut lines={L}
        hl={[{at: '3.2s', a: 8, b: 8, c: C.gold, until: '5.1s'}, {at: '26.6s', a: 13, b: 13, c: C.red}]}
        marks={[{at: '11.5s', out: '14.3s', line: 8, a: 15, b: 19, c: C.gold}, {at: '19.8s', out: '21.0s', line: 13, a: 21, b: 28, c: C.gold}, {at: '19.8s', out: '21.0s', line: 16, a: 20, b: 27, c: C.gold}, {at: '23.1s', line: 11, a: 12, b: 43, c: C.red}, {at: '26.6s', line: 13, a: 15, b: 40}]} />
      {S.on('23.1s') ? <div style={{position: 'absolute', left: colX(X, S22, 12), top: lineY(Y, S22, 11) + 16, width: 31 * 13.2, height: 3, background: C.red, opacity: S.lin('23.1s', 8)}} /> : null}
      {wall > 0 ? <div style={{position: 'absolute', left: X + 6, top: lineY(Y, S22, 8) - 5, width: 868, height: lineY(Y, S22, 18) - lineY(Y, S22, 8) + 8, boxSizing: 'border-box', borderRadius: 10, border: '5px solid transparent', borderImage: `repeating-linear-gradient(45deg, ${C.slate} 0 5px, #1b1f27 5px 12px) 5`, opacity: wall}} /> : null}
      {S.on('s1') ? (
        <>
          <Abs x={1080} y={250} o={S.lin('s1', 10) * (1 - go)}><span style={txt(24, 700, C.dim)}>the while version needed:</span></Abs>
          {strips.map((st, i) => {
            const f = S.ease(st.k, 10);
            const x = lerp(1080, rangeX, go), y = lerp(300 + i * 62 - f * i * 52, rangeY, go);
            return <MBox key={i} x={x} y={y} c={C.blue} s={24} t={st.t} o={S.lin('s1', 8, i * 3) * (1 - go)} tr={`scale(${lerp(1, 0.2, go)}) scaleY(${1 - 0.7 * f})`} />;
          })}
          {S.on('11.1s') ? <Abs x={1080} y={300} w={700} o={S.lin('11.1s', 10, 12)}><span style={txt(28, 700, C.text)}>A for loop counts for you, and Verus knows it ends.</span></Abs> : null}
        </>
      ) : null}
      {ruler > 0 ? (
        <>
          <Svg>
            <g opacity={ruler}>
              <line x1={RX0} y1={RY} x2={RX0 + RW} y2={RY} stroke={C.slate} strokeWidth={4} />
              {[0, 1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={tick(i)} y1={RY - 12} x2={tick(i)} y2={RY + 12} stroke={C.slate} strokeWidth={3} />)}
              {['0', '1', '2', '…', 'n - 2', 'n - 1', 'n'].map((t, i) => <text key={i} x={tick(i)} y={RY + 48} textAnchor="middle" fill={i === 6 ? C.dim : C.text} fontFamily={MONO} fontSize={24}>{t}</text>)}
              <text x={RX0 - 30} y={RY - 30} fill={C.gold} fontFamily={MONO} fontSize={40} fontWeight={700}>[</text>
              <text x={RX0 + RW + 10} y={RY - 30} fill={C.gold} fontFamily={MONO} fontSize={40} fontWeight={700}>)</text>
              {mk >= 0 ? <path d={`M${tick(mk === 3 ? 3 : mk)},${RY - 22} l-12,-20 l24,0 Z`} fill={C.teal} /> : null}
            </g>
          </Svg>
          <Abs x={RX0} y={RY + 80} w={700} o={ruler}><span style={txt(26, 600, C.dim)}>in the body, <span style={{fontFamily: MONO, color: C.teal}}>idx</span> runs 0 … n − 1</span></Abs>
          <Illus x={RX0} y={RY + 130} t="accordion, ruler: illustration" />
        </>
      ) : null}
      <Strip w={880} items={[{at: '26.6s', err: 'assertion failed', src: '        assert(sum + idx + 1 <= u32::MAX) by {', caret: [15, 25], label: 'assertion failed'}]} />
    </>
  );
};

/** Animation S7-3: the iterator's prophetic sequence behind blinds that open; a cursor shades the row. */
export const F23: React.FC = () => {
  const S = useS();
  const X = 100, Y = 260;
  const vals = [3, 1, 4, 1, 5];
  const CX0 = 1110, CW = 110, CG = 18, RY = 600;
  const cellX = (i: number) => CX0 + i * (CW + CG);
  const bl = S.on('17.2s') ? cl01((S.f - S.at('17.2s')) / 45) : 0;
  const blFx = S.on('17.2s') && bl < 1;
  let cur = -1;
  if (S.on('20.6s')) cur = Math.min(3, Math.floor((S.f - S.at('20.6s')) / 14));
  if (S.on('28.0s')) cur = Math.min(5, 3 + Math.floor((S.f - S.at('28.0s')) / 8) + 1);
  const shade = S.on('24.9s') ? (S.on('30.3s') ? 5 : cur) : 0;
  const tagCol = 'for x in iter: v.iter()'.indexOf('iter:') + 4;
  return (
    <>
      <H color={C.blue}>Naming the iterator</H>
      <CodeCard x={X} y={Y} w={980} s={S22} gut lines={[
        {t: 'fn all_positive(v: &Vec<u8>) -> (b: bool)', m: 'e'}, {t: '    ensures', m: 's'}, {t: '        b <==> (forall|i: int| 0 <= i < v.len() ==> v[i] > 0),', m: 's'}, {t: '{', m: 'e'},
        {t: '    let mut b: bool = true;', m: 'e'}, {t: '    for x in iter: v.iter()', m: 'e'}, {t: '        invariant', m: 's'}, {t: '            b <==> (forall|i: int| 0 <= i < iter.index() ==> v[i] > 0),', m: 's'},
        {t: '    {', m: 'e'}, {t: '        b = b && *x > 0;', m: 'e'}, {t: '    }', m: 'e'}, {t: '    b', m: 'e'}, {t: '}', m: 'e'},
      ]} marks={[{at: '9.4s', line: 6, a: 13, b: 17, c: C.gold}, {at: '24.9s', line: 8, a: 35, b: 56, c: C.green}]} />
      {S.on('9.4s') ? <MBox x={colX(X, S22, 27)} y={lineY(Y, S22, 6) - 4 - 10 * (1 - S.ease('9.4s', 12))} o={S.lin('9.4s', 8)} c={C.gold} s={22} t="iter" tr="rotate(-6deg)" /> : null}
      {/* the panel iter.seq() */}
      {S.on('s1') ? (
        <>
          <Abs x={cellX(0)} y={340} o={S.lin('s1', 10)}><span style={mono(26, C.violet, 700)}>iter.seq()</span></Abs>
          <div style={{position: 'absolute', left: cellX(0) - 10, top: 384, width: 5 * (CW + CG) + 2, height: 110, borderRadius: 12, opacity: S.lin('s1', 10), background: bl >= 1 ? 'transparent' : `repeating-linear-gradient(90deg, #3a404d 0 ${(5 * (CW + CG)) / 10 - 4}px, #262b35 ${(5 * (CW + CG)) / 10 - 4}px ${(5 * (CW + CG)) / 10}px)`, border: `2px solid ${C.slate}`}} />
          <Fx x={cellX(0) - 10} y={384} w={5 * (CW + CG) + 2} h={110} effects={blFx ? [venetianBlinds({progress: bl, direction: 'vertical', slats: 10})] : []} style={{opacity: S.on('17.2s') ? 1 : 0}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#1f2030'}}>
              {vals.map((v, i) => <div key={i} style={{position: 'absolute', left: 10 + i * (CW + CG), top: 14, width: CW, height: 80, borderRadius: 10, background: rgba(C.violet, 0.2), border: `2px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(40, C.text, 700)}}>{v}</div>)}
            </div>
          </Fx>
          {S.on('18.4s') ? <Abs x={cellX(0)} y={500} o={S.lin('18.4s', 10)}><span style={txt(26, 700, C.violet)}>known up front: a prophetic value</span></Abs> : null}
        </>
      ) : null}
      {/* the vector */}
      <Abs x={cellX(0)} y={RY - 48}><span style={mono(26, C.blue, 700)}>v</span><span style={txt(22, 600, C.dim)}>   for example</span></Abs>
      {vals.map((v, i) => (
        <div key={i} style={{position: 'absolute', left: cellX(i), top: RY, width: CW, height: 80, boxSizing: 'border-box', borderRadius: 10, background: i < shade ? rgba(C.green, 0.3) : rgba(C.blue, 0.15), border: `2px solid ${i < shade ? C.green : C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(40, C.text, 700)}}>{v}</div>
      ))}
      {cur >= 0 ? (
        <>
          <div style={{position: 'absolute', left: cellX(cur) - 12, top: RY - 10, width: 6, height: 100, borderRadius: 3, background: C.teal}} />
          <Abs x={cellX(cur) - 100} y={RY + 100}><span style={mono(24, C.teal, 700)}>iter.index() = {cur}</span></Abs>
        </>
      ) : null}
      {S.on('34.0s') ? <MBox x={cellX(0)} y={800} c={C.blue} s={26} t="for x in 0..10" o={S.lin('34.0s', 10)} tr={`translateX(${(1 - S.ease('34.0s', 14)) * 60}px)`} /> : null}
      {S.on('34.0s') ? <Abs x={cellX(0) + 260} y={808} o={S.lin('34.0s', 10, 6)}><span style={txt(24, 600, C.dim)}>no name: the counter does the job</span></Abs> : null}
      <Illus x={cellX(0)} y={292} t="values, blinds: illustration" at="s1" />
      <Strip w={980} items={[{at: '31.0s', ok: 'verified'}]} />
    </>
  );
};

