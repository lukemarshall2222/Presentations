// Where Is the Hand?: this video's recurring elements and its surveying world.
// The frame glyph (rulers glued to things), the benchmark sign, the map grid, the two-link arm (computed,
// never eyeballed: links rotate about their joints), a bracketed matrix, angle arcs, dials, survey pins and
// the folded map that opens panel by panel (S0-2, reopened in S6-1). All positions are in the 1920×1080 frame.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const bump = (t: number) => Math.sin(Math.PI * clamp01(t)); // 0 → 1 → 0
export {CL, interpolate};
export const D2R = Math.PI / 180;

/** Colour roles (outline § 0), mapped onto the series palette. */
export const R = {
  geo: C.teal, geo2: C.blue, body: C.violet, read: C.amber, ok: C.green, bad: C.red,
  red: C.red, hi: '#e8c35a', grey: '#c9ced6', paper: '#ebe7e0',
};

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});
export const mo = (t: React.ReactNode, c?: string) => <span style={{fontFamily: MONO, fontStyle: 'normal', fontSize: '0.92em', color: c}}>{t}</span>;

/** A caption on a key (italic). */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; it?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 940, x = 100, w = 1720, c = C.text, s = 34, out, left, it = true, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: it ? 'italic' : 'normal', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** SVG text. */
export const L: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; bg?: boolean; children?: React.ReactNode}> = ({x, y, c = C.text, s = 30, w = 700, mono, a = 'middle', o = 1, it, bg, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined}
    stroke={bg ? C.bg : undefined} strokeWidth={bg ? 8 : undefined} paintOrder={bg ? 'stroke' : undefined} strokeLinejoin="round">{children}</text>
);

// ---------------------------------------------------------------- the map (world units to screen)
export type Map = {ox: number; oy: number; u: number};
export const P = (m: Map, x: number, y: number): [number, number] => [m.ox + m.u * x, m.oy - m.u * y];

/** Forward kinematics of the flat two-link arm, angles in degrees: elbow and hand in world units. */
export const fk = (l1: number, l2: number, t1: number, t2: number) => {
  const a = t1 * D2R, b = (t1 + t2) * D2R;
  const e: [number, number] = [l1 * Math.cos(a), l1 * Math.sin(a)];
  const h: [number, number] = [e[0] + l2 * Math.cos(b), e[1] + l2 * Math.sin(b)];
  return {e, h};
};
/** Inverse kinematics (law of cosines), degrees; sgn +1 or −1 picks the sign of θ₂. Clamps outside reach. */
export const ik = (l1: number, l2: number, px: number, py: number, sgn = 1) => {
  const r2 = px * px + py * py;
  const c2 = Math.max(-1, Math.min(1, (r2 - l1 * l1 - l2 * l2) / (2 * l1 * l2)));
  const t2 = sgn * Math.acos(c2);
  const t1 = Math.atan2(py, px) - Math.atan2(l2 * Math.sin(t2), l1 + l2 * Math.cos(t2));
  return {t1: t1 / D2R, t2: t2 / D2R};
};
/** The 2 × 2 Jacobian of the flat two-link arm, degrees in. */
export const jac = (l1: number, l2: number, t1: number, t2: number) => {
  const a = t1 * D2R, b = (t1 + t2) * D2R;
  return [[-l1 * Math.sin(a) - l2 * Math.sin(b), -l2 * Math.sin(b)], [l1 * Math.cos(a) + l2 * Math.cos(b), l2 * Math.cos(b)]];
};

