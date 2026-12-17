// Scenes for section 1: The structure
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Pipe, Water, Valve, Chamber, Tap, Konst, Reducer, XorSq, XorLabels, sq, Lb, Tx, Badge, Panel, Pt, trim, cl01, lerp, sig, tex, Mx, px, py, Pl, fpath, Axes, ip} from '../motifs';

// ---------------------------------------------------------------- F03 · S1.1 The multilayer perceptron
const IN3: {p: Pt; l: string}[] = [{p: [220, 340], l: 'x₁'}, {p: [220, 460], l: 'x_j'}, {p: [220, 580], l: 'x_d'}];
const K3: Pt = [220, 690];
const HID3: {p: Pt; l: string}[] = [{p: [640, 360], l: 'z₁'}, {p: [640, 480], l: 'z_h'}, {p: [640, 600], l: 'z_H'}];
const OUT3: {p: Pt; l: string}[] = [{p: [1060, 360], l: 'y₁'}, {p: [1060, 480], l: 'y_i'}, {p: [1060, 600], l: 'y_K'}];
const Z0: Pt = [640, 250];

export const F03: React.FC = () => {
  const S = useS();
  const inO = S.lin('2.00s', 12), kO = S.lin('5.76s', 12), hO = S.lin('7.84s', 12), oO = S.lin('10.08s', 12);
  const b1 = S.ease('7.84s', 22), b2 = S.ease('10.08s', 22);
  const gold2 = S.lin('s2', 14);
  const cut = S.lin('s1', 14) * (1 - S.lin('s2', 14, 10));
  const wall = S.ease('48.16s', 14);
  const z0 = S.lin('34.60s', 12);
  const srcs: Pt[] = [...IN3.map(i => i.p), K3];
  return (
    <>
      <H color={C.violet}>The multilayer perceptron</H>
      <Svg>
        {srcs.map((s, i) => HID3.map((h, j) => {
          const [a, b] = trim(s, h.p, 28, 34);
          return <g key={`${i}${j}`} opacity={i === 3 ? kO : 1}><Pipe a={a} b={b} p={b1} w={12} /><Valve a={a} b={b} t={0.7} r={8} o={b1 > 0.9 ? 1 : 0} open={0.8} /></g>;
        }))}
        {HID3.map((h, i) => OUT3.map((o, j) => {
          const [a, b] = trim(h.p, o.p, 34, 34);
          return <g key={`o${i}${j}`}><Pipe a={a} b={b} p={b2} w={12} tint={gold2 > 0 ? `rgba(255,191,94,${0.35 + 0.65 * gold2})` : undefined} /><Valve a={a} b={b} t={0.7} r={8} o={b2 > 0.9 ? 1 : 0} open={0.8} /></g>;
        }))}
        {z0 > 0 ? (() => { const [a, b] = trim(Z0, OUT3[1].p, 28, 34); return <g opacity={z0}><Pipe a={a} b={b} w={12} tint={C.gold} /><Valve a={a} b={b} t={0.55} r={11} open={0.8} /></g>; })() : null}
        {IN3.map((i, k) => <Tap key={k} x={i.p[0]} y={i.p[1]} o={inO} />)}
        <Konst x={K3[0]} y={K3[1]} o={kO} />
        {HID3.map((h, k) => <Chamber key={k} x={h.p[0]} y={h.p[1]} r={34} o={hO} ring={k === 1 && cut > 0 ? rgba(C.cyan, cut) : undefined} />)}
        {OUT3.map((h, k) => <Chamber key={k} x={h.p[0]} y={h.p[1]} r={34} o={oO} />)}
        {z0 > 0 ? <Konst x={Z0[0]} y={Z0[1]} o={z0} s={26} /> : null}
        {/* cutaway of z_h: three pipes, valves, a manifold (the sum), a reducer (the squash) */}
        {cut > 0 ? <g opacity={cut}>
          <line x1={640} y1={523} x2={600} y2={770} stroke={rgba(C.cyan, 0.6)} strokeWidth={3} strokeDasharray="8 8" />
          <rect x={100} y={770} width={1120} height={230} rx={18} fill={rgba(C.panel, 0.9)} stroke={rgba(C.cyan, 0.5)} strokeWidth={2} />
          {[835, 900, 965].map((y, k) => <g key={k}><Pipe a={[200, y]} b={[470, y]} w={14} /><Valve a={[200, y]} b={[470, y]} t={0.25} r={11} open={0.8} o={S.lin('16.80s', 10)} />
            <Water a={[200, y]} b={[470, y]} t0={0} t1={S.ease('16.80s', 16, k * 3)} c={C.cyan} w={8} /></g>)}
          <rect x={470} y={815} width={30} height={170} rx={6} fill={C.bg} stroke={C.pipe} strokeWidth={5} />
          <rect x={476} y={985 - 160 * S.ease('16.80s', 20, 10)} width={18} height={160 * S.ease('16.80s', 20, 10)} fill={rgba(C.cyan, 0.7)} />
          <Pipe a={[500, 900]} b={[690, 900]} w={16} />
          <Water a={[500, 900]} b={[690, 900]} t0={0} t1={S.ease('16.80s', 14, 24)} c={C.cyan} w={10} />
          {S.on('20.88s') ? <g opacity={S.lin('20.88s', 10)}>
            <polygon points="690,870 690,930 790,915 790,885" fill={rgba(C.cyan, 0.2)} stroke={C.cyan} strokeWidth={4} />
            <Pipe a={[790, 900]} b={[880, 900]} w={12} />
            <Water a={[790, 900]} b={[880, 900]} t0={0} t1={S.ease('20.88s', 10, 6)} c={C.cyan} w={7} />
            <rect x={880} y={830} width={36} height={140} rx={8} fill={C.bg} stroke={C.violet} strokeWidth={4} />
            <rect x={886} y={964 - 128 * 0.72 * S.ease('20.88s', 16, 10)} width={24} height={128 * 0.72 * S.ease('20.88s', 16, 10)} fill={rgba(C.violet, 0.8)} />
          </g> : null}
        </g> : null}
        {/* brackets W and V */}
        {S.on('39.44s') ? <g opacity={S.lin('39.44s', 10)}>
          <path d="M260,728 L260,744 L600,744 L600,728" fill="none" stroke={C.gold} strokeWidth={4} />
          <path d="M680,728 L680,744 L1020,744 L1020,728" fill="none" stroke={C.gold} strokeWidth={4} />
        </g> : null}
        {S.on('37.20s') ? <rect x={170} y={290} width={100} height={440} rx={16} fill="none" stroke={rgba(C.blue, 0.7 * (1 - S.lin('39.44s', 12)))} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('37.20s', 10)} /> : null}
        {wall > 0 ? <g>
          <rect x={570} y={lerp(-300, 300, wall)} width={140} height={350} rx={12} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5, 6].map(k => <line key={k} x1={580} y1={lerp(-300, 300, wall) + 20 + k * 48} x2={700} y2={lerp(-300, 300, wall) + 50 + k * 48} stroke={rgba(C.slate, 0.35)} strokeWidth={3} />)}
        </g> : null}
      </Svg>
      {IN3.map((i, k) => <Tx key={k} x={i.p[0] - 44} y={i.p[1] - 20} a="r" s={34} c={C.blue} mono o={inO} t={i.l} />)}
      <Tx x={K3[0] - 44} y={K3[1] - 18} a="r" s={26} c={C.slate} o={kO}>constant</Tx>
      {HID3.map((h, k) => <Tx key={k} x={h.p[0]} y={h.p[1] - 19} a="c" s={30} w={700} c={C.violet} mono o={hO} t={h.l} />)}
      {OUT3.map((h, k) => <Tx key={k} x={h.p[0] + 48} y={h.p[1] - 20} s={34} w={700} c={C.violet} mono o={oO} t={h.l} />)}
      <Tx x={220} y={235} a="c" s={26} c={C.dim} o={inO * (1 - S.lin('34.60s', 10))}>inputs</Tx>
      <Tx x={640} y={265} a="c" s={26} c={C.dim} o={hO * (1 - S.lin('34.60s', 10))}>hidden units</Tx>
      <Tx x={1060} y={265} a="c" s={26} c={C.dim} o={oO}>outputs</Tx>
      <Tx x={Z0[0] + 40} y={Z0[1] - 20} s={30} c={C.slate} mono o={z0} t="z₀" />
      <Lb x={850} y={300} at="34.60s" d={6} s={30} c={C.gold} mono t="v_i0" />
      {/* cutaway labels */}
      <Lb x={120} y={778} at="s1" d={6} out="s2" od={10} s={24} c={C.cyan} w={700}>INSIDE z<sub style={{fontSize: '0.7em'}}>h</sub></Lb>
      {['x₁', 'x_j', 'x_d'].map((l, k) => <Lb key={l} x={190} y={[835, 900, 965][k] - 18} a="r" at="s1" d={8} out="s2" od={10} s={28} c={C.blue} mono t={l} />)}
      {['w_h1', 'w_hj', 'w_hd'].map((l, k) => <Lb key={l} x={330} y={[835, 900, 965][k] - 32} at="16.80s" out="s2" od={10} s={26} c={C.gold} mono t={l} />)}
      <Lb x={520} y={842} at="16.80s" d={16} out="s2" od={10} s={30} c={C.cyan} mono t="w_hᵀx" />
      <Lb x={740} y={935} a="c" at="20.88s" out="s2" od={10} s={24} c={C.cyan} w={700}>sigmoid</Lb>
      <Lb x={935} y={800} at="20.88s" d={8} out="s2" od={10} s={32} c={C.text} mono t="z_h = sigmoid(w_hᵀx)" />
      <Lb x={935} y={850} at="20.88s" d={14} out="s2" od={10} s={26} c={C.dim} w={500}>a level between 0 and 1</Lb>
      {/* right panel */}
      <Lb x={1230} y={330} at="s2" d={12} s={32} c={C.dim} mono t="z_h = sigmoid(w_hᵀx)" />
      <div style={{position: 'absolute', left: 1230, top: 420, fontFamily: MONO, fontSize: 44, color: C.text, whiteSpace: 'nowrap'}}>
        {([['26.64s', 'y_i = '], ['28.40s', 'Σ_h '], ['29.60s', '⟦g|v_ih⟧ '], ['31.04s', 'z_h'], ['31.84s', ' + ⟦g|v_i0⟧']] as [string, string][]).map(([k, t]) => (
          <span key={k} style={{opacity: S.lin(k, 8)}}>{tex(t)}</span>
        ))}
      </div>
      <Lb x={1230} y={510} at="34.60s" d={8} s={28} c={C.slate} w={500} width={600} lh={1.3}>the hidden layer's own constant unit z<sub style={{fontSize: '0.7em'}}>0</sub> = +1 carries the bias</Lb>
      <Lb x={1230} y={612} at="37.20s" s={28} c={C.blue} w={500} width={600}>inputs only pass values on: taps, no chambers</Lb>
      <Lb x={430} y={758} a="c" at="41.60s" s={40} w={800} c={C.gold}>W</Lb>
      <Lb x={850} y={758} a="c" at="43.60s" s={40} w={800} c={C.gold}>V</Lb>
      <Lb x={430} y={808} a="c" at="41.60s" d={4} s={26} c={C.dim} w={500}>first-layer weights</Lb>
      <Lb x={850} y={808} a="c" at="43.60s" d={4} s={26} c={C.dim} w={500}>second-layer weights</Lb>
      <Lb x={640} y={665} a="c" at="48.16s" d={8} s={30} w={800} c={C.text}>hidden</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F04 · S1.2 Why the middle must bend
