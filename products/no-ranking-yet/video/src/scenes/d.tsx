// Chapters 4 and 5: Rust, for context; Faster than C?; Lines of proof per line of code; Harder to prove? (S0403, S0404, S0501, S0502).
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {fisheye} from '@remotion/effects/fisheye';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring} from '../kit';
import {Fx, Lab, Src, Illus, Mark, Ada, lerp} from '../motifs';
import {P} from '../palette';
import {RUST, RUST_OOB_X, TINYNF, RUST_OVER_ADA, RATIOS, RatioKind, SHOLIS} from '../values';

// ================================================================ S0403 Rust, for context
export const S0403: React.FC = () => {
  const S = useS();
  const X0 = 200, X1 = 1720, CY = 330, RY = 520;
  const bend = S.ease('checks', 30);
  const bar = S.ease('checks', 30, 30);
  const oob = S.ease('oob', 26);
  const BX = 200, BW = 1300, BY = 780; // the overhead bar: 2.0x spans BW
  const sx = (v: number) => BX + (v / 2) * BW;
  return (
    <>
      <H at={0} sub="one study of Rust against C">Rust, for context</H>
      {/* C: a straight line of instruction ticks */}
      <In at="rust" x={0} y={0} w={1920} h={1080} from="fade">
        <Lab x={100} y={CY - 18} s={32} c={P.rival}>C</Lab>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={X0} y1={CY} x2={X1} y2={CY} stroke={P.rival} strokeWidth={6} strokeLinecap="round" />
          {Array.from({length: 39}, (_, i) => <line key={i} x1={X0 + 20 + i * 39} y1={CY - 12} x2={X0 + 20 + i * 39} y2={CY + 12} stroke={rgba(P.rival, 0.7)} strokeWidth={3} />)}
        </svg>
        <Lab x={100} y={RY - 18} s={32} c={P.rust}>Rust</Lab>
      </In>
      {/* Rust: the same distance, folded by zigzag where its compiler inserts checks */}
      <Fx x={X0} y={RY - 70} w={X1 - X0} h={140} effects={[zigzag({colors: [P.rust, P.rust], direction: 'horizontal', thickness: 7, gap: 300, angle: 0, offset: 0, amplitude: 48 * bend, wavelength: 78, maskToSourceAlpha: false, disabled: !S.on('rust')})]}>
        <div style={{position: 'absolute', left: 0, top: 0, width: X1 - X0, height: 140}} />
      </Fx>
      <Lab x={X0} y={RY + 84} s={22} c={C.dim} wt={600} o={S.lin('checks', 10, 10)}>each fold: a check the compiler inserted</Lab>
      {/* the overhead bar */}
      {S.on('checks') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={BX} y={BY} width={(sx(1) - BX)} height={48} rx={10} fill={rgba(C.slate, 0.55)} opacity={bar} />
            <rect x={sx(1)} y={BY} width={(sx(RUST.slow) - sx(1)) * bar} height={48} fill={rgba(P.rust, 0.45)} />
            <rect x={sx(1)} y={BY} width={(sx(1 + RUST_OOB_X) - sx(1)) * oob} height={48} fill={P.rust} />
            <line x1={sx(1)} y1={BY - 16} x2={sx(1)} y2={BY + 64} stroke={C.text} strokeWidth={3} />
          </svg>
          <Lab x={sx(1) - 20} y={BY + 70} s={24} c={C.text} mono o={bar}>1×</Lab>
          <Lab x={BX} y={BY + 70} s={22} c={C.dim} o={bar}>C</Lab>
          <Lab x={sx(RUST.slow) + 16} y={BY + 4} s={36} c={P.rust} mono o={bar}>{RUST.slow}×</Lab>
          <Lab x={BX} y={BY + 110} s={22} c={C.dim} o={bar} wt={600}>{RUST.slow}× is the study's headline average; its two benchmark sets gave {RUST.sets[0]}× and {RUST.sets[1]}×</Lab>
        </>
      ) : null}
      <Lab x={sx(1)} y={BY - 60} s={26} c={P.rust} o={oob}>out-of-bounds checks: {RUST.oob}% of the overhead <span style={{color: C.dim, fontSize: 22}}>(≈ {RUST_OOB_X}×)</span></Lab>
      <Src at="rust">Zhang et al., Rust performance overhead versus C</Src>
    </>
  );
};

