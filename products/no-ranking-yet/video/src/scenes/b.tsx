// Chapters 2 and 3 (first beat): Against Frama-C; The provers underneath (S0201, S0202, S0203, S0301).
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {lightTrail} from '@remotion/effects/light-trail';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, rnd} from '../kit';
import {Fx, Lab, Src, SampleCard, Hallmarks, lerp, clamp01} from '../motifs';
import {P} from '../palette';
import {SBE, SBE_ACSL_AUTO, POP_REST, PER_STUDENT_MONTH, JP} from '../values';

// ================================================================ S0201 The 2010 head-to-head
export const S0201: React.FC = () => {
  const S = useS();
  const stone = {x: 70, y: 150, w: 1060, h: 250};
  const streak = (k: string, y: number, c: string) => {
    const p = S.ease(k, 26);
    if (!S.on(k)) return null;
    return <div style={{position: 'absolute', left: stone.x + 60, top: stone.y + y, width: (stone.w - 120) * p, height: 22, borderRadius: 11, background: `linear-gradient(90deg, ${rgba(c, 0.2)}, ${c} 30%, ${rgba(c, 0.85)} 80%, ${rgba(c, 0.3)})`, boxShadow: `0 0 18px ${rgba(c, 0.5)}`, filter: 'url(#rough)'}} />;
  };
  const age = S.ease('old', 30, 26);
  return (
    <>
      <H at={0} sub="SPARK against Frama-C and its specification language, ACSL">The 2010 head-to-head</H>
      <SampleCard x={360} y={300} w={1200} h={630} at="frama" title="SPARK and ACSL, the same programs" src="Brito & Pinto, Ada-Europe 2010" st={[true, true, false]} strike="old" age={age} size={58}>
        {/* the touchstone */}
        <div style={{position: 'absolute', left: stone.x, top: stone.y, width: stone.w, height: stone.h, borderRadius: 16, background: 'linear-gradient(180deg, #23252a, #15161a)', border: '2px solid #34373e', boxShadow: 'inset 0 6px 16px rgba(0,0,0,0.6)', opacity: S.lin('same', 12)}} />
        <Lab x={stone.x + 20} y={stone.y + 14} s={18} c={rgba(C.dim, 0.8)} o={S.lin('same', 12)}>TOUCHSTONE</Lab>
        {streak('rte', 70, C.brass)}
        {streak('func', 160, C.blue)}
        <Lab x={stone.x + 60} y={stone.y + 100} s={28} c={C.brass} o={S.lin('rte', 12, 14)}>runtime safety: less effort in SPARK</Lab>
        <Lab x={stone.x + 60} y={stone.y + 190} s={28} c={C.blue} o={S.lin('func', 12, 14)}>full functional proofs: favoured Frama-C</Lab>
        <Lab x={560} y={530} s={22} c={C.dim} o={S.lin('old', 12, 30)} w={600} wt={600}>predates SPARK 2014 and its SMT back end</Lab>
      </SampleCard>
      <Src at="frama">Brito & Pinto, Program Verification in SPARK and ACSL: A Comparative Case Study, Ada-Europe 2010</Src>
    </>
  );
};

