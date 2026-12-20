// Behind the Do: this video's own drawings and small helpers (the gliding club world, the world token, the counter dial,
// the five-letter tree, mono text placed by column, and a reply card whose line positions are known).
import React from 'react';
import {interpolate, random} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import {paintLean, fixW, LEAN} from './lean';
// @ts-ignore d3 has no types here
import * as d3 from 'd3';

type K = string | number;
export const NEVER = 1e9;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const cl01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => { const u = cl01(t); return u * u * (3 - 2 * u); };
export const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], cl01(t))).toString(16).padStart(2, '0')).join('');
};

// ------------------------------------------------------------------ code geometry
/** Width and height of a LeanCard for these lines at size s (no title). */
export const cardW = (lines: string[], s: number) => Math.ceil(Math.max(...lines.map(l => Array.from(l).length)) * s * 0.6 + s * 1.6 + 10);
export const cardH = (n: number, s: number, title = false) => Math.ceil(n * s * 1.45 + s + 4 + (title ? s * 1.1 + s * 0.68 + 1 : 0));

/** One line of painted Lean placed with its text box's top-left at (x, y). */
export const Mono: React.FC<{x: number; y: number; s: number; t: string; o?: number; c?: string; plain?: boolean; w?: number; style?: React.CSSProperties}> = ({x, y, s, t, o = 1, c, plain, w, style}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.45, lineHeight: `${s * 1.45}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: c ?? C.text, opacity: o, fontWeight: w, ...style}}>
    {c ? fixW(t, 'm') : paintLean(t, 'm', plain)}
  </div>
);

/** Schematic rule text (do E, E₁ >>= fun x => …): keywords lilac, >>= blue, the E's and names plain. */
export const paintRule = (t: string, key: React.Key = 'r'): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /(do|let|fun)(?![\w])|(>>=)|(\(\))|(\s+)|([^\s]+?)(?=\s|$|>>=)/g;
  let m: RegExpExecArray | null, n = 0;
  while ((m = re.exec(t)) && m[0] !== '') {
    const [tok, kw, bind, unit] = m;
    const c = kw ? LEAN.kw : bind ? LEAN.cmd : unit ? LEAN.value : undefined;
    out.push(<span key={`${key}${n++}`} style={{color: c}}>{fixW(tok, `${key}f${n}`)}</span>);
  }
  return out;
};
export const RuleLine: React.FC<{x: number; y: number; s: number; t: string; o?: number; style?: React.CSSProperties}> = ({x, y, s, t, o = 1, style}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.45, lineHeight: `${s * 1.45}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: o, ...style}}>{paintRule(t)}</div>
);

