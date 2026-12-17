// Senses and Muscles: this video's own recurring elements and its world, the human body.
// The Loop (sensor, controller, actuator), the Rover, the nerve pulse, the H, the line-drawn body (arm, hand,
// eye, ear, spinal cord, nerve cell) and the small icons the slides use. Positions are in the 1920×1080 frame.
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

// roles
export const AMB = C.amber, BLU = C.blue, LIL = C.violet, RED = C.red, GRN = C.green;
export const BODY = '#c9ced6', SLATE = '#9aa3b5', OIL = '#e8c35a', HAIR = '#343a46', TXT = '#ebe7e0', DIM = '#8b919c';
export const INK = '#1c1f26'; // the fill behind line drawings

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = TXT, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.2, whiteSpace: 'nowrap'});

type S_ = ReturnType<typeof useS>;
/** 0 before a key, ramping to 1 over dur frames after it. */
export const fin = (S: S_, k: K, dur = 12, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
export const fez = (S: S_, k: K, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
/** 1 until a key, fading to 0 over dur frames after it. */
export const fout = (S: S_, k: K, dur = 10, d = 0) => (S.on(k, d) ? 1 - S.lin(k, dur, d) : 1);

/** A label placed absolutely: fades in on a key (and out on another). anchor: l, c or r. */
export const Lbl: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; s?: number; w?: number; c?: string; mono?: boolean; it?: boolean; anchor?: 'l' | 'c' | 'r'; o?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at, d = 0, out, s = 32, w = 600, c = TXT, mono, it, anchor = 'l', o = 1, style, children}) => {
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const p = at !== undefined ? S.sp(at, d) : 1;
    const oo = out === undefined ? 1 : fout(S, out);
    if (oo <= 0) return null;
    const tx = anchor === 'c' ? '-50%' : anchor === 'r' ? '-100%' : '0';
    return <div style={{position: 'absolute', left: x, top: y, transform: `translate(${tx}, ${(1 - p) * 14}px)`, opacity: Math.min(1, p * 1.6) * oo * o, ...txt(s, w, c, mono), fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>;
  };

// ---------------------------------------------------------------- paths
export type P = [number, number];
const segLen = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export const polyLen = (pts: P[]) => pts.slice(1).reduce((s, p, i) => s + segLen(pts[i], p), 0);
/** The point a fraction t along a polyline. */
export const along = (pts: P[], t: number): P => {
  const L = polyLen(pts);
  let d = clamp01(t) * L;
  for (let i = 1; i < pts.length; i++) {
    const l = segLen(pts[i - 1], pts[i]);
    if (d <= l || i === pts.length - 1) {
      const u = l ? Math.min(1, d / l) : 0;
      return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)];
    }
    d -= l;
  }
  return pts[pts.length - 1];
};
export const poly = (pts: P[]) => 'M' + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');
/** A polyline drawn from its start as p goes 0..1. */
export const DrawLine: React.FC<{pts: P[]; p: number; c: string; w?: number; o?: number; dash?: string; glow?: boolean}> = ({pts, p, c, w = 4, o = 1, dash, glow}) => {
  if (p <= 0 || o <= 0) return null;
  const L = polyLen(pts);
  return (
    <g opacity={o}>
      {glow ? <path d={poly(pts)} fill="none" stroke={c} strokeWidth={w * 4} opacity={0.18} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - clamp01(p))} /> : null}
      <path d={poly(pts)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={dash ?? `${L} ${L}`} strokeDashoffset={dash ? 0 : L * (1 - clamp01(p))} />
    </g>
  );
};

/** The nerve pulse (recurring 3): a bead of light running along a path, t 0..1. */
export const Pulse: React.FC<{pts: P[]; t: number; c?: string; r?: number}> = ({pts, t, c = AMB, r = 11}) => {
  if (t <= 0 || t >= 1) return null;
  const tr = [0.06, 0.04, 0.02].map(k => along(pts, Math.max(0, t - k)));
  const [x, y] = along(pts, t);
  return (
    <g>
      {tr.map(([a, b], i) => <circle key={i} cx={a} cy={b} r={r * (0.45 + 0.15 * i)} fill={c} opacity={0.18 + 0.12 * i} />)}
      <circle cx={x} cy={y} r={r * 2.4} fill={c} opacity={0.22} />
      <circle cx={x} cy={y} r={r} fill={c} />
      <circle cx={x} cy={y} r={r * 0.45} fill="#fff8e6" />
    </g>
  );
};

