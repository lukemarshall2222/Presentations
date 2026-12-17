// Scenes for section 5: Normalised units
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, MONO, H, Svg, Card, In, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Ax, X, Y, fpath, Shore, Lamp, Pool, Read, Lbl, mx, Fr, lerp, clamp01, bell, NC, NS, NCOL, raw3, g3, RuleCard, Beacon} from '../motifs';

const NT = [0, 1, 2, 3, 4, 5];
/** Stacked partition band: the g's piled to height H at every x. */
const bandPaths = (a: Ax, top: number, Hh: number, G: (x: number) => number[], n: number, lo = a.lo, hi = a.hi) => {
  const paths: string[] = [];
  for (let h = 0; h < n; h++) {
    let up = '', dn = '';
    for (let i = 0; i <= 200; i++) {
      const x = lo + ((hi - lo) * i) / 200, g = G(x);
      const below = g.slice(0, h).reduce((s, v) => s + v, 0);
      up += `${i ? 'L' : 'M'}${X(a, x).toFixed(1)},${(top + below * Hh).toFixed(1)}`;
      dn = `L${X(a, x).toFixed(1)},${(top + (below + g[h]) * Hh).toFixed(1)}` + dn;
    }
    paths.push(up + dn + 'Z');
  }
  return paths;
};