/** A reply card like Info, but with fixed line positions (replyGeom) so marks can point at its text. */
export const replyGeom = (x: number, y: number, s: number) => {
  const head = Math.max(22, s * 0.72), padT = s * 0.4, padL = s * 0.7, lh = s * 1.45;
  const top = y + 2 + padT + head * 1.25 + s * 0.2;
  return {lh, cw: s * 0.6, top, line: (n: number) => top + (n - 1) * lh, mid: (n: number) => top + (n - 0.5) * lh, col: (c: number) => x + 2 + padL + c * s * 0.6,
    h: (n: number) => Math.ceil(top - y + n * lh + s * 0.5 + 2)};
};
export const replyW = (lines: string[], s: number) => Math.ceil(Math.max(...lines.map(l => Array.from(l).length)) * s * 0.6 + s * 1.4 + 10);
type RL = string | {t: string; at?: K; c?: string; o?: number};
export const Reply: React.FC<{x: number; y: number; w?: number; s?: number; lines: RL[]; title?: string; at?: K; d?: number; c?: string; o?: number; paint?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, w, s = 26, lines, title = 'Lean says', at = 0, d = 0, c = C.teal, o = 1, paint = true, style, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const L = lines.map(l => typeof l === 'string' ? {t: l} : l);
  const g = replyGeom(x, y, s);
  const W = w ?? replyW(L.map(l => l.t), s);
  const head = Math.max(22, s * 0.72);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: g.h(L.length), opacity: Math.min(1, p * 1.6) * o, transform: `translateY(${(1 - p) * 30}px)`, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(c, 0.07), border: `2px solid ${rgba(c, 0.8)}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: s * 0.7 + 2, top: s * 0.4 + 2, fontFamily: FONT, fontSize: head, lineHeight: `${head * 1.25}px`, fontWeight: 700, color: c}}>{title}</div>
      {L.map((l, i) => {
        const sh = l.at === undefined ? 1 : S.ease(l.at, 12);
        if (sh <= 0) return null;
        return <div key={i} style={{position: 'absolute', left: s * 0.7 + 2, top: g.line(i + 1) - y, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: l.c ?? C.text, opacity: sh * (l.o ?? 1)}}>
          {l.c || !paint ? fixW(l.t, i) : paintLean(l.t, i)}
        </div>;
      })}
      {children}
    </div>
  );
};

// ------------------------------------------------------------------ the world token
/** The world token: a small teal marble with meridians, light from the upper left. shade shifts the teal a little per token. */
export const Token: React.FC<{x: number; y: number; r?: number; shade?: number; o?: number; struck?: number; id?: string}> = ({x, y, r = 30, shade = 0, o = 1, struck = 0, id = 'tk'}) => {
  const base = mix(C.teal, shade >= 0 ? '#8fe3d6' : '#2f8f83', Math.abs(shade));
  const gid = `${id}-g`;
  return (
    <g opacity={o}>
      <defs>
        <radialGradient id={gid} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={mix(base, '#ffffff', 0.55)} />
          <stop offset="0.45" stopColor={base} />
          <stop offset="1" stopColor={mix(base, '#0b2a27', 0.7)} />
        </radialGradient>
      </defs>
      <ellipse cx={x + r * 0.15} cy={y + r * 1.02} rx={r * 0.9} ry={r * 0.22} fill="#000" opacity={0.35} />
      <circle cx={x} cy={y} r={r} fill={`url(#${gid})`} stroke={mix(base, '#0b2a27', 0.5)} strokeWidth={1.5} />
      <ellipse cx={x} cy={y} rx={r * 0.42} ry={r} fill="none" stroke={rgba('#0b2a27', 0.45)} strokeWidth={r * 0.06} />
      <line x1={x} y1={y - r} x2={x} y2={y + r} stroke={rgba('#0b2a27', 0.45)} strokeWidth={r * 0.06} />
      <path d={`M${x - r * 0.96},${y - r * 0.28} Q${x},${y - r * 0.12} ${x + r * 0.96},${y - r * 0.28}`} fill="none" stroke={rgba('#0b2a27', 0.4)} strokeWidth={r * 0.06} />
      <path d={`M${x - r * 0.96},${y + r * 0.28} Q${x},${y + r * 0.44} ${x + r * 0.96},${y + r * 0.28}`} fill="none" stroke={rgba('#0b2a27', 0.4)} strokeWidth={r * 0.06} />
      <ellipse cx={x - r * 0.38} cy={y - r * 0.42} rx={r * 0.22} ry={r * 0.13} fill="#fff" opacity={0.55} transform={`rotate(-35 ${x - r * 0.38} ${y - r * 0.42})`} />
      {struck > 0 ? <line x1={x - r * 1.3} y1={y + r * 1.1} x2={x - r * 1.3 + r * 2.6 * struck} y2={y - r * 1.1 + r * 2.2 * (1 - struck) * 0} stroke={C.slate} strokeWidth={5} strokeLinecap="round" /> : null}
    </g>
  );
};

// ------------------------------------------------------------------ a rolling number (for the shared counter Dial's face)
/** A number that rolls up from `from` to `to` as p goes 0..1, clipped to one digit row (size fs). */
export const Roll: React.FC<{from: number; to: number; p: number; fs: number}> = ({from, to, p, fs}) => {
  const q = smooth(p);
  if (q <= 0 || from === to) return <>{from}</>;
  if (q >= 1) return <>{to}</>;
  return (
    <span style={{display: 'inline-block', position: 'relative', height: fs * 1.05, width: `${String(Math.max(from, to)).length * 0.6}em`, overflow: 'hidden', verticalAlign: 'middle'}}>
      <span style={{position: 'absolute', left: 0, right: 0, top: -q * fs * 1.1, textAlign: 'center'}}>{from}</span>
      <span style={{position: 'absolute', left: 0, right: 0, top: (1 - q) * fs * 1.1, textAlign: 'center'}}>{to}</span>
    </span>
  );
};