/** The map grid (recurring 3): thin squares, 1-unit ticks, axes, grid references. */
export const Grid: React.FC<{m: Map; x0: number; x1: number; y0: number; y1: number; o?: number; step?: number; labels?: boolean; axes?: boolean; c?: string}> = ({m, x0, x1, y0, y1, o = 1, step = 0.5, labels = true, axes = true, c = '#8fa0b8'}) => {
  if (o <= 0) return null;
  const xs: number[] = [], ys: number[] = [];
  for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-6; v += step) xs.push(+v.toFixed(3));
  for (let v = Math.ceil(y0 / step) * step; v <= y1 + 1e-6; v += step) ys.push(+v.toFixed(3));
  const [X0, Y0] = P(m, x0, y0), [X1, Y1] = P(m, x1, y1);
  const [OX, OY] = P(m, 0, 0);
  const int = (v: number) => Math.abs(v - Math.round(v)) < 1e-6;
  return (
    <g opacity={o}>
      {xs.map(v => <line key={'x' + v} x1={P(m, v, 0)[0]} y1={Y0} x2={P(m, v, 0)[0]} y2={Y1} stroke={rgba(c, int(v) ? 0.3 : 0.13)} strokeWidth={int(v) ? 1.6 : 1} />)}
      {ys.map(v => <line key={'y' + v} x1={X0} y1={P(m, 0, v)[1]} x2={X1} y2={P(m, 0, v)[1]} stroke={rgba(c, int(v) ? 0.3 : 0.13)} strokeWidth={int(v) ? 1.6 : 1} />)}
      {axes ? <>
        <line x1={X0} y1={OY} x2={X1 + 10} y2={OY} stroke={rgba(c, 0.75)} strokeWidth={2.5} />
        <line x1={OX} y1={Y0} x2={OX} y2={Y1 - 10} stroke={rgba(c, 0.75)} strokeWidth={2.5} />
      </> : null}
      {labels ? xs.filter(v => int(v) && v !== 0).map(v => <g key={'tx' + v}>
        <line x1={P(m, v, 0)[0]} y1={OY - 8} x2={P(m, v, 0)[0]} y2={OY + 8} stroke={rgba(c, 0.9)} strokeWidth={2.5} />
        <L x={P(m, v, 0)[0]} y={OY + 38} c={rgba(C.dim, 1)} s={24} w={500} mono>{v}</L></g>) : null}
      {labels ? ys.filter(v => int(v) && v !== 0).map(v => <g key={'ty' + v}>
        <line x1={OX - 8} y1={P(m, 0, v)[1]} x2={OX + 8} y2={P(m, 0, v)[1]} stroke={rgba(c, 0.9)} strokeWidth={2.5} />
        <L x={OX - 16} y={P(m, 0, v)[1] + 8} c={rgba(C.dim, 1)} s={24} w={500} mono a="end">{v}</L></g>) : null}
    </g>
  );
};

