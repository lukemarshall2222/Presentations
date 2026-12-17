// Scenes for section 9: Values of your own types (S9-1 … S9-4)
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, M, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {CodeCard, Term} from '../kani';
import {Fx, Illus} from '../fx';
import {Cap, Register, Readout, sumRow, verRow, MapStrip, Pin, txt, lerp, clamp01, bell, mo} from '../motifs';

// ---------------------------------------------------------------- S9-1 · Only valid values
const G = 28, GX = 1240, GY = 330; // the bool panel's dot grid: 16 × 16 cells of G px
export const F28: React.FC = () => {
  const S = useS();
  const zeroP = S.on('16.40s') && !S.on('19.68s');
  const fxOn = S.on('22.00s') && !S.on('28.00s');
  const dot = lerp(G * 1.5, 16, S.ease('22.00s', 24));
  const fade = S.ease('23.24s', 20);
  const lit0 = S.lin('26.48s', 8), lit1 = S.lin('27.28s', 8);
  const rise = S.on('35.04s') ? bell(S.lin('35.04s', 40)) : 0;
  const cellO = (i: number) => (i < 2 ? 1 : 1 - fade);
  return (
    <>
      <H color={C.violet}>Only valid values</H>
      {/* u32 */}
      <In at={0} x={0} y={0} from="fade">
        <Register x={100} y={320} n={32} cw={30} h={52} fill={S.ease('13.20s', 10)} label="u32" />
      </In>
      <Cap at="8.80s" x={100} y={392} w={940} s={30} left c={C.text}>4,294,967,296 patterns, every one valid</Cap>
      {/* NonZeroU32 */}
      {S.on('s1') ? (
        <div style={{opacity: S.lin('s1', 10)}}>
          <Register x={100} y={560} n={32} cw={30} h={52} fill={zeroP ? 0 : 1} bits={zeroP ? Array(32).fill(0) : undefined} label="NonZeroU32" o={zeroP ? 0.55 : 1} strike={zeroP ? S.ease('16.40s', 12, 6) : 0} />
          {zeroP ? <div style={{position: 'absolute', left: 100, top: 626, ...txt(26, 700, C.red), opacity: S.lin('16.40s', 8, 8)}}>the all-zero pattern: not a valid value</div> : null}
          {S.on('19.68s') ? <div style={{position: 'absolute', left: 100 + 32 * 28 + 30, top: 566, padding: '2px 12px', borderRadius: 8, border: `2px solid ${C.violet}`, ...txt(28, 800, C.violet, true), opacity: S.lin('19.68s', 8)}}>≠ 0</div> : null}
        </div>
      ) : null}
      {/* the bool panel */}
      {S.on('22.00s') ? (
        <div style={{opacity: S.lin('22.00s', 8)}}>
          <div style={{position: 'absolute', left: GX - 40, top: GY - 90, width: 16 * G + 80, height: 16 * G + 180, borderRadius: 16, background: C.panel, border: `2px solid ${C.line}`}} />
          <div style={{position: 'absolute', left: GX, top: GY - 72, ...txt(30, 700, C.text, true)}}>bool <span style={{fontFamily: 'inherit', color: C.dim, fontSize: 24}}>· a byte: 256 patterns</span></div>
          <Fx x={GX} y={GY} w={17 * G} h={17 * G} effects={fxOn ? [dotGrid({dotSize: dot, gridSize: G, invert: false})] : []}>
            {Array.from({length: 256}, (_, i) => {
              const o = cellO(i);
              if (o <= 0.01) return null;
              const cx = (i % 16 + 0.5) * G, cy = (Math.floor(i / 16) + 0.5) * G;
              return fxOn
                ? <div key={i} style={{position: 'absolute', left: cx - G / 2, top: cy - G / 2, width: G, height: G, background: rgba(C.violet, 0.5 * o)}} />
                : <div key={i} style={{position: 'absolute', left: cx - 8, top: cy - 8, width: 16, height: 16, borderRadius: 99, background: rgba(C.violet, 0.5 * o)}} />;
            })}
          </Fx>
          {[lit0, lit1].map((l, k) => l > 0 ? <div key={k} style={{position: 'absolute', left: GX + k * G + G / 2 - 11, top: GY + G / 2 - 11, width: 22, height: 22, borderRadius: 99, background: C.violet, opacity: l, boxShadow: `0 0 16px ${C.violet}`}} /> : null)}
          {[['26.48s', '0000 0000', 'false'], ['27.28s', '0000 0001', 'true']].map(([k, b, t], i) => S.on(k) ? (
            <div key={i} style={{position: 'absolute', left: GX, top: GY + 16 * G + (i ? 44 : 6), opacity: S.lin(k, 8), ...txt(26, 700, C.text, true)}}>{b} <span style={{color: C.violet}}>{t}</span></div>
          ) : null)}
          {S.on('23.24s') ? <div style={{position: 'absolute', left: GX + 2 * G + 20, top: GY + 2, ...txt(24, 700, C.violet), opacity: S.lin('23.24s', 10, 12)}}>← only two valid</div> : null}
        </div>
      ) : null}
      {/* s3: a pattern tries to rise out of kani::any() and sinks back */}
      {S.on('35.04s') ? (
        <>
          <div style={{position: 'absolute', left: GX + 60, top: 940, padding: '4px 14px', borderRadius: 10, background: rgba(C.violet, 0.15), border: `2px solid ${C.violet}`, ...txt(26, 700, C.violet, true), opacity: S.lin('35.04s', 6)}}>kani::any()</div>
          <div style={{position: 'absolute', left: GX + 280, top: 944 - rise * 80, opacity: S.lin('35.04s', 6) * (1 - S.lin('35.04s', 12, 36)), ...txt(26, 800, C.red, true)}}>0000 0010 ✗</div>
        </>
      ) : null}
      <Cap at="30.64s" x={100} y={760} w={1000} s={34} left c={C.gold}>every pattern the type allows, and only those</Cap>
      <Illus x={100} y={960} at="22.00s" t="illustration · byte grid" />
    </>
  );
};