// ------------------------------------------------------------------ the five-letter tree (for example)
// d at the root, c and e under it, a under c (left), b under a (right).
export const TREE_NODES: {k: string; x: number; y: number; n: number}[] = [
  {k: 'd', x: 0.62, y: 0.08, n: 3}, {k: 'c', x: 0.36, y: 0.38, n: 2}, {k: 'e', x: 0.86, y: 0.38, n: 4},
  {k: 'a', x: 0.16, y: 0.66, n: 0}, {k: 'b', x: 0.38, y: 0.93, n: 1},
];
export const TREE_EDGES: [string, string][] = [['d', 'c'], ['d', 'e'], ['c', 'a'], ['a', 'b']];
export const treePos = (x: number, y: number, w: number, h: number) => Object.fromEntries(TREE_NODES.map(n => [n.k, {x: x + n.x * w, y: y + n.y * h, n: n.n}]));
/** The tree: gold value discs joined by branches. badge(k) 0..1 shows the number badge; lit(k) rings a node; dim fades all. */
export const Tree5: React.FC<{x: number; y: number; w: number; h: number; r?: number; badge?: (k: string) => number; ring?: (k: string) => number; o?: number}> = ({x, y, w, h, r = 40, badge = () => 0, ring = () => 0, o = 1}) => {
  const P = treePos(x, y, w, h);
  return (
    <g opacity={o}>
      {TREE_EDGES.map(([a, b]) => <line key={a + b} x1={P[a].x} y1={P[a].y} x2={P[b].x} y2={P[b].y} stroke="#59606c" strokeWidth={6} strokeLinecap="round" />)}
      {TREE_NODES.map(n => {
        const p = P[n.k], bg = badge(n.k), rg = ring(n.k);
        return (
          <g key={n.k}>
            <circle cx={p.x + 4} cy={p.y + 7} r={r} fill="#000" opacity={0.35} />
            <circle cx={p.x} cy={p.y} r={r} fill="#2a2418" stroke={rgba(C.gold, 0.85)} strokeWidth={3} />
            <circle cx={p.x - r * 0.25} cy={p.y - r * 0.3} r={r * 0.55} fill={rgba(C.gold, 0.12)} />
            <text x={p.x} y={p.y + r * 0.36} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={r * 1.05} textAnchor="middle">{`"${n.k}"`}</text>
            {rg > 0 ? <circle cx={p.x} cy={p.y} r={r + 10} fill="none" stroke={C.blue} strokeWidth={4} opacity={rg} /> : null}
            {bg > 0 ? <g transform={`translate(${p.x - r * 0.95},${p.y - r * 0.95}) scale(${0.6 + 0.4 * Math.min(1, bg * 1.3)})`} opacity={Math.min(1, bg * 2)}>
              <circle cx={0} cy={0} r={r * 0.55} fill={C.gold} stroke={C.bg} strokeWidth={3} />
              <text x={0} y={r * 0.2} fill={C.bg} fontFamily={MONO} fontWeight={800} fontSize={r * 0.62} textAnchor="middle">{n.n}</text>
            </g> : null}
          </g>
        );
      })}
    </g>
  );
};
/** A soft hull round a set of the tree's nodes (a subtree outline). */
export const Hull: React.FC<{x: number; y: number; w: number; h: number; keys: string[]; r?: number; c?: string; p?: number; label?: string}> = ({x, y, w, h, keys, r = 40, c = C.blue, p = 1, label}) => {
  if (p <= 0) return null;
  const P = treePos(x, y, w, h);
  const pts = keys.map(k => P[k]);
  const x0 = Math.min(...pts.map(q => q.x)) - r - 18, x1 = Math.max(...pts.map(q => q.x)) + r + 18;
  const y0 = Math.min(...pts.map(q => q.y)) - r - 18, y1 = Math.max(...pts.map(q => q.y)) + r + 18;
  const per = 2 * ((x1 - x0) + (y1 - y0));
  return (
    <g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={36} fill={rgba(c, 0.08 * p)} stroke={c} strokeWidth={4} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - p)} />
      {label ? <text x={(x0 + x1) / 2} y={y0 - 14} fill={c} fontFamily={FONT} fontWeight={700} fontSize={26} textAnchor="middle" opacity={p}>{label}</text> : null}
    </g>
  );
};

