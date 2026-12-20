// The orienteering course (shared by Count from One, Found by Search and Written for You; built in part 2, copied byte for
// byte into parts 3 and 4: do not edit per part). A white map sheet with muted terrain, and on it the magenta course: a
// start triangle, numbered control circles joined by legs, an optional finish (double circle), and a runner's line drawn on
// with strokeDashoffset. Everything is an SVG <g> in frame coordinates: put <Course> inside the kit's <Svg>.
//
//   <Svg><Course x={1000} y={260} w={760} h={560} ctrls={[{x: 90, y: 470}, {x: 260, y: 330}, …]} draw={S.ease('c', 40)} run={…} /></Svg>
//
// ctrls are in sheet coordinates (0..w, 0..h). ctrls[0] is the start triangle unless start={false}; the controls after it are
// numbered 1, 2, 3 … (or from `first`, or by each ctrl's own `n`). courseGeom(...) gives the same points in frame coordinates,
// for pointers and labels placed beside the map.
import React from 'react';
import {random} from 'remotion';
import {C, FONT, rgba} from './kit';

export const MAP = {
  paper: '#f7f5ee', paperEdge: '#d9d4c6', mag: '#c4338f', magSoft: 'rgba(196,51,143,0.16)', run: '#e2452f',
  open: '#f6dc8e', green: '#bfe3a8', green2: '#9fd38a', water: '#8cc8ec', waterEdge: '#3f8fc4', contour: '#c98a4d',
  path: '#3b3b3b', north: '#4a8fd0', ink: '#2b2b2b',
};

export type Ctrl = {x: number; y: number; n?: number | string};
type K = number;

export type CourseProps = {
  x: number; y: number; w: number; h: number;
  ctrls: Ctrl[];
  start?: boolean;            // ctrls[0] is the start triangle (default true)
  finish?: boolean;           // the last ctrl is a finish: two concentric circles, no number
  first?: number;             // number of the first control (default 1)
  r?: number;                 // control circle radius in px (default 30)
  draw?: number;              // 0..1: how much of the course is printed, element by element (start, leg, circle, leg …)
  run?: number;               // 0..1: the runner's line from ctrls[runFrom] to ctrls[runTo]
  runFrom?: K; runTo?: K;     // default: the whole course
  head?: boolean;             // a small runner's dot at the tip of the line while it is being drawn (default true)
  lit?: K[]; litP?: number;   // ctrl indices whose numbers are highlighted gold, by litP 0..1
  under?: K; underP?: number; // a gold underline under one ctrl's number
  dim?: K[];                  // ctrl indices drawn faint (not on this leg of the story)
  sheet?: boolean;            // draw the paper (default true); false draws the course alone on a transparent ground
  terrain?: boolean;          // draw the terrain on the sheet (default true)
  seed?: string;              // terrain seed (default 'course')
  o?: number;                 // opacity of the whole map
  numS?: number;              // control number font size (default r * 1.25, at least 22)
  children?: React.ReactNode; // extra SVG in sheet coordinates, drawn above the terrain and below the course
};

const cl = (v: number) => Math.max(0, Math.min(1, v));

/** Where each control lands in the frame, and its radius. */
export const courseGeom = (x: number, y: number, ctrls: Ctrl[], r = 30) => ({
  r,
  pt: (i: number): [number, number] => [x + ctrls[i].x, y + ctrls[i].y],
  pts: ctrls.map(c => [x + c.x, y + c.y] as [number, number]),
});

