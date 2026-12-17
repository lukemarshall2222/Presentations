// Chapters 0–1: 1-1 (the asterisk), 2-1 (zero width), 3-1 (two colour tables), 4-1 (stack, then heap).
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {lut} from '@remotion/effects/lut';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Note, Pane} from '../pat';
import {Background} from '../chrome';
import {ProvedCard, CornerCard, PUSH, DOORS_VEC, mix, clamp01} from '../kte';

// ---------------------------------------------------------------- 1-1 · the asterisk
export const S0001: React.FC = () => {
  const S = useS();
  const pop = S.on('card') ? S.sp('card') : 0;
  const slide = S.ease('halves', 26);
  const cx = mix(620, 140, slide);
  const star = S.on('small', 30) ? S.sp('small', 30, {damping: 10, stiffness: 180}) : 0;
  const small = S.lin('small', 16, 6);
  const titleP = S.on('title') ? S.sp('title') : 0;
  return (
    <>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 360, top: 120, width: 1200, opacity: Math.min(1, titleP * 1.5), transform: `translateY(${(1 - titleP) * 30}px)`, padding: '26px 44px', boxSizing: 'border-box', borderRadius: 24, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>Know the Edges</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Limits and commands in Creusot</T>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, pop * 1.4), transform: `scale(${0.85 + 0.15 * pop})`, transformOrigin: `${cx + 340}px 550px`}}>
        <ProvedCard x={cx} y={490} w={680} star={star} />
      </div>
      {S.on('small') ? (
        <div style={{position: 'absolute', left: cx - 120, top: 650, width: 920, textAlign: 'center', opacity: small, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: C.dim}}>
          <span style={{color: C.gold, fontWeight: 800, marginRight: 8}}>*</span>
          <span style={{color: C.text}}>for the code Creusot saw, on the machine it compiled for</span>
        </div>
      ) : null}
      {/* the other half: an empty shell prompt */}
      <Pane x={1080} y={490} w={700} h={150} title="terminal" term at="halves" d={12} s={24}>
        <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: rgba(C.green, 0.7), marginTop: 12}}>$ <span style={{color: rgba(C.text, 0.5 + 0.5 * Math.round((S.f / 15) % 2))}}>▌</span></div>
      </Pane>
      <In at="halves" d={6} x={cx} y={780} w={680} from="fade"><T s={26} w={700} c={C.gold} center>1 · three things it leaves out</T></In>
      <In at="halves" d={18} x={1080} y={780} w={700} from="fade"><T s={26} w={700} c={C.green} center>2 · the command line</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 2-1 · zero width
const MAXLEN = '18,446,744,073,709,551,615';
/** Counts a 20-digit number up, digit-wise, so the string stays exact at the end. */
const bigCount = (p: number) => {
  if (p >= 1) return MAXLEN;
  if (p <= 0) return '0';
  const digits = MAXLEN.replace(/,/g, '');
  const n = Math.max(1, Math.round(1 + p * (digits.length - 1)));
  const lead = digits.slice(0, n).split('').map((d, i) => i === n - 1 ? String(Math.floor(+d * p) % 10) : d).join('');
  const v = BigInt(lead);
  return v.toLocaleString('en-US');
};