// ------------------------------------------------------------------ the gliding club: terrain from above, and the briefing chart
const GW = 240, GH = 135; // height-field grid over the 1920x1080 frame (8 px cells)
let HF: Float64Array | null = null;
const vnoise = (x: number, y: number, seed: string) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const h = (i: number, j: number) => random(`${seed}-${i}-${j}`);
  const s = (t: number) => t * t * (3 - 2 * t);
  const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
  return lerp(lerp(a, b, s(xf)), lerp(c, d, s(xf)), s(yf));
};
const segDist = (px: number, py: number, ax: number, ay: number, bx: number, by: number) => {
  const dx = bx - ax, dy = by - ay, t = cl01(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
};
const RIDGES: {pts: [number, number][]; w: number; a: number}[] = [
  {pts: [[-100, 980], [380, 700], [760, 560], [1120, 330], [1560, 180], [2040, 60]], w: 230, a: 1.0},
  {pts: [[900, 1180], [1300, 900], [1700, 760], [2050, 700]], w: 170, a: 0.7},
  {pts: [[-80, 240], [300, 160], [620, 60]], w: 160, a: 0.55},
];
/** Terrain height at frame pixel (x, y): three ridges, a flat valley floor for the airfield, some value noise. */
export const heightAt = (x: number, y: number) => {
  let h = 0;
  for (const r of RIDGES) {
    let d = 1e9;
    for (let i = 0; i + 1 < r.pts.length; i++) d = Math.min(d, segDist(x, y, ...r.pts[i], ...r.pts[i + 1]));
    h += r.a * Math.exp(-((d / r.w) ** 2));
  }
  const n = 0.5 * vnoise(x / 260, y / 260, 'tA') + 0.25 * vnoise(x / 120, y / 120, 'tB') + 0.12 * vnoise(x / 55, y / 55, 'tC');
  h = h * (0.75 + 0.5 * n) + 0.12 * n;
  // the airfield's valley floor, flattened
  const ax = 1180, ay = 690;
  const fl = Math.exp(-(((x - ax) / 380) ** 2 + ((y - ay) / 150) ** 2));
  return lerp(h, 0.08, fl * 0.85);
};
const field = () => {
  if (HF) return HF;
  HF = new Float64Array(GW * GH);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) HF[j * GW + i] = heightAt(i * 8 + 4, j * 8 + 4);
  return HF;
};
let TERRAIN_URL: string | null = null;
/** The terrain as a picture: hypsometric colours, a patchwork of fields on the valley floor, woods on the slopes,
    hill-shading with a low dusk sun from the west, warm on lit slopes and cool in shade. */
