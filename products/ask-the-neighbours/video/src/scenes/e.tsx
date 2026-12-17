// Chapters 8 to 10: smoothing a noisy curve; how much to smooth; close.
import React from 'react';
import {interpolateColors} from 'remotion';
import {rainFall} from '@remotion/effects/rain-fall';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, XS, RS, VA, TRUE_G, regressogram, runMean, kSmooth, knnSmooth, knnReach, runLine, loess, VAL_CURVE, VAL, SPL_X, SPLINES, SPL_LAMS, curv, STREET, NEAR5, NEW_HOUSE, NEW_PRICE} from './_shared';
import {NP, nx, ny, curvePath, NoisyAxes, Street, HouseIcon} from './a';

const Dots: React.FC<{o?: number; col?: (i: number) => string; yOf?: (i: number) => number}> = ({o = 1, col = () => P.raw, yOf = i => RS[i]}) => (
  <g opacity={o}>{XS.map((x, i) => <circle key={i} cx={nx(x)} cy={ny(yOf(i))} r={7} fill={col(i)} />)}</g>
);
const partial = (f: (x: number) => number, upTo: number) => (upTo <= 0.05 ? '' : curvePath(f, 0.05, upTo, Math.max(4, Math.round(upTo * 40))));
const tint = (w: number) => interpolateColors(clamp01(w), [0, 1], [P.raw, C.gold]);

// ---------------------------------------------------------------- S0801 Average the neighbours' outputs (rainFall)
export const S0801: React.FC = () => {
  const S = useS();
  const knock = S.ease('rain', 50, 15);
  const rainT = S.on('rain') ? (S.f - S.at('rain')) / 30 : 0;
  const rainO = S.on('rain') ? (1 - S.lin('rain', 20, 80)) : 0;
  const binsO = S.lin('bins', 12) * (1 - S.lin('run', 12));
  const qx = S.on('run') ? lerp(0.5, 7.5, S.lin('run', 150, 10)) : 0;
  const plot = (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <NoisyAxes />
      <path d={curvePath(TRUE_G)} fill="none" stroke={C.slate} strokeWidth={4} opacity={1 - 0.6 * knock} />
      <Dots yOf={i => lerp(TRUE_G(XS[i]), RS[i], knock)} />
    </svg>
  );
  return (
    <>
      <H color={C.amber}>Average the neighbours' outputs</H>
      {rainO > 0.01 ? <Fx x={120} y={250} w={1200} h={720} effects={[rainFall({drops: 2500, time: Math.min(10, rainT), size: 1.6, speed: 2600, opacity: 0.55 * rainO, color: '#cfe0ff', wind: 300} as any)]}><div style={{position: 'absolute', left: -120, top: -250, width: 1920, height: 1080}}>{plot}</div></Fx> : plot}
      <Svg>
        {binsO > 0.01 ? <g opacity={binsO}>
          {Array.from({length: 9}, (_, b) => <line key={b} x1={nx(b)} y1={NP.y0} x2={nx(b)} y2={NP.y1} stroke={rgba(C.slate, 0.3)} strokeWidth={1.5} />)}
          {Array.from({length: 8}, (_, b) => <line key={'s' + b} x1={nx(b)} y1={ny(regressogram(b + 0.5, 1))} x2={nx(b + 1)} y2={ny(regressogram(b + 0.5, 1))} stroke={C.violet} strokeWidth={6} />)}
        </g> : null}
        {S.on('run') ? <g>
          <rect x={nx(qx - 0.5)} y={NP.y0} width={nx(1) - nx(0)} height={NP.y1 - NP.y0} rx={8} fill={rgba(C.gold, 0.06)} stroke={C.gold} strokeWidth={3} />
          <path d={partial(x => runMean(x, 0.5), qx)} fill="none" stroke={C.violet} strokeWidth={5} />
          <circle cx={nx(qx)} cy={ny(runMean(qx, 0.5))} r={10} fill={C.violet} />
        </g> : null}
      </Svg>
      <Lbl at="rain" d={20} x={1330} y={330} c={C.text} s={28} mono>r = g(x) + noise</Lbl>
      <Lbl at="rain" d={60} x={1330} y={384} c={C.dim} s={24}>assume only: close x, close g(x)</Lbl>
      <Lbl at="bins" d={6} x={1330} y={470} c={C.violet} s={28}>regressogram: the bin's average</Lbl>
      <Lbl at="bins" d={16} x={1330} y={512} c={C.red} s={24}>jumps at edges; needs an origin</Lbl>
      <Lbl at="run" d={10} x={1330} y={600} c={C.gold} s={28}>running mean: a centred window</Lbl>
      <In at="median" d={4} x={1330} y={660}><Chip color={C.gold} size={24}>noisy data: the median instead</Chip></In>
      <Illus x={NP.x1 - 170} y={NP.y0 - 50} />
    </>
  );
};

