// Closing the Loop: this video's recurring elements and its helm world.
// The loop ring, the test joint, the response plot (curves from the joint simulation below), the boat on its
// water card, the compass card, and the small devices later slides call back (timer dial, spring, capstan,
// damper, torque arc). Positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bell = (t: number) => Math.sin(Math.PI * clamp01(t));
export {CL, interpolate};

// roles (series palette; the outline's extra roles)
export const GREY = '#c9ced6';
export const WATER = '#1b2330';
export const RUG = '#8a6648';
export const INK = C.text;

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** A mono label in SVG. */
export const Mono: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 700, a = 'start', o = 1, children}) => (
  <text x={x} y={y} fill={c} fontFamily={MONO} fontSize={s} fontWeight={w} textAnchor={a} opacity={o}>{children}</text>
);
/** A sans label in SVG. */
export const Sans: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 600, a = 'start', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined}>{children}</text>
);

/** A caption line, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; it?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 34, out, left, it = true, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: it ? 'italic' : 'normal', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** useS shortcut: a 0..1 fade that is 0 before the key. */
export const useFade = () => {
  const S = useS();
  return (k: K, dur = 12, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
};
export const useEase = () => {
  const S = useS();
  return (k: K, dur = 20, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
};

/** A coloured mono term. */
export const Tm: React.FC<{c?: string; o?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({c = C.text, o = 1, children, style}) => (
  <span style={{fontFamily: MONO, color: c, opacity: o, ...style}}>{children}</span>
);

// ---------------------------------------------------------------- the joint simulation (storyboard/frames.js, verbatim)
// One joint: m l² = 0.09 kg·m², viscous friction 1.0 N·m·s/rad, gravity torque 2.94 sin θ, target 90° from hanging,
// step 0.5 ms; the D term acts on the measured speed. Samples every 20 ms: [t (s), θ (°)].
const DEG = Math.PI / 180;
export const sim = (Kp: number, Ki: number, Kd: number, T = 2, dt = 0.0005) => {
  let th = 0, w = 0, ie = 0; const out: [number, number][] = [];
  for (let k = 0; k <= T / dt; k++) {
    const e = Math.PI / 2 - th; ie += e * dt;
    const u = Kp * e + Ki * ie - Kd * w, a = (u - 1.0 * w - 2.94 * Math.sin(th)) / 0.09;
    w += a * dt; th += w * dt;
    if (k % 40 === 0) out.push([k * dt, th / DEG]);
  }
  return out;
};
export type CurveK = 'p' | 'p60' | 'pi' | 'pid';
export const CURVES: Record<CurveK, [number, number][]> = {p: sim(12, 0, 0), p60: sim(60, 0, 0), pi: sim(12, 30, 0), pid: sim(12, 30, 0.8)};
export const CC: Record<CurveK, string> = {p: C.amber, p60: C.red, pi: C.blue, pid: C.green};
/** θ (°) of a simulated run at time t (s), 0..2. */
export const angAt = (k: CurveK, t: number) => {
  const c = CURVES[k];
  const u = clamp01(t / 2) * (c.length - 1);
  const i = Math.floor(u), f = u - i;
  return i >= c.length - 1 ? c[c.length - 1][1] : lerp(c[i][1], c[i + 1][1], f);
};
/** Peak of a run: [t, θ]. */
export const peakOf = (k: CurveK) => CURVES[k].reduce((m, x) => (x[1] > m[1] ? x : m));

// ---------------------------------------------------------------- the response plot (recurring 3)
export type PlotG = {x: number; y: number; w: number; h: number; X: (t: number) => number; Y: (a: number) => number};
export const plotG = (x: number, y: number, w: number, h: number, top = 140): PlotG => ({x, y, w, h, X: t => x + (t / 2) * w, Y: a => y + h - (a / top) * h});

/** Axes 0–2 s, 0–140°, with the green dashed 90° target line. */
export const PlotAxes: React.FC<{P: PlotG; o?: number; s?: number}> = ({P, o = 1, s = 24}) => (
  <g opacity={o}>
    <rect x={P.x - 20} y={P.y - 20} width={P.w + 40} height={P.h + 40} rx={18} fill={rgba(C.panel, 0.7)} stroke={C.line} strokeWidth={2} />
    <line x1={P.x} y1={P.y + P.h} x2={P.x + P.w} y2={P.y + P.h} stroke={C.dim} strokeWidth={3} />
    <line x1={P.x} y1={P.y} x2={P.x} y2={P.y + P.h} stroke={C.dim} strokeWidth={3} />
    {[0, 0.5, 1, 1.5, 2].map(t => <Mono key={t} x={P.X(t)} y={P.y + P.h + s + 10} s={s - 2} c={C.dim} w={500} a="middle">{String(t)}</Mono>)}
    {[0, 45, 135].map(a => <Mono key={a} x={P.x - 12} y={P.Y(a) + 8} s={s - 2} c={C.dim} w={500} a="end">{`${a}°`}</Mono>)}
    <line x1={P.x} y1={P.Y(90)} x2={P.x + P.w} y2={P.Y(90)} stroke={C.green} strokeWidth={3} strokeDasharray="12 9" />
    <Mono x={P.x - 12} y={P.Y(90) + 8} s={s} c={C.green} a="end">90°</Mono>
    <Sans x={P.x + P.w} y={P.y + P.h + 2 * s + 18} s={s} c={C.dim} a="end">time (s)</Sans>
    <Sans x={P.x + 8} y={P.y - 30} s={s} c={C.dim}>angle</Sans>
  </g>
);
/** One simulated run drawn on the plot up to time 2p (seconds = 2 × p). */
export const Curve: React.FC<{P: PlotG; k: CurveK; p?: number; c?: string; sw?: number; o?: number; dash?: string}> = ({P, k, p = 1, c, sw = 5, o = 1, dash}) => {
  if (p <= 0) return null;
  const tEnd = 2 * clamp01(p);
  const pts = CURVES[k].filter(([t]) => t <= tEnd).map(([t, a]) => `${P.X(t).toFixed(1)},${P.Y(a).toFixed(1)}`);
  pts.push(`${P.X(tEnd).toFixed(1)},${P.Y(angAt(k, tEnd)).toFixed(1)}`);
  return <polyline points={pts.join(' ')} fill="none" stroke={c || CC[k]} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" opacity={o} strokeDasharray={dash} />;
};

// ---------------------------------------------------------------- the test joint (recurring 2)
/** Tip of a link from pivot (x, y), length L, angle th (°) from hanging straight down, swinging out to the right. */
export const tipOf = (x: number, y: number, L: number, th: number) => ({x: x + L * Math.sin(th * DEG), y: y + L * Math.cos(th * DEG)});
export const Joint: React.FC<{x: number; y: number; L?: number; th: number; o?: number; target?: number; motor?: number; motorC?: string; kg?: boolean; r?: number; sw?: number; links?: number}> =
  ({x, y, L = 300, th, o = 1, target = 0, motor = 0, motorC = C.violet, kg = true, r = 34, sw = 16}) => {
    const t = tipOf(x, y, L, th);
    return (
      <g opacity={o}>
        {target > 0 ? (
          <g opacity={target}>
            <line x1={x} y1={y} x2={x + L + 130} y2={y} stroke={C.green} strokeWidth={3.5} strokeDasharray="14 10" />
            <Mono x={x + L + 140} y={y + 10} s={28} c={C.green}>90°</Mono>
          </g>
        ) : null}
        <line x1={x} y1={y} x2={t.x} y2={t.y} stroke={C.violet} strokeWidth={sw} strokeLinecap="round" />
        <circle cx={t.x} cy={t.y} r={r} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={4} />
        {kg ? <Sans x={t.x} y={t.y + 10} s={r * 0.62} c={C.text} w={800} a="middle">1 kg</Sans> : null}
        {motor > 0 ? <circle cx={x} cy={y} r={36 * motor} fill={rgba(motorC, 0.3)} stroke={motorC} strokeWidth={4} /> : null}
        <circle cx={x} cy={y} r={12} fill={C.slate} stroke={C.bg} strokeWidth={3} />
      </g>
    );
  };

/** A curved torque arrow round (x, y): radius r from a0 to a1 (° , SVG angles: 0 = right, 90 = down), drawn to p. */
export const TorqueArc: React.FC<{x: number; y: number; r?: number; a0?: number; a1?: number; p?: number; c?: string; w?: number; o?: number}> = ({x, y, r = 70, a0 = 120, a1 = -60, p = 1, c = C.violet, w = 6, o = 1}) => {
  if (p <= 0) return null;
  const ae = a0 + (a1 - a0) * clamp01(p);
  const P = (a: number) => [x + r * Math.cos(a * DEG), y + r * Math.sin(a * DEG)];
  const [sx, sy] = P(a0), [ex, ey] = P(ae);
  const large = Math.abs(ae - a0) > 180 ? 1 : 0, sweep = ae > a0 ? 1 : 0;
  const tan = ae + (sweep ? 90 : -90);
  const hs = w * 3;
  return (
    <g opacity={o}>
      <path d={`M${sx},${sy} A${r},${r} 0 ${large} ${sweep} ${ex},${ey}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />
      {p > 0.6 ? <polygon points={`0,0 ${-hs * 1.4},${-hs * 0.7} ${-hs * 1.4},${hs * 0.7}`} fill={c} transform={`translate(${ex},${ey}) rotate(${tan})`} /> : null}
    </g>
  );
};

/** A straight arrow (no draw-in), SVG. */
export const Arr: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; o?: number; dash?: string}> = ({x1, y1, x2, y2, c = C.text, w = 5, o = 1, dash}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), hs = w * 3;
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1 || o <= 0) return null;
  const ex = x2 - Math.cos(a) * hs * 1.2, ey = y2 - Math.sin(a) * hs * 1.2;
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <polygon points={`0,0 ${-hs * 1.5},${-hs * 0.75} ${-hs * 1.5},${hs * 0.75}`} fill={c} transform={`translate(${x2},${y2}) rotate(${a / DEG})`} />
    </g>
  );
};

// ---------------------------------------------------------------- spring, capstan, damper (S3, S7-1)
/** A coil spring from (x1, y1) to (x2, y2): n coils, half-width hw. */
export const Spring: React.FC<{x1: number; y1: number; x2: number; y2: number; n?: number; hw?: number; c?: string; w?: number; o?: number}> = ({x1, y1, x2, y2, n = 10, hw = 16, c = C.blue, w = 4, o = 1}) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
  const lead = Math.min(24, L * 0.12);
  const pts: string[] = [`${x1},${y1}`, `${x1 + ux * lead},${y1 + uy * lead}`];
  const body = L - 2 * lead;
  for (let i = 0; i < n * 2; i++) {
    const s = lead + (body * (i + 0.5)) / (n * 2);
    const side = i % 2 ? -1 : 1;
    pts.push(`${x1 + ux * s + nx * hw * side},${y1 + uy * s + ny * hw * side}`);
  }
  pts.push(`${x2 - ux * lead},${y2 - uy * lead}`, `${x2},${y2}`);
  return <polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={o} />;
};

/** A ratchet capstan: drum at (x, y), radius r, turned rot degrees; the pawl engaged when pawl = 1. */
export const Capstan: React.FC<{x: number; y: number; r?: number; rot?: number; pawl?: number; c?: string; o?: number; wound?: number}> = ({x, y, r = 46, rot = 0, pawl = 0, c = C.green, o = 1, wound = 0}) => {
  const teeth = 12;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * 360 + rot, a1 = a0 + 360 / teeth * 0.8;
    const p = (a: number, rr: number) => `${x + rr * Math.cos(a * DEG)},${y + rr * Math.sin(a * DEG)}`;
    pts.push(p(a0, r), p(a1, r + 12), p(a1, r));
  }
  return (
    <g opacity={o}>
      <polygon points={pts.join(' ')} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3.5} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={r * 0.62 + wound * r * 0.25} fill={rgba(c, 0.45)} stroke={c} strokeWidth={3} />
      <circle cx={x} cy={y} r={7} fill={C.bg} stroke={c} strokeWidth={3} />
      <line x1={x} y1={y} x2={x + r * 0.55 * Math.cos(rot * DEG)} y2={y + r * 0.55 * Math.sin(rot * DEG)} stroke={c} strokeWidth={3} />
      {/* pawl, hinged above right */}
      <g transform={`rotate(${lerp(-22, 0, pawl)} ${x + r + 34} ${y - r - 10})`}>
        <line x1={x + r + 34} y1={y - r - 10} x2={x + r * 0.78} y2={y - r * 0.78} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
        <circle cx={x + r + 34} cy={y - r - 10} r={6} fill={C.text} />
      </g>
    </g>
  );
};

/** A dashpot from (x1, y1) (cylinder end) towards (x2, y2) (rod end); the piston at fraction pos of the cylinder. */
export const Dashpot: React.FC<{x1: number; y1: number; x2: number; y2: number; pos?: number; c?: string; o?: number; cylL?: number; rod?: number}> = ({x1, y1, x2, y2, pos = 0.5, c = C.amber, o = 1, cylL = 120, rod}) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const a = Math.atan2(y2 - y1, x2 - x1) / DEG;
  const cl = rod === undefined ? Math.min(cylL, L * 0.7) : cylL;
  const px = rod === undefined ? cl * (0.2 + 0.7 * clamp01(pos)) : Math.max(8, Math.min(cl - 8, L - rod));
  return (
    <g opacity={o} transform={`translate(${x1},${y1}) rotate(${a})`}>
      <rect x={0} y={-22} width={cl} height={44} rx={6} fill={rgba(c, 0.18)} stroke={c} strokeWidth={3.5} />
      <rect x={px - 6} y={-17} width={12} height={34} rx={3} fill={c} />
      <line x1={px} y1={0} x2={L} y2={0} stroke={c} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

// ---------------------------------------------------------------- the loop ring (recurring 1), local geometry
export type RingKey = 'ring' | 'r' | 'sum' | 'e' | 'ctl' | 'u' | 'rob' | 'x' | 'sen' | 'y';
const RA: Record<string, number> = {sum: 180, e: 225, ctl: 270, u: 315, rob: 360, x: 45, sen: 90, y: 135};
/** Positions of the ring's parts (local, centre 0, 0, radius R). */
export const ringPos = (R: number) => {
  const o: Record<string, [number, number]> = {};
  for (const k in RA) o[k] = [R * Math.cos(RA[k] * DEG), R * Math.sin(RA[k] * DEG)];
  o.r = [-R - 190, 0];
  return o;
};
export const RING_COL: Record<string, string> = {r: C.green, e: C.red, u: C.blue, x: C.violet, y: C.amber, ctl: C.blue, rob: C.violet, sen: C.amber, sum: C.text};
/**
 * The feedback loop drawn as a ring: r into a summing circle (minus where y comes in), e, the controller box,
 * u, the robot box, x, the sensor box, y back. show: per-part opacity (default 1); lit: per-part glow; token:
 * 0..1 a dot running round once from the sum (negative: none); pos: per-part local overrides (S3-4).
 */
export const LoopRing: React.FC<{cx: number; cy: number; R?: number; sc?: number; show?: Partial<Record<RingKey, number>>; lit?: Partial<Record<RingKey, number>>; token?: number; pos?: Partial<Record<RingKey, [number, number]>>; o?: number; ringO?: number; hideY?: boolean; boxes?: boolean; fs?: number}> =
  ({cx, cy, R = 250, sc = 1, show = {}, lit = {}, token = -1, pos = {}, o = 1, ringO = 1, hideY, boxes = true, fs = 30}) => {
    const P = {...ringPos(R), ...pos} as Record<string, [number, number]>;
    const sh = (k: RingKey) => (show[k] ?? 1);
    const ring = clamp01(sh('ring'));
    const circ = 2 * Math.PI * R;
    const BOX: Record<string, string> = {ctl: 'controller', rob: 'robot', sen: 'sensors'};
    const tk = token >= 0 ? [R * Math.cos((180 + 360 * clamp01(token)) * DEG), R * Math.sin((180 + 360 * clamp01(token)) * DEG)] : null;
    return (
      <g transform={`translate(${cx},${cy}) scale(${sc})`} opacity={o}>
        {ring > 0 ? (
          <g opacity={ringO}>
            <circle cx={0} cy={0} r={R} fill="none" stroke={C.slate} strokeWidth={5} strokeDasharray={`${circ} ${circ}`} strokeDashoffset={circ * (1 - ring)} transform="rotate(180)" />
            {[202, 303, 22, 122].map((a, i) => ring > (((a - 180 + 360) % 360) / 360) ? (
              <polygon key={i} points="0,0 -18,-10 -18,10" fill={C.slate} transform={`translate(${R * Math.cos(a * DEG)},${R * Math.sin(a * DEG)}) rotate(${a + 90})`} />
            ) : null)}
          </g>
        ) : null}
        {sh('r') > 0 ? (
          <g opacity={sh('r')}>
            <line x1={P.r[0] + 30} y1={P.r[1]} x2={P.sum[0] - 38} y2={P.sum[1]} stroke={C.green} strokeWidth={5} />
            <polygon points="0,0 -18,-10 -18,10" fill={C.green} transform={`translate(${P.sum[0] - 34},${P.sum[1]})`} />
          </g>
        ) : null}
        {sh('sum') > 0 ? (
          <g opacity={sh('sum')} transform={`translate(${P.sum[0]},${P.sum[1]})`}>
            <circle r={34} fill={C.panel2} stroke={C.text} strokeWidth={4} />
            <line x1={-14} y1={0} x2={14} y2={0} stroke={C.text} strokeWidth={4} />
            <line x1={0} y1={-14} x2={0} y2={14} stroke={C.text} strokeWidth={4} />
            <Mono x={18} y={64} s={40} c={C.red} a="middle">−</Mono>
          </g>
        ) : null}
        {(['ctl', 'rob', 'sen'] as RingKey[]).map(k => sh(k) > 0 && boxes ? (
          <g key={k} opacity={sh(k)} transform={`translate(${P[k][0]},${P[k][1]})`}>
            <rect x={-110} y={-38} width={220} height={76} rx={16} fill={rgba(RING_COL[k], 0.22 + 0.4 * (lit[k] ?? 0))} stroke={RING_COL[k]} strokeWidth={4} />
            <Sans x={0} y={11} s={fs} c={C.text} w={700} a="middle">{BOX[k]}</Sans>
          </g>
        ) : null)}
        {(['r', 'e', 'u', 'x', 'y'] as RingKey[]).map(k => sh(k) > 0 && !(k === 'y' && hideY) ? (
          <g key={k} opacity={sh(k)} transform={`translate(${P[k][0]},${P[k][1]})`}>
            <circle r={30 + 6 * (lit[k] ?? 0)} fill={rgba(RING_COL[k], 0.25 + 0.5 * (lit[k] ?? 0))} stroke={RING_COL[k]} strokeWidth={4} />
            <Mono x={0} y={13} s={38} c={C.text} a="middle">{k}</Mono>
          </g>
        ) : null)}
        {tk ? <circle cx={tk[0]} cy={tk[1]} r={14} fill={C.green} stroke={C.bg} strokeWidth={3} /> : null}
      </g>
    );
  };

// ---------------------------------------------------------------- the boat (recurring 4)
/** The water card: a flat dark blue-grey panel, seen from above. */
export const Water: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <rect x={x} y={y} width={w} height={h} rx={22} fill={WATER} stroke={rgba(C.blue, 0.25)} strokeWidth={2} opacity={o} />
);
/** The hull, seen from above, bow towards heading a (° , 0 = right, positive clockwise); rudder angle rud (°). */
export const Hull: React.FC<{x: number; y: number; a?: number; rud?: number; s?: number; o?: number; head?: number; headC?: string; headL?: number}> = ({x, y, a = 0, rud = 0, s = 1, o = 1, head = 0, headC = C.violet, headL = 260}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    {head > 0 ? <line x1={70} y1={0} x2={70 + headL / s} y2={0} stroke={headC} strokeWidth={4 / s} strokeDasharray={`${12 / s} ${8 / s}`} opacity={head} /> : null}
    <g transform={`rotate(${-rud} -58 0)`}>
      <line x1={-58} y1={0} x2={-88} y2={0} stroke={C.violet} strokeWidth={8} strokeLinecap="round" />
    </g>
    <path d="M70,0 C40,-26 -20,-30 -58,-22 L-58,22 C-20,30 40,26 70,0 Z" fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={4} />
    <circle cx={-18} cy={0} r={8} fill={C.violet} />
  </g>
);
/** The helm's wheel glyph. */
export const Wheel: React.FC<{x: number; y: number; r?: number; rot?: number; c?: string; o?: number}> = ({x, y, r = 34, rot = 0, c = C.blue, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <circle r={r} fill="none" stroke={c} strokeWidth={5} />
    <circle r={r * 0.25} fill={c} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
      <line key={a} x1={0} y1={0} x2={(r + 12) * Math.cos(a * DEG)} y2={(r + 12) * Math.sin(a * DEG)} stroke={c} strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);
/** A compass glyph, needle at nd degrees (0 = north/up). */
export const CompassGlyph: React.FC<{x: number; y: number; r?: number; nd?: number; c?: string; o?: number}> = ({x, y, r = 30, nd = 0, c = C.amber, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <circle r={r} fill={rgba(c, 0.12)} stroke={c} strokeWidth={4} />
    <g transform={`rotate(${nd})`}>
      <polygon points={`0,${-r * 0.8} ${r * 0.2},0 0,${r * 0.8} ${-r * 0.2},0`} fill={c} />
      <polygon points={`0,${-r * 0.8} ${r * 0.2},0 ${-r * 0.2},0`} fill={C.red} />
    </g>
  </g>
);

// ---------------------------------------------------------------- the compass card (S0-2, S7-1)
/** A large compass card: rim ticks, N E S W, a needle at nd degrees (0 = north). rimRing turns the rim into a loop ring. */
export const CompassCard: React.FC<{cx: number; cy: number; R: number; nd: number; o?: number; letters?: boolean; rimLoop?: number}> = ({cx, cy, R, nd, o = 1, letters = true, rimLoop = 0}) => (
  <g transform={`translate(${cx},${cy})`} opacity={o}>
    <circle r={R} fill={rgba(C.panel, 0.85)} stroke={mix(C.line, C.green, rimLoop)} strokeWidth={4 + 4 * rimLoop} />
    <circle r={R - 26} fill="none" stroke={rgba(C.amber, 0.25)} strokeWidth={2} />
    {Array.from({length: 72}, (_, i) => {
      const a = i * 5 * DEG, l = i % 18 === 0 ? 26 : i % 2 === 0 ? 14 : 8;
      return <line key={i} x1={(R - 2) * Math.sin(a)} y1={-(R - 2) * Math.cos(a)} x2={(R - 2 - l) * Math.sin(a)} y2={-(R - 2 - l) * Math.cos(a)} stroke={rgba(C.amber, i % 18 === 0 ? 0.9 : 0.45)} strokeWidth={i % 18 === 0 ? 4 : 2} />;
    })}
    {rimLoop > 0 ? [45, 135, 225, 315].map(a => (
      <polygon key={a} points="0,0 -20,-11 -20,11" fill={C.green} opacity={rimLoop} transform={`translate(${R * Math.sin(a * DEG)},${-R * Math.cos(a * DEG)}) rotate(${a})`} />
    )) : null}
    {letters ? [['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(([l, a]) => (
      <Sans key={l as string} x={(R + 36) * Math.sin((a as number) * DEG)} y={-(R + 36) * Math.cos((a as number) * DEG) + 12} s={34} c={C.amber} w={800} a="middle">{l}</Sans>
    )) : null}
    <g transform={`rotate(${nd})`}>
      <polygon points={`0,${-R * 0.42} 16,0 0,${R * 0.22} -16,0`} fill={C.amber} opacity={0.95} />
      <polygon points={`0,${-R * 0.42} 16,0 -16,0`} fill={C.red} />
    </g>
    <circle r={10} fill={C.bg} stroke={C.amber} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- small glyphs
/** The timer dial (S0-1; recalled once in S2-2): face, a hand that sweeps p of a turn, a label. */
export const Dial: React.FC<{x: number; y: number; r?: number; p?: number; label?: string; o?: number; c?: string}> = ({x, y, r = 46, p = 0, label, o = 1, c = GREY}) => {
  const a = p * 360;
  const ex = x + r * Math.sin(a * DEG), ey = y - r * Math.cos(a * DEG);
  const large = a > 180 ? 1 : 0;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill={C.panel2} stroke={c} strokeWidth={4} />
      {p > 0.001 && p < 0.999 ? <path d={`M${x},${y} L${x},${y - r} A${r},${r} 0 ${large} 1 ${ex},${ey} Z`} fill={rgba(c, 0.3)} /> : null}
      {p >= 0.999 ? <circle cx={x} cy={y} r={r - 2} fill={rgba(c, 0.3)} /> : null}
      <line x1={x} y1={y} x2={x + (r - 8) * Math.sin(a * DEG)} y2={y - (r - 8) * Math.cos(a * DEG)} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
      <circle cx={x} cy={y} r={5} fill={C.text} />
      {label ? <Mono x={x} y={y - r - 14} s={28} c={c} a="middle">{label}</Mono> : null}
    </g>
  );
};

/** A plain grey toaster, front view: body w × h at (x, y) top-left; two slots on top. */
export const Toaster: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; lever?: number; c?: string}> = ({x, y, w = 300, h = 190, o = 1, lever = 0, c = GREY}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={44} fill="#2a2e36" stroke={c} strokeWidth={4} />
    <rect x={x + w * 0.18} y={y - 6} width={w * 0.64} height={14} rx={7} fill={C.bg} stroke={c} strokeWidth={3} />
    {/* lever slot and lever on the side */}
    <line x1={x + w + 2} y1={y + 40} x2={x + w + 2} y2={y + h - 40} stroke={rgba(c, 0.5)} strokeWidth={4} />
    <rect x={x + w - 2} y={lerp(y + h - 62, y + 30, lever)} width={34} height={20} rx={6} fill={c} />
    <rect x={x + 24} y={y + h - 8} width={40} height={14} rx={4} fill={c} />
    <rect x={x + w - 64} y={y + h - 8} width={40} height={14} rx={4} fill={c} />
  </g>
);
/** An eye glyph. */
export const Eye: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = GREY, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M-50,0 Q0,-38 50,0 Q0,38 -50,0 Z" fill={rgba(c, 0.12)} stroke={c} strokeWidth={4} />
    <circle r={16} fill={c} />
    <circle r={6} fill={C.bg} />
  </g>
);

/** A generic wheeled robot seen from above (Shakey's floor plan, S6-2's robot). */
export const BotTop: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; a?: number}> = ({x, y, s = 1, c = C.violet, o = 1, a = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <rect x={-30} y={-38} width={12} height={22} rx={4} fill={C.slate} />
    <rect x={-30} y={16} width={12} height={22} rx={4} fill={C.slate} />
    <rect x={18} y={-38} width={12} height={22} rx={4} fill={C.slate} />
    <rect x={18} y={16} width={12} height={22} rx={4} fill={C.slate} />
    <rect x={-28} y={-28} width={56} height={56} rx={12} fill={rgba(c, 0.35)} stroke={c} strokeWidth={4} />
    <circle cx={14} cy={0} r={7} fill={c} />
  </g>
);

/** A two-link arm from a shoulder at (x, y): link lengths l1, l2, shoulder angle a1 and elbow angle a2 (° , relative,
    SVG angles: 0 = right, negative = up). Returns the elbow and tip too. */
export const arm2 = (x: number, y: number, l1: number, l2: number, a1: number, a2: number) => {
  const ex = x + l1 * Math.cos(a1 * DEG), ey = y + l1 * Math.sin(a1 * DEG);
  const tx = ex + l2 * Math.cos((a1 + a2) * DEG), ty = ey + l2 * Math.sin((a1 + a2) * DEG);
  return {ex, ey, tx, ty};
};
export const Arm2: React.FC<{x: number; y: number; l1?: number; l2?: number; a1: number; a2: number; c?: string; w?: number; o?: number; base?: boolean; parts?: number}> = ({x, y, l1 = 220, l2 = 180, a1, a2, c = C.violet, w = 18, o = 1, base = true, parts = 0}) => {
  const g = arm2(x, y, l1, l2, a1, a2);
  const gap = parts * 10;
  const ux = (g.ex - x) / l1, uy = (g.ey - y) / l1;
  return (
    <g opacity={o}>
      {base ? <rect x={x - 46} y={y + 14} width={92} height={22} rx={6} fill={C.slate} /> : null}
      <line x1={x} y1={y} x2={g.ex - ux * gap} y2={g.ey - uy * gap} stroke={c} strokeWidth={w} strokeLinecap="round" />
      <line x1={g.ex + ux * gap} y1={g.ey + uy * gap} x2={g.tx} y2={g.ty} stroke={c} strokeWidth={w * 0.85} strokeLinecap="round" />
      <circle cx={x} cy={y} r={w * 0.9} fill={C.slate} stroke={C.bg} strokeWidth={3} />
      <circle cx={g.ex} cy={g.ey} r={w * 0.7} fill={C.slate} stroke={C.bg} strokeWidth={3} />
    </g>
  );
};

// ---------------------------------------------------------------- dotted symbols
// JetBrains Mono does not place combining dots (θ̇, θ̈, q̇, q̈) well: draw the dots over the letter instead.
/** A letter with n dots above it (time derivatives). */
export const Dotted: React.FC<{l: string; n: number}> = ({l, n}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>
    {l}
    <span style={{position: 'absolute', left: 0, right: 0, top: '-0.08em', display: 'flex', justifyContent: 'center', gap: '0.12em', pointerEvents: 'none'}}>
      {Array.from({length: n}, (_, i) => <span key={i} style={{width: '0.14em', height: '0.14em', borderRadius: '50%', background: 'currentColor', display: 'inline-block'}} />)}
    </span>
  </span>
);
/** Renders an equation string, turning base + U+0307 / U+0308 into dotted letters. */
export const eqx = (s: string): React.ReactNode => {
  const out: React.ReactNode[] = [];
  let buf = '';
  const chars = Array.from(s);
  for (let i = 0; i < chars.length; i++) {
    const nx = chars[i + 1];
    if (nx === '̇' || nx === '̈') {
      if (buf) { out.push(buf); buf = ''; }
      out.push(<Dotted key={i} l={chars[i]} n={nx === '̇' ? 1 : 2} />);
      i++;
    } else buf += chars[i];
  }
  if (buf) out.push(buf);
  return <>{out}</>;
};