/** A blue controller chip (SVG), centred at x, y. lit 0..1. */
export const ChipG: React.FC<{x: number; y: number; s?: number; lit?: number; o?: number; label?: string; c?: string}> = ({x, y, s = 110, lit = 0, o = 1, label, c = BLU}) => {
  const h = s / 2, n = 4;
  return (
    <g opacity={o}>
      {lit > 0 ? <rect x={x - h - 18} y={y - h - 18} width={s + 36} height={s + 36} rx={22} fill={c} opacity={0.22 * lit} /> : null}
      {Array.from({length: n}, (_, i) => {
        const q = -h + (s / (n + 1)) * (i + 1);
        return (
          <g key={i} stroke={c} strokeWidth={4} strokeLinecap="round">
            <line x1={x - h - 14} y1={y + q} x2={x - h} y2={y + q} /><line x1={x + h} y1={y + q} x2={x + h + 14} y2={y + q} />
            <line x1={x + q} y1={y - h - 14} x2={x + q} y2={y - h} /><line x1={x + q} y1={y + h} x2={x + q} y2={y + h + 14} />
          </g>
        );
      })}
      <rect x={x - h} y={y - h} width={s} height={s} rx={12} fill={mix('#1d2635', rgba(c, 0.55), lit)} stroke={c} strokeWidth={4} />
      {label && label.length <= 5 ? <text x={x} y={y + s * 0.11} fill={TXT} fontFamily={FONT} fontWeight={700} fontSize={s * 0.22} textAnchor="middle">{label}</text> : null}
      {label && label.length > 5 ? <text x={x} y={y + h + 56} fill={c} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="middle">{label}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the Loop (recurring 1)
export const LOOP = [{t: 'sensor', c: AMB, cap: 'skin'}, {t: 'controller', c: BLU, cap: 'nervous system'}, {t: 'actuator', c: LIL, cap: 'muscles'}];
/** Three boxes in a row joined by arrows, grey body captions under them. o, glow per box (0..1); show per box (0..1); caps per box (0..1). */
export const Loop: React.FC<{x: number; y: number; bw?: number; bh?: number; gap?: number; show?: number[]; caps?: number[]; o?: number[]; glow?: number[]; s?: number; capS?: number; arrows?: number[]; noCaps?: boolean; labels?: string[]}> =
  ({x, y, bw = 300, bh = 104, gap = 120, show = [1, 1, 1], caps = [0, 0, 0], o = [1, 1, 1], glow = [0, 0, 0], s = 38, capS = 28, arrows, noCaps, labels}) => {
    const ar = arrows ?? [Math.min(show[0], show[1]), Math.min(show[1], show[2])];
    return (
      <div style={{position: 'absolute', left: x, top: y, width: 3 * bw + 2 * gap, height: bh + 60}}>
        <svg width={3 * bw + 2 * gap} height={bh} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {[0, 1].map(i => {
            const p = clamp01(ar[i]);
            if (p <= 0) return null;
            const x1 = (i + 1) * bw + i * gap + 12, x2 = x1 + (gap - 24) * p, yy = bh / 2;
            return (
              <g key={i} opacity={Math.min(o[i], o[i + 1])}>
                <line x1={x1} y1={yy} x2={x2 - 10} y2={yy} stroke={DIM} strokeWidth={4} strokeLinecap="round" />
                {p > 0.8 ? <polygon points={`${x2},${yy} ${x2 - 18},${yy - 10} ${x2 - 18},${yy + 10}`} fill={DIM} /> : null}
              </g>
            );
          })}
        </svg>
        {LOOP.map((b, i) => {
          const sh = clamp01(show[i]);
          if (sh <= 0) return null;
          const g = clamp01(glow[i]);
          return (
            <div key={i} style={{position: 'absolute', left: i * (bw + gap), top: 0, width: bw, height: bh, opacity: Math.min(1, sh * 1.5) * o[i], transform: `scale(${0.8 + 0.2 * sh})`}}>
              <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, border: `3px solid ${b.c}`, background: rgba(b.c, 0.14 + 0.22 * g),
                boxShadow: g > 0 ? `0 0 ${40 * g}px ${rgba(b.c, 0.5 * g)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(s, 800, b.c)}}>{labels ? labels[i] : b.t}</div>
              {!noCaps && caps[i] > 0 ? <div style={{position: 'absolute', left: -40, right: -40, top: bh + 10, textAlign: 'center', opacity: clamp01(caps[i]), ...txt(capS, 600, BODY), fontStyle: 'italic'}}>{b.cap}</div> : null}
            </div>
          );
        })}
      </div>
    );
  };

// ---------------------------------------------------------------- body drawing
/** A capsule (tapered limb segment) from (x1,y1) radius r1 to (x2,y2) radius r2, as a path. */
export const capsule = (x1: number, y1: number, r1: number, x2: number, y2: number, r2: number) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  const A = [x1 + nx * r1, y1 + ny * r1], B = [x2 + nx * r2, y2 + ny * r2], Cc = [x2 - nx * r2, y2 - ny * r2], D = [x1 - nx * r1, y1 - ny * r1];
  const f = (p: number[]) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
  return `M${f(A)} L${f(B)} A${r2},${r2} 0 0 0 ${f(Cc)} L${f(D)} A${r1},${r1} 0 0 0 ${f(A)} Z`;
};
export const circ = (x: number, y: number, r: number) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
/** Draws the union of shapes as one fine contour (stroke everything, then fill everything over it). */
export const Figure: React.FC<{d: string[]; c?: string; sw?: number; fill?: string; o?: number; solid?: boolean}> = ({d, c = BODY, sw = 3, fill = INK, o = 1, solid}) => (
  <g opacity={o}>
    {solid ? d.map((p, i) => <path key={i} d={p} fill={c} />) : (
      <>
        <g>{d.map((p, i) => <path key={i} d={p} fill={c} stroke={c} strokeWidth={sw * 2} strokeLinejoin="round" />)}</g>
        <g>{d.map((p, i) => <path key={i} d={p} fill={fill} />)}</g>
      </>
    )}
  </g>
);
const rad = (a: number) => (a * Math.PI) / 180;
const pol = (p: P, a: number, l: number): P => [p[0] + Math.cos(rad(a)) * l, p[1] + Math.sin(rad(a)) * l];
/** An arm in side view: shoulder sh, upper arm at angle a1 (deg, screen), forearm at a2, hand along a2 (+ bend).
    Returns the outline shapes, the joints, the fingertip and the biceps shape (k = contraction 0..1). */
export const arm = (sh: P, a1: number, a2: number, o: {L1?: number; L2?: number; k?: number; side?: number; bend?: number; sc?: number} = {}) => {
  const sc = o.sc ?? 1, L1 = (o.L1 ?? 300) * sc, L2 = (o.L2 ?? 290) * sc, k = o.k ?? 0, side = o.side ?? 1, bend = o.bend ?? 12;
  const el = pol(sh, a1, L1), wr = pol(el, a2, L2);
  const pa = pol(wr, a2 + bend * 0.3, 70 * sc), tip = pol(pa, a2 + bend, 92 * sc);
  const th = pol(pol(wr, a2, 18 * sc), a2 - side * 42, 58 * sc);
  const d = [
    circ(sh[0], sh[1], 58 * sc),
    capsule(sh[0], sh[1], 50 * sc, el[0], el[1], 34 * sc),
    capsule(el[0], el[1], 33 * sc, wr[0], wr[1], 21 * sc),
    capsule(wr[0], wr[1], 23 * sc, pa[0], pa[1], 27 * sc),
    capsule(pa[0], pa[1], 16 * sc, tip[0], tip[1], 10 * sc),
    capsule(pol(wr, a2, 16 * sc)[0], pol(wr, a2, 16 * sc)[1], 11 * sc, th[0], th[1], 9 * sc),
  ];
  // the biceps: a bulge on the front of the upper arm, thicker and shorter as k rises
  const nrm = a1 - side * 90;
  const b0 = pol(pol(sh, a1, L1 * lerp(0.22, 0.3, k)), nrm, 28 * sc), b1 = pol(pol(sh, a1, L1 * lerp(0.86, 0.74, k)), nrm, 26 * sc);
  const bic = capsule(b0[0], b0[1], lerp(20, 30, k) * sc, b1[0], b1[1], lerp(14, 22, k) * sc);
  return {d, sh, el, wr, pa, tip, bic, b0, b1, L1, L2};
};

/** An eye (front view): pupil radius pr (0..1 of the iris), lid 0 open .. 1 shut. */
export const Eye: React.FC<{x: number; y: number; s?: number; pr?: number; lid?: number; o?: number; c?: string}> = ({x, y, s = 90, pr = 0.45, lid = 0, o = 1, c = BODY}) => {
  const w = s, h = s * 0.42, ri = h * 0.9;
  const top = `M${x - w},${y} Q${x},${y - h * 2} ${x + w},${y}`;
  const bot = `M${x - w},${y} Q${x},${y + h * 2} ${x + w},${y}`;
  const lidY = lerp(y - h * 2, y + h * 2, clamp01(lid)); // control point of the lid's edge
  const id = `eyeclip-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g opacity={o}>
      <defs><clipPath id={id}><path d={`M${x - w},${y} Q${x},${y - h * 2} ${x + w},${y} Q${x},${y + h * 2} ${x - w},${y} Z`} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x={x - w} y={y - h * 2} width={2 * w} height={h * 4} fill={INK} />
        <circle cx={x} cy={y} r={ri} fill="#2a2f3a" stroke={c} strokeWidth={2.5} />
        <circle cx={x} cy={y} r={ri * clamp01(pr)} fill="#07080b" />
        <circle cx={x - ri * 0.3} cy={y - ri * 0.3} r={ri * 0.12} fill={c} opacity={0.7} />
        {lid > 0 ? <path d={`M${x - w},${y - h * 2.2} L${x + w},${y - h * 2.2} L${x + w},${y} Q${x},${lidY} ${x - w},${y} Z`} fill="#3a404c" stroke={c} strokeWidth={2.5} /> : null}
      </g>
      <path d={top} fill="none" stroke={c} strokeWidth={3} /><path d={bot} fill="none" stroke={c} strokeWidth={3} />
    </g>
  );
};

/** Small line icons, centred at x, y, size s. */
export const Icon: React.FC<{k: string; x: number; y: number; s?: number; c?: string; o?: number; w?: number; rot?: number}> = ({k, x, y, s = 60, c = BODY, o = 1, w = 3, rot = 0}) => {
  const u = s / 60;
  const st = {fill: 'none', stroke: c, strokeWidth: w / u, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  let g: React.ReactNode = null;
  switch (k) {
    case 'sun': g = <><circle cx={0} cy={0} r={13} {...st} />{Array.from({length: 8}, (_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={Math.cos(a) * 19} y1={Math.sin(a) * 19} x2={Math.cos(a) * 27} y2={Math.sin(a) * 27} {...st} />; })}</>; break;
    case 'sound': g = <><path d="M-22,-8 h8 l10,-10 v36 l-10,-10 h-8 z" {...st} transform="translate(0,-4)" />{[10, 18, 26].map(r => <path key={r} d={`M${r - 4},${-r * 0.7} Q${r + 6},0 ${r - 4},${r * 0.7}`} {...st} />)}</>; break;
    case 'thermo': g = <><path d="M-6,10 V-22 a6,6 0 0 1 12,0 V10" {...st} /><circle cx={0} cy={18} r={10} {...st} /><line x1={0} y1={18} x2={0} y2={-10} {...st} strokeWidth={5 / u} /></>; break;
    case 'weight': g = <><path d="M-22,22 L-15,-8 H15 L22,22 Z" {...st} /><circle cx={0} cy={-16} r={7} {...st} /></>; break;
    case 'finger': g = <><path d="M-10,28 V-14 a10,10 0 0 1 20,0 V28" {...st} /><path d="M-6,-12 a6,6 0 0 1 12,0 v6 h-12 z" {...st} /><path d="M-10,8 h4 M6,8 h4" {...st} /></>; break;
    case 'palm': case 'hand': g = <><path d="M-18,28 V2 M18,28 V0" {...st} /><path d="M-18,4 V-16 a4.5,4.5 0 0 1 9,0 V-2 M-9,-16 V-24 a4.5,4.5 0 0 1 9,0 V-4 M0,-24 V-22 a4.5,4.5 0 0 1 9,0 V-2 M9,-16 a4.5,4.5 0 0 1 9,0 V2" {...st} /><path d="M-18,6 L-26,-6 a4,4 0 0 0 -6,4 L-18,18" {...st} /></>; break;
    case 'skin': g = <><path d="M-26,-4 Q-13,-12 0,-4 T26,-4" {...st} /><path d="M-26,8 Q-13,0 0,8 T26,8" {...st} opacity={0.6} /><path d="M-26,20 Q-13,12 0,20 T26,20" {...st} opacity={0.35} />{[-14, 4, 18].map(a => <line key={a} x1={a} y1={-8} x2={a + 4} y2={-22} {...st} />)}</>; break;
    case 'eye': g = <><path d="M-26,0 Q0,-24 26,0 Q0,24 -26,0 Z" {...st} /><circle cx={0} cy={0} r={8} {...st} /><circle cx={0} cy={0} r={3} fill={c} /></>; break;
    case 'ear': g = <><path d="M-10,22 C-22,10 -20,-24 2,-26 C20,-26 24,-6 12,4 C6,10 6,16 0,22 C-4,26 -8,24 -10,22 Z" {...st} /><path d="M-4,10 C-10,0 -6,-14 4,-14 C12,-14 12,-4 6,0" {...st} /></>; break;
    case 'nose': g = <><path d="M-4,-26 C-2,-10 8,6 14,12 C16,16 10,20 4,18 C0,22 -8,20 -10,16" {...st} /><path d="M-2,16 a3,3 0 0 1 6,0" {...st} /></>; break;
    case 'tongue': g = <><path d="M-20,-14 H20 V4 C20,20 10,26 0,26 C-10,26 -20,20 -20,4 Z" {...st} /><line x1={0} y1={-8} x2={0} y2={12} {...st} /></>; break;
    case 'mouth': g = <><path d="M-28,0 Q-14,-14 0,-8 Q14,-14 28,0 Q14,18 0,16 Q-14,18 -28,0 Z" {...st} /><path d="M-28,0 Q0,6 28,0" {...st} /></>; break;
    case 'motor': g = <><rect x={-22} y={-16} width={36} height={32} rx={6} {...st} /><line x1={14} y1={0} x2={28} y2={0} {...st} strokeWidth={5 / u} /><line x1={-22} y1={-6} x2={-28} y2={-6} {...st} /><line x1={-22} y1={6} x2={-28} y2={6} {...st} /></>; break;
    case 'piston': g = <><rect x={-26} y={-12} width={32} height={24} rx={3} {...st} /><line x1={-6} y1={-12} x2={-6} y2={12} {...st} /><line x1={-6} y1={0} x2={28} y2={0} {...st} strokeWidth={5 / u} /></>; break;
    case 'plug': g = <><rect x={-14} y={-6} width={28} height={24} rx={5} {...st} /><line x1={-7} y1={-6} x2={-7} y2={-20} {...st} /><line x1={7} y1={-6} x2={7} y2={-20} {...st} /><path d="M0,18 V28" {...st} /></>; break;
    case 'cell': g = <><rect x={-12} y={-20} width={24} height={44} rx={4} {...st} /><rect x={-5} y={-26} width={10} height={6} {...st} /><path d="M-5,-6 h10 M0,-11 v10 M-5,12 h10" {...st} /></>; break;
    case 'fuel': g = <><rect x={-24} y={-18} width={48} height={36} rx={4} {...st} />{[-14, -5, 4, 13].map(a => <line key={a} x1={a} y1={-12} x2={a} y2={12} {...st} />)}<path d="M28,-6 q4,6 0,12" {...st} /></>; break;
    case 'solar': g = <><path d="M-26,14 L-14,-14 H26 L14,14 Z" {...st} /><path d="M-20,0 H20 M-1,-14 L-6,14 M12,-14 L6,14" {...st} /><line x1={0} y1={14} x2={0} y2={26} {...st} /></>; break;
    case 'factory': g = <><path d="M-28,24 V-2 L-14,-12 V-2 L0,-12 V-2 L14,-12 V24 Z" {...st} /><path d="M14,24 V-26 H24 V24" {...st} /><path d="M-26,24 H28" {...st} /></>; break;
    case 'heater': g = <><rect x={-26} y={-18} width={52} height={34} rx={6} {...st} />{[-15, -5, 5, 15].map(a => <line key={a} x1={a} y1={-12} x2={a} y2={10} {...st} />)}<path d="M-20,16 v8 M20,16 v8" {...st} /></>; break;
    case 'lamp': g = <><path d="M-24,-24 V24" {...st} /><path d="M-24,-10 H-4" {...st} /><path d="M-4,-18 H18 L12,6 H2 Z" {...st} /><path d="M7,10 a5,5 0 0 0 0,0" {...st} /><circle cx={7} cy={12} r={5} {...st} /></>; break;
    case 'building': g = <><path d="M-24,26 V-10 L0,-26 L24,-10 V26 Z" {...st} />{[-12, 0, 12].map(a => <rect key={a} x={a - 3} y={-6} width={6} height={18} {...st} />)}<path d="M-28,26 H28" {...st} /></>; break;
    case 'phone': g = <><rect x={-15} y={-26} width={30} height={52} rx={6} {...st} /><line x1={-5} y1={20} x2={5} y2={20} {...st} /></>; break;
    case 'excavator': g = <><rect x={-28} y={8} width={30} height={14} rx={6} {...st} /><rect x={-22} y={-6} width={18} height={14} {...st} /><path d="M-4,0 L12,-22 L26,-2" {...st} strokeWidth={4 / u} /><path d="M26,-2 l-4,12 l10,0 z" {...st} /></>; break;
    case 'press': g = <><path d="M-24,26 V-26 H24 V26" {...st} /><rect x={-10} y={-20} width={20} height={20} {...st} /><line x1={-16} y1={20} x2={16} y2={20} {...st} strokeWidth={5 / u} /><line x1={0} y1={0} x2={0} y2={8} {...st} /></>; break;
    case 'robot': g = <><rect x={-24} y={18} width={22} height={8} {...st} /><path d="M-13,18 L-13,-2 L12,-20 L26,-6" {...st} strokeWidth={4 / u} /><circle cx={-13} cy={-2} r={3.5} {...st} /><circle cx={12} cy={-20} r={3.5} {...st} /><path d="M26,-6 l6,-4 M26,-6 l3,7" {...st} /></>; break;
    case 'bolt': g = <path d="M4,-26 L-14,4 H0 L-6,26 L14,-6 H0 Z" {...st} />; break;
    case 'puff': g = <path d="M-20,12 a10,10 0 0 1 0,-20 a14,14 0 0 1 26,-6 a11,11 0 0 1 14,16 a9,9 0 0 1 -6,14 Z" {...st} />; break;
    case 'drop': g = <path d="M0,-26 C10,-10 18,0 18,10 a18,18 0 0 1 -36,0 C-18,0 -10,-10 0,-26 Z" {...st} />; break;
    case 'brain': g = <><path d="M-26,6 C-34,-10 -20,-28 -4,-24 C4,-34 26,-26 26,-10 C36,-2 28,18 14,16 C8,26 -10,24 -14,16 C-24,20 -30,14 -26,6 Z" {...st} /><path d="M-4,-24 C-8,-10 4,-4 0,8 M-16,-4 C-10,-6 -6,0 -10,6 M12,-10 C8,-2 16,2 12,10" {...st} /></>; break;
    case 'printer': g = <><line x1={-28} y1={-14} x2={28} y2={-14} {...st} /><rect x={-10} y={-22} width={20} height={20} rx={3} {...st} /><path d="M-3,-2 L0,6 L3,-2" {...st} /><rect x={-20} y={14} width={40} height={10} {...st} /></>; break;
    case 'gripper': g = <><line x1={-26} y1={0} x2={-4} y2={0} {...st} strokeWidth={5 / u} /><path d="M-4,-14 V14 M-4,-14 H20 M-4,14 H20" {...st} /></>; break;
    case 'circle': g = <circle cx={0} cy={0} r={22} {...st} strokeDasharray={`${5 / u} ${5 / u}`} />; break;
    case 'satellite': g = <><rect x={-6} y={-6} width={12} height={12} {...st} /><rect x={-26} y={-5} width={16} height={10} {...st} /><rect x={10} y={-5} width={16} height={10} {...st} /></>; break;
    default: g = null;
  }
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${u})`} opacity={o}>{g}</g>;
};

// ---------------------------------------------------------------- the Rover (recurring 2)
/** The Rover in side view. Local frame: body from x -200..200, wheels' axles at y 70; (x, y) is the ground point under its middle. */
export const Rover: React.FC<{x: number; y: number; s?: number; tilt?: number; wheel?: number; o?: number; hl?: {motors?: number; chip?: number; sensor?: number; battery?: number}; outline?: number; children?: React.ReactNode}> =
  ({x, y, s = 1, tilt = 0, wheel = 0, o = 1, hl = {}, outline = 0, children}) => {
    const bodyC = '#8a96ad', fill = '#252b37';
    const Wheel: React.FC<{cx: number; far?: boolean}> = ({cx, far}) => (
      <g transform={`translate(${cx},-48) rotate(${wheel})`} opacity={far ? 0.45 : 1}>
        <circle r={48} fill={far ? '#1b1f27' : '#20252f'} stroke={bodyC} strokeWidth={5} />
        <circle r={16} fill={hl.motors ? rgba(LIL, 0.5 * hl.motors) : fill} stroke={hl.motors ? mix(bodyC, LIL, hl.motors) : bodyC} strokeWidth={4} />
        {[0, 60, 120].map(a => <line key={a} x1={-44 * Math.cos(rad(a))} y1={-44 * Math.sin(rad(a))} x2={44 * Math.cos(rad(a))} y2={44 * Math.sin(rad(a))} stroke={bodyC} strokeWidth={3} opacity={0.5} />)}
      </g>
    );
    return (
      <g transform={`translate(${x},${y}) scale(${s}) rotate(${tilt}, ${tilt > 0 ? -150 : 150}, 0)`} opacity={o}>
        <Wheel cx={-110} far /><Wheel cx={150} far />
        {/* chassis */}
        <rect x={-210} y={-160} width={420} height={96} rx={18} fill={fill} stroke={bodyC} strokeWidth={5} />
        {outline > 0 ? <rect x={-222} y={-172} width={444} height={120} rx={26} fill="none" stroke={LIL} strokeWidth={4} opacity={outline} /> : null}
        {/* front face */}
        <rect x={178} y={-150} width={26} height={76} rx={8} fill="#2f3646" stroke={bodyC} strokeWidth={4} />
        {/* deck and mast */}
        <rect x={-190} y={-182} width={330} height={22} rx={8} fill="#2a303c" stroke={bodyC} strokeWidth={4} />
        <line x1={-160} y1={-182} x2={-160} y2={-300} stroke={bodyC} strokeWidth={6} />
        <circle cx={-160} cy={-308} r={12} fill={fill} stroke={bodyC} strokeWidth={4} />
        {/* battery (inside, dashed) */}
        <rect x={-150} y={-140} width={120} height={56} rx={6} fill={hl.battery ? rgba(AMB, 0.15 * hl.battery) : 'none'} stroke={bodyC} strokeWidth={2.5} strokeDasharray="7 6" opacity={0.8} />
        {/* the controller chip on the deck */}
        {hl.chip !== undefined ? <rect x={-10} y={-214} width={60} height={32} rx={6} fill={rgba(BLU, 0.25 + 0.4 * hl.chip)} stroke={BLU} strokeWidth={4} /> : null}
        {/* sensor module at the front */}
        {hl.sensor !== undefined ? <rect x={150} y={-216} width={54} height={34} rx={6} fill={rgba(AMB, 0.2 + 0.4 * hl.sensor)} stroke={AMB} strokeWidth={4} /> : null}
        <Wheel cx={-150} /><Wheel cx={110} />
        {children}
      </g>
    );
  };

// ---------------------------------------------------------------- the H (recurring 4)
/** The H-bridge. Local geometry: legs at x 0 and W, rails at y 0 and Hh, motor at the middle. (x, y) = top-left of the +V rail.
    sw: closed-ness 0..1 of S1..S4; swc: their colours; dots: a list of {pts (local), t phase, c}; ang: motor rotor angle. */
export const HB = {W: 560, Hh: 520};
export const hbPts = {
  diagA: [[0, -40], [0, 0], [0, 260], [HB.W, 260], [HB.W, HB.Hh], [HB.W, HB.Hh + 40]] as P[],
  diagB: [[HB.W, -40], [HB.W, 0], [HB.W, 260], [0, 260], [0, HB.Hh], [0, HB.Hh + 40]] as P[],
  short: [[0, -40], [0, 0], [0, HB.Hh], [0, HB.Hh + 40]] as P[],
};
export const HBridge: React.FC<{x: number; y: number; s?: number; sw?: number[]; swc?: string[]; draw?: number[]; dots?: {pts: P[]; t: number; c: string; n?: number; o?: number}[]; ang?: number; motorO?: number; motorDark?: number; labels?: boolean; o?: number}> =
  ({x, y, s = 1, sw = [0, 0, 0, 0], swc, draw = [1, 1, 1], dots = [], ang = 0, motorO = 1, motorDark = 0, labels = true, o = 1}) => {
    const W = HB.W, Hh = HB.Hh, M = Hh / 2, R = 62;
    const sc = swc ?? [BODY, BODY, BODY, BODY];
    // switch k: on leg lx, between y0 and y1; the blade pivots at its lower end
    const Sw: React.FC<{k: number; lx: number; y0: number; y1: number; nm: string; lab: 'l' | 'r'}> = ({k, lx, y0, y1, nm, lab}) => {
      const a = lerp(-34, 0, clamp01(sw[k])) * (lx === 0 ? 1 : -1);
      const g0 = y0 + 70, g1 = y1 - 70; // the switch gap
      return (
        <g opacity={clamp01(draw[1])}>
          <circle cx={lx} cy={g1} r={8} fill={sc[k]} />
          <circle cx={lx} cy={g0} r={8} fill="none" stroke={sc[k]} strokeWidth={4} />
          <line x1={lx} y1={g1} x2={lx + Math.sin(rad(a)) * (g1 - g0)} y2={g1 - Math.cos(rad(a)) * (g1 - g0)} stroke={sc[k]} strokeWidth={7} strokeLinecap="round" />
          {labels ? <text x={lab === 'l' ? lx - 52 : lx + 52} y={(g0 + g1) / 2 + 12} fill={sc[k]} fontFamily={MONO} fontWeight={700} fontSize={34} textAnchor={lab === 'l' ? 'end' : 'start'}>{nm}</text> : null}
        </g>
      );
    };
    const legs = (lx: number) => (
      <g stroke={BODY} strokeWidth={5} strokeLinecap="round">
        <line x1={lx} y1={0} x2={lx} y2={70} /><line x1={lx} y1={M - 70} x2={lx} y2={M + 70} /><line x1={lx} y1={Hh - 70} x2={lx} y2={Hh} />
      </g>
    );
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        {/* rails */}
        <g opacity={clamp01(draw[0])}>
          <line x1={-60} y1={0} x2={W + 60} y2={0} stroke={RED} strokeWidth={7} strokeLinecap="round" />
          <line x1={-60} y1={Hh} x2={W + 60} y2={Hh} stroke={BODY} strokeWidth={7} strokeLinecap="round" />
          {labels ? <text x={-80} y={12} fill={RED} fontFamily={MONO} fontWeight={700} fontSize={36} textAnchor="end">+V</text> : null}
          {labels ? <text x={-80} y={Hh + 12} fill={BODY} fontFamily={FONT} fontWeight={600} fontSize={30} textAnchor="end">ground</text> : null}
          {legs(0)}{legs(W)}
        </g>
        <Sw k={0} lx={0} y0={0} y1={M} nm="S1" lab="l" />
        <Sw k={1} lx={0} y0={M} y1={Hh} nm="S2" lab="l" />
        <Sw k={2} lx={W} y0={0} y1={M} nm="S3" lab="r" />
        <Sw k={3} lx={W} y0={M} y1={Hh} nm="S4" lab="r" />
        {/* motor across the middle */}
        <g opacity={clamp01(draw[2]) * motorO}>
          <line x1={0} y1={M} x2={W / 2 - R} y2={M} stroke={BODY} strokeWidth={5} />
          <line x1={W / 2 + R} y1={M} x2={W} y2={M} stroke={BODY} strokeWidth={5} />
          <circle cx={W / 2} cy={M} r={R} fill={mix(rgba(LIL, 0.22), '#15171c', motorDark)} stroke={mix(LIL, '#4a4f5c', motorDark)} strokeWidth={6} />
          <g transform={`translate(${W / 2},${M}) rotate(${ang})`}>
            <line x1={-R + 16} y1={0} x2={R - 16} y2={0} stroke={mix(LIL, '#4a4f5c', motorDark)} strokeWidth={6} strokeLinecap="round" />
            <circle cx={R - 22} cy={0} r={7} fill={mix(LIL, '#4a4f5c', motorDark)} />
          </g>
          <text x={W / 2} y={M + R + 44} fill={mix(LIL, '#4a4f5c', motorDark)} fontFamily={FONT} fontWeight={700} fontSize={30} textAnchor="middle">motor</text>
        </g>
        {dots.map((dd, i) => {
          const n = dd.n ?? 9;
          return <g key={i} opacity={dd.o ?? 1}>{Array.from({length: n}, (_, j) => { const [px, py] = along(dd.pts, ((dd.t + j / n) % 1 + 1) % 1); return <circle key={j} cx={px} cy={py} r={9} fill={dd.c} />; })}</g>;
        })}
      </g>
    );
  };

/** A dimension bracket (SVG) from a to b, horizontal (h) or vertical (v), with a label. */
export const Brk: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string; o?: number; label?: React.ReactNode; side?: number; s?: number; mono?: boolean; w?: number}> = ({x1, y1, x2, y2, c = TXT, o = 1, label, side = -1, s = 30, mono = true, w = 3}) => {
  const horiz = Math.abs(y2 - y1) < Math.abs(x2 - x1);
  const t = 12 * side;
  return (
    <g opacity={o} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round">
      {horiz ? <path d={`M${x1},${y1 - t} V${y1} H${x2} V${y2 - t}`} /> : <path d={`M${x1 - t},${y1} H${x1} V${y2} H${x2 - t}`} />}
      {label !== undefined ? (
        <text x={horiz ? (x1 + x2) / 2 : x1 - side * 16} y={horiz ? (side < 0 ? y1 - 14 : y1 + s + 10) : (y1 + y2) / 2 + s * 0.35} fill={c} stroke="none" fontFamily={mono ? MONO : FONT} fontWeight={700} fontSize={s}
          textAnchor={horiz ? 'middle' : side < 0 ? 'start' : 'end'}>{label}</text>
      ) : null}
    </g>
  );
};

/** A coil spring (SVG) between two points, n turns. */
export const Spring: React.FC<{x1: number; y1: number; x2: number; y2: number; n?: number; r?: number; c?: string; w?: number}> = ({x1, y1, x2, y2, n = 6, r = 14, c = BODY, w = 3}) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const pts: P[] = [[x1, y1]];
  const m = n * 2;
  for (let i = 0; i <= m; i++) {
    const t = 0.1 + 0.8 * (i / m), s = i === 0 || i === m ? 0 : i % 2 ? r : -r;
    pts.push([x1 + ux * L * t + nx * s, y1 + uy * L * t + ny * s]);
  }
  pts.push([x2, y2]);
  return <path d={poly(pts)} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" />;
};

/** Text in SVG with explicit fill. */
export const Tx: React.FC<{x: number; y: number; s?: number; w?: number; c?: string; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 30, w = 600, c = TXT, mono, a = 'start', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontWeight={w} fontSize={s} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : 'normal'}>{children}</text>
);

/** A ✓ or ✗ mark (SVG). */
export const Tick: React.FC<{x: number; y: number; ok: boolean; s?: number; o?: number}> = ({x, y, ok, s = 26, o = 1}) => (
  <g opacity={o} stroke={ok ? GRN : RED} strokeWidth={6} strokeLinecap="round" fill="none">
    {ok ? <path d={`M${x - s * 0.7},${y} l${s * 0.5},${s * 0.55} l${s},${-s * 1.1}`} /> : <path d={`M${x - s * 0.6},${y - s * 0.6} l${s * 1.2},${s * 1.2} M${x + s * 0.6},${y - s * 0.6} l${-s * 1.2},${s * 1.2}`} />}
  </g>
);