export const terrainUrl = () => {
  if (TERRAIN_URL) return TERRAIN_URL;
  const W = 960, H = 540;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d', {willReadFrequently: true})!;
  const img = g.createImageData(W, H);
  const hAt = (x: number, y: number) => heightAt(x * 2, y * 2) + 0.012 * vnoise(x / 7, y / 7, 'tD');
  const az = (250 * Math.PI) / 180, alt = (24 * Math.PI) / 180;
  const lx = Math.cos(alt) * Math.cos(az), ly = -Math.cos(alt) * Math.sin(az), lz = Math.sin(alt);
  const ramp: [number, number[]][] = [[0, [70, 98, 52]], [0.25, [84, 110, 58]], [0.5, [112, 118, 70]], [0.75, [140, 128, 90]], [1.0, [170, 158, 128]]];
  const col = (h: number) => {
    for (let i = 0; i + 1 < ramp.length; i++) if (h <= ramp[i + 1][0]) { const t = (h - ramp[i][0]) / (ramp[i + 1][0] - ramp[i][0]); return ramp[i][1].map((v, k) => lerp(v, ramp[i + 1][1][k], t)); }
    return ramp[ramp.length - 1][1];
  };
  const FIELDS = [[92, 122, 60], [118, 128, 66], [140, 136, 78], [80, 108, 54], [104, 126, 70], [150, 140, 84]];
  const ca = Math.cos(0.32), sa = Math.sin(0.32);
  const hs: number[] = new Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) hs[y * W + x] = hAt(x, y);
  let lo = 1e9, hi = -1e9; for (const v of hs) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const h = (hs[y * W + x] - lo) / (hi - lo);
    const hx = hs[y * W + Math.min(W - 1, x + 1)] - hs[y * W + Math.max(0, x - 1)];
    const hy = hs[Math.min(H - 1, y + 1) * W + x] - hs[Math.max(0, y - 1) * W + x];
    const k = 110; const nx = -hx * k, ny = -hy * k, nz = 1; const nl = Math.hypot(nx, ny, nz);
    const sh = Math.max(0, (nx * lx + ny * ly + nz * lz) / nl);
    let c0 = col(Math.max(0, Math.min(1, h)));
    // fields on the low ground: parcels on a slightly turned grid, hedges between them
    const valley = cl01((0.3 - h) / 0.1);
    if (valley > 0) {
      const u = (x * ca + y * sa) / 26, v = (-x * sa + y * ca) / 18;
      const iu = Math.floor(u + 0.6 * random('fj' + Math.floor(v))), iv = Math.floor(v);
      const fc = FIELDS[Math.floor(random(`f${iu},${iv}`) * FIELDS.length)];
      const fu = u + 0.6 * random('fj' + Math.floor(v)) - iu, fv = v - iv;
      const hedge = fu < 0.07 || fv < 0.09 ? 0.62 : 1;
      c0 = c0.map((q, i) => lerp(q, fc[i] * hedge, valley * 0.85));
    }
    // woods on the middle slopes
    const wn = vnoise(x / 22, y / 22, 'wd') * 0.7 + vnoise(x / 6, y / 6, 'we') * 0.3;
    const wood = cl01((wn - 0.54) / 0.05) * cl01((h - 0.26) / 0.06) * cl01((0.66 - h) / 0.08);
    if (wood > 0) c0 = c0.map((q, i) => lerp(q, [34, 56, 34][i] * (0.8 + 0.4 * vnoise(x / 2, y / 2, 'wg')), wood));
    const tex = 0.9 + 0.2 * vnoise(x / 3, y / 3, 'tx');
    const light = (0.3 + 1.05 * sh) * tex;
    const warm = [1.14, 0.94, 0.72], cool = [0.6, 0.7, 0.98];
    const t = cl01((sh - 0.3) / 0.6);
    const i = (y * W + x) * 4;
    for (let q = 0; q < 3; q++) img.data[i + q] = Math.max(0, Math.min(255, c0[q] * light * lerp(cool[q], warm[q], t) * 0.92));
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // the airfield on the valley floor: a mown strip with stripes, a hangar and a clubhouse, three sailplanes parked
  g.save(); g.translate(1180 / 2, 690 / 2); g.rotate(-0.32);
  g.fillStyle = 'rgb(104,140,72)'; g.fillRect(-90, -9, 180, 18);
  for (let s = 0; s < 12; s++) { g.fillStyle = s % 2 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'; g.fillRect(-90 + s * 15, -9, 15, 18); }
  g.fillStyle = '#d6d0bd'; g.fillRect(-80, -22, 16, 9); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(-64, -22, 3, 9);
  g.fillStyle = '#9a6248'; g.fillRect(-56, -20, 9, 6);
  for (let k = 0; k < 3; k++) { const px = -30 + k * 22, py = 15; g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(px - 9, py + 1, 19, 1.4); g.fillStyle = '#f2f3f4'; g.fillRect(px - 10, py - 0.6, 20, 1.4); g.fillRect(px - 0.6, py - 2.5, 1.3, 7); g.fillRect(px - 2.5, py + 4, 5, 1); }
  g.restore();
  TERRAIN_URL = cv.toDataURL('image/png');
  return TERRAIN_URL;
};
// d3 contour paths of the same height field, in frame pixels
let CONTOURS: string[] | null = null;
export const contourPaths = (): string[] => {
  if (CONTOURS) return CONTOURS;
  const f = field();
  const ths = Array.from({length: 11}, (_, i) => 0.14 + i * 0.075);
  const gen = d3.contours().size([GW, GH]).thresholds(ths).smooth(true);
  const cs = gen(Array.from(f));
  const path = d3.geoPath(d3.geoTransform({point(this: any, x: number, y: number) { this.stream.point(x * 8, y * 8); }}));
  CONTOURS = cs.map((c: any) => path(c) as string);
  return CONTOURS!;
};

/** The hills from above at dusk. */
export const Terrain: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
    <img src={terrainUrl()} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(110deg, rgba(255,150,80,0.08), rgba(40,30,80,0.22))'}} />
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(8,8,14,0.55) 100%)'}} />
  </div>
);

