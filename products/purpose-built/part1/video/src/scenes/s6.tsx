// Scenes for section 6: Principles (S6-1 … S6-4)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Hex, HEXW, Bee, Mite, MiniChip, Mark, Draw, lerp, clamp01, mix, bump, txt, WAX, HONEY} from '../motifs';
import {rnd} from '../kit';
import {MONO} from '../kit';

// ---------------------------------------------------------------- S6-1: a jigsaw whose tabs reshape as the project moves
type Pt = [number, number];
type Shape = {c: number; w: number; h: number};
const P = 170, OX = 330, OY = 300;
/** Points along an edge from p0 to p1 with a tab bulging toward n = (dy, -dx) * sign. */
const edgePts = (p0: Pt, p1: Pt, sign: number, sh: Shape, crush = 0): Pt[] => {
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy);
  const ux = dx / L, uy = dy / L, nx = uy, ny = -ux;
  const h = sh.h * (1 - crush) * sign;
  const at = (t: number, k: number): Pt => [p0[0] + ux * t * L + nx * k * L, p0[1] + uy * t * L + ny * k * L];
  const cub = (a: Pt, b: Pt, c: Pt, d: Pt, n: number): Pt[] => Array.from({length: n}, (_, i) => {
    const t = (i + 1) / n, m = 1 - t;
    return [m * m * m * a[0] + 3 * m * m * t * b[0] + 3 * m * t * t * c[0] + t * t * t * d[0], m * m * m * a[1] + 3 * m * m * t * b[1] + 3 * m * t * t * c[1] + t * t * t * d[1]];
  });
  const A = at(sh.c - sh.w / 2, 0), T = at(sh.c, h), B = at(sh.c + sh.w / 2, 0);
  return [p0, A, ...cub(A, at(sh.c - sh.w, h * 0.6), at(sh.c - sh.w * 0.9, h * 1.1), T, 10), ...cub(T, at(sh.c + sh.w * 0.9, h * 1.1), at(sh.c + sh.w, h * 0.6), B, 10), p1];
};
// interior edges: 3 horizontal (between rows, one per column), 4 vertical (two per row)
const EDGES = [
  {k: 'h', r: 0, c: 0, s: 1}, {k: 'v', r: 0, c: 0, s: -1}, {k: 'h', r: 0, c: 1, s: -1}, {k: 'v', r: 1, c: 0, s: 1},
  {k: 'h', r: 0, c: 2, s: 1}, {k: 'v', r: 0, c: 1, s: 1}, {k: 'v', r: 1, c: 1, s: -1},
];
const BASE: Shape = {c: 0.5, w: 0.26, h: 0.2};
const ALT: Shape[] = [{c: 0.38, w: 0.22, h: 0.24}, {c: 0.6, w: 0.3, h: 0.17}, {c: 0.45, w: 0.2, h: 0.26}, {c: 0.62, w: 0.24, h: 0.2}, {c: 0.4, w: 0.3, h: 0.18}, {c: 0.55, w: 0.2, h: 0.25}, {c: 0.42, w: 0.26, h: 0.22}];
const mixSh = (a: Shape, b: Shape, t: number): Shape => ({c: lerp(a.c, b.c, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t)});
const piecePts = (r: number, c: number, shapes: Shape[], crush = 0): Pt[] => {
  const x = OX + c * P, y = OY + r * P;
  const find = (k: string, rr: number, cc: number) => EDGES.findIndex(e => e.k === k && e.r === rr && e.c === cc);
  const pts: Pt[] = [];
  // top: L→R
  if (r === 0) pts.push([x, y]); else { const i = find('h', r - 1, c); pts.push(...edgePts([x, y], [x + P, y], EDGES[i].s, shapes[i], crush)); }
  // right: T→B
  if (c === 2) pts.push([x + P, y]); else { const i = find('v', r, c); pts.push(...edgePts([x + P, y], [x + P, y + P], EDGES[i].s, shapes[i], crush)); }
  // bottom: R→L (reverse of the canonical L→R edge)
  if (r === 1) pts.push([x + P, y + P]); else { const i = find('h', r, c); pts.push(...edgePts([x, y + P], [x + P, y + P], EDGES[i].s, shapes[i], crush).reverse()); }
  // left: B→T (reverse of canonical T→B)
  if (c === 0) pts.push([x, y + P]); else { const i = find('v', r, c - 1); pts.push(...edgePts([x, y], [x, y + P], EDGES[i].s, shapes[i], crush).reverse()); }
  return pts;
};
const toD = (pts: Pt[]) => 'M' + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L') + ' Z';
const Picture: React.FC = () => (
  <g>
    <rect x={OX - 40} y={OY - 40} width={3 * P + 80} height={2 * P + 80} fill={rgba(C.blue, 0.55)} />
    <path d={`M${OX - 40},${OY + 200} Q${OX + 120},${OY + 90} ${OX + 260},${OY + 170} T${OX + 3 * P + 40},${OY + 150} L${OX + 3 * P + 40},${OY + 2 * P + 40} L${OX - 40},${OY + 2 * P + 40} Z`} fill={rgba(C.teal, 0.8)} />
    <path d={`M${OX - 40},${OY + 270} Q${OX + 200},${OY + 230} ${OX + 330},${OY + 262} T${OX + 3 * P + 40},${OY + 250} L${OX + 3 * P + 40},${OY + 2 * P + 40} L${OX - 40},${OY + 2 * P + 40} Z`} fill={rgba(C.slate, 0.85)} />
    <circle cx={OX + 400} cy={OY + 70} r={38} fill={rgba(C.text, 0.85)} />
  </g>
);
const STAGES: [string, string][] = [['conception', '13.32s'], ['prototyping', '14.28s'], ['bring-up', '15.28s'], ['debugging', '16.04s'], ['testing', '17.00s'], ['release', '17.72s'], ['maintenance', '18.52s']];
const TY = 790;
const stX = (i: number) => 230 + i * 240;
export const F18: React.FC = () => {
  const S = useS();
  // tab shapes: each stop reshapes one edge; after "fitting" they keep cycling
  const loopT = S.on('24.48s') ? (S.f - S.at('24.48s')) / 30 : 0;
  const shapes = EDGES.map((_, i) => {
    let sh = BASE;
    if (S.on(STAGES[i][1])) sh = mixSh(BASE, ALT[i], S.ease(STAGES[i][1], 14));
    if (loopT > 0) sh = mixSh(sh, ALT[(i + 3) % 7], 0.5 + 0.5 * Math.sin(loopT * 2 + i));
    return sh;
  });
  const click = S.ease('6.16s', 12);
  const force = S.ease('7.28s', 10) * (1 - S.ease('10.72s', 12));
  const press = S.ease('7.84s', 8) * (1 - S.ease('10.72s', 12));
  const trackIn = S.ease('12.00s', 18);
  const round = S.ease('19.36s', 22);
  // cursor: to each stop, then round the loop
  let cx = stX(0), cy = TY;
  STAGES.forEach(([, k], i) => { if (S.on(k)) { const p = S.ease(k, 10); cx = lerp(i ? stX(i - 1) : stX(0), stX(i), p); } });
  if (loopT > 0) {
    // loop: right along the track, up and back along the return line
    const L1 = stX(6) - stX(0), per = 2 * L1 + 2 * 100;
    const d = ((loopT * 380) + (stX(6) - stX(0))) % per;
    if (d < L1) { cx = stX(0) + d; cy = TY; } else if (d < L1 + 100) { cx = stX(6) + 40 * Math.sin(((d - L1) / 100) * Math.PI); cy = TY - (d - L1); } else if (d < 2 * L1 + 100) { cx = stX(6) - (d - L1 - 100); cy = TY - 100; } else { cx = stX(0) - 40 * Math.sin(((d - 2 * L1 - 100) / 100) * Math.PI); cy = TY - 100 + (d - 2 * L1 - 100); }
  }
  const finalX = lerp(1880, 1560, S.ease('21.04s', 40));
  return (
    <>
      <H color={C.blue} at="0.30s">A puzzle that keeps changing</H>
      <Svg>
        <defs>
          {[0, 1].map(r => [0, 1, 2].map(c => <clipPath key={`${r}${c}`} id={`pz${r}${c}`}><path d={toD(piecePts(r, c, shapes, r === 1 && c === 2 ? press : 0))} /></clipPath>))}
        </defs>
        {S.on('3.76s') ? [0, 1].map(r => [0, 1, 2].map(c => {
          const i = r * 3 + c;
          const forced = r === 1 && c === 2;
          const sep = (1 - click) * 14;
          const dx = (c - 1) * sep + (forced ? 14 * press : 0), dy = (r - 0.5) * sep + (forced ? -70 * force * (1 - press) + 10 * press : 0);
          const rot = forced ? 180 * Math.min(1, force * 1.2) * (S.on('10.72s') ? 1 - S.ease('10.72s', 12) : 1) : 0;
          const pcx = OX + c * P + P / 2, pcy = OY + r * P + P / 2;
          return (
            <g key={i} opacity={S.lin('3.76s', 8, i * 2)} transform={`translate(${dx},${dy}) rotate(${rot} ${pcx} ${pcy})`}>
              <g clipPath={`url(#pz${r}${c})`}><Picture /></g>
              <path d={toD(piecePts(r, c, shapes, forced ? press : 0))} fill="none" stroke={forced && press > 0.5 ? C.red : C.bg} strokeWidth={4} strokeLinejoin="round" />
            </g>
          );
        })) : null}
        {/* the picture on the box */}
        {S.on('9.92s') ? (
          <g opacity={0.55 * S.lin('9.92s', 12)} transform={`translate(${1250 - OX * 0.6},${300 - OY * 0.6}) scale(0.6)`}>
            <clipPath id="boxpic"><rect x={OX} y={OY} width={3 * P} height={2 * P} rx={10} /></clipPath>
            <g clipPath="url(#boxpic)"><Picture /></g>
          </g>
        ) : null}
        {/* the track, the stops, and the loop */}
        {trackIn > 0 ? <line x1={stX(0) - 40} y1={TY} x2={lerp(stX(0) - 40, stX(6) + 40, trackIn)} y2={TY} stroke={C.dim} strokeWidth={6} strokeLinecap="round" /> : null}
        {round > 0 ? <Draw d={`M${stX(6) + 40},${TY} Q${stX(6) + 90},${TY} ${stX(6) + 90},${TY - 50} Q${stX(6) + 90},${TY - 100} ${stX(6) + 40},${TY - 100} L${stX(0) - 40},${TY - 100} Q${stX(0) - 90},${TY - 100} ${stX(0) - 90},${TY - 50} Q${stX(0) - 90},${TY} ${stX(0) - 40},${TY}`} p={round} c={C.dim} w={6} len={3600} /> : null}
        {trackIn > 0 ? STAGES.map(([, k], i) => <circle key={i} cx={stX(i)} cy={TY} r={10} fill={S.on(k) ? C.gold : C.line} />) : null}
        {S.on('13.32s') ? <circle cx={cx} cy={cy} r={18} fill={C.gold} stroke={C.bg} strokeWidth={4} /> : null}
      </Svg>
      {STAGES.map(([t, k], i) => <Lb key={t} at={k} x={stX(i) - 120} y={TY + 26} w={240} center s={27} c={C.text} wt={600}>{t}</Lb>)}
      <Lb at="9.92s" x={1250} y={530} s={28} c={C.dim} wt={600}>picture on the box</Lb>
      <Lb at="7.84s" x={OX + 3 * P + 40} y={OY + P + 60} s={30} c={C.red} out="10.72s">forced</Lb>
      {S.on('21.04s') ? <div style={{position: 'absolute', left: finalX, top: 610, ...txt(28, 700, C.dim), padding: '8px 16px', borderRadius: 12, border: `2.5px dashed ${rgba(C.dim, 0.6)}`, opacity: S.lin('21.04s', 10) * (1 - 0.5 * S.ease('24.48s', 20))}}>final version?</div> : null}
      <Lb at="27.52s" x={1250} y={600} s={36} c={C.text}>no final picture</Lb>
      <Illus x={OX + 3 * P + 30} y={OY + 2 * P - 34} t="illustration" at="3.76s" />
    </>
  );
};