// a closed smooth blob (Catmull-Rom through jittered points round a centre)
const blob = (cx: number, cy: number, rx: number, ry: number, seed: string, n = 9, j = 0.28) => {
  const P = Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = 1 + (random(seed + i) - 0.5) * 2 * j;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  let d = `M${P[0][0].toFixed(1)},${P[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
};

/** The muted terrain of an orienteering map, filling w × h. Deterministic for a seed. */
const Terrain: React.FC<{w: number; h: number; seed: string}> = ({w, h, seed}) => {
  const s = (k: string) => random(seed + k);
  const hills = [0, 1, 2].map(i => ({cx: w * (0.2 + 0.3 * i + (s('hx' + i) - 0.5) * 0.12), cy: h * (0.28 + (i % 2) * 0.42 + (s('hy' + i) - 0.5) * 0.1), r: Math.min(w, h) * (0.13 + s('hr' + i) * 0.06)}));
  const px = (t: number) => w * t, py = (t: number) => h * t;
  return (
    <g>
      {/* open land and vegetation */}
      <path d={blob(px(0.16), py(0.82), w * 0.16, h * 0.12, seed + 'open', 8, 0.22)} fill={MAP.open} />
      <path d={blob(px(0.83), py(0.18), w * 0.11, h * 0.1, seed + 'open2', 8, 0.25)} fill={MAP.open} />
      <path d={blob(px(0.62), py(0.62), w * 0.13, h * 0.13, seed + 'g1', 9, 0.3)} fill={MAP.green} />
      <path d={blob(px(0.62), py(0.62), w * 0.06, h * 0.06, seed + 'g1b', 8, 0.3)} fill={MAP.green2} />
      <path d={blob(px(0.36), py(0.2), w * 0.09, h * 0.07, seed + 'g2', 8, 0.3)} fill={MAP.green} />
      {/* a lake */}
      <path d={blob(px(0.86), py(0.72), w * 0.08, h * 0.1, seed + 'lake', 9, 0.2)} fill={MAP.water} stroke={MAP.waterEdge} strokeWidth={2} />
      {/* contours: three hills, three rings each */}
      {hills.map((hl, i) => [1, 0.68, 0.38].map((k, j) => (
        <path key={`${i}-${j}`} d={blob(hl.cx, hl.cy, hl.r * k * 1.25, hl.r * k, `${seed}c${i}${j}`, 10, 0.18)} fill="none" stroke={MAP.contour} strokeWidth={j === 0 ? 2.4 : 1.6} opacity={0.75} />
      )))}
      {/* a path and a stream */}
      <path d={`M${px(-0.02)},${py(0.46)} C${px(0.2)},${py(0.38)} ${px(0.35)},${py(0.58)} ${px(0.52)},${py(0.5)} S${px(0.8)},${py(0.34)} ${px(1.02)},${py(0.42)}`} fill="none" stroke={MAP.path} strokeWidth={2.2} strokeDasharray="10 6" opacity={0.7} />
      <path d={`M${px(0.86)},${py(0.8)} C${px(0.8)},${py(0.9)} ${px(0.7)},${py(0.94)} ${px(0.6)},${py(1.02)}`} fill="none" stroke={MAP.waterEdge} strokeWidth={2} opacity={0.8} />
      {/* magnetic north lines */}
      {[0.1, 0.3, 0.5, 0.7, 0.9].map(t => <line key={t} x1={px(t)} y1={0} x2={px(t) + h * 0.05} y2={h} stroke={MAP.north} strokeWidth={1.4} opacity={0.45} />)}
    </g>
  );
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** The map sheet with its course. */
export const Course: React.FC<CourseProps> = ({
  x, y, w, h, ctrls, start = true, finish, first = 1, r = 30, draw = 1, run = 0, runFrom = 0, runTo, head = true,
  lit = [], litP = 1, under, underP = 0, dim = [], sheet = true, terrain = true, seed = 'course', o = 1, numS, children,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const n = ctrls.length;
  const P = ctrls.map(c => [c.x, c.y] as [number, number]);
  const last = n - 1;
  const fs = numS ?? Math.max(22, r * 1.25);
  // elements in print order: [start or ctrl 0], then (leg i, ctrl i) for i = 1..last
  const N = 1 + 2 * last;
  const ep = (k: number) => cl(draw * N - k);
  const label = (i: number) => ctrls[i].n ?? (start ? first + i - 1 : first + i);
  // where a control's number sits: away from its legs
  const numPos = (i: number): [number, number] => {
    let dx = 0, dy = 0;
    const add = (j: number) => { const vx = P[j][0] - P[i][0], vy = P[j][1] - P[i][1], L = Math.hypot(vx, vy) || 1; dx += vx / L; dy += vy / L; };
    if (i > 0) add(i - 1);
    if (i < last) add(i + 1);
    let L = Math.hypot(dx, dy);
    if (L < 0.2) { dx = -(P[Math.min(last, i + 1)][1] - P[Math.max(0, i - 1)][1]); dy = P[Math.min(last, i + 1)][0] - P[Math.max(0, i - 1)][0]; L = Math.hypot(dx, dy) || 1; }
    const d = r + fs * 0.85;
    return [P[i][0] - (dx / L) * d, P[i][1] - (dy / L) * d];
  };
  const triPts = (cx: number, cy: number, toward: [number, number]) => {
    const a = Math.atan2(toward[1] - cy, toward[0] - cx), R = r * 1.25;
    return [0, 1, 2].map(k => { const t = a + (k * 2 * Math.PI) / 3; return `${(cx + Math.cos(t) * R).toFixed(1)},${(cy + Math.sin(t) * R).toFixed(1)}`; }).join(' ');
  };
  // the runner's line: through the control centres, each leg bowed a little to one side (runners don't run straight)
  const rt = runTo ?? last;
  let runD = '';
  if (run > 0 && rt > runFrom) {
    runD = `M${P[runFrom][0]},${P[runFrom][1]}`;
    for (let i = runFrom; i < rt; i++) {
      const [ax, ay] = P[i], [bx, by] = P[i + 1], L = Math.hypot(bx - ax, by - ay) || 1;
      const off = (random(seed + 'run' + i) - 0.5) * 0.36 * L;
      const mx = (ax + bx) / 2 - ((by - ay) / L) * off, my = (ay + by) / 2 + ((bx - ax) / L) * off;
      runD += ` Q${mx.toFixed(1)},${my.toFixed(1)} ${bx},${by}`;
    }
  }
  // the runner's dot: walk the same quadratic legs to find the tip
  let tip: [number, number] | null = null;
  if (run > 0 && run < 1 && head && rt > runFrom) {
    const legs = rt - runFrom, t = run * legs, i = Math.min(legs - 1, Math.floor(t)) + runFrom, u = t - (i - runFrom);
    const [ax, ay] = P[i], [bx, by] = P[i + 1], L = Math.hypot(bx - ax, by - ay) || 1;
    const off = (random(seed + 'run' + i) - 0.5) * 0.36 * L;
    const mx = (ax + bx) / 2 - ((by - ay) / L) * off, my = (ay + by) / 2 + ((bx - ax) / L) * off;
    tip = [(1 - u) * (1 - u) * ax + 2 * (1 - u) * u * mx + u * u * bx, (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * my + u * u * by];
  }
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      {sheet ? <>
        <rect x={10} y={16} width={w} height={h} rx={6} fill="#000" opacity={0.32} />
        <rect x={4} y={7} width={w} height={h} rx={6} fill="#000" opacity={0.22} />
        <rect x={0} y={0} width={w} height={h} rx={6} fill={MAP.paper} stroke={MAP.paperEdge} strokeWidth={2} />
        <clipPath id={`cc${uid}`}><rect x={14} y={14} width={w - 28} height={h - 28} /></clipPath>
        {terrain ? <g clipPath={`url(#cc${uid})`} opacity={0.85}><Terrain w={w} h={h} seed={seed} /></g> : null}
        <rect x={14} y={14} width={w - 28} height={h - 28} fill="none" stroke={MAP.ink} strokeWidth={1.6} opacity={0.6} />
        {/* a little light across the paper */}
        <rect x={0} y={0} width={w} height={h * 0.18} rx={6} fill="#fff" opacity={0.18} />
      </> : null}
      {children}
      {/* legs */}
      {P.slice(1).map((b, k) => {
        const i = k + 1, a = P[i - 1], p = ep(2 * i - 1);
        if (p <= 0) return null;
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
        const ga = (i - 1 === 0 && start ? r * 1.3 : r) + 4, gb = r + 4;
        if (L <= ga + gb) return null;
        const sx = a[0] + ux * ga, sy = a[1] + uy * ga, ex = lerp(sx, b[0] - ux * gb, p), ey = lerp(sy, b[1] - uy * gb, p);
        const faint = dim.includes(i) || dim.includes(i - 1);
        return <line key={'l' + i} x1={sx} y1={sy} x2={ex} y2={ey} stroke={MAP.mag} strokeWidth={Math.max(3, r * 0.15)} strokeLinecap="round" opacity={faint ? 0.3 : 0.95} />;
      })}
      {/* start, controls, finish */}
      {P.map((c, i) => {
        const p = ep(i === 0 ? 0 : 2 * i);
        if (p <= 0) return null;
        const faint = dim.includes(i) ? 0.3 : 1;
        const sw = Math.max(3, r * 0.15);
        if (i === 0 && start) {
          const pts = triPts(c[0], c[1], P[Math.min(1, last)]);
          return <polygon key="s" points={pts} fill="none" stroke={MAP.mag} strokeWidth={sw} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={faint} />;
        }
        const isFin = finish && i === last;
        const [nx, ny] = numPos(i);
        const lt = lit.includes(i) ? litP : 0;
        const lab = String(label(i));
        const tw = fs * 0.62 * lab.length;
        return (
          <g key={'c' + i} opacity={faint}>
            <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke={MAP.mag} strokeWidth={sw} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} transform={`rotate(-90 ${c[0]} ${c[1]})`} />
            {isFin ? <circle cx={c[0]} cy={c[1]} r={r * 0.68} fill="none" stroke={MAP.mag} strokeWidth={sw} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} transform={`rotate(-90 ${c[0]} ${c[1]})`} /> : null}
            {!isFin ? <g opacity={cl(p * 2 - 1)}>
              {lt > 0 ? <rect x={nx - tw / 2 - 8} y={ny - fs * 0.62} width={tw + 16} height={fs * 1.24} rx={fs * 0.3} fill={C.gold} opacity={0.75 * lt} /> : null}
              <text x={nx} y={ny + fs * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={MAP.mag}>{lab}</text>
              {under === i && underP > 0 ? <line x1={nx - tw / 2 - 4} y1={ny + fs * 0.62} x2={nx - tw / 2 - 4 + (tw + 8) * cl(underP)} y2={ny + fs * 0.62} stroke={C.gold} strokeWidth={5} strokeLinecap="round" /> : null}
            </g> : null}
          </g>
        );
      })}
      {/* the runner's line */}
      {runD ? <path d={runD} fill="none" stroke={MAP.run} strokeWidth={Math.max(3, r * 0.13)} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl(run)} opacity={0.9} /> : null}
      {tip ? <g><circle cx={tip[0]} cy={tip[1]} r={r * 0.3} fill={MAP.run} stroke="#fff" strokeWidth={2.5} /><circle cx={tip[0]} cy={tip[1]} r={r * 0.55} fill="none" stroke={rgba(MAP.run, 0.4)} strokeWidth={2} /></g> : null}
    </g>
  );
};