export const CHART = {x: 300, y: 170, w: 1320, h: 760};
/** The task briefing chart laid over the terrain: a translucent sheet with the contour lines printed on it, grid, turnpoints,
    a title box and a legend. off 1 = misaligned (turned and shifted), 0 = aligned with the hills below. */
export const BriefingChart: React.FC<{off: number; title?: React.ReactNode; legend?: React.ReactNode; o?: number}> = ({off, title, legend, o = 1}) => {
  const P = contourPaths();
  const cx = CHART.x + CHART.w / 2, cy = CHART.y + CHART.h / 2;
  const rot = -4.2 * off, dx = 46 * off, dy = -30 * off;
  const tf = `translate(${dx} ${dy}) rotate(${rot} ${cx} ${cy})`;
  const ink = '#5a3b22';
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <defs><clipPath id="chartclip"><rect x={CHART.x} y={CHART.y} width={CHART.w} height={CHART.h} /></clipPath></defs>
      <g transform={tf}>
        <rect x={CHART.x + 14} y={CHART.y + 18} width={CHART.w} height={CHART.h} fill="#000" opacity={0.3} />
        <rect x={CHART.x} y={CHART.y} width={CHART.w} height={CHART.h} fill="#f1e6c8" opacity={0.36} />
        <g clipPath="url(#chartclip)">
          {Array.from({length: 12}, (_, i) => <line key={'v' + i} x1={CHART.x + i * 120} y1={CHART.y} x2={CHART.x + i * 120} y2={CHART.y + CHART.h} stroke="#2a4a7a" strokeWidth={1.2} opacity={0.35} />)}
          {Array.from({length: 7}, (_, i) => <line key={'h' + i} x1={CHART.x} y1={CHART.y + i * 120} x2={CHART.x + CHART.w} y2={CHART.y + i * 120} stroke="#2a4a7a" strokeWidth={1.2} opacity={0.35} />)}
          {P.map((d, i) => <path key={i} d={d} fill="none" stroke={ink} strokeWidth={i % 4 === 0 ? 2.6 : 1.4} opacity={0.85} />)}
          {/* the task: start, two turnpoints, finish */}
          <polyline points="1180,690 760,470 1450,300 1180,690" fill="none" stroke="#b0263a" strokeWidth={4} strokeDasharray="16 10" opacity={0.85} />
          {[[1180, 690], [760, 470], [1450, 300]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={16} fill="none" stroke="#b0263a" strokeWidth={4} /><circle cx={x} cy={y} r={4} fill="#b0263a" /></g>)}
        </g>
        <rect x={CHART.x} y={CHART.y} width={CHART.w} height={CHART.h} fill="none" stroke="#e8dcc0" strokeWidth={6} />
        <rect x={CHART.x + 10} y={CHART.y + 10} width={CHART.w - 20} height={CHART.h - 20} fill="none" stroke={ink} strokeWidth={2} opacity={0.7} />
        {/* title box, bottom right; legend, bottom left */}
        {title ? <g>
          <rect x={CHART.x + CHART.w - 700} y={CHART.y + CHART.h - 214} width={680} height={194} fill="#f4ead0" stroke={ink} strokeWidth={3} />
          <foreignObject x={CHART.x + CHART.w - 700} y={CHART.y + CHART.h - 214} width={680} height={194}>{title}</foreignObject>
        </g> : null}
        {legend ? <g>
          <rect x={CHART.x + 20} y={CHART.y + CHART.h - 154} width={540} height={134} fill="#f4ead0" stroke={ink} strokeWidth={3} />
          <foreignObject x={CHART.x + 20} y={CHART.y + CHART.h - 154} width={540} height={134}>{legend}</foreignObject>
        </g> : null}
      </g>
    </svg>
  );
};
export const INK = '#3d2814';

