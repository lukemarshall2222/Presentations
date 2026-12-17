// Chapters 2 and 3: counting nearby points; many dimensions.
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, S1D, N1, cdf1, hist1, naive1, kde1, dk1, knn1, npdf, P1PTS, CURSE, TILT, toS, ellipsePath, meanOf, covOf} from './_shared';

// ---------------------------------------------------------------- the 1-D plot (recurring element 2)
export const DP = {x0: 140, x1: 1240, base: 840, top: 380};
export const dx = (v: number) => DP.x0 + (v / 8) * (DP.x1 - DP.x0);
export const dy = (v: number, ymax = 0.6) => DP.base - (v / ymax) * (DP.base - DP.top);
const LineAxis: React.FC<{o?: number; labels?: boolean}> = ({o = 1, labels = true}) => (
  <g opacity={o}>
    <line x1={DP.x0 - 20} y1={DP.base} x2={DP.x1 + 30} y2={DP.base} stroke={C.dim} strokeWidth={3} />
    {labels ? [0, 2, 4, 6, 8].map(v => <g key={v}><line x1={dx(v)} y1={DP.base} x2={dx(v)} y2={DP.base + 10} stroke={C.dim} strokeWidth={2} /><text x={dx(v)} y={DP.base + 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text></g>) : null}
  </g>
);
const Ticks: React.FC<{o?: number | ((i: number) => number); c?: (i: number) => string}> = ({o = 1, c = () => P.raw}) => (
  <g>{S1D.map((v, i) => <line key={i} x1={dx(v)} y1={DP.base - 18} x2={dx(v)} y2={DP.base + 2} stroke={c(i)} strokeWidth={4} opacity={typeof o === 'function' ? o(i) : o} />)}</g>
);
const fpath = (f: (x: number) => number, ymax: number, a = 0, b = 8, n = 320) => Array.from({length: n + 1}, (_, i) => { const x = a + ((b - a) * i) / n; return `${i ? 'L' : 'M'}${dx(x).toFixed(1)},${Math.max(DP.top - 40, dy(f(x), ymax)).toFixed(1)}`; }).join('');

// ---------------------------------------------------------------- S0201 From counts to a density
export const S0201: React.FC = () => {
  const S = useS();
  const scan = S.on('cdf') ? lerp(0, 8, S.lin('cdf', 110)) : -1;
  const yc = (v: number) => DP.base - v * (DP.base - DP.top);
  const step = scan < 0 ? '' : Array.from({length: 401}, (_, i) => { const x = (8 * i) / 400; if (x > scan) return ''; return `${i ? 'L' : 'M'}${dx(x).toFixed(1)},${yc(cdf1(x)).toFixed(1)}`; }).join('');
  const a = 1.2, h = 0.8;
  const so = S.lin('slope', 14);
  return (
    <>
      <H color={C.amber}>From counts to a density</H>
      <Svg>
        <LineAxis o={S.lin('ticks', 10)} />
        <Ticks o={i => S.sp('ticks', 4 + i * 2)} />
        {S.on('cdf') ? <>
          <path d={step} fill="none" stroke={C.violet} strokeWidth={4} />
          {scan < 8 ? <line x1={dx(scan)} y1={DP.top - 20} x2={dx(scan)} y2={DP.base} stroke={C.gold} strokeWidth={3} /> : null}
          <line x1={DP.x0 - 10} y1={yc(1)} x2={DP.x1} y2={yc(1)} stroke={rgba(C.dim, 0.4)} strokeWidth={2} strokeDasharray="6 8" />
          <text x={DP.x0 - 18} y={yc(1) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>1</text>
        </> : null}
        {S.on('slope') ? <g opacity={so}>
          <rect x={dx(a)} y={DP.base - 6} width={dx(a + h) - dx(a)} height={12} fill={C.gold} />
          <line x1={dx(a)} y1={yc(cdf1(a))} x2={dx(a + h)} y2={yc(cdf1(a))} stroke={C.gold} strokeWidth={3} />
          <line x1={dx(a + h)} y1={yc(cdf1(a))} x2={dx(a + h)} y2={yc(cdf1(a + h))} stroke={C.gold} strokeWidth={4} />
          <line x1={dx(a)} y1={yc(cdf1(a))} x2={dx(a + h)} y2={yc(cdf1(a + h))} stroke={C.gold} strokeWidth={3} strokeDasharray="6 5" />
        </g> : null}
      </Svg>
      <Lbl at="cdf" d={20} x={1330} y={370} c={C.violet} s={30}>fraction at or below x</Lbl>
      <Lbl at="cdf" d={30} x={1330} y={420} c={C.text} s={28} mono>#{'{'}xᵗ ≤ x{'}'} / N</Lbl>
      <Lbl at="slope" d={6} x={dx(a + h) + 14} y={(yc(cdf1(a)) + yc(cdf1(a + h))) / 2 - 18} c={C.gold} s={24}>rise = count / N</Lbl>
      <Lbl at="slope" d={6} x={dx(a) - 10} y={DP.base + 54} c={C.gold} s={24}>run = h</Lbl>
      <Lbl at="slope" d={20} x={1330} y={540} c={C.gold} s={30}>density = slope</Lbl>
      <In at="slope" d={30} x={1330} y={594} w={560}><T s={25} w={700} mono c={C.text}>(#{'{'}xᵗ ≤ x + h{'}'} − #{'{'}xᵗ ≤ x{'}'}) / (N h)</T></In>
      <Lbl at="variants" x={1330} y={700} c={C.dim} s={26}>which examples are close enough,</Lbl>
      <Lbl at="variants" d={8} x={1330} y={738} c={C.dim} s={26}>and how much each one counts</Lbl>
      <Illus x={DP.x1 - 170} y={DP.top - 80} o={S.lin('ticks', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0202 Histograms and windows (lowering lids)
export const S0202: React.FC = () => {
  const S = useS();
  const YM = 0.75;
  const phase = S.on('naive') ? 3 : S.on('narrow') ? 2 : S.on('origin') ? 1 : 0;
  const x0 = phase >= 1 ? 0.5 : 0, h = phase >= 2 ? 0.5 : 1;
  const k0 = phase === 0 ? 'bins' : phase === 1 ? 'origin' : 'narrow';
  const bins = Array.from({length: Math.ceil(9 / h) + 1}, (_, i) => x0 - h + i * h).filter(a => a + h > 0 && a < 8);
  const lidO = 1 - S.lin('naive', 14);
  return (
    <>
      <H color={C.amber}>Histograms and windows</H>
      <Svg>
        <LineAxis />
        <Ticks c={() => P.raw} />
        {phase < 3 || lidO > 0 ? <g opacity={lidO}>
          {bins.map((a, i) => {
            const v = hist1(a + h / 2, h, x0), low = S.ease(k0, 24, (i % 8) * 2);
            const yTop = lerp(DP.top - 60, dy(v, YM), low);
            const empty = v === 0;
            return (
              <g key={`${phase}_${i}`}>
                <line x1={dx(Math.max(0, a))} y1={DP.top - 70} x2={dx(Math.max(0, a))} y2={DP.base} stroke={rgba(C.slate, 0.25)} strokeWidth={1.5} />
                <rect x={dx(Math.max(0, a)) + 2} y={yTop - 5} width={dx(Math.min(8, a + h)) - dx(Math.max(0, a)) - 4} height={10} rx={4} fill={empty && low > 0.95 ? C.red : C.amber} />
                {!empty ? <rect x={dx(Math.max(0, a)) + 2} y={yTop + 5} width={dx(Math.min(8, a + h)) - dx(Math.max(0, a)) - 4} height={Math.max(0, DP.base - yTop - 5)} fill={rgba(C.amber, 0.12 * low)} /> : null}
              </g>
            );
          })}
          <polygon points={`${dx(x0)},${DP.base + 52} ${dx(x0) - 12},${DP.base + 74} ${dx(x0) + 12},${DP.base + 74}`} fill={C.gold} />
        </g> : null}
        {phase === 3 ? <g>
          {S1D.map((v, i) => <rect key={i} x={dx(v - 0.5)} y={dy(1 / (N1 * 1), YM) - 0} width={dx(1) - dx(0)} height={DP.base - dy(1 / N1, YM)} fill={rgba(C.violet, 0.14)} stroke={rgba(C.violet, 0.5)} strokeWidth={1.5} opacity={S.lin('naive', 8, 10 + i)} />)}
          <path d={fpath(x => naive1(x, 1), YM, 0, 8, 800)} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray={`${4000 * S.ease('naive', 50, 30)} 6000`} />
          {S.on('jumps') ? S1D.flatMap((v, i) => [v - 0.5, v + 0.5].map((x, j) => x > 0 && x < 8 ? <circle key={`${i}${j}`} cx={dx(x)} cy={dy(naive1(x - 0.001, 1), YM)} r={6} fill={C.red} opacity={S.lin('jumps', 10, i)} /> : null)) : null}
        </g> : null}
      </Svg>
      <Lbl at="bins" d={10} x={1330} y={370} c={C.amber} s={30}>histogram</Lbl>
      <Lbl at="bins" d={16} x={1330} y={418} c={C.text} s={24} mono>#{'{'}xᵗ in the bin of x{'}'} / (N h)</Lbl>
      <Lbl at="bins" d={30} x={1330} y={468} c={C.red} s={24}>empty bin: zero</Lbl>
      <Lbl at="origin" x={1330} y={520} c={C.gold} s={26}>{phase >= 1 ? 'origin moved by half a bin' : ''}</Lbl>
      <Lbl at="narrow" x={1330} y={562} c={C.gold} s={26}>bins half as wide: spiky</Lbl>
      <Lbl at="naive" d={10} x={1330} y={650} c={C.violet} s={30}>naive estimator</Lbl>
      <Lbl at="naive" d={16} x={1330} y={698} c={C.text} s={24}>a box of width h on every example</Lbl>
      <Lbl at="naive" d={22} x={1330} y={734} c={C.text} s={24} mono>#{'{'}x − h/2 &lt; xᵗ ≤ x + h/2{'}'} / (N h)</Lbl>
      <Lbl at="jumps" d={6} x={1330} y={790} c={C.red} s={24}>jumps at every xᵗ ± h/2</Lbl>
      <Lbl at="bins" d={6} x={DP.x0} y={DP.top - 110} c={C.dim} s={24}>{phase === 3 ? 'boxes of width 1, no origin' : `h = ${h}${phase >= 1 ? ', origin 0.5' : ', origin 0'}`}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Pause: count the window
const PL1 = {x0: 220, x1: 1700, base: 700};
const p1x = (v: number) => PL1.x0 + (v / 8) * (PL1.x1 - PL1.x0);
export const S0203: React.FC = () => {
  const S = useS();
  const inA = (v: number) => v > 1.5 && v <= 3.5, inB = (v: number) => v > 4 && v <= 6;
  const fx = S.on('a2') ? lerp(2.5, 5, S.ease('a2', 24)) : 2.5;
  const gold = (v: number) => (S.on('a2') ? inB(v) && S.on('a2', 26) : inA(v) && S.on('a1', 6 + P1PTS.filter(inA).indexOf(v) * 10));
  return (
    <>
      <H color={C.amber}>Pause: count the window</H>
      <Lbl at="q" x={220} y={290} c={C.text} s={34}>Six points. A window of width 2, centred on the query.</Lbl>
      <Lbl at="q" d={8} x={220} y={344} c={C.gold} s={34}>Estimated density at 2.5? At 5?</Lbl>
      <Svg>
        <line x1={PL1.x0 - 20} y1={PL1.base} x2={PL1.x1 + 20} y2={PL1.base} stroke={C.dim} strokeWidth={3} />
        {Array.from({length: 9}, (_, v) => <g key={v}><line x1={p1x(v)} y1={PL1.base} x2={p1x(v)} y2={PL1.base + 12} stroke={C.dim} strokeWidth={2} /><text x={p1x(v)} y={PL1.base + 46} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>{v}</text></g>)}
        {P1PTS.map(v => <g key={v}><circle cx={p1x(v)} cy={PL1.base - 24} r={13} fill={gold(v) ? C.gold : P.raw} /><text x={p1x(v)} y={PL1.base - 52} textAnchor="middle" fill={gold(v) ? C.gold : C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
        <rect x={p1x(fx - 1)} y={PL1.base - 110} width={p1x(2) - p1x(0)} height={130} rx={10} fill={rgba(C.gold, 0.08)} stroke={C.gold} strokeWidth={4} />
        {!S.on('a2') ? <rect x={p1x(4)} y={PL1.base - 110} width={p1x(2) - p1x(0)} height={130} rx={10} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={0.7} /> : null}
        {S.on('a1', 40) ? <rect x={1500} y={950 - 150 * S.ease('a1', 16, 40)} width={60} height={150 * S.ease('a1', 16, 40)} fill={C.gold} /> : null}
        {S.on('a2', 40) ? <rect x={1600} y={950 - 50 * S.ease('a2', 16, 40)} width={60} height={50 * S.ease('a2', 16, 40)} fill={rgba(C.gold, 0.6)} /> : null}
      </Svg>
      <Lbl at="a1" d={36} x={220} y={800} c={C.text} s={34} mono>at 2.5:  3 / (6 × 2) = 0.25</Lbl>
      <Lbl at="a2" d={34} x={220} y={860} c={C.text} s={34} mono>at 5:    1 / (6 × 2) ≈ 0.083</Lbl>
      <Lbl at="a1" d={50} x={1510} y={960} c={C.dim} s={22}>2.5</Lbl>
      <Lbl at="a2" d={50} x={1622} y={960} c={C.dim} s={22}>5</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0204 Smooth bumps (snowFall)
export const S0204: React.FC = () => {
  const S = useS();
  const YM = 0.6;
  const pile = S.ease('snow', 70, 10);
  const snowT = S.on('snow') ? Math.min(10, (S.f - S.at('snow')) / 30) : 0;
  const snowO = S.on('snow') ? 1 - S.lin('snow', 20, 110) : 0;
  const hs = [0.25, 0.5, 1];
  const wi = S.on('width') ? Math.min(2, Math.floor((S.f - S.at('width')) / 70)) : 1;
  const h = S.on('width') ? hs[wi] : 0.5;
  const bump = (v: number) => Array.from({length: 61}, (_, i) => { const x = v - 3 * h + (6 * h * i) / 60; return `${i ? 'L' : 'M'}${dx(x).toFixed(1)},${dy((npdf((x - v) / h, 0, 1) / (N1 * h)) * pile, YM).toFixed(1)}`; }).join('') + `L${dx(v + 3 * h)},${DP.base}L${dx(v - 3 * h)},${DP.base}Z`;
  const content = (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><clipPath id="driftclip"><rect x={DP.x0 - 20} y={0} width={DP.x1 - DP.x0 + 50} height={1080} /></clipPath></defs>
      <g clipPath="url(#driftclip)">{S1D.map((v, i) => <path key={i} d={bump(v)} fill={rgba('#e8f0ff', 0.28)} stroke={rgba('#e8f0ff', 0.7)} strokeWidth={1.5} />)}</g>
    </svg>
  );
  return (
    <>
      <H color={C.amber}>Smooth bumps</H>
      <Svg><LineAxis /><Ticks /></Svg>
      {snowO > 0.01 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1}}>
          <Fx x={DP.x0 - 60} y={DP.top - 120} w={DP.x1 - DP.x0 + 120} h={DP.base - DP.top + 140} effects={[snowFall({flakes: 4000, time: snowT, size: 3, speed: 500, opacity: snowO} as any)]}>
            <div style={{position: 'absolute', left: -(DP.x0 - 60), top: -(DP.top - 120), width: 1920, height: 1080}}>{content}</div>
          </Fx>
        </div>
      ) : <div style={{position: 'absolute', inset: 0}}>{content}</div>}
      <Svg>
        {S.on('snow', 60) ? <path d={fpath(x => kde1(x, h), YM)} fill="none" stroke={C.violet} strokeWidth={5} opacity={S.lin('snow', 14, 60)} /> : null}
        {S.on('sum') && !S.on('width', 10) ? (() => { const v = S1D[13]; return <g opacity={S.lin('sum', 12) * (1 - S.lin('width', 10))}>{[-3, 3].map(k => <line key={k} x1={dx(v + k * 0.5)} y1={DP.base - 90} x2={dx(v + k * 0.5)} y2={DP.base + 6} stroke={C.gold} strokeWidth={3} strokeDasharray="6 5" />)}</g>; })() : null}
        {S.on('fixed') ? <g opacity={S.lin('fixed', 12)}>
          <path d={`M${dx(1.2)},${DP.top - 10} L${dx(1.2)},${DP.top - 30} L${dx(2.2)},${DP.top - 30} L${dx(2.2)},${DP.top - 10}`} fill="none" stroke={C.red} strokeWidth={3} />
          <path d={`M${dx(3.8)},${DP.top + 150} L${dx(3.8)},${DP.top + 130} L${dx(5.8)},${DP.top + 130} L${dx(5.8)},${DP.top + 150}`} fill="none" stroke={C.red} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lbl at="fixed" d={4} x={dx(1.2)} y={DP.top - 78} c={C.red} s={24}>too wide here</Lbl>
      <Lbl at="fixed" d={10} x={dx(3.8)} y={DP.top + 82} c={C.red} s={24}>too narrow here</Lbl>
      {!S.on('width') ? <Lbl at="sum" d={6} x={dx(S1D[13] - 1.5) - 40} y={DP.base - 130} c={C.gold} s={22}>cut at ±3h</Lbl> : null}
      <Lbl at="snow" d={40} x={1330} y={370} c={C.violet} s={30}>kernel estimator (Parzen windows)</Lbl>
      <In at="snow" d={50} x={1330} y={420} w={560}><T s={26} w={700} mono c={C.text}>(1 / (N h)) Σₜ K((x − xᵗ) / h)</T></In>
      <Lbl at="snow" d={60} x={1330} y={472} c={C.dim} s={24}>K: a Gaussian bump on every example</Lbl>
      <Lbl at="width" x={1330} y={560} c={C.gold} s={34} mono>{`h = ${h}`}</Lbl>
      <Lbl at="width" d={6} x={1330} y={612} c={C.dim} s={24}>{h < 0.4 ? 'narrow: each bump alone, spiky' : h > 0.7 ? 'wide: bumps merge, smooth' : 'medium'}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0205 Fix the count, not the width
const KQ = [1.55, 4.8, 3.0];
export const S0205: React.FC = () => {
  const S = useS();
  const YM = 1.0;
  const per = 60;
  return (
    <>
      <H color={C.amber}>Fix the count, not the width</H>
      <Svg>
        <LineAxis />
        <Ticks />
        {KQ.map((q, k) => {
          if (!S.on('grow', k * per)) return null;
          const d3 = dk1(q, 3), t = S.ease('grow', 40, k * per);
          const r = d3 * t;
          const caught = S1D.filter(v => Math.abs(v - q) <= r + 1e-9).length;
          const yq = DP.base + 70 + k * 0;
          return (
            <g key={k}>
              <line x1={dx(q)} y1={DP.base - 40} x2={dx(q)} y2={DP.base + 10} stroke={C.gold} strokeWidth={4} />
              <rect x={dx(q - r)} y={DP.base - 30} width={dx(q + r) - dx(q - r)} height={26} rx={6} fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={3} />
              <text x={dx(q)} y={DP.base - 50} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24}>{Math.min(3, caught)}</text>
              {t > 0.98 ? <text x={dx(q)} y={yq + 30 * (k === 2 ? 1 : 0)} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={22}>{`d₃ = ${d3.toFixed(2)}`}</text> : null}
              {S.on('height') ? <circle cx={dx(q)} cy={Math.max(DP.top - 40, dy(knn1(q, 3), YM))} r={11} fill={C.violet} opacity={S.lin('height', 10, k * 8)} /> : null}
            </g>
          );
        })}
        {S.on('height', 30) ? <path d={fpath(x => knn1(x, 3), YM, 0, 8, 800)} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray={`${5000 * S.ease('height', 50, 30)} 8000`} /> : null}
        {S.on('kinks') ? S1D.slice(0, N1 - 3).map((v, j) => { const m = (v + S1D[j + 3]) / 2; return <circle key={j} cx={dx(m)} cy={Math.max(DP.top - 40, dy(knn1(m, 3), YM))} r={6} fill={C.red} opacity={S.lin('kinks', 8, j * 2)} />; }) : null}
        {S.on('tails') ? <g opacity={S.lin('tails', 12)}>
          <path d={`M${dx(-1.6)},${dy(knn1(-1.6, 3), YM)} ${fpath(x => knn1(x, 3), YM, -1.6, 0, 40).replace(/^M/, 'L')}`} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="8 6" />
          <path d={fpath(x => knn1(x, 3), YM, 8, 9.4, 40)} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="8 6" />
        </g> : null}
      </Svg>
      <Lbl at="grow" d={10} x={1330} y={330} c={C.gold} s={30}>fix k = 3; reach until caught</Lbl>
      <Lbl at="height" d={10} x={1330} y={400} c={C.violet} s={30}>k-nn estimate</Lbl>
      <In at="height" d={16} x={1330} y={450} w={560}><T s={28} w={700} mono c={C.text}>k / (2 N d_k(x))</T></In>
      <Lbl at="height" d={30} x={1330} y={510} c={C.dim} s={24}>dense: short reach, high estimate</Lbl>
      <Lbl at="kinks" d={6} x={1330} y={590} c={C.red} s={26}>continuous, but with kinks</Lbl>
      <Lbl at="tails" d={10} x={1330} y={650} c={C.text} s={26}>far away: falls like 1 / distance</Lbl>
      <In at="tails" d={20} x={1330} y={700}><Chip color={C.red} size={26}>area: infinite</Chip></In>
      <Lbl at="tails" d={40} x={1330} y={780} c={C.dim} s={24}>smoother: a kernel of width d_k(x)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0301 Bumps in many dimensions (contrast)
const ISO = (x: number, y: number, z: number): [number, number] => [430 + (x - y) * 26, 640 + (x + y) * 13 - z * 30];
export const S0301: React.FC = () => {
  const S = useS();
  const step = S.on('bins', 75) ? 3 : S.on('bins', 50) ? 2 : S.on('bins', 25) ? 1 : 0;
  const lab = ['10', '100', '1,000', '10⁸'][step];
  const binsO = 1 - S.lin('close', 12);
  const ci = S.on('close') ? Math.min(2, Math.floor((S.f - S.at('close')) / 55)) : -1;
  const amt = ci < 0 ? 1 : [0.9, 0.45, 0.12][ci];
  const ratio = ci < 0 ? 0 : CURSE[ci].ratio;
  const shapeO = S.lin('shape', 14);
  const farL = Math.hypot(380, 240), nr = [(380 / Math.hypot(380, 240)) * farL * Math.max(0.06, ratio), (-240 / Math.hypot(380, 240)) * farL * Math.max(0.06, ratio)];
  const closeO = S.on('shape') ? 1 - shapeO : S.lin('close', 12);
  const pl = toS({cx: 640, cy: 640, k: 120});
  const tm = meanOf(TILT), tS = covOf(TILT);
  return (
    <>
      <H color={C.green}>Bumps in many dimensions</H>
      {binsO > 0.01 ? <div style={{opacity: binsO}}>
        <Svg>
          {step === 0 ? Array.from({length: 10}, (_, i) => <rect key={i} x={180 + i * 70} y={600} width={64} height={64} fill="none" stroke={C.slate} strokeWidth={2} />) : null}
          {step === 1 ? Array.from({length: 100}, (_, i) => <rect key={i} x={300 + (i % 10) * 46} y={380 + Math.floor(i / 10) * 46} width={42} height={42} fill="none" stroke={C.slate} strokeWidth={1.5} />) : null}
          {step >= 2 ? Array.from({length: 11}, (_, i) => <g key={i} stroke={rgba(C.slate, 0.55)} strokeWidth={1.2}>
            {Array.from({length: 11}, (_, j) => <line key={j} x1={ISO(i, 0, j)[0]} y1={ISO(i, 0, j)[1]} x2={ISO(i, 10, j)[0]} y2={ISO(i, 10, j)[1]} />)}
            {Array.from({length: 11}, (_, j) => <line key={'b' + j} x1={ISO(0, i, j)[0]} y1={ISO(0, i, j)[1]} x2={ISO(10, i, j)[0]} y2={ISO(10, i, j)[1]} />)}
          </g>) : null}
          {Array.from({length: 20}, (_, i) => { const p = step === 0 ? [180 + rnd1(i) * 700, 632] : step === 1 ? [300 + rnd1(i) * 460, 380 + rnd1(i + 50) * 460] : ISO(rnd1(i) * 10, rnd1(i + 50) * 10, rnd1(i + 90) * 10); return <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={C.gold} />; })}
        </Svg>
        <Txt x={1200} y={420} c={C.text} s={72} mono w={800}>{lab}</Txt>
        <Txt x={1200} y={520} c={C.dim} s={28}>{['bins on a line', 'bins in a square', 'bins in a cube', 'bins for eight inputs'][step]}</Txt>
        <Lbl at="bins" d={80} x={1200} y={580} c={C.red} s={30}>almost every bin empty</Lbl>
      </div> : null}
      {closeO > 0.01 ? (
        <div style={{position: 'absolute', inset: 0, opacity: closeO}}>
          <Fx x={160} y={300} w={980} h={640} effects={[contrast({amount: amt})]}>
            <svg width={980} height={640} style={{position: 'absolute', left: 0, top: 0}}>
              <circle cx={490} cy={320} r={16} fill={C.gold} />
              <line x1={490} y1={320} x2={490 + nr[0]} y2={320 + nr[1]} stroke={C.green} strokeWidth={5} />
              <line x1={490} y1={320} x2={110} y2={560} stroke={C.red} strokeWidth={5} />
              <circle cx={490 + nr[0]} cy={320 + nr[1]} r={13} fill={C.green} />
              <circle cx={110} cy={560} r={13} fill={C.red} />
              <text x={490 + nr[0] - 40} y={320 + nr[1] - 30} fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={30}>nearest</text>
              <text x={80} y={610} fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={30}>farthest</text>
            </svg>
          </Fx>
          {ci >= 0 ? <Txt x={1200} y={400} c={C.text} s={56} mono w={800}>{`d = ${CURSE[ci].d}`}</Txt> : null}
          {ci >= 0 ? <Txt x={1200} y={490} c={C.dim} s={28}>{`nearest / farthest = ${ratio.toFixed(2)}`}</Txt> : null}
          <Lbl at="close" d={40} x={1200} y={560} c={C.text} s={28}>everything about equally far</Lbl>
          <Lbl at="close" d={46} x={1200} y={604} c={C.dim} s={22}>200 random points in a unit cube (computed)</Lbl>
        </div>
      ) : null}
      {S.on('shape') ? <div style={{opacity: shapeO}}>
        <Svg>
          {TILT.map((p, i) => { const q = pl(p); return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill={P.raw} />; })}
          <circle cx={pl(tm)[0]} cy={pl(tm)[1]} r={1.2 * 120} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={1 - S.lin('shape', 14, 40)} />
          <path d={ellipsePath(tm, tS, 1.6, pl)} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.lin('shape', 14, 40)} />
        </Svg>
        <Lbl at="shape" d={10} x={1200} y={400} c={C.text} s={30}>first: put inputs on one scale</Lbl>
        <Lbl at="shape" d={40} x={1200} y={460} c={C.gold} s={30}>better: shape the bump like the data</Lbl>
        <In at="shape" d={50} x={1200} y={516} w={660}><T s={26} w={700} mono c={C.text}>K(u) ∝ exp(−uᵀ S⁻¹ u / 2)</T></In>
        <Lbl at="shape" d={60} x={1200} y={574} c={C.dim} s={26}>Mahalanobis, not Euclidean</Lbl>
      </div> : null}
    </>
  );
};
const rnd1 = (i: number) => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
