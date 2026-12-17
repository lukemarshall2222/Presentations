// Chapter 3: faster convergence.
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Fx, Illus, Lbl, Txt, lerp, clamp01, GD_PLAIN, GD_MOM, MOM_ALT, MOM_STEADY, GRADMAG, RATES, BN_RAW, BN_M, BN_S, BN_Z} from './_shared';

// ---------------------------------------------------------------- S0301 Momentum (blur)
// valley E = (x²/16 + 9y²)/2; plot x in [-8, 2], y in [-1.6, 1.6]
const VB = {x: 100, y: 250, w: 1240, h: 640};
const vx = (x: number) => VB.x + ((x + 8) / 10) * VB.w, vy = (y: number) => VB.y + VB.h / 2 - (y / 1.6) * (VB.h / 2);
const trail = (pts: [number, number][], n: number, dx = 0, dy = 0) => pts.slice(0, n + 1).map((p, i) => `${i ? 'L' : 'M'}${(vx(p[0]) - dx).toFixed(1)},${(vy(p[1]) - dy).toFixed(1)}`).join('');
export const S0301: React.FC = () => {
  const S = useS();
  const nP = S.on('valley', 20) ? Math.min(16, Math.floor((S.f - S.at('valley', 20)) / 12)) : -1;
  const nM = S.on('momentum', 20) ? Math.min(16, Math.floor((S.f - S.at('momentum', 20)) / 16)) : -1;
  const r = 14 * S.ease('momentum', 160, 40);
  const last = (pts: [number, number][], n: number) => pts[Math.max(0, n)];
  return (
    <>
      <H color={C.amber}>Momentum</H>
      <Svg>
        <defs><clipPath id="vclip"><rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} /></clipPath></defs>
        <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} rx={14} fill={C.panel} stroke={C.line} strokeWidth={2} />
        <g clipPath="url(#vclip)" opacity={S.lin('valley', 14)}>
          {[0.1, 0.5, 1.5, 3, 5, 7.5].map(c => <ellipse key={c} cx={vx(0)} cy={vy(0)} rx={(Math.sqrt(32 * c) / 10) * VB.w} ry={(Math.sqrt((2 * c) / 9) / 1.6) * (VB.h / 2)} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={2} />)}
          <circle cx={vx(0)} cy={vy(0)} r={8} fill={C.green} />
        </g>
        {S.on('momentum', 20) ? <g>
          <path d={trail(GD_MOM, nM)} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" />
          {GD_MOM.slice(0, nM + 1).map((p, i) => <circle key={i} cx={vx(p[0])} cy={vy(p[1])} r={6} fill={C.gold} />)}
        </g> : null}
      </Svg>
      {nP >= 0 ? <Fx x={VB.x} y={VB.y} w={VB.w} h={VB.h} effects={[blur({radius: r, horizontal: true, vertical: false, disabled: r < 0.2})]}>
        <svg width={VB.w} height={VB.h} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={trail(GD_PLAIN, nP, VB.x, VB.y)} fill="none" stroke={C.red} strokeWidth={4} strokeLinejoin="round" />
          {GD_PLAIN.slice(0, nP + 1).map((p, i) => <circle key={i} cx={vx(p[0]) - VB.x} cy={vy(p[1]) - VB.y} r={5} fill={C.red} />)}
        </svg>
      </Fx> : null}
      <Lbl at="valley" d={20} x={VB.x + 20} y={VB.y + 16} c={C.red} s={24}>plain gradient descent: zigzags wall to wall</Lbl>
      <Lbl at="momentum" d={20} x={VB.x + 20} y={VB.y + VB.h - 50} c={C.gold} s={24}>with momentum: the zigzag averages out</Lbl>
      <Lbl at="valley" d={20} x={vx(0) - 50} y={vy(0) + 18} c={C.green} s={20}>minimum</Lbl>
      {nP >= 16 ? <Txt x={1390} y={260} c={C.red} s={22} mono>{`plain, 16 steps:    x = ${last(GD_PLAIN, nP)[0].toFixed(2)}`}</Txt> : null}
      {nM >= 16 ? <Txt x={1390} y={296} c={C.gold} s={22} mono>{`momentum, 16 steps: x = ${last(GD_MOM, nM)[0].toFixed(2)}`}</Txt> : null}
      <In at="momentum" d={6} x={1390} y={400}><T s={26} mono c={C.text} style={{whiteSpace: 'nowrap'}}>s_t = α·s_(t−1) + (1−α)·∂E/∂w</T></In>
      <In at="momentum" d={14} x={1390} y={450}><T s={26} mono c={C.text}>w ← w − η·s_t</T></In>
      <In at="momentum" d={22} x={1390} y={520}><Chip color={C.gold} size={26} mono>α = 0.9</Chip></In>
      <In at="memory" x={1390} y={640}><Chip color={C.violet} size={26}>memory: one extra number per weight</Chip></In>
      <Lbl at="valley" d={20} x={1390} y={760} c={C.dim} s={20}>valley E = (x²/16 + 9y²)/2
      </Lbl><Lbl at="valley" d={20} x={1390} y={790} c={C.dim} s={20}>η 0.2 plain, 0.6 with momentum</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Pause: the zigzag