// ---------------------------------------------------------------- S0802 Weights, neighbours and lines
export const S0802: React.FC = () => {
  const S = useS();
  const phase = S.on('loess') ? 3 : S.on('line') ? 2 : S.on('knn') ? 1 : S.on('kernel') ? 0 : -1;
  const cue = ['kernel', 'knn', 'line', 'loess'][Math.max(0, phase)];
  const qx = phase < 0 ? 0.5 : lerp(0.5, 7.5, S.lin(cue, 110, 10));
  const h = 0.5, kk = 5;
  const width = phase === 1 ? knnReach(qx, kk) / 1.6 : phase === 2 ? 0.8 : h;
  const w = (x: number) => (phase === 2 ? (Math.abs(x - qx) < 0.8 ? 1 : 0) : Math.exp(-0.5 * ((x - qx) / width) ** 2));
  const f = [(x: number) => kSmooth(x, h), (x: number) => knnSmooth(x, kk), (x: number) => runLine(x, 0.8)[0], (x: number) => loess(x, 0.5)[0]][Math.max(0, phase)];
  const bell = Array.from({length: 121}, (_, i) => { const x = qx - 3 * width + (6 * width * i) / 120; return `${i ? 'L' : 'M'}${nx(x).toFixed(1)},${(NP.y1 - 110 * Math.exp(-0.5 * ((x - qx) / width) ** 2)).toFixed(1)}`; }).join('');
  const ln = phase >= 2 ? (phase === 2 ? runLine(qx, 0.8) : loess(qx, 0.5)) : null;
  const prevs = [(x: number) => kSmooth(x, h), (x: number) => knnSmooth(x, kk), (x: number) => runLine(x, 0.8)[0]];
  return (
    <>
      <H color={C.amber}>Weights, neighbours and lines</H>
      <Svg>
        <NoisyAxes />
        {prevs.slice(0, Math.max(0, phase)).map((g, k) => <path key={k} d={curvePath(g, 0.1, 7.9)} fill="none" stroke={rgba(C.violet, 0.25)} strokeWidth={3} />)}
        <Dots col={i => (phase < 0 ? P.raw : tint(w(XS[i])))} />
        {phase >= 0 && phase !== 2 ? <path d={bell} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={3} /> : null}
        {phase === 2 ? <rect x={nx(qx - 0.8)} y={NP.y0} width={nx(1.6) - nx(0)} height={NP.y1 - NP.y0} rx={8} fill={rgba(C.gold, 0.05)} stroke={rgba(C.gold, 0.6)} strokeWidth={2} strokeDasharray="8 6" /> : null}
        {phase >= 0 ? <path d={partial(f, qx)} fill="none" stroke={C.violet} strokeWidth={5} /> : null}
        {ln ? <line x1={nx(qx - 0.7)} y1={ny(ln[0] - 0.7 * ln[1])} x2={nx(qx + 0.7)} y2={ny(ln[0] + 0.7 * ln[1])} stroke={C.gold} strokeWidth={9} strokeLinecap="round" /> : null}
        {phase >= 0 ? <circle cx={nx(qx)} cy={ny(f(qx))} r={10} fill={C.violet} /> : null}
      </Svg>
      {phase === 1 ? <Txt x={nx(qx) - 40} y={NP.y1 - 160} c={C.gold} s={24} mono>k = 5</Txt> : null}
      <Lbl at="kernel" d={6} x={1330} y={330} c={C.text} s={28}>kernel smoother</Lbl>
      <In at="kernel" d={14} x={1330} y={376} w={560}><T s={24} w={700} mono c={C.text}>Σ K((x − xᵗ)/h) rᵗ / Σ K((x − xᵗ)/h)</T></In>
      <Lbl at="kernel" d={24} x={1330} y={420} c={C.dim} s={22}>gold = how much a point counts</Lbl>
      <Lbl at="knn" d={6} x={1330} y={490} c={C.text} s={28}>k-nn smoother: the width adapts</Lbl>
      <Lbl at="line" d={6} x={1330} y={570} c={C.text} s={28}>running line: a local straight fit</Lbl>
      <Lbl at="loess" d={6} x={1330} y={650} c={C.text} s={28}>loess: a local line, weighted</Lbl>
      <Lbl at="loess" d={60} x={1330} y={720} c={C.dim} s={24}>a fit per query; no single formula</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0901 Not less, not more (linearProgressiveBlur)
export const S0901: React.FC = () => {
  const S = useS();
  const lh = (a: number, b: number, t: number) => Math.exp(lerp(Math.log(a), Math.log(b), t));
  const hh = S.on('blur') ? lh(2.0, 0.5, S.ease('blur', 30)) : S.on('over') ? lh(0.05, 2.0, S.ease('over', 40)) : S.on('under') ? lh(0.5, 0.05, S.ease('under', 40)) : 0.5;
  const splO = S.lin('spline', 14);
  const li = S.on('spline') ? Math.min(2, Math.floor((S.f - S.at('spline', 40)) / 50)) : 0;
  const g = SPLINES[Math.max(0, li)], cv = curv(g);
  const mode = S.on('over') && !S.on('blur') ? 'over' : S.on('under') && !S.on('over') ? 'under' : 'ok';
  return (
    <>
      <H color={C.blue}>Not less, not more</H>
      <Svg>
        <NoisyAxes />
        <Dots />
        <path d={curvePath(x => kSmooth(x, hh), 0.1, 7.9, 400)} fill="none" stroke={mode === 'ok' ? C.violet : C.red} strokeWidth={5} opacity={1 - splO} />
        {S.on('spline') ? <g opacity={splO}>
          {SPL_X.map((x, i) => (i % 2 === 0 && i > 0 && i < SPL_X.length - 1 ? <line key={i} x1={nx(x)} y1={ny(g[i])} x2={nx(x)} y2={ny(g[i]) - Math.max(-80, Math.min(80, cv[i] * 14))} stroke={rgba(C.gold, 0.8)} strokeWidth={2.5} /> : null))}
          <path d={SPL_X.map((x, i) => `${i ? 'L' : 'M'}${nx(x).toFixed(1)},${ny(g[i]).toFixed(1)}`).join('')} fill="none" stroke={C.violet} strokeWidth={5} />
        </g> : null}
      </Svg>
      {!S.on('spline') ? <Txt x={1330} y={320} c={mode === 'ok' ? C.gold : C.red} s={40} mono w={800}>{`h = ${hh < 0.1 ? hh.toFixed(2) : hh.toFixed(1)}`}</Txt> : null}
      <Lbl at="under" d={30} x={1330} y={390} c={C.red} s={26}>{mode === 'under' ? 'undersmoothing: high variance' : ''}</Lbl>
      <Lbl at="over" d={30} x={1330} y={390} c={C.red} s={26}>{mode === 'over' ? 'oversmoothing: high bias' : ''}</Lbl>
      <Lbl at="blur" d={30} x={1330} y={390} c={C.violet} s={26}>{mode === 'ok' && !S.on('spline') ? 'just enough' : ''}</Lbl>
      {S.on('blur') && !S.on('spline', 20) ? <div style={{position: 'absolute', left: 1330, top: 470, opacity: S.lin('blur', 12) * (1 - S.lin('spline', 12))}}>
        <Fx w={540} h={150} effects={[linearProgressiveBlur({start: [0, 0.5], end: [1, 0.5], startBlur: 0, endBlur: 40} as any)]}>
          <svg width={540} height={150} style={{position: 'absolute', left: 0, top: 0}}>
            <rect width={540} height={150} fill={C.bg} />
            <path d={XS.map((x, i) => `${i ? 'L' : 'M'}${(x / 8) * 520 + 10},${75 - RS[i] * 22}`).join('')} fill="none" stroke={C.slate} strokeWidth={2} />
            {XS.map((x, i) => <circle key={i} cx={(x / 8) * 520 + 10} cy={75 - RS[i] * 22} r={5} fill={P.raw} />)}
          </svg>
        </Fx>
        <Txt x={0} y={170} c={C.dim} s={24}>wider window →  heavier blur</Txt>
      </div> : null}
      <In at="spline" d={6} x={1330} y={320} w={580}><T s={25} w={700} mono c={C.text}>Σₜ [rᵗ − g(xᵗ)]² + λ ∫ [g''(x)]² dx</T></In>
      <Lbl at="spline" d={16} x={1330} y={372} c={C.dim} s={22}>error of fit + λ × curvature</Lbl>
      {S.on('spline', 40) ? <Txt x={1330} y={440} c={C.gold} s={32} mono>{`λ = ${SPL_LAMS[li]}`}</Txt> : null}
      <Lbl at="spline" d={50} x={1330} y={496} c={C.dim} s={22}>gold teeth: how fast the curve bends</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0902 Let held-out data decide
const EC = {x0: 1330, x1: 1860, y0: 330, y1: 760, ymax: 0.5};
const ex = (h: number) => EC.x0 + (Math.log(h / 0.05) / Math.log(40)) * (EC.x1 - EC.x0);
const ey = (v: number) => EC.y1 - (v / EC.ymax) * (EC.y1 - EC.y0);
export const S0902: React.FC = () => {
  const S = useS();
  const isVa = (i: number) => VA.includes(i);
  const best = VAL.reduce((b, r) => (r.va < b.va ? r : b));
  const draw = S.ease('curves', 50);
  const pathOf = (k: 'tr' | 'va') => VAL_CURVE.map((r, i) => `${i ? 'L' : 'M'}${ex(r.h).toFixed(1)},${ey(Math.min(EC.ymax, r[k])).toFixed(1)}`).join('');
  return (
    <>
      <H color={C.blue}>Let held-out data decide</H>
      <Svg>
        <NoisyAxes />
        {XS.map((x, i) => isVa(i) && S.on('split', 10) ? <circle key={i} cx={nx(x)} cy={ny(RS[i])} r={9} fill="none" stroke={C.gold} strokeWidth={3.5} opacity={S.lin('split', 10, 10)} /> : <circle key={i} cx={nx(x)} cy={ny(RS[i])} r={7} fill={P.raw} />)}
        {S.on('pick') ? <path d={curvePath(x => kSmooth(x, best.h, XS.map((_, i) => i).filter(i => !isVa(i))), 0.1, 7.9)} fill="none" stroke={C.violet} strokeWidth={5} opacity={S.lin('pick', 14)} /> : null}
        {S.on('curves') ? <g>
          <line x1={EC.x0} y1={EC.y1} x2={EC.x1 + 14} y2={EC.y1} stroke={C.dim} strokeWidth={3} />
          <line x1={EC.x0} y1={EC.y1} x2={EC.x0} y2={EC.y0 - 14} stroke={C.dim} strokeWidth={3} />
          {[0.05, 0.2, 0.5, 2].map(h => <text key={h} x={ex(h)} y={EC.y1 + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={20}>{h}</text>)}
          <path d={pathOf('tr')} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray={`${2000 * draw} 2000`} />
          <path d={pathOf('va')} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray={`${2000 * draw} 2000`} />
          {S.on('curves', 60) ? <circle cx={ex(best.h)} cy={ey(best.va)} r={16} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('curves', 10, 60)} /> : null}
        </g> : null}
      </Svg>
      <Lbl at="split" d={10} x={NP.x0 + 20} y={NP.y1 + 50} c={C.gold} s={24}>20 held out</Lbl>
      <Lbl at="split" d={10} x={NP.x0 + 220} y={NP.y1 + 50} c={C.dim} s={24}>40 for training</Lbl>
      <Lbl at="curves" d={10} x={EC.x1 - 150} y={EC.y1 + 64} c={C.dim} s={22}>width h (log)</Lbl>
      <Lbl at="curves" d={20} x={EC.x0 + 10} y={EC.y0 - 60} c={C.dim} s={22}>mean squared error</Lbl>
      <Lbl at="curves" d={30} x={ex(0.05) + 4} y={ey(0.02) - 40} c={C.slate} s={22}>training</Lbl>
      <Lbl at="curves" d={40} x={ex(0.05) + 4} y={ey(0.33) - 44} c={C.gold} s={22}>held out</Lbl>
      <Lbl at="curves" d={66} x={ex(best.h) - 60} y={ey(best.va) + 24} c={C.gold} s={24} mono>{`h = ${best.h}`}</Lbl>
      <Lbl at="pick" d={10} x={1330} y={880} c={C.text} s={24}>density: highest held-out likelihood</Lbl>
      <Lbl at="pick" d={20} x={1330} y={916} c={C.text} s={24}>regression, classes: lowest held-out error</Lbl>
      <Illus x={NP.x1 - 170} y={NP.y0 - 50} />
    </>
  );
};

// ---------------------------------------------------------------- S1001 Case-based reasoning
export const S1001: React.FC = () => {
  const S = useS();
  const s = 22 + NEW_HOUSE.size * 0.12;
  return (
    <>
      <Street tags={0.6} dim={0.4} lit={i => (NEAR5.includes(i) ? 1 : 0)} />
      <Svg>
        <rect x={NEW_HOUSE.p[0] - s / 2} y={NEW_HOUSE.p[1] - s / 2} width={s} height={s} rx={4} fill={C.gold} />
        {NEAR5.map((i, k) => <line key={i} x1={NEW_HOUSE.p[0]} y1={NEW_HOUSE.p[1]} x2={STREET[i].p[0]} y2={STREET[i].p[1]} stroke={rgba(C.gold, 0.5)} strokeWidth={3} opacity={S.lin('cases', 10, 20 + k * 6)} />)}
      </Svg>
      {NEAR5.map((i, k) => <In key={i} at="cases" d={20 + k * 6} x={1200} y={260 + k * 78}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '8px 16px', borderRadius: 12, background: C.panel2, border: `2px solid ${C.gold}`, color: C.text, width: 440}}>
          <svg width={44} height={44}><HouseIcon h={{p: [22, 22], size: STREET[i].size * 0.6, price: 0}} roof={C.gold} /></svg>
          <span style={{fontFamily: MONO, fontSize: 28, color: C.gold, fontWeight: 700}}>{`${STREET[i].price}k`}</span>
          <span style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>{`${STREET[i].size} m²`}</span>
        </div>
      </In>)}
      <Lbl at="cases" d={60} x={1200} y={660} c={C.gold} s={28}>{`the answer: ≈ ${NEW_PRICE}k, and its reasons`}</Lbl>
      {S.on('history') ? <Svg>
        <line x1={1200} y1={770} x2={1840} y2={770} stroke={C.slate} strokeWidth={3} opacity={S.lin('history', 10)} />
        {Array.from({length: 24}, (_, i) => <rect key={i} x={1460 + (i % 12) * 30} y={790 + Math.floor(i / 12) * 30} width={22} height={22} rx={4} fill={S.on('history', 120) ? C.gold : C.line} opacity={S.lin('history', 10, 20)} />)}
      </Svg> : null}
      <Lbl at="history" d={4} x={1200} y={730} c={C.dim} s={22}>early 1950s</Lbl>
      <Lbl at="history" d={10} x={1760} y={730} c={C.dim} s={22}>today</Lbl>
      <Lbl at="history" d={120} x={1200} y={800} c={C.gold} s={22}>in parallel</Lbl>
      <In at="last" d={10} x={120} y={985} w={1700}><T s={34} w={800} c={C.text}>Keep the examples, ask the nearest ones, and choose how many to ask on data you held back.</T></In>
      <Illus x={900} y={184} />
    </>
  );
};
