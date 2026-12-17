// Scenes for section 2: Regression
import React from 'react';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, Eq, Fr, Ov, mx, Lbl, Txt, Pl, PX, PY, Defs, Cloth, Pts, SizeTag, Draw, Axes, pathXY, pathF, valAt, lerp, clamp01, fmt, npdf, FM, G41, CHALK} from '../motifs';

const cold = D.sim.cold;
const XA = cold.x[0], XB = cold.x[cold.x.length - 1];
const FX: number[] = D.cold.fx;
const inData = (xs: number[], ys: number[]) => { const a: number[] = [], b: number[] = []; xs.forEach((x, i) => { if (x >= XA - 1e-9 && x <= XB + 1e-9) { a.push(x); b.push(ys[i]); } }); return [a, b]; };
const [LX, LY] = inData(FX, D.cold.line);
const [P3X, P3Y] = inData(FX, D.cold.p3);
const Box: React.FC<{v?: string; c?: string; w?: number}> = ({v, c = C.blue, w = 110}) => (
  <span style={{display: 'inline-block', minWidth: w, height: '1.05em', verticalAlign: '-0.15em', border: `2px dashed ${rgba(c, 0.8)}`, borderRadius: 8, textAlign: 'center', fontSize: '0.8em', lineHeight: '1.2em', color: c, margin: '0 0.15em'}}>{v ?? ''}</span>
);