const ARR = (x: number, y: number, up: boolean, c: string) => <g><line x1={x} y1={up ? y + 40 : y - 40} x2={x} y2={up ? y - 40 : y + 40} stroke={c} strokeWidth={6} /><path d={up ? `M${x - 14},${y - 24} L${x},${y - 46} L${x + 14},${y - 24}` : `M${x - 14},${y + 24} L${x},${y + 46} L${x + 14},${y + 24}`} fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" /></g>;
export const S0302: React.FC = () => {
  const S = useS();
  const k = S.on('a', 10) ? Math.min(3, Math.floor((S.f - S.at('a', 10)) / 18)) : -1;
  const bx = 1080, sc = 900;
  const Row: React.FC<{y: number; g: number[]; v: number[]; c: string; lbl: string}> = ({y, g, v, c, lbl}) => (
    <>
      <Svg>
        {g.map((d, i) => <g key={i}>{ARR(320 + i * 140, y, d > 0, i <= k ? c : rgba(c, 0.55))}<text x={320 + i * 140} y={y + 90} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{d > 0 ? '+1' : '−1'}</text></g>)}
        <rect x={bx - 260} y={y - 30} width={620} height={60} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={2} />
        <line x1={bx} y1={y - 44} x2={bx} y2={y + 44} stroke={C.dim} strokeWidth={2} />
        {k >= 0 ? <rect x={Math.min(bx, bx + v[k] * sc)} y={y - 24} width={Math.abs(v[k] * sc)} height={48} rx={6} fill={c} /> : null}
      </Svg>
      <Lbl x={140} y={y - 20} c={c} s={24}>{lbl}</Lbl>
      {k >= 0 ? <Txt x={bx - 260} y={y + 46} c={c} s={28} mono>{v.slice(0, k + 1).map(x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(3).replace(/0+$/, '').replace(/\.$/, '')).join(', ')}</Txt> : null}
    </>
  );
  return (
    <>
      <H color={C.amber}>Pause: the zigzag</H>
      <Lbl at="q" x={140} y={250} c={C.text} s={30}>Momentum 0.9. Gradients +1, −1, +1, −1.</Lbl>
      <Lbl at="q" d={6} x={140} y={296} c={C.gold} s={30}>Roughly how big is the running average after four steps?</Lbl>
      <Row y={500} g={[1, -1, 1, -1]} v={MOM_ALT} c={C.red} lbl="zigzag" />
      <Row y={760} g={[1, 1, 1, 1]} v={MOM_STEADY} c={C.teal} lbl="steady" />
      <Lbl at="q" d={10} x={bx - 260} y={400} c={C.dim} s={22}>running average s (0 at the line)</Lbl>
      <Lbl at="a" d={70} x={140} y={920} c={C.text} s={28}>zigzag ≈ −0.02: nearly nothing. steady: 0.34. The consistent direction builds up.</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0303 Adaptive learning rates
const ERR = [1, 0.8, 0.66, 0.56, 0.49, 0.44, 0.47, 0.4, 0.36, 0.33, 0.31, 0.3];
const LR = ERR.reduce<number[]>((a, e, i) => (i === 0 ? [1] : [...a, a[i - 1] * (e < ERR[i - 1] ? 1.1 : 0.5)]), []);
export const S0303: React.FC = () => {
  const S = useS();
  const n = S.on('old', 10) ? Math.min(11, Math.floor((S.f - S.at('old', 10)) / 18)) : 0;
  const ex = (i: number) => 160 + i * 60, ey = (e: number) => 560 - e * 280;
  const per = S.ease('per', 50, 10);
  const rmax = Math.max(...RATES);
  return (
    <>
      <H color={C.amber}>Adaptive learning rates</H>
      <Svg>
        <line x1={140} y1={560} x2={830} y2={560} stroke={C.dim} strokeWidth={2} />
        <line x1={140} y1={560} x2={140} y2={250} stroke={C.dim} strokeWidth={2} />
        <path d={ERR.slice(0, n + 1).map((e, i) => `${i ? 'L' : 'M'}${ex(i)},${ey(e)}`).join('')} fill="none" stroke={C.slate} strokeWidth={4} />
        {ERR.slice(0, n + 1).map((e, i) => <circle key={i} cx={ex(i)} cy={ey(e)} r={6} fill={i > 0 && e > ERR[i - 1] ? C.red : C.slate} />)}
        {LR.slice(0, n + 1).map((l, i) => <rect key={i} x={ex(i) - 18} y={760 - l * 110} width={36} height={l * 110} rx={4} fill={i > 0 && LR[i] < LR[i - 1] ? C.red : C.gold} />)}
        <line x1={140} y1={760} x2={830} y2={760} stroke={C.dim} strokeWidth={2} />
        {/* one rate per weight */}
        {S.on('per') ? GRADMAG.map((g, i) => {
          const cx = 1080 + (i % 4) * 190, cy = 370 + Math.floor(i / 4) * 170, side = lerp(70, 140 * Math.sqrt(RATES[i] / rmax), per);
          return <g key={i} opacity={S.lin('per', 12)}>
            <rect x={cx - side / 2} y={cy - side / 2} width={side} height={side} rx={6} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={2.5} />
            <rect x={cx - 70} y={cy + 76} width={(g / 2.05) * 140} height={8} fill={C.red} />
          </g>;
        }) : null}
      </Svg>
      <Lbl at="old" d={6} x={160} y={220} c={C.slate} s={22}>training error</Lbl>
      <Lbl at="old" d={6} x={160} y={772} c={C.gold} s={22}>learning rate: × 1.1 while falling, × 0.5 on a rise</Lbl>
      <Illus x={600} y={220} />
      <Lbl at="per" d={10} x={1000} y={226} c={C.teal} s={22}>square = that weight's rate</Lbl>
      <Lbl at="per" d={14} x={1300} y={226} c={C.red} s={22}>bar = its recent gradient size</Lbl>
      {['AdaGrad|÷ √(sum of past g²)', 'RMSProp|÷ √(running average of g²)', 'Adam|+ momentum, bias-corrected'].map((t, i) => { const [a, b] = t.split('|'); return (
        <In key={i} at="names" d={i * 50} x={140 + i * 560} y={840}><div style={{width: 520, padding: '18px 22px', borderRadius: 14, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12), color: C.text}}><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.violet}}>{a}</div><div style={{fontFamily: MONO, fontSize: 24, color: C.text, marginTop: 6}}>{b}</div></div></In>
      ); })}
    </>
  );
};

