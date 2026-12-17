// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Pipe, Water, Valve, Chamber, Tap, XorSq, XorLabels, sq, Lb, Tx, Pt, trim, cl01, lerp, ip} from '../motifs';

// ---------------------------------------------------------------- F01 · S0.1 Exclusive or, in two layers
const X1: Pt = [230, 330], X2: Pt = [230, 600], Z1: Pt = [690, 330], Z2: Pt = [690, 600], Y: Pt = [1090, 465];
const TAPR = 34, CR = 48;
// input pipes [from, to, weight]
const INP: [Pt, Pt, number, number, number][] = [[X1, Z1, 1, 0, 0], [X2, Z1, -1, 1, 0], [X1, Z2, -1, 0, 1], [X2, Z2, 1, 1, 1]];
const pipeOf = (a: Pt, b: Pt, r1 = TAPR, r2 = CR) => trim(a, b, r1, r2);
// rows run through the pipes: bits, start key, whether the output stage runs too
const RUNS: {k: string; b: [number, number] | null; out?: boolean}[] = [
  {k: '18.88s', b: [0, 0]}, {k: '20.32s', b: [1, 1]}, {k: '23.60s', b: [0, 1]}, {k: '24.10s', b: [1, 0]},
  {k: '28.00s', b: [0, 0], out: true}, {k: '28.62s', b: [0, 1], out: true}, {k: '29.24s', b: [1, 0], out: true}, {k: '29.86s', b: [1, 1], out: true},
  {k: 's3', b: null},
];
const ROWS: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
const hid = (b: [number, number]) => [b[0] - b[1] - 0.5 > 0 ? 1 : 0, -b[0] + b[1] - 0.5 > 0 ? 1 : 0];

