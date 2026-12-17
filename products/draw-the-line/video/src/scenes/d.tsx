// Chapter 6: logistic discrimination.
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {levels} from '@remotion/effects/levels';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, Pl, toS, sig, X1, R1, RUN1, STEP, AGESAL, GA, GB, LDA, LOGI, G_ACC, angDeg, ODD_LINE} from './_shared';
import {lineEnds, OddClasses} from './a';

// ---------------------------------------------------------------- the 1-D sample (recurring element 4)
const DX = (x: number) => 200 + (x / 5) * 1000, DY1 = 440, DY0 = 800;
const yOf = (p: number) => DY0 - p * (DY0 - DY1);
const sigPath = (w: number, b: number, a = 0, z = 5) => Array.from({length: 201}, (_, i) => { const x = a + ((z - a) * i) / 200; return `${i ? 'L' : 'M'}${DX(x).toFixed(1)},${yOf(sig(w * x + b)).toFixed(1)}`; }).join('');
const Line1: React.FC<{o?: number}> = ({o = 1}) => (
  <g opacity={o}>
    <line x1={DX(0) - 20} y1={DY0} x2={DX(5) + 20} y2={DY0} stroke={C.dim} strokeWidth={3} />
    {[0, 1, 2, 3, 4, 5].map(v => <text key={v} x={DX(v)} y={DY0 + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text>)}
    <line x1={DX(0) - 20} y1={DY1} x2={DX(5) + 20} y2={DY1} stroke={rgba(C.dim, 0.35)} strokeWidth={2} strokeDasharray="6 6" />
    <text x={DX(0) - 34} y={DY1 + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>1</text>
    <text x={DX(0) - 34} y={DY0 + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>0</text>
  </g>
);

// ---------------------------------------------------------------- S0601 Model the ratio, not the densities
export const S0601: React.FC = () => {
  const S = useS();
  const L = RUN1[1];
  const sur = S.lin('surprise', 20);
  return (
    <>
      <H color={C.red}>Model the ratio, not the densities</H>
      <Svg>
        <Line1 o={S.lin('ratio', 10)} />
        {X1.map((x, t) => <circle key={t} cx={DX(x)} cy={yOf(R1[t])} r={9} fill={R1[t] ? C.amber : C.teal} opacity={S.lin('ratio', 8, t)} />)}
        {S.on('sigmoid') ? <path d={sigPath(L.w, L.b)} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray={`${2400 * S.ease('sigmoid', 30)} 2400`} /> : null}
        {S.on('surprise') ? X1.map((x, t) => { const y = sig(L.w * x + L.b), pc = R1[t] ? y : 1 - y, len = -Math.log(pc) * 60 * sur; return <line key={'s' + t} x1={DX(x)} y1={DY0 + 60} x2={DX(x)} y2={DY0 + 60 + len} stroke={len > 20 ? C.red : C.slate} strokeWidth={5} />; }) : null}
      </Svg>
      <Lbl at="ratio" d={10} x={1300} y={300} c={C.text} s={24} mono>log p(x|C₁)/p(x|C₂) = wᵀx + w₀⁰</Lbl>
      <Lbl at="sigmoid" x={1300} y={360} c={C.violet} s={24} mono>y = sigmoid(wᵀx + w₀)</Lbl>
      <Lbl at="sigmoid" d={20} x={1300} y={404} c={C.dim} s={22}>priors folded into w₀; the posterior, directly</Lbl>
      <Lbl at="surprise" x={1300} y={500} c={C.text} s={24}>labels: coin tosses with probability y</Lbl>
      <Lbl at="surprise" d={20} x={1300} y={548} c={C.text} s={22} mono>E = −Σ r log y + (1 − r) log(1 − y)</Lbl>
      <Lbl at="surprise" d={30} x={1300} y={590} c={C.dim} s={22}>bars: how surprised by each true label</Lbl>
      <Illus x={1000} y={240} />
    </>
  );
};

// ---------------------------------------------------------------- S0602 The update: error times input (the ledger)
const ROWS = [2, 7, 11, 14, 20];
export const S0602: React.FC = () => {
  const S = useS();
  const L = RUN1[1];
  const vals = ROWS.map(t => { const x = X1[t], r = R1[t], y = sig(L.w * x + L.b); return {x, r, y, e: r - y, ex: (r - y) * x}; });
  const all = X1.map((x, t) => ({e: R1[t] - sig(L.w * x + L.b), ex: (R1[t] - sig(L.w * x + L.b)) * x}));
  const se = all.reduce((a, v) => a + v.e, 0), sex = all.reduce((a, v) => a + v.ex, 0);
  const cols = ['x', 'r', 'y', 'r − y', '(r − y) x'], cx = [140, 280, 400, 560, 750];
  const shown = S.on('ledger') ? Math.min(5, Math.floor((S.f - S.at('ledger', 20)) / 14) + 1) : 0;
  const fmt = (v: number) => (v >= 0 ? ' ' : '') + v.toFixed(2);
  const LINES = ['for j = 0…d:  wⱼ ← rand(−0.01, 0.01)', 'repeat', '  Δwⱼ ← 0', '  for t = 1…N:', '    y ← sigmoid(Σⱼ wⱼ xⱼᵗ)', '    Δwⱼ ← Δwⱼ + (rᵗ − y) xⱼᵗ', '  wⱼ ← wⱼ + η Δwⱼ', 'until convergence'];
  return (
    <>
      <H color={C.red}>The update: error times input</H>
      {cols.map((c, k) => <Txt key={c} x={cx[k]} y={290} c={C.dim} s={26} mono o={S.lin('ledger', 10)}>{c}</Txt>)}
      {vals.slice(0, shown).map((v, i) => <div key={i}>
        {[v.x.toFixed(2), String(v.r), v.y.toFixed(2), fmt(v.e), fmt(v.ex)].map((t, k) => <Txt key={k} x={cx[k]} y={345 + i * 50} c={k >= 3 ? (v.e >= 0 ? C.gold : C.red) : C.text} s={28} mono>{t}</Txt>)}
      </div>)}
      {shown >= 5 ? <Txt x={cx[0]} y={600} c={C.dim} s={26} mono>…  all 24 examples</Txt> : null}
      {S.on('sum') ? <div style={{opacity: S.lin('sum', 12)}}>
        <div style={{position: 'absolute', left: 130, top: 650, width: 860, borderTop: `3px solid ${C.line}`}} />
        <Txt x={cx[0]} y={670} c={C.text} s={28} mono>sums</Txt>
        <Txt x={cx[3]} y={670} c={C.gold} s={28} mono>{fmt(se)}</Txt>
        <Txt x={cx[4]} y={670} c={C.gold} s={28} mono>{fmt(sex)}</Txt>
        <Txt x={cx[0]} y={740} c={C.text} s={28} mono>{`Δw₀ = η Σ(r − y) = 0.1 × ${se.toFixed(2)}`}</Txt>
        <Txt x={cx[0]} y={790} c={C.text} s={28} mono>{`Δw  = η Σ(r − y)x = 0.1 × ${sex.toFixed(2)}`}</Txt>
      </div> : null}
      <In at="code" x={1080} y={300} w={760}>
        <div style={{padding: '16px 24px', borderRadius: 14, background: C.panel2, border: `2px solid ${C.line}`, width: 'fit-content', color: C.text}}>
          {LINES.map((l, k) => <div key={k} style={{fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: k === 5 ? C.gold : C.text, lineHeight: 1.5}}>{l}</div>)}
        </div>
      </In>
      <Lbl at="ledger" d={4} x={140} y={240} c={C.dim} s={22}>at pass 10 of the 1-D example (computed)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0603 Pause: one step
const SX = (x: number) => 220 + (x / 4) * 900, SY = (y: number) => 820 - y * 400;
export const S0603: React.FC = () => {
  const S = useS();
  const t = S.ease('a1', 30, 40);
  const w = lerp(0, STEP.dw, t), b = lerp(0, STEP.db, t);
  const yx = sig(w * 2 + b);
  return (
    <>
      <H color={C.red}>Pause: one step</H>
      <Svg>
        <line x1={SX(0) - 20} y1={SY(0)} x2={SX(4) + 20} y2={SY(0)} stroke={C.dim} strokeWidth={3} />
        <line x1={SX(0) - 20} y1={SY(1)} x2={SX(4) + 20} y2={SY(1)} stroke={rgba(C.dim, 0.35)} strokeWidth={2} strokeDasharray="6 6" />
        {[0, 1, 2, 3, 4].map(v => <text key={v} x={SX(v)} y={SY(0) + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text>)}
        <path d={Array.from({length: 101}, (_, i) => { const x = (4 * i) / 100; return `${i ? 'L' : 'M'}${SX(x)},${SY(sig(w * x + b))}`; }).join('')} fill="none" stroke={C.violet} strokeWidth={5} />
        <circle cx={SX(2)} cy={SY(1)} r={12} fill={C.amber} />
        <circle cx={SX(2)} cy={SY(yx)} r={10} fill={C.gold} />
        <line x1={SX(2)} y1={SY(yx)} x2={SX(2)} y2={SY(1)} stroke={C.gold} strokeWidth={3} strokeDasharray="6 5" />
      </Svg>
      <Txt x={SX(2) + 20} y={SY(1) - 44} c={C.amber} s={24}>x = 2, class 1 (r = 1)</Txt>
      <Lbl at="q" x={1240} y={480} c={C.text} s={28} mono>w = 0, w₀ = 0, η = 0.5</Lbl>
      <Lbl at="q" d={8} x={1240} y={530} c={C.gold} s={28}>The output? The changes?</Lbl>
      <Lbl at="a1" x={1240} y={620} c={C.text} s={28} mono>y = sigmoid(0) = 0.5</Lbl>
      <Lbl at="a1" d={10} x={1240} y={666} c={C.text} s={28} mono>r − y = 0.5</Lbl>
      <Lbl at="a1" d={20} x={1240} y={712} c={C.gold} s={28} mono>Δw  = 0.5 × 0.5 × 2 = 0.5</Lbl>
      <Lbl at="a1" d={30} x={1240} y={758} c={C.gold} s={28} mono>Δw₀ = 0.5 × 0.5 = 0.25</Lbl>
      <Lbl at="a2" x={1240} y={830} c={C.violet} s={28} mono>{`now y = ${STEP.after.toFixed(2)}`}</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0604 Normalize, and start small (whiteBalance)
const AS = {x0: 160, y0: 280, w: 760, h: 620};
const ageM = AGESAL.reduce((a, p) => a + p[0], 0) / AGESAL.length, salM = AGESAL.reduce((a, p) => a + p[1], 0) / AGESAL.length;
const ageS = Math.sqrt(AGESAL.reduce((a, p) => a + (p[0] - ageM) ** 2, 0) / AGESAL.length), salS = Math.sqrt(AGESAL.reduce((a, p) => a + (p[1] - salM) ** 2, 0) / AGESAL.length);
export const S0604: React.FC = () => {
  const S = useS();
  const n = S.ease('balance', 40);
  // raw: both axes in the same units (salary in thousands would still dwarf age): x = age, y = salary/1000 on one scale 0..150
  const raw = (p: V2): V2 => [AS.x0 + 40 + (p[0] / 150) * (AS.w - 80), AS.y0 + AS.h - 40 - (p[1] / 1000 / 150) * (AS.h - 80)];
  const nrm = (p: V2): V2 => [AS.x0 + AS.w / 2 + ((p[0] - ageM) / ageS) * 80, AS.y0 + AS.h / 2 - ((p[1] - salM) / salS) * 80];
  const temp = lerp(0.85, 0, n);
  const panel = (
    <svg width={AS.w} height={AS.h} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={AS.w} height={AS.h} rx={16} fill="#2a2f45" />
      <g transform={`translate(${-AS.x0} ${-AS.y0})`}>
        {AGESAL.map((p, i) => { const a = raw(p), b = nrm(p); return <circle key={i} cx={lerp(a[0], b[0], n)} cy={lerp(a[1], b[1], n)} r={7} fill="#e8ecf8" />; })}
      </g>
    </svg>
  );
  const TX = (a: number) => 1180 + ((a + 7) / 14) * 640, TY = (y: number) => 900 - y * 220;
  return (
    <>
      <H color={C.red}>Normalize, and start small</H>
      <div style={{position: 'absolute', left: AS.x0, top: AS.y0, opacity: S.lin('scales', 12)}}>
        <Fx w={AS.w} h={AS.h} effects={[whiteBalance({temperature: temp, tint: 0} as any)]}>{panel}</Fx>
      </div>
      <Lbl at="scales" d={10} x={AS.x0} y={AS.y0 + AS.h + 14} c={C.dim} s={22}>{n < 0.5 ? 'age (tens) and salary (thousands) on one scale' : 'both in standard deviations'}</Lbl>
      <Lbl at="scales" d={20} x={1180} y={290} c={C.red} s={26}>salary swamps the weighted sum</Lbl>
      <Lbl at="balance" d={10} x={1180} y={340} c={C.text} s={24} mono>xⱼ ← (xⱼ − mⱼ) / sⱼ</Lbl>
      <Lbl at="balance" d={30} x={1180} y={384} c={C.dim} s={22}>reuse the training mⱼ and sⱼ on new data</Lbl>
      {S.on('small') ? <Svg>
        <g opacity={S.lin('small', 12)}>
          <line x1={TX(-7)} y1={TY(0)} x2={TX(7)} y2={TY(0)} stroke={C.dim} strokeWidth={2} />
          <path d={Array.from({length: 141}, (_, i) => { const a = -7 + i * 0.1; return `${i ? 'L' : 'M'}${TX(a).toFixed(1)},${TY(sig(a)).toFixed(1)}`; }).join('')} fill="none" stroke={C.violet} strokeWidth={4} />
          <line x1={TX(-1.2)} y1={TY(0.5 - 0.3)} x2={TX(1.2)} y2={TY(0.5 + 0.3)} stroke={C.gold} strokeWidth={3} />
          <line x1={TX(3.6)} y1={TY(sig(5) - 0.0066 * 1.4)} x2={TX(6.4)} y2={TY(sig(5) + 0.0066 * 1.4)} stroke={C.red} strokeWidth={3} />
          <rect x={TX(-0.25)} y={TY(1.05)} width={TX(0.25) - TX(-0.25)} height={TY(0) - TY(1.05)} fill={rgba(C.gold, 0.15)} />
        </g>
      </Svg> : null}
      <Lbl at="small" d={10} x={TX(0) + 30} y={TY(0.5) + 10} c={C.gold} s={22} mono>slope 0.25</Lbl>
      <Lbl at="small" d={16} x={TX(4.2)} y={TY(1) - 44} c={C.red} s={22} mono>slope 0.007</Lbl>
      <Lbl at="small" d={24} x={1180} y={520} c={C.gold} s={24}>start: weights in ±0.01</Lbl>
      <Illus x={AS.x0 + AS.w - 170} y={AS.y0 - 46} o={S.lin('scales', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0605 The sigmoid hardens (levels)
const STRIP = {x: DX(0), y: 860, w: DX(5) - DX(0), h: 70};
export const S0605: React.FC = () => {
  const S = useS();
  const pi = S.on('p1000') ? 3 : S.on('p100') ? 2 : S.on('p10') ? 1 : 0;
  const L = RUN1[pi], L10 = RUN1[1];
  const range = [[0, 1], [0, 1], [0.32, 0.68], [0.44, 0.56]][pi];
  const cue = ['data', 'p10', 'p100', 'p1000'][pi];
  const tr = pi >= 2 ? S.ease(cue, 30) : 1;
  const bp = lerp(pi >= 2 ? [0, 0.32][pi - 2] : range[0], range[0], tr), wp = lerp(pi >= 2 ? [1, 0.68][pi - 2] : range[1], range[1], tr);
  const cols = [{p: '10', r: RUN1[1]}, {p: '100', r: RUN1[2]}, {p: '1,000', r: RUN1[3]}];
  return (
    <>
      <H color={C.red}>The sigmoid hardens</H>
      <Svg>
        <Line1 />
        {X1.map((x, t) => { const wrong = pi > 0 && ((sig(L.w * x + L.b) > 0.5 ? 1 : 0) !== R1[t]); return <circle key={t} cx={DX(x)} cy={yOf(R1[t])} r={9} fill={R1[t] ? C.amber : C.teal} stroke={wrong ? C.red : C.bg} strokeWidth={wrong ? 4 : 2} />; })}
        {pi > 0 ? <path d={sigPath(L.w, L.b)} fill="none" stroke={C.violet} strokeWidth={5} /> : null}
        {pi > 0 ? <line x1={DX(-L.b / L.w)} y1={DY1 - 20} x2={DX(-L.b / L.w)} y2={DY0 + 10} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" /> : null}
      </Svg>
      {pi > 0 ? <div style={{position: 'absolute', left: STRIP.x, top: STRIP.y}}>
        <Fx w={STRIP.w} h={STRIP.h} effects={[levels({blackPoint: bp, whitePoint: wp} as any)]}>
          <svg width={STRIP.w} height={STRIP.h} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: 200}, (_, i) => { const x = (5 * i) / 200, v = Math.round(255 * sig(L10.w * x + L10.b)); return <rect key={i} x={(i * STRIP.w) / 200} y={0} width={STRIP.w / 200 + 1} height={STRIP.h} fill={`rgb(${v},${v},${v})`} />; })}
          </svg>
        </Fx>
      </div> : null}
      <Lbl at="p10" x={STRIP.x} y={STRIP.y + STRIP.h + 8} c={C.dim} s={20}>posterior strip: white = class 1, black = class 2</Lbl>
      {['passes', 'errors', 'CE', '|w|'].map((h, j) => <Txt key={h} x={1340 + j * 130} y={300} c={C.dim} s={24} mono o={S.lin('p10', 10)}>{h}</Txt>)}
      {cols.map((c, k) => S.on(['p10', 'p100', 'p1000'][k]) ? [c.p, String(c.r.err), c.r.ce.toFixed(2), Math.abs(c.r.w).toFixed(1)].map((v, j) => <Txt key={`${k}_${j}`} x={1340 + j * 130} y={350 + k * 46} c={k === 1 ? C.gold : C.text} s={24} mono>{v}</Txt>) : null)}
      <Lbl at="stop" d={10} x={1340} y={520} c={C.gold} s={26}>stop at 100: no more errors to fix</Lbl>
      <Lbl at="stop" d={40} x={1340} y={566} c={C.dim} s={22}>early stopping keeps the weights small</Lbl>
      <Lbl at="p1000" d={40} x={1340} y={620} c={C.dim} s={22}>separable data: |w| would grow without limit</Lbl>
      <Illus x={DX(5) - 150} y={DY1 - 80} />
    </>
  );
};

// ---------------------------------------------------------------- S0606 Compared with the Gaussian route
const CPL: Pl = {cx: 620, cy: 620, k: 95};
export const S0606: React.FC = () => {
  const S = useS();
  const m = toS(CPL);
  const odd = S.lin('odd', 16);
  const [a1, b1] = lineEnds(LDA.w, LDA.b, -3.6, 3.6, -5, 5), [a2, b2] = lineEnds(LOGI.w, LOGI.b, -3.6, 3.6, -5, 5);
  return (
    <>
      <H color={C.red}>Compared with the Gaussian route</H>
      {odd < 0.99 ? <Svg>
        <g opacity={1 - odd}>
          {GA.map((p, i) => <circle key={'a' + i} cx={m(p)[0]} cy={m(p)[1]} r={5} fill={C.amber} opacity={0.8} />)}
          {GB.map((p, i) => <circle key={'b' + i} cx={m(p)[0]} cy={m(p)[1]} r={5} fill={C.teal} opacity={0.8} />)}
          <line x1={m(a1)[0]} y1={m(a1)[1]} x2={m(b1)[0]} y2={m(b1)[1]} stroke={C.slate} strokeWidth={5} strokeDasharray="12 8" opacity={S.lin('gauss', 12, 10)} />
          <line x1={m(a2)[0]} y1={m(a2)[1]} x2={m(b2)[0]} y2={m(b2)[1]} stroke={C.gold} strokeWidth={4} opacity={S.lin('gauss', 12, 40)} />
        </g>
      </Svg> : null}
      {odd > 0 ? <Svg><OddClasses o={odd} line={odd} pl={{cx: 760, cy: 620, k: 150}} /></Svg> : null}
      <Lbl at="gauss" d={10} x={1240} y={320} c={C.slate} s={28} mono>{`Gaussian plug-in  ${angDeg(LDA.w).toFixed(1)}°  ${(G_ACC[0] * 100).toFixed(1)} %`}</Lbl>
      <Lbl at="gauss" d={40} x={1240} y={370} c={C.gold} s={28} mono>{`logistic          ${angDeg(LOGI.w).toFixed(1)}°  ${(G_ACC[1] * 100).toFixed(1)} %`}</Lbl>
      <Lbl at="gauss" d={60} x={1240} y={430} c={C.dim} s={22}>200 per class, shared covariance (computed)</Lbl>
      <Lbl at="odd" d={20} x={1240} y={540} c={C.text} s={28}>not Gaussian: still a line</Lbl>
      <Illus x={1000} y={220} />
    </>
  );
};