// ================================================================ S0404 Faster than C? (pause)
export const S0404: React.FC = () => {
  const S = useS();
  const X = 140, Y = 280, CW = 190, BOT = 860, PERB = 20, BH = 10; // bricks of 20 instructions
  const flex = S.ease('flex', 14);
  const ans = S.on('type');
  const gate = 1 - S.ease('type', 20, 40);
  const snap = S.ease('type', 24, 10);
  const AX = 1080, AW = 740, AY = 440;
  return (
    <>
      <H at={0} sub="the same network driver, four languages: x86 instructions in the main loop">Faster than C?</H>
      <In at="table" x={X} y={Y} w={4 * CW + 120} h={140}>
        <div style={{display: 'grid', gridTemplateColumns: `140px repeat(4, ${CW}px)`, rowGap: 10, fontFamily: FONT}}>
          <div />{TINYNF.langs.map((l, i) => <div key={l} style={{fontSize: 30, fontWeight: 800, color: l === 'Ada' ? C.brass : l === 'Rust' ? P.rust : C.text, textAlign: 'center'}}>{l}</div>)}
          <div style={{fontSize: 22, fontWeight: 700, color: C.dim, alignSelf: 'center'}}>restricted</div>
          {TINYNF.restricted.map((v, i) => <div key={i} style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, textAlign: 'center', color: C.text}}>{v}</div>)}
          <div style={{fontSize: 22, fontWeight: 700, color: C.dim, alignSelf: 'center', opacity: 0.6 + 0.4 * flex}}>flexible</div>
          {TINYNF.flexible.map((v, i) => <div key={i} style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, textAlign: 'center', color: flex > 0 && (i === 0 || i === 2) ? C.gold : rgba(C.text, 0.55 + 0.45 * flex)}}>{v}</div>)}
        </div>
      </In>
      {/* restricted: columns of instruction bricks */}
      {TINYNF.restricted.map((v, i) => {
        const nb = v / PERB;
        const shown = nb * S.ease('table', 40, 10 + i * 6);
        const x = X + 140 + i * CW + 35;
        const col = TINYNF.langs[i] === 'Ada' ? C.brass : TINYNF.langs[i] === 'Rust' ? P.rust : C.slate;
        return (
          <div key={i}>
            {Array.from({length: Math.ceil(shown)}, (_, k) => {
              const part = Math.min(1, shown - k);
              return <div key={k} style={{position: 'absolute', left: x, top: BOT - (k + 1) * (BH + 2) + (1 - part) * BH, width: 120, height: BH * part, borderRadius: 2, background: col, opacity: 0.85}} />;
            })}
          </div>
        );
      })}
      <Lab x={X + 140} y={BOT + 14} s={20} c={C.dim} wt={600} o={S.lin('table', 10, 30)}>one brick = {PERB} instructions · restricted model · Rust ≈ {RUST_OVER_ADA}× Ada</Lab>
      {/* the question; during the countdown only it, the table and the ring show */}
      <In at="q" x={AX} y={Y} w={AW} out="type"><T s={40} w={800}>Ada checks array bounds, and C doesn't.</T><T s={40} w={800} c={C.brass} style={{marginTop: 12}}>How can Ada come in under C?</T></In>
      <Ring x={AX + AW / 2} y={680} />
      {ans ? (
        <div style={{position: 'absolute', left: AX, top: AY - 120, width: AW, opacity: S.lin('type', 10)}}>
          <T s={30} w={700}>The index type matches the array exactly</T>
          {/* the array of 256 cells */}
          <div style={{position: 'absolute', left: 60, top: 110, width: 640, height: 60, display: 'flex'}}>
            {Array.from({length: 256}, (_, k) => <div key={k} style={{flex: 1, borderRight: k % 16 === 15 ? `1px solid ${rgba(C.bg, 1)}` : undefined, background: rgba(C.blue, k % 2 ? 0.55 : 0.75)}} />)}
          </div>
          <Lab x={60} y={178} s={20} c={C.dim} mono>0</Lab><Lab x={660} y={178} s={20} c={C.dim} mono>255</Lab>
          {/* the gate in front of the array fades: nothing left to check */}
          <div style={{position: 'absolute', left: -10, top: 90, width: 56, height: 100, opacity: gate, borderRadius: 8, border: `3px solid ${C.red}`, background: rgba(C.red, 0.12)}}>
            <div style={{position: 'absolute', left: -20, top: 104, width: 100, textAlign: 'center', fontFamily: FONT, fontSize: 17, fontWeight: 700, color: C.red}}>bounds check</div>
          </div>
          {/* the type tag slides under and snaps to the array's width */}
          <div style={{position: 'absolute', left: 60 + (1 - snap) * 160, top: 220, width: lerp(360, 640, snap), height: 54, borderRadius: 10, border: `2.5px solid ${C.brass}`, background: rgba(C.brass, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap'}}><span style={{color: P.kw}}>type</span> Slot <span style={{color: P.kw}}>is range</span> <span style={{color: P.num}}>0</span> .. <span style={{color: P.num}}>255</span>;</span>
          </div>
          <div style={{position: 'absolute', left: 60, top: 292}}><Illus rel /></div>
        </div>
      ) : null}
      {S.on('plain') ? (
        <div style={{position: 'absolute', left: AX + 60, top: 790, display: 'flex', alignItems: 'center', gap: 22, opacity: S.lin('plain', 10), borderRadius: 14, border: `2px solid ${rgba(C.brass, 0.55)}`, background: C.panel, padding: '10px 20px'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800}}>TinyNF</div>
          <Mark i={0} struck p={S.ease('plain', 10, 6)} size={40} label={false} />
          <Mark i={1} struck p={S.ease('plain', 10, 14)} size={40} label={false} />
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.amber}}>Ada, not SPARK</div>
        </div>
      ) : null}
      <Src at="table">Pirelli et al., safe network drivers in Ada, Rust and C# (TinyNF)</Src>
    </>
  );
};
void Ada;