export const F01: React.FC = () => {
  const S = useS();
  const build = S.ease('5.28s', 20);
  let cur = -1;
  RUNS.forEach((r, i) => { if (S.on(r.k)) cur = i; });
  const run = cur >= 0 ? RUNS[cur] : null;
  const b = run && run.b ? run.b : null;
  const fast = run && run.out;
  const u = run ? S.lin(run.k, fast ? 6 : 16) : 0; // inputs fill
  const z = b ? hid(b) : [0, 0];
  const zf = run ? S.lin(run.k, 8, fast ? 5 : 14) : 0;
  const v = run && fast ? S.lin(run.k, 6, 10) : 0;
  const yf = run && fast ? S.lin(run.k, 5, 14) : 0;
  const yv = z[0] + z[1] - 0.5 > 0 ? 1 : 0;
  const q = 'qmark';
  const qm = S.lin('35.64s', 14);
  // table
  const TX = 1300, TY = 300, RH = 84;
  const col = [TX, TX + 80, TX + 230, TX + 310, TX + 470];
  const zCellAt = (ri: number) => ri === 0 ? '19.10s' : ri === 3 ? '21.36s' : '24.56s';
  const yCellAt = (ri: number) => ['28.40s', '29.02s', '29.64s', '30.26s'][ri];
  const curRow = b ? ROWS.findIndex(r => r[0] === b[0] && r[1] === b[1]) : -1;
  const vLabel = (w: number) => (w > 0 ? '+1' : '−1');
  const sqQ = {x: 210, y: 735, s: 225};
  return (
    <>
      <H color={C.violet}>Exclusive or, in two layers</H>
      <Svg>
        <g opacity={build}>
          {INP.map(([a, bb, w], i) => { const [p, q2] = pipeOf(a, bb); return <Pipe key={i} a={p} b={q2} w={18} />; })}
          {[Z1, Z2].map((c, i) => { const [p, q2] = pipeOf(c, Y, CR, CR); return <Pipe key={'o' + i} a={p} b={q2} w={18} />; })}
          {/* water: inputs */}
          {b ? INP.map(([a, bb, w, src], i) => {
            if (!b[src]) return null;
            const [p, q2] = pipeOf(a, bb);
            return <Water key={'w' + i} a={p} b={q2} t0={0} t1={u} c={w > 0 ? C.cyan : C.rose} w={11} />;
          }) : null}
          {b && fast ? [Z1, Z2].map((c, i) => {
            if (!z[i]) return null;
            const [p, q2] = pipeOf(c, Y, CR, CR);
            return <Water key={'v' + i} a={p} b={q2} t0={0} t1={v} c={C.cyan} w={11} />;
          }) : null}
          {INP.map(([a, bb], i) => { const [p, q2] = pipeOf(a, bb); return <Valve key={'va' + i} a={p} b={q2} t={0.2} open={0.9} r={15} />; })}
          {[Z1, Z2].map((c, i) => { const [p, q2] = pipeOf(c, Y, CR, CR); return <Valve key={'vo' + i} a={p} b={q2} t={0.45} open={0.9} r={15} />; })}
          <Tap x={X1[0]} y={X1[1]} open={b ? b[0] : 0} s={1.25} />
          <Tap x={X2[0]} y={X2[1]} open={b ? b[1] : 0} s={1.25} />
          <Chamber x={Z1[0]} y={Z1[1]} r={CR} fill={z[0] * zf} />
          <Chamber x={Z2[0]} y={Z2[1]} r={CR} fill={z[1] * zf} />
          <Chamber x={Y[0]} y={Y[1]} r={CR} fill={fast ? yv * yf : 0} />
        </g>
        {/* the exclusive-or square and the two lines */}
        <XorSq q={sqQ} o={S.lin('8.64s', 12)} />
        {S.on('9.68s') ? <g opacity={S.lin('9.68s', 10)}>
          <polygon points={[sq(sqQ, 0.5, 0), sq(sqQ, 1, 0), sq(sqQ, 1, 0.5)].map(p => p.join(',')).join(' ')} fill={rgba(C.cyan, 0.16)} />
          <line x1={sq(sqQ, 0.5, 0)[0]} y1={sq(sqQ, 0.5, 0)[1]} x2={lerp(sq(sqQ, 0.5, 0)[0], sq(sqQ, 1, 0.5)[0], S.ease('9.68s', 16))} y2={lerp(sq(sqQ, 0.5, 0)[1], sq(sqQ, 1, 0.5)[1], S.ease('9.68s', 16))} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" />
        </g> : null}
        {S.on('14.16s') ? <g opacity={S.lin('14.16s', 10)}>
          <polygon points={[sq(sqQ, 0, 0.5), sq(sqQ, 0, 1), sq(sqQ, 0.5, 1)].map(p => p.join(',')).join(' ')} fill={rgba(C.cyan, 0.16)} />
          <line x1={sq(sqQ, 0, 0.5)[0]} y1={sq(sqQ, 0, 0.5)[1]} x2={lerp(sq(sqQ, 0, 0.5)[0], sq(sqQ, 0.5, 1)[0], S.ease('14.16s', 16))} y2={lerp(sq(sqQ, 0, 0.5)[1], sq(sqQ, 0.5, 1)[1], S.ease('14.16s', 16))} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" />
        </g> : null}
        {/* table rules */}
        <g opacity={build}>
          <line x1={TX - 30} y1={TY + 56} x2={TX + 520} y2={TY + 56} stroke={C.line} strokeWidth={3} />
          <line x1={TX + 160} y1={TY} x2={TX + 160} y2={TY + 56 + 4 * RH} stroke={C.line} strokeWidth={3} />
          <line x1={TX + 395} y1={TY} x2={TX + 395} y2={TY + 56 + 4 * RH} stroke={C.line} strokeWidth={3} />
          {curRow >= 0 ? <rect x={TX - 30} y={TY + 62 + curRow * RH} width={550} height={RH - 8} rx={10} fill={rgba(C.cyan, 0.1)} stroke={rgba(C.cyan, 0.5)} strokeWidth={2} /> : null}
        </g>
      </Svg>
      {/* labels: taps, chambers, biases, valves */}
      <Tx x={X1[0] - 50} y={X1[1] - 24} a="r" s={40} c={C.blue} mono o={build} t="x₁" />
      <Tx x={X2[0] - 50} y={X2[1] - 24} a="r" s={40} c={C.blue} mono o={build} t="x₂" />
      {[[Z1, 'z₁', 0], [Z2, 'z₂', 1], [Y, 'y', 2]].map(([p, l, i]: any) => {
        const filled = i < 2 ? z[i] * zf : fast ? yv * yf : 0;
        return <Tx key={l} x={p[0]} y={p[1] - 24} a="c" s={40} w={800} c={filled > 0.5 ? C.bg : C.violet} mono o={build} t={l} />;
      })}
      <Tx x={Z1[0]} y={Z1[1] - 96} a="c" s={28} c={C.gold} o={build}>bias −0.5</Tx>
      <Tx x={Z2[0]} y={Z2[1] + 58} a="c" s={28} c={C.gold} o={build}>bias −0.5</Tx>
      <Tx x={Y[0]} y={Y[1] - 96} a="c" s={28} c={C.gold} o={build}>bias −0.5</Tx>
      {/* valve labels, fading to ? */}
      {[...INP.map(([a, bb, w], i) => { const [p, q2] = pipeOf(a, bb); return {p, q2, t: 0.2, w, side: [-1, -1, 1, 1][i]}; }),
        ...[Z1, Z2].map((c, i) => { const [p, q2] = pipeOf(c, Y, CR, CR); return {p, q2, t: 0.45, w: 1, side: i ? 1 : -1}; })].map(({p, q2, t, w, side}, i) => {
        const L = Math.hypot(q2[0] - p[0], q2[1] - p[1]), nx = -(q2[1] - p[1]) / L, ny = (q2[0] - p[0]) / L;
        const sgn = ny * side > 0 ? 1 : -1;
        const vx = lerp(p[0], q2[0], t) + nx * sgn * 44, vy = lerp(p[1], q2[1], t) + ny * sgn * 44 - 20;
        return (
          <React.Fragment key={i}>
            <Tx x={vx} y={vy} a="c" s={32} w={700} c={C.gold} mono o={build * (1 - qm)}>{vLabel(w)}</Tx>
            <Tx x={vx} y={vy} a="c" s={36} w={800} c={C.gold} mono o={qm}>?</Tx>
          </React.Fragment>
        );
      })}
      <Lb x={560} y={760} at="5.28s" d={10} s={28} c={C.dim} w={500}>each unit: 1 if its sum &gt; 0, else 0</Lb>
      <XorLabels q={sqQ} o={S.lin('8.64s', 12)} />
      <Lb x={sq(sqQ, 1, 0.5)[0] + 16} y={sq(sqQ, 1, 0.5)[1] - 4} at="9.68s" d={8} s={28} c={C.cyan} mono t="z₁" />
      <Lb x={sq(sqQ, 0.5, 1)[0] + 14} y={sq(sqQ, 0.5, 1)[1] - 40} at="14.16s" d={8} s={28} c={C.cyan} mono t="z₂" />
      <Lb x={560} y={830} at="9.68s" d={10} s={30} c={C.dim} w={500} mono t="z₁: x₁ − x₂ = 1/2" />
      <Lb x={560} y={880} at="14.16s" d={10} s={30} c={C.dim} w={500} mono t="z₂: x₂ − x₁ = 1/2" />
      {/* the table */}
      {['x₁', 'x₂', 'z₁', 'z₂', 'y'].map((h, i) => <Tx key={h} x={col[i]} y={TY} a="c" s={34} w={700} c={i < 2 ? C.blue : C.violet} mono o={build} t={h} />)}
      {ROWS.map((r, ri) => {
        const ry = TY + 66 + ri * RH + 12;
        const zz = hid(r), yy = zz[0] + zz[1] - 0.5 > 0 ? 1 : 0;
        const zo = S.lin(zCellAt(ri), 8), yo = S.lin(yCellAt(ri), 8);
        const green = S.lin('30.96s', 10);
        return (
          <React.Fragment key={ri}>
            <Tx x={col[0]} y={ry} a="c" s={36} c={C.text} mono o={build}>{r[0]}</Tx>
            <Tx x={col[1]} y={ry} a="c" s={36} c={C.text} mono o={build}>{r[1]}</Tx>
            <Tx x={col[2]} y={ry} a="c" s={36} c={C.text} mono o={zo}>{zz[0]}</Tx>
            <Tx x={col[3]} y={ry} a="c" s={36} c={C.text} mono o={zo}>{zz[1]}</Tx>
            <Tx x={col[4]} y={ry} a="c" s={36} w={800} c={yy && green > 0.5 ? C.green : C.text} mono o={yo}>{yy}</Tx>
          </React.Fragment>
        );
      })}
      <Lb x={1200} y={720} at="s3" s={44} w={800} c={C.text}>two lines, then an OR</Lb>
      <Lb x={1200} y={790} at="35.64s" d={6} s={30} w={600} c={C.gold}>the weights are what must be learned</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F02 · S0.2 Title
const HATCH = [330, 760, 1190, 1620];
export const F02: React.FC = () => {
  const S = useS();
  const rise = S.ease('s1', 26);
  const ty = lerp(330, 170, rise), ts = lerp(1, 0.78, rise);
  const py0 = lerp(650, 640, rise);
  const ax = lerp(300, 100, rise), bx = lerp(1620, 1820, rise);
  const flow = S.ease('1.04s', 28);
  const flowO = 1 - S.lin('s1', 14);
  const hk = ['2.80s', '9.60s', '11.20s', '19.12s'];
  const names = ['the structure', 'what it can represent', 'backpropagation', 'classes and labels'];
  const tags: [number, string, string][] = [[0, 'why it must bend', '6.80s'], [2, 'a step with numbers', '14.56s'], [2, 'a real curve', '16.08s']];
  const W = 64;
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1920, top: ty, textAlign: 'center', transform: `scale(${ts})`, transformOrigin: '50% 0', fontFamily: FONT, fontWeight: 800, fontSize: 112, color: C.text, opacity: S.lin(0, 10)}}>Errors Flow Backward</div>
      <Lb x={960} y={ty + 150} a="c" at={0} d={6} out="s1" s={40} w={500} c={C.dim}>the multilayer perceptron, and how to train it</Lb>
      <Svg>
        <line x1={ax} y1={py0 - W / 2} x2={bx} y2={py0 - W / 2} stroke={C.pipe} strokeWidth={6} />
        <line x1={ax} y1={py0 + W / 2} x2={bx} y2={py0 + W / 2} stroke={C.pipe} strokeWidth={6} />
        <line x1={ax} y1={py0 - W / 2 - 3} x2={ax} y2={py0 + W / 2 + 3} stroke={C.pipe} strokeWidth={6} />
        <line x1={bx} y1={py0 - W / 2 - 3} x2={bx} y2={py0 + W / 2 + 3} stroke={C.pipe} strokeWidth={6} />
        {flow > 0 && flowO > 0 ? <rect x={lerp(bx, ax, flow)} y={py0 - W / 2 + 7} width={Math.max(0, (bx - ax) * flow - 4)} height={W - 14} fill={rgba(C.rose, 0.75)} opacity={flowO} /> : null}
        {flow > 0 && flow < 1 ? <polygon points={`${lerp(bx, ax, flow) - 30},${py0} ${lerp(bx, ax, flow) + 4},${py0 - 20} ${lerp(bx, ax, flow) + 4},${py0 + 20}`} fill={C.rose} opacity={flowO} /> : null}
        {HATCH.map((x, i) => {
          if (!S.on('s1')) return null;
          const o = S.lin('s1', 12, 8);
          const lift = S.ease(hk[i], 16);
          return (
            <g key={i} opacity={o}>
              <rect x={x - 60} y={py0 - W / 2 - 4} width={120} height={8} fill={C.bg} />
              <g transform={`rotate(${-62 * lift} ${x - 60} ${py0 - W / 2})`}>
                <rect x={x - 60} y={py0 - W / 2 - 14} width={120} height={14} rx={4} fill={lift > 0.5 ? C.gold : C.slate} />
              </g>
              <circle cx={x - 60} cy={py0 - W / 2 - 6} r={6} fill={C.slate} />
              {lift > 0 ? <rect x={x - 56} y={py0 - W / 2 + 4} width={112} height={W - 12} fill={rgba(C.gold, 0.3 * lift)} /> : null}
            </g>
          );
        })}
        {tags.map(([h, , k], j) => {
          if (!S.on(k)) return null;
          const n = tags.filter((t, i) => t[0] === h && i < j).length;
          const len = 70 + n * 70;
          return <line key={j} x1={HATCH[h]} y1={py0 + W / 2} x2={HATCH[h]} y2={py0 + W / 2 + len * S.ease(k, 10)} stroke={C.slate} strokeWidth={3} />;
        })}
      </Svg>
      {HATCH.map((x, i) => (
        <Lb key={i} x={x} y={py0 - 200} a="c" at={hk[i]} d={4} s={38} w={800} c={C.text}>
          <span style={{color: C.dim, fontFamily: MONO, fontSize: 28, marginRight: 12}}>{i + 1}</span>{names[i]}
        </Lb>
      ))}
      {tags.map(([h, t, k], j) => {
        const n = tags.filter((tt, i) => tt[0] === h && i < j).length;
        return <Lb key={t} x={HATCH[h]} y={py0 + W / 2 + 70 + n * 70} a="c" at={k} d={6} s={30} w={600} c={C.gold} style={{background: C.bg, border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 10, padding: '4px 14px'}}>{t}</Lb>;
      })}
    </>
  );
};
