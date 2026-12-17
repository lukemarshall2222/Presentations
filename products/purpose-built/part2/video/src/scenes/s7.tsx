// Scenes for section 7: Designing for change (S7-1 .. S7-3)
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, rgba, useS, Svg, In} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Bx, ChipIcon, Stand, Chair, txt, clamp01, lerp} from '../motifs';
import {B3, cen} from './s4';

// S7-1: likely changes reprinted in halftone dots; safe bets solid
const FLB = {x: 60, y: 560, w: 250, h: 300};
const LCDB = {x: 1580, y: 260, w: 280, h: 200};
const stripe = (i: number) => ({x: FLB.x + 14, y: FLB.y + 70 + i * 74, w: FLB.w - 28, h: 62});
/** A part that passes under the halftone gradient on key k (effect window until wEnd), then keeps a plain dotted fill. */
const Dotted: React.FC<{b: {x: number; y: number; w: number; h: number}; k: string; wEnd: number; children: React.ReactNode}> = ({b, k, wEnd, children}) => {
  const S = useS();
  const on = S.on(k);
  const p = S.ease(k, 26);
  const fxOn = on && S.f <= wEnd;
  const after = S.f > wEnd;
  return (
    <>
      <Fx x={b.x} y={b.y} w={b.w} h={b.h} effects={fxOn ? [halftoneLinearGradient({colorMode: 'source', firstStopDotSize: 30, secondStopDotSize: 7, firstStopPosition: [-0.05, 0.5], secondStopPosition: [lerp(2, 0.95, p), 0.5], gridSize: 14})] : []}>
        <div style={{position: 'absolute', inset: 0, opacity: after ? 0.25 : 1}}>{children}</div>
      </Fx>
      {after ? (
        <svg width={b.w} height={b.h} style={{position: 'absolute', left: b.x, top: b.y}}>
          <defs>
            <pattern id={`dots-${b.x}-${b.y}`} width={14} height={14} patternUnits="userSpaceOnUse"><circle cx={7} cy={7} r={3.2} fill={rgba(C.slate, 0.9)} /></pattern>
            <linearGradient id={`g-${b.x}-${b.y}`} x1="0" x2="1"><stop offset="0" stopColor="white" stopOpacity={1} /><stop offset="1" stopColor="white" stopOpacity={0.45} /></linearGradient>
            <mask id={`m-${b.x}-${b.y}`}><rect width={b.w} height={b.h} fill={`url(#g-${b.x}-${b.y})`} /></mask>
          </defs>
          <rect width={b.w} height={b.h} rx={12} fill={`url(#dots-${b.x}-${b.y})`} mask={`url(#m-${b.x}-${b.y})`} />
        </svg>
      ) : null}
    </>
  );
};
export const F20: React.FC = () => {
  const S = useS();
  const back = S.ease('0.36s', 16);
  const wEnd = S.at('14.90s');
  const exact = S.on('24.08s') ? 0.45 + 0.55 * Math.abs(Math.cos((S.f - S.at('24.08s')) / 3.2)) * (S.f - S.at('24.08s') < 40 ? 1 : 0) + (S.f - S.at('24.08s') >= 40 ? 0.55 : 0) : 1;
  const rim = S.ease('26.64s', 20), close = S.ease('29.40s', 12);
  const lines: [string, string][] = [['spi', 'fdrv'], ['fdrv', 'images'], ['fdrv', 'text'], ['images', 'rendering'], ['text', 'rendering'], ['gen', 'rendering'], ['rendering', 'sbuf'], ['sbuf', 'par'], ['rendering', 'bl'], ['bl', 'pwm']];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: back}}>
      <div style={{position: 'absolute', left: 330, top: 200, width: 1190, height: 700, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.08)}}>
        <div style={{position: 'absolute', left: 18, top: 10, ...txt(28, 700, C.slate)}}>Processor</div>
      </div>
      <Svg>
        {lines.map(([a, b], i) => { const [ax, ay] = cen(B3[a]), [bx, by] = cen(B3[b]); return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={rgba(C.dim, 0.5)} strokeWidth={3} />; })}
        <line x1={FLB.x + FLB.w} y1={785} x2={B3.spi.x} y2={785} stroke={C.copper} strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={1490} y1={330 + i * 12} x2={1580} y2={330 + i * 12} stroke={C.copper} strokeWidth={3} />)}
        <line x1={1490} y1={735} x2={1580} y2={735} stroke={C.copper} strokeWidth={5} />
      </Svg>
      {Object.entries(B3).map(([id, b]) => <Bx key={id} x={b.x} y={b.y} w={b.w} h={b.h} c={b.c} s={b.t.length > 12 ? 26 : 30}>{b.t}</Bx>)}
      <Bx x={1580} y={690} w={280} h={90} c={C.slate} s={30}>Backlight</Bx>
      {/* the changeable parts, each on its own copy layer */}
      <Dotted b={FLB} k="7.28s" wEnd={wEnd}>
        <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.slate}`, background: '#2d323c'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 12, textAlign: 'center', ...txt(32, 700, C.text)}}>Flash</div>
        </div>
      </Dotted>
      {[0, 1, 2].map(i => {
        const st = stripe(i);
        const inner = <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 8, background: '#3a3550', border: `2.5px solid ${C.lilac}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text)}}>{['Version', 'Image data', 'Font data'][i]}</div>;
        return i === 0 ? <div key={i} style={{position: 'absolute', left: st.x, top: st.y, width: st.w, height: st.h}}>{inner}</div> : <Dotted key={i} b={st} k={i === 1 ? '11.36s' : '12.48s'} wEnd={wEnd}>{inner}</Dotted>;
      })}
      <Dotted b={LCDB} k="9.68s" wEnd={wEnd}>
        <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.slate}`, background: '#2d323c'}}>
          <div style={{position: 'absolute', left: 16, top: 16, right: 16, bottom: 52, borderRadius: 8, background: C.bg, border: `2px solid ${C.slate}`}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', ...txt(28, 700, C.text)}}>LCD</div>
        </div>
      </Dotted>
      {/* "how they're stored": the borders between the stripes go dotted */}
      {S.on('14.16s') ? <Svg>{[0, 1].map(i => <line key={i} x1={FLB.x + 10} x2={FLB.x + FLB.w - 10} y1={stripe(i).y + 68} y2={stripe(i).y + 68} stroke={C.gold} strokeWidth={4} strokeDasharray="3 7" strokeLinecap="round" opacity={S.ease('14.16s', 10)} />)}</Svg> : null}
      {/* the question */}
      <In at="6.00s" x={420} y={112} w={1080} from="down">
        <div style={{textAlign: 'center', background: rgba(C.gold, 0.12), border: `2.5px solid ${C.gold}`, borderRadius: 14, padding: '6px 20px', ...txt(38, 800, C.gold)}}>What is going to change?</div>
      </In>
      <In at="7.28s" x={40} y={370}><Pill c={C.gold} s={24}>likely to change</Pill></In>
      <In at="9.68s" x={1600} y={470}><Pill c={C.gold} s={24}>likely to change</Pill></In>
      <In at="11.36s" x={40} y={430}><Pill c={C.gold} s={24}>image, font data</Pill></In>
      {/* safe bets */}
      <In at="17.84s" x={1600} y={200}><Pill c={C.blue} s={24}>safe bet: a display</Pill></In>
      <In at="18.72s" x={20} y={300}><Pill c={C.blue} s={22}>safe bet: flash for pictures</Pill></In>
      <In at="22.56s" x={B3.spi.x - 20} y={B3.spi.y + 100}><Pill c={C.blue} s={24}>safe bet: SPI</Pill></In>
      <Lb at="15.84s" x={600} y={920} w={640} s={30} c={C.blue} center>some things are safe bets</Lb>
      {S.on('24.08s') ? <div style={{position: 'absolute', left: FLB.x, top: FLB.y - 56, width: FLB.w, textAlign: 'center', opacity: exact, ...txt(24, 700, C.dim)}}>this exact chip</div> : null}
      {/* harden: teal rims between each dotted part and the code that uses it */}
      {rim > 0 ? <Svg>
        <rect x={FLB.x + FLB.w + 12} y={FLB.y + 40} width={14} height={(FLB.h - 80) * rim} rx={6} fill={rgba(C.teal, 0.4 + 0.6 * close)} stroke={C.teal} strokeWidth={2} />
        <rect x={LCDB.x - 26} y={LCDB.y + 10} width={14} height={(LCDB.h - 20) * rim} rx={6} fill={rgba(C.teal, 0.4 + 0.6 * close)} stroke={C.teal} strokeWidth={2} />
      </Svg> : null}
    </div>
  );
};

// S7-2: the part on the music stand stays while the chip in the chair changes; the four-place checklist
const THUMB = [
  // organigram: one box used by only one other box
  <g key="1"><rect x={45} y={8} width={50} height={26} rx={5} fill="none" stroke={C.blue} strokeWidth={3} /><line x1={70} y1={34} x2={70} y2={58} stroke={C.dim} strokeWidth={3} /><rect x={45} y={58} width={50} height={26} rx={5} fill="none" stroke={C.teal} strokeWidth={3} /></g>,
  // layering: two boxes always used together, one bar over them
  <g key="2"><rect x={10} y={10} width={120} height={22} rx={5} fill={rgba(C.teal, 0.4)} stroke={C.teal} strokeWidth={3} /><rect x={10} y={40} width={56} height={40} rx={5} fill="none" stroke={C.slate} strokeWidth={3} /><rect x={74} y={40} width={56} height={40} rx={5} fill="none" stroke={C.slate} strokeWidth={3} /></g>,
  // tangled
  <g key="3">{[[20, 20], [120, 20], [20, 75], [120, 75]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="none" stroke={C.blue} strokeWidth={3} />)}<path d="M20,20 L120,75 M120,20 L20,75 M20,20 L120,20 M20,75 L120,75 M20,20 L20,75" stroke={C.red} strokeWidth={2.5} /></g>,
  // neighbours with a short interface
  <g key="4"><rect x={8} y={30} width={50} height={36} rx={5} fill="none" stroke={C.blue} strokeWidth={3} /><rect x={82} y={30} width={50} height={36} rx={5} fill="none" stroke={C.blue} strokeWidth={3} /><line x1={58} y1={48} x2={82} y2={48} stroke={C.teal} strokeWidth={5} /></g>,
];
export const F21: React.FC = () => {
  const S = useS();
  const stand = S.ease('1.44s', 16);
  const swapOut = S.ease('12.32s', 16), swapIn = S.ease('12.32s', 18, 12);
  const enc = S.ease('15.80s', 14);
  const screen = S.ease('19.20s', 20);
  const SX = 330, SY = 300, CHX = 700, CHY = 700;
  const items: {k: string; t: string; sub?: React.ReactNode}[] = [
    {k: '22.80s', t: 'used by only one other box', sub: <><div style={{opacity: S.ease('26.80s', 10)}}>change together? combine</div><div style={{opacity: S.ease('28.64s', 10)}}>change apart? don't</div></>},
    {k: '29.60s', t: 'always used together', sub: <div style={{opacity: S.ease('33.84s', 10), color: C.teal, fontWeight: 800}}>hardware abstraction layer</div>},
    {k: '36.40s', t: 'tangled: break apart or group'},
    {k: '40.56s', t: 'fits in a few sentences: draw an interface', sub: <div style={{display: 'flex', gap: 10, marginTop: 4}}>{S.on('45.68s') ? <Pill c={C.green} s={22}>reuse</Pill> : null}{S.on('46.40s') ? <Pill c={C.green} s={22}>testing</Pill> : null}</div>},
  ];
  return (
    <>
      <Svg>
        {stand > 0 ? <g opacity={stand}>
          <Stand x={SX} y={SY} w={340} edge={enc > 0 ? C.teal : C.slate} />
          <Chair x={CHX} y={CHY} s={1.1} />
        </g> : null}
        {S.on('3.44s') ? <g opacity={S.ease('3.44s', 12)} transform={`translate(${swapOut * 340},${0})`}><g opacity={1 - swapOut}><ChipIcon x={CHX} y={CHY - 62} w={150} h={96} /></g></g> : null}
        {swapIn > 0 ? <g transform={`translate(${(1 - swapIn) * -300},0)`} opacity={swapIn}><ChipIcon x={CHX} y={CHY - 96} w={96} h={164} pins={3} /></g> : null}
        {screen > 0 ? <line x1={545} y1={lerp(560, 260, screen)} x2={545} y2={lerp(560, 860, screen)} stroke={C.teal} strokeWidth={5} strokeDasharray="14 10" /> : null}
      </Svg>
      {/* the part on the stand */}
      {stand > 0 ? (
        <div style={{position: 'absolute', left: SX - 140, top: SY + 14, width: 280, height: 190, opacity: stand, borderRadius: 6, background: rgba(C.text, 0.07), border: `2px solid ${rgba(C.text, 0.35)}`, padding: '10px 16px', boxSizing: 'border-box'}}>
          <svg width={248} height={170} style={{position: 'absolute', left: 16, top: 10}}>{[0, 1, 2, 3, 4].map(i => <line key={i} x1={0} x2={248} y1={120 + i * 9} y2={120 + i * 9} stroke={rgba(C.dim, 0.35)} strokeWidth={1.5} />)}</svg>
          <div style={{position: 'relative', ...txt(36, 800, C.teal), opacity: S.ease('5.12s', 10)}}>flash</div>
          <div style={{position: 'relative', ...txt(28, 600, C.text), opacity: S.ease('9.48s', 10)}}>stores bytes</div>
          <div style={{position: 'relative', ...txt(28, 600, C.text), opacity: S.ease('10.80s', 10)}}>gives them back</div>
        </div>
      ) : null}
      <Lb at="3.44s" x={CHX - 120} y={CHY + 130} w={240} s={24} c={C.dim} wt={600} center>this exact part</Lb>
      <Illus x={CHX - 90} y={CHY + 176} at="3.44s" />
      <Lb at="14.40s" x={SX - 160} y={SY - 60} w={320} s={30} c={C.green} center>✓ no rewrite</Lb>
      <Lb at="15.80s" x={SX - 160} y={SY + 560} w={320} s={32} c={C.teal} center>encapsulation</Lb>
      <Lb at="19.20s" x={SX - 160} y={SY + 610} w={420} s={24} c={C.dim} wt={600} wrap center>interfaces that don't depend on what's behind them</Lb>
      {/* the checklist */}
      <In at="20.80s" x={880} y={180} w={960} h={800} from="right">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 20, border: `2.5px solid ${rgba(C.dim, 0.5)}`, background: rgba(C.panel, 0.9), padding: '18px 26px'}}>
          <div style={{...txt(26, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>four places to look</div>
          {items.map((it, i) => S.on(it.k) ? (
            <div key={i} style={{display: 'flex', gap: 22, alignItems: 'flex-start', marginTop: 22, opacity: S.ease(it.k, 12)}}>
              <svg width={140} height={92} style={{flexShrink: 0, background: rgba(C.bg, 0.6), borderRadius: 10}}>{THUMB[i]}</svg>
              <div>
                <div style={{...txt(32, 700, C.text), whiteSpace: 'normal'}}>{i + 1}. {it.t}</div>
                {it.sub ? <div style={{...txt(26, 600, C.dim), whiteSpace: 'normal', marginTop: 4}}>{it.sub}</div> : null}
              </div>
            </div>
          ) : null)}
        </div>
      </In>
    </>
  );
};

// S7-3: blinds closing over the parallel interface; a tangle of six counted and gathered into four
const R4 = [{x: 1000, t: 'Text and fonts'}, {x: 1215, t: 'Images'}, {x: 1430, t: 'LCD'}, {x: 1645, t: 'Backlight'}];
const RY = 700, RW = 190, RHh = 96;
export const F22: React.FC = () => {
  const S = useS();
  const L = {x: 240, y: 300, w: 420, h: 300};
  const hide = S.ease('5.76s', 20);
  const b0 = S.at('7.28s'), b1 = S.at('8.56s');
  const prog = S.f < b0 ? 1 : S.f > b1 ? 0 : 1 - (S.f - b0) / (b1 - b0);
  const fxOn = S.f >= b0 && S.f <= b1 + 2;
  const closed = S.f > b1 + 2;
  const bar = S.ease('10.24s', 14);
  const feel = S.ease('4.08s', 16), meet = S.ease('11.52s', 14);
  const parY = lerp(L.y + L.h + 16, L.y + L.h - 110, hide);
  // right: Rendering over four boxes
  const rend = S.ease('12.80s', 14);
  const lift = S.ease('13.76s', 16) * (1 - S.ease('21.28s', 16));
  const reach = S.ease('17.76s', 20), tangle = S.on('19.44s');
  const gather = S.ease('22.40s', 14);
  const four = S.on('22.96s');
  const pairs: [number, number][] = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  const cx = (i: number) => R4[i].x + RW / 2;
  const open = (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: L.w, height: L.h, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${C.blue}`, background: `linear-gradient(180deg, ${rgba(C.blue, 0.28)}, ${rgba(C.blue, 0.12)}), ${C.bg}`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', ...txt(34, 700, C.text)}}>LCD</div>
      </div>
      <div style={{position: 'absolute', left: 60, top: parY - L.y, width: L.w - 120, height: 70, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.teal}`, background: `${rgba(C.teal, 0.3)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text)}}>Parallel I/O</div>
      <svg width={L.w} height={L.h + 200} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {Array.from({length: 8}, (_, i) => <line key={i} x1={90 + i * 34} y1={parY - L.y + 72} x2={90 + i * 34} y2={hide > 0 ? L.h - 8 : L.h + 200} stroke={C.copper} strokeWidth={4} />)}
      </svg>
    </div>
  );
  return (
    <>
      {/* left: the LCD and the interface it hides */}
      <Svg>
        {feel > 0 ? [[120, 420], [800, 380], [800, 640]].map(([x, y], i) => {
          const tx = meet > 0 ? (x < 400 ? L.x : L.x + L.w) : (x < 400 ? L.x + 30 : L.x + L.w - 30);
          const ty = meet > 0 ? L.y + 40 : parY + 35;
          const stop = meet > 0 ? 1 : 0.82;
          return <line key={i} x1={x} y1={y} x2={lerp(x, tx, feel * stop)} y2={lerp(y, ty, feel * stop)} stroke={meet > 0 ? C.teal : rgba(C.dim, 0.7)} strokeWidth={3} strokeDasharray="8 8" />;
        }) : null}
      </Svg>
      {feel > 0 ? [[40, 390, 'Images'], [810, 350, 'Rendering'], [810, 610, 'Backlight']].map(([x, y, t]) => <Bx key={t as string} x={x as number} y={y as number} w={170} h={64} c={C.blue} s={26} o={0.5 + 0.5 * feel}>{t}</Bx>) : null}
      {S.on('1.28s') ? (
        <>
          {closed ? (
            <div style={{position: 'absolute', left: L.x, top: L.y, width: L.w, height: L.h, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${C.blue}`, background: `linear-gradient(180deg, ${rgba(C.blue, 0.28)}, ${rgba(C.blue, 0.12)}), ${C.bg}`}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: lerp(14, 120, bar), textAlign: 'center', ...txt(34, 700, C.text)}}>LCD</div>
              <div style={{position: 'absolute', left: 8, right: 8, top: lerp(60, 8, bar), height: lerp(L.h - 70, 56, bar), borderRadius: 10, background: bar > 0 ? rgba(C.teal, 0.45) : 'transparent', backgroundImage: bar < 1 ? `repeating-linear-gradient(180deg, ${rgba(C.teal, 0.5)} 0 ${lerp(26, 6, bar)}px, transparent ${lerp(26, 6, bar)}px ${lerp(30, 7, bar)}px)` : undefined, border: `2px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, C.text)}}>{bar > 0.8 ? 'LCD interface' : ''}</div>
            </div>
          ) : null}
          {!closed ? <Fx x={L.x} y={L.y} w={L.w} h={L.h + 210} effects={fxOn ? [venetianBlinds({progress: clamp01(prog), direction: 'horizontal', slats: 8})] : []} style={{opacity: S.ease('1.28s', 12)}}>
            {fxOn ? <div style={{position: 'absolute', left: 0, top: 0, width: L.w, height: L.h, borderRadius: 16, backgroundImage: `repeating-linear-gradient(180deg, ${rgba(C.teal, 0.5)} 0 26px, transparent 26px 30px)`, border: `4px solid ${C.blue}`, boxSizing: 'border-box'}} /> : null}
            {open}
          </Fx> : null}
        </>
      ) : null}
      <Lb at="5.76s" x={L.x} y={L.y + L.h + 30} w={L.w} s={30} c={C.teal} center>hide it inside the LCD module</Lb>
      <Lb at="10.24s" x={L.x} y={L.y + L.h + 80} w={L.w} s={28} c={C.dim} wt={600} center>everything else sees one LCD interface</Lb>
      {/* right: take Rendering away, and the four reach for each other */}
      <Svg>
        {rend > 0 && !four ? <g opacity={rend * (1 - gather)}>{R4.map((b, i) => <line key={i} x1={cx(i)} y1={RY} x2={cx(i)} y2={430 - 200 * lift + 60} stroke={rgba(C.blue, 0.8)} strokeWidth={4} opacity={1 - lift} />)}</g> : null}
        {reach > 0 ? pairs.map(([a, b], k) => {
          const h = 50 + (b - a) * 55 + (k % 2) * 20;
          const xa = cx(a) + (b - a) * 8, xb = cx(b) - (b - a) * 8;
          const up = gather * (RY - 400);
          return <path key={k} d={`M${xa},${RY} C${xa},${RY - h - up} ${xb},${RY - h - up} ${xb},${RY}`} fill="none" stroke={tangle ? C.red : rgba(C.dim, 0.7)} strokeWidth={4} strokeDasharray="900 900" strokeDashoffset={900 * (1 - reach)} opacity={1 - gather} />;
        }) : null}
        {four ? R4.map((b, i) => <line key={i} x1={cx(i)} y1={RY} x2={cx(i)} y2={490} stroke={C.blue} strokeWidth={5} opacity={S.ease('22.96s', 10)} />) : null}
      </Svg>
      {rend > 0 ? <>
        <Bx x={1020} y={lerp(400, 130, lift)} w={800} h={90} c={C.blue} o={rend * (1 - 0.7 * lift)} s={32}>Rendering</Bx>
        {R4.map((b, i) => <Bx key={i} x={b.x} y={RY} w={RW} h={RHh} c={C.blue} o={rend} s={b.t.length > 8 ? 26 : 30}>{b.t}</Bx>)}
      </> : null}
      {tangle ? <div style={{position: 'absolute', left: 1430, top: 830, opacity: 1}}><Pill c={four ? C.blue : C.red} s={30}>{four ? '4 connections' : '6 connections'}</Pill></div> : null}
      <Lb at="27.20s" x={1000} y={920} w={840} s={34} c={C.text} center>cleaner drawing, cleaner code</Lb>
    </>
  );
};
