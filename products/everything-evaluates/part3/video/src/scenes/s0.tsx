// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {lerp, clamp01, txt, Cap, Ship, Crane, Quay, useP, Plac} from '../motifs';

// ---------------------------------------------------------------- S0-1
const BERTH = [360, 960, 1560];
const DECK = 600;
const LISTS: {items: string[]; at: string; ty: string}[] = [
  {items: ['2', '3', '5', '7'], at: '2.00s', ty: 'List Nat'},
  {items: ['"Sourdough"', '"bread"'], at: '3.44s', ty: 'List String'},
  {items: ['true', 'false'], at: '4.80s', ty: 'List Bool'},
];
const SUFFIX = ['for numbers', 'for strings', 'for Bools'];
const COUNTS: [string, string][] = [['4', '18.48s'], ['2', '19.36s'], ['2', '20.00s']];

export const F01: React.FC = () => {
  const {S, e, l} = useP();
  // the one crane: appears at the left, rolls over each berth (16.64 → 18.40), back to the middle (20.88 → 22.40)
  const roll = S.on('16.64s') ? clamp01((S.f - S.at('16.64s')) / (S.at('18.40s') - S.at('16.64s'))) : 0;
  const seg = roll * 3; // 0..3: approach berth 1, berth 2, berth 3
  const xs = [140, ...BERTH];
  const i0 = Math.min(2, Math.floor(seg)), fr = seg - i0;
  const move = (t: number) => clamp01(t / 0.55);
  const back = e('20.88s', 44);
  const craneX = lerp(lerp(xs[i0], xs[i0 + 1], 0.5 - 0.5 * Math.cos(Math.PI * move(fr))), 960, back);
  const dip = roll > 0 && roll < 1 && fr > 0.55 ? Math.sin(Math.PI * (fr - 0.55) / 0.45) : 0;
  const serving = roll > 0 && roll < 1 && fr > 0.55 ? i0 : -1;
  const craneO = l('15.92s', 12);
  // placards to the cab, one after another, the last landing on "argument." (25.40 s)
  const plT = ['22.88s', '23.72s', '24.56s'];
  const cabX = 960, cabY = 800 - 600 + 20;
  return (
    <>
      <Svg>
        <Quay x1={80} x2={1840} y={800} bollards={[180, 660, 1260, 1760]} />
        {/* the three faint cranes, one per berth */}
        {S.on('10.40s') && !S.on('15.04s', 12) ? BERTH.map((bx, i) => {
          const o = (S.lin('10.40s', 8, i * 3) * (0.75 + 0.25 * Math.sin((S.f - S.at('10.40s')) / 2 + i))) * (1 - S.lin('15.04s', 12));
          return <Crane key={i} x={bx} y={800} w={260} h={560} drop={150} c={C.slate} o={0.5 * o} labelS={26} />;
        }) : null}
        {craneO > 0 ? <Crane x={craneX} y={800} w={300} h={600} drop={170 + 110 * dip} o={craneO} label="length" labelS={34} /> : null}
        {LISTS.map((L, i) => {
          const o = S.on('0.48s', i * 4) ? S.ease('0.48s', 22, i * 4) : 0;
          return <Ship key={i} x={BERTH[i] - 270 + (1 - o) * -120} y={DECK} w={540} o={o} />;
        })}
      </Svg>
      {/* grey labels on the faint cranes */}
      {S.on('10.40s') && !S.on('15.04s', 12) ? BERTH.map((bx, i) => (
        <div key={i} style={{position: 'absolute', left: bx - 200, top: 104, width: 400, textAlign: 'center', opacity: 0.85 * S.lin('10.40s', 8, i * 3) * (1 - S.lin('15.04s', 12))}}>
          <div style={txt(30, 700, C.slate, true)}>length</div>
          <div style={{...txt(26, 600, C.slate), fontStyle: 'italic'}}>{SUFFIX[i]}</div>
        </div>
      )) : null}
      {/* deck cargo: small gold containers */}
      {LISTS.map((L, i) => {
        const sx = S.on('0.48s', i * 4) ? S.ease('0.48s', 22, i * 4) : 0;
        const widths = L.items.map(t => Math.max(84, t.length * 17 + 34));
        const tot = widths.reduce((a, b) => a + b, 0) + (L.items.length - 1) * 12;
        let cx = BERTH[i] + 30 - tot / 2 + (1 - sx) * -120;
        return L.items.map((t, k) => {
          const w = widths[k], left = cx; cx += w + 12;
          const o = S.on(L.at, k * 3) ? S.ease(L.at, 12, k * 3) : 0;
          const lit = serving === i ? 1 : 0;
          return (
            <div key={`${i}-${k}`} style={{position: 'absolute', left, top: DECK - 70 + (1 - o) * -30, width: w, height: 66, opacity: o, borderRadius: 6, boxSizing: 'border-box', border: `2.5px solid ${lit ? C.blue : rgba(C.gold, 0.8)}`, background: `repeating-linear-gradient(90deg, ${rgba('#ffffff', 0.05)} 0 3px, transparent 3px 14px), ${lit ? '#4a3d24' : '#2c2820'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.gold, true)}}>{t}</div>
          );
        });
      })}
      {/* placards at the bows; on "type" they lift off and slide into the crane's cab */}
      {LISTS.map((L, i) => {
        if (!S.on('7.36s', i * 3)) return null;
        const o = S.ease('7.36s', 14, i * 3);
        const p = S.on(plT[i]) ? S.ease(plT[i], 24) : 0;
        const x0 = BERTH[i] - 120, y0 = DECK + 92;
        const x = lerp(x0, cabX - 90, p), y = lerp(y0, cabY - 6, p) - Math.sin(Math.PI * p) * 80;
        const sc = lerp(1, 0.0, clamp01((p - 0.82) / 0.18));
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, opacity: o * (p > 0.98 ? 0 : 1), transform: `scale(${Math.max(0.3, sc)})`, transformOrigin: 'center'}}>
            <Plac s={30}>{L.ty}</Plac>
          </div>
        );
      })}
      {/* the cab's α slot */}
      {S.on('22.88s') ? (
        <div style={{position: 'absolute', left: cabX - 44, top: cabY - 2, width: 88, height: 44, borderRadius: 8, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.18 + 0.25 * (S.on('25.40s') ? 1 - S.lin('25.40s', 16) : 0)), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('22.88s', 10), ...txt(30, 700, C.teal, true)}}>α</div>
      ) : null}
      {/* the counts */}
      {COUNTS.map(([n, k], i) => (
        <In key={i} at={k} x={BERTH[i] + 196} y={DECK + 80} w={80} from="pop"><div style={txt(60, 800, C.gold, true)}>{n}</div></In>
      ))}
      <Cap at="24.12s" y={880} c={C.teal} s={40}>the type is just another argument</Cap>
      <Illus x={100} y={968} at="0.48s" />
    </>
  );
};

// ---------------------------------------------------------------- S0-2
const ROAD: {n: string; t: string; c: string; at: string}[] = [
  {n: '1', t: 'types as arguments', c: C.teal, at: '2.00s'},
  {n: '2', t: 'lists', c: C.violet, at: '7.52s'},
  {n: '3', t: 'letting Lean find the type', c: C.blue, at: '13.44s'},
  {n: '4', t: 'a toolkit: Option, pairs, sums', c: C.gold, at: '18.40s'},
  {n: '5', t: 'when Lean says no', c: C.red, at: '26.00s'},
];
export const F02: React.FC = () => {
  const {S, e} = useP();
  const title = e('0.00s', 24);
  const fillFirst = e('28.00s', 14);
  const CX = 460, CY = 410, CW = 1000;
  return (
    <>
      {/* the title along a container's side */}
      <div style={{position: 'absolute', left: 200, top: 120, width: 1520, height: 220, opacity: title, transform: `translateY(${(1 - title) * 30}px)`, borderRadius: 12, border: '3px solid #5d6676', boxSizing: 'border-box',
        background: `repeating-linear-gradient(90deg, ${rgba('#ffffff', 0.05)} 0 4px, transparent 4px 22px), linear-gradient(180deg, #2b313d, #222731)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{...txt(104, 800, C.text), letterSpacing: 1}}>Any Type Will Do</div>
        <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: 26, borderLeft: '3px solid #5d6676'}} />
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 26, borderRight: '3px solid #5d6676'}} />
      </div>
      {/* the manifest clipboard */}
      <In at="0.40s" x={CX} y={CY} w={CW} h={590} from="up">
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 18, background: '#e9e4d8', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', boxSizing: 'border-box', padding: '64px 50px 20px'}}>
          <div style={{position: 'absolute', left: CW / 2 - 110, top: -18, width: 220, height: 46, borderRadius: 10, background: '#8e97a8', border: '3px solid #5d6676'}} />
          <div style={{position: 'absolute', left: 50, top: 22, ...txt(28, 800, '#3a404d'), letterSpacing: 5, textTransform: 'uppercase'}}>manifest</div>
          {ROAD.map((r, i) => {
            const o = S.on(r.at) ? S.ease(r.at, 16) : 0;
            const filled = i === 0 ? fillFirst : 0;
            return (
              <div key={i} style={{position: 'relative', height: 96, borderBottom: '2px solid #c4bdad', display: 'flex', alignItems: 'center', gap: 24}}>
                <div style={{width: 40, height: 40, borderRadius: 6, border: `4px solid ${r.c}`, background: rgba(r.c, 0.15 + 0.85 * filled), opacity: Math.max(0.25, o), boxSizing: 'border-box', flexShrink: 0, filter: 'brightness(0.85)'}} />
                <div style={{...txt(40, 700, '#5d6676', true)}}>{r.n} ·</div>
                <div style={{...txt(40, 700, '#2a2f3a'), opacity: o, clipPath: `inset(0 ${(1 - o) * 100}% 0 0)`}}>{r.t}</div>
              </div>
            );
          })}
        </div>
      </In>
      <Illus x={1490} y={420} at="0.40s" />
    </>
  );
};