const LowerBand: React.FC<{dx?: number; dy?: number}> = ({dx = 0, dy = 0}) => {
  const S = useS();
  const cp = S.on('ans') ? clamp01((S.f - S.at('ans', 20)) / 70) : 0;
  return (
    <div style={{position: 'absolute', left: dx, top: dy, width: 1920, height: 1080, color: C.text}}>
      <In at="q" x={100} y={540} from="up">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
          <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: '#e6c07b'}}>Vec{'<()>'}</div>
          <T s={27} w={600} c={C.dim}>a proved function calls <span style={{fontFamily: MONO, color: C.text}}>v.push(())</span></T>
        </div>
      </In>
      <Illus x={1000} y={548} t="for example" at="q" />
      {/* zero-width slots: tick marks on a line */}
      {S.on('q') ? (
        <Svg style={{opacity: S.lin('q', 12, 6)}}>
          <line x1={100} y1={650} x2={1300} y2={650} stroke={C.line} strokeWidth={4} />
          {Array.from({length: 101}, (_, i) => <line key={i} x1={100 + i * 12} y1={634} x2={100 + i * 12} y2={666} stroke={rgba('#e6c07b', 0.8)} strokeWidth={2} />)}
          <text x={1320} y={660} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>each slot: 0 bytes</text>
        </Svg>
      ) : null}
      <In at="q" d={8} x={100} y={710} from="fade">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
          <T s={28} w={700} c={C.dim}>len</T>
          <div style={{fontFamily: MONO, fontSize: 50, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>{bigCount(cp)}</div>
        </div>
      </In>
      <In at="q" d={12} x={100} y={790} from="fade">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
          <T s={28} w={700} c={C.dim}>memory used</T>
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.green}}>0 bytes</div>
        </div>
      </In>
    </div>
  );
};