// ---------------------------------------------------------------- S9-2 · The inventory
const SAFE = [
  {t: '#[kani::proof]', m: 'h'}, {t: '#[kani::unwind(3)]', m: 'h'}, {t: 'pub fn safe_update() {', m: 'h'},
  {t: '    // Empty to start', c: C.dim}, {t: '    let mut inventory = Inventory { inner: VecMap::new() };', m: 'h'}, {t: ''},
  {t: '    // Create non-deterministic variables for id and quantity.', c: C.dim},
  {t: '    let id: ProductId = kani::any();', m: 'k'}, {t: '    let quantity: NonZeroU32 = kani::any();', m: 'k'},
  {t: '    assert!(', m: 'h'}, {t: '        quantity.get() != 0,', m: 'h'}, {t: '        "NonZeroU32 is internally a u32 but it should never be 0."', m: 'h'}, {t: '    );', m: 'h'}, {t: ''},
  {t: '    // Update the inventory and check the result.', c: C.dim},
  {t: '    inventory.update(id, quantity);', m: 'c'}, {t: '    assert!(inventory.get(&id).unwrap() == quantity);', m: 'h'}, {t: '}', m: 'h'},
] as any[];

export const GZ = {x: 100, y: 260, w: 700, rowH: 64};
export const Gazetteer: React.FC<{rows: {id: React.ReactNode; q: React.ReactNode; o?: number; c?: string}[]; o?: number; hdr?: number; tag?: number; children?: React.ReactNode; x?: number; y?: number; w?: number}> = ({rows, o = 1, hdr = 1, tag = 0, children, x = GZ.x, y = GZ.y, w = GZ.w}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 80 + 5 * GZ.rowH, borderRadius: 10, background: '#efe6d0', border: '3px solid #b8ab8a'}} />
    <div style={{position: 'absolute', left: w / 2, top: 10, width: 2, height: 60 + 5 * GZ.rowH, background: '#b8ab8a'}} />
    <div style={{position: 'absolute', left: 24, top: 18, ...txt(28, 800, '#4a4130'), opacity: clamp01(hdr * 2)}}>product id</div>
    <div style={{position: 'absolute', left: w / 2 + 24, top: 18, ...txt(28, 800, '#4a4130'), opacity: clamp01(hdr * 2 - 1)}}>quantity
      {tag > 0 ? <span style={{marginLeft: 12, padding: '0 8px', borderRadius: 6, border: '2px solid #6a4fc0', ...txt(24, 800, '#6a4fc0', true), opacity: tag}}>≠ 0</span> : null}
    </div>
    <div style={{position: 'absolute', left: 12, right: 12, top: 66, height: 2, background: '#b8ab8a'}} />
    {rows.map((r, i) => (
      <div key={i} style={{position: 'absolute', left: 0, top: 76 + i * GZ.rowH, width: w, height: GZ.rowH, opacity: r.o ?? 1}}>
        <div style={{position: 'absolute', left: 24, top: 14, ...txt(30, 700, r.c || '#23262d', true)}}>{r.id}</div>
        <div style={{position: 'absolute', left: w / 2 + 24, top: 14, ...txt(30, 700, r.c || '#23262d', true)}}>{r.q}</div>
      </div>
    ))}
    {children}
  </div>
);