/** The surveyor's bench-mark sign (recurring 2): a level bar over a broad arrow, centred under (x, y). */
export const Benchmark: React.FC<{x: number; y: number; o?: number; s?: number; c?: string}> = ({x, y, o = 1, s = 1, c = R.grey}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <line x1={-26} y1={14} x2={26} y2={14} stroke={c} strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={18} x2={0} y2={56} stroke={c} strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={18} x2={-20} y2={52} stroke={c} strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={18} x2={20} y2={52} stroke={c} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** One ruler arrow: a line with small ticks and a head. Angle in degrees, maths sense (counter-clockwise). */
export const RulerArrow: React.FC<{x: number; y: number; ang: number; len: number; c?: string; w?: number; p?: number; ticks?: number; label?: string; o?: number; ls?: number}> = ({x, y, ang, len, c = R.geo, w = 5, p = 1, ticks = 4, label, o = 1, ls = 28}) => {
  if (p <= 0 || o <= 0) return null;
  const ux = Math.cos(ang * D2R), uy = -Math.sin(ang * D2R);
  const L1 = len * clamp01(p);
  const nx = -uy, ny = ux;
  const hs = w * 3;
  const ex = x + ux * L1, ey = y + uy * L1;
  return (
    <g opacity={o}>
      <line x1={x} y1={y} x2={ex - ux * hs} y2={ey - uy * hs} stroke={c} strokeWidth={w} strokeLinecap="round" />
      {Array.from({length: ticks}, (_, i) => (i + 1) / (ticks + 1)).filter(t => t * len < L1 - hs).map(t => (
        <line key={t} x1={x + ux * len * t} y1={y + uy * len * t} x2={x + ux * len * t + nx * w * 2} y2={y + uy * len * t + ny * w * 2} stroke={c} strokeWidth={w * 0.6} />
      ))}
      <polygon points={`${ex},${ey} ${ex - ux * hs * 1.6 + nx * hs * 0.75},${ey - uy * hs * 1.6 + ny * hs * 0.75} ${ex - ux * hs * 1.6 - nx * hs * 0.75},${ey - uy * hs * 1.6 - ny * hs * 0.75}`} fill={c} />
      {label && p > 0.8 ? <L x={ex + ux * 26} y={ey + uy * 26 + ls * 0.35} c={c} s={ls} w={700} mono>{label}</L> : null}
    </g>
  );
};

/** The frame glyph (recurring 1), 2-D: two teal ruler arrows from an origin, turned by ang degrees. */
export const Frame2: React.FC<{x: number; y: number; ang?: number; len?: number; p?: number; o?: number; c?: string; c2?: string; w?: number; lx?: string; ly?: string; ls?: number; dot?: boolean}> = ({x, y, ang = 0, len = 120, p = 1, o = 1, c = R.geo, c2, w = 5, lx = 'x', ly = 'y', ls = 26, dot = true}) => {
  if (o <= 0 || p <= 0) return null;
  return (
    <g opacity={o}>
      <RulerArrow x={x} y={y} ang={ang} len={len} c={c} w={w} p={p} label={lx} ls={ls} ticks={3} />
      <RulerArrow x={x} y={y} ang={ang + 90} len={len} c={c2 || c} w={w} p={p} label={ly} ls={ls} ticks={3} />
      {dot ? <circle cx={x} cy={y} r={w * 1.3} fill={c} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- 3-D (orthographic) helpers
export type V3 = [number, number, number];
/** Orthographic view: world z up; yaw turns the floor, pitch looks down from above. Returns a projector. */
export const view3 = (ox: number, oy: number, u: number, yaw = 30, pitch = 20) => {
  const cy = Math.cos(yaw * D2R), sy = Math.sin(yaw * D2R), cp = Math.cos(pitch * D2R), sp = Math.sin(pitch * D2R);
  const pr = (v: V3): [number, number] => {
    const right = -v[0] * sy + v[1] * cy;
    const dep = v[0] * cy + v[1] * sy;
    const up = v[2] * cp - dep * sp;
    return [ox + u * right, oy - u * up];
  };
  const depth = (v: V3) => { const dep = v[0] * cy + v[1] * sy; return v[2] * sp + dep * cp; };
  return {pr, depth, u, ox, oy};
};
export type View = ReturnType<typeof view3>;
export const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sc3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const rotZ = (v: V3, d: number): V3 => { const c = Math.cos(d * D2R), s = Math.sin(d * D2R); return [c * v[0] - s * v[1], s * v[0] + c * v[1], v[2]]; };
export const rotX = (v: V3, d: number): V3 => { const c = Math.cos(d * D2R), s = Math.sin(d * D2R); return [v[0], c * v[1] - s * v[2], s * v[1] + c * v[2]]; };
/** Rotate v about a unit axis k by d degrees (Rodrigues). */
export const rotAx = (v: V3, k: V3, d: number): V3 => {
  const c = Math.cos(d * D2R), s = Math.sin(d * D2R);
  const cr: V3 = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
  const dt = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
  return [v[0] * c + cr[0] * s + k[0] * dt * (1 - c), v[1] * c + cr[1] * s + k[1] * dt * (1 - c), v[2] * c + cr[2] * s + k[2] * dt * (1 - c)];
};

/** A 3-D frame glyph: three teal ruler arrows from world point o along axes ex, ey, ez (unit vectors). */
export const Frame3: React.FC<{v: View; o?: V3; ex?: V3; ey?: V3; ez?: V3; len?: number; p?: number; op?: number; c?: string; w?: number; labels?: [string, string, string]; ls?: number; dash?: boolean}> = ({v, o = [0, 0, 0], ex = [1, 0, 0], ey = [0, 1, 0], ez = [0, 0, 1], len = 1, p = 1, op = 1, c = R.geo, w = 5, labels = ['x', 'y', 'z'], ls = 26, dash}) => {
  if (op <= 0 || p <= 0) return null;
  const [X, Y] = v.pr(o);
  const ax = [ex, ey, ez].map((e, i) => {
    const [x2, y2] = v.pr(add3(o, sc3(e, len)));
    const ang = Math.atan2(-(y2 - Y), x2 - X) / D2R;
    const l = Math.hypot(x2 - X, y2 - Y);
    return {ang, l, i};
  });
  return (
    <g opacity={op}>
      {ax.map(a => dash
        ? <line key={a.i} x1={X} y1={Y} x2={X + Math.cos(a.ang * D2R) * a.l * p} y2={Y - Math.sin(a.ang * D2R) * a.l * p} stroke={c} strokeWidth={w * 0.6} strokeDasharray="8 8" />
        : <RulerArrow key={a.i} x={X} y={Y} ang={a.ang} len={a.l} c={c} w={w} p={p} label={labels[a.i]} ls={ls} ticks={3} />)}
      <circle cx={X} cy={Y} r={w * 1.3} fill={c} />
    </g>
  );
};

// ---------------------------------------------------------------- the two-link arm (recurring 4)
/** The arm, drawn on a map: lilac links with ring joints. Angles in degrees; θ₂ is measured from link 1. */
export const Arm: React.FC<{m: Map; l1?: number; l2?: number; t1: number; t2: number; o?: number; c?: string; w?: number; ghost?: boolean; p1?: number; p2?: number; ring?: number; hand?: boolean}> = ({m, l1 = 1, l2 = 1, t1, t2, o = 1, c = R.body, w = 16, ghost, p1 = 1, p2 = 1, ring = 15, hand = true}) => {
  if (o <= 0) return null;
  const {e, h} = fk(l1, l2, t1, t2);
  const S0 = P(m, 0, 0), E = P(m, e[0], e[1]), Hh = P(m, h[0], h[1]);
  const Ep = [lerp(S0[0], E[0], clamp01(p1)), lerp(S0[1], E[1], clamp01(p1))];
  const Hp = [lerp(E[0], Hh[0], clamp01(p2)), lerp(E[1], Hh[1], clamp01(p2))];
  const st = ghost ? {strokeDasharray: '14 10', opacity: 0.6} : {};
  return (
    <g opacity={o}>
      {p1 > 0 ? <line x1={S0[0]} y1={S0[1]} x2={Ep[0]} y2={Ep[1]} stroke={ghost ? c : rgba(c, 0.92)} strokeWidth={ghost ? 6 : w} strokeLinecap="round" {...st} /> : null}
      {p2 > 0 && p1 >= 1 ? <line x1={E[0]} y1={E[1]} x2={Hp[0]} y2={Hp[1]} stroke={ghost ? c : rgba(c, 0.92)} strokeWidth={ghost ? 6 : w * 0.85} strokeLinecap="round" {...st} /> : null}
      <circle cx={S0[0]} cy={S0[1]} r={ring + 3} fill={C.bg} stroke={c} strokeWidth={5} opacity={ghost ? 0.6 : 1} />
      {p1 >= 1 ? <circle cx={E[0]} cy={E[1]} r={ring} fill={C.bg} stroke={c} strokeWidth={5} opacity={ghost ? 0.6 : 1} /> : null}
      {hand && p2 >= 1 && p1 >= 1 ? <circle cx={Hh[0]} cy={Hh[1]} r={ring * 0.7} fill={ghost ? C.bg : c} stroke={c} strokeWidth={4} opacity={ghost ? 0.6 : 1} /> : null}
    </g>
  );
};

/** An arc between two directions (maths degrees, counter-clockwise from a0 to a1), with an optional label. */
export const Arc: React.FC<{x: number; y: number; r: number; a0: number; a1: number; c?: string; w?: number; p?: number; o?: number; label?: React.ReactNode; lr?: number; ls?: number; dash?: boolean; mono?: boolean; lc?: string}> = ({x, y, r, a0, a1, c = R.read, w = 4, p = 1, o = 1, label, lr, ls = 28, dash, mono = true, lc}) => {
  if (p <= 0 || o <= 0) return null;
  const a1p = a0 + (a1 - a0) * clamp01(p);
  const N = 40;
  const pts = Array.from({length: N + 1}, (_, i) => { const a = (a0 + (a1p - a0) * i / N) * D2R; return `${x + r * Math.cos(a)},${y - r * Math.sin(a)}`; }).join(' ');
  const am = ((a0 + a1) / 2) * D2R, rr = lr ?? r + 34;
  return (
    <g opacity={o}>
      <polyline points={pts} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash ? '8 7' : undefined} strokeLinecap="round" />
      {label && p >= 1 ? <L x={x + rr * Math.cos(am)} y={y - rr * Math.sin(am) + ls * 0.35} c={lc || c} s={ls} mono={mono} bg>{label}</L> : null}
    </g>
  );
};

/** A right-angle mark at corner (x, y) between unit directions (maths degrees) a and b. */
export const RightMark: React.FC<{x: number; y: number; a: number; b: number; s?: number; c?: string; o?: number}> = ({x, y, a, b, s = 26, c = C.text, o = 1}) => {
  const ua = [Math.cos(a * D2R), -Math.sin(a * D2R)], ub = [Math.cos(b * D2R), -Math.sin(b * D2R)];
  return <polyline opacity={o} points={`${x + ua[0] * s},${y + ua[1] * s} ${x + (ua[0] + ub[0]) * s},${y + (ua[1] + ub[1]) * s} ${x + ub[0] * s},${y + ub[1] * s}`} fill="none" stroke={c} strokeWidth={3} />;
};

/** A plain arrow in SVG from (x1,y1) to (x2,y2), drawn to fraction p. */
export const Ar: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; p?: number; o?: number; dash?: boolean; head?: number}> = ({x1, y1, x2, y2, c = R.geo, w = 6, p = 1, o = 1, dash, head}) => {
  if (p <= 0 || o <= 0) return null;
  const dx = x2 - x1, dy = y2 - y1, Ln = Math.hypot(dx, dy) || 1;
  const ux = dx / Ln, uy = dy / Ln;
  const hs = head ?? w * 3;
  const ex = x1 + dx * clamp01(p), ey = y1 + dy * clamp01(p);
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex - ux * hs * 0.9} y2={ey - uy * hs * 0.9} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '10 9' : undefined} />
      <polygon points={`${ex},${ey} ${ex - ux * hs * 1.6 - uy * hs * 0.8},${ey - uy * hs * 1.6 + ux * hs * 0.8} ${ex - ux * hs * 1.6 + uy * hs * 0.8},${ey - uy * hs * 1.6 - ux * hs * 0.8}`} fill={c} />
    </g>
  );
};

