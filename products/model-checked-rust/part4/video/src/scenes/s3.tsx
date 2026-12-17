// Scenes for section 3: The harness Kani writes (S3-1 the preset, S3-2 the output tape, S3-3 clipping meters).
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, rgba, useS, In, T, Svg, rnd} from '../kit';
import {CodeCard, CBMC, Mark, paintRust} from '../kani';
import {Fx, Illus} from '../fx';
import {Cap, Shell, KTab, Transport, Mono, Note, Lamp, SIG, mix, clamp01, cw} from '../motifs';

// ---------------------------------------------------------------- S3-1 · The harness you would have written
type Seg = string | {slot: string; gen: string};
const HLINES: Seg[][] = [
  ['#[kani::proof]'],
  ['fn check_', {slot: 'estimate_size', gen: 'f'}, '() {'],
  ['    let ', {slot: 'x: u32', gen: 'x'}, ' = kani::any();'],
  ['    ', {slot: 'estimate_size', gen: 'f'}, '(x);'],
  ['}'],
];
const LANES = [
  {n: 'estimate_size', call: 'estimate_size(any())'},
  {n: 'average', call: 'average(any(), any())'},
  {n: 'midpoint', call: 'midpoint(any(), any())'},
];
const CHECKS = [{t: 'panics', k: '25.96s'}, {t: 'overflow', k: '26.88s'}, {t: '÷ by zero', k: '27.52s'}, {t: 'memory', k: '28.88s'}];

