// Chapter 2: training many layers.
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Fx, Lbl, Txt, sig, relu, RELU_SUMS, FAN10, FAN1000, FAN1000S, FAN_SD, VANISH} from './_shared';
const DEAD = RELU_SUMS.findIndex(a => a < -0.3);

// ---------------------------------------------------------------- S0201 ReLU (grayscale)
const AX = {x0: 160, x1: 900, y0: 760, yh: 170};
const ax = (a: number) => AX.x0 + ((a + 5) / 10) * (AX.x1 - AX.x0), ay = (v: number) => AX.y0 - v * AX.yh;
const curve = (f: (a: number) => number, lo = -5, hi = 5) => Array.from({length: 101}, (_, i) => { const a = lo + ((hi - lo) * i) / 100; return `${i ? 'L' : 'M'}${ax(a).toFixed(1)},${ay(Math.min(2.6, f(a))).toFixed(1)}`; }).join('');
export const S0201: React.FC = () => {
  const S = useS();
  const leaky = S.ease('leaky', 24);
  const deadG = S.on('dead') ? S.lin('dead', 14) * (1 - leaky) : 0;
  const step = S.on('dead') ? Math.floor((S.f - S.at('dead')) / 8) : 0;
  return (
    <>
      <H color={C.amber}>ReLU</H>
      <Svg>
        <line x1={AX.x0} y1={AX.y0} x2={AX.x1} y2={AX.y0} stroke={C.dim} strokeWidth={2} />
        <line x1={ax(0)} y1={AX.y0 + 160} x2={ax(0)} y2={AX.y0 - 460} stroke={C.dim} strokeWidth={2} />
        <rect x={AX.x0} y={AX.y0 - 460} width={ax(-2.5) - AX.x0} height={620} fill={rgba(C.red, 0.07)} />
        <rect x={ax(2.5)} y={AX.y0 - 460} width={AX.x1 - ax(2.5)} height={620} fill={rgba(C.red, 0.07)} opacity={S.lin('curves', 12)} />
        <path d={`M${ax(0)},${ay(0)} L${ax(2.6)},${ay(2.6)} L${ax(2.6)},${ay(0)} Z`} fill={rgba(C.teal, 0.16)} opacity={S.lin('curves', 12, 16)} />
        <path d={curve(sig)} fill="none" stroke={C.slate} strokeWidth={4} opacity={S.lin('curves', 12)} />
        <path d={curve(Math.tanh)} fill="none" stroke={C.violet} strokeWidth={4} opacity={S.lin('curves', 12, 8)} />
        <path d={curve(a => (a > 0 ? a : 0.08 * a * leaky))} fill="none" stroke={C.teal} strokeWidth={5} opacity={S.lin('curves', 12, 16)} />
      </Svg>
      <Lbl at="curves" d={4} x={AX.x0} y={AX.y0 + 170} c={C.red} s={22}>saturated: slope ≈ 0</Lbl>
      <Lbl at="curves" d={8} x={ax(3)} y={ay(1.05) - 40} c={C.slate} s={22}>sigmoid</Lbl>
      <Lbl at="curves" d={12} x={ax(3)} y={ay(-1) - 10} c={C.violet} s={22}>tanh</Lbl>
      <Lbl at="curves" d={20} x={AX.x0 + 20} y={ay(2.4) - 14} c={C.teal} s={22}>ReLU: max(0, a), slope 1</Lbl>
      {/* twelve ReLU units for one input */}
      {S.on('sparse') ? <div style={{position: 'absolute', left: 1080, top: 320, display: 'grid', gridTemplateColumns: 'repeat(4, 150px)', gap: 18, opacity: S.lin('sparse', 12)}}>
        {RELU_SUMS.map((a, i) => { const isDead = i === DEAD; const v = relu(a); const g = isDead ? deadG : 0;
          const cell = <div style={{width: 150, height: 110, borderRadius: 14, background: v > 0 ? rgba(C.teal, 0.25) : C.panel2, border: `2px solid ${v > 0 ? C.teal : C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text, opacity: v > 0 || isDead ? 1 : 0.5}}>
            <div style={{fontFamily: MONO, fontSize: 30, color: v > 0 ? C.teal : C.dim}}>{v.toFixed(2)}</div>
            <div style={{fontFamily: FONT, fontSize: 18, color: C.dim}}>{`sum ${a.toFixed(2)}`}</div>
          </div>;
          return isDead && S.on('dead') ? <div key={i} style={{position: 'relative', width: 150, height: 110}}><Fx w={150} h={110} effects={[grayscale({amount: g})]}><div style={{position: 'absolute', inset: 0, background: C.bg}}><div style={{width: 150, height: 110, borderRadius: 14, background: leaky > 0.5 ? rgba(C.amber, 0.35) : rgba(C.red, 0.35), border: `3px solid ${C.red}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>{leaky > 0.5 ? 'slope 0.01' : 'slope 0'}</div><div style={{fontFamily: FONT, fontSize: 18, color: C.text}}>{`step ${step}`}</div></div></div></Fx></div> : <div key={i}>{cell}</div>;
        })}
      </div> : null}
      <Lbl at="sparse" d={10} x={1080} y={800} c={C.dim} s={24}>sparse: many units exactly 0 (illustration)</Lbl>
      <Lbl at="dead" d={10} x={1080} y={850} c={C.red} s={24}>a dead unit: sum below 0, slope 0, no learning</Lbl>
      <Lbl at="leaky" d={10} x={1080} y={900} c={C.amber} s={24}>leaky ReLU: slope 0.01 below zero</Lbl>
      <Lbl at="leaky" d={16} x={AX.x0 + 10} y={ay(-0.75)} c={C.amber} s={20}>slope 0.01 (drawn steeper)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Initialization
const hist = (v: number[], lo: number, hi: number, n = 30) => { const c = new Array(n).fill(0); v.forEach(x => { const k = Math.floor(((x - lo) / (hi - lo)) * n); if (k >= 0 && k < n) c[k]++; }); return c; };
const Hist: React.FC<{x: number; y: number; w: number; h: number; v: number[]; c: string; lo?: number; hi?: number}> = ({x, y, w, h, v, c, lo = -30, hi = 30}) => {
  const counts = hist(v, lo, hi), mx = Math.max(...counts);
  return <g>{counts.map((k, i) => <rect key={i} x={x + (i * w) / counts.length} y={y - (k / mx) * h} width={w / counts.length - 2} height={(k / mx) * h} fill={c} />)}<line x1={x} y1={y} x2={x + w} y2={y} stroke={C.dim} strokeWidth={2} /></g>;
};
export const S0202: React.FC = () => {
  const S = useS();
  const z0 = 160, z1 = 860, zx = (a: number) => z0 + ((a + 30) / 60) * (z1 - z0);
  const scaled = S.on('fanin', 90);
  return (
    <>
      <H color={C.amber}>Initialization</H>
      <Svg>
        <rect x={zx(-5)} y={290} width={zx(5) - zx(-5)} height={560} fill={rgba(C.teal, 0.1)} opacity={S.lin('zone', 12)} />
        {S.on('fanin') ? <g>
          <Hist x={z0} y={600} w={z1 - z0} h={180} v={FAN10} c={rgba(C.teal, 0.8)} />
          <Hist x={z0} y={850} w={z1 - z0} h={180} v={scaled ? FAN1000S : FAN1000} c={scaled ? rgba(C.teal, 0.8) : rgba(C.red, 0.75)} />
        </g> : null}
        <path d={Array.from({length: 241}, (_, i) => { const a = -30 + i * 0.25; return `${i ? 'L' : 'M'}${zx(a)},${400 - sig(a) * 90}`; }).join('')} stroke={C.slate} strokeWidth={4} fill="none" opacity={S.lin('zone', 12)} />
      </Svg>
      <Lbl at="zone" d={6} x={zx(-5)} y={258} c={C.teal} s={22}>live zone: −5 to 5</Lbl>
      <Lbl at="zone" d={6} x={z0} y={420} c={C.slate} s={20}>sigmoid of the sum (−30 to 30)</Lbl>
      <Lbl at="fanin" d={6} x={z1 + 30} y={500} c={C.text} s={24}>{`10 inputs: spread ${FAN_SD[0].toFixed(1)}`}</Lbl>
      <Lbl at="fanin" d={10} x={z1 + 30} y={750} c={scaled ? C.teal : C.red} s={24}>{scaled ? `1,000 inputs, range scaled: ${FAN_SD[2].toFixed(1)}` : `1,000 inputs, same range: ${FAN_SD[1].toFixed(1)}`}</Lbl>
      <Lbl at="fanin" d={20} x={z1 + 30} y={800} c={C.dim} s={22}>weighted sums at the start (computed, 300 draws)</Lbl>
      <In at="relu" x={z1 + 30} y={900}><Chip color={C.teal} size={24}>ReLU: a small positive bias keeps sums above 0</Chip></In>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Backpropagation, any depth
const BL = [4, 5, 5, 3], BX = (l: number) => 300 + l * 380, BY = (l: number, i: number) => 600 + (i - (BL[l] - 1) / 2) * 110;
export const S0203: React.FC = () => {
  const S = useS();
  const fwd = S.on('forward') ? Math.min(3, Math.floor((S.f - S.at('forward', 10)) / 30)) : -1;
  const bwd = S.on('backward') ? Math.min(3, Math.floor((S.f - S.at('backward', 10)) / 30)) : -1;
  const hu: [number, number] = [2, 2];
  return (
    <>
      <H color={C.amber}>Backpropagation, any depth</H>
      <Svg>
        {BL.slice(1).map((n, l) => Array.from({length: BL[l]}, (_, i) => Array.from({length: n}, (_, j) => {
          const fin = l + 1 === hu[0] && j === hu[1] && S.on('forward', 20), fout = l === hu[0] && i === hu[1] && S.on('backward', 20);
          const ring = S.on('update') && l === 1 && i === 1 && j === 2;
          return <line key={`${l}_${i}_${j}`} x1={BX(l)} y1={BY(l, i)} x2={BX(l + 1)} y2={BY(l + 1, j)} stroke={ring ? C.gold : fin ? C.teal : fout ? C.red : rgba(C.slate, 0.3)} strokeWidth={ring ? 6 : fin || fout ? 3 : 1.5} />;
        })))}
        {BL.map((n, l) => Array.from({length: n}, (_, i) => {
          const f = fwd >= l, b = bwd >= 3 - l;
          return <circle key={`${l}_${i}`} cx={BX(l)} cy={BY(l, i)} r={20} fill={b ? rgba(C.red, 0.55) : f ? rgba(C.teal, 0.55) : C.panel2} stroke={b ? C.red : f ? C.teal : C.slate} strokeWidth={3} />;
        }))}
      </Svg>
      <Lbl at="forward" d={30} x={BX(2) - 60} y={BY(2, 2) - 70} c={C.teal} s={22}>Σ over the fan-in</Lbl>
      <Lbl at="backward" d={30} x={BX(2) - 60} y={BY(2, 2) + 34} c={C.red} s={22}>Σ over the fan-out</Lbl>
      <In at="update" d={10} x={600} y={900}><T s={32} w={700} mono c={C.gold}>Δw = η · e · f′ · input</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0204 Pause: how much survives?
export const S0204: React.FC = () => {
  const S = useS();
  const k = S.on('a') ? Math.max(0, Math.min(10, Math.floor((S.f - S.at('a', 10)) / 10))) : 0;
  const x0 = 180, step = 140;
  return (
    <>
      <H color={C.amber}>Pause: how much survives?</H>
      <Lbl at="q" x={180} y={280} c={C.text} s={30}>A sigmoid's slope is at most 0.25.</Lbl>
      <Lbl at="q" d={6} x={180} y={326} c={C.gold} s={30}>Back through ten layers: what fraction survives?</Lbl>
      <Svg>
        {Array.from({length: 10}, (_, i) => <g key={i}>
          <rect x={x0 + i * step} y={520} width={90} height={200} rx={12} fill={C.panel2} stroke={C.slate} strokeWidth={2} />
          <path d={Array.from({length: 21}, (_, j) => { const a = -4 + j * 0.4; return `${j ? 'L' : 'M'}${x0 + i * step + 8 + j * 3.7},${700 - sig(a) * 60}`; }).join('')} fill="none" stroke={C.slate} strokeWidth={2.5} />
          <text x={x0 + i * step + 45} y={560} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={20}>0.25</text>
        </g>)}
        {S.on('a') ? Array.from({length: k + 1}, (_, j) => { const x = x0 + (9 - j) * step + 45, h = Math.max(2, 180 * VANISH[j]); return <rect key={j} x={x - 14} y={900 - h} width={28} height={h} fill={C.red} />; }) : null}
        {S.on('relu') ? Array.from({length: 10}, (_, j) => <rect key={'r' + j} x={x0 + (9 - j) * step + 45 - 14 + 36} y={900 - 180 * S.lin('relu', 10, j * 3)} width={14} height={180 * S.lin('relu', 10, j * 3)} fill={C.teal} />) : null}
      </Svg>
      {S.on('a') ? <Txt x={180} y={930} c={C.red} s={30} mono>{k < 10 ? `0.25^${k} = ${VANISH[k].toFixed(k > 5 ? 6 : 4)}` : '0.25^10 ≈ 0.000001'}</Txt> : null}
      <Lbl at="a" d={110} x={760} y={930} c={C.red} s={28}>about one millionth: vanishing</Lbl>
      <Lbl at="relu" d={20} x={1300} y={930} c={C.teal} s={26}>ReLU: slope 1, passes through</Lbl>
      <Lbl at="q" d={20} x={x0 + 9 * step + 8} y={480} c={C.dim} s={20}>output</Lbl>
      <Lbl at="q" d={20} x={x0} y={480} c={C.dim} s={20}>first layer</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};