// ---------------------------------------------------------------- F10 A function plus noise
export const F10: React.FC = () => {
  const S = useS();
  const p: Pl = {x: 150, y: 300, w: 1000, h: 580, x0: 0, x1: 5, y0: -3, y1: 3};
  const g = (x: number) => -1.1 + 0.42 * x;                         // for example: a line
  const f = (x: number) => -0.8 + 0.3 * x + 0.5 * Math.sin(1.3 * x);  // a stand-in for the unknown f
  const sig = 0.55;
  const XS = [0.5, 1.15, 1.8, 2.45, 3.1, 3.75, 4.4];
  const DR = [0.6, -0.9, 0.35, 1.1, -0.45, -1.2, 0.7];               // for example: where each draw lands, in σ
  const fO = S.lin('3.52s', 14) * (1 - S.lin('12.8s', 14));
  return (
    <>
      <H color={C.blue}>A function plus noise</H>
      <Svg>
        <Axes p={p} xl="x" yl="r" o={S.lin('3.52s', 10)} />
        {fO > 0 ? <path d={pathF(p, f, 0.1, 4.9)} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="12 10" opacity={fO} /> : null}
        {S.on('12.8s') ? <Draw d={pathF(p, g, 0.1, 4.9)} p={S.ease('12.8s', 24)} c={C.blue} w={5} /> : null}
        {S.on('18.32s') ? XS.map((x, i) => {
          const up = S.ease('18.32s', 16, i * 6);
          const k = 150;                                                // px of density height
          let d = '';
          for (let j = 0; j <= 60; j++) { const r = g(x) - 3 * sig + (6 * sig * j) / 60; d += `${j ? 'L' : 'M'}${(PX(p, x) + k * sig * npdf(r, g(x), sig) * 2.5 * up).toFixed(1)},${PY(p, r).toFixed(1)}`; }
          const drop = S.ease('20.04s', 14, i * 4);
          const r = g(x) + DR[i] * sig;
          return <g key={i} opacity={clamp01(up * 2)}>
            <path d={d + `L${PX(p, x)},${PY(p, g(x) + 3 * sig)}Z`} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={2.5} />
            {S.on('20.04s', i * 4) ? <circle cx={PX(p, x) + 10 * (1 - drop)} cy={lerp(PY(p, g(x)), PY(p, r), drop)} r={9} fill={C.gold} /> : null}
          </g>;
        }) : null}
      </Svg>
      <Lbl at="3.52s" d={6} x={PX(p, 4.0)} y={PY(p, f(4.0)) - 70} s={26} c={C.slate} out="12.8s">f, unknown</Lbl>
      <Eq x={1260} y={320} s={44} o={S.lin('1.84s', 10)}>{'r = '}<span style={{color: C.slate}}>f(x)</span>{' + ε'}</Eq>
      {S.on('8.24s') ? <>
        <Svg><path d={pathF({x: 1270, y: 420, w: 140, h: 70, x0: -3, x1: 3, y0: 0, y1: 0.42}, v => npdf(v, 0, 1), -3, 3, 50)} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} opacity={S.lin('8.24s', 10)} /></Svg>
        <Eq x={1430} y={430} s={34} c={C.slate} o={S.lin('8.24s', 10)}>{mx('ε ~ N(0, σ^2)')}</Eq>
      </> : null}
      <Lbl at="8.24s" d={10} x={1260} y={510} s={26} c={C.dim}>Gaussian, mean 0, constant variance</Lbl>
      <Eq x={1260} y={600} s={36} c={C.blue} o={S.lin('12.8s', 10)}>{mx('model: g(x | θ)')}</Eq>
      <Eq x={1260} y={666} s={34} c={C.blue} o={S.lin('16s', 10)}>{mx('θ = (w_0, w_1)')}</Eq>
      <Illus x={1260} y={726} t="for example: a line" at="16s" d={6} />
      <Eq x={150} y={940} s={38} o={S.lin('23.36s', 12)}>{mx('p(r | x) ~ N(')}<span style={{color: C.blue}}>{mx('g(x | θ)')}</span>{mx(', σ^2)')}</Eq>
      <Lbl at="23.36s" d={8} x={820} y={948} s={26} c={C.teal}>a bell standing on the line at each x</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F11 Maximum likelihood is least squares
export const F11: React.FC = () => {
  const S = useS();
  const off = S.ease('6.4s', 16);
  const wr = S.lin('7.52s', 40);
  const y2 = 400;
  const X = {A: 110, B: 400, Cc: 790, Dd: 960};
  // nudging theta: the slope of a line through the twenty points (readouts computed from the data)
  const nud = S.on('19.68s') ? Math.sin((S.f - S.at('19.68s')) / 4) * 0.08 * (1 - S.lin('19.68s', 30, 14)) : 0;
  const w0 = D.cold.w1[0], w1 = D.cold.w1[1] + nud;
  const sse = cold.x.reduce((a: number, x: number, i: number) => a + (cold.r[i] - (w0 + w1 * x)) ** 2, 0);
  const fixedT = -20 * Math.log(Math.sqrt(2 * Math.PI));               // N = 20, σ = 1
  const lift = S.ease('19.68s', 14, 30);
  const hp: Pl = {x: 1180, y: 600, w: 560, h: 330, x0: -2, x1: 2, y0: -1.2, y1: 1.2};
  const st = S.on('23.72s') ? 1 + 0.45 * Math.sin(((S.f - S.at('23.72s')) / 50) * 2 * Math.PI) * (1 - S.lin('23.72s', 100)) : 1;
  const flip = S.ease('28.16s', 26);
  const sy = st * Math.cos(flip * Math.PI);
  const hill = (v: number) => 0.9 - 0.35 * v * v;
  const hc = flip > 0.5 ? C.red : C.teal;
  return (
    <>
      <H color={C.blue}>Maximum likelihood is least squares</H>
      <Eq x={110} y={250} s={38} o={S.lin('0.72s', 10) * (1 - S.lin('7.52s', 12) * 0.55)}>
        {mx('log l(θ | X) = Σ_t log p(r^t | x^t) ')}
        <span style={{display: 'inline-block', color: S.on('3.68s') ? C.slate : C.text, transform: `translateX(${off * 500}px)`, opacity: 1 - off}}>{mx('+ Σ_t log p(x^t)')}</span>
      </Eq>
      <Lbl at="3.68s" d={6} x={1180} y={196} s={24} c={C.slate} out="6.4s">the input density: no model in it</Lbl>
      <div style={{position: 'absolute', left: 0, top: 0, width: 110 + 1500 * wr, height: 1080, overflow: 'hidden'}}>
        <Eq x={X.A} y={y2} s={40} o={S.lin('7.52s', 6)}>{mx('L(θ | X) =')}</Eq>
        <Eq x={X.B} y={y2} s={40} o={S.lin('7.52s', 6) * (1 - lift)} c={lift > 0 ? C.slate : C.text} style={{transform: `translateY(${-lift * 70}px)`}}>{mx('−N log(√(2π) σ)')}</Eq>
        <Eq x={X.Cc} y={y2 - 8} s={40} o={S.lin('7.52s', 6)}>{'− '}<Fr n="1" d="2σ²" /></Eq>
        <Eq x={X.Dd} y={y2} s={40} o={S.lin('7.52s', 6)}>{mx('Σ_t [r^t − g(x^t | θ)]^2')}</Eq>
      </div>
      <Svg>
        {S.on('14.56s') ? <Draw d={`M${X.Dd},${y2 + 66} L${X.Dd + 480},${y2 + 66}`} p={S.ease('14.56s', 16)} c={C.red} w={5} /> : null}
        {S.on('19.68s') ? <g opacity={1 - S.lin('19.68s', 10, 40)}>
          <path d={`M${X.A + 40 + nud * 300},${y2 + 74} l26,0`} stroke={C.gold} strokeWidth={4} />
          <polygon points={`${X.A + 30 + nud * 300},${y2 + 74} ${X.A + 44 + nud * 300},${y2 + 66} ${X.A + 44 + nud * 300},${y2 + 82}`} fill={C.gold} />
          <polygon points={`${X.A + 76 + nud * 300},${y2 + 74} ${X.A + 62 + nud * 300},${y2 + 66} ${X.A + 62 + nud * 300},${y2 + 82}`} fill={C.gold} />
        </g> : null}
        {/* the hill, flipped into a valley about its own axis; the dashed peak line never moves */}
        {S.on('21.2s') ? <g opacity={S.lin('21.2s', 10)}>
          <line x1={hp.x} y1={PY(hp, 0)} x2={hp.x + hp.w} y2={PY(hp, 0)} stroke={C.dim} strokeWidth={2} />
          <g transform={`translate(0 ${PY(hp, 0)}) scale(1 ${sy}) translate(0 ${-PY(hp, 0)})`}>
            <Draw d={pathF(hp, hill, -1.9, 1.9, 120)} p={S.ease('21.2s', 20)} c={hc} w={5} />
          </g>
          <line x1={PX(hp, 0)} y1={hp.y - 10} x2={PX(hp, 0)} y2={hp.y + hp.h + 10} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" />
          <text x={hp.x + hp.w} y={PY(hp, 0) + 40} textAnchor="end" fill={C.dim} fontFamily={FM} fontSize={26}>θ</text>
        </g> : null}
      </Svg>
      {S.on('19.68s') ? <>
        <Txt x={X.B} y={y2 - 64} s={28} mono c={C.slate} o={S.lin('19.68s', 8) * (1 - lift)}>{fmt(fixedT)}</Txt>
        <Txt x={X.Dd + 120} y={y2 - 64} s={28} mono c={C.red} o={S.lin('19.68s', 8) * (1 - S.lin('19.68s', 10, 44))}>{sse.toFixed(2)}</Txt>
        <Txt x={X.Dd + 260} y={y2 - 60} s={22} c={C.dim} o={S.lin('19.68s', 8) * (1 - S.lin('19.68s', 10, 44))}>the twenty points, a line, σ = 1</Txt>
      </> : null}
      <Lbl at="21.2s" d={14} x={hp.x} y={hp.y - 60} s={28} c={hc} mono>{flip > 0.5 ? mx('E(θ)') : mx('L(θ)')}</Lbl>
      <Illus x={hp.x + hp.w - 150} y={hp.y - 56} t="for example" at="21.2s" d={14} />
      <Lbl at="23.72s" x={hp.x} y={hp.y + hp.h + 22} s={24} c={C.dim} out="28.16s">the factor stretches it; the peak stays put</Lbl>
      <Lbl at="28.16s" d={20} x={hp.x} y={hp.y + hp.h + 22} s={24} c={C.dim}>maximum of L = minimum of E</Lbl>
      {S.on('31.52s') ? (
        <div style={{position: 'absolute', left: 110, top: 640, opacity: S.lin('31.52s', 12), padding: '22px 30px', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1)}}>
          <Eq x={0} y={0} s={40} c={C.green} style={{position: 'relative'}}>{mx('E(θ | X) = ')}<Fr n="1" d="2" />{mx(' Σ_t [r^t − g(x^t | θ)]^2')}</Eq>
        </div>
      ) : null}
      <Lbl at="31.52s" d={10} x={110} y={800} s={32} c={C.green} w={800}>least squares</Lbl>
      <Lbl at="38.16s" x={110} y={860} s={32} c={C.text} mono>{mx('E = −log l')}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F12 A straight line
export const F12: React.FC = () => {
  const S = useS();
  const p: Pl = {x: 150, y: 320, w: 560, h: 280, x0: 0, x1: 5, y0: -3.2, y1: 2.4};
  const A = D.cold.A as number[][], y = D.cold.y as number[], w = D.cold.w1 as number[];
  const res = S.lin('11.6s', 14);
  const inv = S.ease('29.12s', 22);
  // the grid A, column w and column y
  const gx = 980, gy = 330, cw = 210, ch = 90;
  const cell = (c: number, r: number) => ({x: gx + c * cw, y: gy + r * ch});
  const wx = gx + 2 * cw + 50, yx = wx + 230;
  const fly = (k: string, d: number, from: [number, number], to: [number, number], sym: React.ReactNode, val: string, col = C.text) => {
    if (!S.on(k, d)) return null;
    const q = S.ease(k, 18, d);
    return <div key={k + d} style={{position: 'absolute', left: lerp(from[0], to[0], q), top: lerp(from[1], to[1], q), width: cw - 10, textAlign: 'center', fontFamily: FM, color: col}}>
      <div style={{fontSize: 30}}>{sym}</div>
      <div style={{fontSize: 26, color: C.gold, opacity: S.lin(k, 8, d + 18)}}>{val}</div>
    </div>;
  };
  const E1 = 660, E2 = 740;
  return (
    <>
      <H color={C.blue}>A straight line</H>
      <Svg>
        <Defs />
        <Cloth p={p} xa={XA} xb={XB} o={S.lin('2.16s', 10)} />
        <Pts p={p} xs={cold.x} rs={cold.r} r={7} o={() => S.lin('2.16s', 12)} />
        {S.on('29.12s') ? <Draw d={pathXY(p, LX, LY)} p={S.ease('29.12s', 24, 10)} c={C.blue} w={5} /> : null}
        {/* the grid */}
        {S.on('15.12s') ? <g opacity={S.lin('15.12s', 12)}>
          {[0, 1].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={cell(c, r).x} y={cell(c, r).y} width={cw - 10} height={ch - 10} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={2} />))}
          {[0, 1].map(r => <rect key={'w' + r} x={wx} y={gy + r * ch} width={150} height={ch - 10} rx={10} fill={C.panel2} stroke={rgba(C.blue, 0.6)} strokeWidth={2} />)}
          {[0, 1].map(r => <rect key={'y' + r} x={yx} y={gy + r * ch} width={cw - 10} height={ch - 10} rx={10} fill={C.panel2} stroke={rgba(C.gold, 0.6)} strokeWidth={2} />)}
          <text x={wx + 190} y={gy + ch + 4} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={44}>=</text>
        </g> : null}
      </Svg>
      <Eq x={150} y={232} s={40} o={S.lin('2.16s', 10)}>{'g(x) = '}<Box v={inv > 0.5 ? fmt(w[1]) : ''} />{' x + '}<Box v={inv > 0.5 ? fmt(w[0]) : ''} /></Eq>
      <Lbl at="2.16s" d={10} x={760} y={246} s={24} c={C.dim}>{mx('w_1 and w_0: unknown')}</Lbl>
      {/* derivatives, then the normal equations */}
      <Eq x={150} y={E1} s={36} o={S.lin('s1', 10) * (1 - res)}>{mx('∂E/∂w_0 = 0')}</Eq>
      <Eq x={150} y={E2} s={36} o={S.lin('s1', 10, 10) * (1 - res)}>{mx('∂E/∂w_1 = 0')}</Eq>
      <Eq x={150} y={E1} s={36} o={res}>{mx('Σ_t r^t')}{'      = '}{mx('N w_0 + w_1 Σ_t x^t')}</Eq>
      <Eq x={150} y={E2} s={36} o={res}>{mx('Σ_t r^t x^t')}{'  = '}{mx('w_0 Σ_t x^t + w_1 Σ_t (x^t)^2')}</Eq>
      <Lbl at="11.6s" d={10} x={150} y={830} s={26} c={C.dim}>two linear equations in two unknowns</Lbl>
      {S.on('15.12s') ? <>
        <Txt x={gx - 50} y={gy + ch - 30} s={40} mono c={C.text} o={S.lin('15.12s', 10) * (1 - inv)}>A</Txt>
        <Txt x={wx + 40} y={gy - 50} s={28} mono c={C.blue} o={S.lin('15.12s', 10)}>w</Txt>
        <Txt x={yx + 80} y={gy - 50} s={28} mono c={C.gold} o={S.lin('15.12s', 10)}>y</Txt>
        <Eq x={wx + 30} y={gy + 14} s={32} c={C.blue} o={S.lin('15.12s', 10)}>{inv > 0.5 ? fmt(w[0]) : mx('w_0')}</Eq>
        <Eq x={wx + 30} y={gy + ch + 14} s={32} c={C.blue} o={S.lin('15.12s', 10)}>{inv > 0.5 ? fmt(w[1]) : mx('w_1')}</Eq>
      </> : null}
      {fly('20.4s', 0, [390, E1], [cell(0, 0).x, cell(0, 0).y + 4], 'N', String(A[0][0]))}
      {fly('20.4s', 12, [590, E1], [cell(1, 0).x, cell(1, 0).y + 4], mx('Σx^t'), A[0][1].toFixed(2))}
      {fly('20.4s', 24, [450, E2], [cell(0, 1).x, cell(0, 1).y + 4], mx('Σx^t'), A[1][0].toFixed(2))}
      {fly('20.4s', 36, [690, E2], [cell(1, 1).x, cell(1, 1).y + 4], mx('Σ(x^t)^2'), A[1][1].toFixed(2))}
      {fly('23.84s', 0, [150, E1], [yx, gy + 4], mx('Σr^t'), fmt(y[0]), C.gold)}
      {fly('23.84s', 14, [150, E2], [yx, gy + ch + 4], mx('Σr^t x^t'), fmt(y[1]), C.gold)}
      <Lbl at="23.84s" d={34} x={gx} y={gy + 2 * ch + 14} s={24} c={C.dim}>sums over the twenty points</Lbl>
      {S.on('29.12s') ? <Eq x={lerp(gx - 60, gx + 120, inv)} y={560} s={48} c={C.green} o={S.lin('29.12s', 10)}>{'w = A'}<sup style={{fontSize: '0.6em'}}>−1</sup>{' y'}</Eq> : null}
    </>
  );
};

