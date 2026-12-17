// Scenes for section 4: The tower
import React from 'react';
import {C, M, H, In, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Ex, Badge, Cap, Tower, floorC, Layer, Shelf, Pill, lerp, clamp01, exW, txt, CW} from '../motifs';

/** A leaf on a vine at (x, y) with a label to its right. */
const Leaf: React.FC<{x: number; y: number; t?: string; p: number; s?: number; c?: string; dash?: boolean}> = ({x, y, t, p, s = 28, c = '#6f9a58', dash}) => p > 0 ? (
  <>
    <Layer><path d={`M${x},${y} q22,-22 50,-10 q-20,26 -50,10 Z`} fill={dash ? 'none' : c} stroke={dash ? C.dim : 'none'} strokeDasharray={dash ? '5 5' : undefined} strokeWidth={2} opacity={p} transform={`translate(${x},${y}) scale(${p}) translate(${-x},${-y})`} /></Layer>
    {t ? <div style={{position: 'absolute', left: x + 58, top: y - s * 0.85, opacity: p}}><Badge t={t} s={s} c={M.ty} fill={0.2} style={{background: rgba(C.bg, 0.85)}} /></div> : null}
  </>
) : null;

// ---------------------------------------------------------------- F12 A type for the kinds
export const F12: React.FC = () => {
  const S = useS();
  const TX = 640, TG = 960, TW = 560, FH = 160;
  const fc = (k: number) => floorC(TG, FH, k);
  const flip = S.on('13.84s') && !S.on('tower') ? Math.floor((S.f - S.at('13.84s')) / 12) % 2 : 0;
  // vine 1: t, nat, ∗, □
  const v1 = [
    {at: '26.56s', t: 't', k: 1}, {at: '27.6s', t: 'nat', k: 2}, {at: '28.16s', t: '∗', k: 3}, {at: '29.12s', t: '□', k: 4},
  ];
  const v1x = TX + 60, v2x = TX + 200, v3x = TX + 330;
  const v1top = (() => {
    let y = TG;
    v1.forEach(l => { if (S.on(l.at)) y = lerp(y, fc(l.k) + 10, S.ease(l.at, 12)); });
    return S.on('chain') ? y : TG;
  })();
  const v2 = [{at: '30.64s', t: 'List', k: 2, d: 0}, {at: '30.64s', t: '∗ → ∗', k: 3, d: 12}, {at: '30.64s', t: '□', k: 4, d: 24}];
  const v2top = S.on('30.64s') ? lerp(fc(2) + 50, fc(4) + 10, S.ease('30.64s', 30)) : fc(2) + 50;
  return (
    <>
      <H color={M.kd}>A type for the kinds</H>
      <In at={0} x={120} y={250}><Ex t={S.on('4.16s') ? '∗ → ∗ : □' : '∗ → ∗ : ?'} s={48} cols={S.on('4.16s') ? {8: M.kd} : {8: C.dim}} /></In>
      <Cap x={420} y={262} at="4.16s" s={28} c={M.kd}>box: the type of all kinds</Cap>
      <In at="7.04s" x={120} y={330}><Ex t="∗ : □" s={48} /></In>
      <In at="9.44s" x={120} y={410}><Ex t="(∗ → ∗) → ∗ : □" s={48} /></In>
      <In at="9.44s" d={6} x={120} y={480}><Ex t="∗ → ∗ → ∗ : □   …" s={36} /></In>
      {/* the sorts */}
      <In at="sorts" x={120} y={580}><div style={{display: 'flex', gap: 18, alignItems: 'center'}}><Pill t={<Ex t="∗" s={40} />} c={M.kd} /><Pill t={<Ex t="□" s={40} />} c={M.kd} /><span style={txt(28, 700, M.kd)}><i>the sorts</i></span></div></In>
      <In at="13.84s" x={120} y={670}><div style={{display: 'flex', gap: 18, alignItems: 'center'}}><Pill t={<Ex t={S.on('tower') ? 's' : flip ? '□' : '∗'} s={40} />} c={M.kd} solid={false} /><span style={txt(26, 600, C.dim)}><i>s stands for either</i></span></div></In>
      {/* the tower */}
      <Tower x={TX} y={TG} w={TW} fh={FH} p={[S.ease('18s', 14), S.ease('19.04s', 14), S.ease('21.28s', 14), S.ease('22.32s', 14)]} o={S.lin('tower', 10)} s={26} />
      {/* the climbing vine */}
      <Shelf x={120} y={790} items={[{t: 't : nat'}]} s={30} o={S.lin('chain', 12)} />
      <Illus x={300} y={800} t="for example" at="chain" />
      {S.on('chain') ? <Layer><path d={`M${v1x},${TG} L${v1x},${v1top}`} stroke="#6f9a58" strokeWidth={5} strokeLinecap="round" /></Layer> : null}
      {v1.map((l, i) => <Leaf key={i} x={v1x} y={fc(l.k) + 10} t={l.t} p={S.ease(l.at, 12)} />)}
      {/* a window box on floor 2 */}
      {S.on('30.64s') ? (
        <>
          <Layer o={S.lin('30.64s', 8)}><rect x={v2x - 40} y={fc(2) + 50} width={80} height={22} rx={4} fill="#8a6a4a" /><path d={`M${v2x},${fc(2) + 50} L${v2x},${v2top}`} stroke="#6f9a58" strokeWidth={5} strokeLinecap="round" /></Layer>
          {v2.map((l, i) => <Leaf key={i} x={v2x} y={fc(l.k) + 10} t={l.t} p={S.ease(l.at, 12, l.d)} />)}
        </>
      ) : null}
      {/* nothing has type List */}
      {S.on('none') ? (
        <>
          <div style={{position: 'absolute', left: v2x - 50, top: fc(1) - 40, width: 140, height: 80, borderRadius: 10, border: `3px dashed ${C.dim}`, opacity: S.lin('none', 12)}} />
          <Cap x={v2x - 60} y={fc(1) + 44} at="none" s={22}>no term has type List</Cap>
        </>
      ) : null}
      {S.on('34.72s') ? (
        <>
          <Layer><path d={`M${v3x},${TG} L${v3x},${lerp(TG, fc(2) + 10, S.ease('34.72s', 16))}`} stroke="#6f9a58" strokeWidth={5} strokeLinecap="round" /></Layer>
          <Leaf x={v3x} y={fc(1) + 10} p={S.ease('34.72s', 12, 6)} />
          <Leaf x={v3x} y={fc(2) + 10} t="List nat" p={S.ease('34.72s', 12)} s={24} />
          <Cap x={v3x + 58} y={fc(1) - 10} at="34.72s" d={8} s={22}>a term</Cap>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F13 The roof
const REG = [
  {r: 'sort', t: '∗', at: '13.6s'},
  {r: 'var', t: 'x', at: '14.48s'},
  {r: 'form', t: 'A → B', at: '15.44s'},
  {r: 'appl', t: 'M N', at: '16.24s'},
  {r: 'abst', t: 'λx : A. M', at: '17.44s'},
  {r: 'weak, conv', t: 'its premiss’s subject', at: '18.48s', prose: true},
];
export const F13: React.FC = () => {
  const S = useS();
  const RX = 880, RY = 250, RW = 920;
  const scan = S.ease('21.28s', 30);
  return (
    <>
      <H color={M.kd}>The roof</H>
      <Tower x={130} y={930} w={260} fh={112} names={false} ghost5={S.on('0.96s') ? S.lin('0.96s', 10) * (1 - S.lin('2.4s', 14)) : 0} roof={S.ease('24.88s', 18)} />
      <In at="4.4s" x={460} y={300}><div style={{display: 'flex', alignItems: 'center', gap: 10}}><Ex t="□ :" s={40} /><div style={{width: 60, height: 50, borderRadius: 10, border: `3px dashed ${C.dim}`}} /></div></In>
      <In at="7.04s" x={460} y={380}><div style={{display: 'flex', alignItems: 'center', gap: 10}}><Ex t="M → □ :" s={40} /><div style={{width: 60, height: 50, borderRadius: 10, border: `3px dashed ${C.dim}`}} /></div></In>
      <Cap x={460} y={450} at="7.04s" d={10} s={24}>never derivable</Cap>
      {/* the register of descent */}
      {S.on('why') ? (
        <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: 700, opacity: S.lin('why', 12), borderRadius: 8, background: '#ece6d6', boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
          <div style={{padding: '16px 30px 4px', ...txt(22, 800, '#7a6a48'), letterSpacing: 3, textTransform: 'uppercase'}}>register</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '6px 30px 10px', borderBottom: '2px solid #bcae8c'}}>
            <Ex t="□" s={40} c="#b0306c" />
            <span style={txt(26, 600, '#5a513d')}>parent:</span>
            <div style={{width: 260, borderBottom: '2px dashed #9b8f70', height: 24}} />
          </div>
          <div style={{display: 'flex', padding: '12px 30px 6px', ...txt(22, 800, '#7a6a48'), letterSpacing: 2, textTransform: 'uppercase'}}><div style={{width: 260}}>rule</div><div>what it concludes about</div></div>
          {REG.map((e, i) => S.on(e.at) ? (
            <div key={i} style={{display: 'flex', alignItems: 'center', padding: '8px 30px', opacity: S.lin(e.at, 10), borderBottom: '1px solid #d6ccb3'}}>
              <div style={{width: 260}}><Ex t={`(${e.r})`} s={28} c="#3b3a35" /></div>
              {e.prose ? <span style={txt(28, 600, '#3b3a35')}><i>{e.t}</i>, copied down</span> : <Ex t={e.t} s={32} c="#2f2a5a" />}
            </div>
          ) : null)}
          {scan > 0 ? <div style={{position: 'absolute', left: 300, top: 180 + scan * 440, width: 560, height: 3, background: '#b0306c', opacity: 1 - S.lin('roof', 10)}} /> : null}
          <div style={{position: 'absolute', left: 300, bottom: 26, opacity: S.lin('22.16s', 10), ...txt(28, 700, '#b0306c')}}>no entry is □</div>
        </div>
      ) : null}
      <Cap x={130} y={950} at="24.88s" s={30} c={M.kd} it={false} wt={700}>four floors, and a roof</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F14 Pause and try: what kind?
const Q = [
  {e: 'λα : ∗ → ∗. α', a: '(∗ → ∗) → (∗ → ∗)', at: '3.72s', fill: '17.61s'},
  {e: 'λα : ∗. λβ : ∗ → ∗. β(β α)', a: '∗ → (∗ → ∗) → ∗', at: '6.24s', fill: '22.09s'},
  {e: '(∗ → ∗) → ∗', a: '□', at: '8.96s', fill: '28.81s'},
];
export const F14: React.FC = () => {
  const S = useS();
  const QS = 32, TX = 1100, TG = 960, TW = 440, FH = 150;
  const fc = (k: number) => floorC(TG, FH, k);
  const towerO = S.lin('first', 12);
  // chips that travel to the tower: [text, fromX, fromY, floor, slot, key]
  const chips: {t: string; x0: number; y0: number; k: number; dy: number; at: string}[] = [
    {t: Q[0].e, x0: 140, y0: 290, k: 2, dy: -30, at: '17.61s'},
    {t: Q[0].a, x0: 600, y0: 290, k: 3, dy: -46, at: '17.61s'},
    {t: Q[1].e, x0: 140, y0: 450, k: 2, dy: 20, at: '22.09s'},
    {t: Q[1].a, x0: 600, y0: 450, k: 3, dy: -6, at: '22.09s'},
    {t: Q[2].e, x0: 140, y0: 610, k: 3, dy: 34, at: '26.93s'},
    {t: Q[2].a, x0: 600, y0: 610, k: 4, dy: -14, at: '28.81s'},
  ];
  return (
    <>
      <H color={M.kd} sub="what is the kind (or sort) of each?">Your turn</H>
      {Q.map((q, i) => (
        <In key={i} at={q.at} x={110} y={270 + i * 160} w={950} h={120}>
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 18, background: rgba(C.panel2, 0.9), border: `2px solid ${rgba(C.line, 1)}`, borderLeft: `8px solid ${M.ty}`}}>
            <Ex t={q.e} s={QS} />
            <Ex t=":" s={QS} />
            <div style={{minWidth: 120, padding: '4px 12px', borderRadius: 12, border: `2.5px ${S.on(q.fill) ? 'solid' : 'dashed'} ${rgba(M.kd, 0.85)}`, background: S.on(q.fill) ? rgba(M.kd, 0.12) : undefined}}>
              {S.on(q.fill) ? <span style={{opacity: S.lin(q.fill, 10)}}><Ex t={q.a} s={QS} /></span> : <Ex t="?" s={QS} c={C.dim} />}
            </div>
          </div>
        </In>
      ))}
      <Cap x={110} y={770} at="pause" s={34} c={M.kd} wt={700}>What kind (or sort) is each?</Cap>
      <Ring x={1760} y={160} />
      <Tower x={TX} y={TG} w={TW} fh={FH} names={false} o={towerO} />
      {towerO > 0 ? [2, 3, 4].map(k => <div key={k} style={{position: 'absolute', left: TX + TW + 16, top: fc(k) - 16, opacity: towerO, ...txt(22, 600, k === 2 ? M.ty : M.kd), whiteSpace: 'nowrap'}}>{['', '', 'types', 'kinds', '□'][k]}</div>) : null}
      {chips.map((c, i) => {
        if (!S.on(c.at)) return null;
        const p = S.ease(c.at, 22, 8);
        const s = c.k === 4 ? 34 : 22;
        const x1 = TX + 70, y1 = fc(c.k) + c.dy - s * 0.65;
        return <Ex key={i} t={c.t} s={s} x={lerp(c.x0, x1, p)} y={lerp(c.y0, y1, p)} o={S.lin(c.at, 8, 8)} />;
      })}
    </>
  );
};
