// Scenes for section 6: Outro (S6-1 three ingredients in the drawer, S6-2 the wall of every slice)
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {C, MONO, rgba, useS, H, rnd as random} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {Drawer, Shelf, Vol, hv, lerp, clamp01, bell, txt, Txt, PrintImg, Bridge, LoopGlyph} from '../motifs';

// ---------------------------------------------------------------- S6-1
export const F23: React.FC = () => {
  const S = useS();
  const DX = 120, DY = 800, DW = 1680;
  const slide = S.ease('2.96s', 22);
  const tw = (DW - 80) / 4;
  const tabs = [
    {t: 'the algorithm', c: C.blue, p: 1},
    {t: 'the promise', c: C.violet, p: 1},
    {t: 'the loop', c: C.violet, loop: true, p: 1},
    {t: 'any ordered type', c: C.violet, p: 1},
  ];
  const cardX = (i: number) => DX + 40 + i * tw - 6;
  const Card: React.FC<{i: number; k: string; children: React.ReactNode}> = ({i, k, children}) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 20);
    return (
      <div style={{position: 'absolute', left: cardX(i), top: lerp(150, 300, p), width: tw - 18, height: 520, opacity: clamp01(p * 2), boxSizing: 'border-box', borderRadius: 14, background: '#ece5d6', borderTop: `8px solid ${C.violet}`, padding: '20px 22px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>{children}</div>
    );
  };
  const row = (c: React.ReactNode, k?: string) => (!k || S.on(k)) ? <div style={{marginTop: 18, opacity: k ? S.lin(k, 10) : 1, ...txt(28, 600, '#2a2d35'), whiteSpace: 'normal'}}>{c}</div> : null;
  const code = (t: string) => <span style={{fontFamily: MONO, fontSize: 26, color: '#4b3a8c', fontWeight: 700}}>{t}</span>;
  return (
    <>
      <H color={C.violet}>Three ingredients</H>
      {S.on('2.96s') ? (
        <>
          <Card i={1} k="s1">
            <div style={{...txt(32, 800, '#2a2d35'), whiteSpace: 'normal'}}>a two-part contract</div>
            {row(<>{code('(^v)@')} in order</>)}
            {row(<>{code('permutation_of(v@)')}</>, '8.80s')}
          </Card>
          <Card i={2} k="s2">
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}><LoopGlyph s={30} /><div style={{...txt(32, 800, '#2a2d35'), whiteSpace: 'normal'}}>an invariant that mirrors it</div></div>
            {row('sorted prefix')}
            {row(<div><div>a permutation of a snapshot</div><div style={{marginTop: 10}}><PrintImg w={170} h={124} /></div></div>, '16.16s')}
          </Card>
          <Card i={3} k="s3">
            <div style={{...txt(32, 800, '#2a2d35'), whiteSpace: 'normal'}}>a logical order</div>
            {row(<>{code('DeepModel')} + {code('OrdLogic')}</>)}
          </Card>
          <Drawer x={DX} y={DY} w={DW} tabs={tabs} slide={slide} />
          <div style={{opacity: slide}}>
            <Shelf x={DX + 50} y={DY - 50} w={70} gap={20} k={28} items={[{v: 1}, {v: 2}, {v: 3}]} hat={1} hatY={DY - 50 - 140 - 80} />
          </div>
        </>
      ) : null}
      {S.on('24.64s') ? (
        <>
          <Bridge x1={cardX(3) + 40} x2={cardX(3) + 280} y={720} p={S.ease('24.64s', 18)} rise={40} />
          <div style={{position: 'absolute', left: cardX(3) + 300, top: 690, opacity: S.lin('24.64s', 10, 10), ...txt(40, 800, C.blue, true)}}>&lt;=</div>
          <div style={{position: 'absolute', left: cardX(3) + 24, top: 600, width: 330, opacity: S.lin('24.64s', 10), ...txt(26, 600, '#4b3a8c'), fontStyle: 'italic', whiteSpace: 'normal'}}>linked to the comparison the code runs</div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2
const CODE11 = [
  'pub fn gnome_sort(v: &mut [usize]) {',
  '    let mut n = 0;',
  '    while n < v.len() {',
  '        if n == 0 || v[n - 1] <= v[n] {',
  '            n += 1;',
  '        } else {',
  '            v.swap(n - 1, n);',
  '            n -= 1;',
  '        }',
  '    }',
  '}',
];
const SPEC: Record<number, {t: string; m: 'k' | 'h'}[]> = {
  0: [{t: '#[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()', m: 'k'}, {t: '          ==> (^v)@[i] <= (^v)@[j])]', m: 'k'}, {t: '#[ensures((^v)@.permutation_of(v@))]', m: 'k'}],
  1: [{t: '    let old_v = snapshot! { v };', m: 'h'}],
  2: [{t: '    #[invariant(forall<i, j> 0 <= i && i < j && j < n@', m: 'k'}, {t: '                ==> v@[i] <= v@[j])]', m: 'k'}, {t: '    #[invariant(v@.permutation_of((**old_v)@))]', m: 'k'}],
};

const FX = 960, FY = 220, FW = 900, FH = 760;
const CWW = 220, CHH = 152;
const C0X = FW / 2 - CWW / 2, C0Y = 2 * CHH;

const MiniShelf: React.FC<{vals: number[]; num?: boolean; sorted?: number; glow?: number; cardLit?: number}> = ({vals, num, sorted = 0, glow = 0, cardLit = 0}) => {
  const W = 44, G = 12;
  const order = vals.map((v, i) => ({v, i})).sort((a, b) => a.v - b.v || a.i - b.i);
  const target = vals.map((_, i) => order.findIndex(o => o.i === i));
  const x0 = (CWW - (vals.length * (W + G) - G)) / 2;
  return (
    <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 12, background: '#1d2027', border: `2px solid ${glow ? rgba(C.gold, glow) : C.line}`}}>
      {vals.map((v, i) => <Vol key={i} x={x0 + lerp(i, target[i], sorted) * (W + G)} y={124} w={W} v={v} h={24 + 17 * v} num={!!num} fs={22} />)}
      <div style={{position: 'absolute', left: 14, right: 14, top: 124, height: 8, borderRadius: 3, background: '#7a6247'}} />
      <div style={{position: 'absolute', right: 10, top: 10, width: 26, height: 20, borderRadius: 4, background: cardLit ? rgba(C.green, 0.3 + 0.7 * cardLit) : '#ece5d6', opacity: 0.85}} />
    </div>
  );
};

export const F24: React.FC = () => {
  const S = useS();
  const lines: {t: string; m: 'c' | 'k' | 'h'; at?: string; c?: string}[] = [];
  CODE11.forEach((t, i) => {
    if (i === 0) SPEC[0].forEach(l => lines.push({...l, at: '1.84s', c: l.m === 'k' ? C.violet : undefined}));
    if (i === 1) SPEC[1].forEach(l => lines.push({...l, at: '1.84s'}));
    if (i === 2) SPEC[2].forEach(l => lines.push({...l, at: '1.84s', c: l.m === 'k' ? C.violet : undefined}));
    lines.push({t, m: 'c'});
  });
  const t0 = S.at('5.36s'), t1 = S.at('9.20s');
  const tiling = S.f >= t0 && S.f < t1 + 8;
  const grow = clamp01((S.f - t0) / 90);
  const wallO = S.on('9.20s') ? S.lin('9.20s', 8) : 0;
  const end = S.ease('s2', 20);
  const sortP = S.ease('12.32s', 22);
  const cardP = S.on('14.56s') ? bell(S.lin('14.56s', 30)) : 0;
  const cells: {i: number; j: number; vals: number[]}[] = [];
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
    const n = i === 0 && j === 0 ? 3 : 3 + Math.floor(random(`n${i}${j}`) * 2);
    cells.push({i, j, vals: i === 0 && j === 0 ? [3, 1, 2] : Array.from({length: n}, (_, q) => 1 + Math.floor(random(`v${i}${j}${q}`) * 5))});
  }
  const tested = (i: number, j: number) => (i === 0 && j === 0) || (i === 1 && j === 0) || (i === 0 && j === 1) || (i === -1 && j === 0);
  return (
    <>
      <div style={{opacity: 1 - end}}>
        <CodeCard x={70} y={200} w={850} s={22} gut lines={lines} />
        <Txt x={80} y={790} at="1.84s" s={28} w={600} c={C.dim} italic>11 lines of Rust, 5 of specification</Txt>
      </div>
      {wallO < 1 ? <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, opacity: 1 - 0.75 * end, transform: `scaleY(${1 - 0.55 * end})`, transformOrigin: '50% 50%'}}>
        {(
          <>
            {[-2, -1, 0, 1, 2].map(j => (true) ? (
              <Fx key={j} x={0} y={C0Y + j * CHH} w={FW} h={CHH} effects={tiling ? [tile({horizontal: true, vertical: false})] : []}>
                <div style={{position: 'absolute', left: C0X, top: 0, width: CWW, height: CHH}}><MiniShelf vals={j === 0 ? [3, 1, 2] : cells.find(c => c.i === 0 && c.j === j)!.vals} num={!S.on('5.36s')} /></div>
              </Fx>
            ) : null)}
            {tiling ? <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle ${150 + grow * 560}px at ${FW / 2}px ${FH / 2}px, rgba(22,24,29,0) 92%, ${C.bg} 100%)`}} /> : null}
            {!tiling ? <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}><div style={{position: 'absolute', left: C0X - 2, top: C0Y - 2, width: CWW + 4, height: CHH + 4, borderRadius: 12, boxShadow: `0 0 0 1400px ${C.bg}`}} /></div> : null}
          </>
        )}
      </div> : null}
      <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, opacity: 1 - 0.75 * end, transform: `scaleY(${1 - 0.55 * end})`, transformOrigin: '50% 50%', overflow: 'hidden'}}>
        {wallO > 0 ? cells.map(({i, j, vals}) => (
          <div key={`${i}${j}`} style={{position: 'absolute', left: C0X + i * CWW, top: C0Y + j * CHH, width: CWW, height: CHH, opacity: wallO}}>
            <MiniShelf vals={vals} sorted={sortP} glow={tested(i, j) && !S.on('12.32s') ? 1 : 0} cardLit={cardP} num={i === 0 && j === 0} />
          </div>
        )) : null}
      </div>
      <Illus x={FX} y={FY - 40} t="illustration" at="5.36s" />
      {S.on('9.20s') && !S.on('12.32s') ? <div style={{position: 'absolute', left: FX + 230, top: FY + FH + 10, opacity: S.lin('9.20s', 10), ...txt(30, 700, C.gold)}}>the ones you'd test: a tiny part of the wall</div> : null}
      <Txt x={FX + 230} y={FY + FH + 10} at="12.32s" s={30} w={700} c={C.green} out="s2">every one sorted, nothing lost</Txt>
      {S.on('16.00s') ? <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: S.lin('16.00s', 12), transform: `translateY(${(1 - S.ease('16.00s', 16)) * 30}px)`, ...txt(130, 800, C.text)}}>In Order,</div> : null}
      {S.on('17.04s') ? <div style={{position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', opacity: S.lin('17.04s', 12), transform: `translateY(${(1 - S.ease('17.04s', 16)) * 30}px)`, ...txt(130, 800, C.text)}}>Nothing Lost</div> : null}
    </>
  );
};