/** "Lean says no" with fixed line positions (nopeGeom), so an underline can sit on a message line. */
export const nopeGeom = (x: number, y: number, s: number) => {
  const head = Math.max(22, s * 0.8), padT = s * 0.4, lh = s * 1.45;
  const top = y + 2.5 + padT + head * 1.25 + s * 0.25;
  return {lh, top, line: (n: number) => top + (n - 1) * lh, under: (n: number) => top + (n - 1) * lh + lh * 0.88, col: (c: number) => x + 2.5 + s * 0.7 + c * s * 0.6,
    h: (n: number) => Math.ceil(top - y + n * lh + s * 0.5 + 3)};
};
export const NopeG: React.FC<{x: number; y: number; w: number; s?: number; msg: string[]; title?: string; at?: K; d?: number; plain?: React.ReactNode; children?: React.ReactNode}> = ({x, y, w, s = 26, msg, title = 'Lean says no', at = 0, d = 0, plain, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const g = nopeGeom(x, y, s);
  const head = Math.max(22, s * 0.8);
  const ph = plain ? s * 2.2 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: g.h(msg.length) + ph, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 30}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(C.red, 0.08), border: `2.5px solid ${C.red}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: s * 0.7 + 2.5, top: s * 0.4 + 2.5, fontFamily: FONT, fontSize: head, lineHeight: `${head * 1.25}px`, fontWeight: 800, color: C.red}}>{title}</div>
      {msg.map((l, i) => <div key={i} style={{position: 'absolute', left: s * 0.7 + 2.5, top: g.line(i + 1) - y, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>{fixW(l, i)}</div>)}
      {plain ? <div style={{position: 'absolute', left: s * 0.7 + 2.5, right: s * 0.7, top: g.h(msg.length) - s * 0.3, paddingTop: s * 0.35, borderTop: `1px solid ${rgba(C.red, 0.4)}`, fontFamily: FONT, fontSize: s * 1.0, fontWeight: 600, color: C.text}}>{plain}</div> : null}
      {children}
    </div>
  );
};

/** A highlight band over whole code lines of a card (leanGeom coordinates). */
export const Band: React.FC<{x: number; w: number; top: number; h: number; c: string; p: number}> = ({x, w, top, h, c, p}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top, width: w, height: h, background: rgba(c, 0.16 * p), borderLeft: `5px solid ${rgba(c, p)}`, pointerEvents: 'none'}} />
);

/** A constructor frame in the shared Ctor's style, with a second slot that grows out of it (w2 0..1): ok/error holding
    their value and the final state. */
export const Frame2: React.FC<{k: string; v: React.ReactNode; slot: string; v2?: React.ReactNode; w2?: number; s?: number}> = ({k, v, slot, v2, w2 = 0, s = 34}) => (
  <div style={{position: 'relative', display: 'inline-flex', alignItems: 'center', gap: s * 0.36, whiteSpace: 'nowrap', padding: `0 ${s * 0.22}px 0 ${s * 0.45}px`,
    borderRadius: s * 0.42, border: `${Math.max(2.5, s * 0.1)}px solid ${C.violet}`, background: `linear-gradient(180deg, ${rgba(C.violet, 0.2)}, ${rgba(C.violet, 0.08)})`, boxShadow: '0 8px 20px rgba(0,0,0,0.35)'}}>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.15, color: C.violet, padding: `${s * 0.26}px 0`}}>{k}</div>
    <div style={{margin: `${s * 0.18}px 0`, padding: `${s * 0.06}px ${s * 0.34}px`, borderRadius: s * 0.28, border: `${Math.max(2, s * 0.08)}px solid ${slot}`, background: rgba(slot, 0.12),
      fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.15, color: slot}}>{v}</div>
    {w2 > 0 ? <div style={{overflow: 'hidden', maxWidth: `${w2 * s * 6}px`, opacity: Math.min(1, w2 * 1.5), marginLeft: -s * 0.36 * (1 - Math.min(1, w2 * 3))}}>
      <div style={{margin: `${s * 0.18}px 0`, padding: `${s * 0.06}px ${s * 0.34}px`, borderRadius: s * 0.28, border: `${Math.max(2, s * 0.08)}px dashed ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.06),
        fontFamily: MONO, fontWeight: 700, fontSize: s, lineHeight: 1.15, color: rgba(C.teal, 0.7)}}>{fixW(String(v2 ?? ''), 'f2')}</div>
    </div> : null}
  </div>
);

// ------------------------------------------------------------------ the view from the clubhouse window (side view)
/** The airfield and the hills seen from the clubhouse at dusk, w x h, as SVG: sky, three hill layers whose skylines are
    cut from the same height field as the chart, the mown strip, two sailplanes and a windsock. */
