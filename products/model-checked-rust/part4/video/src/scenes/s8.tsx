// Scenes for section 8: What green promises (S8-1 the overexposed row, S8-2 isolation booths, S8-3 one room, the overwrite burns through).
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {CodeCard, Mark} from '../kani';
import {Fx, Illus} from '../fx';
import {Cap, KTab, Mono, Note, mix, clamp01} from '../motifs';

// ---------------------------------------------------------------- S8-1 · The fine print on a green row
const FineCard: React.FC<{x: number; y: number; at: string; t: string; pic: React.ReactNode; dimAt?: string}> = ({x, y, at, t, pic, dimAt}) => (
  <In at={at} x={x} y={y} w={560} h={160} from="up" dim={dimAt}>
    <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.panel2, 0.9), display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px'}}>
      <div style={{width: 130, height: 110, flexShrink: 0, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{pic}</div>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.2}}>{t}</div>
    </div>
  </In>
);
export const F19: React.FC = () => {
  const S = useS();
  const up = S.on('1.44s') ? S.ease('1.44s', 10) : 0;
  const down = S.on('6.44s') ? S.ease('6.44s', 30) : 0;
  const stops = Math.min(4.5, Math.max(0, 4.5 * up * (1 - down)));
  const def = 'no check failed for any input the harness ';
  const typed = S.on('2.80s') ? Math.round(def.length * S.lin('2.80s', 34)) : 0;
  const gen = S.on('6.44s') ? S.lin('6.44s', 10) : 0;
  const ul = S.on('8.88s') ? S.ease('8.88s', 12) : 0;
  const fine = ['one instantiation per generic function · bounded strings and slices · slices of numbers ≤ 16',
    'arguments never share storage · closures return anything · raw pointers aligned, never dangling'];
  return (
    <>
      <Fx x={80} y={230} w={1760} h={340} effects={stops > 0.01 ? [exposure({stops})] : []}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: '#243229', border: `2px solid ${rgba(C.green, 0.25)}`}} />
        {fine.map((l, i) => <div key={i} style={{position: 'absolute', left: 40, top: i ? 268 : 8, fontFamily: FONT, fontSize: 22, fontWeight: 500, color: rgba(C.dim, 0.55), whiteSpace: 'nowrap'}}>{l}</div>)}
        <div style={{position: 'absolute', left: 30, top: 50, width: 1700, height: 120, boxSizing: 'border-box', borderRadius: 18, border: `4px solid ${C.green}`, background: rgba(C.green, 0.14), display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: MONO, fontSize: 50, whiteSpace: 'pre', color: '#d9dde5'}}>
          {'| sizes | midpoint | #[kani::proof] | '}<span style={{color: C.green, fontWeight: 700}}>Success</span>{' |'}
        </div>
        <div style={{position: 'absolute', left: 40, top: 190, fontFamily: FONT, fontSize: 40, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>
          {def.slice(0, typed)}
          {typed >= def.length ? <span style={{color: C.green, fontWeight: 800, position: 'relative', textShadow: gen ? `0 0 ${18 * gen}px ${rgba(C.green, 0.8)}` : undefined}}>generated<span style={{position: 'absolute', left: 0, bottom: -6, height: 5, width: `${100 * ul}%`, background: C.green, borderRadius: 3}} /></span> : null}
        </div>
      </Fx>
      {/* the fine print, as cards */}
      <FineCard x={100} y={610} at="12.16s" dimAt="38.32s" t="one instantiation" pic={<div style={{padding: '8px 16px', borderRadius: 10, border: `3px solid ${C.violet}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet}}>i32</div>} />
      <FineCard x={680} y={610} at="15.36s" dimAt="38.32s" t="(bounded)" pic={<div style={{width: 110, height: 70, position: 'relative'}}><div style={{position: 'absolute', left: 0, top: 0, width: 110, height: 10, borderRadius: 5, background: C.gold}} />{[0, 1, 2].map(k => <div key={k} style={{position: 'absolute', left: k * 38, top: 22, width: 30, height: 40, borderRadius: 5, border: `2px solid ${rgba(C.text, 0.5)}`}} />)}</div>} />
      <FineCard x={1260} y={610} at="19.44s" dimAt="38.32s" t="slices of numbers: ≤ 16" pic={<div style={{width: 120, height: 76, borderRadius: 10, border: `4px solid ${C.slate}`, background: '#2a2f38', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>{[0, 1].map(k => <div key={k} style={{width: 28, height: 28, borderRadius: 99, border: `3px solid ${C.slate}`}} />)}</div>} />
      <FineCard x={100} y={800} at="22.32s" dimAt="38.32s" t="arguments never share storage" pic={<div style={{display: 'flex', gap: 14}}>{['a', 'b'].map(k => <div key={k} style={{width: 52, height: 64, borderRadius: 8, border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>{k}</div>)}</div>} />
      <FineCard x={680} y={800} at="24.64s" dimAt="38.32s" t="closures: return anything, change nothing" pic={<div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.violet}}>|x|</div>} />
      <FineCard x={1260} y={800} at="28.56s" dimAt="38.32s" t="raw pointers: aligned, never dangling" pic={<div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.violet}}>*const</div>} />
    </>
  );
};

// ---------------------------------------------------------------- S8-2 · Pause: two cells
const SETBOTH = ['use std::cell::Cell;', '', 'pub fn set_both(a: &Cell<u32>, b: &Cell<u32>) {', '    a.set(1);', '    b.set(2);', '    assert!(a.get() == 1);', '}'];
const Booth: React.FC<{x: number; y: number; name: string; v: React.ReactNode; vc?: string}> = ({x, y, name, v, vc = C.text}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 300}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `4px solid ${C.slate}`, background: 'linear-gradient(180deg, #2a2f38, #1f232b)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 16, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.violet}}>{name}</div>
    <div style={{position: 'absolute', left: 90, top: 100, width: 120, height: 120, borderRadius: 14, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 800, color: vc}}>{v}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>one cell</div>
  </div>
);
export const F20: React.FC = () => {
  const S = useS();
  const BX = 1120, BY = 440;
  return (
    <>
      <CodeCard x={100} y={150} w={960} s={30} gut lines={SETBOTH.map((t, i) => ({t, m: i >= 2 ? 'c' as const : ''}))} hl={[{at: '4.16s', a: 4, b: 4, c: C.violet}, {at: '5.68s', a: 5, b: 5, c: C.violet}, {at: '7.04s', a: 6, b: 6, c: C.gold, until: 's2'}]} />
      <In at="11.36s" x={100} y={540} w={1000} from="fade" dim="s2">
        <div style={{display: 'inline-block', padding: '16px 28px', borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.1)}}>
          <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text}}>Can a caller make this assert fail?</div>
          <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text, marginTop: 8, opacity: S.on('14.04s') ? S.lin('14.04s', 8) : 0}}>What will autoharness report?</div>
        </div>
      </In>
      <Ring x={1760} y={160} />
      {/* s2: the answer */}
      <In at="20.12s" x={100} y={760} from="fade"><KTab x={0} y={0} s={30} rows={[{c: ['alias', 'set_both', '#[kani::proof]', 'Success']}]} /></In>
      {S.on('23.16s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('23.16s', 10)}}>
          <Booth x={BX} y={BY} name="a" v="1" />
          <Booth x={BX + 380} y={BY} name="b" v={S.on('24.44s') ? <span style={{opacity: S.lin('24.44s', 8)}}>2</span> : ''} />
          <div style={{position: 'absolute', left: BX + 320, top: BY - 10, width: 40, height: 320, borderRadius: 8, background: rgba('#a8d4ff', 0.18), border: `2px solid ${rgba('#a8d4ff', 0.6)}`}} />
          <div style={{position: 'absolute', left: BX + 270, top: BY + 320, width: 140, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#a8d4ff'}}>glass</div>
          <Illus x={BX} y={BY - 50} />
        </div>
      ) : null}
      <Mark x={BX + 100} y={BY + 360} s={60} kind="ok" at="25.88s" label="a.get() == 1" />
    </>
  );
};

// ---------------------------------------------------------------- S8-3 · The caller Kani didn't imagine
export const F21: React.FC = () => {
  const S = useS();
  const RX = 1120, RY = 170;
  const glass = S.on('1.44s') ? S.ease('1.44s', 18) : 0;
  const one = S.on('6.72s') ? S.lin('6.72s', 8) : 0;
  const burn = S.on('10.08s') ? S.lin('10.08s', 32) : 0;
  const fail = S.on('12.40s');
  const CELL = {x: RX + 280, y: RY + 120, s: 150};
  return (
    <>
      <CodeCard x={100} y={150} w={960} s={28} gut lines={SETBOTH.map((t, i) => ({t, m: i >= 2 ? 'c' as const : '', c: i === 5 && fail ? C.red : undefined}))} hl={[{at: '6.72s', a: 4, b: 4, c: C.violet, until: '10.08s'}, {at: '10.08s', a: 5, b: 5, c: C.violet, until: '12.40s'}, {at: '12.40s', a: 6, b: 6, c: C.red, until: 's2'}]} />
      <Mark x={980} y={150 + 14 + 28 * 1.45 * 5 + 2} s={40} kind="bad" at="12.40s" />
      {/* one room, one cell */}
      <div style={{position: 'absolute', left: RX, top: RY, width: 700, height: 360, borderRadius: 20, border: `4px solid ${C.slate}`, background: 'linear-gradient(180deg, #2a2f38, #1f232b)'}} />
      <div style={{position: 'absolute', left: RX + 330, top: RY - 6 - glass * 360, width: 40, height: 372 * (1 - glass), borderRadius: 8, background: rgba('#a8d4ff', 0.18), border: glass < 1 ? `2px solid ${rgba('#a8d4ff', 0.6)}` : 'none', overflow: 'hidden'}} />
      <Illus x={RX} y={RY - 46} />
      {glass > 0.5 ? (
        <>
          <div style={{position: 'absolute', left: CELL.x, top: CELL.y, width: CELL.s, height: CELL.s, borderRadius: 16, border: `4px solid ${C.violet}`, background: rgba(C.violet, 0.12), opacity: (glass - 0.5) * 2}} />
          <div style={{position: 'absolute', left: CELL.x, top: CELL.y + CELL.s + 8, width: CELL.s, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet, opacity: (glass - 0.5) * 2}}>c</div>
          <Svg>
            <Arrow x1={RX + 60} y1={RY + 120} x2={CELL.x - 12} y2={CELL.y + 50} at="1.44s" d={10} color={C.violet} w={5} />
            <Arrow x1={RX + 640} y1={RY + 120} x2={CELL.x + CELL.s + 12} y2={CELL.y + 50} at="1.44s" d={10} color={C.violet} w={5} />
          </Svg>
          <div style={{position: 'absolute', left: RX + 30, top: RY + 60, fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.violet}}>a</div>
          <div style={{position: 'absolute', left: RX + 640, top: RY + 60, fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.violet}}>b</div>
          <div style={{position: 'absolute', left: RX + 20, top: RY + 300, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>one room: bleed</div>
        </>
      ) : null}
      {/* the 2 underneath, the 1 on top burning away */}
      {S.on('10.08s') ? <div style={{position: 'absolute', left: CELL.x, top: CELL.y, width: CELL.s, height: CELL.s, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 90, fontWeight: 800, color: C.text}}>2</div> : null}
      {one > 0 && burn < 1 ? (
        <Fx x={CELL.x + 6} y={CELL.y + 6} w={CELL.s - 12} h={CELL.s - 12} effects={burn > 0 ? [filmBurn({progress: clamp01(burn), center: [0.5, 0.5], seed: 11})] : []}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#2b2840', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 90, fontWeight: 800, color: C.text, opacity: one}}>1</div>
        </Fx>
      ) : null}
      {/* s2: write that caller as a harness */}
      <CodeCard x={100} y={480} w={760} s={26} gut at="15.68s" title="same_cell_twice" lines={[
        {t: '#[cfg(kani)]', m: 'h'}, {t: '#[kani::proof]', m: 'h'}, {t: 'fn same_cell_twice() {', m: 'h'}, {t: '    let c = Cell::new(0);', m: 'h'}, {t: '    set_both(&c, &c);', m: 'h'}, {t: '}', m: 'h'},
      ].map((l, i) => ({...l, at: S.at('15.68s') + i * 4}))} />
      {/* s3: two summaries */}
      {S.on('20.08s') ? (
        <div style={{position: 'absolute', left: 920, top: 600, fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: '#c9ced8', opacity: S.lin('20.08s', 8)}}>
          <div>Manual Harness Summary:</div>
          <div style={{color: S.on('21.92s') ? C.red : '#c9ced8', fontWeight: S.on('21.92s') ? 700 : 500, background: S.on('21.92s') ? rgba(C.red, 0.14) : undefined}}>Verification failed for - same_cell_twice</div>
          <div>Complete - 0 successfully verified harnesses, 1 failures, 1 total.</div>
          <div> </div>
          <div>Autoharness Summary:</div>
          <div style={{background: S.on('24.32s') ? rgba(C.green, 0.14) : undefined}}>{'| alias | set_both | #[kani::proof] | '}<span style={{color: C.green, fontWeight: 700}}>Success</span>{' |'}</div>
          <div>Complete - 1 successfully verified functions, 0 failures, 1 total.</div>
        </div>
      ) : null}
      <Cap at="32.40s" x={920} y={940} w={900} s={30} c={C.green}>automatic: a fast first pass</Cap>
      <Cap at="36.64s" x={100} y={940} w={800} s={30} c={C.red}>your harness: what callers really do</Cap>
    </>
  );
};
void T; void Note; void mix;