export const S0101: React.FC = () => {
  const S = useS();
  // Vec<String>: slots, memory gauge, length
  const g = S.lin('gauge', 70, 10);
  const nSlots = Math.round(g * 8);
  const burn = S.on('burn') ? Math.min(S.lin('burn', 26) * 0.3, 0.3 * (1 - S.lin('note', 18, -4))) : 0;
  const slotO = S.lin('slot', 12);
  return (
    <>
      <Title at="code">Some panics are allowed</Title>
      <Src x={100} y={190} w={780} s={26} title="creusot-std/src/std/vec.rs" lines={PUSH} at="code"
        hl={[{at: 'code', a: 3, b: 3, c: C.violet, until: 'slot'}]}>
        {S.on('slot') ? (
          <div style={{position: 'absolute', left: 26, top: 39 + 13 + 39 + 4, width: 726, height: 31, boxSizing: 'border-box', border: `2.5px dashed ${rgba(C.amber, slotO)}`, borderRadius: 6, opacity: slotO, display: 'flex', alignItems: 'center', paddingLeft: 12, fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.amber}}>
            no <span style={{fontFamily: MONO, margin: '0 0 0 8px'}}>requires</span>: no bound on the length
          </div>
        ) : null}
      </Src>
      {/* an ordinary element type */}
      <In at="gauge" x={980} y={252} from="fade">
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#e6c07b'}}>Vec{'<String>'}</div>
          <T s={24} w={600} c={C.dim}>every element takes memory</T>
        </div>
      </In>
      <Illus x={980} y={430} t="for example" at="gauge" />
      {S.on('gauge') ? Array.from({length: nSlots}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 980 + i * 68, top: 310, width: 58, height: 58, borderRadius: 8, background: rgba(C.blue, 0.22), border: `2.5px solid ${C.blue}`}} />
      )) : null}
      <In at="gauge" x={980} y={386} from="fade"><T s={24} w={600} c={C.dim}>len <span style={{fontFamily: MONO, color: C.text}}>{nSlots}</span> <span style={{marginLeft: 10}}>of a possible</span> <span style={{fontFamily: MONO, color: C.text}}>{MAXLEN}</span></T></In>
      {S.on('gauge') ? (
        <div style={{position: 'absolute', left: 1600, top: 252, width: 210, color: C.text}}>
          <div style={{position: 'relative', marginLeft: 70, width: 60, height: 170, borderRadius: 10, border: `3px solid ${C.line}`, background: '#0f1115', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${g * 100}%`, background: g > 0.85 ? rgba(C.red, 0.85) : rgba(C.blue, 0.7)}} />
          </div>
          <T s={22} w={700} c={g > 0.98 ? C.red : C.dim} center style={{marginTop: 8}}>{g > 0.98 ? 'out of memory' : 'memory'}</T>
        </div>
      ) : null}
      {/* the zero-sized case, burning through on the overflow */}
      {burn > 0.01 ? (
        <Fx x={60} y={520} w={1800} h={360} effects={[filmBurn({progress: burn, center: [0.5, 0.5], seed: 7})]}>
          <LowerBand dx={-60} dy={-520} />
        </Fx>
      ) : <LowerBand />}
      <Ring x={1660} y={700} />
      {S.on('burn') ? (
        <div style={{position: 'absolute', left: 1000, top: 730, width: 820, textAlign: 'center', opacity: S.lin('burn', 10, 10), transform: `scale(${0.8 + 0.2 * S.ease('burn', 16, 10)})`, color: C.text}}>
          <div style={{display: 'inline-block', padding: '14px 34px', borderRadius: 16, background: rgba('#2a0f12', 0.92), border: `3px solid ${C.red}`, fontFamily: MONO, fontSize: 46, fontWeight: 700, color: C.red}}>capacity overflow</div>
          <T s={24} w={600} c={C.dim} center style={{marginTop: 10}}>a panic, with every goal proved</T>
        </div>
      ) : null}
      <CornerCard full={0} at="note" d={14} enter="note" />
    </>
  );
};

// ---------------------------------------------------------------- 3-1 · two colour tables
const ADD = [
  {t: '#[requires(a@ < 4_000_000_000 && b@ < 4_000_000_000)]', spec: true},
  {t: 'fn add(a: usize, b: usize) -> usize {'},
  {t: '    a + b'},
  {t: '}'},
];
/** A cooler colour table: reds down, blues up, a little less saturation. */
const COOL = (() => {
  const N = 9, lines = ['TITLE "cool"', `LUT_3D_SIZE ${N}`, ''];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const c = [r / (N - 1), g / (N - 1), b / (N - 1)];
    const l = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
    const d = c.map(v => l + (v - l) * 0.8);
    const o = [d[0] * 0.84, d[1] * 0.95 + 0.02, Math.min(1, d[2] * 1.04 + 0.08)];
    lines.push(o.map(v => clamp01(v).toFixed(4)).join(' '));
  }
  return lines.join('\n');
})();
const AX0 = 100, AXY = 650, PX_PER_B = 75; // px per billion

const Machine: React.FC<{bits32: number}> = ({bits32}) => {
  const S = useS();
  const maxX = mix(1560, AX0 + 4.294967295 * PX_PER_B, S.ease('ans', 30, 10) * bits32);
  const barEnd = AX0 + 8 * PX_PER_B;
  const over = bits32 > 0 && S.on('ans', 30);
  const breakO = 1 - bits32;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, color: C.text}}>
      <Src x={100} y={200} w={900} s={24} title="for example" lines={ADD} static_ />
      {/* the target tab */}
      <div style={{position: 'absolute', left: 1180, top: 280, padding: '12px 26px', borderRadius: 14, border: `3px solid ${bits32 ? C.teal : C.gold}`, background: rgba(bits32 ? C.teal : C.gold, 0.14), fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text}}>
        target: <span style={{fontFamily: MONO, color: bits32 ? C.teal : C.gold}}>{bits32 ? '32-bit' : '64-bit'}</span>
      </div>
      <div style={{position: 'absolute', left: 1180, top: 370, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, width: 640}}>usize is {bits32 ? 'u32' : 'u64'} before Creusot translates anything</div>
      <Svg>
        <line x1={AX0} y1={AXY} x2={1640} y2={AXY} stroke={C.line} strokeWidth={4} strokeLinecap="round" />
        {/* broken axis on 64-bit: the maximum is far, far away */}
        {breakO > 0.01 ? (
          <g opacity={breakO}>
            <rect x={1200} y={AXY - 14} width={44} height={28} fill={C.bg} />
            <line x1={1196} y1={AXY + 14} x2={1214} y2={AXY - 14} stroke={C.dim} strokeWidth={3} />
            <line x1={1228} y1={AXY + 14} x2={1246} y2={AXY - 14} stroke={C.dim} strokeWidth={3} />
          </g>
        ) : null}
        <line x1={AX0} y1={AXY - 14} x2={AX0} y2={AXY + 14} stroke={C.dim} strokeWidth={3} />
        <text x={AX0} y={AXY + 46} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">0</text>
        <line x1={maxX} y1={AXY - 30} x2={maxX} y2={AXY + 30} stroke={C.text} strokeWidth={4} />
        {/* the sum's range, up to just under 8 billion */}
        <rect x={AX0} y={AXY - 40} width={barEnd - AX0} height={26} rx={13} fill={rgba(C.gold, 0.85)} />
        {over ? <rect x={maxX} y={AXY - 40} width={barEnd - maxX} height={26} fill={rgba(C.red, 0.95)} /> : null}
        <text x={AX0} y={AXY - 58} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={26}>a + b: up to just under 8 billion</text>
      </Svg>
      <div style={{position: 'absolute', left: maxX - 220, top: AXY + 40, width: 440, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>
        usize::MAX<div style={{fontSize: 23, color: bits32 ? C.teal : C.gold}}>{bits32 && S.on('ans', 30) ? '4,294,967,295' : MAXLEN}</div>
      </div>
      {over ? <div style={{position: 'absolute', left: maxX + 40, top: AXY - 120, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.red}}>can overflow</div> : null}
    </div>
  );
};

/** Everything on 3-1 but the countdown, drawn for one target, so the 32-bit version can be regraded whole. */
const Body31: React.FC<{bits32: number}> = ({bits32}) => {
  const S = useS();
  const lay = S.lin('layout', 14);
  return (
    <>
      <Title at="line">Proved for one machine</Title>
      <In at="line" x={0} y={0} from="fade"><Machine bits32={bits32} /></In>
      <In at="code" d={20} x={100} y={420} from="fade"><T s={26} w={700} c={C.green}>proves on a 64-bit machine</T></In>
      {S.on('layout') ? (
        <div style={{position: 'absolute', left: 1180, top: 760, opacity: lay, transform: `translateY(${(1 - lay) * 20}px)`, display: 'flex', alignItems: 'center', gap: 18, color: C.text}}>
          <div style={{padding: '10px 18px', borderRadius: 10, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.14), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>size_of::&lt;MyStruct&gt;() = ?</div>
          <T s={24} w={600} c={C.dim}>chosen by the compiler,<br />for this build</T>
        </div>
      ) : null}
      <CornerCard full={1} at="note" d={10} />
    </>
  );
};
export const S0102: React.FC = () => {
  const S = useS();
  const lutO = S.lin('ans', 22);
  return (
    <>
      {lutO < 0.999 ? <Body31 bits32={0} /> : null}
      {lutO > 0.01 ? (
        <Fx x={0} y={0} w={1920} h={1080} style={{opacity: lutO}} effects={[lut({content: COOL})]}>
          <Background />
          <Body31 bits32={1} />
        </Fx>
      ) : null}
      <Ring x={1660} y={520} />
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · stack, then heap
const GX = 300, GY = 260, GW = 840, BAND = 230, GAPB = 50;
const STACK_Y = GY, HEAP_Y = GY + BAND + GAPB;
const Cell: React.FC<{x: number; y: number; t: string; c?: string; o?: number}> = ({x, y, t, c = C.gold, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 78, height: 40, borderRadius: 8, background: rgba(c, 0.25), border: `2.5px solid ${c}`, fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o}}>{t}</div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const gridO = S.lin('grid', 16);
  const stdO = S.on('grid', 20) ? S.lin('grid', 12, 20) * (1 - 0.6 * S.lin('stand', 12)) : 0;
  const land = S.ease('stand', 18, 30);   // values land in stack cells
  const move = S.ease('stand', 30, 110);  // then move together to the heap
  return (
    <>
      <Title at="grid">The vec! stand-in</Title>
      {/* the memory grid */}
      {gridO > 0.01 ? (
        <Fx x={GX} y={GY} w={GW} h={BAND * 2 + GAPB} style={{opacity: gridO}} effects={[dotGrid({dotSize: 9, gridSize: 30})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: GW, height: BAND, background: rgba(C.teal, 0.5)}} />
          <div style={{position: 'absolute', left: 0, top: BAND + GAPB, width: GW, height: BAND, background: rgba(C.blue, 0.5)}} />
        </Fx>
      ) : null}
      <In at="grid" x={100} y={STACK_Y + BAND / 2 - 22} from="left"><T s={34} w={800} c={C.teal}>stack</T></In>
      <In at="grid" d={4} x={100} y={HEAP_Y + BAND / 2 - 22} from="left"><T s={34} w={800} c={C.blue}>heap</T></In>
      {/* std's vec!: straight into the heap, struck through */}
      {stdO > 0.01 ? (
        <>
          {[0, 1, 2].map(i => <Cell key={i} x={GX + 120 + i * 96} y={HEAP_Y + 40} t={String(i + 1)} c={C.slate} o={stdO * (1 - S.lin('stand', 12))} />)}
          <div style={{position: 'absolute', left: 1220, top: 300, opacity: stdO, color: C.text}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim, textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 4}}>std::vec![1, 2, 3]</div>
            <T s={24} w={600} c={C.dim} style={{marginTop: 6}}>builds straight on the heap</T>
            <T s={26} w={800} c={C.red} style={{marginTop: 4}}>not supported</T>
          </div>
        </>
      ) : null}
      {/* the stand-in, from 100doors.rs */}
      <Src x={1200} y={450} w={680} s={21} title="tests/should_succeed/100doors.rs" lines={[{t: DOORS_VEC}]} at="stand" />
      {S.on('stand', 30) ? Array.from({length: 8}, (_, i) => {
        const x = GX + 60 + i * 96;
        const y0 = STACK_Y + 90, y1 = HEAP_Y + 120;
        const yy = mix(STACK_Y - 60, y0, land) + (y1 - y0) * move;
        return <Cell key={i} x={x} y={yy} t="false" o={S.lin('stand', 10, 30 + i * 2)} />;
      }) : null}
      <In at="stand" d={60} x={GX + 60} y={STACK_Y + 160} from="fade" out={S.at('stand', 108)}><T s={22} w={600} c={C.dim}>…and 92 more</T></In>
      <In at="stand" d={120} x={1200} y={580} w={680} from="fade"><T s={26} w={700} c={C.gold}>stack first, then the heap: one extra move</T></In>
      {/* import it by name */}
      <In at="import" x={GX} y={186} from="up">
        <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, padding: '8px 18px', borderRadius: 10, background: '#111318', border: `2px solid ${C.line}`, whiteSpace: 'nowrap'}}>
          <span style={{color: '#d6a8e8'}}>use</span> creusot_std::prelude::{'{'}
          <span style={{color: C.bg, background: C.gold, borderRadius: 5, padding: '0 6px', opacity: 0.5 + 0.5 * S.lin('import', 10, 10)}}>vec</span>, *{'};'}
        </div>
      </In>
      <Note x={GX + 640} y={198} at="import" d={10}>100doors.rs, line 16</Note>
      {/* from_elem's spec */}
      <In at="spec" x={GX} y={HEAP_Y + BAND + 26} w={1500} from="up">
        <T s={28} w={700} c={C.violet}>vec![elem; n] ⇒ length <span style={{fontFamily: MONO}}>n</span>; each element <span style={{fontFamily: MONO}}>elem</span> or a clone of it</T>
      </In>
      <Note x={GX} y={HEAP_Y + BAND + 72} at="spec" d={8}>creusot-std/src/std/vec.rs · from_elem's ensures</Note>
      <CornerCard full={2} at="note" d={10} />
    </>
  );
};