export const F29: React.FC = () => {
  const S = useS();
  const cleared = S.on('16.96s');
  const ex = S.lin('11.92s', 10) * (1 - S.lin('16.96s', 10));
  const fill = S.on('24.80s');
  const rows: {id: React.ReactNode; q: React.ReactNode; o?: number; c?: string}[] = [];
  if (!cleared || S.f < S.at('16.96s') + 10) rows.push({id: '7', q: '3', o: ex});
  else if (fill) [['12', '5'], ['7', '3'], ['40', '1']].forEach(([a, b], i) => rows.push({id: a, q: b, o: S.lin('24.80s', 8, i * 5)}));
  // finger: row by row from "loop."
  const fing = S.on('28.56s') ? Math.min(2, Math.floor((S.f - S.at('28.56s')) / 12)) : -1;
  const put = S.on('32.40s'), got = S.on('34.08s');
  if (put) rows.push({id: 'id', q: 'quantity', o: S.lin('32.40s', 8), c: '#6a4fc0'});
  return (
    <>
      <H color={C.teal}>The inventory</H>
      <Gazetteer rows={rows} hdr={S.lin('3.68s', 10)} tag={S.lin('10.80s', 8)}>
        {fing >= 0 && !S.on('30.48s') ? <div style={{position: 'absolute', left: -2, top: 76 + fing * GZ.rowH + 14, ...txt(32, 800, '#b03a3a'), transform: 'translateX(-40px)'}}>☞</div> : null}
        {got ? (
          <div style={{position: 'absolute', left: 24, top: 76 + 4 * GZ.rowH + 8, padding: '4px 12px', borderRadius: 8, background: rgba(C.violet, 0.15), border: `2px solid ${C.violet}`, opacity: S.lin('34.08s', 8), ...txt(26, 700, C.violet, true)}}>get → quantity ✓</div>
        ) : null}
      </Gazetteer>
      <In at={0} x={GZ.x} y={GZ.y + 80 + 5 * GZ.rowH + 20} w={GZ.w}><div style={{...txt(26, 600, C.dim)}}>{mo('inner: VecMap<ProductId, NonZeroU32>', C.slate)}</div></In>
      {S.on('28.56s') && !S.on('30.48s') ? <div style={{position: 'absolute', left: GZ.x, top: GZ.y + 80 + 5 * GZ.rowH + 70, ...txt(30, 700, C.gold), opacity: S.lin('28.56s', 8)}}>one pass per entry</div> : null}
      <Illus x={GZ.x + GZ.w - 180} y={GZ.y - 46} at="11.92s" t="for example" />
      {/* update / get, before the harness */}
      <In at="11.92s" out="s1" x={900} y={330} from="left"><div style={{padding: '8px 18px', borderRadius: 10, background: rgba(C.teal, 0.12), border: `2px solid ${C.teal}`, ...txt(28, 700, C.text, true)}}>update(7, 3)</div></In>
      <In at="14.00s" out="s1" x={900} y={470} from="left"><div style={{padding: '8px 18px', borderRadius: 10, background: rgba(C.teal, 0.12), border: `2px solid ${C.teal}`, ...txt(28, 700, C.text, true)}}>get(&7) → 3</div></In>
      {S.on('11.92s') && !S.on('s1') ? <Svg><Arrow x1={895} y1={356} x2={GZ.x + GZ.w - 120} y2={GZ.y + 100} at="11.92s" color={C.teal} w={4} bend={-30} /></Svg> : null}
      {S.on('14.00s') && !S.on('s1') ? <Svg><Arrow x1={GZ.x + GZ.w - 60} y1={GZ.y + 130} x2={895} y2={494} at="14.00s" color={C.teal} w={4} bend={30} /></Svg> : null}
      {/* the harness */}
      <CodeCard x={900} y={240} w={940} s={22} gut at="s1" lines={SAFE}
        hl={[{at: '20.24s', a: 8, b: 9, c: C.violet, until: '22.04s'}, {at: '22.04s', a: 10, b: 13, c: C.amber, until: '24.80s'}, {at: '24.80s', a: 2, b: 2, c: C.gold, until: 's3'}, {at: '30.48s', a: 17, b: 17, c: C.teal}]} />
    </>
  );
};

