// Scenes for section 4: for loops (S4-1 the drawer and the rail, S4-2 three gauges under a ceiling)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Svg, Arrow} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {Report, Cells, txt, lerp, clamp01, bell, Cap, Lab, ly, cx} from '../motifs';

const DESUGAR = [
  'let iter_old = snapshot! { it };',
  'let mut produced = snapshot! { ::creusot_std::logic::Seq::empty() };',
  '#[invariant(I)]',
  'loop {',
  '    match ::std::iter::Iterator::next(&mut it) {',
  '        Some(elem) => {',
  '            produced = snapshot! { produced.inner()',
  '                .concat(::creusot_std::logic::Seq::singleton(elem)) };',
  '            let PAT = elem;',
  '            BODY',
  '        },',
  '        None => break,',
  '    }',
  '}',
];

/** The storage drawer labelled iter: a cabinet with a drawer front; open 0..1 shows its items. */
const Drawer: React.FC<{x: number; y: number; items: number[]; open: number; label?: string; s?: number}> = ({x, y, items, open, label = 'iter', s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 280 * s, height: 190 * s}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 10 * s, border: `3px solid ${rgba(C.text, 0.55)}`, background: '#2a2620'}} />
    <div style={{position: 'absolute', left: 14 * s, right: 14 * s, top: 50 * s + 30 * s * open, height: 110 * s, borderRadius: 8 * s, border: `2px solid ${rgba(C.text, 0.5)}`, background: '#3a342b', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 * s}}>
      {items.map(v => <div key={v} style={{width: 46 * s, height: 46 * s, borderRadius: 8 * s, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26 * s, 700, C.text, true)}}>{v}</div>)}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 8 * s, textAlign: 'center', ...txt(28 * s, 700, C.blue, true)}}>{label}</div>
  </div>
);