// ================================================================ S0202 Same algorithms, ported
const field = (n: number, cols: number, pitch: number) => Array.from({length: n}, (_, i) => ({x: (i % cols) * pitch + pitch / 2, y: Math.floor(i / cols) * pitch + pitch / 2}));
export const S0202: React.FC = () => {
  const S = useS();
  const PW = 760, PH = 470, PY = 300;
  const panels = [
    {k: 'spark', t: 'SPARK', x: 140, n: SBE.spark.vcs, cols: 36, c: C.brass},
    {k: 'acsl', t: 'ACSL', x: 1020, n: SBE.acsl.vcs, cols: 24, c: C.blue},
  ];
  const ht = S.ease('vcs', 20);           // the solid proof breaks into a halftone screen
  const exact = S.ease('vcs', 16, 26);    // then resolves into one dot per VC
  const green = S.ease('auto', 24);
  return (
    <>
      <H at={0} sub="the algorithms of ACSL by Example, proved again in SPARK">Same algorithms, ported</H>
      {panels.map((p, j) => {
        const pitch = (PW - 60) / p.cols;
        const dots = field(p.n, p.cols, pitch);
        const sz = pitch * 0.62;
        return (
          <In key={j} at="port" d={j * 6} x={p.x} y={PY} w={PW} h={PH + 70}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: C.panel, border: `2px solid ${rgba(p.c, 0.5)}`, borderTop: `6px solid ${p.c}`}} />
            <Lab x={28} y={16} s={32} c={p.c}>{p.t}</Lab>
            <Lab x={PW - 300} y={20} w={272} right s={28} c={C.text} mono o={S.lin('vcs', 10, 10)}>{p.n} VCs</Lab>
            <div style={{position: 'absolute', left: 30, top: 70, width: PW - 60, height: PH - 30}}>
              {/* the heap chapter's proof as one solid block, broken into a screen by halftone */}
              {exact < 1 ? (
                <div style={{position: 'absolute', inset: 0, opacity: 1 - exact}}>
                  <Fx x={0} y={0} w={PW - 60} h={PH - 30} effects={[halftone({colorMode: 'solid', dotColor: p.c, dotSpacing: pitch, dotSize: lerp(pitch * 1.5, sz, ht), shape: 'circle', invert: false, disabled: ht <= 0})]}>
                    <div style={{position: 'absolute', left: 0, top: 0, width: PW - 60, height: Math.ceil(p.n / p.cols) * pitch, background: ht <= 0 ? rgba(p.c, 0.35) : '#000', borderRadius: 10}} />
                  </Fx>
                  {ht <= 0 ? <Lab x={0} y={(PH - 30) / 2 - 18} w={PW - 60} center s={28} c={C.text}>heap chapter: one proof</Lab> : null}
                </div>
              ) : null}
              {exact > 0 ? (
                <svg width={PW - 60} height={PH - 30} style={{position: 'absolute', left: 0, top: 0, opacity: exact}}>
                  {dots.map((d, i) => {
                    let col = p.c;
                    if (j === 0) col = green > 0 && i / p.n < green * 1.02 ? C.green : p.c;
                    if (j === 1 && i === p.n - 4 && S.on('unproved')) col = C.red;
                    let dx = 0, dy = 0;
                    if (j === 1 && i >= p.n - 3 && S.on('coq')) { col = C.amber; const m = S.ease('coq', 20, (i - (p.n - 3)) * 4); dx = m * (PW - 190 - d.x + (i - p.n + 3) * 30); dy = m * (PH - 20 - d.y); }
                    return <circle key={i} cx={d.x + dx} cy={d.y + dy} r={sz / 2} fill={col} />;
                  })}
                </svg>
              ) : null}
            </div>
            {j === 1 && S.on('coq') ? (
              <div style={{position: 'absolute', left: PW - 230, top: PH - 2, width: 200, height: 62, borderRadius: 12, border: `2.5px solid ${C.amber}`, background: rgba(C.amber, 0.12), opacity: S.lin('coq', 10), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, boxSizing: 'border-box'}}>
                <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.amber}}>Coq</span>
              </div>
            ) : null}
          </In>
        );
      })}
      <Lab x={140} y={PY + PH + 90} s={28} c={C.green} o={S.lin('auto', 12, 10)}>all 772 proved automatically</Lab>
      <Lab x={1020} y={PY + PH + 90} s={28} c={C.text} o={S.lin('coq', 12, 20)}>{SBE_ACSL_AUTO} automatic · <span style={{color: C.red}}>1 unproved</span> · <span style={{color: C.amber}}>3 in Coq</span></Lab>
      {/* the run times: equal */}
      {S.on('wash') ? [0, 1].map(j => (
        <div key={j} style={{position: 'absolute', left: j ? 1020 : 140, top: PY + PH + 140, width: 520 * S.ease('wash', 20), height: 30, borderRadius: 15, background: rgba(j ? C.blue : C.brass, 0.75)}}>
          <span style={{position: 'absolute', left: 540, top: -4, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin('wash', 10, 16), whiteSpace: 'nowrap'}}>8 min</span>
        </div>
      )) : null}
      <Lab x={1020} y={PY + PH + 180} s={20} c={C.dim} o={S.lin('wash', 10, 16)} wt={600}>all chapters, run in parallel</Lab>
      <Lab x={140} y={PY + PH + 180} s={20} c={C.dim} o={S.lin('wash', 10, 16)} wt={600}>all chapters, with proof caching</Lab>
      {S.on('wash') ? <div style={{position: 'absolute', left: 1200, top: 128}}><Hallmarks st={[true, true, true]} at="wash" d={20} size={44} ls={14} short gap={10} cap="this study" /></div> : null}
      <Src at="port">Creuse, Huguet, Garion & Hugues, SPARK by Example, HILT 2018 · heap chapter</Src>
    </>
  );
};
void T; void Svg; void Arrow; void rnd; void clamp01;

