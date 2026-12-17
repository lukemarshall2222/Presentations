// Scenes for section 10: Bounded collections (S10-1, S10-2)
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {C, M, MONO, rgba, useS, In, H} from '../kit';
import {CodeCard, TimeChip} from '../kani';
import {Fx, Illus} from '../fx';
import {Cap, txt, lerp, clamp01, bell, mo} from '../motifs';
import {Gazetteer} from './s9';

// ---------------------------------------------------------------- S10-1 · No argument, no bound
const CW28 = 28 * 0.6; // mono advance at 28 px
export const F32: React.FC = () => {
  const S = useS();
  const codeX = 100 + 2 + 28 * 0.8;
  const fourX = codeX + 14 * CW28 + CW28 / 2;
  const FX0 = 120, FY = 400, P = 110;
  const fillC = S.ease('9.60s', 12);
  const vecY = 560;
  const parenX = codeX + 20 * CW28;
  // the N token: drops onto (), bounces off, parks; on "parameter." it drops into the slot
  const tDrop = S.f - S.at('13.92s');
  const slotX = 980 + 24 + 23 * 15.6, slotY = 872;
  let nx = parenX + 4, ny = vecY - 120, no = 0;
  if (S.on('13.92s')) {
    no = 1;
    if (tDrop < 12) { ny = lerp(vecY - 120, vecY - 30, (tDrop / 12) ** 2); }
    else if (tDrop < 34) { const q = (tDrop - 12) / 22; nx = lerp(parenX + 4, 1040, q); ny = vecY - 30 - 110 * bell(q * 0.85) + 20 * q; }
    else { nx = 1040; ny = vecY - 10; }
    if (S.on('28.56s')) { const q = S.ease('28.56s', 14); nx = lerp(1040, slotX, q); ny = lerp(vecY - 10, slotY - 6, q) - 60 * bell(q); }
  }
  const became = S.on('28.56s', 14);
  return (
    <>
      <H color={C.violet}>No argument, no bound</H>
      <CodeCard x={100} y={240} w={720} s={28} at="4.24s" lines={[{t: 'let arr: [u8; 4] = kani::any();', m: 'k'}]} marks={[{at: '6.72s', line: 1, a: 14, b: 15, c: C.gold}]} />
      {/* the fixed frame of four bytes */}
      {S.on('4.24s') ? (
        <div style={{opacity: S.lin('4.24s', 10, 6)}}>
          <div style={{position: 'absolute', left: FX0 - 12, top: FY - 12, width: 4 * P + 14, height: 100, borderRadius: 10, border: `3px solid ${C.slate}`}} />
          {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: FX0 + i * P, top: FY, width: P - 10, height: 76, boxSizing: 'border-box', borderRadius: 8, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.06 + 0.4 * fillC), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.text, true)}}>{fillC > 0.5 ? 'any u8' : ''}</div>)}
        </div>
      ) : null}
      {S.on('6.72s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
          <line x1={fourX} y1={300} x2={fourX} y2={lerp(300, FY - 26, S.ease('6.72s', 10))} stroke={C.gold} strokeWidth={2.5} />
          {S.on('6.72s', 10) ? <>
            <line x1={FX0 - 12} y1={FY - 26} x2={FX0 + 4 * P + 2} y2={FY - 26} stroke={C.gold} strokeWidth={2.5} opacity={S.lin('6.72s', 8, 10)} />
            <line x1={FX0 - 12} y1={FY - 34} x2={FX0 - 12} y2={FY - 18} stroke={C.gold} strokeWidth={2.5} opacity={S.lin('6.72s', 8, 10)} />
            <line x1={FX0 + 4 * P + 2} y1={FY - 34} x2={FX0 + 4 * P + 2} y2={FY - 18} stroke={C.gold} strokeWidth={2.5} opacity={S.lin('6.72s', 8, 10)} />
          </> : null}
        </svg>
      ) : null}
      <Cap at="7.60s" x={640} y={412} w={600} s={30} left>four bytes, every value of each</Cap>
      {/* the vector: no frame, no end */}
      <CodeCard x={100} y={vecY} w={560} s={28} at="10.56s" lines={[{t: 'kani::any::<Vec<u8>>()', m: 'k'}]} marks={[{at: '13.92s', line: 1, a: 20, b: 22, c: C.gold}]} />
      {S.on('10.56s') ? Array.from({length: 16}, (_, i) => {
        const x = FX0 + i * P, q = clamp01((S.f - S.at('10.56s') - i * 1.5) / 6);
        return q > 0 ? <div key={i} style={{position: 'absolute', left: x, top: 670, width: P - 10, height: 70, boxSizing: 'border-box', borderRadius: 8, border: `2.5px dashed ${C.violet}`, opacity: q * (1 - i / 17)}} /> : null;
      }) : null}
      {S.on('11.68s') ? <div style={{position: 'absolute', left: 700, top: vecY + 16, ...txt(28, 700, C.dim), opacity: S.lin('11.68s', 8)}}>any length: no frame</div> : null}
      {S.on('15.92s') ? <div style={{position: 'absolute', left: 92, top: vecY + 34, width: 560 * S.ease('15.92s', 10), height: 5, borderRadius: 3, background: C.red}} /> : null}
      {S.on('15.92s') ? <div style={{position: 'absolute', left: 1180, top: vecY + 16, ...txt(28, 800, C.red), opacity: S.lin('15.92s', 8, 6)}}>no {mo('kani::any()')} for {mo('Vec')}</div> : null}
      {/* s3: two ways to give the bound */}
      <In at="19.28s" x={100} y={800} w={820} h={170} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: C.panel, border: `2px solid ${C.teal}`, padding: '20px 26px', boxSizing: 'border-box', ...txt(32, 700, C.text), whiteSpace: 'normal'}}>
          <span style={{color: C.teal}}>build it:</span> start empty, add a bounded number of entries
        </div>
      </In>
      <In at="26.08s" x={980} y={800} w={840} h={170} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: C.panel, border: `2px solid ${C.violet}`}} />
        <div style={{position: 'absolute', left: 24, top: 22, ...txt(26, 600, C.text, true)}}>#[derive(kani::BoundedArbitrary)]</div>
        <div style={{position: 'absolute', left: 24, top: 72, ...txt(26, 600, C.text, true), whiteSpace: 'pre'}}>kani::bounded_any::&lt;_, <span style={{display: 'inline-block', minWidth: 15.6, color: C.gold}}>{became ? '3' : ' '}</span>&gt;()</div>
        {!became ? <div style={{position: 'absolute', left: 24 + 23 * 15.6 - 3, top: 70, width: 22, height: 36, borderRadius: 4, border: `2px dashed ${C.gold}`}} /> : null}
      </In>
      {/* the N token */}
      {no && !became ? (
        <div style={{position: 'absolute', left: nx - 18, top: ny - 18, width: 36, height: 36, borderRadius: 99, background: C.gold, boxShadow: `0 0 12px ${rgba(C.gold, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 900, C.bg, true)}}>N</div>
      ) : null}
      {S.on('14.92s') && !S.on('28.56s') ? <div style={{position: 'absolute', left: 1080, top: vecY - 28, ...txt(24, 700, C.gold), opacity: S.lin('14.92s', 8)}}>a bound with nowhere to go</div> : null}
      <Illus x={1640} y={250} at="13.92s" />
    </>
  );
};

// ---------------------------------------------------------------- S10-2 · Build it yourself
const ANY_INV = [
  'fn any_inventory(bound: u32) -> Inventory {', '    let size: u32 = kani::any();', '    kani::assume(size <= bound);', '    let mut inner = VecMap::new();',
  '    for _ in 0..size {', '        let id: ProductId = kani::any();', '        let quantity: NonZeroU32 = kani::any();', '        inner.insert(id, quantity);', '    }', '    Inventory { inner }', '}',
];
const SACK = 'M262,96 C190,122 112,198 100,300 C88,402 190,446 320,446 C450,446 552,402 540,300 C528,198 450,122 378,96 Z';
export const F33: React.FC = () => {
  const S = useS();
  const exact = S.on('12.96s') && !S.on('s2');
  const sw = S.on('s2') ? 1 - S.ease('s2', 10) : S.ease('12.96s', 10);
  const heap = S.on('32.80s');
  const tip = S.ease('32.80s', 18);
  const nEnt = S.on('9.52s') ? Math.min(3, Math.floor((S.f - S.at('9.52s')) / 5) + 1) : 0;
  const rows = Array.from({length: nEnt}, () => ({id: 'any', q: 'any ≠ 0', c: '#6a4fc0'}));
  const fxOn = heap;
  const amt = 0.8 * S.ease('32.80s', 16);
  const bulge = S.on('36.08s') ? 1 : 1 + 0.06 * Math.sin((S.f - S.at('32.80s')) / 4) * (heap ? 1 : 0);
  const cards = [
    {at: '21.12s', t: 'any_inventory(1)', time: 'about 6 s', sum: '** 0 of 638 failed (5 unreachable)', u: 'unwind(3)'},
    {at: '24.24s', t: 'any_inventory(2)', time: 'about 9 s', sum: '** 0 of 638 failed (5 unreachable)', u: 'unwind(4)'},
    {at: '25.84s', t: 'exactly 2', time: 'about 7 s', sum: '** 0 of 637 failed (5 unreachable)', u: 'unwind(4)'},
  ];
  return (
    <>
      <H color={C.teal}>Build it yourself</H>
      <CodeCard x={100} y={240} w={880} s={24} gut at={0} lines={ANY_INV.map((t, i) => ({
        t: i === 4 && exact ? '    for _ in 0..bound {' : t,
        m: i === 0 || i === 3 || i === 8 || i === 9 || i === 10 ? 'h' : i === 1 || i === 5 || i === 6 ? 'k' : 'h',
        c: exact && (i === 1 || i === 2) ? rgba(C.text, 0.2) : undefined,
      }))} hl={[{at: '2.80s', a: 2, b: 2, c: C.violet, until: '3.64s'}, {at: '3.64s', a: 3, b: 3, c: C.gold, until: '5.96s'}, {at: '5.96s', a: 5, b: 9, c: C.teal, until: '10.64s'}]} />
      {/* the switch */}
      {S.on('11.04s') ? (
        <div style={{position: 'absolute', left: 100, top: 680, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin('11.04s', 8) * (heap ? 1 : 1)}}>
          <span style={{...txt(28, 700, sw < 0.5 ? C.text : C.dim)}}>up to {mo('bound')}</span>
          <div style={{position: 'relative', width: 84, height: 40, borderRadius: 99, background: C.panel2, border: `2px solid ${C.line}`}}>
            <div style={{position: 'absolute', top: 4, left: 4 + 44 * sw, width: 32, height: 32, borderRadius: 99, background: C.teal}} />
          </div>
          <span style={{...txt(28, 700, sw >= 0.5 ? C.text : C.dim)}}>exactly {mo('bound')}</span>
        </div>
      ) : null}
      {/* the gazetteer, until the heap tips out */}
      {S.on('5.96s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('5.96s', 10) * (1 - tip), transform: `rotate(${18 * tip}deg)`, transformOrigin: '1760px 650px'}}>
          <Gazetteer x={1060} y={250} w={700} rows={rows} />
        </div>
      ) : null}
      <Illus x={1600} y={200 - 6} at="5.96s" />
      {/* the run cards */}
      {cards.map((c, i) => S.on(c.at) ? (
        <div key={i} style={{position: 'absolute', left: 100 + i * 585, top: 760, width: 550, height: 230, opacity: S.lin(c.at, 8)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`}} />
          <div style={{position: 'absolute', left: 22, top: 18, ...txt(26, 700, C.teal, true)}}>{c.t}</div>
          {S.on('28.72s') ? <div style={{position: 'absolute', left: 22, top: 66, padding: '0 10px', borderRadius: 6, background: rgba(C.gold, 0.15), border: `2px solid ${C.gold}`, ...txt(24, 700, C.gold, true), opacity: S.lin('28.72s', 8, i * 4)}}>#[kani::{c.u}]</div> : null}
          <TimeChip x={330} y={62} t={c.time} at={c.at} s={24} />
          <div style={{position: 'absolute', left: 22, top: 130, ...txt(22, 600, M.ok, true)}}>{c.sum}</div>
          <div style={{position: 'absolute', left: 22, top: 166, ...txt(22, 600, M.ok, true)}}>VERIFICATION:- SUCCESSFUL</div>
        </div>
      ) : null)}
      {/* s3: the heap as a hay sack */}
      {heap ? (
        <>
          {[0, 1, 2].map(k => {
            const q = S.ease('32.80s', 16, k * 3);
            const y0 = 250 + 76 + 14 + k * 64, x0 = 1100;
            return q < 1 ? <div key={k} style={{position: 'absolute', left: lerp(x0, 1380 + k * 30, q), top: lerp(y0, 380, q) - 40 * bell(q), padding: '2px 10px', borderRadius: 6, background: rgba(C.violet, 0.3), border: `2px solid ${C.violet}`, ...txt(24, 700, C.text, true), opacity: 1 - q}}>any</div> : null;
          })}
          <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('32.80s', 10, 6)}}>
            <Fx x={1120} y={230} w={640} h={470} effects={fxOn ? [burlap({amount: amt, size: 6, roughness: 0.7, seed: 3, color: '#3a2a14'})] : []}>
              <svg width={640} height={470} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${bulge})`, transformOrigin: '320px 440px'}}>
                <path d={SACK} fill="#b08a55" stroke="#6b4e2a" strokeWidth={5} />
                <path d="M262,96 L290,40 L350,40 L378,96 Z" fill="#a07a48" stroke="#6b4e2a" strokeWidth={5} />
                <rect x={268} y={84} width={104} height={16} rx={6} fill="#6b4e2a" />
                <text x={320} y={300} textAnchor="middle" fill="#3a2a14" fontFamily={MONO} fontWeight={900} fontSize={120}>?</text>
              </svg>
            </Fx>
          </div>
          <div style={{position: 'absolute', left: 1120, top: 700, width: 640, textAlign: 'center', ...txt(30, 800, C.text), opacity: S.lin('32.80s', 8, 10)}}>heap: size unknown</div>
          <Cap at="36.08s" x={680} y={684} w={420} s={30} c={C.gold} left>keep these bounds small</Cap>
          <Illus x={1600} y={652} at="32.80s" />
        </>
      ) : null}
    </>
  );
};
