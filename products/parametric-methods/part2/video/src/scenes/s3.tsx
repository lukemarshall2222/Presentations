// Scenes for section 3: Bias against variance
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, Eq, Fr, mx, Lbl, Txt, Pl, PX, PY, Pts, SizeTag, Draw, Gauge, BraceH, Jacket, pathXY, pathF, valAt, lerp, clamp01, npdf, fmt, FM, G41, CHALK} from '../motifs';

const F5 = D.sim.fits['5'];
const ftrue = (x: number) => 2 * Math.sin(1.5 * x);

// ---------------------------------------------------------------- F15 Noise you can never remove
export const F15: React.FC = () => {
  const S = useS();
  const p: Pl = {x: 150, y: 310, w: 760, h: 560, x0: 0, x1: 5, y0: -3, y1: 3};
  const m = (x: number) => 0.4 + 0.9 * Math.sin(1.1 * x - 0.6);        // illustration: some regression function
  const X0 = 3.2, sd = 0.7;
  const cut = S.ease('5.04s', 18);
  const steps = [1.7, 0.95, 0.42, 0.13];                               // |E[r|x] - g(x)| at each step (illustration)
  const k = S.on('22s') ? Math.min(3, Math.floor((S.f - S.at('22s')) / 30) + 1) : 0;
  const t = S.on('22s') ? S.ease('22s', 16, (k - 1) * 30) : 0;
  const gap = k === 0 ? steps[0] : lerp(steps[k - 1], steps[k], t);
  const colX = 1450, colB = 950, unit = 120;
  const noiseH = sd * sd * unit * 2.2;
  const errH = gap * gap * unit * 0.9;
  const cloud = Array.from({length: 26}, (_, i) => { const x = 0.15 + (4.7 * i) / 25; return [x, m(x) + sd * Math.sin(i * 12.9898) * 1.4] as [number, number]; });
  return (
    <>
      <H color={C.red}>Noise you can never remove</H>
      <Svg>
        <line x1={p.x} y1={p.y + p.h} x2={p.x + p.w} y2={p.y + p.h} stroke={C.dim} strokeWidth={3} />
        <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + p.h} stroke={C.dim} strokeWidth={3} />
        <text x={p.x + p.w} y={p.y + p.h + 40} textAnchor="end" fill={C.dim} fontFamily={FM} fontSize={26}>x</text>
        <text x={p.x + 14} y={p.y - 14} fill={C.dim} fontFamily={FM} fontSize={26}>r</text>
        {cloud.map(([x, r], i) => <circle key={i} cx={PX(p, x)} cy={PY(p, r)} r={6} fill={rgba(C.gold, 0.55)} />)}
        <path d={pathF(p, m, 0.1, 4.9)} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" />
        {cut > 0 ? <g opacity={cut}>
          <path d={(() => { let d = ''; for (let j = 0; j <= 60; j++) { const r = m(X0) - 3 * sd + (6 * sd * j) / 60; d += `${j ? 'L' : 'M'}${(PX(p, X0) + 260 * sd * npdf(r, m(X0), sd)).toFixed(1)},${PY(p, r).toFixed(1)}`; } return d; })()} fill={rgba(C.teal, 0.2)} stroke={C.teal} strokeWidth={3} />
          <rect x={PX(p, X0) - 10} y={lerp(p.y + p.h, p.y, cut)} width={20} height={(p.h) * cut} fill={rgba('#cfe8ff', 0.16)} stroke={rgba('#cfe8ff', 0.55)} strokeWidth={2} />
          <circle cx={PX(p, X0)} cy={PY(p, m(X0))} r={8} fill={C.slate} />
        </g> : null}
        {S.on('19.04s') ? <g opacity={S.lin('19.04s', 10)}>
          <line x1={PX(p, X0) + 150} y1={PY(p, m(X0) + sd)} x2={PX(p, X0) + 150} y2={PY(p, m(X0) - sd)} stroke={C.slate} strokeWidth={4} />
          <line x1={PX(p, X0) + 140} y1={PY(p, m(X0) + sd)} x2={PX(p, X0) + 160} y2={PY(p, m(X0) + sd)} stroke={C.slate} strokeWidth={4} />
          <line x1={PX(p, X0) + 140} y1={PY(p, m(X0) - sd)} x2={PX(p, X0) + 160} y2={PY(p, m(X0) - sd)} stroke={C.slate} strokeWidth={4} />
        </g> : null}
        {/* the prediction g(x) on the slice, stepping toward E[r|x] */}
        {S.on('s1') ? <g>
          <circle cx={PX(p, X0)} cy={PY(p, m(X0) - gap)} r={12} fill={C.blue} stroke="#000" strokeOpacity={0.3} />
          <line x1={PX(p, X0) - 30} y1={PY(p, m(X0) - gap)} x2={PX(p, X0) - 14} y2={PY(p, m(X0) - gap)} stroke={C.blue} strokeWidth={3} />
        </g> : null}
        {/* the error column: slate floor, rose part on top */}
        {S.on('19.04s') ? <g>
          <line x1={colX - 40} y1={colB} x2={colX + 160} y2={colB} stroke={C.dim} strokeWidth={3} />
          <rect x={colX} y={colB - noiseH * S.ease('19.04s', 16)} width={120} height={noiseH * S.ease('19.04s', 16)} fill={rgba(C.slate, 0.6)} stroke={C.slate} strokeWidth={2} />
          <rect x={colX} y={colB - noiseH - errH} width={120} height={errH} fill={rgba(C.red, 0.55)} stroke={C.red} strokeWidth={2} opacity={S.lin('19.04s', 10, 10)} />
        </g> : null}
      </Svg>
      <Lbl x={p.x + 24} y={p.y + p.h - 46} s={26} c={C.slate} mono>{mx('dashed: E[r | x]')}</Lbl>
      <Illus x={p.x + p.w - 150} y={p.y - 44} />
      <Lbl at="5.04s" d={10} x={PX(p, X0) - 110} y={p.y + p.h + 14} s={26} c={C.dim}>one fixed x</Lbl>
      <Eq x={1000} y={300} s={34} o={S.lin('7.04s', 10)}>{mx('E[(r − g(x))^2 | x]')}</Eq>
      <Eq x={1000} y={370} s={32} o={S.lin('10.88s', 10)}>{'= '}<span style={{color: C.slate}}>{mx('E[(r − E[r | x])^2 | x]')}</span>{' + '}<span style={{color: C.red}}>{mx('(E[r | x] − g(x))^2')}</span></Eq>
      <Svg>
        <BraceH x1={1050} x2={1440} y={426} c={C.slate} p={S.ease('10.88s', 14, 6)} />
        <BraceH x1={1510} x2={1840} y={426} c={C.red} p={S.ease('10.88s', 14, 12)} />
      </Svg>
      <Lbl at="10.88s" d={12} x={1245} y={474} s={28} c={C.slate} w={700} center width={400}>noise σ²</Lbl>
      <Lbl at="10.88s" d={18} x={1675} y={474} s={28} c={C.red} w={700} center width={400}>squared error</Lbl>
      <Lbl at="19.04s" d={8} x={PX(p, X0) + 168} y={PY(p, m(X0)) - 20} s={28} c={C.slate} mono>σ²</Lbl>
      <Lbl at="19.04s" d={14} x={colX + 140} y={colB - noiseH / 2 - 18} s={26} c={C.slate}>noise: the floor</Lbl>
      <Lbl at="s1" d={6} x={PX(p, X0) - 190} y={PY(p, m(X0) - steps[0]) + 18} s={26} c={C.blue} mono out="22s">g(x)</Lbl>
      <Lbl at="22s" x={1000} y={560} s={26} c={C.dim}>no model removes it; it does not</Lbl>
      <Lbl at="22s" x={1000} y={596} s={26} c={C.dim}>depend on g or on the data</Lbl>
      <Lbl at="31.6s" x={colX + 140} y={colB - noiseH - errH - 40} s={26} c={C.red} w={700}>the part we can fight</Lbl>
      <Lbl at="22s" d={6} x={colX - 40} y={colB + 14} s={24} c={C.dim}>expected error at x</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F16 Averaged over training sets
export const F16: React.FC = () => {
  const S = useS();
  const base: Pl = {x: 0, y: 0, w: 800, h: 540, x0: 0, x1: 5, y0: -4, y1: 4};
  const stack = S.ease('4.4s', 30);
  const rect = (i: number) => {
    const fan = {x: 110 + i * 346, y: 330, s: 0.4};
    const st = {x: 150, y: 300, s: 1};
    return {x: lerp(fan.x, st.x, stack), y: lerp(fan.y, st.y, stack), s: lerp(fan.s, st.s, stack)};
  };
  const fanIn = (i: number) => S.ease('1.84s', 16, i * 5);
  const varB = S.lin('15.44s', 12);
  const wv = S.on('17.84s') ? clamp01((S.f - S.at('17.84s')) / 60) : 0;
  const amp = Math.sin(wv * Math.PI) * 14;
  const waveOn = S.on('17.84s') && wv < 1 && amp > 0.05;
  const st = rect(0);
  const T = `translate(${st.x} ${st.y}) scale(${st.s})`;
  const avg = F5.avg as number[];
  const bias = S.lin('11.28s', 14);
  return (
    <>
      <H color={C.red}>Averaged over training sets</H>
      <Svg>
        {D.samples.map((smp: any, i: number) => {
          const q = fanIn(i); if (q <= 0) return null;
          const r = rect(i);
          return <g key={i} transform={`translate(${r.x} ${r.y + (1 - q) * 60}) scale(${r.s})`} opacity={q}>
            <rect x={-12} y={-12} width={base.w + 24} height={base.h + 24} rx={6} fill="#e9e1cf" opacity={lerp(0.92, 0.1, stack)} stroke="#cdbf98" strokeWidth={2 / r.s} />
            <line x1={0} y1={PY(base, 0)} x2={base.w} y2={PY(base, 0)} stroke={stack > 0.5 ? rgba(C.slate, 0.4) : '#b9a979'} strokeWidth={1.5 / r.s} />
            {smp.x.map((x: number, j: number) => <circle key={j} cx={PX(base, x)} cy={PY(base, smp.r[j])} r={8} fill={C.gold} opacity={lerp(1, 0.25, stack)} stroke="#6b5d45" strokeWidth={1} />)}
          </g>;
        })}
      </Svg>
      {/* the individual fits: their own layer, so the wave moves only them */}
      <Fx x={0} y={0} w={1920} h={1080} effects={waveOn ? [wave({amplitude: Math.max(0, amp), wavelength: 260, phase: wv * Math.PI * 4, direction: 'horizontal'})] : []}>
        <Svg>
          {F5.fits.map((fv: number[], i: number) => {
            const q = fanIn(i); if (q <= 0) return null;
            const r = rect(i);
            return <g key={i} transform={`translate(${r.x} ${r.y + (1 - q) * 60}) scale(${r.s})`} opacity={q}>
              <path d={pathXY(base, G41, fv)} fill="none" stroke={C.blue} strokeWidth={(3 + 1.5 * varB) / r.s} opacity={stack > 0.5 ? 0.5 + 0.5 * varB : 1} />
            </g>;
          })}
        </Svg>
      </Fx>
      <Svg>
        {S.on('4.4s', 20) ? <g transform={T}>
          {bias > 0 ? <path d={pathXY(base, G41, avg) + ' ' + pathXY(base, [...G41].reverse(), G41.map(ftrue).reverse()).replace(/^M/, 'L') + 'Z'} fill={rgba(C.red, 0.3 * bias)} /> : null}
          <Draw d={pathF(base, ftrue, 0, 5, 160)} p={S.ease('4.4s', 20, 20)} c={C.gold} w={4} dash="14 10" />
          <Draw d={pathXY(base, G41, avg)} p={S.ease('4.4s', 30, 24)} c={C.green} w={6} />
        </g> : null}
      </Svg>
      <Illus x={1650} y={232} t="one simulation" at="1.84s" d={10} />
      <Lbl at="1.84s" d={20} x={110} y={600} s={26} c={C.dim} out="4.4s">five training sets of 20 points, each with its own order-5 fit</Lbl>
      <Lbl at="4.4s" d={50} x={1060} y={300} s={30} c={C.green} w={700}>{mx('ḡ: the average fit')}</Lbl>
      <Lbl at="4.4s" d={56} x={1060} y={344} s={30} c={C.gold} w={700}>{'f: the truth (dashed)'}</Lbl>
      <Lbl at="11.28s" d={4} x={1060} y={410} s={28} c={C.red}>{mx('bias^2: how far ḡ is from f')}</Lbl>
      <Lbl at="15.44s" d={4} x={1060} y={454} s={28} c={C.blue}>variance: how much fits wobble round ḡ</Lbl>
      {S.on('28.48s') ? <div style={{position: 'absolute', left: 1060, top: 540, opacity: S.lin('28.48s', 10), padding: '6px 18px', borderRadius: 10, background: '#e9e1cf', fontFamily: FM, fontSize: 30, color: '#2b241a', fontWeight: 700}}>sheets: M</div> : null}
      <Eq x={1060} y={630} s={34} c={C.green} o={S.lin('32.2s', 10)}>{mx('ḡ(x) = ')}<Fr n="1" d="M" />{mx(' Σ_i g_i(x)')}</Eq>
      <Eq x={1060} y={740} s={32} c={C.red} o={S.lin('33.84s', 10)}>{mx('bias^2 = ')}<Fr n="1" d="N" />{mx(' Σ_t [ḡ(x^t) − f(x^t)]^2')}</Eq>
      <Eq x={1060} y={850} s={32} c={C.blue} o={S.lin('33.84s', 10, 8)}>{'variance = '}<Fr n="1" d="NM" />{mx(' Σ_t Σ_i [g_i(x^t) − ḡ(x^t)]^2')}</Eq>
    </>
  );
};

// ---------------------------------------------------------------- F17 An experiment
export const F17: React.FC = () => {
  const S = useS();
  const PXs = [120, 700, 1280];
  const pan = (i: number): Pl => ({x: PXs[i], y: 330, w: 520, h: 470, x0: 0, x1: 5, y0: -4.3, y1: 4.3});
  const K = ['1', '3', '5'];
  const rugX = D.sim.ds0.x as number[];
  const keys = [{avg: '10.8s', fits: '10.8s'}, {avg: '21.92s', fits: '25.16s'}, {avg: '28.72s', fits: '32.52s'}];
  const sp = D.spread;
  const gaugeX = [0, 2.5, 5];
  const pick = S.on('36.48s');
  return (
    <>
      <H color={C.red}>An experiment</H>
      <Svg>
        {[0, 1, 2].map(i => {
          const p = pan(i);
          const fits = D.sim.fits[K[i]].fits as number[][], avg = D.sim.fits[K[i]].avg as number[];
          const fanP = i === 2 ? S.ease('32.52s', 24) : 1;
          return <g key={i}>
            <rect x={p.x - 8} y={p.y - 8} width={p.w + 16} height={p.h + 16} rx={10} fill={rgba(C.panel, 0.7)} stroke={C.line} strokeWidth={2} />
            <line x1={p.x} y1={PY(p, 0)} x2={p.x + p.w} y2={PY(p, 0)} stroke={rgba(C.slate, 0.3)} strokeWidth={1.5} />
            {S.on('3.12s') ? <Draw d={pathF(p, ftrue, 0, 5)} p={S.ease('3.12s', 20)} c={C.gold} w={3.5} dash="12 9" /> : null}
            {S.on('9.36s') ? rugX.map((x, j) => {
              const edge = x < 0.6 || x > 4.4;
              const br = edge && S.on('34.16s') && i === 2 ? 1 : 0;
              return <line key={j} x1={PX(p, x)} y1={p.y + p.h - 2} x2={PX(p, x)} y2={p.y + p.h - 18 - 8 * br} stroke={br ? C.text : C.slate} strokeWidth={br ? 3.5 : 2.5} opacity={S.lin('9.36s', 10)} />;
            }) : null}
            {i === 0 && S.on('17.84s') ? <path d={pathXY(p, G41, avg) + ' ' + pathXY(p, [...G41].reverse(), G41.map(ftrue).reverse()).replace(/^M/, 'L') + 'Z'} fill={rgba(C.red, 0.3 * S.lin('17.84s', 14))} /> : null}
            {S.on(keys[i].fits) ? fits.map((fv, j) => {
              const o = i === 0 ? S.lin('10.8s', 10, j * 12) : S.lin(keys[i].fits, 10);
              const ys = fv.map((v, k) => lerp(avg[k], v, fanP));
              const hl = i === 2 && pick ? (j === 1 || j === 4 ? 1 : 0.2) : 1;
              return <path key={j} d={pathXY(p, G41, ys)} fill="none" stroke={C.blue} strokeWidth={hl === 1 && pick ? 4 : 2.5} opacity={o * (pick && i === 2 ? hl : 0.6)} />;
            }) : null}
            {S.on(keys[i].avg, i === 0 ? 60 : 0) ? <Draw d={pathXY(p, G41, avg)} p={S.ease(keys[i].avg, 22, i === 0 ? 60 : 0)} c={C.green} w={5} /> : null}
            {S.on('34.16s') && (i === 2 || i === 0) ? gaugeX.map((gx, j) => {
              const col = fits.map(fv => valAt(G41, fv, gx));
              const lo = Math.max(-4.3, Math.min(...col)), hi = Math.min(4.3, Math.max(...col));
              const X = PX(p, gx) + (j === 0 ? 14 : j === 2 ? -14 : 0);
              return <Gauge key={j} x={X} y1={PY(p, hi)} y2={PY(p, lo)} c={i === 2 ? C.text : C.slate} p={S.ease('34.16s', 14, j * 4)} w={3} />;
            }) : null}
          </g>;
        })}
      </Svg>
      {[0, 1, 2].map(i => <Svg key={i}><SizeTag ax={PXs[i] + 14} ay={262} tx={PXs[i] + 40} ty={290} t={`order ${K[i]}`} o={S.lin(0, 10, i * 5)} /></Svg>)}
      <Lbl at="3.12s" d={10} x={640} y={146} s={28} c={C.gold} mono>f(x) = 2 sin(1.5x), noise variance 1</Lbl>
      <Illus x={1650} y={150} t="one simulation" at="9.36s" d={6} />
      <Lbl at="9.36s" d={6} x={1290} y={196} s={24} c={C.dim}>rug: one sample’s 20 x values</Lbl>
      <Lbl at="10.8s" d={70} x={120} y={830} s={26} c={C.blue}>five fits barely differ: low variance</Lbl>
      <Lbl at="17.84s" d={4} x={120} y={866} s={26} c={C.red}>all miss the wave: high bias</Lbl>
      <Lbl at="25.16s" d={6} x={700} y={830} s={26} c={C.green}>average nearly on the wave; fits stay close</Lbl>
      {gaugeX.map((gx, j) => <React.Fragment key={j}>
        <Lbl at="34.16s" d={j * 4 + 8} x={PX(pan(2), gx) + (j === 0 ? 0 : j === 2 ? -80 : -30)} y={812} s={26} c={C.text} mono w={700}>{sp['5'][j].toFixed(2)}</Lbl>
        <Lbl at="34.16s" d={j * 4 + 8} x={PX(pan(0), gx) + (j === 0 ? 0 : j === 2 ? -80 : -30)} y={906} s={24} c={C.slate} mono>{sp['1'][j].toFixed(2)}</Lbl>
      </React.Fragment>)}
      <Lbl at="34.16s" d={16} x={1280} y={856} s={24} c={C.dim}>spread of the five fits at x = 0, 2.5, 5</Lbl>
      <Lbl at="36.48s" d={4} x={1280} y={900} s={26} c={C.blue} w={700}>two fits: {D.pair[0].toFixed(2)} apart at x = 2.5</Lbl>
      <Lbl at="38.44s" x={1280} y={940} s={26} c={C.red} w={700}>… {D.pair[1].toFixed(2)} apart at x = 5</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F18 Pause: which order wins?
export const F18: React.FC = () => {
  const S = useS();
  const B = D.sim.bars as number[][];
  const p: Pl = {x: 960, y: 400, w: 800, h: 460, x0: 0.4, x1: 5.6, y0: 0, y1: 3.4};
  const grow = S.ease('16.53s', 24);
  const bw = 54;
  const qs = [{k: '5.44s', t: 'smallest bias?', a: 'order 5', ak: '19.57s'}, {k: '7.2s', t: 'smallest variance?', a: 'order 1', ak: '22.05s'}, {k: '9.36s', t: 'smallest total error?', a: 'order 3', ak: '24.77s'}];
  const bt = (o: number) => B[o - 1];
  const topB = (o: number) => [PX(p, o) - bw / 2 - 2, PY(p, bt(o)[0] * grow)] as [number, number];
  const topV = (o: number) => [PX(p, o) + bw / 2 + 2, PY(p, bt(o)[1] * grow)] as [number, number];
  return (
    <>
      <H color={C.red}>Pause: which order wins?</H>
      <Svg>
        <line x1={120} y1={262} x2={760} y2={262} stroke={C.slate} strokeWidth={4} opacity={S.lin('1.6s', 8)} />
        {['1', '3', '5'].map((k, i) => <SizeTag key={k} ax={170 + i * 210} ay={262} tx={190 + i * 210} ty={310} t={`order ${k}`} o={S.lin('1.6s', 10, i * 4)} />)}
        {grow > 0 ? <g>
          <line x1={p.x} y1={p.y + p.h} x2={p.x + p.w} y2={p.y + p.h} stroke={C.dim} strokeWidth={3} />
          {[0, 1, 2, 3].map(v => <g key={v}><line x1={p.x - 8} y1={PY(p, v)} x2={p.x + p.w} y2={PY(p, v)} stroke={rgba(C.slate, 0.15)} strokeWidth={1.5} /><text x={p.x - 16} y={PY(p, v) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={22}>{v}</text></g>)}
          {B.map((b, i) => {
            const o = i + 1;
            const hb = PY(p, 0) - PY(p, b[0] * grow), hv = PY(p, 0) - PY(p, b[1] * grow);
            return <g key={i}>
              <rect x={PX(p, o) - bw - 2} y={PY(p, 0) - hb} width={bw} height={hb} fill={rgba(C.red, 0.7)} stroke={o === 5 && S.on('19.57s') ? C.green : C.red} strokeWidth={o === 5 && S.on('19.57s') ? 5 : 1.5} />
              <rect x={PX(p, o) + 2} y={PY(p, 0) - hv} width={bw} height={hv} fill={rgba(C.blue, 0.7)} stroke={o === 1 && S.on('22.05s') ? C.green : C.blue} strokeWidth={o === 1 && S.on('22.05s') ? 5 : 1.5} />
              <line x1={PX(p, o) - bw - 10} y1={PY(p, b[2] * grow)} x2={PX(p, o) + bw + 10} y2={PY(p, b[2] * grow)} stroke={C.text} strokeWidth={4} />
              <text x={PX(p, o)} y={PY(p, b[2] * grow) - 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={22} opacity={grow}>{b[2].toFixed(2)}</text>
              <text x={PX(p, o)} y={p.y + p.h + 36} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{o}</text>
            </g>;
          })}
          {S.on('24.77s') ? <circle cx={PX(p, 3)} cy={PY(p, B[2][2]) - 8} r={44 * S.sp('24.77s') } fill="none" stroke={C.green} strokeWidth={4} /> : null}
          {S.on('29.17s') ? <Draw d={[1, 2, 3, 4, 5].map((o, i) => `${i ? 'L' : 'M'}${topB(o)[0]},${topB(o)[1]}`).join('')} p={S.ease('29.17s', 24)} c={C.red} w={4} /> : null}
          {S.on('31.81s') ? <Draw d={[1, 2, 3, 4, 5].map((o, i) => `${i ? 'L' : 'M'}${topV(o)[0]},${topV(o)[1]}`).join('')} p={S.ease('31.81s', 24)} c={C.blue} w={4} /> : null}
          {S.on('31.81s', 24) ? (() => { const [a1, a2, b1, b2_] = [topB(2), topB(3), topV(2), topV(3)]; const d1 = [a2[0] - a1[0], a2[1] - a1[1]], d2 = [b2_[0] - b1[0], b2_[1] - b1[1]]; const den = d1[0] * d2[1] - d1[1] * d2[0]; const u = ((b1[0] - a1[0]) * d2[1] - (b1[1] - a1[1]) * d2[0]) / den; return <circle cx={a1[0] + u * d1[0]} cy={a1[1] + u * d1[1]} r={9} fill={C.text} opacity={S.lin('31.81s', 8, 24)} />; })() : null}
        </g> : null}
      </Svg>
      {qs.map((q, i) => <React.Fragment key={i}>
        <Lbl at={q.k} x={120} y={420 + i * 90} s={36} c={C.text} w={700}>{q.t}</Lbl>
        <Lbl at={q.ak} x={560} y={420 + i * 90} s={36} c={C.green} w={800}>{q.a}</Lbl>
      </React.Fragment>)}
      <Lbl at="16.53s" d={10} x={p.x} y={p.y + p.h + 70} s={26} c={C.dim}>order</Lbl>
       <Illus x={p.x + p.w - 520} y={p.y + p.h + 70} t="one simulation, 100 samples per order" at="16.53s" d={10} />
      <Lbl at="16.53s" d={10} x={p.x} y={p.y - 60} s={26} c={C.red} w={700}>bias²</Lbl>
      <Lbl at="16.53s" d={10} x={p.x + 110} y={p.y - 60} s={26} c={C.blue} w={700}>variance</Lbl>
      <Lbl at="16.53s" d={10} x={p.x + 260} y={p.y - 60} s={26} c={C.text} w={700}>— total</Lbl>
      <Lbl at="29.17s" d={10} x={120} y={720} s={28} c={C.red}>as the order rises, bias falls</Lbl>
      <Lbl at="31.81s" d={10} x={120} y={764} s={28} c={C.blue}>and variance climbs</Lbl>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F19 Underfitting and overfitting
export const F19: React.FC = () => {
  const S = useS();
  const p: Pl = {x: 200, y: 560, w: 1300, h: 370, x0: 0, x1: 1, y0: 0, y1: 2.2};
  const bk = 1 - 0.4 * S.ease('21.76s', 30), vk = 1 - 0.5 * S.ease('27.12s', 30);
  const bias = (c: number) => (0.12 + 1.7 * Math.exp(-3.4 * c)) * bk;
  const vari = (c: number) => (0.06 + 0.07 * Math.exp(3.6 * c)) * vk;
  const tot = (c: number) => bias(c) + vari(c);
  let best = 0, bv = 1e9; for (let i = 0; i <= 200; i++) { const c = i / 200; if (tot(c) < bv) { bv = tot(c); best = c; } }
  const sch = S.ease('1.52s', 26);
  const jx = (c: number) => PX(p, c);
  return (
    <>
      <H color={C.red}>Underfitting and overfitting</H>
      <Svg>
        <clipPath id="f19c"><rect x={p.x} y={p.y - 30} width={p.w + 20} height={p.h + 30} /></clipPath>
        <line x1={p.x} y1={p.y + p.h} x2={p.x + p.w + 20} y2={p.y + p.h} stroke={C.dim} strokeWidth={3} opacity={sch} />
        <line x1={p.x} y1={p.y + p.h} x2={p.x} y2={p.y - 20} stroke={C.dim} strokeWidth={3} opacity={sch} />
        <g clipPath="url(#f19c)">
          <Draw d={pathF(p, bias, 0, 1, 120)} p={sch} c={C.red} w={4} />
          <Draw d={pathF(p, vari, 0, 1, 120)} p={sch} c={C.blue} w={4} />
          <Draw d={pathF(p, tot, 0, 1, 120)} p={S.ease('1.52s', 26, 10)} c={C.text} w={5} />
        </g>
        {S.on('17.92s') ? <line x1={jx(best)} y1={p.y - 40} x2={jx(best)} y2={PY(p, tot(best))} stroke={C.green} strokeWidth={2} strokeDasharray="6 7" opacity={S.lin('17.92s', 10)} /> : null}
        {S.on('5.68s') ? <Jacket x={jx(0.05)} y={276} kind="boxy" o={S.lin('5.68s', 12)} /> : null}
        {S.on('11.28s') ? <Jacket x={jx(0.95)} y={276} kind="tight" o={S.lin('11.28s', 12)} keys={S.lin('13.04s', 14)} /> : null}
        {S.on('17.92s') ? <Jacket x={jx(best)} y={276} kind="tailored" o={S.lin('17.92s', 12)} mark={S.ease('17.92s', 16, 12)} /> : null}
      </Svg>
      <Lbl at="1.52s" d={10} x={p.x + p.w - 60} y={p.y + p.h + 14} s={26} c={C.dim}>complexity</Lbl>
      <Lbl at="1.52s" d={16} x={940} y={566} s={28} c={C.red} w={700}>bias²</Lbl>
      <Lbl at="1.52s" d={20} x={1060} y={566} s={28} c={C.blue} w={700}>variance</Lbl>
      <Lbl at="1.52s" d={24} x={1220} y={566} s={28} c={C.text} w={700}>sum</Lbl>
      <Illus x={1620} y={232} at="1.52s" d={10} />
      <Lbl at="5.68s" d={10} x={jx(0.05)} y={500} s={28} c={C.text} w={700} center width={300}>underfits</Lbl>
      <Lbl at="13.04s" d={10} x={jx(0.95) - 60} y={500} s={28} c={C.text} w={700} center width={420}>overfits: it fitted the keys</Lbl>
      {S.on('17.92s') ? <Txt x={jx(best)} y={500} s={28} c={C.green} w={800} center width={300} o={S.lin('17.92s', 10, 10)}>just enough</Txt> : null}
      <Lbl at="21.76s" d={10} x={1540} y={620} s={26} c={C.red}>right assumptions:</Lbl>
      <Lbl at="21.76s" d={10} x={1540} y={654} s={26} c={C.red}>bias down</Lbl>
      <Lbl at="27.12s" d={10} x={1540} y={720} s={26} c={C.blue}>more data:</Lbl>
      <Lbl at="27.12s" d={10} x={1540} y={754} s={26} c={C.blue}>variance down</Lbl>
      <Lbl at="32.48s" x={p.x} y={962} s={28} c={C.dim}>averaging many flexible models also cuts variance</Lbl>
    </>
  );
};
