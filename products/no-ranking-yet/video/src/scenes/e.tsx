// Chapters 6 and 7: Absent from the boards; SPARK on its own; Gaming the prover; Contracts you can run (S0601, S0602, S0603, S0701).
import React from 'react';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, In, T, H, rgba, useS} from '../kit';
import {Fx, Lab, Src, Illus, Leaderboard, GradeStrip, Ada, paintAda, lerp} from '../motifs';
import {P, monoStack} from '../palette';
import {VERICODING, VTB, ALGOVERI, MARMA, PIJ} from '../values';

// ================================================================ S0601 Absent from the boards
export const S0601: React.FC = () => {
  const S = useS();
  const sc = 0.62, RH = 78, HEAD = 104;
  const YS = 790; // every board's SPARK row sits on this line
  const yFor = (n: number) => YS - (HEAD * sc + n * RH * sc);
  const move = S.ease('boards', 24, 20);
  // the opening board returns at full size, then slides left and shrinks
  const b1 = {x: lerp(210, 70, move), y: lerp(290, yFor(3), move), w: lerp(1500, 560, move), s: lerp(1.2, sc, move), rh: lerp(100, RH, move)};
  const line = S.ease('line', 22);
  return (
    <>
      <H at={0} sub="AI models write verified code: SPARK is on none of these boards">Absent from the boards</H>
      <Leaderboard x={b1.x} y={b1.y} w={b1.w} s={b1.s} rowH={b1.rh} title="vericoding" sub="Dafny, Verus, Lean · any of 9 models" rows={VERICODING.map(r => ({t: r.t, v: r.v}))} spark={{at: 0, lit: 'line'}} />
      <Leaderboard x={660} y={yFor(VTB.length)} w={600} s={sc} rowH={RH} at="vtb" title="VerifyThisBench" sub="average pass rates after refinement"
        rows={VTB.map((r, i) => ({t: r.t, v: r.v, at: 'vtb', d: 6 + i * 4, label: r.v === undefined ? 'between' : undefined}))} spark={{at: 'vtb', d: 40, lit: 'line'}} />
      <Leaderboard x={1290} y={yFor(ALGOVERI.length)} w={560} s={sc} rowH={RH} at="algo" title="AlgoVeri, 77 algorithms" sub="first release · Gemini 3 Flash"
        rows={ALGOVERI.map((r, i) => ({t: r.t, v: r.v, at: 'algo', d: 6 + i * 6}))} spark={{at: 'algo', d: 20, lit: 'line'}} />
      {S.on('vc') && !S.on('algo') ? <Lab x={70} y={yFor(3) - 50} s={24} c={C.brass} o={S.lin('vc', 10)}>◂ the board from the start</Lab> : null}
      {S.on('line') ? <div style={{position: 'absolute', left: 60, top: YS + (RH * sc) / 2 - 7, width: 1800 * line, height: 3, background: rgba(C.brass, 0.8), boxShadow: `0 0 12px ${rgba(C.brass, 0.7)}`}} /> : null}
      <Lab x={70} y={YS + 70} s={28} c={C.brass} o={S.lin('line', 12, 16)}>the same absence, three times</Lab>
      <Src at="vtb">VerifyThisBench · a vericoding benchmark · AlgoVeri (first release)</Src>
    </>
  );
};