export const F05: React.FC = () => {
  const S = useS();
  const s = 34, lh = s * 1.5;
  const drain = S.on('8.32s') ? S.ease('8.32s', 14) : 0;
  const fill = S.on('11.60s') ? S.ease('11.60s', 14) : 0;
  const shrink = S.on('18.72s') ? S.ease('18.72s', 22) : 0;
  const CX = 520, CY = 270, CW = 880;
  const PB = {x: 120, y: 250}; // preset button
  const wBtn = S.on('1.16s') ? S.lin('1.16s', 8) * (1 - 0.7 * S.lin('1.16s', 20, 50)) : 0;
  const inside = S.on('31.28s') ? S.ease('31.28s', 22) : 0;
  const laneY = (i: number) => 430 + i * 130;
  const panel = {x: 1250, y: 560, w: 610};
  return (
    <>
      <div style={{position: 'absolute', left: 1572, top: 40}}><Transport x={0} y={0} sc={0.5} w={wBtn} /></div>

      {/* the harness card, emptied into a preset */}
      {shrink < 1 ? (
        <div style={{position: 'absolute', left: CX, top: CY, width: CW, transformOrigin: '0 0', transform: `translate(${(PB.x - CX) * shrink}px, ${(PB.y - CY) * shrink}px) scale(${1 - 0.8 * shrink})`, opacity: 1 - shrink * shrink}}>
          <In at={0} x={0} y={0} w={CW} from="fade">
            <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 18, background: '#111318', border: `2px solid ${rgba(C.teal, 0.7)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
              <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: fill > 0.5 ? C.teal : C.dim, padding: '10px 26px', borderBottom: `1px solid ${C.line}`, background: C.panel}}>{fill > 0.5 ? 'for any f' : "the harness you'd write by hand"}</div>
              <div style={{padding: '14px 0'}}>
                {HLINES.map((segs, i) => {
                  const callLit = i === 3 && S.on('5.68s') ? S.lin('5.68s', 8) : 0;
                  return (
                    <div key={i} style={{position: 'relative', height: lh, display: 'flex', alignItems: 'center', paddingLeft: 40, background: rgba(C.gold, 0.12 * callLit * (1 - drain))}}>
                      <div style={{position: 'absolute', left: 12, top: lh * 0.14, width: 7, height: lh * 0.72, borderRadius: 3, background: C.teal}} />
                      {segs.map((g, k) => {
                        if (typeof g === 'string') {
                          const anyLit = i === 2 && k === 2 && S.on('4.00s') ? S.lin('4.00s', 8) : 0;
                          return <span key={k} style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text, textShadow: anyLit ? `0 0 ${16 * anyLit}px ${C.violet}` : undefined}}>{paintRust(g, `h${i}${k}`)}</span>;
                        }
                        const w = mix(cw(g.slot.length, s), cw(g.gen.length, s), fill) + 8;
                        const txt = fill > 0 ? g.gen : g.slot;
                        const op = fill > 0 ? fill : 1 - drain;
                        return (
                          <span key={k} style={{display: 'inline-block', width: w, height: s * 1.25, boxSizing: 'border-box', border: drain > 0 ? `3px dashed ${rgba(fill > 0 ? C.teal : C.dim, 0.8 * drain)}` : 'none', borderRadius: 8, textAlign: 'center', fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.15}px`, whiteSpace: 'pre', color: fill > 0 ? C.teal : C.text, fontWeight: fill > 0 ? 700 : 500}}>
                            <span style={{opacity: op}}>{paintRust(txt, `s${i}${k}`, fill > 0)}</span>
                          </span>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </In>
        </div>
      ) : null}
      {S.on('11.60s') && !S.on('18.72s') ? <Illus x={CX} y={CY - 52} /> : null}
      {S.on('18.72s') ? <Illus x={PB.x} y={PB.y - 50} /> : null}

      {/* the preset strip */}
      {S.on('18.72s') ? (
        <div style={{position: 'absolute', left: 100, top: 230, opacity: S.lin('18.72s', 12), display: 'flex', alignItems: 'center', gap: 20, padding: '14px 20px', borderRadius: 16, background: '#2a2f38', border: `3px solid ${rgba(C.slate, 0.6)}`}}>
          {[0, 1, 2, 3].map(i => (
            <div key={i} style={{width: i === 0 ? 300 : 70, height: 70, boxSizing: 'border-box', borderRadius: 12, background: i === 0 ? rgba(C.teal, 0.18 * S.lin('18.72s', 8, 16)) : '#1d2027', border: `3px solid ${i === 0 ? rgba(C.teal, 0.3 + 0.7 * S.lin('18.72s', 8, 16)) : rgba(C.slate, 0.4)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>{i === 0 && S.on('18.72s', 16) ? 'x = any(); f(x)' : ''}</div>
          ))}
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>preset</div>
        </div>
      ) : null}

      {/* recalled onto the three armed lanes */}
      {LANES.map((l, i) => {
        const y = laneY(i);
        const ph = S.on('20.08s') ? S.lin('20.08s', 10, i * 5) : 0;
        if (ph <= 0) return null;
        const px = mix(360, panel.x + 20, inside), py = mix(y, panel.y + 70 + i * 86, inside), sc = mix(1, 0.6, inside);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 100, top: y, width: 230, height: 104, boxSizing: 'border-box', borderRadius: 10, background: '#e9e4d8', border: `2px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#1d2027', opacity: ph * (1 - inside)}}>{l.n}</div>
            <div style={{position: 'absolute', left: px, top: py, width: 940, height: 104, transformOrigin: '0 0', transform: `scale(${sc * (0.9 + 0.1 * ph)})`, opacity: ph, boxSizing: 'border-box', borderRadius: 12, background: rgba(C.teal, 0.1), border: `3px solid ${rgba(C.teal, 0.8)}`, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 18}}>
              <div style={{width: 340, flexShrink: 0, fontFamily: MONO, fontSize: 25, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>{l.call}</div>
              {CHECKS.map((c, k) => {
                const on = S.on(c.k) ? S.lin(c.k, 6, i * 2) : 0;
                return <div key={k} style={{padding: '4px 12px', borderRadius: 999, border: `2px solid ${rgba(on > 0.5 ? C.text : C.slate, 0.4 + 0.5 * on)}`, background: rgba(C.text, 0.12 * on), fontFamily: FONT, fontSize: 22, fontWeight: 700, color: on > 0.5 ? C.text : C.dim, whiteSpace: 'nowrap'}}>{c.t}</div>;
              })}
            </div>
          </React.Fragment>
        );
      })}

      {/* inside Kani */}
      <CBMC x={1430} y={250} s={0.95} at="31.28s" />
      <In at="31.28s" x={panel.x} y={panel.y} w={panel.w} h={330} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.slate, 0.08)}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.slate, padding: '10px 20px', letterSpacing: 1.5, textTransform: 'uppercase'}}>inside Kani</div>
        </div>
      </In>
      <CodeCard x={100} y={430} w={760} s={24} at="32.88s" title="src/lib.rs" gut lines={SIG.map(t => ({t, m: 'c' as const}))} />
      <Cap at="32.88s" d={8} x={100} y={680} w={900} s={30} c={C.dim}>your source doesn't change</Cap>
      <Shell x={100} y={760} s={26} at="36.80s" parts={[{t: 'cargo kani autoharness ', at: '36.80s'}, {t: '-Z autoharness', at: '36.80s', d: 18, c: C.orange, lock: true}]} />
      <Shell x={100} y={880} s={26} at="39.20s" parts={[{t: 'kani autoharness ', at: '39.20s'}, {t: '-Z autoharness', at: '39.20s', d: 13, c: C.orange, lock: true}, {t: ' file.rs', at: '39.20s', d: 26}]} />
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · Output in three stages
const WX = 160, WY = 190, WW = 1600, WH = 640;
const Tape: React.FC = () => {
  const S = useS();
  const SEG = ['before', 'during', 'after'];
  const dark = S.on('22.88s') ? S.lin('22.88s', 10) : 0;
  const verdict = S.on('20.40s') ? S.ease('20.40s', 14) : 0;
  const VER = ['Thread 12:', 'VERIFICATION RESULT:', ' ** 1 of 3 failed', 'Failed Checks: attempt to add with overflow', ' File: "src/lib.rs", line 24, in average', '', 'VERIFICATION:- FAILED'];
  const blocks = [
    {t: 'Thread 12: Autoharness: Checking function average against all possible inputs...', d: 0},
    {t: 'Thread 1: Autoharness: Checking function estimate_size against all possible inputs...', d: 8},
    {t: 'Thread 9: Autoharness: Checking function midpoint against all possible inputs...', d: 16},
  ];
  const rise = S.on('27.88s') ? S.ease('27.88s', 16) : 0;
  const RH = 46;
  const ord = [{c: ['sizes', 'average', '#[kani::proof]', 'Failure'], y0: 1, y1: 2}, {c: ['sizes', 'estimate_size', '#[kani::proof]', 'Failure'], y0: 2, y1: 3}, {c: ['sizes', 'midpoint', '#[kani::proof]', 'Success'], y0: 3, y1: 1}];
  return (
    <div style={{position: 'relative', width: 3 * WW, height: WH, background: '#14161b'}}>
      {/* sprocket edges */}
      {[0, 1].map(e => <div key={e} style={{position: 'absolute', left: 0, top: e ? WH - 22 : 6, width: 3 * WW, height: 16, backgroundImage: `radial-gradient(${rgba(C.slate, 0.35)} 5px, transparent 6px)`, backgroundSize: '40px 16px'}} />)}
      {SEG.map((t, i) => (
        <div key={t} style={{position: 'absolute', left: i * WW + 40, top: 30, fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.dim}}>{t}</div>
      ))}
      {[1, 2].map(i => <div key={i} style={{position: 'absolute', left: i * WW - 2, top: 0, width: 4, height: WH, background: rgba(C.slate, 0.3)}} />)}
      {/* before */}
      {S.on('6.52s') ? <Mono x={60} y={80} s={24} c="#c9ced8" style={{opacity: S.lin('6.52s', 8)}}>Kani generated automatic harnesses for 3 function(s):</Mono> : null}
      <KTab x={60} y={120} s={26} rows={[
        {c: ['Crate', 'Selected Function'], head: true, at: '6.52s'},
        {c: ['sizes', 'average'], at: '6.52s', d: 3}, {c: ['sizes', 'estimate_size'], at: '6.52s', d: 6}, {c: ['sizes', 'midpoint'], at: '6.52s', d: 9},
      ]} />
      {S.on('7.76s') ? <Mono x={60} y={340} s={24} c="#c9ced8" style={{opacity: S.lin('7.76s', 8)}}>Kani did not generate automatic harnesses for 1 function(s).</Mono> : null}
      <KTab x={60} y={380} s={26} rows={[
        {c: ['Crate', 'Skipped Function', 'Reason for Skipping'], head: true, at: '7.76s'},
        {c: ['sizes', 'initial', 'Requires --bounded-arguments for argument(s) name: &str'], at: '7.76s', d: 3},
      ]} cellStyle={(r, c) => r === 1 && c === 2 && S.on('9.04s') ? {background: rgba(C.gold, 0.22 * S.lin('9.04s', 8)), color: C.gold} : undefined} />
      {/* during */}
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{position: 'absolute', left: WW + 180 + i * 330, top: 0, opacity: i === 1 || i === 3 ? 1 - 0.75 * dark : 1}}>
          <CBMC x={0} y={56} s={0.5} at="s2" d={i * 3} busy={i === 1 || i === 3 ? (dark > 0 ? ['s2', '22.88s'] : ['s2', '20.40s']) : ['s2', '20.40s']} />
        </div>
      ))}
      <In at="22.88s" x={WW + 60} y={200} from="fade"><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.orange}}><span style={{fontFamily: MONO}}>-j N</span> caps the threads</div></In>
      {blocks.map((b, i) => {
        if (!S.on('15.04s', b.d)) return null;
        const p = S.ease('15.04s', 10, b.d);
        const y = 250 + i * 38 + (i > 0 ? verdict * VER.length * 27 : 0);
        return <Mono key={i} x={WW + 60} y={y - (1 - p) * 40} s={24} c="#c9ced8" style={{opacity: p}}><span style={{color: C.blue, fontWeight: 700}}>{b.t.split(':')[0]}:</span>{b.t.slice(b.t.indexOf(':') + 1)}</Mono>;
      })}
      {verdict > 0 ? VER.map((l, i) => (
        <Mono key={i} x={WW + 60} y={286 + i * 27} s={22} c={/FAILED|failed/.test(l) ? C.red : '#c9ced8'} w={/FAILED|\*\*/.test(l) ? 700 : 500} style={{opacity: verdict}}>{l.startsWith('Thread') ? <span style={{color: C.blue, fontWeight: 700}}>{l}</span> : l}</Mono>
      )) : null}
      {/* after */}
      {S.on('26.64s') ? <Mono x={2 * WW + 60} y={80} s={26} c="#c9ced8" style={{opacity: S.lin('26.64s', 8)}}>Autoharness Summary:</Mono> : null}
      <KTab x={2 * WW + 60} y={120} s={28} lh={1.55} rows={[
        {c: ['Crate', 'Selected Function', 'Kind of Automatic Harness', 'Verification Result'], head: true, at: '26.64s', y: 0},
        ...ord.map((o, i) => ({c: o.c, at: '26.64s', d: 4 + i * 4, y: mix(o.y0, o.y1, rise) * RH, hl: i === 2 ? '27.88s' : undefined, hc: C.green})),
      ]} />
      {S.on('30.20s') ? <Mono x={2 * WW + 60} y={120 + 4 * RH + 24} s={28} c={C.text} w={700} style={{opacity: S.lin('30.20s', 8)}}>Complete - 1 successfully verified functions, 2 failures, 3 total.</Mono> : null}
    </div>
  );
};
export const F06: React.FC = () => {
  const S = useS();
  const p1 = S.on('s2') ? S.ease('s2', 24) : 0, p2 = S.on('s3') ? S.ease('s3', 24) : 0;
  let k = 0, u = 0;
  if (p1 < 1) { k = 0; u = -p1 / 3; } else if (p2 < 1) { k = 1; u = -p2 / 3; } else k = 2;
  const moving = u < 0 && u > -1 / 3;
  const pos = k + (moving ? -u * 3 : 0);
  const tight = S.on('32.32s') ? S.ease('32.32s', 16) : 0;
  const fr = {x: mix(WX, WX + 30, tight), y: mix(WY, WY + 70, tight), w: mix(WW, 1420, tight), h: mix(WH, 330, tight)};
  const MAP = {x: 560, y: 900, w: 800};
  return (
    <>
      <Illus x={1600} y={130} at={0} />
      <In at={0} x={WX} y={WY} w={WW} h={WH} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: WW, height: WH, overflow: 'hidden', borderRadius: 12}}>
          <Fx x={-k * WW} y={0} w={3 * WW} h={WH} effects={moving ? [uvTranslate({u})] : []}><Tape /></Fx>
        </div>
      </In>
      {/* the fixed window */}
      <div style={{position: 'absolute', left: fr.x - 6, top: fr.y - 6, width: fr.w + 12, height: fr.h + 12, boxSizing: 'border-box', border: `5px solid ${rgba(C.text, 0.75)}`, borderRadius: 16, boxShadow: `0 0 0 4000px ${rgba('#0b0c10', 0.35 * tight)}`}} />
      {/* the map of the whole tape */}
      {['before', 'during', 'after'].map((t, i) => {
        const lit = S.on('1.32s', i * 8) ? S.lin('1.32s', 6, i * 8) * (1 - 0.6 * S.lin('1.32s', 10, i * 8 + 10)) : 0;
        return (
          <div key={t} style={{position: 'absolute', left: MAP.x + i * (MAP.w / 3) + 4, top: MAP.y, width: MAP.w / 3 - 8, height: 34, borderRadius: 8, background: rgba(C.slate, 0.18 + 0.5 * lit), border: `2px solid ${rgba(C.slate, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.text, letterSpacing: 2, textTransform: 'uppercase'}}>{t}</div>
        );
      })}
      <div style={{position: 'absolute', left: MAP.x + pos * (MAP.w / 3), top: MAP.y - 8, width: MAP.w / 3, height: 50, boxSizing: 'border-box', border: `4px solid ${C.text}`, borderRadius: 10, opacity: S.lin(0, 10)}} />
    </>
  );
};

// ---------------------------------------------------------------- S3-3 · One at a time, in full
const Meter: React.FC<{x: number; y: number; h: number; v: number; label: string; c?: string; clip?: number}> = ({x, y, h, v, label, c = C.blue, clip}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 90, height: h}}>
    <div style={{position: 'absolute', left: 20, top: 0, width: 50, height: h, borderRadius: 8, background: '#0b0c10', border: `2px solid ${rgba(C.slate, 0.6)}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${clamp01(v) * 100}%`, background: `linear-gradient(0deg, ${rgba(c, 0.5)}, ${c})`}} />
    </div>
    {clip !== undefined ? <Lamp x={45} y={-28} r={14} on={clip} c={C.red} /> : null}
    <div style={{position: 'absolute', left: -40, width: 170, top: h + 10, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);
export const F07: React.FC = () => {
  const S = useS();
  const fold = S.on('6.72s') ? S.ease('6.72s', 18) : 0;
  const L = 'Check 1: estimate_size.assertion.1';
  const EST = [
    {t: 'Autoharness: Checking function estimate_size against all possible inputs...', k: 's1'},
    {t: '…', k: 's1'},
    {t: L, k: '13.36s'},
    {t: '         - Status: FAILURE', k: '15.28s', c: C.red},
    {t: '         - Description: "Oh no, a failing corner case!"', k: '15.84s'},
    {t: '         - Location: src/lib.rs:10:13 in function estimate_size', k: '19.12s'},
  ];
  const AVG = [
    {t: 'Check 1: average.assertion.1', k: 's2'},
    {t: '         - Status: FAILURE', k: 's2', c: C.red},
    {t: '         - Description: "attempt to add with overflow"', k: '22.24s'},
    {t: '         - Location: src/lib.rs:24:5 in function average', k: '22.24s'},
  ];
  // meters
  const mIn = S.on('27.84s') ? S.ease('27.84s', 16) : 0;
  const half = S.on('32.16s') ? S.ease('32.16s', 18) : 0;
  const ab = mix(0.78, 0.39, half) * mIn;
  const sumRise = S.on('27.84s') ? S.ease('27.84s', 60, 6) : 0;
  const sumV = half > 0 ? mix(1, 0.78, half) : Math.min(1, 1.56 * sumRise);
  const clip = S.on('29.84s') ? (half > 0 ? 1 - half : 1) : 0;
  const MY = 640, MH = 250;
  return (
    <>
      <Shell x={100} y={140} s={26} at={0} parts={[{t: 'cargo kani autoharness ', at: 0}, {t: '-Z autoharness', at: 0, d: 14, c: C.orange, lock: true}, {t: ' --output-format=regular', at: '2.96s', hl: '2.96s', hc: C.teal}]} />
      {/* four machines fold into one */}
      {[0, 1, 2, 3].map(i => {
        const x0 = 1260 + i * 145, x1 = 1450;
        return <div key={i} style={{position: 'absolute', left: mix(x0, x1, fold), top: 130, opacity: i === 1 ? 1 : 1 - fold}}><CBMC x={0} y={0} s={mix(0.45, 0.6, i === 1 ? fold : 0)} at={0} d={i * 2} busy={['s1', '19.12s']} /></div>;
      })}
      {EST.map((l, i) => S.on(l.k) ? <Mono key={i} x={100} y={290 + i * 36} s={24} c={l.c || '#c9ced8'} w={l.c ? 700 : 500} style={{opacity: S.lin(l.k, 8)}}>{l.t}</Mono> : null)}
      {AVG.map((l, i) => S.on(l.k) ? <Mono key={i} x={100} y={530 + i * 36} s={24} c={l.c || (i === 2 ? C.text : '#c9ced8')} w={l.c || i === 2 ? 700 : 500} style={{opacity: S.lin(l.k, 8), background: i === 2 ? rgba(C.red, 0.16 * S.lin('22.24s', 8)) : undefined, borderRadius: 6}}>{l.t}</Mono> : null)}
      <CodeCard x={1240} y={360} w={620} s={24} at="s2" title="average · src/lib.rs" gut lines={[{t: 'pub fn average(a: u32, b: u32) -> u32 {', m: 'c'}, {t: '    (a + b) / 2', m: 'c'}, {t: '}', m: 'c'}]} marks={[{at: '24.56s', line: 2, a: 4, b: 11, c: C.red}]} />
      {/* overflow as clipping */}
      {mIn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: mIn}}>
          <div style={{position: 'absolute', left: 1260, top: MY - 4, width: 560, borderTop: `3px dashed ${rgba(C.red, 0.8)}`}} />
          <div style={{position: 'absolute', left: 1710, top: MY - 42, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.red}}>u32::MAX</div>
          <Meter x={1290} y={MY} h={MH} v={ab} label={half > 0.5 ? 'a / 2' : 'a'} />
          <Meter x={1420} y={MY} h={MH} v={ab} label={half > 0.5 ? 'b / 2' : 'b'} />
          <Meter x={1600} y={MY} h={MH} v={sumV} label={half > 0.5 ? 'sum' : 'a + b'} c={sumV >= 1 ? C.red : C.blue} clip={clip} />
          <Illus x={1240} y={MY + MH + 56} />
        </div>
      ) : null}
      {/* midpoint passes */}
      <Mark x={100} y={700} s={54} kind="ok" at="35.84s" />
      {S.on('35.84s') ? <Mono x={170} y={708} s={26} c={C.green} w={700} style={{opacity: S.lin('35.84s', 8)}}>midpoint:  ** 0 of 13 failed</Mono> : null}
      {/* two transport keys */}
      {[{k: '37.04s', g: '⏩', mini: 'Thread 12: …', cap: 'terse: scan a crate', x: 100}, {k: '39.76s', g: '▶', mini: 'Check 1: …', cap: 'regular: read one failure', x: 640}].map((o, i) => (
        <In key={i} at={o.k} x={o.x} y={820} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 96, height: 96, borderRadius: 16, background: 'linear-gradient(180deg, #3d434f, #2b3039)', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, color: C.text}}>{o.g}</div>
            <div>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.dim}}>{o.mini}</div>
              <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>{o.cap}</div>
            </div>
          </div>
        </In>
      ))}
    </>
  );
};
void T; void Svg; void rnd; void Note;
