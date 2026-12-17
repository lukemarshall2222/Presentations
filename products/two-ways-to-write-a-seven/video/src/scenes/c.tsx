// Chapters 3 to 5: expectation-maximization; latent variable mixtures; using clusters.
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, rgba, useS} from '../kit';
import {P, CLS, Fx, Illus, Lbl, Txt, lerp, clamp01, rnd, V2, M2, Pl, toS, ellipsePath, PlaneAxes, npdf, covOf, meanOf, eig2,
  FOUR, EM_HIST, EM_LAST, KM_LAST, soft1, THIN, COUNT_FULL, COUNT_FA, CUST, CUST_OUT, SEV_A, SEV_B, ONES} from './_shared';
import {PL4, BOX4, Cross} from './b';
import {PLS, BOXS} from './a';

const m4 = toS(PL4);
const hex = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
/** The colour of a soft label: the clusters' colours mixed by their probabilities. */
const blend = (h: number[]) => { const rgb = [0, 0, 0]; h.forEach((w, i) => hex(CLS[i]).forEach((v, k) => (rgb[k] += w * v))); return `rgb(${rgb.map(Math.round).join(',')})`; };
const lerpM = (a: M2, b: M2, t: number): M2 => [[lerp(a[0][0], b[0][0], t), lerp(a[0][1], b[0][1], t)], [lerp(a[1][0], b[1][0], t), lerp(a[1][1], b[1][1], t)]];

