// Chapters 2 and 3: the geometry of a straight boundary; curved boundaries from straight ones.
import React from 'react';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, V2, Pl, toS, P1W, P1B, P1X, TRI_X, TRI_ALL, TRI_LAB, OVR, gLin, PW_X, PW_ALL, PW_LAB, PW_REST, PAIRS, pairArg, RING_I, RING_O, gQuad, P2IN, P2OUT, clipPoly, boxPoly, polyPath, contourSegs} from './_shared';
import {lineEnds} from './a';

const CC = [C.amber, C.teal, C.green];
type Lin = {w: V2; b: number};
const Grid: React.FC<{pl: Pl; x0: number; x1: number; y0: number; y1: number; o?: number}> = ({pl, x0, x1, y0, y1, o = 1}) => {
  const m = toS(pl), xs: number[] = [], ys: number[] = [];
  for (let x = Math.ceil(x0); x <= x1; x++) xs.push(x);
  for (let y = Math.ceil(y0); y <= y1; y++) ys.push(y);
  return (
    <g opacity={o}>
      {xs.map(x => <line key={'x' + x} x1={m([x, y0])[0]} y1={m([x, y0])[1]} x2={m([x, y1])[0]} y2={m([x, y1])[1]} stroke={rgba(C.line, x === 0 ? 1 : 0.45)} strokeWidth={x === 0 ? 3 : 1.5} />)}
      {ys.map(y => <line key={'y' + y} x1={m([x0, y])[0]} y1={m([x0, y])[1]} x2={m([x1, y])[0]} y2={m([x1, y])[1]} stroke={rgba(C.line, y === 0 ? 1 : 0.45)} strokeWidth={y === 0 ? 3 : 1.5} />)}
    </g>
  );
};
const ArrowW: React.FC<{from: V2; to: V2; c?: string; w?: number}> = ({from, to, c = C.gold, w = 6}) => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]), h = 22;
  return <g><line x1={from[0]} y1={from[1]} x2={to[0] - Math.cos(a) * h * 0.6} y2={to[1] - Math.sin(a) * h * 0.6} stroke={c} strokeWidth={w} strokeLinecap="round" />
    <polygon points={`${to[0]},${to[1]} ${to[0] - h * Math.cos(a - 0.4)},${to[1] - h * Math.sin(a - 0.4)} ${to[0] - h * Math.cos(a + 0.4)},${to[1] - h * Math.sin(a + 0.4)}`} fill={c} /></g>;
};

