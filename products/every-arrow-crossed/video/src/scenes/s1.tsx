// Scenes for section 1: The double-V (S1-1 … S1-4)
import React from 'react';
import {C, MONO, rgba, useS, Svg} from '../kit';
import {Illus} from '../fx';
import {useP, txt, lerp, clamp01, Lab, Cap, DoubleV, VG, Rover, StatusBoard} from '../motifs';

const V1 = {x: 114, y: 200, s: 0.95};
const g = (x: number, y: number, v = V1) => ({x: v.x + x * v.s, y: v.y + y * v.s});
const keys5 = (S: ReturnType<typeof useS>, ks: string[]) => ks.map(k => (S.on(k) ? S.sp(k) : 0));

// ---------------------------------------------------------------- S1-1 · Going down: models
export const F03: React.FC = () => {
  const {S, e} = useP();
  const draw = e('0.80s', 40);
  const lit = e('6.96s', 24);
  const boxL = keys5(S, ['11.20s', '12.80s', '14.24s', '15.36s', '18.00s']);
  const rules = e('20.40s', 30);
  const tabL = [0, 1, 2, 3, 4].map(i => (S.on('22.96s', i * 6) ? S.sp('22.96s', i * 6) : 0));
  const glint = S.on('26.24s') ? Math.sin(clamp01(S.lin('26.24s', 18)) * Math.PI) : 0;
  return (
    <>
      <Lab x={960} y={118} a="c" at="0.80s" s={46} w={800}>double-V</Lab>
      <Svg>
        <DoubleV {...V1} strokeL={draw} colL={lit} rDash strokeR={draw} boxL={boxL} tabL={tabL} tabR={0} boxR={0} rules={rules} cross={0} />
        {glint > 0 ? <path d={`M860,690 Q920,698 1070,590 L1390,50`} transform={`translate(${V1.x} ${V1.y}) scale(${V1.s})`} fill="none" stroke={C.dim} strokeWidth={6} strokeDasharray="14 14" opacity={glint} /> : null}
      </Svg>
      <Lab x={g(330, 0).x} y={160} a="c" at="6.96s" s={32} c={C.violet} w={700} out="20.40s">design phase</Lab>
      <Cap x={960} y={905} a="c" at="3.68s" s={28}>after Carnegie Mellon's Software Engineering Institute</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 · Coming back up: parts clicking together up the stroke
const NB = [1, 1, 2, 3, 6];
const blk = (i: number) => {
  const x0 = VG.rx(i) + VG.bw / 2 + 24, W = 186, gap = 6, n = NB[i];
  const w = (W - gap * (n - 1)) / n;
  return Array.from({length: n}, (_, j) => ({x: x0 + j * (w + gap), w}));
};
export const F04: React.FC = () => {
  const {S, e, l} = useP();
  const rise = e('0.24s', 40);
  const ks = ['11.76s', '9.36s', '6.80s', '4.16s', '2.80s'];
  const boxR = keys5(S, ks);
  const out = 1 - l('s2', 14);
  const tabR = [S.on('21.28s') ? S.sp('21.28s') : 0, S.on('18.56s') ? S.sp('18.56s') : 0, S.on('17.48s', 6) ? S.sp('17.48s', 6) : 0, S.on('17.48s') ? S.sp('17.48s') : 0, S.on('16.24s') ? S.sp('16.24s') : 0];
  const big = e('21.28s', 16);
  // the blocks: find the latest transition
  let lvl = -1, t = 1;
  for (let i = 0; i <= 3; i++) if (S.on(ks[i])) { lvl = i; t = S.ease(ks[i], 20); break; }
  const blocks: React.ReactNode[] = [];
  const BH = 30;
  if (S.on(ks[4]) && out > 0) {
    if (lvl < 0) {
      const p = S.sp(ks[4]);
      blk(4).forEach((b, j) => blocks.push(<rect key={j} x={b.x} y={VG.y(4) - BH / 2 - (1 - p) * 30} width={b.w} height={BH} rx={5} fill={rgba(C.blue, 0.35)} stroke={C.blue} strokeWidth={3} opacity={p} />));
    } else {
      const src = blk(lvl + 1), dst = blk(lvl);
      const ns = src.length, nd = dst.length;
      src.forEach((b, j) => {
        const d = Math.floor((j * nd) / ns);
        const members = src.map((_, k) => k).filter(k => Math.floor((k * nd) / ns) === d);
        const q = members.indexOf(j), m = members.length;
        const tx = dst[d].x + (q * dst[d].w) / m, tw = dst[d].w / m;
        const x = lerp(b.x, tx, t), w = lerp(b.w, tw, t), y = lerp(VG.y(lvl + 1), VG.y(lvl), t) - BH / 2;
        const vo = lvl === 0 ? 1 - clamp01((t - 0.6) / 0.4) : 1;
        blocks.push(<rect key={'s' + j} x={x} y={y} width={w} height={BH} rx={5} fill={rgba(C.blue, 0.35)} stroke={C.blue} strokeWidth={3} opacity={vo} />);
      });
      if (lvl === 0 && t > 0.6) blocks.push(<Rover key="rv" x={dst[0].x + 93} y={VG.y(0) + 46} s={0.75} o={clamp01((t - 0.6) / 0.4)} />);
    }
  }
  return (
    <>
      <Lab x={960} y={118} a="c" s={46} w={800}>double-V</Lab>
      <Lab x={g(1390, 0).x} y={160} a="c" at="0.24s" s={32} c={C.blue} w={700} out="s2">integration</Lab>
      <Svg>
        <DoubleV {...V1} rDash rSolid={rise} boxR={boxR} tabR={tabR} rules={1} cross={0} bigAcc={big} />
        <g transform={`translate(${V1.x} ${V1.y}) scale(${V1.s})`} opacity={out}>{blocks}</g>
      </Svg>
      {S.on('11.76s') && out > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: out}}><Illus x={1590} y={150} at="11.76s" d={10} /></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-3 · Two more pieces: dotted threads, the dashed line
export const F05: React.FC = () => {
  const {S, e, l} = useP();
  const settle = e('1.60s', 24);
  const s = lerp(0.97, 0.95, settle);
  const V = {x: (1920 - 1780 * s) / 2, y: 200, s};
  const cross = [e('s1', 18), e('5.76s', 18), e('7.36s', 14), e('7.36s', 14, 5), e('7.36s', 14, 10)];
  const split = e('8.48s', 24);
  return (
    <>
      <Svg>
        <DoubleV {...V} rules={1} cross={cross} split={split} washV={l('11.04s', 18)} washA={l('15.28s', 18)} />
      </Svg>
      <Lab x={960} y={905} a="c" at="11.04s" s={38} w={700}><span style={{color: C.teal}}>verification:</span> did we build the system right?</Lab>
      <Lab x={960} y={128} a="c" at="15.28s" s={38} w={700}><span style={{color: C.slate}}>validation:</span> did we build the right system?</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S1-4 · What it takes for granted: fine print under the V
export const F06: React.FC = () => {
  const {S, e, l} = useP();
  const sh = e('1.44s', 26);
  const V = {x: lerp(V1.x, 408, sh), y: lerp(V1.y, 150, sh), s: lerp(V1.s, 0.62, sh)};
  const G = (x: number, y: number) => ({x: V.x + x * V.s, y: V.y + y * V.s});
  const snap = S.on('19.20s') ? S.ease('19.20s', 30) : 0;
  const board = e('23.20s', 30);
  const tTab = G(354, 455), cMid = G(860, 455);
  const aL = G(770, 672), aR = G(950, 672), acc = G(1678, 50 + 21);
  const YB = 650;
  // a hairline that draws on k and snaps (curls away) on 19.20 s
  const hair = (x1: number, y1: number, x2: number, y2: number, k: string, id: string) => {
    const p = e(k, 18);
    if (p <= 0) return null;
    const mx = lerp(x1, x2, 0.5), my = lerp(y1, y2, 0.5);
    const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
    if (snap <= 0) return <line key={id} x1={x1} y1={y1} x2={ex} y2={ey} stroke={C.text} strokeWidth={2.5} opacity={0.85} />;
    const o = 1 - snap;
    return (
      <g key={id} opacity={o}>
        <line x1={x1} y1={y1} x2={mx} y2={my} stroke={C.red} strokeWidth={2.5} transform={`rotate(${-50 * snap} ${x1} ${y1})`} />
        <line x1={mx} y1={my} x2={x2} y2={y2} stroke={C.red} strokeWidth={2.5} transform={`rotate(${50 * snap} ${x2} ${y2})`} />
      </g>
    );
  };
  const glow1 = l('6.40s', 14) * (1 - snap);
  return (
    <>
      <Svg>
        <DoubleV {...V} rules={0} cross={1} />
        {glow1 > 0 ? <line x1={G(708, 455).x} y1={cMid.y} x2={G(1012, 455).x} y2={cMid.y} stroke={C.teal} strokeWidth={4} strokeDasharray="3 8" strokeLinecap="round" opacity={glow1} /> : null}
        {hair(380, YB - 14, tTab.x, tTab.y + 14, '6.40s', 'h1')}
        {hair(960, YB - 14, aL.x, aL.y, '10.80s', 'h2a')}
        {hair(960, YB - 14, aR.x, aR.y, '10.80s', 'h2b')}
        {hair(1540, YB - 14, acc.x, acc.y + 6, '16.08s', 'h3')}
      </Svg>
      <Lab x={150} y={YB} at="s1" s={32} maxW={480}><span style={{...txt(30, 700, C.dim, true)}}>1</span> · each test relates to its model or part</Lab>
      <Lab x={720} y={YB} at="s2" s={32} maxW={480}><span style={{...txt(30, 700, C.dim, true)}}>2</span> · we know how models are made and how parts relate</Lab>
      <Lab x={1290} y={YB} at="s3" s={32} maxW={480}><span style={{...txt(30, 700, C.dim, true)}}>3</span> · passing the tests is evidence that reduces risk</Lab>
      <StatusBoard draw={board} />
    </>
  );
};