export const Landscape: React.FC<{w: number; h: number}> = ({w, h}) => {
  const layer = (row: number, base: number, amp: number, step = 12) => {
    const pts: string[] = [`M0,${h}`];
    for (let x = 0; x <= w + step; x += step) pts.push(`L${x},${(base - amp * heightAt(160 + (x / w) * 1500, row)) * h}`);
    pts.push(`L${w},${h} Z`);
    return pts.join(' ');
  };
  const glider = (x: number, y: number, s: number, k: string) => (
    <g key={k} transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={46} ry={3} fill="rgba(0,0,0,0.25)" />
      <path d="M-34,0 Q-10,-7 18,-3 L40,-1 L40,1 L18,2 Q-10,5 -34,2 Z" fill="#eef0f2" />
      <path d="M33,-1 L40,-14 L43,-14 L41,0 Z" fill="#e4e7ea" />
      <path d="M-60,-3 L60,-6 L60,-4 L-60,-1 Z" fill="#f6f7f8" />
      <ellipse cx={-22} cy={-3} rx={7} ry={2.6} fill="#5b6f86" />
      <line x1={-4} y1={3} x2={-4} y2={6} stroke="#333" strokeWidth={1.4} />
      <line x1={-60} y1={-1} x2={-62} y2={6} stroke="#cfd2d6" strokeWidth={1.2} />
    </g>
  );
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2547" /><stop offset="0.45" stopColor="#5b4a74" /><stop offset="0.72" stopColor="#d78a62" /><stop offset="1" stopColor="#f0b37a" />
        </linearGradient>
        <radialGradient id="ls-sun" cx="0.22" cy="0.5" r="0.35">
          <stop offset="0" stopColor="#ffe3b0" stopOpacity="0.9" /><stop offset="0.25" stopColor="#ffc285" stopOpacity="0.35" /><stop offset="1" stopColor="#ffc285" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ls-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f6a3a" /><stop offset="1" stopColor="#2f4526" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill="url(#ls-sky)" />
      <rect width={w} height={h} fill="url(#ls-sun)" />
      <path d={layer(160, 0.6, 0.3)} fill="#6a6590" opacity={0.85} />
      <path d={layer(420, 0.66, 0.22)} fill="#4c5a62" />
      <path d={layer(760, 0.72, 0.12)} fill="#3e5536" />
      <rect y={h * 0.7} width={w} height={h * 0.3} fill="url(#ls-field)" />
      {/* the mown strip, stripes running away from the window */}
      <path d={`M${w * 0.18},${h} L${w * 0.43},${h * 0.715} L${w * 0.6},${h * 0.715} L${w * 0.86},${h} Z`} fill="#6c8c4a" />
      {Array.from({length: 8}, (_, i) => {
        const a = i / 8, b = (i + 1) / 8;
        const x0 = lerp(w * 0.18, w * 0.86, a), x1 = lerp(w * 0.18, w * 0.86, b), u0 = lerp(w * 0.43, w * 0.6, a), u1 = lerp(w * 0.43, w * 0.6, b);
        return <path key={i} d={`M${x0},${h} L${u0},${h * 0.715} L${u1},${h * 0.715} L${x1},${h} Z`} fill={i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)'} />;
      })}
      {/* hangar */}
      <rect x={w * 0.68} y={h * 0.655} width={w * 0.12} height={h * 0.06} fill="#8d8a80" />
      <path d={`M${w * 0.675},${h * 0.66} Q${w * 0.74},${h * 0.615} ${w * 0.805},${h * 0.66} Z`} fill="#a19d92" />
      <rect x={w * 0.72} y={h * 0.675} width={w * 0.04} height={h * 0.04} fill="#3d3a35" />
      {glider(w * 0.33, h * 0.79, 1.3, 'g1')}
      {glider(w * 0.58, h * 0.735, 0.75, 'g2')}
      {/* windsock */}
      <line x1={w * 0.9} y1={h * 0.6} x2={w * 0.9} y2={h * 0.76} stroke="#cfcfcf" strokeWidth={3} />
      <path d={`M${w * 0.9},${h * 0.6} L${w * 0.955},${h * 0.61} L${w * 0.952},${h * 0.625} L${w * 0.9},${h * 0.628} Z`} fill="#f08a3c" />
      <path d={`M${w * 0.918},${h * 0.603} L${w * 0.936},${h * 0.606} L${w * 0.935},${h * 0.626} L${w * 0.918},${h * 0.627} Z`} fill="#f4f1ea" />
    </svg>
  );
};