// ---------------------------------------------------------------- S0304 Batch normalization (shadowsHighlights)
const HX = {x0: 160, x1: 1160, lo: -4, hi: 6};
const hx = (v: number) => HX.x0 + ((v - HX.lo) / (HX.hi - HX.lo)) * (HX.x1 - HX.x0);
const GAMMA = 1.5, BETA = 0.5;
export const S0304: React.FC = () => {
  const S = useS();
  const p = S.ease('norm', 50, 15), pg = S.ease('norm', 30, 150), pb = S.ease('norm', 30, 220);
  const vals = BN_RAW.map((v, i) => { const z = lerp(v, BN_Z[i], p); return z * lerp(1, GAMMA, pg) + BETA * pb; });
  const nb = 40, counts = new Array(nb).fill(0);
  vals.forEach(v => { const k = Math.floor(((v - HX.lo) / (HX.hi - HX.lo)) * nb); if (k >= 0 && k < nb) counts[k]++; });
  const cmax = 16, bw = (HX.x1 - HX.x0) / nb;
  const sh = S.ease('norm', 40, 10);
  const jump = Math.sin((S.f - S.at('shift')) / 9) * 0.9;
  const bell = (x0: number, y0: number, m: number) => Array.from({length: 41}, (_, i) => { const u = -3 + i * 0.15; return `${i ? 'L' : 'M'}${x0 + 140 + (u + m) * 40},${y0 - Math.exp(-u * u / 0.5) * 80}`; }).join('');
  return (
    <>
      <H color={C.amber}>Batch normalization</H>
      <Svg>
        <line x1={HX.x0} y1={600} x2={HX.x1} y2={600} stroke={C.dim} strokeWidth={2} />
        {[-4, -2, 0, 2, 4, 6].map(t => <g key={t}><line x1={hx(t)} y1={600} x2={hx(t)} y2={612} stroke={C.dim} strokeWidth={2} /><text x={hx(t)} y={640} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={20}>{t}</text></g>)}
        <rect x={hx(-2)} y={300} width={hx(2) - hx(-2)} height={300} fill={rgba(C.teal, 0.07)} />
        {counts.map((c, i) => <rect key={i} x={HX.x0 + i * bw + 1} y={600 - (c / cmax) * 280} width={bw - 2} height={(c / cmax) * 280} fill={rgba(C.blue, 0.85)} opacity={S.lin('hist', 14)} />)}
        <line x1={hx(BN_M)} y1={300} x2={hx(BN_M)} y2={600} stroke={C.red} strokeWidth={2} strokeDasharray="6 6" opacity={1 - p} />
      </Svg>
      <Lbl at="hist" d={8} x={hx(BN_M) - 230} y={262} c={C.red} s={22}>{`one unit's sums: mean ${BN_M.toFixed(2)}, spread ${BN_S.toFixed(2)}`}</Lbl>
      <Lbl at="hist" d={8} x={hx(-2) + 10} y={310} c={C.teal} s={20}>the activation's useful range</Lbl>
      {/* the strip: each sum through tanh, as a shade of grey */}
      <Fx x={HX.x0} y={680} w={HX.x1 - HX.x0} h={70} effects={[shadowsHighlights({shadows: 0.35 * sh, highlights: -0.9 * sh, disabled: sh < 0.01})]}>
        <div style={{position: 'absolute', inset: 0, background: '#05070f'}} />
        <svg width={HX.x1 - HX.x0} height={70} style={{position: 'absolute', left: 0, top: 0}}>
          {[...vals].sort((a, b) => a - b).map((v, i) => { const g = Math.round(255 * (0.5 + 0.5 * Math.tanh(v))); return <rect key={i} x={(i * (HX.x1 - HX.x0)) / vals.length} y={0} width={(HX.x1 - HX.x0) / vals.length + 1} height={70} fill={`rgb(${g},${g},${g})`} />; })}
        </svg>
      </Fx>
      <Lbl at="hist" d={10} x={HX.x0} y={762} c={C.dim} s={20}>the 64 sums through tanh, sorted: crushed near 1 until normalized</Lbl>
      <In at="norm" d={10} x={1260} y={270}><T s={30} mono c={C.text}>ã = (a − m) / s</T></In>
      <Lbl at="norm" d={16} x={1260} y={320} c={C.dim} s={20}>m, s: this minibatch's mean and spread</Lbl>
      <In at="norm" d={150} x={1260} y={380}><T s={30} mono c={C.gold}>â = γ·ã + β</T></In>
      <Lbl at="norm" d={156} x={1260} y={430} c={C.dim} s={20}>{`learned scale γ (here ${GAMMA}), shift β (here ${BETA})`}</Lbl>
      <In at="norm" d={260} x={1260} y={480}><Chip color={C.slate} size={22}>no bias needed: β does its job</Chip></In>
      {/* shifting ground */}
      {S.on('shift') ? <Svg>
        {[0, 1].map(j => { const x0 = 1260 + j * 300, y0 = 760; return <g key={j} opacity={S.lin('shift', 14, j * 20)}>
          <rect x={x0} y={y0 - 140} width={280} height={240} rx={12} fill={C.panel} stroke={C.line} strokeWidth={2} />
          {[0, 1, 2].map(l => <rect key={l} x={x0 + 20} y={y0 + 60 - l * 26} width={60} height={14} rx={4} fill={l === 0 ? C.red : C.slate} opacity={l === 0 ? 0.5 + 0.5 * Math.abs(jump) : 1} />)}
          <path d={bell(x0, y0 + 40, j === 0 ? jump * 1.4 : 0)} fill="none" stroke={j === 0 ? C.red : C.teal} strokeWidth={4} />
          <line x1={x0 + 140} y1={y0 - 50} x2={x0 + 140} y2={y0 + 44} stroke={C.dim} strokeWidth={1.5} strokeDasharray="4 5" />
        </g>; })}
      </Svg> : null}
      <Lbl at="shift" d={4} x={1270} y={630} c={C.red} s={20}>without</Lbl>
      <Lbl at="shift" d={24} x={1570} y={630} c={C.teal} s={20}>with batch norm</Lbl>
      <Lbl at="shift" d={40} x={1270} y={880} c={C.text} s={22}>layer 2's input when layer 1 changes: covariate shift</Lbl>
    </>
  );
};