// ================================================================ ratio stacks (S0501, S0502)
export const KIND: Record<RatioKind, {t: string; c: string}> = {
  proof: {t: 'proof : code', c: C.blue},
  spec: {t: 'spec : code', c: C.brass},
  mixed: {t: 'ghost : code · spec + proof : code + tests', c: C.violet},
};
/** One stack: a code sheet at the base, r sheets of the ratio's kind above it (a cut sheet for the fraction). */
export const RatioStack: React.FC<{x: number; base: number; r: number; kind: RatioKind; p?: number; sh?: number; w?: number; label?: string; sub?: string; val?: string}> = ({x, base, r, kind, p = 1, sh = 22, w = 130, label, sub, val}) => {
  const n = r * p;
  const col = KIND[kind].c;
  const sheet = (k: number, frac: number, c: string, key: string) => (
    <div key={key} style={{position: 'absolute', left: x + 6 * ((k % 2) - 0.5), top: base - (k + 1) * sh, width: w * frac, height: sh - 3, borderRadius: 3, background: `linear-gradient(180deg, ${rgba(c, 0.95)}, ${rgba(c, 0.6)})`, border: `1px solid ${rgba('#000', 0.35)}`, transform: 'skewX(-8deg)'}} />
  );
  return (
    <>
      {sheet(0, 1, C.slate, 'code')}
      {Array.from({length: Math.ceil(n)}, (_, k) => sheet(k + 1, Math.min(1, n - k), col, 's' + k))}
      {val ? <div style={{position: 'absolute', left: x - 30, width: w + 60, top: base - (Math.ceil(n) + 1) * sh - 40, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: col, opacity: p}}>{val}</div> : null}
      {label ? <div style={{position: 'absolute', left: x - 30, width: w + 60, top: base + 10, textAlign: 'center', fontFamily: FONT, fontSize: 21, fontWeight: 800, color: C.text, lineHeight: 1.1}}>{label}</div> : null}
      {sub ? <div style={{position: 'absolute', left: x - 30, width: w + 60, top: base + 62, textAlign: 'center', fontFamily: FONT, fontSize: 17, fontWeight: 600, color: C.dim, lineHeight: 1.1}}>{sub}</div> : null}
    </>
  );
};
const CUE = ['sel4', 'verus', 'verus', 'iron', 'ever', 'spark', 'spark', 'spark', 'ghost', 'dafny'];
export const stackX = (i: number) => 120 + i * 168 + (i >= 5 ? 40 : 0) + (i >= 8 ? 40 : 0);
export const fmtR = (r: number) => `${Number.isInteger(r) ? r : r.toFixed(r < 2 ? 2 : 1)} : 1`;