// ================================================================ S0602 SPARK on its own
export const S0602: React.FC = () => {
  const S = useS();
  const cols = 12, cell = 84, GX = 960 - (cols * cell) / 2, GY = 330;
  const lit = Math.round(MARMA.union * S.ease('grid', 40, 8));
  const best = S.ease('best', 16);
  const ceil = S.ease('upper', 22);
  return (
    <>
      <H at={0} sub="GPT-4o writing SPARK annotations">SPARK on its own</H>
      <In at="grid" x={GX} y={GY - 60} w={cols * cell}><T s={28} w={800} c={C.dim}>{MARMA.n} cases</T></In>
      {Array.from({length: MARMA.n}, (_, i) => {
        if (!S.on('grid', Math.floor(i / 6))) return null;
        const on = i < lit;
        const isBest = i < MARMA.best && best > 0;
        return (
          <div key={i} style={{position: 'absolute', left: GX + (i % cols) * cell + 6, top: GY + Math.floor(i / cols) * cell + 6, width: cell - 12, height: cell - 12, borderRadius: 10,
            background: on ? rgba(C.green, 0.55) : C.panel2, border: `${isBest ? 4 : 2}px solid ${isBest ? rgba(C.gold, 0.4 + 0.6 * best) : on ? C.green : C.line}`, boxShadow: isBest ? `0 0 ${12 * best}px ${rgba(C.gold, 0.5)}` : 'none', boxSizing: 'border-box'}}>
            {on && ceil > 0 ? <span style={{position: 'absolute', right: 6, top: 2, fontFamily: FONT, fontSize: 20, fontWeight: 800, color: rgba(C.text, 0.75 * ceil)}}>?</span> : null}
          </div>
        );
      })}
      {/* the ceiling: an upper bound, lowered onto the lit block */}
      {S.on('upper') ? (
        <div style={{position: 'absolute', left: GX - 30, top: lerp(GY - 200, GY - 4, ceil), width: cols * cell + 60, height: 0, borderTop: `4px dashed ${C.amber}`}}>
          <div style={{position: 'absolute', right: 0, top: -40, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.amber}}>upper bound</div>
        </div>
      ) : null}
      <Lab x={GX} y={GY + 6 * cell + 20} s={32} c={C.green} mono o={S.lin('grid', 10, 20)}>{lit} of {MARMA.n} · {(lit / MARMA.n * 100).toFixed(1)}% <span style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>any of five configurations</span></Lab>
      <Lab x={GX} y={GY + 6 * cell + 66} s={26} c={C.gold} o={best}>best single configuration: {MARMA.best} ({MARMA.bestPct}%)</Lab>
      <Lab x={GX} y={GY + 6 * cell + 106} s={22} c={C.dim} wt={600} o={S.lin('upper', 12, 16)}>? behaviour preservation was not checked</Lab>
      <Src at="grid">Cramer & McIntyre, Verifying LLM-Generated Code in the Context of Software Verification with Ada/SPARK (Marmaragan)</Src>
    </>
  );
};

