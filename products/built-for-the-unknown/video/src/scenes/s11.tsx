// Scenes for section 11: Who asks what (S11-1, S11-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Lb, lerp, txt} from '../motifs';

// S11-1: a grid that fills column by column
const COLS = ['consumers and end users', 'regulators and certifiers', 'developers', 'researchers'];
const ROWS = ['understanding', 'use', 'commercialization', 'public interest'];
const RC = [C.teal, C.blue, C.gold, C.violet];
// [column, row, key]
const FILLS: [number, number, string][] = [
  [0, 1, '6.64s'], [0, 2, '10.80s'], [0, 3, '14.68s'],
  [1, 0, '17.68s'], [1, 2, '21.88s'], [1, 3, '22.72s'],
  [2, 0, '25.28s'], [2, 1, '26.96s'], [2, 2, '28.72s'],
  [3, 0, '31.84s'], [3, 1, '33.04s'], [3, 3, '34.80s'],
];
const COLK = ['s1', 's2', 's3', 's4'];
export const F33: React.FC = () => {
  const S = useS();
  const GX = 500, CW = 340, GAP = 14, GY = 390, RH = 136;
  const cx = (c: number) => GX + c * (CW + GAP);
  const ry = (r: number) => GY + r * (RH + GAP);
  const active = COLK.reduce((a, k, i) => (S.on(k) ? i : a), -1);
  return (
    <>
      <H color={C.slate} at="0.10s">Who asks what</H>
      {/* column heads */}
      {COLS.map((t, c) => (
        <In key={t} at="0.48s" d={c * 3} x={cx(c)} y={250} w={CW} h={120} from="down">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${c === active ? C.text : C.slate}`, background: rgba(C.slate, c === active ? 0.22 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 14px', ...txt(30, 800, C.text), whiteSpace: 'normal'}}>{t}</div>
        </In>
      ))}
      {/* row heads */}
      {ROWS.map((t, r) => (
        <In key={t} at="2.72s" d={r * 3} x={100} y={ry(r)} w={370} h={RH} from="left">
          <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 10, boxSizing: 'border-box', ...txt(32, 700, RC[r])}}>{t}</div>
        </In>
      ))}
      {/* empty cells */}
      {S.on('2.72s') ? ROWS.map((_, r) => COLS.map((__, c) => (
        <div key={`${r}${c}`} style={{position: 'absolute', left: cx(c), top: ry(r), width: CW, height: RH, boxSizing: 'border-box', borderRadius: 12, border: `2px dashed ${rgba(C.line, 1)}`, opacity: S.ease('2.72s', 12, 6)}} />
      ))) : null}
      {/* fills */}
      {FILLS.map(([c, r, k]) => {
        if (!S.on(k)) return null;
        const p = S.ease(k, 12);
        return (
          <div key={`${c}${r}`} style={{position: 'absolute', left: cx(c), top: ry(r), width: CW, height: RH, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${RC[r]}`, background: rgba(RC[r], 0.2 * p), opacity: p, transform: `scale(${lerp(0.85, 1, p)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text)}}>{ROWS[r]}</div>
        );
      })}
    </>
  );
};

// S11-2: a question tree that re-weights itself
type Leaf = {t: string; k: string; x: number};
const BR: {t: string; k: string; y: number; c: string; leaves: Leaf[]}[] = [
  {t: 'company', k: '8.08s', y: 330, c: C.blue, leaves: [
    {t: 'certifiable', k: '9.60s', x: 720}, {t: 'reliable', k: '10.72s', x: 930}, {t: 'right price', k: '11.84s', x: 1100},
    {t: 'known capabilities', k: '13.64s', x: 1310}, {t: 'limitations', k: '14.52s', x: 1620},
  ]},
  {t: 'user', k: '15.76s', y: 590, c: C.teal, leaves: [
    {t: 'useful', k: '17.36s', x: 720}, {t: 'safe', k: '18.28s', x: 960}, {t: 'secure', k: '19.00s', x: 1160},
    {t: 'effective', k: '19.52s', x: 1320}, {t: 'trusted', k: '20.96s', x: 1520},
  ]},
  {t: 'public', k: '22.40s', y: 870, c: C.violet, leaves: [
    {t: 'legally', k: '23.84s', x: 720}, {t: 'ethically', k: '24.60s', x: 900}, {t: 'morally', k: '25.36s', x: 1110},
    {t: 'acceptable?', k: '26.08s', x: 1290},
  ]},
];
export const F34: React.FC = () => {
  const S = useS();
  const big = (t: string) => t === 'safe' ? S.ease('31.04s', 16) : t === 'useful' ? S.ease('32.00s', 16) : 0;
  const mid = S.ease('29.44s', 16);
  const size = (t: string) => {
    if (t === 'safe' || t === 'useful') return lerp(30, 46, big(t));
    if (t === 'secure') return 30;
    return lerp(30, 26, mid);
  };
  const BX = 470, RX = 100;
  return (
    <>
      <H color={C.gold} at="0.30s">The questions</H>
      {/* root cards */}
      <In at="3.76s" x={RX} y={500} w={300} from="pop">
        <div style={{borderRadius: 14, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), padding: '14px 18px', textAlign: 'center', ...txt(32, 800, C.gold)}}>why verify?</div>
      </In>
      <In at="5.68s" x={RX} y={610} w={300} from="pop">
        <div style={{borderRadius: 14, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), padding: '14px 18px', textAlign: 'center', ...txt(32, 800, C.gold)}}>what to verify?</div>
      </In>
      <Svg>
        {BR.map(b => {
          if (!S.on(b.k)) return null;
          const p = S.ease(b.k, 14);
          const x0 = RX + 300, y0 = 595;
          return <path key={b.t} d={`M${x0},${y0} C${x0 + 40},${y0} ${BX - 40},${b.y + 30} ${lerp(x0, BX, p)},${lerp(y0, b.y + 30, p)}`} stroke={b.c} strokeWidth={4} fill="none" />;
        })}
        {BR.map(b => b.leaves.map((l, i) => {
          if (!S.on(l.k)) return null;
          const p = S.ease(l.k, 10);
          const x0 = i === 0 ? BX + 190 : b.leaves[i - 1].x + 20;
          return i === 0 ? <line key={l.t} x1={x0} y1={b.y + 30} x2={lerp(x0, l.x, p)} y2={b.y + 30} stroke={b.c} strokeWidth={3} opacity={0.7} /> : null;
        }))}
        {/* capabilities ↔ useful, limitations → liability */}
        {S.on('34.64s') ? <path d={`M1450,${330 + 64} C1400,480 880,470 ${lerp(1450, 790, S.ease('34.64s', 16))},${lerp(394, 572, S.ease('34.64s', 16))}`} stroke={C.green} strokeWidth={4} fill="none" strokeDasharray="12 8" /> : null}
        {S.on('38.96s') ? <path d={`M1720,${330 + 64} C1880,520 1860,660 ${lerp(1720, 1790, S.ease('38.96s', 14))},${lerp(394, 720, S.ease('38.96s', 14))}`} stroke={C.violet} strokeWidth={4} fill="none" strokeDasharray="12 8" /> : null}
      </Svg>
      {BR.map(b => (
        <In key={b.t} at={b.k} d={8} x={BX} y={b.y} w={190} from="left">
          <div style={{borderRadius: 12, background: b.c, padding: '8px 0', textAlign: 'center', ...txt(30, 800, C.bg)}}>{b.t}</div>
        </In>
      ))}
      {BR.map(b => b.leaves.map(l => {
        const sz = size(l.t);
        return (
          <In key={l.t} at={l.k} x={l.x} y={b.y + 30 - sz * 0.85} from="pop">
            <span style={{display: 'inline-block', padding: `${sz * 0.22}px ${sz * 0.5}px`, borderRadius: 12, border: `2.5px solid ${rgba(b.c, 0.8)}`, background: rgba(b.c, 0.13), ...txt(sz, 700, C.text)}}>{l.t}</span>
          </In>
        );
      }))}
      <Lb at="31.04s" d={4} x={960} y={660} s={28} c={C.red} wt={800}>critical</Lb>
      <Lb at="32.00s" d={4} x={720} y={660} s={28} c={C.red} wt={800}>critical</Lb>
      <Lb at="29.44s" d={4} x={1160} y={660} s={26} c={C.dim} wt={700}>often matters</Lb>
      <In at="38.96s" d={10} x={1540} y={720} from="pop">
        <div style={{borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.15), padding: '8px 16px', ...txt(28, 700, C.violet)}}>liability understood</div>
      </In>
    </>
  );
};