// ---------------------------------------------------------------- S0301 Likelihood with something hidden (masks, gears)
const Gear: React.FC<{x: number; y: number; r: number; teeth: number; rot: number; c: string; label: string}> = ({x, y, r, teeth, rot, c, label}) => {
  let d = '';
  for (let i = 0; i < teeth * 2; i++) { const a0 = (i / (teeth * 2)) * 2 * Math.PI, a1 = ((i + 1) / (teeth * 2)) * 2 * Math.PI, R = i % 2 ? r : r + 14;
    d += `${i ? 'L' : 'M'}${x + R * Math.cos(a0)},${y + R * Math.sin(a0)} L${x + R * Math.cos(a1)},${y + R * Math.sin(a1)} `; }
  return <g><path d={d + 'Z'} fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} transform={`rotate(${rot} ${x} ${y})`} /><circle cx={x} cy={y} r={r * 0.35} fill={C.bg} stroke={c} strokeWidth={3} />
    <text x={x} y={y + 12} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={800} fontSize={34}>{label}</text></g>;
};
export const S0301: React.FC = () => {
  const S = useS();
  const turns = S.on('gears') ? Math.min(6, (S.f - S.at('gears')) / 24) : 0;
  const it = Math.min(EM_HIST.length - 1, Math.floor(turns));
  const st = EM_HIST[it];
  const LLs = EM_HIST.slice(0, 7).map(e => e.ll);
  const lo = Math.min(...LLs), hi = Math.max(...LLs);
  const LP = {x: 1290, y: 640, w: 520, h: 230};
  const shownLL = S.on('plot') ? 7 : Math.min(7, Math.floor(turns) + 1);
  return (
    <>
      <H color={C.teal}>Likelihood with something hidden</H>
      <In at="ll" x={1260} y={250} w={640}><T s={30} w={700} mono c={C.text}>L = Σₜ log Σᵢ πᵢ pᵢ(xᵗ)</T><T s={24} w={600} c={C.dim} style={{marginTop: 8}}>a log of a sum: no formula for the best fit</T></In>
      <Svg>
        <PlaneAxes box={BOX4} xl="x₁" yl="x₂" />
        {S.on('gears') ? st.S.map((Sx, i) => <path key={i} d={ellipsePath(st.m[i], Sx, 1.8, m4)} fill="none" stroke={CLS[i]} strokeWidth={3.5} />) : null}
        {FOUR.map((p, t) => { const q = m4(p); return <circle key={t} cx={q[0]} cy={q[1]} r={6} fill={S.on('gears') ? blend(st.h[t]) : P.raw} />; })}
        {S.on('masks') && !S.on('gears') ? FOUR.filter((_, t) => t % 4 === 0).map((p, t) => { const q = m4(p); return <g key={t} opacity={S.lin('masks', 10, t * 0.3)}><circle cx={q[0]} cy={q[1] - 16} r={11} fill={C.panel2} stroke={C.gold} strokeWidth={2} /><text x={q[0]} y={q[1] - 9} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={17}>?</text></g>; }) : null}
        {S.on('gears') ? <g opacity={S.lin('gears', 12)}>
          <Gear x={1420} y={470} r={58} teeth={10} rot={turns * 36} c={C.teal} label="E" />
          <Gear x={1572} y={470} r={58} teeth={10} rot={-turns * 36 + 18} c={C.amber} label="M" />
        </g> : null}
        {S.on('gears') ? <g opacity={S.lin('gears', 12, 10)}>
          <line x1={LP.x} y1={LP.y + LP.h} x2={LP.x + LP.w} y2={LP.y + LP.h} stroke={C.dim} strokeWidth={3} /><line x1={LP.x} y1={LP.y} x2={LP.x} y2={LP.y + LP.h} stroke={C.dim} strokeWidth={3} />
          <path d={LLs.slice(0, shownLL).map((v, i) => `${i ? 'L' : 'M'}${LP.x + 20 + i * 80},${LP.y + LP.h - 20 - ((v - lo) / (hi - lo)) * (LP.h - 40)}`).join('')} fill="none" stroke={C.green} strokeWidth={4} />
          {LLs.slice(0, shownLL).map((v, i) => <circle key={i} cx={LP.x + 20 + i * 80} cy={LP.y + LP.h - 20 - ((v - lo) / (hi - lo)) * (LP.h - 40)} r={6} fill={C.green} />)}
        </g> : null}
      </Svg>
      <Lbl at="masks" d={10} x={1260} y={360} c={C.gold} s={26}>hidden: which component made each point?</Lbl>
      <Lbl at="gears" d={10} x={1300} y={560} c={C.dim} s={22}>E: guess the labels · M: refit the components</Lbl>
      <Lbl at="gears" d={20} x={LP.x} y={LP.y + LP.h + 14} c={C.dim} s={22}>log likelihood, round by round</Lbl>
      <Lbl at="plot" d={10} x={LP.x + 200} y={LP.y - 50} c={C.green} s={24}>never goes down</Lbl>
      <Illus x={BOX4[2] - 150} y={BOX4[1] - 50} o={S.lin('ll', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 The E-step: soft labels (blur)
export const S0302: React.FC = () => {
  const S = useS();
  const AX = {x: 260, y: 640, w: 1400};
  const X = (v: number) => AX.x + ((v + 2) / 8) * AX.w;
  const bell = (mu: number) => Array.from({length: 161}, (_, i) => { const v = -2 + i * 0.05; return `${i ? 'L' : 'M'}${X(v)},${AX.y - npdf(v, mu, 1) * 480}`; }).join('');
  const soft = S.ease('soft', 40);
  return (
    <>
      <H color={C.teal}>The E-step: soft labels</H>
      <Svg>
        <line x1={AX.x} y1={AX.y} x2={AX.x + AX.w} y2={AX.y} stroke={C.dim} strokeWidth={3} />
        <path d={bell(0)} fill="none" stroke={C.amber} strokeWidth={4} opacity={S.lin('axis', 12)} />
        <path d={bell(4)} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.lin('axis', 12, 6)} />
        {[-2, 0, 2, 4, 6].map(v => <text key={v} x={X(v)} y={AX.y + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text>)}
      </Svg>
      {/* the label strip, hard then soft */}
      <div style={{position: 'absolute', left: AX.x, top: AX.y + 60, width: AX.w, height: 46, opacity: S.lin('axis', 12, 12)}}>
        <Fx w={AX.w} h={46} effects={soft > 0.01 ? [blur({radius: Math.round(soft * 100), horizontal: true, vertical: false})] : []}>
          <div style={{position: 'absolute', left: 0, top: 0, width: AX.w / 2, height: 46, background: C.amber}} />
          <div style={{position: 'absolute', left: AX.w / 2, top: 0, width: AX.w / 2, height: 46, background: C.teal}} />
        </Fx>
      </div>
      <Lbl at="axis" d={20} x={AX.x} y={AX.y + 118} c={C.dim} s={22}>{soft > 0.5 ? 'soft label: membership fades from one side to the other' : 'hard label: one or the other'}</Lbl>
      <Svg>
        {[1, 2, 3].map((v, i) => S.on('pts', i * 8) ? <circle key={v} cx={X(v)} cy={AX.y} r={16} fill={blend([soft1(v), 1 - soft1(v)])} stroke={C.bg} strokeWidth={4} opacity={S.lin('pts', 8, i * 8)} /> : null)}
      </Svg>
      {[1, 2, 3].map((v, i) => <In key={v} at="pts" d={10 + i * 8} x={260} y={250 + i * 58}><Chip color={C.gold} mono size={24}>{`x = ${v}:  ${soft1(v).toFixed(2)} | ${(1 - soft1(v)).toFixed(2)}`}</Chip></In>)}
      <In at="bayes" x={1100} y={260} w={760}><T s={30} w={700} mono c={C.text}>hᵢᵗ = πᵢ pᵢ(xᵗ) / Σⱼ πⱼ pⱼ(xᵗ)</T><T s={24} w={600} c={C.dim} style={{marginTop: 8}}>Bayes' rule: the probability that xᵗ came from component i</T></In>
      <Illus x={AX.x + AX.w - 150} y={AX.y + 170} t="for example" o={S.lin('axis', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0303 The M-step: weighted fits (weight by size)
export const S0303: React.FC = () => {
  const S = useS();
  const e0 = EM_HIST[0], e1 = EM_HIST[1];
  const weigh = S.on('weigh') && !S.on('iter');
  const t1 = S.ease('weigh', 30, 20);
  const iterK = S.on('iter') ? Math.min(6, 1 + Math.floor((S.f - S.at('iter')) / 20)) : (S.on('weigh') ? 1 : 0);
  const st = EM_HIST[iterK];
  const covs = weigh ? e0.S.map((Sx, i) => (i === 0 ? lerpM(Sx, e1.S[0], t1) : Sx)) : st.S;
  const ms = weigh ? e0.m.map((mm, i) => (i === 0 ? [lerp(mm[0], e1.m[0][0], t1), lerp(mm[1], e1.m[0][1], t1)] as V2 : mm)) : st.m;
  return (
    <>
      <H color={C.teal}>The M-step: weighted fits</H>
      <Svg>
        <PlaneAxes box={BOX4} xl="x₁" yl="x₂" />
        {FOUR.map((p, t) => { const q = m4(p), h = e0.h[t];
          const r = weigh ? 2 + 9 * h[0] : 6;
          return <circle key={t} cx={q[0]} cy={q[1]} r={r} fill={weigh ? C.amber : S.on('iter') ? blend(st.h[t]) : P.raw} opacity={weigh ? 0.4 + 0.6 * h[0] : 1} />; })}
        {S.on('start') ? covs.map((Sx, i) => <path key={i} d={ellipsePath(ms[i], Sx, 1.8, m4)} fill="none" stroke={CLS[i]} strokeWidth={i === 0 && weigh ? 5 : 3.5} opacity={weigh && i !== 0 ? 0.35 : 1} />) : null}
        {S.on('start') ? ms.map((mm, i) => <Cross key={i} p={m4(mm)} c={CLS[i]} s={10} />) : null}
      </Svg>
      <Lbl at="start" d={10} x={1260} y={300} c={C.text} s={26}>start: k-means centres, round shapes</Lbl>
      <Lbl at="weigh" d={10} x={1260} y={350} c={C.amber} s={26}>dot size: its soft label for amber</Lbl>
      <In at="weigh" d={30} x={1260} y={410} w={640}>
        <T s={26} w={600} mono c={C.text}>πᵢ = Σₜ hᵢᵗ / N</T>
        <T s={26} w={600} mono c={C.text} style={{marginTop: 6}}>mᵢ = Σₜ hᵢᵗ xᵗ / Σₜ hᵢᵗ</T>
        <T s={26} w={600} mono c={C.text} style={{marginTop: 6}}>Sᵢ = Σₜ hᵢᵗ (xᵗ − mᵢ)(xᵗ − mᵢ)ᵀ / Σₜ hᵢᵗ</T>
      </In>
      <Lbl at="iter" d={10} x={1260} y={600} c={C.dim} s={24}>{`E-M round ${iterK}: shapes, tilts and shares change`}</Lbl>
      {['rᵢᵗ  given', 'bᵢᵗ  guessed, 0 or 1', 'hᵢᵗ  guessed, a probability'].map((t, i) => <In key={t} at="labels" d={i * 8} x={1260} y={680 + i * 56}><Chip color={[C.slate, C.gold, C.teal][i]} mono size={26}>{t}</Chip></In>)}
    </>
  );
};

// ---------------------------------------------------------------- S0304 k-means is a special case
export const S0304: React.FC = () => {
  const S = useS();
  const t1 = S.ease('c1', 30), t3 = S.ease('c3', 20);
  const avgVar = EM_LAST.S.reduce((s, Sx) => s + (Sx[0][0] + Sx[1][1]) / 2, 0) / 4;
  const round: M2 = [[avgVar, 0], [0, avgVar]];
  const covs = EM_LAST.S.map(Sx => lerpM(Sx, round, t1));
  const shares = S.on('c2') ? ['1/4', '1/4', '1/4', '1/4'] : EM_LAST.pi.map(p => p.toFixed(2));
  const inset = toS({cx: 1580, cy: 780, k: 42});
  return (
    <>
      <H color={C.teal}>k-means is a special case</H>
      <Svg>
        <PlaneAxes box={BOX4} xl="x₁" yl="x₂" />
        {FOUR.map((p, t) => { const q = m4(p), h = EM_LAST.h[t], k = h.indexOf(Math.max(...h));
          return <circle key={t} cx={q[0]} cy={q[1]} r={6} fill={t3 > 0.5 ? CLS[k] : blend(h)} />; })}
        {covs.map((Sx, i) => <path key={i} d={ellipsePath(EM_LAST.m[i], Sx, 1.8, m4)} fill="none" stroke={CLS[i]} strokeWidth={4} />)}
        {S.on('pave') ? <g opacity={S.lin('pave', 12)}>
          <rect x={1400} y={650} width={360} height={260} rx={12} fill={C.panel} stroke={C.line} strokeWidth={2} />
          {FOUR.map((p, t) => { const q = inset(p); return <circle key={t} cx={q[0]} cy={q[1]} r={2.5} fill={CLS[KM_LAST.lab[t]]} />; })}
          {KM_LAST.m.map((mm, i) => <circle key={i} cx={inset(mm)[0]} cy={inset(mm)[1]} r={1.8 * Math.sqrt(avgVar) * 42} fill="none" stroke={CLS[i]} strokeWidth={2.5} />)}
        </g> : null}
      </Svg>
      {EM_LAST.m.map((mm, i) => <Lbl key={i} at="c2" x={m4(mm)[0] + 30} y={m4(mm)[1] - 70} c={CLS[i]} s={24} mono>{shares[i]}</Lbl>)}
      {['one shared variance, every direction', 'equal proportions', 'hard labels'].map((t, i) => <In key={t} at={`c${i + 1}`} x={1260} y={300 + i * 64}><Chip color={C.gold} size={26}>{t}</Chip></In>)}
      <Lbl at="c3" d={24} x={1260} y={510} c={C.text} s={28}>= k-means: round, equal, hard-edged</Lbl>
      <Lbl at="pave" d={10} x={1400} y={612} c={C.dim} s={22}>k-means' own result, for comparison</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0401 Fewer numbers per cluster (spines)
export const S0401: React.FC = () => {
  const S = useS();
  const pl: Pl = {cx: 640, cy: 610, k: 140}, m = toS(pl);
  const fits = ['full', 'shared', 'diagonal'];
  const step = S.on('three') ? Math.min(2, Math.floor((S.f - S.at('three')) / 30)) : -1;
  const pool = (THIN.map(covOf).reduce((a, b) => [[a[0][0] + b[0][0], a[0][1] + b[0][1]], [a[1][0] + b[1][0], a[1][1] + b[1][1]]]).map(r => r.map(v => v / 2))) as M2;
  const showFit = S.on('three') && !S.on('spine');
  return (
    <>
      <H color={C.green}>Fewer numbers per cluster</H>
      <Svg>
        {THIN.map((ps, c) => ps.map((p, i) => { const q = m(p); return <circle key={`${c}_${i}`} cx={q[0]} cy={q[1]} r={6} fill={CLS[c]} opacity={0.85} />; }))}
        {showFit ? THIN.map((ps, c) => { const Sx = step === 0 ? covOf(ps) : step === 1 ? pool : [[covOf(ps)[0][0], 0], [0, covOf(ps)[1][1]]] as M2; return <path key={c} d={ellipsePath(meanOf(ps), Sx, 2, m)} fill="none" stroke={step === 0 ? C.text : C.red} strokeWidth={4} />; }) : null}
        {S.on('spine') ? THIN.map((ps, c) => { const mu = meanOf(ps), e = eig2(covOf(ps)), L = 2 * Math.sqrt(e.l1), w = 2 * Math.sqrt(e.l2), u: V2 = [Math.cos(e.ang), Math.sin(e.ang)], n: V2 = [-u[1], u[0]], g = S.ease('spine', 24, c * 10);
          const a = m([mu[0] - u[0] * L * g, mu[1] - u[1] * L * g]), b = m([mu[0] + u[0] * L * g, mu[1] + u[1] * L * g]);
          return <g key={c}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
            {[-0.66, -0.33, 0, 0.33, 0.66].map((s, k) => { const cpt: V2 = [mu[0] + u[0] * L * s * g, mu[1] + u[1] * L * s * g], p1 = m([cpt[0] - n[0] * w, cpt[1] - n[1] * w]), p2 = m([cpt[0] + n[0] * w, cpt[1] + n[1] * w]);
              return <line key={k} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={rgba(C.text, 0.6)} strokeWidth={3} opacity={g} />; })}</g>; }) : null}
      </Svg>
      {showFit ? <Lbl at="three" x={1260} y={320} c={step === 0 ? C.text : C.red} s={28}>{['full: too many numbers', 'shared: the wrong shape', 'diagonal: correlations lost'][step]}</Lbl> : null}
      <Lbl at="spine" d={20} x={1260} y={380} c={C.text} s={28}>a hidden factor along each cluster</Lbl>
      <Lbl at="spine" d={30} x={1260} y={424} c={C.dim} s={24}>plus independent noise in each input</Lbl>
      {S.on('count') ? <div style={{opacity: S.lin('count', 10)}}>
        <Txt x={1260} y={520} c={C.dim} s={24}>covariance numbers per cluster, 50 inputs</Txt>
        <div style={{position: 'absolute', left: 1260, top: 570, width: 560 * S.ease('count', 20), height: 36, background: C.red, borderRadius: 8}} />
        <Txt x={1260} y={614} c={C.red} s={26} mono>{`full: ${COUNT_FULL.toLocaleString('en-US')}`}</Txt>
        <div style={{position: 'absolute', left: 1260, top: 670, width: 560 * (COUNT_FA / COUNT_FULL) * S.ease('count', 20, 10), height: 36, background: C.green, borderRadius: 8}} />
        <Txt x={1260} y={714} c={C.green} s={26} mono>{`two factors: ${COUNT_FA}`}</Txt>
      </div> : null}
      <Lbl at="name" d={10} x={1260} y={800} c={C.gold} s={28}>mixtures of factor analyzers</Lbl>
      <Lbl at="name" d={20} x={1260} y={844} c={C.dim} s={24}>fitted together, softly, by E-M</Lbl>
      <Illus x={1000} y={300} o={S.lin('thin', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0501 Groups worth naming (flags)
const NAMES = ['loyal regulars', 'big spenders', 'bargain hunters'];
export const S0501: React.FC = () => {
  const S = useS();
  const pl: Pl = {cx: 720, cy: 650, k: 130}, m = toS(pl);
  return (
    <>
      <H color={C.amber}>Groups worth naming</H>
      <Svg>
        <PlaneAxes box={[pl.cx - 3.2 * pl.k, pl.cy - 2.6 * pl.k, pl.cx + 3.2 * pl.k, pl.cy + 2.5 * pl.k]} xl="spending" yl="visits" />
        {CUST.map((ps, c) => ps.map((p, i) => { const q = m(p); return <circle key={`${c}_${i}`} cx={q[0]} cy={q[1]} r={6} fill={CLS[c]} opacity={0.85} />; }))}
        {CUST_OUT.map((p, i) => { const q = m(p); return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill={P.raw} />; })}
        {CUST.map((ps, c) => { if (!S.on('flags', c * 10)) return null; const q = m(meanOf(ps)), g = S.sp('flags', c * 10); return <g key={c} transform={`translate(${q[0]} ${q[1]}) scale(1 ${g})`}>
          <line x1={0} y1={0} x2={0} y2={-90} stroke={C.text} strokeWidth={4} /><path d="M0,-90 L70,-74 L0,-58 Z" fill={CLS[c]} /></g>; })}
        {S.on('odd') ? CUST_OUT.map((p, i) => { const q = m(p); return <g key={i} opacity={S.lin('odd', 10, i * 4)}><circle cx={q[0]} cy={q[1]} r={22} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="6 5" />
          <text x={q[0] + 26} y={q[1] - 14} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={24}>?</text></g>; }) : null}
      </Svg>
      {CUST.map((ps, c) => <Lbl key={c} at="flags" d={14 + c * 10} x={m(meanOf(ps))[0] + 6} y={m(meanOf(ps))[1] - 132} c={CLS[c]} s={24}>{NAMES[c]}</Lbl>)}
      <Lbl at="flags" d={40} x={1300} y={330} c={C.text} s={28}>segments: treat each group differently</Lbl>
      <Lbl at="odd" d={20} x={1300} y={390} c={C.red} s={28}>fits no group: about to leave?</Lbl>
      <Illus x={1660} y={950} o={S.lin('plane', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0502 Clusters as new inputs (membership bars)
const Bars: React.FC<{x: number; y: number; vals: number[]; cols: string[]; o?: number; label: string}> = ({x, y, vals, cols, o = 1, label}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <svg width={vals.length * 56} height={170}>{vals.map((v, i) => <rect key={i} x={i * 56 + 6} y={150 - Math.abs(v) * 140} width={42} height={Math.max(2, Math.abs(v) * 140)} rx={6} fill={cols[i % cols.length]} />)}
      <line x1={0} y1={150} x2={vals.length * 56} y2={150} stroke={C.dim} strokeWidth={2} /></svg>
    <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, marginTop: 6}}>{label}</div>
  </div>
);
export const S0502: React.FC = () => {
  const S = useS();
  const soft = S.ease('bars', 20, 60);
  const memb = [lerp(1, 0.72, soft), lerp(0, 0.2, soft), lerp(0, 0.08, soft), 0, 0, 0];
  return (
    <>
      <H color={C.amber}>Clusters as new inputs</H>
      {S.on('bars') ? <Bars x={140} y={300} vals={memb} cols={[C.amber, C.teal, C.green, C.violet, C.slate, C.slate]} o={S.lin('bars', 10)} label={soft > 0.5 ? 'soft memberships, one per cluster' : 'hard membership, one per cluster'} /> : null}
      {S.on('local') ? <Bars x={620} y={300} vals={[0.62, -0.45]} cols={[C.slate]} o={S.lin('local', 10)} label="principal components: all in use" /> : null}
      <Lbl at="local" d={20} x={140} y={530} c={C.text} s={26}>local: many dimensions, few in use</Lbl>
      <Lbl at="local" d={30} x={620} y={530} c={C.text} s={26}>distributed: few dimensions, all in use</Lbl>
      {S.on('two') ? <div style={{opacity: S.lin('two', 12)}}>
        <Svg>
          {Array.from({length: 80}, (_, i) => <circle key={i} cx={180 + rnd('ug' + i) * 260} cy={700 + rnd('vg' + i) * 200} r={6} fill={P.raw} opacity={0.7} />)}
          {Array.from({length: 10}, (_, i) => <circle key={'l' + i} cx={1060 + rnd('ul' + i) * 120} cy={860 + rnd('vl' + i) * 60} r={7} fill={CLS[i % 3]} />)}
          <Arrow x1={460} y1={790} x2={560} y2={790} at="two" d={10} color={C.dim} w={4} />
          <Arrow x1={860} y1={790} x2={1220} y2={790} at="two" d={20} color={C.dim} w={4} />
          <Arrow x1={1120} y1={850} x2={1260} y2={810} at="two" d={30} color={C.dim} w={4} />
        </Svg>
        <div style={{position: 'absolute', left: 570, top: 740, width: 280, height: 100, borderRadius: 16, background: C.panel, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>clustering</div>
        <div style={{position: 'absolute', left: 1240, top: 740, width: 280, height: 100, borderRadius: 16, background: C.panel, border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>classifier</div>
        <Txt x={180} y={920} c={C.dim} s={22}>lots of unlabelled data</Txt>
        <Txt x={1020} y={930} c={C.dim} s={22}>a few labelled examples</Txt>
      </div> : null}
      <Lbl at="two" d={40} x={1240} y={620} c={C.gold} s={26}>first learn what normally happens,</Lbl>
      <Lbl at="two" d={50} x={1240} y={662} c={C.gold} s={26}>then learn what it means</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0503 A mixture of mixtures (lassos)
const lassoD = (pts: V2[], m: (p: V2) => V2, pad: number) => {
  const c = meanOf(pts); const n = 48; let d = '';
  for (let i = 0; i <= n; i++) { const a = (i / n) * 2 * Math.PI; let r = 0; pts.forEach(p => { const q = [p[0] - c[0], p[1] - c[1]], proj = q[0] * Math.cos(a) + q[1] * Math.sin(a); r = Math.max(r, proj); });
    const wob = 1 + 0.05 * Math.sin(i * 1.7); const q = m([c[0] + (r + pad) * wob * Math.cos(a), c[1] + (r + pad) * wob * Math.sin(a)]); d += `${i ? 'L' : 'M'}${q[0]},${q[1]}`; }
  return d;
};
export const S0503: React.FC = () => {
  const S = useS();
  const m = toS(PLS);
  const comps = [SEV_A, SEV_B, ONES];
  return (
    <>
      <H color={C.amber}>A mixture of mixtures</H>
      <Svg>
        <PlaneAxes box={[BOXS[0], BOXS[1], BOXS[2] + 120, BOXS[3]]} xl="slant" yl="length of the bar" />
        {comps.map((ps, c) => ps.map((p, i) => { const q = m(p); return <circle key={`${c}_${i}`} cx={q[0]} cy={q[1]} r={6} fill={[C.amber, C.amber, C.teal][c]} opacity={0.85} />; }))}
        {comps.map((ps, c) => <path key={c} d={ellipsePath(meanOf(ps), covOf(ps), 2, m)} fill="none" stroke={[C.amber, C.amber, C.teal][c]} strokeWidth={3.5} opacity={S.lin('comps', 12, c * 6)} />)}
        {S.on('lasso') ? <path d={lassoD([...SEV_A, ...SEV_B], m, 0.35)} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`${3000 * S.ease('lasso', 40)} 4000`} /> : null}
        {S.on('lasso', 30) ? <path d={lassoD(ONES, m, 0.35)} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`${1500 * S.ease('lasso', 30, 30)} 2000`} /> : null}
      </Svg>
      <Lbl at="lasso" d={30} x={1300} y={600} c={C.amber} s={30}>class 7: two components</Lbl>
      <Lbl at="lasso" d={56} x={1300} y={650} c={C.teal} s={30}>class 1: one component</Lbl>
      <In at="formula" x={1300} y={330} w={580}>
        <T s={28} w={700} mono c={C.text}>p(x | Cᵢ) = Σⱼ p(x | Gᵢⱼ) P(Gᵢⱼ)</T>
        <T s={28} w={700} mono c={C.text} style={{marginTop: 12}}>p(x) = Σᵢ p(x | Cᵢ) P(Cᵢ)</T>
        <T s={24} w={600} c={C.dim} style={{marginTop: 14}}>each class: its own components, fitted from its own examples</T>
      </In>
      <Illus x={BOXS[2] - 30} y={BOXS[1] - 50} o={S.lin('comps', 10)} />
    </>
  );
};