// ================================================================ S0203 More goals, worse? (pause)
export const S0203: React.FC = () => {
  const S = useS();
  const qOut = S.ease('ans', 16);
  const unit = 1.15; // px per VC in the stacks
  const SX = 220, SB = 880; // stack left, stack bottom
  const slide = S.ease('init', 24, 6);
  const ticks = Math.round(SBE.algos * S.ease('people', 40, 6));
  return (
    <>
      {/* the question: only this, the two numbers and the ring during the countdown */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, opacity: 1 - qOut}}>
        <In at="q" x={160} y={180} w={1600}><T s={52} w={800} center>More goals, worse?</T></In>
        <In at="q" d={6} x={160} y={270} w={1600}><T s={34} w={500} center c={C.dim}>On the same heap algorithms, which tool came out ahead?</T></In>
        <In at="q" d={10} x={360} y={400} w={500}><T s={130} w={800} center c={C.brass} mono>772</T><T s={30} w={700} center c={C.dim}>SPARK VCs</T></In>
        <In at="q" d={14} x={1060} y={400} w={500}><T s={130} w={800} center c={C.blue} mono>297</T><T s={30} w={700} center c={C.dim}>ACSL VCs</T></In>
      </div>
      <Ring x={960} y={790} />
      {S.on('ans') ? (
        <>
          <In at="ans" x={100} y={130} w={1700}><T s={46} w={800}>SPARK: every goal proved. A VC count measures how finely the work is split.</T></In>
          {/* pop_heap: 377 thin bars against 93 */}
          {S.on('init') ? (
            <div style={{opacity: S.lin('init', 10)}}>
              <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
                {Array.from({length: SBE.spark.pop}, (_, i) => {
                  const isInit = i >= POP_REST;
                  const y = SB - (i + 1) * unit;
                  const dx = isInit ? slide * 190 : 0, dy = isInit ? slide * (POP_REST * unit) : 0;
                  return <rect key={i} x={SX + dx} y={y + dy} width={130} height={unit * 0.7} fill={isInit ? C.teal : C.brass} />;
                })}
                {Array.from({length: SBE.acsl.pop}, (_, i) => <rect key={'a' + i} x={SX + 520} y={SB - (i + 1) * unit} width={130} height={unit * 0.7} fill={C.blue} />)}
              </svg>
              <Lab x={SX} y={SB + 14} s={24} c={C.brass}>SPARK · {SBE.spark.pop}</Lab>
              <Lab x={SX + 520} y={SB + 14} s={24} c={C.blue}>ACSL · {SBE.acsl.pop}</Lab>
              <Lab x={SX} y={SB + 46} s={22} c={C.dim} wt={600}>pop_heap VCs</Lab>
              <Lab x={SX + 180} y={SB - SBE.spark.init * unit - 40} s={24} c={C.teal} o={slide}>initialization: {SBE.spark.init}</Lab>
              <Lab x={SX - 10} y={SB - POP_REST * unit - 40} s={22} c={C.brass} o={slide}>{POP_REST} others</Lab>
            </div>
          ) : null}
          {/* the people: about 50 algorithms in about three months */}
          {S.on('people') ? (
            <div style={{position: 'absolute', left: 900, top: 300, width: 900, opacity: S.lin('people', 10)}}>
              <T s={30} w={800}>2 undergraduates, new to Ada</T>
              <div style={{display: 'flex', gap: 14, marginTop: 16}}>
                {[0, 1, 2].map(mth => (
                  <div key={mth} style={{flex: 1, height: 150, borderRadius: 12, border: `2px solid ${C.line}`, background: C.panel, position: 'relative'}}>
                    <div style={{position: 'absolute', left: 12, top: 8, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}>month {mth + 1}</div>
                    <div style={{position: 'absolute', left: 14, top: 44, right: 14, display: 'flex', flexWrap: 'wrap', gap: 7}}>
                      {Array.from({length: mth < 2 ? 17 : 16}, (_, k) => {
                        const idx = mth * 17 + k;
                        return <div key={k} style={{width: 6, height: 34, borderRadius: 3, background: idx < ticks ? C.green : rgba(C.line, 0.6)}} />;
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{marginTop: 10, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>about {SBE.algos} algorithms in about {SBE.months} months · ≈ {PER_STUDENT_MONTH} per student-month</div>
            </div>
          ) : null}
          {S.on('weak') ? (
            <div style={{position: 'absolute', left: 900, top: 620, width: 900}}>
              <T s={30} w={800} c={C.amber} style={{opacity: S.lin('weak', 10)}}>SPARK's weak points</T>
              {['no lemma construct: lemmas written as procedures', 'no axiomatic definitions', 'array slices made SMT proofs harder'].map((t, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: S.lin('weak', 10, 10 + i * 12)}}>
                  <div style={{width: 22, height: 22, borderRadius: 11, border: `3px solid ${C.amber}`}} />
                  <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600}}>{t}</span>
                </div>
              ))}
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0301 Same goals, different solvers
export const S0301: React.FC = () => {
  const S = useS();
  const X0 = 360, W = 1300, LO = 80, HI = 100; // the axis runs from 80% to 100%, drawn broken at the left
  const sx = (v: number) => X0 + ((v - LO) / (HI - LO)) * W;
  const bars = [
    {t: 'Autopilot', y: 360, runs: [{k: 'praxis', v: JP.autopilot.praxis, c: C.amber, n: "Praxis's prover"}, {k: 'z3', v: JP.autopilot.z3, c: C.teal, n: 'Z3'}]},
    {t: 'Tokeneer', y: 640, runs: [{k: 'praxis', v: JP.tokeneer.praxis, c: C.amber, n: "Praxis's prover"}, {k: 'z3', v: JP.tokeneer.z3, c: C.teal, n: 'Z3'}, {k: 'simplify', v: JP.tokeneer.simplify, c: C.slate, n: 'Simplify'}]},
  ];
  const LANE = 52;
  return (
    <>
      <H at={0} sub="SMT solvers on VCs from three SPARK projects">Same goals, different solvers</H>
      {bars.map((b, j) => (
        <In key={j} at="jp" d={j * 8} x={0} y={0} w={1920} h={1080} from="fade">
          <Lab x={100} y={b.y - 6} s={32} c={C.text}>{b.t}</Lab>
          <Lab x={100} y={b.y + 34} s={20} c={C.dim} wt={600}>goals proved</Lab>
          {/* the goal strip: tiny cells */}
          <div style={{position: 'absolute', left: X0, top: b.y - 14, width: W, height: LANE * 3 + 10, borderRadius: 12, background: C.panel, border: `2px solid ${C.line}`,
            backgroundImage: `repeating-linear-gradient(90deg, ${rgba('#ffffff', 0.05)} 0 2px, transparent 2px 13px)`}} />
          {/* broken-axis mark at the left: the strip starts at 80% */}
          <Lab x={X0 - 10} y={b.y + LANE * 3 + 6} s={20} c={C.dim} mono>80%</Lab>
          <Lab x={sx(90) - 20} y={b.y + LANE * 3 + 6} s={20} c={C.dim} mono>90%</Lab>
          <Lab x={sx(100) - 40} y={b.y + LANE * 3 + 6} s={20} c={C.dim} mono>100%</Lab>
          <div style={{position: 'absolute', left: X0 - 6, top: b.y - 22, width: 12, height: LANE * 3 + 26, background: C.bg, transform: 'skewX(-14deg)'}} />
        </In>
      ))}
      {/* the solver sweeps: a point of light runs from 80% to its stop; lightTrail draws the trail behind it */}
      <Fx x={0} y={0} w={1920} h={1000} effects={[lightTrail({direction: 180, distance: 260, intensity: 1.25, decay: 0.93, threshold: 0.35, samples: 40})]}>
        {bars.flatMap((b, j) => b.runs.map((r, i) => {
          if (!S.on(r.k, j * 10)) return null;
          const p = S.ease(r.k, 34, j * 10);
          const x = lerp(X0 + 10, sx(r.v), p);
          const y = b.y - 14 + 5 + i * LANE + LANE / 2;
          return <div key={`${j}${i}`} style={{position: 'absolute', left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: 14, background: r.c, boxShadow: `0 0 16px ${r.c}`}} />;
        }))}
      </Fx>
      {bars.flatMap((b, j) => b.runs.map((r, i) => {
        if (!S.on(r.k, j * 10)) return null;
        const y = b.y - 14 + 5 + i * LANE + LANE / 2;
        const o = S.lin(r.k, 10, j * 10 + 30);
        return (
          <div key={`l${j}${i}`} style={{position: 'absolute', left: sx(r.v) + 22, top: y - 17, opacity: o, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: r.c, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: MONO}}>{r.v.toFixed(1)}%</span> <span style={{fontWeight: 600, fontSize: 22}}>{r.n}</span>
          </div>
        );
      }))}
      <Lab x={X0} y={900} s={24} c={C.dim} wt={600} o={S.lin('jp', 12, 30)}>the fastest SMT solvers took about 1–2× the Praxis prover's time; Z3 about 1.7–2.6×</Lab>
      <Src at="jp">Jackson & Passmore, Proving SPARK Verification Conditions with SMT Solvers (draft, March 2011) · strip axis from 80%</Src>
    </>
  );
};