// ================================================================ S0501 Lines of proof per line of code
export const S0501: React.FC = () => {
  const S = useS();
  const BASE = 860, SH = 24;
  const groups: [RatioKind, number, number][] = [['proof', 0, 4], ['spec', 5, 7], ['mixed', 8, 9]];
  return (
    <>
      <H at={0} sub="each stack: one sheet of code, and its ratio's worth of sheets on top">Lines of proof per line of code</H>
      {groups.map(([k, a, b], gi) => {
        const on = S.on(CUE[a]);
        return on ? (
          <div key={gi} style={{position: 'absolute', left: stackX(a) - 20, top: 250, width: stackX(b) + 150 - stackX(a), opacity: S.lin(CUE[a], 10)}}>
            <div style={{height: 6, borderRadius: 3, background: KIND[k].c}} />
            <div style={{marginTop: 6, fontFamily: FONT, fontSize: k === 'mixed' ? 17 : 22, fontWeight: 800, color: KIND[k].c, textAlign: 'center', lineHeight: 1.15}}>{k === 'mixed' ? <>ghost : code<br />spec + proof : code + tests</> : KIND[k].t}</div>
          </div>
        ) : null;
      })}
      {RATIOS.map((r, i) => {
        const cue = CUE[i];
        if (!S.on(cue)) return null;
        const d = cue === 'verus' ? (i - 1) * 12 : cue === 'spark' ? (i - 5) * 12 : 0;
        const p = S.ease(cue, 26, d);
        const label = r.tool === 'SPARK' ? r.t : r.t.startsWith('Verus') ? r.t : r.t === '10 case studies' ? 'Dafny, 10 studies' : r.t;
        const sub = r.tool === 'SPARK' ? 'SPARK' : r.t.startsWith('Verus') ? (r.note ?? '') : r.t === '10 case studies' ? '' : r.tool;
        return <div key={i} style={{opacity: S.lin(cue, 8, d)}}><RatioStack x={stackX(i)} base={BASE} r={r.r} kind={r.kind} p={p} sh={SH} label={label} sub={r.note && r.tool === 'SPARK' ? '400 : 25 lines' : sub} val={fmtR(r.r)} /></div>;
      })}
      <Src at="sel4">Heiser 2025; Ironclad; EverCrypt; Blanovschi, TU Delft 2025; Dross & Kanig; Dafny case studies</Src>
    </>
  );
};

