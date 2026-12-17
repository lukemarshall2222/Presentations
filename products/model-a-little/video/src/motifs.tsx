// Model a Little: this video's recurring elements and its wind-tunnel world.
// Challenge chips (recurring 1), the green monitor probe and its shield form (recurring 2), the loop drawn as a
// closed-circuit tunnel in plan (recurring 3), the test section with sting, smoke lines and balance readout
// (recurring 4), role badges, aircraft silhouettes and the gold network. The countdown ring is the kit's Ring.
// All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** Scene seconds with the pause gap taken out: continuous motion (smoke, drift) holds still during a gap. */
export const useClock = () => {
  const S = useS();
  const t = S.f / 30;
  const g = S.gaps[0];
  if (!g) return t;
  const a = g.at + 0.2, b = a + g.d;
  return t < a ? t : t < b ? a : t - (b - a);
};
/** 0..1 progress that is 0 before k: S.ease guarded. */
export const useP = () => {
  const S = useS();
  return {
    e: (k: K, dur = 20, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0),
    l: (k: K, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0),
    s: (k: K, d = 0) => (S.on(k, d) ? Math.min(1, S.sp(k, d)) : 0),
  };
};

/** A caption, italic, centred, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; it?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, it = true, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: it ? 'italic' : 'normal', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);
/** A plain label block on a key. */
export const Lbl: React.FC<{at?: K; d?: number; x: number; y: number; w?: number; c?: string; s?: number; wt?: number; out?: K; dim?: K; a?: 'left' | 'center' | 'right'; it?: boolean; mono?: boolean; from?: any; children?: React.ReactNode}> = ({at = 0, d = 0, x, y, w, c = C.text, s = 30, wt = 600, out, dim, a = 'left', it, mono, from = 'fade', children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
    <div style={{textAlign: a, fontFamily: mono ? MONO : FONT, fontSize: s, fontStyle: it ? 'italic' : 'normal', fontWeight: wt, color: c, lineHeight: 1.22}}>{children}</div>
  </In>
);

/** SVG text. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; mono?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 600, a = 'start', o = 1, it, mono, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : 'normal'}>{children}</text>
);

/** A tick mark (SVG), drawn in as p goes 0..1. */
export const TickG: React.FC<{x: number; y: number; s?: number; c?: string; p?: number; w?: number}> = ({x, y, s = 1, c = C.green, p = 1, w = 6}) => {
  if (p <= 0) return null;
  const L = 60 * s;
  return <path d={`M${x - 16 * s},${y} L${x - 4 * s},${y + 13 * s} L${x + 20 * s},${y - 16 * s}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />;
};
/** A cross mark (SVG). */
export const CrossG: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; w?: number}> = ({x, y, s = 1, c = C.red, o = 1, w = 6}) => (
  <g opacity={o} stroke={c} strokeWidth={w} strokeLinecap="round"><line x1={x - 13 * s} y1={y - 13 * s} x2={x + 13 * s} y2={y + 13 * s} /><line x1={x + 13 * s} y1={y - 13 * s} x2={x - 13 * s} y2={y + 13 * s} /></g>
);

// ---------------------------------------------------------------- role badge
/** A role badge (SVG): a circle and a shoulder line, no face. (x, y) is the head's centre. */
export const Badge: React.FC<{x: number; y: number; r?: number; c?: string; o?: number; dash?: boolean; fill?: boolean}> = ({x, y, r = 22, c = C.slate, o = 1, dash, fill = true}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={fill && !dash ? rgba(c, 0.22) : 'none'} stroke={c} strokeWidth={4} strokeDasharray={dash ? '7 7' : undefined} />
    <path d={`M${x - r * 1.75},${y + r * 2.6} Q${x - r * 1.7},${y + r * 1.25} ${x},${y + r * 1.25} Q${x + r * 1.7},${y + r * 1.25} ${x + r * 1.75},${y + r * 2.6}`} fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeDasharray={dash ? '7 7' : undefined} />
  </g>
);

// ---------------------------------------------------------------- challenge chips (recurring 1)
export const CH_C = [C.violet, C.amber, C.gold, C.blue];
export const CH_N = ['①', '②', '③', '④'];
/** A challenge chip (SVG): a round chip with its number, in its challenge's colour. */
export const ChipG: React.FC<{x: number; y: number; n: number; r?: number; o?: number; glow?: number}> = ({x, y, n, r = 46, o = 1, glow = 0}) => {
  const c = CH_C[n - 1];
  return (
    <g opacity={o}>
      {glow > 0 ? <circle cx={x} cy={y} r={r + 14 * glow} fill={rgba(c, 0.25 * glow)} /> : null}
      <circle cx={x} cy={y} r={r} fill={mix(C.panel2, c, 0.22)} stroke={c} strokeWidth={Math.max(3, r * 0.1)} />
      <text x={x} y={y + r * 0.36} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={800} fontSize={r * 1.02}>{n}</text>
    </g>
  );
};
/** A challenge opener: the chip slides from the centre to the top left; its caption writes beside it. */
export const ChalHead: React.FC<{n: number; cap: string; capAt: K; at?: K}> = ({n, cap, capAt, at = 0}) => {
  const S = useS();
  const p = S.ease(at, 26);
  const x = lerp(960, 152, p), y = lerp(560, 166, p), r = lerp(110, 40, p);
  const cp = S.on(capAt) ? S.ease(capAt, 16) : 0;
  return (
    <>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <ChipG x={x} y={y} n={n} r={r} o={Math.min(1, S.lin(at, 6) + 0.001)} />
      </svg>
      {cp > 0 ? (
        <div style={{position: 'absolute', left: 214, top: 134, opacity: cp, transform: `translateX(${(1 - cp) * -24}px)`, ...txt(54, 800, C.text)}}>
          <span style={{color: CH_C[n - 1]}}>Challenge {n}: </span>{cap}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- monitor probe (recurring 2)
/** The green monitor probe (SVG): a ring on a short stem, like a probe set into the flow. (x, y) is the ring's centre. */
export const Probe: React.FC<{x: number; y: number; s?: number; o?: number; pulse?: number; c?: string; glow?: number; stem?: number}> = ({x, y, s = 1, o = 1, pulse = 0, c = C.green, glow = 0, stem = 1}) => (
  <g opacity={o}>
    {pulse > 0 && pulse < 1 ? <circle cx={x} cy={y} r={20 * s + 40 * s * pulse} fill="none" stroke={c} strokeWidth={4} opacity={1 - pulse} /> : null}
    {glow > 0 ? <circle cx={x} cy={y} r={30 * s} fill={rgba(c, 0.3 * glow)} /> : null}
    {stem > 0 ? <>
      <line x1={x} y1={y + 18 * s} x2={x} y2={y + 18 * s + 42 * s * stem} stroke={c} strokeWidth={5 * s} strokeLinecap="round" />
      <line x1={x - 14 * s} y1={y + 18 * s + 42 * s * stem} x2={x + 14 * s} y2={y + 18 * s + 42 * s * stem} stroke={c} strokeWidth={5 * s} strokeLinecap="round" />
    </> : null}
    <circle cx={x} cy={y} r={18 * s} fill={rgba(c, 0.18 + 0.3 * glow)} stroke={c} strokeWidth={5.5 * s} />
    <circle cx={x} cy={y} r={6 * s} fill={c} />
  </g>
);
/** The probe's shield form (SVG): a green shield, centred at (x, y). */
export const ShieldG: React.FC<{x: number; y: number; s?: number; o?: number; c?: string; tick?: boolean}> = ({x, y, s = 1, o = 1, c = C.green, tick = true}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M0,-34 L28,-24 L26,6 Q22,26 0,38 Q-22,26 -26,6 L-28,-24 Z" fill={rgba(c, 0.22)} stroke={c} strokeWidth={5} strokeLinejoin="round" />
    {tick ? <path d="M-11,1 L-3,10 L12,-9" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : null}
  </g>
);

// ---------------------------------------------------------------- the loop (recurring 3)
/** The loop's geometry: a rounded rectangle centred at (cx, cy), w × h, corner radius r. u runs 0..1 clockwise
    from the middle of the top side. */
export type LoopG = {cx: number; cy: number; w: number; h: number; r: number};
export const loopPerim = (g: LoopG) => 2 * (g.w - 2 * g.r) + 2 * (g.h - 2 * g.r) + 2 * Math.PI * g.r;
export const loopPt = (g: LoopG, u0: number) => {
  const {cx, cy, w, h, r} = g;
  const sw = w - 2 * r, sh = h - 2 * r, q = Math.PI * r / 2;
  const segs: [number, (t: number) => [number, number, number]][] = [
    [sw / 2, t => [cx + t, cy - h / 2, 0]],
    [q, t => { const a = -Math.PI / 2 + t / r; return [cx + sw / 2 + r * Math.cos(a), cy - sh / 2 + r * Math.sin(a), a + Math.PI / 2]; }],
    [sh, t => [cx + w / 2, cy - sh / 2 + t, Math.PI / 2]],
    [q, t => { const a = t / r; return [cx + sw / 2 + r * Math.cos(a), cy + sh / 2 + r * Math.sin(a), a + Math.PI / 2]; }],
    [sw, t => [cx + sw / 2 - t, cy + h / 2, Math.PI]],
    [q, t => { const a = Math.PI / 2 + t / r; return [cx - sw / 2 + r * Math.cos(a), cy + sh / 2 + r * Math.sin(a), a + Math.PI / 2]; }],
    [sh, t => [cx - w / 2, cy + sh / 2 - t, -Math.PI / 2]],
    [q, t => { const a = Math.PI + t / r; return [cx - sw / 2 + r * Math.cos(a), cy - sh / 2 + r * Math.sin(a), a + Math.PI / 2]; }],
    [sw / 2, t => [cx - sw / 2 + t, cy - h / 2, 0]],
  ];
  let L = loopPerim(g) * (((u0 % 1) + 1) % 1);
  for (const [len, fn] of segs) {
    if (L <= len) { const [x, y, a] = fn(L); return {x, y, a}; }
    L -= len;
  }
  return {x: cx, y: cy - h / 2, a: 0};
};
export const loopD = (g: LoopG, inset = 0) => {
  const {cx, cy} = g;
  const w = g.w - 2 * inset, h = g.h - 2 * inset, r = Math.max(1, g.r - inset);
  const x0 = cx - w / 2, y0 = cy - h / 2;
  return `M${cx},${y0} H${x0 + w - r} A${r},${r} 0 0 1 ${x0 + w},${y0 + r} V${y0 + h - r} A${r},${r} 0 0 1 ${x0 + w - r},${y0 + h} H${x0 + r} A${r},${r} 0 0 1 ${x0},${y0 + h - r} V${y0 + r} A${r},${r} 0 0 1 ${x0 + r},${y0} Z`;
};
/** Where the four stations sit on the loop (u): models, code, testing, operation. */
export const ST_U = [0.9, 0.12, 0.38, 0.62];
/** The loop drawn as a closed-circuit tunnel in plan (SVG): a duct with two walls, turning vanes in the four
    corners, flow chevrons, and four station marks. p draws it in; o fades it. */
export const Loop: React.FC<{g: LoopG; p?: number; o?: number; duct?: number; c?: string; stations?: boolean; flow?: number; lit?: number; returnLit?: number}> = ({g, p = 1, o = 1, duct = 34, c = C.slate, stations = true, flow = 0, lit = 0, returnLit = 0}) => {
  if (p <= 0 || o <= 0) return null;
  const L = loopPerim(g);
  const sw = g.w - 2 * g.r, sh = g.h - 2 * g.r;
  const corners = [[g.cx + sw / 2, g.cy - sh / 2, -90], [g.cx + sw / 2, g.cy + sh / 2, 0], [g.cx - sw / 2, g.cy + sh / 2, 90], [g.cx - sw / 2, g.cy - sh / 2, 180]];
  const chev = Array.from({length: 14}, (_, i) => loopPt(g, (i + 0.5) / 14 + flow));
  // the return leg: from the operation station round to the models station
  const ret = [] as string[];
  if (returnLit > 0) {
    const a = ST_U[3], b = ST_U[0] + 0.0, n = 40;
    for (let i = 0; i <= n * returnLit; i++) { const q = loopPt(g, a + (b - a) * (i / n)); ret.push(`${i ? 'L' : 'M'}${q.x},${q.y}`); }
  }
  return (
    <g opacity={o}>
      <path d={loopD(g)} fill="none" stroke={rgba(c, 0.55)} strokeWidth={duct + 8} strokeDasharray={`${L * p} ${L}`} strokeLinecap="round" />
      <path d={loopD(g)} fill="none" stroke={mix(C.bg, C.panel2, 0.9)} strokeWidth={duct} strokeDasharray={`${L * p} ${L}`} />
      {lit > 0 ? <path d={loopD(g)} fill="none" stroke={rgba(C.teal, 0.35 * lit)} strokeWidth={duct - 10} /> : null}
      {ret.length ? <path d={ret.join(' ')} fill="none" stroke={C.amber} strokeWidth={duct - 12} strokeLinecap="round" opacity={0.85} /> : null}
      {p >= 1 ? corners.map(([x, y, a], i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(${a})`}>
          {[-0.28, 0, 0.28].map((k, j) => {
            const rr = g.r + k * duct;
            return <path key={j} d={`M${rr * Math.cos(-0.15)},${rr * Math.sin(-0.15)} A${rr},${rr} 0 0 1 ${rr * Math.cos(Math.PI / 2 + 0.15)},${rr * Math.sin(Math.PI / 2 + 0.15)}`} fill="none" stroke={rgba(c, 0.8)} strokeWidth={2.5} transform="rotate(0)" />;
          })}
        </g>
      )) : null}
      {p >= 1 ? chev.map((q, i) => (
        <path key={i} d="M-7,-9 L5,0 L-7,9" fill="none" stroke={rgba(C.teal, 0.7)} strokeWidth={3} strokeLinecap="round" transform={`translate(${q.x},${q.y}) rotate(${q.a * 180 / Math.PI})`} />
      )) : null}
      {stations && p >= 1 ? ST_U.map((u, i) => { const q = loopPt(g, u); return <circle key={i} cx={q.x} cy={q.y} r={duct * 0.42} fill={C.bg} stroke={c} strokeWidth={4} />; }) : null}
    </g>
  );
};
/** A small closed arc round a station: a loop arrow with its number. p draws it. */
export const StationArc: React.FC<{x: number; y: number; r?: number; p?: number; n: string; c?: string; lx?: number; ly?: number}> = ({x, y, r = 62, p = 1, n, c = C.teal, lx, ly}) => {
  if (p <= 0) return null;
  const L = 2 * Math.PI * r * 0.86;
  const a0 = -Math.PI / 2 + 0.35, a1 = a0 + 2 * Math.PI * 0.86;
  const ex = x + r * Math.cos(a1), ey = y + r * Math.sin(a1);
  return (
    <g>
      <path d={`M${x + r * Math.cos(a0)},${y + r * Math.sin(a0)} A${r},${r} 0 1 1 ${ex},${ey}`} fill="none" stroke={c} strokeWidth={5} strokeDasharray={`${L * p} ${L}`} strokeLinecap="round" />
      {p > 0.95 ? <polygon points="0,0 -16,-8 -16,8" fill={c} transform={`translate(${ex},${ey}) rotate(${(a1 + Math.PI / 2) * 180 / Math.PI})`} /> : null}
      {p > 0.5 ? <text x={lx ?? x} y={ly ?? y - r - 14} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={800} fontSize={34} opacity={(p - 0.5) * 2}>{n}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------- aircraft
/** Plan-view aircraft outline (local, nose to +x), length L, span factor sp. */
export const planePlan = (L: number, sp = 1, fw = 0.05) => {
  const pts = [[0.5, 0], [0.43, -0.03], [0.32, -fw], [0.1, -fw], [-0.1, -0.46 * sp], [-0.19, -0.46 * sp], [-0.1, -fw], [-0.36, -fw], [-0.45, -0.19 * sp], [-0.51, -0.19 * sp], [-0.47, -0.03], [-0.5, 0]];
  const all = [...pts, ...pts.slice(1, -1).reverse().map(([x, y]) => [x, -y])];
  return 'M' + all.map(([x, y]) => `${(x * L).toFixed(1)},${(y * L).toFixed(1)}`).join(' L') + ' Z';
};
/** Side-view aircraft (local, nose to +x), length L, fuselage stretch k. */
export const planeSide = (L: number) => {
  const pts = [[0.5, 0.01], [0.44, -0.035], [0.3, -0.055], [0.22, -0.075], [0.12, -0.075], [0.04, -0.055], [-0.34, -0.055], [-0.45, -0.24], [-0.51, -0.24], [-0.49, -0.04], [-0.5, 0.02], [-0.36, 0.05], [0.3, 0.055], [0.45, 0.035]];
  return 'M' + pts.map(([x, y]) => `${(x * L).toFixed(1)},${(y * L).toFixed(1)}`).join(' L') + ' Z';
};
/** A plan-view aircraft (SVG). */
export const Plane: React.FC<{x: number; y: number; L?: number; sp?: number; c?: string; o?: number; a?: number; fill?: number; dash?: boolean; sw?: number; fw?: number}> = ({x, y, L = 300, sp = 1, c = C.blue, o = 1, a = 0, fill = 0.14, dash, sw = 4, fw}) => (
  <g opacity={o} transform={`translate(${x},${y}) rotate(${a})`}>
    <path d={planePlan(L, sp, fw)} fill={rgba(c, fill)} stroke={c} strokeWidth={sw} strokeLinejoin="round" strokeDasharray={dash ? '10 8' : undefined} />
  </g>
);
/** A side-view aircraft (SVG) with its wing as a slim ellipse. */
export const PlaneS: React.FC<{x: number; y: number; L?: number; c?: string; o?: number; a?: number; fill?: number; sw?: number; flap?: number}> = ({x, y, L = 300, c = C.blue, o = 1, a = 0, fill = 0.14, sw = 4, flap = 0}) => (
  <g opacity={o} transform={`translate(${x},${y}) rotate(${a})`}>
    <path d={planeSide(L)} fill={rgba(c, fill)} stroke={c} strokeWidth={sw} strokeLinejoin="round" />
    <ellipse cx={-0.02 * L} cy={0.02 * L} rx={0.17 * L} ry={0.025 * L} fill={rgba(c, 0.35)} stroke={c} strokeWidth={sw * 0.7} />
    {/* elevator: deflects with flap */}
    <line x1={-0.47 * L} y1={0.0} x2={-0.47 * L - 0.08 * L * Math.cos(flap)} y2={0.08 * L * Math.sin(flap)} stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
  </g>
);

// ---------------------------------------------------------------- the test section (recurring 4)
/** Smoke-line y offset at x for a streamline at rest height y0 deflected round a body at (bx, by). */
export const smokeY = (x: number, y0: number, bx: number, by: number, bw: number, bh: number, k = 1) => {
  const dx = (x - bx) / bw;
  const dy = y0 - by;
  const env = Math.exp(-dx * dx * 2.2);
  const push = Math.sign(dy || 1) * bh * k * Math.exp(-Math.abs(dy) / (bh * 1.4)) * env;
  return y0 + push;
};
/** Smoke lines (SVG): n teal streamlines across [x0, x1] at heights ys, deflected round a body; dashes drift with t.
    gust 0..1 bends them into gusts; curl adds a wake curl behind the body (colour curlC). */
export const Smoke: React.FC<{x0: number; x1: number; ys: number[]; body?: {x: number; y: number; w: number; h: number}; t?: number; o?: number; gust?: number; c?: string; p?: number; w?: number; curl?: number; curlC?: string; seed?: number}> = ({x0, x1, ys, body, t = 0, o = 1, gust = 0, c = C.teal, p = 1, w = 3, curl = 0, curlC = C.teal, seed = 1}) => {
  if (o <= 0 || p <= 0) return null;
  const n = 48;
  return (
    <g opacity={o}>
      {ys.map((y0, i) => {
        const pts: string[] = [];
        for (let j = 0; j <= n; j++) {
          const x = x0 + (x1 - x0) * (j / n) * p;
          let y = body ? smokeY(x, y0, body.x, body.y, body.w, body.h) : y0;
          y += gust * (22 * Math.sin(x / 90 + i * 1.7 + seed) + 14 * Math.sin(x / 37 - i * 0.9));
          if (curl > 0 && body && x > body.x + body.w * 0.4) {
            const u = (x - body.x - body.w * 0.4) / (body.w * 1.6);
            const near = Math.exp(-Math.abs(y0 - body.y) / (body.h * 0.9));
            y += curl * near * 36 * Math.sin(u * 7) * Math.exp(-u * 0.7);
          }
          pts.push(`${j ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`);
        }
        const near = body ? Math.exp(-Math.abs(y0 - body.y) / (body.h * 0.9)) : 0;
        return <path key={i} d={pts.join(' ')} fill="none" stroke={curl > 0 && near > 0.35 ? curlC : c} strokeWidth={w} strokeDasharray="26 14" strokeDashoffset={-t * 120 - i * 9} strokeLinecap="round" opacity={0.85} />;
      })}
    </g>
  );
};
/** The test section (SVG): a rounded glass box with flow from the left. Draws in as p goes 0..1. */
export const Tunnel: React.FC<{x: number; y: number; w: number; h: number; p?: number; o?: number; label?: boolean; c?: string}> = ({x, y, w, h, p = 1, o = 1, label, c = C.slate}) => {
  if (p <= 0 || o <= 0) return null;
  const per = 2 * (w + h);
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={34} fill={rgba('#ffffff', 0.03 * p)} stroke={rgba(c, 0.8)} strokeWidth={4} strokeDasharray={`${per * p} ${per}`} />
      {p > 0.9 ? <>
        <line x1={x + 40} y1={y + 16} x2={x + w * 0.4} y2={y + 16} stroke={rgba('#ffffff', 0.18)} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${x - 70},${y + h / 2} L${x - 14},${y + h / 2}`} stroke={rgba(C.teal, 0.8)} strokeWidth={5} strokeLinecap="round" />
        <polygon points={`${x - 8},${y + h / 2} ${x - 26},${y + h / 2 - 10} ${x - 26},${y + h / 2 + 10}`} fill={rgba(C.teal, 0.9)} />
        {label ? <text x={x - 70} y={y + h / 2 - 18} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>flow</text> : null}
      </> : null}
    </g>
  );
};
/** A sting: a thin rod from below up to the model's belly. */
export const Sting: React.FC<{x: number; y1: number; y2: number; o?: number}> = ({x, y1, y2, o = 1}) => (
  <g opacity={o}><line x1={x} y1={y1} x2={x} y2={y2} stroke={C.slate} strokeWidth={6} strokeLinecap="round" /><rect x={x - 22} y={y2 - 8} width={44} height={14} rx={4} fill={C.panel2} stroke={C.slate} strokeWidth={3} /></g>
);
/** A balance readout (SVG): a small panel with three bars, each against an in-range band. vals 0..1, band [0.3, 0.7]. */
export const Balance: React.FC<{x: number; y: number; vals: number[]; o?: number; glow?: number; bad?: number}> = ({x, y, vals, o = 1, glow = 0, bad = 0}) => {
  const W = 200, H = 96;
  return (
    <g opacity={o}>
      {glow > 0 ? <rect x={x - 8} y={y - 8} width={W + 16} height={H + 16} rx={18} fill={rgba(C.green, 0.25 * glow)} /> : null}
      <rect x={x} y={y} width={W} height={H} rx={12} fill={C.panel} stroke={bad > 0.5 ? C.red : glow > 0.5 ? C.green : C.slate} strokeWidth={3} />
      {vals.map((v, i) => {
        const bx = x + 26 + i * 58, by = y + 14, bh = H - 28;
        const inR = v >= 0.3 && v <= 0.7;
        return (
          <g key={i}>
            <rect x={bx} y={by} width={34} height={bh} rx={5} fill={rgba('#ffffff', 0.05)} />
            <rect x={bx} y={by + bh * 0.3} width={34} height={bh * 0.4} fill={rgba(C.green, 0.14)} />
            <rect x={bx + 4} y={by + bh * (1 - clamp01(v))} width={26} height={bh * clamp01(v)} rx={4} fill={inR ? (glow > 0.5 ? C.green : C.teal) : C.red} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- the gold network
export type NetOpts = {x: number; y: number; w: number; h: number; layers: number[]; o?: number; c?: string; shift?: number; widths?: number; frost?: number; knot?: number; nodeR?: number; seed?: string; ep?: number};
/** The learned network (SVG): layers of gold nodes joined by weighted edges. shift (any real) wobbles the widths;
    widths 0..1 mixes from even to varied; frost rims each node; knot adds a dense tangle of crossing edges. */
export const Net: React.FC<NetOpts> = ({x, y, w, h, layers, o = 1, c = C.gold, shift = 0, widths = 1, frost = 0, knot = 0, nodeR = 15, seed = 'n', ep = 1}) => {
  if (o <= 0) return null;
  const L = layers.length;
  const pos = layers.map((n, i) => Array.from({length: n}, (_, j) => ({x: x + (L === 1 ? w / 2 : (w * i) / (L - 1)), y: y + h / 2 + (j - (n - 1) / 2) * Math.min(h / Math.max(1, n - 1), 70)})));
  const edges: React.ReactNode[] = [];
  for (let i = 0; i < L - 1; i++) for (let a = 0; a < pos[i].length; a++) for (let b = 0; b < pos[i + 1].length; b++) {
    const r = (Math.sin(i * 7.1 + a * 3.3 + b * 5.7 + seed.length) + 1) / 2;
    const wob = Math.sin(shift * 2.4 + i * 1.3 + a * 2.1 + b * 0.7);
    const sw = 1.5 + widths * (r * 5 + 1.6 * wob);
    const P = pos[i][a], Q = pos[i + 1][b];
    edges.push(<line key={`${i}-${a}-${b}`} x1={P.x} y1={P.y} x2={P.x + (Q.x - P.x) * ep} y2={P.y + (Q.y - P.y) * ep} stroke={rgba(c, 0.55)} strokeWidth={Math.max(1, sw)} />);
  }
  const kn: React.ReactNode[] = [];
  if (knot > 0) {
    const all = pos.flat();
    const n = Math.round(70 * knot);
    for (let k = 0; k < n; k++) {
      const P = all[Math.floor(((Math.sin(k * 12.9898) + 1) / 2) * all.length) % all.length];
      const Q = all[Math.floor(((Math.sin(k * 78.233 + 1) + 1) / 2) * all.length) % all.length];
      const bx = (P.x + Q.x) / 2 + Math.sin(k * 3.7) * 120, by = (P.y + Q.y) / 2 + Math.cos(k * 2.3) * 90;
      kn.push(<path key={k} d={`M${P.x},${P.y} Q${bx},${by} ${Q.x},${Q.y}`} fill="none" stroke={rgba(c, 0.45)} strokeWidth={1.6} />);
    }
  }
  return (
    <g opacity={o}>
      {edges}
      {kn}
      {pos.flat().map((P, k) => (
        <g key={k}>
          {frost > 0 ? <circle cx={P.x} cy={P.y} r={nodeR + 8} fill="none" stroke={rgba('#dff4ff', 0.85 * frost)} strokeWidth={4} strokeDasharray="3 4" /> : null}
          <circle cx={P.x} cy={P.y} r={nodeR} fill={mix(C.panel2, c, 0.35)} stroke={c} strokeWidth={3.5} />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- small pieces
/** A small card (HTML) with a thin bright top edge. */
export const MiniCard: React.FC<{c?: string; w?: number | string; h?: number | string; pad?: string; dash?: boolean; soft?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.violet, w = '100%', h, pad = '14px 20px', dash, soft, style, children}) => (
  <div style={{boxSizing: 'border-box', width: w, height: h, padding: pad, borderRadius: 16, background: soft ? rgba(c, 0.1) : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px ${dash ? 'dashed' : 'solid'} ${rgba(c, dash ? 0.8 : 0.6)}`, borderTop: dash ? undefined : `5px solid ${c}`, color: C.text, fontFamily: FONT, ...style}}>{children}</div>
);
/** A quote, in curly quotation marks, with its source beneath. */
export const Quote: React.FC<{q: React.ReactNode; by?: React.ReactNode; s?: number; c?: string; byO?: number}> = ({q, by, s = 40, c = C.text, byO = 1}) => (
  <div>
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.28}}>{q}</div>
    {by ? <div style={{fontFamily: FONT, fontSize: Math.max(26, s * 0.66), fontWeight: 600, color: C.dim, marginTop: 12, opacity: byO}}>{by}</div> : null}
  </div>
);
/** Text that writes word by word as p goes 0..1. */
export const Words: React.FC<{t: string; p: number; hl?: (w: string, i: number) => React.CSSProperties | undefined}> = ({t, p, hl}) => {
  const ws = t.split(' ');
  return <>{ws.map((w, i) => <span key={i} style={{opacity: clamp01(p * ws.length - i), ...(hl ? hl(w, i) : {})}}>{w}{i < ws.length - 1 ? ' ' : ''}</span>)}</>;
};