// ---------------------------------------------------------------- S6-2: frames hung with bee space between them
const FR = {y: 420, h: 380};
/** A hive frame: top bar with lugs, a grid of cells; data fill 0..1. */
const Frame: React.FC<{x: number; y: number; w: number; h: number; c?: string; data?: number; o?: number; label?: string}> = ({x, y, w, h, c = C.blue, data = 0, o = 1, label}) => {
  const r = 24;
  const cols = Math.floor((w - 30) / HEXW(r)), rows = Math.floor((h - 80) / (1.5 * r));
  return (
    <g opacity={o}>
      <rect x={x - 26} y={y - 18} width={w + 52} height={20} rx={5} fill={rgba(WAX, 0.5)} stroke={WAX} strokeWidth={3} />
      <rect x={x} y={y} width={w} height={h} rx={8} fill={rgba(c, 0.06)} stroke={c} strokeWidth={4} />
      {Array.from({length: rows}, (_, rr) => Array.from({length: cols - (rr % 2)}, (_, cc) => (
        <Hex key={`${rr}-${cc}`} x={x + 22 + HEXW(r) / 2 + cc * HEXW(r) + (rr % 2) * HEXW(r) / 2} y={y + 70 + rr * 1.5 * r} r={r} fill={data > 0 ? HONEY : null} fo={0.45 * data} sw={2} />
      )))}
      {label ? <Tx x={x + w / 2} y={y + 42} s={26} c={C.text} w={800}>{label}</Tx> : null}
    </g>
  );
};
export const F19: React.FC = () => {
  const S = useS();
  const BX = 380, BW = 860;
  const lower = S.ease('4.32s', 22);
  const gap = S.ease('10.56s', 16);
  const out = S.ease('16.64s', 16);
  const inn = S.ease('17.40s', 18);
  const swap = S.ease('14.80s', 18);
  const F1x = lerp(450, 430, gap), F2x = lerp(810, 830, gap), FW = 360 - 20 * gap;
  const brighten = S.ease('35.84s', 12);
  const cmpLift = S.ease('26.00s', 18);
  return (
    <>
      <H color={C.teal} at="0.30s">Cut where things change</H>
      <Svg>
        {S.on('1.28s') ? (
          <g opacity={S.lin('1.28s', 12)}>
            <rect x={BX} y={360} width={BW} height={580} rx={12} fill={rgba(WAX, 0.05)} stroke={WAX} strokeWidth={5} />
          </g>
        ) : null}
        {/* chips on the floor */}
        {S.on('1.28s') ? (
          <g>
            <g opacity={(1 - swap) * S.lin('1.28s', 12)} transform={`translate(${-160 * swap},0)`}><MiniChip x={620} y={880} s={1.5} light={brighten} /></g>
            {swap > 0 ? <g opacity={swap} transform={`translate(${160 * (1 - swap)},0)`}><MiniChip x={620} y={880} s={1.5} light={brighten} /></g> : null}
            <MiniChip x={1010} y={880} s={1.5} light={brighten} o={S.lin('1.28s', 12)} />
          </g>
        ) : null}
        {/* rails */}
        {S.on('9.84s') ? <g opacity={S.lin('9.84s', 10)}><rect x={BX + 10} y={392} width={BW - 20} height={12} rx={4} fill={C.teal} /></g> : null}
        {/* the frames */}
        {S.on('4.32s') ? (
          <g>
            <Frame x={F1x} y={lerp(120, FR.y, lower) - 300 * out} w={FW} h={FR.h} data={S.ease('6.48s', 14)} o={1 - out} label="sensor module" />
            {inn > 0 ? <Frame x={F1x} y={lerp(FR.y - 260, FR.y, inn)} w={FW} h={FR.h} c={C.gold} data={1} o={inn} label="sensor module" /> : null}
            <Frame x={F2x} y={lerp(120, FR.y, lower)} w={FW} h={FR.h} data={S.ease('6.48s', 14)} label="comms module" o={S.lin('4.32s', 10)} />
          </g>
        ) : null}
        {/* the application across the top of the rails */}
        {S.on('13.20s') ? <g opacity={S.lin('13.20s', 10)}><rect x={BX + 10} y={300} width={BW - 20} height={64} rx={12} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} /><Tx x={BX + BW / 2} y={343} s={30} c={C.text} w={800}>application</Tx></g> : null}
        {S.on('20.56s') ? <g opacity={S.lin('20.56s', 8)}><Mark x={F2x + FW - 30} y={FR.y + 40} ok /><Mark x={BX + BW - 40} y={332} ok /></g> : null}
        {/* the cut */}
        {S.on('29.44s') ? <Draw d={`M810,930 L810,${FR.y - 30}`} p={S.ease('29.44s', 24)} c={C.text} w={4} dash="12 10" /> : null}
        {/* comparison: frames glued together */}
        {S.on('22.24s') ? (
          <g opacity={S.lin('22.24s', 12)}>
            <rect x={1420} y={440} width={380} height={360} rx={12} fill={rgba(WAX, 0.04)} stroke={rgba(WAX, 0.6)} strokeWidth={3} />
            <g transform={`translate(0,${-110 * cmpLift})`}>
              <rect x={1450} y={510} width={160} height={260} rx={6} fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={3} />
              <rect x={1610} y={510} width={160} height={260} rx={6} fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={3} />
              <rect x={1600} y={510} width={20} height={260} fill={HONEY} fillOpacity={0.8} />
            </g>
            {S.on('26.00s') ? <Mark x={1440} y={880} s={1} o={S.lin('26.00s', 10, 10)} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="1.28s" x={520} y={940} s={26} c={C.slate} wt={700}>{swap > 0.5 ? 'sensor Z' : 'sensor X'}</Lb>
      <Lb at="1.28s" x={920} y={940} s={26} c={C.slate} wt={700}>channel Y</Lb>
      <Lb at="9.84s" x={100} y={378} s={28} c={C.teal}>interfaces</Lb>
      <Lb at="10.56s" x={720} y={816} w={180} center s={24} c={WAX} wt={700} out="29.44s">bee space</Lb>
      <Lb at="6.48s" x={100} y={560} s={26} c={C.dim} wt={600}>hidden data</Lb>
      <Lb at="22.24s" x={1420} y={812} s={28} c={C.text}>tight: no gap</Lb>
      <Lb at="26.00s" x={1470} y={862} s={26} c={C.red}>both lift out</Lb>
      <Lb at="22.24s" x={1420} y={912} s={26} c={C.dim} wt={600}>change one area, trust</Lb>
      <Lb at="22.24s" x={1420} y={946} s={26} c={C.dim} wt={600}>the others won't break</Lb>
      <Lb at="37.76s" x={100} y={980} w={1300} s={34} c={C.text}>two physical things, two modules</Lb>
      <Illus x={100} y={260} t="illustration" at="1.28s" />
    </>
  );
};

// ---------------------------------------------------------------- S6-3: a mite found early; a comment struck and replaced
const STOPS = ['writing', 'testing', 'release', 'field'];
export const F20: React.FC = () => {
  const S = useS();
  const lift = S.ease('0.56s', 22);
  const ring = S.ease('2.92s', 12);
  const card = S.ease('8.80s', 14);
  const doc = S.ease('12.88s', 12);
  const blur = S.ease('24.80s', 18);
  const struck = S.on('19.20s');
  const drop = S.ease('29.28s', 18);
  const FX = 150, FY = 300, FW = 320, FH = 260;
  const r = 24;
  const cells: [number, number][] = [];
  for (let rr = 0; rr < 5; rr++) for (let cc = 0; cc < 6 - (rr % 2); cc++) cells.push([FX + 30 + cc * HEXW(r) + (rr % 2) * HEXW(r) / 2, FY + 46 + rr * 1.5 * r]);
  const TX = 160, TYY = 760;
  return (
    <>
      <H color={C.green} at="0.30s">Tests, and comments for future you</H>
      <Svg>
        {/* the sensor frame, lifted out alone onto a stand */}
        <g transform={`translate(0,${(1 - lift) * -120})`} opacity={Math.min(1, lift * 1.5)}>
          <rect x={FX - 24} y={FY - 18} width={FW + 48} height={20} rx={5} fill={rgba(WAX, 0.5)} stroke={WAX} strokeWidth={3} />
          <rect x={FX} y={FY} width={FW} height={FH} rx={8} fill={rgba(C.blue, 0.06)} stroke={C.blue} strokeWidth={4} />
          {cells.map(([x, y], i) => <Hex key={i} x={x} y={y} r={r} fill={HONEY} fo={0.4} sw={2} />)}
        </g>
        <path d={`M${FX + 40},${FY + FH + 6} L${FX + 20},${FY + FH + 70} M${FX + FW - 40},${FY + FH + 6} L${FX + FW - 20},${FY + FH + 70} M${FX},${FY + FH + 8} L${FX + FW},${FY + FH + 8}`} stroke={C.dim} strokeWidth={5} strokeLinecap="round" opacity={lift} />
        {S.on('2.56s') ? <Mite x={cells[8][0]} y={cells[8][1]} s={1.2} o={S.lin('2.56s', 8)} /> : null}
        {ring > 0 ? <circle cx={cells[8][0]} cy={cells[8][1]} r={lerp(80, 28, ring)} fill="none" stroke={C.green} strokeWidth={4} opacity={ring} /> : null}
        {/* the mite left alone: the spoiled patch grows at each stop */}
        {S.on('5.60s') ? (
          <g opacity={S.lin('5.60s', 12)}>
            <line x1={TX} y1={TYY} x2={TX + 3 * 230 + 160} y2={TYY} stroke={C.dim} strokeWidth={4} />
            {STOPS.map((t, k) => {
              const x0 = TX + k * 230, y0 = TYY + 24;
              const show = S.ease('6.96s', 12, k * 6);
              const n = [1, 4, 9, 15][k];
              const sc: [number, number][] = [];
              for (let rr = 0; rr < 4; rr++) for (let cc = 0; cc < 5 - (rr % 2); cc++) sc.push([x0 + 22 + cc * HEXW(14) + (rr % 2) * HEXW(14) / 2, y0 + 22 + rr * 21]);
              return (
                <g key={t}>
                  <circle cx={x0 + 80} cy={TYY} r={9} fill={C.dim} />
                  <rect x={x0} y={y0} width={160} height={104} rx={6} fill={rgba(C.blue, 0.05)} stroke={C.blue} strokeWidth={2.5} />
                  {sc.map(([x, y], i) => <Hex key={i} x={x} y={y} r={14} fill={i < n * show ? '#3a2a2a' : HONEY} fo={i < n * show ? 0.95 : 0.4} stroke={i < n * show ? C.red : WAX} sw={1.5} />)}
                </g>
              );
            })}
          </g>
        ) : null}
      </Svg>
      {STOPS.map((t, k) => <Lb key={t} at="5.60s" x={TX + k * 230} y={TYY + 140} w={160} center s={26} c={C.text} wt={600}>{t}</Lb>)}
      <Lb at="4.48s" x={FX - 30} y={FY + FH + 90} s={30} c={C.green}>caught before release: a gift</Lb>
      <Lb at="6.96s" x={TX} y={TYY - 50} s={26} c={C.dim} wt={600}>left alone, it spreads</Lb>
      {/* the test card, clipped to the frame */}
      {card > 0 ? (
        <div style={{position: 'absolute', left: FX + FW + 40, top: FY - 10, width: 430, opacity: card, transform: `translateX(${(1 - card) * 40}px)`, padding: '14px 20px', borderRadius: 14, border: `3px solid ${C.green}`, background: rgba(C.panel2, 0.9)}}>
          <div style={txt(26, 800, C.green)}>tests</div>
          {['reads a value in range', 'rejects a bad reading', 'recovers after a fault'].map((t, i) => (
            <div key={t} style={{marginTop: 12, height: 32, position: 'relative'}}>
              <div style={{position: 'absolute', top: 10, height: 12, width: `${86 - i * 10}%`, borderRadius: 6, background: rgba(C.text, 0.25), opacity: 1 - doc}} />
              <div style={{...txt(26, 600, C.text), opacity: doc}}>✓ {t}</div>
            </div>
          ))}
        </div>
      ) : null}
      <Lb at="12.88s" x={FX + FW + 40} y={FY + 210} s={28} c={C.green}>tests document it too</Lb>
      {/* the code card */}
      <In at="16.48s" x={1080} y={420} w={740}>
        <div style={{padding: '22px 28px', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`, minHeight: 300}}>
          {[0, 1].map(i => <div key={'a' + i} style={{height: 14, borderRadius: 7, margin: '14px 0', width: `${70 - i * 20}%`, background: rgba(C.text, 0.3), filter: `blur(${4 * blur}px)`, opacity: 1 - 0.5 * blur}} />)}
          {S.on('28.24s') ? <div style={{...txt(28, 600, C.blue, true), opacity: S.lin('28.24s', 10), margin: '8px 0'}}>// …what this does, and why</div> : null}
          <div style={{...txt(30, 500, C.text, true), whiteSpace: 'pre', filter: `blur(${2.5 * blur * (S.on('28.24s') ? 0 : 1)}px)`}}>
            i++; <span style={{color: struck ? C.dim : rgba(C.green, 0.8), textDecoration: struck ? 'line-through' : 'none', textDecorationThickness: 3, display: 'inline-block', opacity: 1 - drop, transform: `translateY(${drop * 80}px)`}}>// increment the index</span>
          </div>
          {[0, 1].map(i => <div key={'b' + i} style={{height: 14, borderRadius: 7, margin: '14px 0', width: `${60 + i * 15}%`, background: rgba(C.text, 0.3), filter: `blur(${4 * blur}px)`, opacity: 1 - 0.5 * blur}} />)}
        </div>
      </In>
      <Lb at="19.20s" x={1080} y={740} s={28} c={C.dim}>says nothing the code doesn't</Lb>
      <Lb at="22.00s" x={1080} y={350} s={32} c={C.text}>a year from now</Lb>
      <Lb at="29.28s" x={1080} y={800} s={30} c={C.blue}>what it does and why, not how</Lb>
      <Illus x={1580} y={960} t="illustration" at="2.56s" />
    </>
  );
};

// ---------------------------------------------------------------- S6-4: one bar of total time; sample dots pile up where it goes
const SEGS: [string, number][] = [['update_display', 1000], ['read_sensor', 500], ['self_test', 60]];
const STEPS: [string, string][] = [['make it work', '16.32s'], ['test it', '17.12s'], ['measure', '18.48s'], ['optimise', '22.16s']];
export const F21: React.FC = () => {
  const S = useS();
  const X0 = 140, BY = 560, BH = 70;
  const split = S.ease('4.88s', 14);
  const polish = S.ease('6.72s', 16);
  const settle = S.ease('10.16s', 14);
  const shrink = S.ease('22.16s', 40);
  const w = [lerp(1000, 640, shrink), 500, lerp(60, 30, polish)];
  const ghost = 60 - w[2];
  const xs = [X0, X0 + w[0] + 6 * split, X0 + w[0] + w[1] + 12 * split];
  const end = xs[2] + w[2] + ghost * (1 - settle);
  // sample dots: counts in proportion to time, stacked in columns over each segment
  const counts = [30, 15, 1], cols = [6, 4, 1];
  const dots: React.ReactNode[] = [];
  const m0 = S.at('18.48s');
  let n = 0;
  counts.forEach((cnt, si) => {
    for (let k = 0; k < cnt; k++) {
      const t0 = m0 + (k / cnt) * 70 + rnd(`d${si}${k}`) * 10;
      n++;
      if (S.f < t0) continue;
      const p = clamp01((S.f - t0) / 10);
      const col = k % cols[si], row = Math.floor(k / cols[si]);
      const cx = xs[si] + w[si] / 2 + (col - (cols[si] - 1) / 2) * 20;
      const cy = BY - 12 - row * 19;
      dots.push(<circle key={`${si}-${k}`} cx={cx} cy={lerp(260, cy, p)} r={8} fill={C.gold} opacity={0.4 + 0.6 * p} />);
    }
  });
  void n;
  return (
    <>
      <H color={C.gold} at="0.30s">Optimise last</H>
      <Svg>
        {S.on('3.84s') ? (
          <g opacity={S.lin('3.84s', 12)}>
            {split < 1 ? <rect x={X0} y={BY} width={1560} height={BH} rx={10} fill={C.gold} fillOpacity={0.8} opacity={1 - split} /> : null}
            {split > 0 ? SEGS.map((_, i) => <rect key={i} x={xs[i]} y={BY} width={w[i]} height={BH} rx={8} fill={C.gold} fillOpacity={[0.8, 0.6, 0.45][i]} opacity={split} stroke={i === 0 && S.on('12.28s') ? C.text : 'none'} strokeWidth={4 * S.lin('12.28s', 8)} />) : null}
            {split > 0 && ghost > 0 && settle < 1 ? <rect x={xs[2] + w[2]} y={BY} width={ghost * (1 - settle)} height={BH} rx={4} fill="none" stroke={rgba(C.gold, 0.5)} strokeWidth={2} strokeDasharray="4 4" /> : null}
            {/* the end of the bar, and where it started */}
            <line x1={X0 + 1572} y1={BY - 30} x2={X0 + 1572} y2={BY + BH + 30} stroke={C.dim} strokeWidth={3} strokeDasharray="6 6" opacity={split} />
            <line x1={end + 4} y1={BY - 22} x2={end + 4} y2={BY + BH + 22} stroke={C.text} strokeWidth={4} opacity={split} />
          </g>
        ) : null}
        {polish > 0 && polish < 1 ? <circle cx={xs[2] + w[2] / 2} cy={BY + BH / 2} r={20 + 30 * polish} fill="none" stroke={C.text} strokeWidth={3} opacity={1 - polish} /> : null}
        {dots}
      </Svg>
      <Lb at="3.84s" x={X0} y={BY - 60} s={28} c={C.gold} out="18.48s">total time</Lb>
      {SEGS.map(([t], i) => <Lb key={t} at="4.88s" d={i * 4} x={i === 2 ? xs[2] - 140 : xs[i] + 10} y={BY + BH + 16 + (i === 2 ? 40 : 0)} s={28} c={C.text} wt={600} mono>{t}</Lb>)}
      <Lb at="4.88s" x={xs[2] - 140} y={BY + BH + 96} s={24} c={C.dim} wt={600}>rarely runs</Lb>
      <Lb at="6.72s" x={1340} y={BY - 130} s={28} c={C.text} out="18.48s">polished: half the width</Lb>
      <Lb at="10.16s" x={1340} y={BY - 88} s={28} c={C.dim} out="18.48s">the total barely moves</Lb>
      <Lb at="14.24s" x={X0 + 20} y={BY + BH + 70} s={30} c={C.gold} out="18.48s">where the cost is</Lb>
      <Lb at="19.96s" x={X0 + 120} y={BY - 210} s={30} c={C.gold}>the big consumer</Lb>
      <Lb at="23.92s" x={1340} y={BY - 88} s={28} c={C.text}>the end pulls in</Lb>
      {/* the step track */}
      <div style={{position: 'absolute', left: X0, top: 860, display: 'flex', alignItems: 'center', gap: 18}}>
        {STEPS.map(([t, k], i) => (
          <React.Fragment key={t}>
            {i ? <span style={{...txt(32, 700, S.on(k) ? C.gold : C.line), opacity: S.on('16.32s') ? 1 : 0}}>→</span> : null}
            <span style={{opacity: S.on('16.32s') ? 1 : 0}}><Pill c={S.on(k) ? C.gold : C.dim} s={30} solid={S.on(k) && !S.on(STEPS[i + 1]?.[1] ?? '99s')}>{t}</Pill></span>
          </React.Fragment>
        ))}
      </div>
      <Illus x={1600} y={960} t="for example" at="4.88s" />
    </>
  );
};
