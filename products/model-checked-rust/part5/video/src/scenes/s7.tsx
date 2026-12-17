// Section 7, putting it together: S7-1 (a batten flown out 20 per turn over the sum), S7-2 (log-scale time
// bars; the array swelling to a hundred thousand under barrelDistortion).
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {C, FONT, MONO, rgba, useS, In, rnd} from '../kit';
import {CodeCard, CBMC, Stamp, TimeChip} from '../kani';
import {Fx, Illus} from '../fx';
import {ZChip, Cap, Lbl, Cloud, mix, bell, cl01} from '../motifs';

// ---------------------------------------------------------------- S7-1 · Three colours, one harness
export const F28: React.FC = () => {
  const S = useS();
  const SX = 100, SW = 1720, SB = 960, SH = 220; // the strip: 1,000 bars along the bottom
  const clip = S.ease('12.80s', 20);
  const pour = S.ease('7.44s', 40);
  const k = S.on('21.04s') ? 1 + Math.min(3, Math.floor((S.f - S.at('21.04s')) / 9)) : S.on('18.64s') ? 1 : 0;
  const big = S.ease('24.64s', 20);
  const BX = 1340, BB = 600, unit = 3.2;
  const battenY = BB - mix(20 * k * unit, 380, big);
  const sumH = mix(Math.min(20 * k * unit - 14, 20 * k * unit * 0.72), 330, big);
  return (
    <>
      <CodeCard x={100} y={150} w={1120} s={24} gut lines={[
        {t: '#[kani::proof]', m: 'h', at: '2.00s'},
        {t: 'fn forloop() {', m: 'h', at: '2.00s'},
        {t: '    let mut sum: u32 = 0;', m: 'h', at: '2.00s'},
        {t: '    let a: [u8; 1000] = kani::any();', m: 'k', at: '7.44s'},
        {t: '    kani::assume(kani::forall!(|i in (0,1000)| a[i] <= 20));', m: 'h', at: '9.32s'},
        {t: '    #[kani::loop_invariant(sum <= (kani::index as u32 * 20) )]', m: 'k', at: '15.92s', c: C.violet},
        {t: '    for x in a.iter() {', m: 'c', at: '14.32s'},
        {t: '        sum = sum + *x as u32;', m: 'c', at: '14.32s'},
        {t: '    }', m: 'c', at: '14.32s'},
        {t: '    assert!(sum <= 20000);', m: 'h', at: '24.64s'},
        {t: '}', m: 'h', at: '2.00s'},
      ]} hl={[{at: '24.64s', a: 10, b: 10, c: C.teal}]} border={C.teal} />
      <Lbl x={100} y={110} at="4.96s" s={28} c={C.dim} it>no unwind bound</Lbl>
      {/* 1,000 bars, every height from 0 to 255, then clipped under a gold line at 20 */}
      <Cloud x={1300} y={630} w={560} h={130} at="7.44s" seed="ar" items={["[37, 201, …]", "[0, 0, …]", "[255, 9, …]"]} s={24} o={1 - pour} />
      {S.on('7.44s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
          {Array.from({length: 1000}, (_, i) => {
            if (i / 1000 > pour) return null;
            const v = Math.floor(rnd('a' + i) * 256);
            const shown = mix(v, Math.min(v, 20) * 0 + (v > 20 ? 20 : v), clip);
            const h = (shown / 255) * SH;
            return <rect key={i} x={SX + (i / 1000) * SW} y={SB - h} width={1.4} height={h} fill={rgba(C.violet, 0.75)} />;
          })}
          {clip > 0 ? <line x1={SX} y1={SB - (20 / 255) * SH} x2={SX + SW * clip} y2={SB - (20 / 255) * SH} stroke={C.gold} strokeWidth={4} /> : null}
          <line x1={SX} y1={SB} x2={SX + SW} y2={SB} stroke={C.line} strokeWidth={2} />
        </svg>
      ) : null}
      <Lbl x={SX} y={SB + 8} at="7.44s" s={24} c={C.violet}>a: any [u8; 1000]</Lbl>
      <Lbl x={SX + 330} y={SB + 8} at="12.80s" s={24} c={C.gold}>every element at most 20</Lbl>
      <Illus x={1700} y={SB + 6} at="7.44s" />
      <In at="17.36s" x={900} y={655} from="fade"><span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.bg, background: C.violet, borderRadius: 999, padding: '4px 16px'}}>kani::index = {big > 0.5 ? 1000 : k}</span></In>
      {/* the batten and the sum bar under it */}
      {S.on('18.64s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('18.64s', 10)}}>
          <div style={{position: 'absolute', left: BX - 30, top: BB, width: 260, height: 4, background: C.line}} />
          <div style={{position: 'absolute', left: BX + 70, top: BB - sumH, width: 60, height: sumH, borderRadius: '6px 6px 0 0', background: rgba(C.blue, 0.8)}} />
          <div style={{position: 'absolute', left: BX + 68, top: BB + 8, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.blue}}>sum</div>
          <div style={{position: 'absolute', left: BX + 100, top: 150, width: 2, height: battenY - 150, background: C.dim}} />
          <div style={{position: 'absolute', left: BX - 10, top: battenY - 10, width: 220, height: 14, borderRadius: 4, background: '#3a404d', border: `2px solid ${C.violet}`}} />
          <div style={{position: 'absolute', left: BX + 220, top: battenY - 20, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap'}}>{big > 0.5 ? '20000' : `20·k = ${20 * k}`}</div>
        </div>
      ) : null}
      {S.on('27.12s') ? <In at="27.12s" x={1240} y={690} from="pop"><div style={{display: 'flex', gap: 10}}><ZChip t="-Z loop-contracts" s={24} /><ZChip t="-Z quantifiers" s={24} /></div></In> : null}
      <CBMC x={1640} y={770} s={0.62} at="28.32s" />
      <Stamp x={1180} y={790} ok at="28.32s" d={6} s={24} />
      <TimeChip x={1200} y={862} t="about 1 s" at="29.68s" s={24} />
    </>
  );
};