const SP: Pl = {x: 150, y: 390, w: 1000, h: 250, x0: -6, x1: 6, y0: 0, y1: 1};
const BAND = {x: 150, y: 690, w: 1000, h: 70};
const DARK = '#20262e';
const sigStops = () => Array.from({length: 13}, (_, i) => { const a = -6 + i; const t = sig(a); return `rgba(${Math.round(lerp(32, 95, t))},${Math.round(lerp(38, 211, t))},${Math.round(lerp(46, 224, t))},1) ${((i / 12) * 100).toFixed(1)}%`; }).join(', ');
export const F04: React.FC = () => {
  const S = useS();
  const A = 1 - S.lin('s2', 12);
  // the brackets move: "y = V(Wx)" -> "y = (VW)x"
  const fs = 84, cw = fs * 0.6;
  const mv = S.ease('12.40s', 22);
  const lift = Math.sin(Math.PI * mv) * 40;
  const posV = lerp(4, 5, mv), posL = lerp(5, 4, mv), posX = lerp(7, 8, mv), posR = lerp(8, 7, mv);
  const fuse = S.lin('12.96s', 12);
  const bx0 = 960, by0 = 530;
  const ch = (p: number, t: string, c: string, dy = 0) => <span style={{position: 'absolute', left: bx0 + p * cw, top: by0 + dy, fontFamily: MONO, fontSize: fs, color: c}}>{t}</span>;
  // sigmoid part
  const fxOn = S.on('21.96s') && !S.on('28.64s');
  const e = lerp(0.002, 0.19, S.ease('21.96s', 40));
  const amt = 1 - S.lin('27.90s', 20);
  const curve = S.ease('21.96s', 34, 4);
  const tang = S.on('28.64s') ? S.ease('28.64s', 72) : -1;
  const ta = lerp(-4, 4, tang);
  const bend = S.ease('39.28s', 16);
  const q1 = {x: 1310, y: 640, s: 220}, q2 = {x: 1610, y: 640, s: 220};
  return (
    <>
      <H color={C.violet}>Why the middle must bend</H>
      {A > 0 ? <div style={{opacity: A}}>
        <Svg>
          {S.on('2.88s') ? <g opacity={S.lin('2.88s', 10)}>
            {[380, 520, 660].map(y => [450, 590].map(h => { const [a, b] = trim([200, y], [480, h], 30, 38); return <Pipe key={`${y}${h}`} a={a} b={b} w={13} />; }))}
            {[450, 590].map(h => [450, 590].map(o => { const [a, b] = trim([480, h], [760, o], 38, 38); return <Pipe key={`o${h}${o}`} a={a} b={b} w={13} />; }))}
            {[380, 520, 660].map(y => <Tap key={y} x={200} y={y} s={1.1} />)}
            {[450, 590].map(h => <Chamber key={h} x={480} y={h} r={38} />)}
            {[450, 590].map(h => <Chamber key={'y' + h} x={760} y={h} r={38} />)}
            {[450, 590].map((h, k) => <Reducer key={'r' + h} x={480} y={h - 38 - 60 * S.ease('3.44s', 18)} o={1 - S.lin('3.44s', 18, 6)} rot={-20 * S.ease('3.44s', 18)} />)}
          </g> : null}
        </Svg>
        <Lb x={340} y={700} a="c" at="6.08s" s={40} w={800} c={C.gold} mono>W</Lb>
        <Lb x={620} y={700} a="c" at="8.48s" s={40} w={800} c={C.gold} mono>V</Lb>
        <Lb x={960} y={300} at="6.08s" s={60} c={C.text} mono t="z = Wx" />
        <Lb x={960} y={390} at="8.48s" s={60} c={C.text} mono t="y = Vz" />
        {S.on('s1') ? <div style={{opacity: S.lin('s1', 10)}}>
          {fuse > 0 ? <div style={{position: 'absolute', left: bx0 + 5 * cw - 4, top: by0 + 6, width: 2 * cw + 8, height: fs * 1.15, borderRadius: 12, background: rgba(C.gold, 0.85 * fuse)}} /> : null}
          {ch(0, 'y', C.text)}{ch(2, '=', C.text)}
          {ch(posV, 'V', fuse > 0.5 ? C.bg : C.text)}{ch(6, 'W', fuse > 0.5 ? C.bg : C.text)}
          {ch(posL, '(', C.gold, -lift)}{ch(posR, ')', C.gold, -lift)}{ch(posX, 'x', C.text)}
        </div> : null}
        <Lb x={960} y={680} at="15.12s" s={44} w={700} c={C.rose}>one matrix: a linear model again</Lb>
      </div> : null}
      {S.on('s2') ? <>
        <Svg>
          <Axes p={SP} o={S.lin('s2', 10)} left={0} />
          <path d={`M${px(SP, -6)},${py(SP, 0)} L${px(SP, 0)},${py(SP, 0)} L${px(SP, 0)},${py(SP, 1)} L${px(SP, 6)},${py(SP, 1)}`} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={3} strokeDasharray="8 8" opacity={S.lin('s2', 10)} />
          {curve > 0 ? <path d={fpath(SP, sig, -6, 6, 200, curve)} fill="none" stroke={C.cyan} strokeWidth={6} /> : null}
          {tang >= 0 && tang < 1 ? (() => { const s = sig(ta) * (1 - sig(ta)); const k = (SP.h / (SP.y1 - SP.y0)) / (SP.w / (SP.x1 - SP.x0)); const dx = 70 / Math.sqrt(1 + (s * k) ** 2); const x0 = px(SP, ta), y0 = py(SP, sig(ta)); return <g><line x1={x0 - dx} y1={y0 + dx * s * k} x2={x0 + dx} y2={y0 - dx * s * k} stroke={C.gold} strokeWidth={5} strokeLinecap="round" /><circle cx={x0} cy={y0} r={8} fill={C.gold} /></g>; })() : null}
        </Svg>
        {/* the band: a hard cut, then (effect) a softening gradient, then the plain sigmoid gradient */}
        {!S.on('21.96s') ? <div style={{position: 'absolute', left: BAND.x, top: BAND.y, width: BAND.w, height: BAND.h, borderRadius: 10, overflow: 'hidden', opacity: S.lin('s2', 10)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: BAND.w / 2, height: BAND.h, background: DARK}} />
          <div style={{position: 'absolute', left: BAND.w / 2, top: 0, width: BAND.w / 2, height: BAND.h, background: C.cyan}} />
        </div> : (
          <Fx x={BAND.x} y={BAND.y} w={BAND.w} h={BAND.h} effects={fxOn ? [linearGradientTint({start: [0.5 - e, 0.5], end: [0.5 + e, 0.5], startColor: DARK, endColor: '#5fd3e0', amount: cl01(amt)})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: `linear-gradient(90deg, ${sigStops()})`, opacity: S.on('28.64s') ? 1 - 0.45 * S.lin('28.64s', 20) : 1}} />
          </Fx>
        )}
        <Lb x={170} y={248} at="21.96s" d={10} s={40} c={C.cyan} mono t="sigmoid(a) = \frac{1}{1 + exp(−a)}" />
        <Tx x={BAND.x + BAND.w / 2} y={BAND.y + BAND.h + 14} a="c" s={26} c={C.dim} o={S.lin('s2', 10)}>weighted sum a</Tx>
        {[-6, 0, 6].map(v => <Tx key={v} x={px(SP, v)} y={py(SP, 0) + 6} a="c" s={24} c={C.dim} mono o={S.lin('s2', 10)}>{v < 0 ? '−6' : String(v)}</Tx>)}
        <Lb x={BAND.x - 14} y={BAND.y + 14} a="r" at="25.12s" s={36} w={700} c={C.text} mono>0</Lb>
        <Lb x={BAND.x + BAND.w + 14} y={BAND.y + 14} at="27.44s" s={36} w={700} c={C.text} mono>1</Lb>
        <Tx x={px(SP, 0) - 14} y={py(SP, 1) - 16} a="r" s={24} c={C.dim} mono o={S.lin('s2', 10)}>1</Tx>
        <Lb x={720} y={560} at="28.64s" d={6} s={28} c={C.gold} w={600}>a slope at every point</Lb>
        {/* tanh */}
        {S.on('32.08s') ? <Svg><g opacity={S.lin('32.08s', 10)}>
          <Axes p={{x: 1330, y: 270, w: 470, h: 220, x0: -4, x1: 4, y0: -1, y1: 1}} base={0} left={0} />
          <path d={fpath({x: 1330, y: 270, w: 470, h: 220, x0: -4, x1: 4, y0: -1, y1: 1}, Math.tanh, -4, 4, 120, S.ease('32.08s', 26))} fill="none" stroke={C.cyan} strokeWidth={5} />
        </g></Svg> : null}
        <Lb x={1330} y={224} at="32.08s" s={30} c={C.cyan} mono t="tanh(a)" />
        <Lb x={1565 - 14} y={256} a="r" at="32.08s" s={24} c={C.dim} mono>1</Lb>
        <Lb x={1565 - 14} y={462} a="r" at="32.08s" s={24} c={C.dim} mono>−1</Lb>
        <Lb x={1330} y={520} at="32.08s" d={10} s={28} c={C.dim} w={500}>the same shape, from −1 to 1</Lb>
        {/* bend */}
        {S.on('39.28s') ? <Svg>
          <g opacity={bend}>
            <XorSq q={q1} pts={false} />
            <polygon points={[sq(q1, 0.5, 0), sq(q1, 1, 0), sq(q1, 1, 0.5)].map(p => p.join(',')).join(' ')} fill={rgba(C.green, 0.25)} />
            <polygon points={[sq(q1, 0, 0.5), sq(q1, 0, 1), sq(q1, 0.5, 1)].map(p => p.join(',')).join(' ')} fill={rgba(C.green, 0.25)} />
            <path d={`M${sq(q1, 0.5, 0).join(',')} Q${sq(q1, 0.78, 0.22).join(',')} ${sq(q1, 1, 0.5).join(',')}`} fill="none" stroke={C.cyan} strokeWidth={5} />
            <path d={`M${sq(q1, 0, 0.5).join(',')} Q${sq(q1, 0.22, 0.78).join(',')} ${sq(q1, 0.5, 1).join(',')}`} fill="none" stroke={C.cyan} strokeWidth={5} />
            <XorSq q={q1} />
            <XorSq q={q2} />
            <line x1={sq(q2, 0, 0.2)[0]} y1={sq(q2, 0, 0.2)[1]} x2={sq(q2, 1, 0.75)[0]} y2={sq(q2, 1, 0.75)[1]} stroke={C.slate} strokeWidth={5} />
          </g>
          {S.on('42.24s') ? <g opacity={S.lin('42.24s', 8)} stroke={C.rose} strokeWidth={8} strokeLinecap="round">
            <line x1={q2.x + 20} y1={q2.y + 20} x2={q2.x + q2.s - 20} y2={q2.y + q2.s - 20} /><line x1={q2.x + q2.s - 20} y1={q2.y + 20} x2={q2.x + 20} y2={q2.y + q2.s - 20} />
          </g> : null}
        </Svg> : null}
        <Lb x={q1.x + q1.s / 2} y={q1.y + q1.s + 14} a="c" at="39.28s" s={26} c={C.cyan} w={600}>bent boundary</Lb>
        <Lb x={q2.x + q2.s / 2} y={q2.y + q2.s + 14} a="c" at="42.24s" s={26} c={C.rose} w={600}>one straight line</Lb>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F05 · S1.3 Pause: without the sigmoids
const QCard: React.FC<{children: React.ReactNode; w?: number; h?: number}> = ({children, w = 1400, h}) => (
  <Panel x={100} y={232} w={w} h={h} c={C.gold} at={0} pad="20px 30px">
    <div style={{fontSize: 24, fontWeight: 700, color: C.gold, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8, fontFamily: FONT}}>your turn</div>
    <div style={{fontSize: 36, fontWeight: 600, color: C.text, lineHeight: 1.3, fontFamily: FONT}}>{children}</div>
  </Panel>
);
export {QCard};
export const F05: React.FC = () => {
  const S = useS();
  const n = S.on('10.72s') ? 2 : S.on('8.84s') ? 9 : S.on('8.40s') ? 5 : 2;
  const nk = S.on('10.72s') ? '10.72s' : S.on('8.84s') ? '8.84s' : S.on('8.40s') ? '8.40s' : '7.84s';
  const pop = S.on('7.84s') ? S.sp(nk, 0) : 1;
  const ys = (k: number, n2: number) => 670 + (k - (n2 - 1) / 2) * Math.min(110, 300 / Math.max(1, n2 - 1));
  const r = n > 5 ? 15 : n > 2 ? 22 : 30;
  const A = 1 - S.lin('s1', 12);
  const ins = [560, 670, 780], outs = [560, 670, 780];
  const unscrew = S.ease('1.64s', 24);
  // coupling device
  const L0 = 300, L1 = 1250, MID = 775, PY = 650, PH = 110;
  const gap = 30 * (1 - S.ease('17.75s', 18, 8));
  const cpl = S.ease('17.75s', 16);
  const neck = S.ease('23.87s', 20);
  const back = S.ease('31.99s', 14);
  return (
    <>
      <H color={C.gold}>Pause: without the sigmoids</H>
      <QCard>Take the sigmoids out of the hidden layer. However many hidden units, how many layers does the network really have?</QCard>
      <Ring x={1760} y={160} />
      {A > 0 ? <>
        <Svg>
          <g opacity={A * S.lin(0, 12)}>
            {ins.map(y => Array.from({length: n}, (_, k) => { const [a, b] = trim([420, y], [760, ys(k, n)], 24, r); return <Pipe key={`${y}${k}`} a={a} b={b} w={10} />; }))}
            {Array.from({length: n}, (_, k) => outs.map(y => { const [a, b] = trim([760, ys(k, n)], [1100, y], r, 30); return <Pipe key={`o${y}${k}`} a={a} b={b} w={10} />; }))}
            {ins.map(y => <Tap key={y} x={420} y={y} s={0.8} />)}
            {Array.from({length: n}, (_, k) => <Chamber key={k} x={760} y={ys(k, n)} r={r} sc={n === 2 && !S.on('7.84s') ? 1 : 0.7 + 0.3 * pop} />)}
            {outs.map(y => <Chamber key={'o' + y} x={1100} y={y} r={30} />)}
            {[0, 1].map(k => {
              const y0 = ys(k, 2) - 30;
              return <Reducer key={k} x={lerp(760, 690 + k * 140, unscrew)} y={lerp(y0, 880, unscrew)} rot={lerp(0, 180, unscrew)} o={1} />;
            })}
          </g>
        </Svg>
        {S.on('7.84s') && !S.on('11.68s') ? <Badge x={830} y={470} t="for example" o={A} /> : null}
        <Tx x={760} y={430} a="c" s={26} c={C.dim} o={A * S.lin(0, 12) * (S.on('7.84s') && !S.on('11.68s') ? 0 : 1)}>{`${n} hidden units`}</Tx>
      </> : null}
      {S.on('s1') ? <>
        <Svg>
          <g opacity={S.lin('s1', 12)}>
            {/* left length W, right length V */}
            <rect x={L0} y={PY - PH / 2} width={MID - L0 - gap / 2} height={PH} fill={C.bg} stroke={C.pipe} strokeWidth={8} />
            <rect x={MID + gap / 2} y={PY - PH / 2} width={L1 - MID - gap / 2} height={PH} fill={C.bg} stroke={C.pipe} strokeWidth={8} />
            {/* the neck: two clamp blocks press in */}
            {neck > 0 ? <g>
              <rect x={MID - 150} y={PY - PH / 2 - 30} width={300} height={30 + 30 * neck} rx={8} fill={C.slate} />
              <rect x={MID - 150} y={PY + PH / 2 - 30 * neck} width={300} height={30 + 30 * neck} rx={8} fill={C.slate} />
              <g opacity={neck}>
                <Chamber x={MID - 40} y={PY} r={18} />
                <Chamber x={MID + 40} y={PY} r={18} />
                {back > 0 ? [MID - 40, MID + 40].map(x => <Reducer key={x} x={x} y={lerp(PY - 18 - 80, PY - 18 - 30 * neck, back)} c={C.green} o={back} rot={lerp(90, 0, back)} />) : null}
              </g>
              {[0, 1, 2].map(k => <line key={k} x1={L0 - 60} y1={PY - 36 + k * 36} x2={L0} y2={PY - 36 + k * 36} stroke={C.blue} strokeWidth={8} opacity={neck} />)}
              {[0, 1, 2].map(k => <line key={'o' + k} x1={L1} y1={PY - 36 + k * 36} x2={L1 + 60} y2={PY - 36 + k * 36} stroke={C.violet} strokeWidth={8} opacity={neck} />)}
            </g> : null}
            {cpl < 1 ? <g opacity={1 - cpl} transform={`translate(0 ${-90 * cpl}) rotate(${30 * cpl} ${MID} ${PY})`}>
              <rect x={MID - 34} y={PY - PH / 2 - 18} width={68} height={PH + 36} rx={10} fill={C.panel2} stroke={C.gold} strokeWidth={5} />
              {[0, 1, 2, 3].map(k => <line key={k} x1={MID - 34} y1={PY - PH / 2 - 4 + k * 32} x2={MID + 34} y2={PY - PH / 2 + 8 + k * 32} stroke={rgba(C.gold, 0.6)} strokeWidth={3} />)}
            </g> : null}
          </g>
        </Svg>
        <Lb x={(L0 + MID) / 2} y={PY - PH / 2 - 60} a="c" at="s1" d={6} s={40} w={800} c={C.gold} mono o={1 - 0.6 * S.lin('17.75s', 10)}>W</Lb>
        <Lb x={(MID + L1) / 2} y={PY - PH / 2 - 60} a="c" at="s1" d={6} s={40} w={800} c={C.gold} mono o={1 - 0.6 * S.lin('17.75s', 10)}>V</Lb>
        <Lb x={1380} y={560} at="s1" s={80} w={800} c={C.green}>one</Lb>
        <Lb x={MID} y={PY + PH / 2 + 50} a="c" at="19.95s" s={48} c={C.text} mono t="y = (VW)x" />
        <Lb x={L0 - 70} y={PY + 70} a="c" at="23.87s" d={10} s={24} c={C.blue} w={600}>3 in</Lb>
        <Lb x={L1 + 70} y={PY + 70} a="c" at="23.87s" d={10} s={24} c={C.violet} w={600}>3 out</Lb>
        <Lb x={MID} y={860} a="c" at="26.99s" s={34} w={600} c={C.dim}>a narrow middle can only limit VW</Lb>
        <Lb x={MID} y={920} a="c" at="31.99s" d={8} s={34} w={700} c={C.green}>only the nonlinearity earns its keep</Lb>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F06 · S1.4 A space where a line is enough
export const F06: React.FC = () => {
  const S = useS();
  const q1 = {x: 240, y: 360, s: 400}, q2 = {x: 1200, y: 360, s: 400};
  const trav: {i: number; k: string; dur: number; to: [number, number]}[] = [
    {i: 1, k: '9.92s', dur: 40, to: [0, 1]}, {i: 2, k: '12.52s', dur: 40, to: [1, 0]}, {i: 0, k: '15.08s', dur: 78, to: [0, 0]}, {i: 3, k: '15.08s', dur: 78, to: [0, 0]},
  ];
  const PTS: [number, number, number][] = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
  const merged = S.on('17.76s');
  return (
    <>
      <H color={C.violet}>A space where a line is enough</H>
      <Svg>
        <XorSq q={q1} o={S.lin('3.92s', 12)} ptO={() => (S.on('9.92s') ? 0.3 : 1)} />
        {S.on('6.08s') ? <g opacity={S.lin('6.08s', 12)}>
          <XorSq q={q2} pts={false} />
        </g> : null}
        {S.on('6.08s') ? <g opacity={S.lin('6.08s', 12)}>
          <line x1={700} y1={560} x2={1120} y2={560} stroke={C.violet} strokeWidth={5} />
          <polygon points="1140,560 1116,548 1116,572" fill={C.violet} />
        </g> : null}
        {trav.map(({i, k, dur, to}) => {
          if (!S.on(k)) return null;
          const t = S.ease(k, dur);
          const [u, v, c] = PTS[i];
          const a = sq(q1, u, v), b = sq(q2, to[0], to[1]);
          const cx = (a[0] + b[0]) / 2, cy = Math.min(a[1], b[1]) - (i === 3 ? 260 : i === 0 ? -120 : 200);
          const x = (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * cx + t * t * b[0];
          const y = (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * cy + t * t * b[1];
          return <circle key={i} cx={x} cy={y} r={18} fill={c ? C.green : C.bg} stroke={c ? C.green : C.paper} strokeWidth={4} />;
        })}
        {merged ? <circle cx={sq(q2, 0, 0)[0]} cy={sq(q2, 0, 0)[1]} r={28} fill="none" stroke={C.paper} strokeWidth={4} opacity={S.lin('17.76s', 10)} /> : null}
        {S.on('23.92s') ? <line x1={sq(q2, 0.6, -0.1)[0]} y1={sq(q2, 0.6, -0.1)[1]} x2={lerp(sq(q2, 0.6, -0.1)[0], sq(q2, 0.02, 0.48)[0], S.ease('23.92s', 20))} y2={lerp(sq(q2, 0.6, -0.1)[1], sq(q2, 0.02, 0.48)[1], S.ease('23.92s', 20))} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null}
      </Svg>
      <Lb x={q1.x + q1.s / 2} y={q1.y - 70} a="c" at="3.92s" s={32} c={C.blue} w={700} t="inputs (x₁, x₂)" />
      <Lb x={q2.x + q2.s / 2} y={q2.y - 70} a="c" at="6.08s" s={32} c={C.violet} w={700} t="hidden values (z₁, z₂)" />
      <Lb x={910} y={508} a="c" at="6.08s" d={6} s={28} c={C.violet} w={600}>hidden layer</Lb>
      <XorLabels q={q1} o={S.lin('3.92s', 12)} />
      <XorLabels q={q2} o={S.lin('6.08s', 12)} axes={['z₁', 'z₂']} />
      <Lb x={sq(q2, 0, 0)[0] + 40} y={sq(q2, 0, 0)[1] + 56} at="17.76s" d={6} s={26} c={C.paper} w={600}>(0,0) and (1,1)</Lb>
      <Lb x={sq(q2, 0.5, 0.5)[0] + 30} y={sq(q2, 0.5, 0.5)[1] - 10} at="26.64s" s={34} c={C.gold} w={700} mono t="z₁ + z₂ = 1/2" />
      <Lb x={960} y={930} a="c" at="33.28s" s={40} w={700} c={C.text}>a space where a line is enough</Lb>
    </>
  );
};