// ---------------------------------------------------------------- F13 Polynomials are still linear
export const F13: React.FC = () => {
  const S = useS();
  const p: Pl = {x: 150, y: 340, w: 620, h: 300, x0: 0, x1: 5, y0: -3.2, y1: 3.4};
  const pieces = D.cold.pieces as number[][];
  const dbl = S.on('6.4s') ? Math.sin(clamp01((S.f - S.at('6.4s', 24)) / 60) * Math.PI) : 0;  // w2 doubles, then returns
  const pc = S.lin('6.4s', 12) * (1 - S.lin('s1', 12));
  const blindP = S.lin('14.24s', 75);
  const blindOn = S.on('14.24s') && blindP < 1;
  const N = cold.x.length, rowH = 31;
  const DX = 900, DY = 360, cwD = 128;
  const vals = (x: number) => [1, x, x * x, x * x * x];
  const tickAt = (i: number) => S.at('14.24s') + (i / N) * 75;
  return (
    <>
      <H color={C.blue}>Polynomials are still linear</H>
      <Eq x={110} y={226} s={38} o={S.lin('1.2s', 10)}>{mx('g(x) = w_k x^k + ⋯ + ')}<span style={{display: 'inline-block', color: dbl > 0.05 ? C.gold : C.text, transform: `scale(${1 + 0.3 * dbl})`}}>{mx('w_2')}</span>{mx('x^2 + w_1 x + w_0')}</Eq>
      {dbl > 0.05 ? <Txt x={430} y={196} s={24} c={C.gold} o={dbl} w={700}>× 2</Txt> : null}
      <div style={{position: 'absolute', left: 1080, top: 222, opacity: S.lin('9.52s', 10) * (1 - S.lin('s1', 10)), padding: '8px 20px', borderRadius: 999, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.12), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.blue}}>k + 1 equations, k + 1 unknowns</div>
      <Svg>
        <Defs />
        <Cloth p={p} xa={XA} xb={XB} />
        <Pts p={p} xs={cold.x} rs={cold.r} r={8} sc={i => { const t = S.f - tickAt(i); return S.on('14.24s') && t > 0 && t < 10 ? 1 + 0.8 * Math.sin((t / 10) * Math.PI) : 1; }} />
        {S.on('4.6s') ? <Draw d={pathXY(p, P3X, P3Y)} p={S.ease('4.6s', 24)} c={C.blue} w={5} /> : null}
        {S.on('4.6s') ? <SizeTag ax={PX(p, 4.0)} ay={PY(p, valAt(P3X, P3Y, 4.0))} tx={PX(p, 3.65)} ty={PY(p, -2.75)} t="order 3" o={S.lin('4.6s', 10, 18)} /> : null}
        {pc > 0 ? pieces.map((pv, j) => {
          const mx_ = Math.max(...pv.map(Math.abs)) * 2.1;
          const q: Pl = {x: 260, y: 690 + j * 76, w: 510, h: 64, x0: 0, x1: 5, y0: -mx_, y1: mx_};
          const k = j === 2 ? 1 + dbl : 1;
          return <g key={j} opacity={pc}>
            <line x1={q.x} y1={PY(q, 0)} x2={q.x + q.w} y2={PY(q, 0)} stroke={rgba(C.slate, 0.4)} strokeWidth={1.5} />
            <path d={pathXY(q, G41, pv.map(v => v * k))} fill="none" stroke={j === 2 && dbl > 0.05 ? C.gold : C.blue} strokeWidth={3} />
          </g>;
        }) : null}
      </Svg>
      {pc > 0 ? ['w_0 · 1', 'w_1 x', 'w_2 x^2', 'w_3 x^3'].map((t, j) => <Eq key={j} x={150} y={696 + j * 76} s={28} c={j === 2 && dbl > 0.05 ? C.gold : C.blue} o={pc}>{mx(t)}</Eq>) : null}
      {pc > 0 ? <Txt x={790} y={700} s={24} c={C.dim} o={pc}>the curve is</Txt> : null}
      {pc > 0 ? <Txt x={790} y={732} s={24} c={C.dim} o={pc}>their sum</Txt> : null}
      {/* the design matrix D, opening as blinds, one slat per example */}
      {S.on('14.24s') ? (
        <Fx x={DX} y={DY} w={cwD * 4 + 40} h={N * rowH} effects={blindOn ? [venetianBlinds({progress: clamp01(blindP), direction: 'horizontal', slats: N})] : []}>
          {cold.x.map((x: number, i: number) => (
            <div key={i} style={{position: 'absolute', left: 0, top: i * rowH, width: cwD * 4 + 40, height: rowH - 2, display: 'flex', alignItems: 'center', background: i % 2 ? rgba(C.panel2, 0.9) : rgba(C.panel, 0.9), fontFamily: MONO, fontSize: 22, color: C.text}}>
              {vals(x).map((v, k) => <div key={k} style={{width: cwD, textAlign: 'right', paddingRight: 14, boxSizing: 'border-box', color: k === 0 ? C.dim : C.text}}>{k === 0 ? '1' : v.toFixed(2)}</div>)}
            </div>
          ))}
        </Fx>
      ) : null}
      {S.on('14.24s') ? <Svg>
        <path d={`M${DX - 6},${DY - 4} l-10,0 l0,${N * rowH + 8} l10,0 M${DX + cwD * 4 + 46},${DY - 4} l10,0 l0,${N * rowH + 8} l-10,0`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('14.24s', 8)} />
      </Svg> : null}
      <Lbl at="14.24s" x={DX - 70} y={DY + N * rowH / 2 - 24} s={40} c={C.text} mono>D</Lbl>
      {[['17.12s', '1'], ['17.84s', 'x'], ['18.68s', 'x^2'], ['20.24s', 'x^3 … x^k']].map(([k, t], j) => <Lbl key={j} at={k} x={DX + cwD * j + (j === 3 ? 20 : 60)} y={DY - 48} s={28} c={C.blue} mono w={700}>{mx(t)}</Lbl>)}
      {S.on('22.08s') ? <div style={{position: 'absolute', left: DX + cwD * 4 + 90 + (1 - S.ease('22.08s', 16)) * 120, top: DY, opacity: S.lin('22.08s', 10)}}>
        {cold.r.map((r: number, i: number) => <div key={i} style={{height: rowH, width: 110, textAlign: 'right', fontFamily: MONO, fontSize: 22, color: C.gold, lineHeight: `${rowH}px`, borderLeft: `3px solid ${C.gold}`, borderRight: `3px solid ${C.gold}`, paddingRight: 10}}>{fmt(r)}</div>)}
        <div style={{fontFamily: MONO, fontSize: 28, color: C.gold, textAlign: 'center', width: 110, marginTop: 6}}>r</div>
      </div> : null}
      <Eq x={150} y={720} s={36} o={S.lin('25.6s', 10)}>{mx('D^T D')}<span style={{fontFamily: FONT, fontSize: 28, color: C.dim}}>{'   the matrix of sums'}</span></Eq>
      <Eq x={150} y={790} s={36} o={S.lin('27.2s', 10)}>{mx('D^T r')}<span style={{fontFamily: FONT, fontSize: 28, color: C.dim}}>{'   the right-hand side'}</span></Eq>
      {S.on('32.2s') ? (
        <div style={{position: 'absolute', left: 150, top: 870, opacity: S.lin('32.2s', 12), padding: '14px 28px', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1)}}>
          <Eq x={0} y={0} s={40} c={C.green} style={{position: 'relative'}}>{mx('w = (D^T D)^{−1} D^T r')}</Eq>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F14 How good is the fit?
export const F14: React.FC = () => {
  const S = useS();
  const p: Pl = {x: 150, y: 330, w: 700, h: 400, x0: 0, x1: 5, y0: -3.2, y1: 2.6};
  const c = D.cold;
  const BX = 1010, BW = 760, unit = BW / c.sst;
  const strip = (k: string, y: number, v: number, col: string, lbl: React.ReactNode, d = 0) => {
    if (!S.on(k, d)) return null;
    const q = S.ease(k, 30, d);
    return <g>
      <rect x={BX} y={y} width={v * unit * q} height={44} rx={4} fill={rgba(col, 0.55)} stroke={col} strokeWidth={2} />
      <path d={`M${BX},${y} l0,44`} stroke={col} strokeWidth={2} />
    </g>;
  };
  const flip = S.ease('21.12s', 45);
  const effOn = S.on('21.12s') && flip < 1;
  const th = flip * Math.PI;
  const sc = {x: BX, y: 760, w: BW, h: 48};
  const sv = (v: number) => sc.x + v * sc.w;
  const m1 = lerp(c.rse1, 1 - c.rse1, flip), m3 = lerp(c.rse3, 1 - c.rse3, flip);
  const scaleO = S.lin('14.8s', 12);
  return (
    <>
      <H color={C.blue}>How good is the fit?</H>
      <Svg>
        <Defs />
        <Cloth p={p} xa={XA} xb={XB} />
        <Pts p={p} xs={cold.x} rs={cold.r} r={8} />
        {S.on('3.6s') ? <Draw d={`M${PX(p, XA)},${PY(p, c.rbar)} L${PX(p, XB)},${PY(p, c.rbar)}`} p={S.ease('3.6s', 20)} c={C.slate} w={5} /> : null}
        {/* r-bar tag: in the empty lower-left, on a dark backing, with a short leader up to the grey line */}
        {S.on('3.6s') ? <g opacity={S.lin('3.6s', 10, 14)}>
          <line x1={230} y1={604} x2={230} y2={PY(p, c.rbar) + 4} stroke={C.slate} strokeWidth={2} strokeDasharray="4 4" />
          <rect x={168} y={604} width={176} height={44} rx={8} fill={rgba(C.bg, 0.92)} stroke={rgba(C.slate, 0.6)} strokeWidth={1.5} />
        </g> : null}
        {S.on('14.8s') ? <Draw d={pathXY(p, LX, LY)} p={S.ease('14.8s', 20)} c={C.blue} w={4} o={1 - 0.6 * S.lin('18.08s', 10)} /> : null}
        {S.on('18.08s') ? <Draw d={pathXY(p, P3X, P3Y)} p={S.ease('18.08s', 20)} c={C.green} w={5} /> : null}
        {strip('10.32s', 330, c.sst, C.slate, null)}
        {strip('14.8s', 430, c.sse1, C.blue, null)}
        {strip('18.08s', 530, c.sse3, C.green, null)}
        {/* markers on the scale */}
        {scaleO > 0 ? <g>
          <polygon points={`${sv(m1)},${sc.y - 6} ${sv(m1) - 12},${sc.y - 26} ${sv(m1) + 12},${sc.y - 26}`} fill={C.blue} opacity={scaleO} />
          {S.on('18.08s') ? <polygon points={`${sv(m3)},${sc.y - 6} ${sv(m3) - 12},${sc.y - 26} ${sv(m3) + 12},${sc.y - 26}`} fill={C.green} opacity={S.lin('18.08s', 10)} /> : null}
        </g> : null}
        {S.on('28.56s') ? <path d={`M${sv(0.8)},${sc.y + sc.h + 14} l0,14 L${sv(1)},${sc.y + sc.h + 28} l0,-14`} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('28.56s', 10)} /> : null}
      </Svg>
      <Lbl at="3.6s" d={14} x={p.x} y={p.y + p.h + 24} s={26} c={C.slate} w={700}>grey line: always guess the average, ignoring x</Lbl>
      <Lbl at="3.6s" d={14} x={182} y={609} s={26} c={C.slate} mono><Ov>r</Ov> = {fmt(c.rbar)}</Lbl>
      <Lbl at="10.32s" d={10} x={BX} y={290} s={24} c={C.slate} mono>{mx('Σ(r^t − ')}<Ov>r</Ov>{mx(')^2')} = {c.sst.toFixed(1)}</Lbl>
      <Lbl at="10.32s" d={16} x={BX} y={390} s={24} c={C.dim} out="14.8s">the model’s squared error, cut beneath</Lbl>
      <Lbl at="14.8s" d={10} x={BX} y={390} s={24} c={C.blue} mono>line: {c.sse1.toFixed(1)}  ratio {c.rse1.toFixed(2)}</Lbl>
      <Lbl at="18.08s" d={10} x={BX} y={490} s={24} c={C.green} mono>order 3: {c.sse3.toFixed(1)}  ratio {c.rse3.toFixed(2)}</Lbl>
      {scaleO > 0 ? (
        <Fx x={sc.x} y={sc.y} w={sc.w} h={sc.h} style={{opacity: scaleO, borderRadius: 8, overflow: 'hidden'}}
          effects={effOn ? [linearGradient({start: [0.5 - 0.5 * Math.cos(th), 0.5 - 0.5 * Math.sin(th)], end: [0.5 + 0.5 * Math.cos(th), 0.5 + 0.5 * Math.sin(th)], startColor: C.green, endColor: C.red})] : []}>
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${flip < 0.5 ? C.green : C.red}, ${flip < 0.5 ? C.red : C.green})`}} />
        </Fx>
      ) : null}
      {scaleO > 0 ? <>
        <Eq x={sc.x + sc.w / 2} y={sc.y + sc.h + 76} s={32} center width={600} o={scaleO * (1 - S.lin('21.12s', 10))}>{mx('E_{RSE}')}</Eq>
        <Eq x={sc.x + sc.w / 2} y={sc.y + sc.h + 76} s={32} center width={600} c={C.green} o={S.lin('21.12s', 10, 30)}>{mx('R^2 = 1 − E_{RSE}')}</Eq>
        <Txt x={sc.x} y={sc.y + sc.h + 40} s={24} mono c={C.dim} o={scaleO}>0</Txt>
        <Txt x={sc.x + sc.w} y={sc.y + sc.h + 40} s={24} mono c={C.dim} right width={60} o={scaleO}>1</Txt>
        <Txt x={sc.x + 30} y={sc.y + sc.h + 40} s={24} c={C.green} o={scaleO * (1 - S.lin('21.12s', 10))}>x helps</Txt>
        <Txt x={sc.x + sc.w - 40} y={sc.y + sc.h + 40} s={24} c={C.red} right width={500} o={scaleO * (1 - S.lin('21.12s', 10))}>no better than the average</Txt>
        <Txt x={sv(m1) - 30} y={sc.y - 64} s={22} mono c={C.blue} o={scaleO}>{m1.toFixed(2)}</Txt>
        {S.on('18.08s') ? <Txt x={sv(m3) - 30} y={sc.y - 64} s={22} mono c={C.green} o={S.lin('18.08s', 10)}>{m3.toFixed(2)}</Txt> : null}
      </> : null}
      <Lbl at="28.56s" d={4} x={sv(0.8)} y={sc.y + sc.h + 44} s={28} c={C.green} w={800}>useful</Lbl>
    </>
  );
};