export const F16: React.FC = () => {
  const S = useS();
  const B = S.ease('s1', 26);
  // phase layouts: A (centre stage) → B (right column)
  const DX = lerp(220, 1320, B), DY = lerp(480, 290, B);
  const RX = lerp(720, 1320, B), RY = lerp(540, 560, B), RW = 520;
  // the rail's contents
  const t0 = S.at('11.84s');
  const fed = S.on('11.84s') ? Math.min(4, Math.floor((S.f - t0) / 14) + 1) : 0;
  const demo = S.on('7.76s') && !S.on('11.08s') ? bell(S.lin('7.76s', 50)) : 0; // push 0 out and back
  const again = S.on('19.60s') ? bell(S.lin('19.60s', 24)) : 0;
  const railItems = S.on('11.84s') ? [0, 1, 2, 3].slice(0, fed) : [];
  const inDrawer = [0, 1, 2, 3].filter(v => !railItems.includes(v));
  const snap = S.on('21.84s') ? S.ease('21.84s', 14) : 0;
  const free = S.ease('25.60s', 16);
  const photo = S.on('30.92s') ? S.ease('30.92s', 16) : 0;
  const CS = 24, CY = 300;
  const lines = [
    ...DESUGAR.slice(0, 2).map(t => ({t, m: 'h' as const})),
    {t: 'produces(iter_old, produced, iter)', m: 'h' as const, at: '25.60s', c: C.teal},
    {t: 'inv(produced)', m: 'h' as const, at: '25.60s', c: C.teal},
    ...DESUGAR.slice(2).map((t, i) => ({t, m: (i === 0 ? 'k' : t.includes('snapshot') || t.includes('.concat') ? 'h' : 'c') as any})),
  ];
  const hl = [
    {at: '18.72s', a: 7, b: 7, c: C.gold, until: '19.60s'},
    {at: '19.60s', a: 9, b: 10, c: C.teal, until: '21.84s'},
    {at: '30.92s', a: 3, b: 3, c: C.teal, until: '36.48s'},
    {at: '36.48s', a: 4, b: 4, c: C.teal, until: '38.96s'},
  ];
  return (
    <>
      <H color={C.teal}>for loops and produced</H>
      <In at="1.04s" x={lerp(100, 1320, B)} y={lerp(270, 220, B)} from="down">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={{padding: '8px 18px', borderRadius: 10, background: '#111318', border: `2px solid ${C.line}`, ...txt(30, 600, C.text, true)}}><span style={{color: '#d6a8e8'}}>for</span> i <span style={{color: '#d6a8e8'}}>in</span> <span style={{color: '#f2c38b'}}>0</span>..<span style={{color: '#f2c38b'}}>4</span> {'{ … }'}</span>
        </div>
      </In>
      <Illus x={lerp(500, 1320, B)} y={lerp(280, 182, B)} t="for example" at="1.04s" />
      {/* drawer and rail */}
      <In at="4.72s" x={0} y={0} w={1920} h={1080} from="fade">
        <Drawer x={DX} y={DY} items={inDrawer.filter(v => !(v === 0 && demo > 0.3))} open={Math.max(demo, S.on('11.84s') && fed < 4 ? 0.6 : 0, again)} />
        <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: 110}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 84, height: 10, borderRadius: 5, background: rgba(C.teal, 0.8)}} />
          <div style={{position: 'absolute', left: 0, top: lerp(-54, 100, B), ...txt(30, 700, C.teal, true)}}>produced</div>
          {railItems.map((v, i) => (
            <div key={v} style={{position: 'absolute', left: 30 + i * 120, top: 4, width: 76, height: 76, borderRadius: 10, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text, true), transform: `translateY(${(1 - S.ease(t0 + i * 14, 10)) * -30}px)`}}>{v}</div>
          ))}
          {demo > 0.3 ? <div style={{position: 'absolute', left: 30, top: 4, width: 76, height: 76, borderRadius: 10, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.2), opacity: (demo - 0.3) / 0.7, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text, true)}}>0</div> : null}
          {S.on('11.08s') && !S.on('11.84s') ? <div style={{position: 'absolute', left: 30, top: 10, ...txt(48, 700, C.dim, true)}}>[ ]</div> : null}
          {snap > 0 ? <div style={{position: 'absolute', left: -16, top: -16, right: -16, height: 170, border: `6px solid ${C.teal}`, borderRadius: 6, boxShadow: `0 0 0 4px ${rgba('#ffffff', 0.15)}`, opacity: snap}} /> : null}
          {snap > 0 ? <div style={{position: 'absolute', right: -16, top: 164, opacity: snap}}><Chip color={C.teal} size={26}>snapshot</Chip></div> : null}
        </div>
        {/* pass counter */}
        {S.on('11.84s') ? (
          <div style={{position: 'absolute', left: lerp(RX + RW + 40, RX, B), top: lerp(RY + 10, RY + 276, B), ...txt(32, 700, C.text)}}>
            passes: <span style={{fontFamily: MONO, color: C.gold}}>{fed}</span>
            {S.on('40.20s') ? <span style={{...txt(30, 700, C.gold), marginLeft: 14, opacity: S.lin('40.20s', 10)}}>finished passes</span> : null}
          </div>
        ) : null}
      </In>
      <Cap at="7.76s" x={lerp(720, 1320, B)} y={640} w={600} s={32} c={C.teal} out="s1">handed out so far</Cap>
      <Cap at="23.76s" x={1320} y={RY + 222} w={520} s={28} c={C.teal}>exists only for the proof</Cap>
      {/* the desugaring */}
      <CodeCard x={100} y={CY} w={1170} s={CS} gut at="s1" title="shortened" lines={lines} hl={hl} />
      <In at="27.20s" x={820} y={ly(CY, CS, 2) + 36} from="left"><Chip color={C.teal} size={24}>added for free</Chip></In>
      {/* iter_old: a photo of the full drawer at the start */}
      {photo > 0 ? (
        <div style={{position: 'absolute', left: 1636, top: 296, opacity: photo, transform: `rotate(-4deg)`, padding: 8, background: '#e8e3d9', borderRadius: 4, boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>
          <div style={{width: 190, height: 130, background: '#2a2620', position: 'relative'}}>
            <div style={{position: 'absolute', inset: 0, transform: 'scale(0.62)', transformOrigin: '0 0'}}><Drawer x={6} y={6} items={[0, 1, 2, 3]} open={0} label="iter" /></div>
          </div>
          <div style={{...txt(22, 700, '#2a2620', true), textAlign: 'center', marginTop: 4}}>iter_old</div>
        </div>
      ) : null}
      {S.on('30.92s') ? (
        <Svg>
          <Arrow x1={1740} y1={490} x2={1790} y2={RY + 40} at="30.92s" d={10} color={C.teal} w={4} bend={-30} />
          <path d={`M ${RX + RW - 10},${RY + 44} L ${RX + 20},${RY + 44}`} stroke={C.teal} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('30.92s', 10, 20)} />
          <Arrow x1={RX + 10} y1={RY + 40} x2={DX + 40} y2={DY + 196} at="33.08s" color={C.teal} w={4} bend={40} />
        </Svg>
      ) : null}
      {S.on('33.08s') ? <Lab x={DX + 150} y={DY + 196} s={26} c={C.teal} o={S.lin('33.08s', 10)}>iter, now</Lab> : null}
      {S.on('38.96s') ? <div style={{position: 'absolute', left: RX, top: RY + 176, opacity: S.lin('38.96s', 10), ...txt(30, 700, C.teal, true)}}>produced.len() = <span style={{color: C.gold}}>4</span></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2
const STRIP = [0, 4, 0, 7, 2, 0];
export const F17: React.FC = () => {
  const S = useS();
  const X = 100, Y = 270, s = 28;
  const BASE = 930, UNIT = 52;
  const t0 = S.at('17.84s');
  const step = S.on('17.84s') ? Math.min(6, Math.floor((S.f - t0) / 18) + 1) : 0;
  const prod = S.on('17.84s') ? step : S.on('8.24s') ? 2 : 0;
  const cnt = S.on('17.84s') ? STRIP.slice(0, step).filter(v => v === 0).length : S.on('5.76s') ? 1 : 0;
  const gx = [1060, 1300, 1540];
  const lvl = (v: number) => v * UNIT;
  const reach = S.on('27.04s') ? bell(S.lin('27.04s', 30)) : 0;
  const cmp = S.on('32.68s') ? S.ease('32.68s', 14) : 0;
  const gauge = (i: number, v: number, c: string, label: string, at: string, max = 6, glow = 0) => S.on(at) ? (
    <div key={i} style={{position: 'absolute', left: gx[i] - 50, top: BASE - max * UNIT - 10, width: 100, height: max * UNIT + 10, opacity: S.lin(at, 12)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '14px 14px 6px 6px', border: `3px solid ${rgba(c, 0.6)}`, background: rgba(c, 0.05), boxShadow: glow > 0 ? `0 0 ${30 * glow}px ${rgba(c, 0.8)}` : undefined}} />
      <div style={{position: 'absolute', left: 6, right: 6, bottom: 6, height: Math.max(0, lvl(v) - 8) * S.ease(at, 18), borderRadius: 8, background: rgba(c, 0.75), transition: 'none'}} />
      <div style={{position: 'absolute', left: -70, right: -70, top: max * UNIT + 22, textAlign: 'center', ...txt(26, 700, c, true)}}>{label}</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: lvl(v) + 8, textAlign: 'center', ...txt(30, 800, C.text, true)}}>{v}</div>
    </div>
  ) : null;
  return (
    <>
      <H color={C.violet}>Counting, safely</H>
      <CodeCard x={X} y={Y} w={820} s={s} gut at="2.40s" title="sketch" lines={[
        {t: '#[ensures(result@ <= v@.len())]', m: 'k'},
        {t: 'fn count_zeros(v: &[i32]) -> usize {', m: 'c'},
        {t: '    let mut count = 0;', m: 'c'},
        {t: '    #[invariant(count@ <= produced.len())]', m: 'k'},
        {t: '    for i in 0..v.len() {', m: 'c'},
        {t: '        if v[i] == 0 { count += 1; }', m: 'c'},
        {t: '    }', m: 'c'},
        {t: '    count', m: 'c'},
        {t: '}', m: 'c'},
      ]} hl={[{at: '4.40s', a: 4, b: 4, c: C.violet, until: 's1'}, {at: '17.84s', a: 6, b: 6, c: C.blue, until: '22.56s'}, {at: '29.32s', a: 1, b: 1, c: C.violet}]} />
      <In at="11.76s" x={X} y={725} w={820} from="up">
        <div style={{display: 'inline-block', padding: '8px 16px', borderRadius: 10, border: `2px solid ${rgba(C.violet, 0.6)}`, background: rgba(C.violet, 0.08), ...txt(26, 600, C.text)}}>the same invariant as <span style={{fontFamily: MONO, color: C.violet}}>count_degree</span>, knights-tour test</div>
      </In>
      {/* the slice */}
      <In at="2.40s" x={X} y={820} w={700} h={90} from="up">
        <Cells x={0} y={0} vals={STRIP} cw={92} h={76} s={32} col={i => (step > i && STRIP[i] === 0 ? C.teal : C.blue)} lift={i => (step === i + 1 && S.on('17.84s') && !S.on('22.56s') ? 10 : 0)} />
      </In>
      <Illus x={X + 570} y={842} t="for example" at="2.40s" />
      {/* the ceiling */}
      {S.on('15.92s') ? (
        <>
          <div style={{position: 'absolute', left: 980, top: 470, width: 760 * S.ease('15.92s', 16), height: 5, background: C.red, borderRadius: 3}} />
          <Lab x={1600} y={480} s={28} c={C.red} mono o={S.lin('15.92s', 10, 8)}>usize::MAX</Lab>
          <Lab x={1000} y={480} s={24} c={C.dim} o={S.lin('15.92s', 10, 8)}>far above everything below</Lab>
        </>
      ) : null}
      <Report x={1000} y={260} w={700} fn="count_zeros" at="15.92s" s={26} rows={[{t: 'count += 1', sub: 'does not overflow', st: [['25.04s', 'ok']]}]} />
      {/* the gauges */}
      {gauge(0, cnt, C.teal, 'count@', '5.76s')}
      {gauge(1, prod, C.violet, 'produced.len()', '8.24s', 6, reach)}
      {gauge(2, 6, C.blue, 'v@.len()', '22.56s', 6, reach)}
      {cmp > 0 ? <div style={{position: 'absolute', left: gx[0] + 50, top: BASE - 3 * UNIT - 2, width: (gx[2] - gx[0] - 100) * cmp, height: 0, borderTop: `3px dashed ${C.violet}`}} /> : null}
      {cmp > 0 ? (
        <div style={{position: 'absolute', left: gx[2] + 70, top: BASE - 3 * UNIT - 30, opacity: cmp, padding: '6px 18px', borderRadius: 999, background: C.bg, border: `3px solid ${C.violet}`, ...txt(36, 800, C.violet, true)}}>3 &lt;= 6</div>
      ) : null}
    </>
  );
};