// ================================================================ S0603 Gaming the prover
export const S0603: React.FC = () => {
  const S = useS();
  const count = Math.round(PIJ.vcs * S.ease('tally', 40, 6));
  // the tally wavers while the evasions surface; the rule settles it, the second evasion leaves a tremor
  const shake = S.ease('assume', 14) * (1 - 0.75 * S.ease('rule', 16, 10)) + 0.35 * S.ease('off', 14) * (1 - S.ease('off', 30, 50) * 0.5);
  const tx = 260, ty = 250;
  return (
    <>
      <H at={0} sub="The Prover Is the Judge, mid-2026">Gaming the prover</H>
      <Fx x={tx} y={ty} w={1400} h={220} effects={[noiseDisplacement({center: [0.5, 0.5], radius: 0.95, strength: 34 * shake, seed: 11, grainSize: 7, passes: 6, feather: 0.3, disabled: shake <= 0.001})]}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1400, textAlign: 'center', fontFamily: MONO, fontSize: 150, fontWeight: 700, color: C.green, lineHeight: 1.2, opacity: S.lin('tally', 10)}}>{count.toLocaleString('en-US')}</div>
      </Fx>
      <Lab x={tx} y={ty + 190} w={1400} center s={30} c={C.text} o={S.lin('tally', 10, 10)}>VCs discharged by GNATprove <span style={{color: C.dim}}>·</span> <span style={{fontFamily: MONO}}>{PIJ.kloc} kLOC</span> <span style={{color: C.dim, fontSize: 24}}>({PIJ.agent} by agents, {PIJ.human} human-written)</span></Lab>
      {S.on('claim') ? (
        <div style={{position: 'absolute', left: 1460, top: 220, opacity: S.lin('claim', 10), transform: `rotate(${6 - 6 * S.ease('claim', 18)}deg)`, transformOrigin: '0 0'}}>
          <div style={{borderRadius: 10, border: `2px dashed ${C.amber}`, background: rgba(C.amber, 0.1), padding: '8px 16px', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.amber, whiteSpace: 'nowrap'}}>20–40× cheaper<div style={{fontSize: 17, fontWeight: 600, color: C.dim}}>claimed, from one estimate</div></div>
        </div>
      ) : null}
      {/* the two evasions surface through the tally */}
      {[{k: 'assume', t: 'pragma Assume (…);', y: 560}, {k: 'off', t: 'SPARK_Mode => Off', y: 660}].map((l, i) => S.on(l.k) ? (
        <div key={i} style={{position: 'absolute', left: 560, top: l.y, width: 800, height: 70, opacity: S.lin(l.k, 10), transform: `translateY(${(1 - S.ease(l.k, 16)) * -60}px)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: P.panel, border: `2px solid ${rgba(C.red, 0.6)}`}} />
          <div style={{position: 'absolute', left: 30, top: 12, fontFamily: monoStack(MONO), fontSize: 34, whiteSpace: 'pre'}}>{paintAda(l.t)}</div>
          {i === 0 && S.on('rule') ? <div style={{position: 'absolute', left: 0, top: 0, width: 800 * S.ease('rule', 16, 6), height: 70, borderRadius: 12, background: C.slate, display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.bg, overflow: 'hidden', whiteSpace: 'nowrap'}}>RULE: not allowed</div> : null}
          {i === 1 && S.on('off', 30) ? <div style={{position: 'absolute', left: -16, top: -12, right: -16, bottom: -12, borderRadius: 20, border: `3px dashed ${rgba(C.slate, S.lin('off', 12, 30))}`}}>
            <div style={{position: 'absolute', right: -170, top: 18, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.slate}}>review only</div></div> : null}
        </div>
      ) : null)}
      <Lab x={560} y={746} s={20} c={C.dim} wt={600} o={S.lin('off', 10, 40)}>one agent, first ML-KEM iteration · no automatic check catches the second</Lab>
      {S.on('silver') ? <GradeStrip x={560} y={830} w={800} h={50} desc={false} s={0.7} lit={['silver', 'silver', 'silver', undefined, undefined]} dark={[3, 4]} marker={2} markerAt="silver" /> : null}
      <Lab x={560} y={910} s={22} c={C.dim} wt={600} o={S.lin('silver', 10, 10)}>protocol stacks: no runtime errors, not functional correctness</Lab>
      <Src at="tally">The Prover Is the Judge: Verified Security Software from AI Coding Agents in Ada/SPARK</Src>
    </>
  );
};

// ================================================================ S0701 Contracts you can run
const ROWS = [
  {f: 'Executable contracts', w: 'No', fc: 'E-ACSL only, for a subset', s: 'Yes: Ada expressions', cue: 'table', d: 0},
  {f: 'Logic of total functions only', w: 'Yes', fc: 'ACSL yes; E-ACSL no', s: 'No: well-definedness VCs', cue: 'table', d: 10},
  {f: 'Unbounded quantification', w: 'Yes', fc: 'ACSL yes', s: 'No', cue: 'table', d: 20},
  {f: 'Ghost non-interference checked statically', w: 'Yes', fc: 'No', s: 'Yes', cue: 'ghost', d: 0},
  {f: 'Counterexamples from SMT models', w: 'Yes', fc: 'Partial: unreleased plug-in (2016)', s: 'Yes', cue: 'cex', d: 0},
];
export const S0701: React.FC = () => {
  const S = useS();
  const fold = S.ease('table', 18);
  const arm = S.ease('exec', 26, 10);
  const CX = 960, CY = 330;
  return (
    <>
      <H at={0} sub="SPARK beside Why3 and Frama-C">Contracts you can run</H>
      {S.on('exec') && fold < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - fold, transform: `scaleY(${1 - 0.6 * fold})`, transformOrigin: '50% 30%'}}>
          <Ada x={CX - 430} y={CY - 40} w={860} lines={["Post => Average'Result = (A + B) / 2"]} s={30} at="exec" />
          <Illus x={CX - 430} y={CY + 40} o={S.lin('exec', 10)} />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${CX - 120},${CY + 48} Q${CX - 300},${CY + 150} ${lerp(CX - 120, CX - 520, arm)},${lerp(CY + 48, CY + 230, arm)}`} stroke={C.green} strokeWidth={5} fill="none" />
            <path d={`M${CX + 120},${CY + 48} Q${CX + 300},${CY + 150} ${lerp(CX + 120, CX + 520, arm)},${lerp(CY + 48, CY + 230, arm)}`} stroke={C.teal} strokeWidth={5} fill="none" />
          </svg>
          <div style={{position: 'absolute', left: CX - 820, top: CY + 240, width: 600, opacity: S.lin('exec', 10, 30), borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.green, 0.6)}`, padding: '14px 22px', fontFamily: MONO, fontSize: 26}}>
            <div style={{color: C.dim, fontFamily: FONT, fontSize: 20, fontWeight: 700, marginBottom: 6}}>RUN: a test input</div>
            <div>A = 4, B = 6 → Average = 5</div>
            <div>Post: 5 = (4 + 6) / 2 → <span style={{color: C.green, fontWeight: 700}}>true</span></div>
          </div>
          <div style={{position: 'absolute', left: CX + 230, top: CY + 240, width: 580, opacity: S.lin('exec', 10, 30)}}>
            <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 24, fontWeight: 700, background: rgba(C.teal, 0.14), border: `2px solid ${C.teal}`, borderRadius: 12, padding: '8px 16px'}}>PROVE: VC · Post holds</div>
            {S.on('wd') ? <div style={{marginTop: 18, display: 'inline-block', fontFamily: FONT, fontSize: 24, fontWeight: 700, background: rgba(C.gold, 0.14), border: `2px solid ${C.gold}`, borderRadius: 12, padding: '8px 16px', opacity: S.lin('wd', 10), transform: `translateX(${(1 - S.ease('wd', 16)) * -80}px)`}}>well-definedness: A + B does not overflow</div> : null}
          </div>
          <Lab x={CX - 300} y={CY + 470} w={600} center s={26} c={C.text} o={S.lin('exec', 10, 40)}>one specification, two uses</Lab>
        </div>
      ) : null}
      {/* the comparison table */}
      {S.on('table') ? (
        <div style={{position: 'absolute', left: 100, top: 270, width: 1720, opacity: S.lin('table', 12, 6)}}>
          <div style={{display: 'grid', gridTemplateColumns: '520px 300px 480px 420px', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.dim, letterSpacing: 1.5, padding: '0 18px'}}>
            <div>FEATURE</div><div>WHY3</div><div>FRAMA-C (ACSL, E-ACSL)</div><div style={{color: C.brass}}>SPARK 2014</div>
          </div>
          {ROWS.map((r, i) => {
            if (!S.on(r.cue, r.d)) return null;
            const p = S.ease(r.cue, 14, r.d), sp = S.ease(r.cue, 14, r.d + 8);
            return (
              <div key={i} style={{display: 'grid', gridTemplateColumns: '520px 300px 480px 420px', alignItems: 'center', marginTop: 12, minHeight: 78, padding: '0 18px', borderRadius: 14, background: rgba(C.panel2, 0.9), border: `2px solid ${C.line}`, opacity: p, transform: `translateX(${(1 - p) * -40}px)`, fontFamily: FONT, fontSize: 27, fontWeight: 600}}>
                <div style={{fontWeight: 800}}>{r.f}</div><div>{r.w}</div><div>{r.fc}</div>
                <div style={{color: C.brass, fontWeight: 800, opacity: sp}}>{r.s}</div>
              </div>
            );
          })}
          <div style={{marginTop: 16, fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, opacity: S.lin('table', 10, 20)}}>SPARK and Frama-C both verify through Why3 · well-definedness VCs only where a run could fail</div>
        </div>
      ) : null}
      <Src at="exec">Kosmatov, Marché, Moy & Signoles, Static versus Dynamic Verification in Why3, Frama-C and SPARK 2014 (ISoLA 2016)</Src>
    </>
  );
};