// ---------------------------------------------------------------- F16 Normalised units
const U16: Ax = {x0: 140, x1: 1240, lo: 0, hi: 5.2, base: 470, k: 190};
const L16: Ax = {x0: 140, x1: 1240, lo: 0, hi: 5.2, base: 860, k: 190};
export const F16: React.FC = () => {
  const S = useS();
  const lower = S.ease('9.20s', 20);
  const px = S.on('20.08s') ? lerp(0.5, 5, S.ease('20.08s', 50)) : S.on('18.72s') ? lerp(1.5, 0.5, S.ease('18.72s', 18)) : 1.5;
  const probeO = S.lin('14.80s', 10);
  const dark = S.lin('20.08s', 30);
  const lk0 = S.at('29.04s'), lk1 = lk0 + 60;
  const leakOn = S.f >= lk0 && S.f < lk1;
  const leakP = clamp01((S.f - lk0) / (lk1 - lk0));
  const band = S.ease('32.32s', 30);
  const g = g3(px), p = raw3(px);
  return (
    <>
      <H color={C.cyan}>Normalised units</H>
      <Svg>
        <Shore a={U16} water={50} />
        {dark > 0 ? <rect x={X(U16, 4.4)} y={U16.base - 200} width={X(U16, 5.2) - X(U16, 4.4) + 20} height={200} fill="#07080a" opacity={0.7 * dark} /> : null}
        {NC.map((c, h) => <Pool key={h} a={U16} m={c} s={NS} c={NCOL[h]} fill={0.14} lo={0} hi={5.2} />)}
        {NC.map((c, h) => <Lamp key={'L' + h} a={U16} m={c} h={36} />)}
        {lower > 0 ? <g opacity={lower}>
          <Shore a={L16} water={110} ticks={NT} tickY={L16.base + 140} />
          {band > 0 ? bandPaths(L16, L16.base + 14, 80 * band, g3, 3).map((d, h) => <path key={'b' + h} d={d} fill={rgba(NCOL[h], 0.55)} />) : null}
          {NC.map((c, h) => <path key={h} d={fpath(L16, x => g3(x)[h], 0, 5.2, 260)} fill="none" stroke={NCOL[h]} strokeWidth={4} />)}
          {NC.map((c, h) => <Lamp key={'L' + h} a={L16} m={c} h={36} />)}
        </g> : null}
        {probeO > 0 ? <g opacity={probeO}>
          <line x1={X(L16, px)} y1={Y(U16, 1.12)} x2={X(L16, px)} y2={L16.base} stroke={rgba(C.text, 0.75)} strokeWidth={2.5} strokeDasharray="8 7" />
          <circle cx={X(L16, px)} cy={L16.base} r={12} fill={C.bg} stroke={C.text} strokeWidth={4} />
          {NC.map((c, h) => g[h] > 0.02 ? <circle key={h} cx={X(L16, px)} cy={Y(L16, g[h])} r={7} fill={NCOL[h]} stroke={C.bg} strokeWidth={2} /> : null)}
        </g> : null}
        {S.on('28.08s') ? <Read x={X(U16, 5)} y={Y(U16, p[2])} v="p₃ = 0.00088" c={C.cyan} a="end" dy={-22} o={S.lin('28.08s', 10)} /> : null}
      </Svg>
      {/* light-leak: the far lamp's light floods the dark end of the lower shore */}
      {leakOn ? (
        <Fx x={640} y={620} w={640} h={300} style={{opacity: Math.sin(Math.PI * leakP), mixBlendMode: 'screen', WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 100% 55%, black 20%, transparent 100%)', maskImage: 'radial-gradient(ellipse 70% 60% at 100% 55%, black 20%, transparent 100%)'}} effects={[lightLeak({seed: 5, hueShift: 220, progress: lerp(0.2, 0.8, leakP)})]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      <Lbl at={0} x={150} y={238} c={C.dim} s={28} mono w={600}>{mx('raw p_h')}</Lbl>
      <Lbl at="9.20s" x={150} y={L16.base - 252} c={C.dim} s={28} mono w={600}>{mx('normalised g_h')}</Lbl>
      <In at="1.36s" x={1400} y={250} from="fade">
        <div style={{fontFamily: MONO, fontSize: 40, color: C.text, display: 'flex', alignItems: 'center', whiteSpace: 'pre'}}>
          {mx('g_h = ')}<Fr n={mx('p_h')} d={mx('Σ_l p_l')} />
        </div>
      </In>
      <Lbl at="8.24s" x={1400} y={370} c={C.cyan} s={30} w={700}>always sum to 1</Lbl>
      <Lbl at="14.80s" out="18.72s" x={X(L16, 1.5) + 18} y={Y(L16, 0.5) - 52} c={C.text} s={28} mono w={700}>0.50 · 0.50</Lbl>
      <Lbl at="18.72s" d={14} out="20.08s" x={X(L16, 0.5) + 18} y={Y(L16, 1) - 6} c={C.blue} s={28} mono w={700}>1.00</Lbl>
      <Lbl at="29.04s" x={X(L16, 5) - 180} y={Y(L16, 1) - 50} c={C.cyan} s={28} mono w={700}>{mx('g_3 = 1.00')}</Lbl>
      <Lbl at="32.32s" x={1270} y={L16.base + 30} c={C.text} s={30} w={700}>a soft partition</Lbl>
      <Lbl at="20.08s" d={30} x={1400} y={480} c={C.text} s={28} w={600}>far from every center,</Lbl>
      <Lbl at="20.08s" d={30} x={1400} y={516} c={C.text} s={28} w={600}>someone is responsible</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F17 Pause: halfway
const U17: Ax = {x0: 120, x1: 1000, lo: 0, hi: 5.2, base: 560, k: 230};
export const F17: React.FC = () => {
  const S = useS();
  const drop = S.ease('4.88s', 14);
  const f1 = S.at('36.32s'), f2 = f1 + 16;
  const flash = (k: number) => Math.max(0, 1 - Math.abs(S.f - k - 4) / 8) * (S.f >= k ? 0.55 : 0);
  const level = (S.f >= f1 ? 0.05 * S.ease(f1, 8) : 0) + (S.f >= f2 ? 0.05 * S.ease(f2, 8) : 0);
  const back = S.lin('26.72s', 14);
  const dflt = S.lin('40.60s', 14);
  return (
    <>
      <H color={C.cyan}>Pause: halfway</H>
      <Svg>
        <Shore a={U17} water={60} ticks={NT} tickY={U17.base + 90} />
        {dflt > 0 ? <Pool a={U17} m={2.6} s={2.2} h={0.32} c={C.slate} fill={0.1} stroke={2} dash o={dflt} lo={0} hi={5.2} /> : null}
        {NC.map((c, h) => <Pool key={h} a={U17} m={c} s={NS} c={NCOL[h]} fill={0.14} lo={0} hi={5.2} />)}
        {NC.map((c, h) => <Lamp key={'L' + h} a={U17} m={c} h={36} />)}
        {S.on('7.52s') ? [0, 1].map(h => <line key={h} x1={X(U17, NC[h] - NS)} y1={Y(U17, 0.607)} x2={X(U17, NC[h] + NS)} y2={Y(U17, 0.607)} stroke={C.text} strokeWidth={3} opacity={S.lin('7.52s', 10)} />) : null}
        {drop > 0 ? <g>
          <line x1={X(U17, 1.5)} y1={Y(U17, 1.12)} x2={X(U17, 1.5)} y2={lerp(Y(U17, 1.12), U17.base, drop)} stroke={rgba(C.text, 0.75)} strokeWidth={2.5} strokeDasharray="8 7" />
          <circle cx={X(U17, 1.5)} cy={lerp(Y(U17, 1.12) - 40, U17.base, drop)} r={12} fill={C.bg} stroke={C.text} strokeWidth={4} />
        </g> : null}
        {back > 0 ? <Beacon x={1250} y={985} level={level} flash={Math.max(flash(f1), flash(f2))} mark={1} H={200} o={back} /> : null}
      </Svg>
      <Lbl at="7.52s" x={X(U17, 1.5)} y={Y(U17, 1) - 62} center width={300} c={C.text} s={26} w={600}>equal spreads</Lbl>
      <Lbl at="9.28s" x={X(U17, 3.5)} y={Y(U17, 1) - 64} center width={200} c={C.cyan} s={28} w={700}>far</Lbl>
      {S.on('11.36s') ? (
        <In at="11.36s" x={1080} y={360} w={420} from="fade">
          <Card color={C.gold} fill={false} pad={24}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold}}>{mx('g_1, g_2, g_3 ?')}</div>
          </Card>
        </In>
      ) : null}
      <Lbl at="16.28s" x={1090} y={490} c={C.green} s={32} mono w={700}>{mx('g_1 = 1/2')}</Lbl>
      <Lbl at="17.08s" x={1090} y={534} c={C.green} s={32} mono w={700}>{mx('g_2 = 1/2')}</Lbl>
      <Lbl at="18.52s" x={1090} y={578} c={C.green} s={32} mono w={700}>{mx('g_3 ≈ 0')}</Lbl>
      <Lbl at="22.44s" x={1400} y={490} c={C.dim} s={26} w={600}>raw:</Lbl>
      <Lbl at="22.44s" x={1400} y={526} c={C.text} s={28} mono w={700}>0.46 · 0.46 · 0.00</Lbl>
      <Lbl at="24.36s" x={1400} y={578} c={C.text} s={28} mono w={700}>each 0.46 / 0.92 = 1/2</Lbl>
      {back > 0 ? <RuleCard x={120} y={720} s={28} o={back} /> : null}
      <Lbl at="26.72s" d={4} x={120} y={800} c={C.dim} s={26} w={600}>the OR again, with normalised units</Lbl>
      <Lbl at="36.32s" x={1470} y={800} c={C.text} s={28} mono w={700}>1/2 × 0.1</Lbl>
      <Lbl at="36.32s" d={16} x={1470} y={840} c={C.text} s={28} mono w={700}>+ 1/2 × 0.1 = 0.1</Lbl>
      <Lbl at="40.60s" x={120} y={870} c={C.slate} s={28} w={700}>default unit, weight 0:</Lbl>
      <Lbl at="40.60s" x={120} y={908} c={C.slate} s={28} w={500}>neither holds ⇒ 0</Lbl>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F18 What normalising means
const D18: Ax = {x0: 1150, x1: 1800, lo: -3, hi: 3.6, base: 600, k: 200};
const SM: Ax = {x0: 1150, x1: 1800, lo: 0, hi: 5, base: 640, k: 200};
const npdf = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
export const F18: React.FC = () => {
  const S = useS();
  const resc = S.ease('20.76s', 24);
  const densO = S.lin('18.48s', 12) * (1 - S.lin('39.04s', 12));
  const small = S.lin('39.04s', 12);
  const slide = S.ease('39.04s', 30, 10);
  const nc = [1, lerp(2, 2.6, slide), 3.5];
  const gmid = 0.72;
  const arrP = S.ease('47.04s', 22);
  const wPeak = lerp(1, npdf(0, 0, 0.8), resc), nPeak = lerp(1, npdf(0, 0, 0.4), resc);
  return (
    <>
      <H color={C.cyan}>What normalising means</H>
      <In at="7.36s" x={100} y={232} from="fade">
        <div style={{fontFamily: MONO, fontSize: 34, color: C.text, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>
          <span style={{width: 250, textAlign: 'right'}}>p(h | x) =</span>
          <span style={{width: 420, display: 'flex', justifyContent: 'center'}}><Fr n={<span style={{color: C.gold}}>p(x | h) P(h)</span>} d={<span style={{color: C.cyan}}>{mx('Σ_l p(x | l) P(l)')}</span>} /></span>
        </div>
      </In>
      <In at="7.36s" x={100} y={360} from="fade">
        <div style={{fontFamily: MONO, fontSize: 34, color: C.text, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>
          <span style={{width: 250, textAlign: 'right'}}>{mx('g_h =')}</span>
          <span style={{width: 420, display: 'flex', justifyContent: 'center'}}><Fr n={<span style={{color: C.gold}}>{mx('p_h')}</span>} d={<span style={{color: C.cyan}}>{mx('Σ_l p_l')}</span>} /></span>
        </div>
      </In>
      <Svg>
        {S.on('7.36s') ? <g opacity={S.lin('7.36s', 14, 8)} fill="none" strokeWidth={2} strokeDasharray="5 5">
          <path d="M 735 256 Q 830 320 665 384" stroke={rgba(C.gold, 0.8)} />
          <path d="M 790 300 Q 900 370 710 428" stroke={rgba(C.cyan, 0.8)} />
        </g> : null}
        {/* two pools: equal peak, then equal area */}
        {densO > 0 ? <g opacity={densO}>
          <Shore a={D18} water={30} />
          <Pool a={D18} m={-1.3} s={0.4} h={nPeak} c={C.blue} fill={0.16} lo={-3} hi={3.6} />
          <Pool a={D18} m={1.3} s={0.8} h={wPeak} c={C.violet} fill={0.16} lo={-3} hi={3.6} />
          <Lamp a={D18} m={-1.3} h={30} />
          <Lamp a={D18} m={1.3} h={30} />
        </g> : null}
        {/* the small shore: one lamp moves, every g reshapes */}
        {small > 0 ? <g opacity={small}>
          <Shore a={SM} water={24} />
          {nc.map((c, h) => <path key={h} d={fpath(SM, x => g3(x, nc)[h], 0, 5, 220)} fill="none" stroke={NCOL[h]} strokeWidth={4} />)}
          {nc.map((c, h) => <Lamp key={'L' + h} a={SM} m={c} h={30} />)}
        </g> : null}
        {/* the output pulled toward a unit's own level */}
        {arrP > 0 ? <g opacity={arrP}>
          <line x1={1180} y1={940} x2={1520} y2={940} stroke={C.text} strokeWidth={3} />
          <line x1={1180} y1={790} x2={1520} y2={790} stroke={C.violet} strokeWidth={3} />
          <line x1={1350} y1={928} x2={1350} y2={lerp(928, 830, arrP)} stroke={C.violet} strokeWidth={6 + 18 * gmid} />
          <polygon points={`${1350 - 26},${lerp(928, 830, arrP)} ${1350 + 26},${lerp(928, 830, arrP)} 1350,${lerp(928, 830, arrP) - 30}`} fill={C.violet} />
        </g> : null}
      </Svg>
      {S.on('13.52s') ? [0, 1].map(i => (
        <div key={i} style={{position: 'absolute', left: 100, top: 520 + i * 70, width: 520, height: 54, borderRadius: 10, border: `2px dashed ${rgba(C.dim, 0.7)}`, opacity: S.lin('13.52s', 10) * (1 - 0.5 * S.lin('s1', 14)), boxSizing: 'border-box'}} />
      )) : null}
      <Lbl at="13.52s" dim="s1" x={100} y={474} c={C.dim} s={26} w={600}>exact only if:</Lbl>
      <Lbl at="15.76s" dim="s1" x={122} y={528} c={C.text} s={30} w={700}>equal priors</Lbl>
      <Lbl at="22.80s" dim="s1" x={122} y={598} c={C.text} s={30} w={700}>equal spreads</Lbl>
      <Lbl at="22.80s" dim="s1" x={650} y={600} c={C.dim} s={24} w={600}>a density divides by its spread</Lbl>
      {S.on('18.48s') && !S.on('39.04s') ? <Illus x={1160} y={250} at="18.48s" /> : null}
      <Lbl at="18.48s" out="39.04s" x={X(D18, -1.3)} y={D18.base + 34} center width={200} c={C.blue} s={24} mono>s = 0.4</Lbl>
      <Lbl at="18.48s" out="39.04s" x={X(D18, 1.3)} y={D18.base + 34} center width={200} c={C.violet} s={24} mono>s = 0.8</Lbl>
      <Lbl at="20.76s" d={20} out="39.04s" x={X(D18, -1.3) + 26} y={Y(D18, 0.997) - 36} c={C.blue} s={24} mono w={700}>0.997</Lbl>
      <Lbl at="20.76s" d={20} out="39.04s" x={X(D18, 1.3) + 26} y={Y(D18, 0.499) - 50} c={C.violet} s={24} mono w={700}>0.499</Lbl>
      <Lbl at="20.76s" d={20} out="39.04s" x={1160} y={D18.base + 34 + 40} c={C.dim} s={24} w={600}>as densities: equal area</Lbl>
      <Lbl at="26.00s" x={100} y={680} c={C.text} s={38} mono>{mx('y = Σ_h w_h g_h')}</Lbl>
      {S.on('29.44s') ? <div style={{position: 'absolute', left: 470, top: 680, fontFamily: MONO, fontSize: 38, color: C.dim, opacity: lerp(0.8, 0.2, S.lin('29.44s', 30))}}>{mx('+ w_0')}</div> : null}
      <Lbl at="29.44s" d={10} x={640} y={686} c={C.cyan} s={28} w={700}>no bias: the g's add to 1</Lbl>
      {S.on('39.04s') ? <Illus x={1160} y={380} at="39.04s" /> : null}
      <Lbl at="39.04s" d={10} x={1160} y={SM.base + 30} c={C.text} s={26} w={600}>units coupled: every g moves</Lbl>
      {S.on('42.40s') ? (
        <In at="42.40s" x={100} y={790} from="fade">
          <div style={{fontFamily: MONO, fontSize: 30, color: C.text, display: 'flex', alignItems: 'center', whiteSpace: 'pre'}}>
            {mx('Δm_h = η Σ_t (r^t − y^t)')}
            <span style={{position: 'relative', margin: '0 6px', padding: '2px 6px', border: `2.5px solid ${C.cyan}`, borderRadius: 6, color: C.cyan}}>
              {mx('(w_h − y^t)')}
              <span style={{position: 'absolute', left: '50%', top: -44, transform: 'translateX(-50%)', color: C.dim, textDecoration: 'line-through', fontSize: 28}}>{mx('w_h')}</span>
            </span>
            {mx(' g_h^t ')}<Fr n={mx('(x^t − m_h)')} d={mx('s_h^2')} />
          </div>
        </In>
      ) : null}
      <Lbl at="47.04s" x={1540} y={922} c={C.text} s={26} mono w={700}>y</Lbl>
      <Lbl at="47.04s" x={1540} y={772} c={C.violet} s={26} mono w={700}>{mx('w_h')}</Lbl>
      <Lbl at="47.04s" d={6} x={1540} y={846} c={C.dim} s={24} w={600}>{mx('width ∝ g_h')}</Lbl>
      <Lbl at="50.60s" x={100} y={930} c={C.violet} s={30} w={700}>a unit pushes y toward its own level, as much as it is responsible</Lbl>
    </>
  );
};