// ---------------------------------------------------------------- S7-2 · The size dial
export const F29: React.FC = () => {
  const S = useS();
  const n = S.on('17.44s') ? 100000 : S.on('11.44s') ? 1000 : 10;
  const X0 = 520, X1 = 1760;
  const lx = (t: number) => X0 + ((Math.log10(t) + 1.5) / (Math.log10(1500) + 1.5)) * (X1 - X0);
  const stage = S.on('17.44s') ? 3 : S.on('11.44s') ? 2 : S.on('3.72s') ? 1 : 0;
  const gold = stage === 1 ? 0.2 : stage === 2 ? 270 : 0;
  const lil = stage === 1 ? 0.1 : stage === 2 ? 1 : stage === 3 ? 118 : 0;
  const gKey = stage === 1 ? '6.24s' : '13.36s', lKey = stage === 1 ? '9.04s' : stage === 2 ? '16.44s' : '19.84s';
  const gp = stage >= 1 && stage < 3 ? S.ease(gKey, 20) : 0;
  const lp = stage >= 1 ? S.ease(lKey, 20) : 0;
  // the bulge: the strip swells under barrelDistortion on "hundred", holds, and relaxes on "question"
  const bulgeIn = S.ease('17.44s', 20), bulgeOut = S.ease('27.84s', 24);
  const bulge = Math.min(1, Math.max(0, 0.55 * bulgeIn * (1 - bulgeOut)));
  const fxOn = S.on('17.44s') && !S.on('27.84s', 24);
  const into = S.ease('27.84s', 30, 10);
  const SY = 250, SH = 150, SXl = 100, SW = 1720;
  const copies = S.on('31.12s') ? S.ease('31.12s', 40) : 0;
  return (
    <>
      <Lbl x={100} y={170} at="2.48s" s={32} c={C.text}>length: <span style={{fontFamily: MONO, color: C.violet}}>{n.toLocaleString('en-US')}</span></Lbl>
      {S.on('2.48s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${into * 1470}px, ${into * 430}px) scale(${1 - 0.85 * into})`, transformOrigin: `${SXl}px ${SY}px`, opacity: S.lin('2.48s', 10) * (1 - S.lin('27.84s', 10, 30))}}>
          <Fx x={SXl} y={SY - 20} w={SW} h={SH + 40} effects={fxOn ? [barrelDistortion({amount: bulge})] : []}>
            <div style={{position: 'absolute', left: 0, top: 20, width: SW, height: SH, borderRadius: 8, background: stage === 1 ? 'transparent' : `repeating-linear-gradient(90deg, ${rgba(C.violet, 0.65)} 0px, ${rgba(C.violet, 0.65)} ${stage === 3 ? 1 : 1.2}px, #1f1a33 ${stage === 3 ? 1 : 1.2}px, #1f1a33 ${stage === 3 ? 2 : 1.72}px)`, border: `2px solid ${C.violet}`, boxSizing: 'border-box', display: 'flex'}}>
              {stage <= 1 ? Array.from({length: 10}, (_, k) => <div key={k} style={{flex: 1, margin: 4, borderRadius: 6, background: rgba(C.violet, 0.3), border: `2px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, color: C.text}}>{Math.floor(rnd('v' + k) * 21)}</div>) : null}
            </div>
          </Fx>
        </div>
      ) : null}
      <Illus x={1660} y={170} at="2.48s" />
      {/* two time bars on a log scale */}
      {S.on('2.48s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('2.48s', 10)}} width={1920} height={1080}>
          {[[1, '1 s'], [60, '1 min'], [600, '10 min']].map(([t, l]: any) => (
            <g key={l}>
              <line x1={lx(t)} y1={480} x2={lx(t)} y2={700} stroke={C.line} strokeWidth={2} strokeDasharray="6 6" />
              <text x={lx(t)} y={730} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.dim}>{l}</text>
            </g>
          ))}
          <text x={X0 - 20} y={548} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.gold}>unrolled</text>
          <text x={X0 - 20} y={648} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.violet}>invariant</text>
          {gold > 0 && gp > 0 ? <rect x={X0} y={515} width={(lx(gold) - X0) * gp} height={44} rx={8} fill={rgba(C.gold, 0.85)} /> : null}
          {stage === 3 && S.on('22.00s') ? <rect x={X0} y={515} width={lx(270) - X0} height={44} rx={8} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('22.00s', 10)} /> : null}
          {lil > 0 && lp > 0 ? <rect x={X0} y={615} width={(lx(lil) - X0) * lp} height={44} rx={8} fill={rgba(C.violet, 0.85)} /> : null}
        </svg>
      ) : null}
      {gold > 0 && gp > 0.8 ? <Lbl x={lx(gold) + 14} y={520} s={28} c={C.gold}>{stage === 1 ? 'about 0.2 s' : 'about 4 1/2 min'}</Lbl> : null}
      {stage === 3 && S.on('22.00s') ? <Lbl x={lx(270) + 14} y={520} s={28} c={C.gold}>not tried</Lbl> : null}
      {lil > 0 && lp > 0.8 ? <Lbl x={lx(lil) + 14} y={620} s={28} c={C.violet}>{stage === 1 ? 'about 0.1 s' : stage === 2 ? 'about 1 s' : 'about 2 min'}</Lbl> : null}
      {/* the data stays in: into the machine; the thousand copies lift away */}
      <CBMC x={1560} y={700} s={0.7} at="27.84s" />
      <Lbl x={1260} y={930} at="27.84s" d={20} s={24} c={C.dim} w={560}>the whole array is still in the question</Lbl>
      {S.on('31.12s') ? Array.from({length: 7}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 1250 + i * 4, top: 760 - i * 6 - 160 * copies, width: 200, height: 120, background: '#efe7d4', border: '1px solid #b5a988', borderRadius: 4, opacity: (1 - copies) * 0.8}}>
          {i === 6 ? <div style={{padding: 10, fontFamily: MONO, fontSize: 24, color: '#2456a8'}}>copy {1000 - 6 + i}: sum = …</div> : null}
        </div>
      )) : null}
      <Lbl x={700} y={800} at="31.12s" s={26} c={C.dim} it>the thousand copies of the loop: gone</Lbl>
      <Cap at="32.88s" x={100} w={1140} left y={950} s={28} c={C.dim}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>a.iter()</span> here; by value, the step check failed at 100 elements in this version</Cap>
    </>
  );
};
void cl01; void bell;