// ================================================================ S0502 Harder to prove? (pause)
export const S0502: React.FC = () => {
  const S = useS();
  const diff = S.on('diff') ? 0.5 + 0.5 * Math.sin((S.f - S.at('diff')) / 4) * (1 - S.lin('diff', 40, 10)) : 0;
  const lens = S.ease('lens', 26);
  const pair = 1 - S.ease('lens', 16);
  const sh = 1 - S.ease('sholis', 18);
  const qs = RATIOS[5], ir = RATIOS[3];
  return (
    <>
      <In at="q" x={160} y={140} w={1600} out="lens"><T s={46} w={800} center>A SPARK quicksort at 13.8 : 1. Ironclad at 5 : 1.</T><T s={38} w={700} center c={C.brass} style={{marginTop: 10}}>Is SPARK nearly three times the work?</T></In>
      {/* the two stacks, pulled forward */}
      {S.on('q') && pair > 0 ? (
        <div style={{opacity: pair * S.lin('q', 10)}}>
          {[{r: qs, x: 640}, {r: ir, x: 1120}].map((o, i) => (
            <React.Fragment key={i}>
              <RatioStack x={o.x} base={860} r={o.r.r} kind={o.r.kind} sh={28} w={160} label={o.r.t === 'quicksort' ? 'SPARK quicksort' : 'Ironclad'} sub={o.r.tool} val={fmtR(o.r.r)} />
              <div style={{position: 'absolute', left: o.x - 30, top: 940, width: 220, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: KIND[o.r.kind].c, borderRadius: 10, border: `2.5px solid ${rgba(KIND[o.r.kind].c, 0.4 + 0.6 * diff)}`, background: rgba(KIND[o.r.kind].c, 0.08 + 0.3 * diff), padding: '4px 0', opacity: S.lin('diff', 10)}}>{KIND[o.r.kind].t}</div>
            </React.Fragment>
          ))}
        </div>
      ) : null}
      <Ring x={1660} y={560} />
      <In at="diff" x={160} y={150} w={1600} out="lens"><T s={1} w={400}>{' '}</T></In>
      {/* the whole row, seen through a lens: heights swell and shrink with where they sit */}
      {S.on('lens') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: lens * sh}}>
          <T s={40} w={800} style={{position: 'absolute', left: 100, top: 120}}>Ratios mislead: proof size tracks the specification</T>
          <Fx x={0} y={220} w={1920} h={700} effects={[fisheye({fieldOfView: 0.3 + 1.9 * lens, radius: 1, zoom: 1, center: [0.5, 0.7]})]}>
            {RATIOS.map((r, i) => <RatioStack key={i} x={stackX(i)} base={560} r={r.r} kind={r.kind} sh={20} label={r.tool === 'SPARK' ? r.t : r.t.startsWith('Verus') ? r.t : r.tool === 'Dafny' && r.t !== 'Ironclad' ? 'Dafny, 10' : r.t} val={fmtR(r.r)} />)}
          </Fx>
        </div>
      ) : null}
      {S.on('square') ? (
        <div style={{position: 'absolute', left: 1460, top: 110, width: 330, height: 200, opacity: S.lin('square', 12) * Math.max(0.35, sh)}}>
          <svg width={330} height={170}>
            <line x1={20} y1={150} x2={310} y2={150} stroke={C.dim} strokeWidth={3} /><line x1={20} y1={150} x2={20} y2={10} stroke={C.dim} strokeWidth={3} />
            <path d={`M20,150 ${Array.from({length: 30}, (_, k) => { const t = (k + 1) / 30; return `L${20 + 280 * t},${150 - 135 * t * t}`; }).join(' ')}`} fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="600" strokeDashoffset={600 * (1 - S.ease('square', 26))} />
          </svg>
          <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.dim}}>proof size vs. spec size, roughly quadratic</div>
        </div>
      ) : null}
      <Lab x={100} y={936} s={26} c={C.brass} o={S.lin('above', 12) * sh}>SPARK's two highest, 13.8 and 16, sit above every Dafny and Verus figure, near seL4's 20</Lab>
      {S.on('sholis') ? (
        <In at="sholis" d={6} x={420} y={420} w={1080} h={260} from="pop">
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.brass, 0.55)}`, borderTop: `6px solid ${C.brass}`}} />
          <div style={{position: 'absolute', left: 40, top: 30, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>SHOLIS <span style={{color: C.dim, fontWeight: 600, fontSize: 24}}>helicopter landing safety system</span></div>
          <div style={{position: 'absolute', left: 40, top: 96, fontFamily: MONO, fontSize: 50, fontWeight: 700, color: C.brass, whiteSpace: 'nowrap'}}>{SHOLIS.py} person-years · {SHOLIS.kloc} KLoC</div>
          <div style={{position: 'absolute', left: 40, top: 184, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>effort reported, not a ratio · ≈ {SHOLIS.perPY.toLocaleString('en-US')} lines per person-year</div>
        </In>
      ) : null}
      <Src at="lens">Heiser, Benchmarking crimes meet formal verification (2025), citing Matichuk et al. 2015 · SHOLIS</Src>
    </>
  );
};