// ---------------------------------------------------------------- S9-3 · Pause: can kani::any() be zero?
export const F30: React.FC = () => {
  const S = useS();
  const plain = S.on('29.11s');
  const zoom = S.ease('22.45s', 30) * (1 - S.ease('s3', 24));
  const slide = S.ease('29.11s', 18);
  const MXp = 100, MYp = 700, MWp = 1720, MHp = 180;
  const cw = lerp(MWp / 64, 150, zoom);
  const n = Math.ceil(MWp / cw) + 1;
  return (
    <>
      <H color={C.violet}>Pause: can {mo('kani::any()')} be zero?</H>
      <CodeCard x={100} y={240} w={860} s={26} lines={[
        {t: plain ? 'let quantity: u32 = kani::any();' : 'let quantity: NonZeroU32 = kani::any();', m: 'k', at: '2.80s'},
        {t: plain ? 'assert!(quantity != 0);' : 'assert!(quantity.get() != 0);', m: 'h', at: '6.24s'},
      ]} hl={[{at: '29.11s', a: 1, b: 1, c: C.red, until: '31.57s'}]} />
      <In at="13.28s" x={100} y={420} w={860} from="fade">
        <div style={{padding: '16px 24px', borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.1), ...txt(32, 700, C.text), whiteSpace: 'normal'}}>{mo('kani::any()')} stands for every value. Can Kani find a zero here?</div>
      </In>
      <Ring x={1760} y={160} />
      {/* the search map */}
      {S.on('10.24s') ? (
        <div style={{opacity: S.lin('10.24s', 10)}}>
          <div style={{position: 'absolute', left: MXp, top: MYp, width: MWp, height: MHp, overflow: 'hidden', borderRadius: 8, background: rgba(C.violet, 0.22), border: `2px solid ${rgba(C.violet, 0.6)}`}}>
            {Array.from({length: n}, (_, i) => {
              const x = (i + slide) * cw;
              return <div key={i} style={{position: 'absolute', left: x, top: 0, width: cw, height: MHp, boxSizing: 'border-box', borderLeft: `1.5px solid ${rgba(C.violet, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.text, true), opacity: 1}}>{zoom > 0.6 ? String(i + 1) : ''}</div>;
            })}
            {slide > 0 ? <div style={{position: 'absolute', left: (slide - 1) * cw, top: 0, width: cw, height: MHp, boxSizing: 'border-box', background: rgba(C.violet, 0.35), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.text, true)}}>{zoom > 0.6 ? '0' : ''}</div> : null}
          </div>
          {/* the edge of the map */}
          <div style={{position: 'absolute', left: MXp - 4 + slide * 0, top: MYp - 20, width: 8, height: MHp + 40, borderRadius: 3, background: C.text, opacity: zoom * (1 - slide)}} />
          {zoom > 0.6 && !plain ? <div style={{position: 'absolute', left: MXp + 2 * 150 + 30, top: MYp + MHp + 16, ...txt(28, 700, C.text), opacity: S.lin('22.45s', 10, 24)}}>the map starts at {mo('1')}: no cell {mo('0')}, nothing to find</div> : null}
          {plain ? <div style={{position: 'absolute', left: MXp + 2 * 150 + 30, top: MYp + MHp + 16, ...txt(28, 700, C.red), opacity: S.lin('29.11s', 10, 10)}}>{mo('u32')}: a cell {mo('0')} at the edge</div> : null}
          <div style={{position: 'absolute', left: MXp, top: MYp + MHp + 16, ...txt(24, 600, C.dim, true), opacity: 1 - zoom}}>{plain ? '0' : '1'}</div>
          <div style={{position: 'absolute', left: MXp + MWp - 220, width: 220, textAlign: 'right', top: MYp + MHp + 16, ...txt(24, 600, C.dim, true), opacity: 1 - zoom}}>4,294,967,295</div>
          {S.on('31.57s') && !S.on('s3') ? <Pin x={MXp + cw / 2} y={MYp + MHp / 2} p={S.sp('31.57s')} /> : null}
        </div>
      ) : null}
      {/* the readouts */}
      <Readout x={1000} y={360} w={820} s={22} at="19.25s" out="31.57s" rows={[sumRow(0, 7, '(1 unreachable)'), verRow(true)]} />
      <Readout x={1000} y={360} w={820} s={22} at="31.57s" out="s3" rows={[{t: 'Failed Checks: assertion failed: quantity != 0', c: M.bad}, sumRow(1, 1)]} />
      <In at="s3" d={3} x={1000} y={360} from="fade"><div style={{...txt(28, 700, C.teal, true)}}>safe_update</div></In>
      <Readout x={1000} y={410} w={820} s={22} at="33.73s" rows={[sumRow(0, 611, '(10 unreachable)'), verRow(true)]} />
      <Cap at="39.41s" y={560} x={1000} w={820} s={36} c={C.gold}>every id, every quantity</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S9-4 · Your own types
const TH = {x: 1060, y: 790};
const ENDS3 = [{y: 650, name: 'One', lab: '0'}, {y: 790, name: 'Two', lab: '1'}, {y: 930, name: 'Three', lab: '_'}];
const EX = 1480;
const trailPt = (k: number, t: number): [number, number] => {
  const ax = TH.x, ay = TH.y, bx = EX, by = ENDS3[k].y, cx = (ax + bx) / 2 - 60, cy = by;
  const u = 1 - t;
  return [u * u * ax + 2 * u * t * cx + t * t * bx, u * u * ay + 2 * u * t * cy + t * t * by];
};
export const F31: React.FC = () => {
  const S = useS();
  const fan = S.ease('13.52s', 16);
  const walkers = Array.from({length: 24}, (_, i) => ({k: i === 6 ? 0 : i === 15 ? 1 : 2, t0: S.at('37.52s') + i * 3}));
  const fadeW = 1 - S.lin('42.24s', 12);
  const tally = [0, 0, 0];
  walkers.forEach(w => { if (S.f >= w.t0 + 20) tally[w.k]++; });
  const lightAll = S.lin('45.04s', 10);
  return (
    <>
      <H color={C.violet}>Your own types</H>
      <CodeCard x={100} y={240} w={740} s={26} gut at="1.36s" lines={[
        {t: '#[derive(Copy, Clone)]', m: 'h'}, {t: '#[cfg_attr(kani, derive(kani::Arbitrary))]', m: 'k'}, {t: 'pub enum Rating {', m: 'h'}, {t: '    One,', m: 'h'}, {t: '    Two,', m: 'h'}, {t: '    Three,', m: 'h'}, {t: '}', m: 'h'},
      ]} hl={[{at: '9.52s', a: 2, b: 2, c: C.violet, until: 's1'}]} />
      <Cap at="9.52s" out="s2" x={100} y={590} w={740} s={28} left c={C.violet}>only when Kani builds the code</Cap>
      {/* kani::any::<Rating>() and its three tokens */}
      <In at="12.28s" x={100} y={650} from="fade"><div style={{padding: '6px 16px', borderRadius: 10, background: rgba(C.violet, 0.12), border: `2px solid ${C.violet}`, ...txt(28, 700, C.violet, true)}}>kani::any::&lt;Rating&gt;()</div></In>
      {fan > 0 ? ['One', 'Two', 'Three'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: lerp(160, 120 + i * 220, fan), top: lerp(660, 740, fan), opacity: fan, padding: '4px 18px', borderRadius: 999, background: rgba(C.violet, 0.25), border: `2px solid ${C.violet}`, ...txt(28, 700, C.text, true)}}>{t}</div>
      )) : null}
      <Cap at="16.48s" out="s2" x={100} y={820} w={760} s={28} left>derive works when every field has {mo('kani::any()')}</Cap>
      <Readout x={100} y={880} w={600} s={22} at="22.32s" out="s2" rows={[sumRow(0, 63), verRow(true)]} />
      {/* s2: another crate */}
      {S.on('24.72s') ? (
        <>
          <div style={{position: 'absolute', left: 900, top: 240, width: 0, height: 760 * S.ease('24.72s', 18), borderLeft: `4px dashed ${C.dim}`}} />
          <div style={{position: 'absolute', left: 560, top: 1000 - 40, width: 320, textAlign: 'right', ...txt(26, 700, C.dim), opacity: S.lin('24.72s', 10, 10)}}>another crate</div>
          <div style={{position: 'absolute', left: 930, top: 1000 - 40, ...txt(26, 700, C.text), opacity: S.lin('24.72s', 10, 10)}}>your crate</div>
        </>
      ) : null}
      <CodeCard x={960} y={240} w={720} s={24} gut at="30.72s" lines={[
        {t: 'pub fn any_rating() -> Rating {', m: 'h'}, {t: '    match kani::any() {', m: 'k'}, {t: '        0 => Rating::One,', m: 'h', at: '32.80s'}, {t: '        1 => Rating::Two,', m: 'h', at: '34.00s'}, {t: '        _ => Rating::Three,', m: 'h', at: '35.36s'}, {t: '    }', m: 'h'}, {t: '}', m: 'h'},
      ]} />
      {/* the fork */}
      {S.on('32.80s') ? (
        <>
          <Svg>
            {ENDS3.map((e, k) => {
              const at = ['32.80s', '34.00s', '35.36s'][k];
              if (!S.on(at)) return null;
              const p = S.ease(at, 14);
              const pts = Array.from({length: 21}, (_, j) => trailPt(k, (j / 20) * p));
              return <polyline key={k} points={pts.map(q => q.join(',')).join(' ')} fill="none" stroke={lightAll > 0 ? C.green : rgba(C.text, 0.6)} strokeWidth={5} strokeDasharray="14 8" />;
            })}
          </Svg>
          <div style={{position: 'absolute', left: TH.x - 40, top: TH.y - 16, width: 32, height: 32, borderRadius: 99, background: C.teal}} />
          {ENDS3.map((e, k) => S.on(['32.80s', '34.00s', '35.36s'][k]) ? (
            <React.Fragment key={k}>
              <div style={{position: 'absolute', left: (TH.x + EX) / 2 - 30, top: e.y - (k === 1 ? 46 : k === 0 ? 46 : 48), ...txt(28, 800, C.slate, true), opacity: S.lin(['32.80s', '34.00s', '35.36s'][k], 8, 8)}}>{e.lab}</div>
              <div style={{position: 'absolute', left: EX + 14, top: e.y - 22, padding: '2px 14px', borderRadius: 999, background: rgba(C.violet, 0.2 + 0.3 * lightAll), border: `2px solid ${C.violet}`, boxShadow: lightAll ? `0 0 ${18 * lightAll}px ${C.green}` : undefined, ...txt(26, 700, C.text, true), opacity: S.lin(['32.80s', '34.00s', '35.36s'][k], 8, 10)}}>{e.name}</div>
              {S.on('37.52s') && fadeW > 0 ? <div style={{position: 'absolute', left: EX + 140, top: e.y - 18, opacity: fadeW, ...txt(22, 800, C.amber, true), letterSpacing: -5}}>{'|'.repeat(tally[k])}{tally[k] ? '' : '·'}</div> : null}
            </React.Fragment>
          ) : null)}
          {/* the crowd of random walkers */}
          {fadeW > 0 ? walkers.map((w, i) => {
            if (S.f < w.t0) return null;
            const t = clamp01((S.f - w.t0) / 20);
            if (t >= 1) return null;
            const [x, y] = trailPt(w.k, t);
            return <div key={i} style={{position: 'absolute', left: x - 7, top: y - 7, width: 14, height: 14, borderRadius: 99, background: C.amber, opacity: fadeW}} />;
          }) : null}
          {/* three search parties */}
          {S.on('43.44s') ? [0, 1, 2].map(k => {
            const [x, y] = trailPt(k, S.ease('43.44s', 30));
            return <div key={k} style={{position: 'absolute', left: x - 10, top: y - 10, width: 20, height: 20, borderRadius: 99, background: C.green, boxShadow: `0 0 10px ${C.green}`}} />;
          }) : null}
          <Illus x={1480} y={560} at="37.52s" t="illustration · random walkers" />
          {S.on('37.52s') && fadeW > 0 ? <div style={{position: 'absolute', left: 960, top: 560, ...txt(26, 700, C.amber), opacity: S.lin('37.52s', 8) * fadeW}}>a random generator</div> : null}
          {S.on('43.44s') ? <div style={{position: 'absolute', left: 960, top: 560, ...txt(26, 700, C.green), opacity: S.lin('43.44s', 8)}}>Kani: every branch</div> : null}
          {S.on('45.04s') ? <div style={{position: 'absolute', left: 1500, top: 972, ...txt(24, 700, M.ok, true), opacity: lightAll}}> ** 0 of 2 failed</div> : null}
        </>
      ) : null}
    </>
  );
};