// ---------------------------------------------------------------- S0201 Direction and position (linearGradient)
const GPL: Pl = {cx: 620, cy: 640, k: 70};
const SQ = {x0: -4.5, x1: 4.5, y0: -4.5, y1: 4.5};
export const S0201: React.FC = () => {
  const S = useS();
  const m = toS(GPL);
  const ang = (25 + 40 * S.ease('dir', 30)) * Math.PI / 180;
  const len = 1.6, w: V2 = [len * Math.cos(ang), len * Math.sin(ang)];
  const b = lerp(-3.2, 1.6, S.ease('pos', 30));
  const nw = Math.hypot(...w), u: V2 = [w[0] / nw, w[1] / nw];
  const foot: V2 = [-(b / nw) * u[0], -(b / nw) * u[1]];   // point on the line closest to the origin
  const [e1, e2] = lineEnds(w, b, SQ.y0, SQ.y1, SQ.x0, SQ.x1);
  const X: V2 = [2.6, -1.4], gx = w[0] * X[0] + w[1] * X[1] + b, r = gx / nw, xp: V2 = [X[0] - r * u[0], X[1] - r * u[1]];
  // the ramp: uv coordinates of foot ± 4 units along w (the square is 9 units wide, y flipped on screen)
  const uv = (p: V2): [number, number] => [(p[0] - SQ.x0) / 9, (SQ.y1 - p[1]) / 9];
  const A = uv([foot[0] - 4 * u[0], foot[1] - 4 * u[1]]), B = uv([foot[0] + 4 * u[0], foot[1] + 4 * u[1]]);
  const tl = m([SQ.x0, SQ.y1]), side = 9 * GPL.k;
  return (
    <>
      <H color={C.amber}>Direction and position</H>
      {S.on('ramp') ? <div style={{position: 'absolute', left: tl[0], top: tl[1], width: side, height: side, opacity: 0.42 * S.lin('ramp', 16)}}>
        <Fx w={side} h={side} effects={[linearGradient({start: A, end: B, startColor: '#05070f', endColor: '#ffd36b'} as any)]}><div style={{position: 'absolute', inset: 0, background: '#888'}} /></Fx>
      </div> : null}
      <Svg>
        <Grid pl={GPL} x0={SQ.x0} x1={SQ.x1} y0={SQ.y0} y1={SQ.y1} />
        <line x1={m(e1)[0]} y1={m(e1)[1]} x2={m(e2)[0]} y2={m(e2)[1]} stroke={C.gold} strokeWidth={5} opacity={S.lin('w', 14, 20)} />
        <g opacity={S.lin('w', 12)}><ArrowW from={m([0, 0])} to={m([w[0] * 1.6, w[1] * 1.6])} /></g>
        {S.on('ramp', 30) ? <g opacity={S.lin('ramp', 12, 30)}>
          <circle cx={m(X)[0]} cy={m(X)[1]} r={10} fill={C.text} />
          <line x1={m(X)[0]} y1={m(X)[1]} x2={m(xp)[0]} y2={m(xp)[1]} stroke={C.text} strokeWidth={3} strokeDasharray="8 6" />
        </g> : null}
        {S.on('origin') ? <line x1={m([0, 0])[0]} y1={m([0, 0])[1]} x2={m(foot)[0]} y2={m(foot)[1]} stroke={C.violet} strokeWidth={4} strokeDasharray="8 6" opacity={S.lin('origin', 12)} /> : null}
      </Svg>
      <Lbl at="w" d={20} x={1120} y={300} c={C.gold} s={30} mono>g(x) = wᵀx + w₀</Lbl>
      <Lbl at="w" d={40} x={1120} y={350} c={C.dim} s={24}>w is perpendicular to the line</Lbl>
      <Lbl at="ramp" d={30} x={1120} y={420} c={C.text} s={28} mono>r = g(x) / ‖w‖</Lbl>
      <Lbl at="ramp" d={40} x={1120} y={466} c={C.dim} s={24}>the shade: g(x); the line: where it's zero</Lbl>
      <Lbl at="origin" d={10} x={1120} y={530} c={C.violet} s={28} mono>origin: w₀ / ‖w‖ away</Lbl>
      <Lbl at="dir" x={1120} y={610} c={C.gold} s={28}>w sets the direction</Lbl>
      <Lbl at="pos" x={1120} y={656} c={C.gold} s={28}>w₀ sets the position</Lbl>
      {S.on('ramp', 30) ? <Txt x={m(X)[0] + 14} y={m(X)[1] + 6} c={C.text} s={24} mono>x</Txt> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Pause: where's the line?
const QPL: Pl = {cx: 540, cy: 760, k: 95};
export const S0202: React.FC = () => {
  const S = useS();
  const m = toS(QPL), [e1, e2] = lineEnds(P1W, P1B, -1.6, 4.6, -1.2, 6);
  const nw = 5, u: V2 = [0.6, 0.8];
  const footO: V2 = [2 * u[0], 2 * u[1]], footX: V2 = [P1X[0] - 2.8 * u[0], P1X[1] - 2.8 * u[1]];
  return (
    <>
      <H color={C.amber}>Pause: where's the line?</H>
      <Svg>
        <Grid pl={QPL} x0={-1.2} x1={6} y0={-1.6} y1={4.6} />
        <line x1={m(e1)[0]} y1={m(e1)[1]} x2={m(e2)[0]} y2={m(e2)[1]} stroke={C.gold} strokeWidth={5} />
        <ArrowW from={m([0, 0])} to={m([0.6, 0.8])} />
        <circle cx={m([0, 0])[0]} cy={m([0, 0])[1]} r={10} fill={C.text} />
        <circle cx={m(P1X)[0]} cy={m(P1X)[1]} r={11} fill={C.text} />
        {S.on('a1') ? <line x1={m([0, 0])[0]} y1={m([0, 0])[1]} x2={m(footO)[0]} y2={m(footO)[1]} stroke={C.red} strokeWidth={4} strokeDasharray={`${400 * S.ease('a1', 20)} 400`} /> : null}
        {S.on('a2') ? <line x1={m(P1X)[0]} y1={m(P1X)[1]} x2={m(footX)[0]} y2={m(footX)[1]} stroke={C.gold} strokeWidth={4} strokeDasharray={`${400 * S.ease('a2', 20)} 400`} /> : null}
      </Svg>
      <Txt x={m([0, 0])[0] - 60} y={m([0, 0])[1] + 14} c={C.dim} s={22} mono>(0, 0)</Txt>
      <Txt x={m(P1X)[0] + 16} y={m(P1X)[1] - 8} c={C.dim} s={22} mono>(4, 3)</Txt>
      <Txt x={m([0.6, 0.8])[0] - 50} y={m([0.6, 0.8])[1] - 46} c={C.gold} s={24} mono>w</Txt>
      <Lbl at="q" x={1180} y={300} c={C.text} s={30} mono>w = (3, 4),  w₀ = −10</Lbl>
      <Lbl at="q" d={8} x={1180} y={356} c={C.gold} s={28}>Which side is the origin on? How far?</Lbl>
      <Lbl at="q" d={14} x={1180} y={398} c={C.gold} s={28}>How far is (4, 3)?</Lbl>
      <Lbl at="a1" x={1180} y={500} c={C.text} s={28} mono>‖w‖ = √(9 + 16) = 5</Lbl>
      <Lbl at="a1" d={20} x={1180} y={550} c={C.red} s={28} mono>origin: g = −10, side −, 10/5 = 2</Lbl>
      <Lbl at="a2" d={20} x={1180} y={600} c={C.gold} s={28} mono>(4, 3): g = 14, side +, 14/5 = 2.8</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- the three-class plane (recurring element 3)
export const TPL: Pl = {cx: 640, cy: 600, k: 115};
export const TBOX = boxPoly(-3.3, -2.7, 3.3, 3.3);
const halfPos = (L: Lin) => clipPoly(TBOX, L.w[0], L.w[1], L.b);
const ovrRegion = (k: number) => [0, 1, 2].filter(j => j !== k).reduce((poly, j) => clipPoly(poly, OVR[k].w[0] - OVR[j].w[0], OVR[k].w[1] - OVR[j].w[1], OVR[k].b - OVR[j].b), TBOX);
export const TriPts: React.FC<{sets: [number, number][][] | any; o?: (k: number) => number; pl?: Pl}> = ({sets, o = () => 1, pl = TPL}) => {
  const m = toS(pl);
  return <g>{(sets as [number, number][][]).map((g, k) => g.map((p, i) => <circle key={`${k}_${i}`} cx={m(p)[0]} cy={m(p)[1]} r={8} fill={CC[k]} stroke={C.bg} strokeWidth={2} opacity={o(k)} />))}</g>;
};
const Frame: React.FC<{pl?: Pl; o?: number}> = ({pl = TPL, o = 1}) => <path d={polyPath(TBOX, toS(pl))} fill="none" stroke={C.line} strokeWidth={2} opacity={o} />;

// ---------------------------------------------------------------- S0203 One hyperplane per class
export const S0203: React.FC = () => {
  const S = useS();
  const m = toS(TPL);
  const washO = S.lin('lines', 14) * (1 - S.lin('max', 14));
  const pos = OVR.map(halfPos);
  // overlap pockets and the region nobody claims
  const pockets = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => clipPoly(pos[i], OVR[j].w[0], OVR[j].w[1], OVR[j].b));
  const none = OVR.reduce((poly, L) => clipPoly(poly, -L.w[0], -L.w[1], -L.b), TBOX);
  const flash = S.on('clash') ? (0.35 + 0.25 * Math.sin((S.f - S.at('clash')) / 5)) * (1 - S.lin('max', 10)) : 0;
  return (
    <>
      <H color={C.amber}>One hyperplane per class</H>
      <Svg>
        <defs><clipPath id="tbox"><path d={polyPath(TBOX, m)} /></clipPath></defs>
        <g clipPath="url(#tbox)">
          {pos.map((poly, k) => <path key={k} d={polyPath(poly, m)} fill={rgba(CC[k], 0.12)} opacity={washO} />)}
          {flash > 0 ? [...pockets, none].map((poly, k) => <path key={'p' + k} d={polyPath(poly, m)} fill={rgba(C.red, flash)} />) : null}
          {S.on('max') ? [0, 1, 2].map(k => <path key={'r' + k} d={polyPath(ovrRegion(k), m)} fill={rgba(CC[k], 0.22)} stroke={C.gold} strokeWidth={5} opacity={S.lin('max', 16)} />) : null}
          {OVR.map((L, k) => { const [a, b] = lineEnds(L.w, L.b, -2.7, 3.3, -3.3, 3.3); return <line key={k} x1={m(a)[0]} y1={m(a)[1]} x2={m(b)[0]} y2={m(b)[1]} stroke={CC[k]} strokeWidth={3} opacity={S.lin('lines', 10, k * 12) * (1 - 0.6 * S.lin('max', 14))} />; })}
        </g>
        <Frame />
        <TriPts sets={TRI_X} />
      </Svg>
      <Lbl at="lines" d={10} x={1180} y={320} c={C.text} s={28}>one line per class: that class against the rest</Lbl>
      <Lbl at="clash" d={10} x={1180} y={400} c={C.red} s={28}>overlaps, or nobody: reject?</Lbl>
      <Lbl at="max" d={10} x={1180} y={480} c={C.gold} s={28}>usually: the largest discriminant wins</Lbl>
      <Lbl at="max" d={30} x={1180} y={526} c={C.dim} s={24}>K convex regions: a linear classifier</Lbl>
      <Illus x={1000} y={220} />
    </>
  );
};

// ---------------------------------------------------------------- S0204 One hyperplane per pair
const PPL: Pl = {cx: 640, cy: 600, k: 135};
const PBOX = boxPoly(-3.5, -2.3, 3.5, 2.3);
const CELL = 0.1;
const PCELLS = (() => { const out: {p: V2; k: number}[] = []; for (let x = -3.5; x < 3.5; x += CELL) for (let y = -2.3; y < 2.3; y += CELL) out.push({p: [x, y], k: pairArg([x + CELL / 2, y + CELL / 2])}); return out; })();
export const S0204: React.FC = () => {
  const S = useS();
  const m = toS(PPL);
  const failO = S.lin('fail', 12) * (1 - S.lin('pairs', 12));
  const turn = S.on('pairs') ? Math.min(2, Math.floor((S.f - S.at('pairs')) / 60)) : -1;
  const joined = S.lin('joined', 16);
  const restWrong = PW_ALL.map((p, t) => ((gLin(PW_REST, p) > 0 ? 1 : 0) !== (PW_LAB[t] === 0 ? 1 : 0)));
  const dimK = (k: number) => (turn < 0 || joined > 0 ? 1 : PAIRS[turn].i === k || PAIRS[turn].j === k ? 1 : 0.2);
  const poly = (n: number, cx: number, cy: number, r: number) => Array.from({length: n}, (_, i) => [cx + r * Math.cos(-Math.PI / 2 + (2 * Math.PI * i) / n), cy + r * Math.sin(-Math.PI / 2 + (2 * Math.PI * i) / n)]);
  const showN = S.on('count', 50) ? 10 : 3;
  const V = poly(showN, 1640, 810, showN === 3 ? 70 : 110);
  return (
    <>
      <H color={C.amber}>One hyperplane per pair</H>
      <Svg>
        <defs><clipPath id="pbox"><path d={polyPath(PBOX, m)} /></clipPath></defs>
        <g clipPath="url(#pbox)">
          {joined > 0 ? PCELLS.map((c, i) => <rect key={i} x={m([c.p[0], c.p[1] + CELL])[0]} y={m([c.p[0], c.p[1] + CELL])[1]} width={CELL * PPL.k + 0.6} height={CELL * PPL.k + 0.6} fill={rgba(CC[c.k], 0.2)} opacity={joined} />) : null}
          {failO > 0 ? (() => { const [a, b] = lineEnds(PW_REST.w, PW_REST.b, -2.3, 2.3, -3.5, 3.5); return <line x1={m(a)[0]} y1={m(a)[1]} x2={m(b)[0]} y2={m(b)[1]} stroke={C.red} strokeWidth={4} opacity={failO} />; })() : null}
          {PAIRS.map((q, k) => { const vis = turn >= k ? 1 : 0; if (!vis) return null; const [a, b] = lineEnds(q.L.w, q.L.b, -2.3, 2.3, -3.5, 3.5); return <line key={k} x1={m(a)[0]} y1={m(a)[1]} x2={m(b)[0]} y2={m(b)[1]} stroke={C.gold} strokeWidth={4} strokeDasharray={`${1500 * S.ease('pairs', 24, k * 60)} 1500`} opacity={joined > 0 ? 0.45 : 1} />; })}
        </g>
        <path d={polyPath(PBOX, m)} fill="none" stroke={C.line} strokeWidth={2} />
        {PW_X.map((g, k) => g.map((p, i) => { const t = PW_X.slice(0, k).reduce((a, q) => a + q.length, 0) + i; return <circle key={`${k}_${i}`} cx={m(p)[0]} cy={m(p)[1]} r={8} fill={CC[k]} stroke={failO > 0.5 && restWrong[t] ? C.red : C.bg} strokeWidth={failO > 0.5 && restWrong[t] ? 4 : 2} opacity={dimK(k)} />; }))}
        {S.on('count') ? <g opacity={S.lin('count', 12)}>
          {V.flatMap((a, i) => V.slice(i + 1).map((b, j) => <line key={`${i}_${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(C.gold, 0.55)} strokeWidth={1.5} />))}
          {V.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={C.gold} />)}
        </g> : null}
      </Svg>
      <Lbl at="fail" d={10} x={1180} y={300} c={C.red} s={26}>amber against the rest: no line works</Lbl>
      {turn >= 0 && !S.on('joined') ? <Txt x={1180} y={360} c={C.gold} s={28}>{['amber–teal', 'amber–green', 'teal–green'][turn]}</Txt> : null}
      <Lbl at="pairs" d={30} x={1180} y={410} c={C.dim} s={24}>each trained on its two classes only</Lbl>
      <Lbl at="joined" d={10} x={1180} y={480} c={C.text} s={28}>straight pieces, bent boundary</Lbl>
      <Lbl at="count" x={1460} y={620} c={C.text} s={26} mono>{showN === 3 ? 'K = 3: 3 lines' : 'K = 10: 45 lines'}</Lbl>
      <Lbl at="count" d={60} x={1460} y={660} c={C.dim} s={24} mono>K(K − 1)/2</Lbl>
      <Illus x={1000} y={240} />
    </>
  );
};

// ---------------------------------------------------------------- S0301 New inputs, same line
const RPL: Pl = {cx: 520, cy: 620, k: 140};
const QSEGS = contourSegs(gQuad, 0, [-2.4, -2.4, 2.4, 2.4], 90);
const BASIS: {name: string; f: (x: number) => number}[] = [
  {name: 'sin x', f: x => Math.sin(x * 2)}, {name: 'exp(−(x − m)²/c)', f: x => Math.exp(-((x - 1.5) ** 2) / 0.4)},
  {name: 'log x', f: x => Math.log(x + 0.05) / 2}, {name: '1(x > c)', f: x => (x > 1.6 ? 1 : 0)},
];
export const S0301: React.FC = () => {
  const S = useS();
  const m = toS(RPL);
  const chips = ['x₁', 'x₂', 'x₁²', 'x₂²', 'x₁x₂'];
  return (
    <>
      <H color={C.green}>New inputs, same line</H>
      <Svg>
        {RING_I.map((p, i) => <circle key={'i' + i} cx={m(p)[0]} cy={m(p)[1]} r={8} fill={C.amber} opacity={S.lin('ring', 10)} />)}
        {RING_O.map((p, i) => <circle key={'o' + i} cx={m(p)[0]} cy={m(p)[1]} r={8} fill={C.teal} opacity={S.lin('ring', 10)} />)}
        {S.on('ring', 40) ? QSEGS.map((sg, k) => <line key={k} x1={m(sg[0])[0]} y1={m(sg[0])[1]} x2={m(sg[1])[0]} y2={m(sg[1])[1]} stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={S.lin('ring', 20, 40)} />) : null}
        {S.on('basis') ? BASIS.map((b, k) => { const x0 = 1080 + k * 210, y0 = 760; return <g key={k} opacity={S.lin('basis', 10, k * 12)}>
          <line x1={x0} y1={y0 + 60} x2={x0 + 170} y2={y0 + 60} stroke={C.dim} strokeWidth={2} />
          <path d={Array.from({length: 81}, (_, i) => { const x = (3 * i) / 80; return `${i ? 'L' : 'M'}${x0 + x * 56},${y0 + 60 - b.f(x) * 55}`; }).join('')} fill="none" stroke={C.violet} strokeWidth={3.5} strokeDasharray={`${400 * S.ease('basis', 24, k * 12)} 400`} />
        </g>; }) : null}
      </Svg>
      <Lbl at="ring" d={50} x={1080} y={290} c={C.text} s={26}>a quadratic boundary: about d² weights</Lbl>
      {chips.map((c, k) => <In key={c} at="chips" d={k * 8} x={1080 + k * 140} y={400}><Chip color={k < 2 ? C.slate : C.gold} size={30} mono>{c}</Chip></In>)}
      <Lbl at="chips" d={50} x={1080} y={480} c={C.text} s={28}>z: five inputs; linear in z = curved in x</Lbl>
      {BASIS.map((b, k) => <Lbl key={b.name} at="basis" d={k * 12 + 10} x={1080 + k * 210} y={840} c={C.dim} s={20} mono>{b.name}</Lbl>)}
      <Lbl at="basis" d={60} x={1080} y={890} c={C.text} s={26}>a linear sum of nonlinear basis functions</Lbl>
      <Illus x={800} y={250} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 Pause: a class in the middle (lift onto the parabola)
const NX = (x: number) => 220 + x * 190, NZ = (z: number) => 900 - z * 13.5;
export const S0302: React.FC = () => {
  const S = useS();
  const lift = S.ease('lift', 40);
  const thr = S.on('thr') ? (S.on('thr', 40) ? 4 : 2) : -1;
  const pts = [...P2IN.map(x => ({x, c: 0})), ...P2OUT.map(x => ({x, c: 1}))];
  const wrong = (x: number, c: number) => thr > 0 && !S.on('lift') && c === 1 && (thr === 2 ? x > 2 : x < 4);
  return (
    <>
      <H color={C.green}>Pause: a class in the middle</H>
      <Lbl at="q" x={1460} y={460} c={C.text} s={28}>Class 1 between 2 and 4;</Lbl>
      <Lbl at="q" d={4} x={1460} y={498} c={C.text} s={28}>class 2 outside.</Lbl>
      <Lbl at="q" d={8} x={1460} y={552} c={C.gold} s={28}>One threshold?</Lbl>
      <Lbl at="q" d={12} x={1460} y={590} c={C.gold} s={28}>If not, what new input?</Lbl>
      <Svg>
        <line x1={NX(0) - 20} y1={NZ(0)} x2={NX(6) + 20} y2={NZ(0)} stroke={C.dim} strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5, 6].map(v => <g key={v}><line x1={NX(v)} y1={NZ(0)} x2={NX(v)} y2={NZ(0) + 10} stroke={C.dim} strokeWidth={2} /><text x={NX(v)} y={NZ(0) + 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
        {S.on('lift') ? <g opacity={S.lin('lift', 12)}>
          <line x1={NX(0)} y1={NZ(0)} x2={NX(0)} y2={NZ(36) - 10} stroke={C.dim} strokeWidth={3} />
          <text x={NX(0) + 12} y={NZ(36)} fill={C.dim} fontFamily={MONO} fontSize={24}>x²</text>
          <path d={Array.from({length: 61}, (_, i) => { const x = (6 * i) / 60; return `${i ? 'L' : 'M'}${NX(x)},${NZ(x * x)}`; }).join('')} fill="none" stroke={rgba(C.slate, 0.4)} strokeWidth={2} strokeDasharray="6 6" />
        </g> : null}
        {S.on('sep') ? <line x1={NX(1.2)} y1={NZ(6 * 1.2 - 8)} x2={NX(6)} y2={NZ(28)} stroke={C.gold} strokeWidth={5} opacity={S.lin('sep', 14)} /> : null}
        {thr > 0 && !S.on('lift') ? <line x1={NX(thr)} y1={NZ(0) - 120} x2={NX(thr)} y2={NZ(0) + 20} stroke={C.gold} strokeWidth={4} /> : null}
        {pts.map(p => <circle key={p.x} cx={NX(p.x)} cy={NZ(p.x * p.x * lift)} r={11} fill={p.c ? C.teal : C.amber} stroke={wrong(p.x, p.c) ? C.red : C.bg} strokeWidth={wrong(p.x, p.c) ? 5 : 2} />)}
      </Svg>
      <Lbl at="thr" d={10} x={1460} y={670} c={C.red} s={26}>one threshold: 2 pieces; need 3</Lbl>
      <Lbl at="lift" d={30} x={1460} y={730} c={C.text} s={28}>add x² as an input</Lbl>
      <Lbl at="sep" d={10} x={1460} y={790} c={C.gold} s={28} mono>−x² + 6x − 8 &gt; 0</Lbl>
      <Lbl at="sep" d={20} x={1460} y={836} c={C.gold} s={28} mono>= −(x − 2)(x − 4)</Lbl>
      <Lbl at="sep" d={30} x={1460} y={890} c={C.dim} s={24}>straight in (x, x²); curved in x</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};