/** A survey pin (a pointed stake with a round head), its point at (x, y). */
export const Pin: React.FC<{x: number; y: number; o?: number; c?: string; s?: number; drop?: number}> = ({x, y, o = 1, c = R.hi, s = 1, drop = 0}) => (
  <g opacity={o} transform={`translate(${x},${y - drop}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-48} stroke={R.grey} strokeWidth={5} strokeLinecap="round" />
    <circle cx={0} cy={-54} r={11} fill={c} stroke={C.bg} strokeWidth={2} />
  </g>
);

/** A survey trig-point mark: a triangle round a dot. */
export const Trig: React.FC<{x: number; y: number; c?: string; o?: number; s?: number}> = ({x, y, c = R.ok, o = 1, s = 1}) => (
  <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
    <polygon points="0,-30 26,15 -26,15" fill={rgba(c, 0.12)} stroke={c} strokeWidth={4} />
    <circle cx={0} cy={0} r={7} fill={c} />
  </g>
);

/** A bracketed matrix in HTML. cells[r][c] = {t, c?, o?}; brackets drawn; entries centred in fixed columns. */
export type Cell = {t: React.ReactNode; c?: string; o?: number; bg?: string; s?: number};
export const Mat: React.FC<{x: number; y: number; cells: (Cell | null)[][]; cw?: number | number[]; ch?: number; s?: number; c?: string; o?: number; bc?: string; label?: React.ReactNode; lc?: string; style?: React.CSSProperties}> = ({x, y, cells, cw = 110, ch = 64, s = 34, c = C.text, o = 1, bc = C.dim, label, lc, style}) => {
  if (o <= 0) return null;
  const nr = cells.length, nc = cells[0].length;
  const ws = Array.isArray(cw) ? cw : Array(nc).fill(cw);
  const W = ws.reduce((a, b) => a + b, 0) + 28, Hh = nr * ch + 16;
  const br = (left: boolean): React.CSSProperties => ({position: 'absolute', top: 0, [left ? 'left' : 'right']: 0, width: 14, height: Hh, border: `4px solid ${bc}`, [left ? 'borderRight' : 'borderLeft']: 'none', boxSizing: 'border-box', borderRadius: left ? '6px 0 0 6px' : '0 6px 6px 0'} as React.CSSProperties);
  let acc = 14;
  const xs = ws.map(w => { const v = acc; acc += w; return v; });
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, opacity: o, ...style}}>
      <div style={br(true)} /><div style={br(false)} />
      {cells.map((row, r) => row.map((cl, k) => cl ? (
        <div key={r + '_' + k} style={{position: 'absolute', left: xs[k], top: 8 + r * ch, width: ws[k], height: ch, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(cl.s || s, 700, cl.c || c, true), opacity: cl.o ?? 1, background: cl.bg, borderRadius: 8}}>{cl.t}</div>
      ) : null))}
      {label ? <div style={{position: 'absolute', left: 0, width: W, top: Hh + 10, textAlign: 'center', ...txt(32, 700, lc || c, true)}}>{label}</div> : null}
    </div>
  );
};
/** Matrix size helper: width and height of a Mat. */
export const matWH = (nr: number, nc: number, cw: number | number[] = 110, ch = 64) => ({w: (Array.isArray(cw) ? cw.reduce((a, b) => a + b, 0) : cw * nc) + 28, h: nr * ch + 16});
/** A cell that appears on a key (fades in), else null-ish. */
export const useCell = () => {
  const S = useS();
  return (t: React.ReactNode, at?: K, c?: string, extra: Partial<Cell> = {}): Cell => ({t, c, o: at === undefined ? 1 : S.lin(at, 8), ...extra});
};

/** A dial: a circle with a needle at angle a (degrees, maths sense, 0 = right), a label under it. */
export const Dial: React.FC<{x: number; y: number; r?: number; a: number; c?: string; label?: React.ReactNode; o?: number; ghosts?: number[]; grey?: number; read?: string}> = ({x, y, r = 80, a, c = R.read, label, o = 1, ghosts = [], grey = 0, read}) => {
  const col = mix(c, '#5a606c', grey);
  const nd = (ang: number, op: number, dash?: boolean, k?: number) => <line key={k} x1={x} y1={y} x2={x + Math.cos(ang * D2R) * r * 0.85} y2={y - Math.sin(ang * D2R) * r * 0.85} stroke={col} strokeWidth={dash ? 5 : 7} strokeLinecap="round" opacity={op} strokeDasharray={dash ? '8 7' : undefined} />;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill={rgba(C.panel2, 0.9)} stroke={rgba(col, 0.7)} strokeWidth={4} />
      {Array.from({length: 12}, (_, i) => i * 30).map(t => <line key={t} x1={x + Math.cos(t * D2R) * r * 0.86} y1={y - Math.sin(t * D2R) * r * 0.86} x2={x + Math.cos(t * D2R) * r} y2={y - Math.sin(t * D2R) * r} stroke={rgba(C.dim, 0.8)} strokeWidth={t % 90 === 0 ? 4 : 2} />)}
      {ghosts.map((g, i) => nd(g, 0.75, true, i))}
      {Number.isFinite(a) ? nd(a, 1) : null}
      <circle cx={x} cy={y} r={9} fill={col} />
      {label ? <L x={x} y={y + r + 40} c={col} s={30} mono>{label}</L> : null}
      {read ? <L x={x} y={y - r - 16} c={col} s={28} mono>{read}</L> : null}
    </g>
  );
};

/** Paper: an off-white sheet at low opacity (surveying world). */
export const paper = (a = 0.08): React.CSSProperties => ({background: rgba(R.paper, a), border: `2px solid ${rgba(R.paper, 0.28)}`, borderRadius: 10, boxSizing: 'border-box'});

/** A small motor icon (grey). */
export const Motor: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={-34} y={-22} width={68} height={44} rx={8} fill={rgba(R.grey, 0.12)} stroke={R.grey} strokeWidth={3} />
    <rect x={34} y={-6} width={16} height={12} rx={3} fill={R.grey} />
    {[-18, -6, 6, 18].map(v => <line key={v} x1={v} y1={-22} x2={v} y2={22} stroke={rgba(R.grey, 0.45)} strokeWidth={2} />)}
  </g>
);

// ---------------------------------------------------------------- the folded map (S0-2, S6-1)
export type Panel = {open: number; node: React.ReactNode; tag?: string};
/** A map folded into four panels; each opens (CSS 3D) hinged on the one before. open: 0..1 per panel. */
export const FoldMap: React.FC<{x: number; y: number; pw: number; ph: number; panels: Panel[]; o?: number}> = ({x, y, pw, ph, panels, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: pw * panels.length, height: ph, perspective: '2200px', opacity: o}}>
    {(() => {
      const nest = (i: number): React.ReactNode => {
        if (i >= panels.length) return null;
        const pn = panels[i];
        const ang = (1 - clamp01(pn.open)) * -178;
        return (
          <div style={{position: 'absolute', left: i === 0 ? 0 : pw, top: 0, width: pw, height: ph, transformStyle: 'preserve-3d', transformOrigin: 'left center', transform: `rotateY(${ang}deg)`}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', background: `linear-gradient(180deg, ${rgba(R.paper, 0.13)}, ${rgba(R.paper, 0.07)})`, border: `2px solid ${rgba(R.paper, 0.3)}`, boxSizing: 'border-box',
              backgroundImage: `linear-gradient(${rgba(R.paper, 0.07)} 1.5px, transparent 1.5px), linear-gradient(90deg, ${rgba(R.paper, 0.07)} 1.5px, transparent 1.5px)`, backgroundSize: '40px 40px', opacity: pn.open > 0 ? 1 : 0}}>
              {pn.node}
              {i > 0 ? <div style={{position: 'absolute', left: -1, top: 0, width: 2, height: '100%', background: rgba('#000', 0.35)}} /> : null}
            </div>
            {nest(i + 1)}
          </div>
        );
      };
      return nest(0);
    })()}
  </div>
);
