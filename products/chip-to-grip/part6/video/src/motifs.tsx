// Built for Real: this video's recurring elements and its pit world.
// The rover (side view with a solved rocker-bogie linkage, top view, blueprint), the chain strip of the EMG hand,
// the scoreboard, the stop tags, the finger chain, the EMG trace generator, the grey arm and the lilac hand.
// All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors, random} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const PAPER = '#c9ced6';   // body parts, objects, handheld units
export const LIL = C.violet;      // actuation and the robot's body
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** A label that fades in on a key (and out on another). */
export const Lbl: React.FC<{at?: K; d?: number; out?: K; x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; it?: boolean; center?: boolean; width?: number; from?: any; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at = 0, d = 0, out, x, y, s = 30, c = C.text, w = 600, mono, it, center, width, from = 'fade', style, children}) => (
    <In at={at} d={d} out={out} x={center && width ? x - width / 2 : x} y={y} w={width} from={from}>
      <div style={{...txt(s, w, c, mono), fontStyle: it ? 'italic' : 'normal', textAlign: center ? 'center' : 'left', ...style}}>{children}</div>
    </In>
  );

/** A small rounded tag (outlined), in place. */
export const Tg: React.FC<{c?: string; s?: number; solid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.text, s = 26, solid, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 10, fontFamily: FONT, fontSize: s, fontWeight: 700, color: solid ? C.bg : c, background: solid ? c : rgba(c, 0.13), border: `2px solid ${rgba(c, 0.75)}`, whiteSpace: 'nowrap', lineHeight: 1.15, ...style}}>{children}</span>
);

// ---------------------------------------------------------------- stop tags (recurring 4)
export const STOPS = ['a rover for dangerous air', 'reading a muscle', 'smarter fingers', 'copying the body', 'the workbench'];
/** Five pit-bay tags as a strip in the top-right corner; the current one lights (on `at`) with its name. */
export const StopTags: React.FC<{cur?: number; at?: K; clear?: K; o?: number}> = ({cur = -1, at = 0, clear, o = 1}) => {
  const S = useS();
  const lit = cur >= 0 && S.on(at) ? S.ease(at, 14) : 0;
  const gone = clear !== undefined ? S.lin(clear, 12) : 0;
  if (gone >= 1) return null;
  const items = STOPS.map((t, i) => ({i, t}));
  return (
    <div style={{position: 'absolute', right: 100, top: 48, display: 'flex', gap: 10, alignItems: 'center', opacity: o * (1 - gone)}}>
      {items.map(({i, t}) => {
        const on = i === cur;
        const k = on ? lit : 0;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, height: 44, padding: on ? '0 16px 0 6px' : '0 6px', borderRadius: 22,
            background: on ? rgba(C.slate, 0.12 + 0.12 * k) : rgba(C.slate, 0.06), border: `2px solid ${rgba(on ? C.text : C.slate, on ? 0.35 + 0.5 * k : 0.35)}`}}>
            <div style={{width: 32, height: 32, borderRadius: 16, background: on ? mix(C.panel2, C.text, k) : C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(20, 800, on ? mix(C.dim, C.bg, k) : C.dim, true)}}>{i + 1}</div>
            {on ? <div style={{...txt(24, 700, mix(C.dim, C.text, k)), opacity: 0.4 + 0.6 * k}}>{t}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- chain strip (recurring 2)
export const CHAIN = [
  {t: 'electrodes', c: C.amber}, {t: 'amplifier', c: C.amber}, {t: 'filter', c: C.amber}, {t: 'ADC', c: C.blue},
  {t: 'RMS window', c: C.blue}, {t: 'state machine', c: C.blue}, {t: 'motors', c: LIL},
];
export const CH = {x: 100, y: 226, w: 206, h: 52, gap: 46};
export const chainX = (i: number) => CH.x + i * (CH.w + CH.gap);
/** The seven boxes of the EMG hand along the top. lit: indices lit (on `at`); sweep: all light left to right from a key. */
export const ChainStrip: React.FC<{lit?: number[]; at?: K; draw?: K; sweep?: K}> = ({lit = [], at = 0, draw, sweep}) => {
  const S = useS();
  const dr = draw === undefined ? 1 : S.lin(draw, 20);
  if (dr <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, top: 0}}>
      <svg width={1920} height={320} style={{position: 'absolute', left: 0, top: 0}}>
        {CHAIN.slice(0, -1).map((_, i) => {
          const x1 = chainX(i) + CH.w + 6, x2 = chainX(i + 1) - 6, y = CH.y + CH.h / 2;
          return <g key={i} opacity={clamp01(dr * 7 - i)}><line x1={x1} y1={y} x2={x2 - 10} y2={y} stroke={C.line} strokeWidth={3} /><polygon points={`${x2},${y} ${x2 - 12},${y - 7} ${x2 - 12},${y + 7}`} fill={C.line} /></g>;
        })}
      </svg>
      {CHAIN.map((b, i) => {
        let k = lit.includes(i) ? S.ease(at, 12, i === lit[0] ? 0 : 3 * lit.indexOf(i)) : 0;
        if (sweep !== undefined) k = Math.max(k, S.ease(sweep, 10, i * 5));
        return (
          <div key={i} style={{position: 'absolute', left: chainX(i), top: CH.y, width: CH.w, height: CH.h, boxSizing: 'border-box', borderRadius: 12, opacity: clamp01(dr * 7 - i),
            background: rgba(b.c, 0.05 + 0.2 * k), border: `2px solid ${rgba(k > 0 ? b.c : C.slate, 0.3 + 0.65 * k)}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, mix(C.dim, b.c, k))}}>{b.t}</div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- scoreboard (recurring 3)
/** A small dark panel, lower right: a dot-matrix figure and a second line carrying *reported* and the sample size. */
export const Scoreboard: React.FC<{at: K; fig: React.ReactNode; figAt?: K; sub: React.ReactNode; line2: React.ReactNode; line2At?: K; x?: number; y?: number; w?: number; figS?: number}> =
  ({at, fig, figAt, sub, line2, line2At, x = 1400, y = 790, w = 420, figS = 78}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const s = S.sp(at, 0, {damping: 18});
    const fo = figAt === undefined ? 1 : S.lin(figAt, 10);
    const lo = line2At === undefined ? 1 : S.lin(line2At, 10);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateX(${(1 - s) * 520}px)`, boxSizing: 'border-box', borderRadius: 16, background: '#0b0d11', border: `4px solid ${C.slate}`, padding: '14px 20px 16px', boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
        <div style={{...txt(18, 700, C.slate), letterSpacing: 3, textTransform: 'uppercase'}}>scoreboard</div>
        <div style={{position: 'relative', height: 96, opacity: fo}}>
          <div style={{...txt(figS, 700, C.green, true), lineHeight: '96px', textShadow: `0 0 18px ${rgba(C.green, 0.35)}`}}>{fig}</div>
          <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(transparent 2.3px, rgba(11,13,17,0.85) 2.9px)', backgroundSize: '7px 7px'}} />
        </div>
        <div style={{...txt(24, 700, C.text), opacity: fo, whiteSpace: 'normal'}}>{sub}</div>
        <div style={{...txt(22, 500, C.dim), marginTop: 4, opacity: lo, whiteSpace: 'normal'}}>{line2}</div>
      </div>
    );
  };

// ---------------------------------------------------------------- geometry helpers
type P = [number, number];
const rot = (p: P, deg: number): P => { const a = deg * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; };
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];

/** A jointed chain (finger): base point, start angle (deg, 0 = right, + = clockwise on screen), segment lengths and joint
    angles. Returns the joint points, last = tip. */
export const chain = (base: P, a0: number, lens: number[], bends: number[]): {pts: P[]; angs: number[]} => {
  const pts: P[] = [base]; const angs: number[] = [];
  let a = a0, p = base;
  lens.forEach((l, i) => { a += bends[i] || 0; angs.push(a); p = add(p, rot([l, 0], a)); pts.push(p); });
  return {pts, angs};
};
/** Draws a chain as rounded capsules with joint dots. */
export const ChainDraw: React.FC<{pts: P[]; w?: number; c?: string; o?: number; joints?: boolean; jc?: string; jr?: number}> = ({pts, w = 34, c = LIL, o = 1, joints = true, jc, jr}) => (
  <g opacity={o}>
    {pts.slice(0, -1).map((p, i) => <line key={i} x1={p[0]} y1={p[1]} x2={pts[i + 1][0]} y2={pts[i + 1][1]} stroke={c} strokeWidth={w} strokeLinecap="round" />)}
    {pts.slice(0, -1).map((p, i) => <line key={'h' + i} x1={p[0]} y1={p[1]} x2={pts[i + 1][0]} y2={pts[i + 1][1]} stroke="#ffffff" strokeOpacity={0.18} strokeWidth={w * 0.25} strokeLinecap="round" transform={`translate(0,${-w * 0.2})`} />)}
    {joints ? pts.slice(0, -1).map((p, i) => <circle key={'j' + i} cx={p[0]} cy={p[1]} r={jr ?? w * 0.22} fill={jc ?? C.bg} stroke={jc ? 'none' : rgba('#000000', 0)} />) : null}
  </g>
);

// ---------------------------------------------------------------- the rover (recurring 1)
/** Rocker-bogie, side view, local coordinates: body pivot P at (0,0) at rest; hubs at x −140, 0, 140, y 70; wheel r 26;
    ground at y 96. Solves the linkage for the front wheel lifted by h (px), back and middle wheels on the ground. */
export const RB = {r: 26, g: 96, back: [-140, 70] as P, B: [70, 30] as P, mid: [-70, 40] as P, front: [70, 40] as P};
export const solveRB = (h: number) => {
  const g = RB.g - RB.r; // hub height on the ground
  const c = RB.front[0];
  const tb = Math.asin(clamp01(h / (2 * c))) * -180 / Math.PI; // bogie angle (front up = negative)
  const tbR = tb * Math.PI / 180;
  const midOff = rot(RB.mid, tb);
  const By = g - midOff[1];
  // rocker: B.y - back.y = (R(tr)·B).y - (R(tr)·back).y = By - g
  const A = RB.B[0] - RB.back[0], Bc = RB.B[1] - RB.back[1];
  const R0 = Math.hypot(A, Bc), phi = Math.atan2(Bc, A);
  const tr = (Math.asin(Math.max(-1, Math.min(1, (By - g) / R0))) - phi) * 180 / Math.PI;
  const trFix = tr + phi * 180 / Math.PI - Math.atan2(Bc, A) * 180 / Math.PI; // = tr
  const backR = rot(RB.back, trFix);
  const Py = g - backR[1];
  const Bw = add([0, Py], rot(RB.B, trFix));
  const hubs: P[] = [add([0, Py], backR), add(Bw, rot(RB.mid, tb)), add(Bw, rot(RB.front, tb))];
  void tbR;
  return {P: [0, Py] as P, B: Bw, tr: trFix, tb, hubs};
};

export type RoverOpts = {h?: number; sensors?: number[]; chip?: number; radio?: number; c?: string; blueprint?: boolean; lit?: {rocker?: number; bogie?: number}; lamps?: number; wheelSpin?: number};
/** The rover, side on, local coordinates (see RB). sensors: opacity per socket (ultrasonic, PIR, gas, GPS), −1 = empty socket. */
export const RoverSide: React.FC<RoverOpts & {x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1, h = 0, sensors, chip = 0, radio = 0, c = LIL, blueprint, lit = {}, lamps = 0, wheelSpin = 0}) => {
  const L = solveRB(h);
  const st = blueprint ? {fill: 'none', stroke: c, sw: 3} : {fill: c, stroke: c, sw: 0};
  const P0 = L.P;
  const rk = lit.rocker || 0, bg = lit.bogie || 0;
  const rockC = mix(c, '#ffffff', rk * 0.55), bogC = mix(c, '#ffffff', bg * 0.55);
  // body: a deck box sitting on the pivot, tilted half the rocker angle (the differential keeps it level-ish)
  const bodyAng = L.tr * 0.5;
  const deck = (
    <g transform={`translate(${P0[0]},${P0[1]}) rotate(${bodyAng})`}>
      <rect x={-150} y={-78} width={300} height={62} rx={14} fill={blueprint ? 'none' : rgba(c, 0.35)} stroke={c} strokeWidth={blueprint ? 3 : 4} strokeDasharray={blueprint ? '10 6' : undefined} />
      {/* sensor sockets: ultrasonic, PIR, gas, GPS */}
      {sensors ? sensors.map((v, i) => {
        const sx = -118 + i * 76;
        return (
          <g key={i} transform={`translate(${sx},-78)`}>
            <rect x={-26} y={-12} width={52} height={12} rx={4} fill="none" stroke={C.amber} strokeWidth={2.5} strokeDasharray="5 4" opacity={0.8} />
            {v > 0 ? <g opacity={v}>{sensorIcon(i)}</g> : null}
          </g>
        );
      }) : null}
      {chip > 0 ? <g opacity={chip}><rect x={-30} y={-64} width={60} height={36} rx={6} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />{[0, 1, 2, 3].map(k => <line key={k} x1={-22 + k * 14} y1={-64} x2={-22 + k * 14} y2={-72} stroke={C.blue} strokeWidth={3} />)}</g> : null}
      {radio > 0 ? <g opacity={radio}><line x1={130} y1={-78} x2={130} y2={-150} stroke={C.blue} strokeWidth={4} /><circle cx={130} cy={-154} r={7} fill={C.blue} /></g> : null}
    </g>
  );
  const W = (p: P, i: number) => (
    <g key={i} transform={`translate(${p[0]},${p[1]})`}>
      <circle r={RB.r} fill={blueprint ? 'none' : '#2a2e38'} stroke={blueprint ? c : C.slate} strokeWidth={blueprint ? 3 : 5} />
      <g transform={`rotate(${wheelSpin})`}><line x1={-RB.r + 8} y1={0} x2={RB.r - 8} y2={0} stroke={blueprint ? c : C.slate} strokeWidth={3} /><line y1={-RB.r + 8} x1={0} y2={RB.r - 8} x2={0} stroke={blueprint ? c : C.slate} strokeWidth={3} /></g>
      {lamps > 0 ? <circle cx={0} cy={RB.r + 10} r={8} fill={C.green} opacity={lamps} /> : null}
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {deck}
      {/* rocker: pivot to back hub and to bogie pivot */}
      <path d={`M${L.hubs[0][0]},${L.hubs[0][1]} L${P0[0]},${P0[1]} L${L.B[0]},${L.B[1]}`} fill="none" stroke={rockC} strokeWidth={blueprint ? 4 : 12} strokeLinejoin="round" strokeLinecap="round" />
      {/* bogie: its pivot to the middle and front hubs */}
      <path d={`M${L.hubs[1][0]},${L.hubs[1][1]} L${L.B[0]},${L.B[1]} L${L.hubs[2][0]},${L.hubs[2][1]}`} fill="none" stroke={bogC} strokeWidth={blueprint ? 4 : 11} strokeLinejoin="round" strokeLinecap="round" />
      {L.hubs.map((p, i) => W(p, i))}
      <circle cx={P0[0]} cy={P0[1]} r={9} fill={C.bg} stroke={rockC} strokeWidth={4} />
      <circle cx={L.B[0]} cy={L.B[1]} r={8} fill={C.bg} stroke={bogC} strokeWidth={4} />
      {void st}
    </g>
  );
};
/** Small sensor icons, drawn above a socket (local, sitting on y 0). */
export const sensorIcon = (i: number) => {
  if (i === 0) return <g><rect x={-26} y={-14} width={52} height={14} rx={3} fill={rgba(C.amber, 0.3)} stroke={C.amber} strokeWidth={2.5} /><circle cx={-12} cy={-24} r={11} fill={C.bg} stroke={C.amber} strokeWidth={3} /><circle cx={12} cy={-24} r={11} fill={C.bg} stroke={C.amber} strokeWidth={3} /></g>;
  if (i === 1) return <g><rect x={-20} y={-12} width={40} height={12} rx={3} fill={rgba(C.amber, 0.3)} stroke={C.amber} strokeWidth={2.5} /><path d="M-16,-12 A16,16 0 0 1 16,-12 Z" fill={rgba(C.amber, 0.5)} stroke={C.amber} strokeWidth={2.5} /></g>;
  if (i === 2) return <g>{[-16, 0, 16].map(k => <g key={k}><rect x={k - 6} y={-30} width={12} height={30} rx={4} fill={rgba(C.amber, 0.35)} stroke={C.amber} strokeWidth={2.5} /></g>)}</g>;
  return <g><rect x={-18} y={-16} width={36} height={16} rx={4} fill={rgba(C.amber, 0.3)} stroke={C.amber} strokeWidth={2.5} /><path d="M-10,-16 L-10,-30 M-14,-30 L-6,-30" stroke={C.amber} strokeWidth={3} /><circle cx={8} cy={-24} r={6} fill="none" stroke={C.amber} strokeWidth={2.5} /></g>;
};

// ---------------------------------------------------------------- the EMG trace generator
/** A deterministic EMG-like sample: noise times an envelope. */
export const emgN = (seed: string | number, i: number) => random(`emg-${seed}-${i}`) * 2 - 1;
/** An SVG path for an EMG trace across [x, x+w], centred on y, amplitude amp × env(u) (u 0..1). p: how much is drawn. */
export const emgPath = (x: number, y: number, w: number, amp: number, env: (u: number) => number, seed: string | number, n = 260, p = 1, base = 0.04) => {
  const m = Math.max(2, Math.round(n * clamp01(p)));
  let d = '';
  for (let i = 0; i < m; i++) {
    const u = i / (n - 1);
    const v = emgN(seed, i) * (base + env(u));
    d += `${i ? 'L' : 'M'}${(x + u * w).toFixed(1)},${(y - v * amp).toFixed(1)}`;
  }
  return d;
};
/** A burst envelope: 0 outside [a, b], smooth rise and fall. */
export const burst = (a: number, b: number, k = 1) => (u: number) => u < a || u > b ? 0 : k * Math.sin(Math.PI * (u - a) / (b - a)) ** 0.7;

// ---------------------------------------------------------------- body parts (grey) and the lilac hand
/** A grey upper arm, side on, shoulder at the left, elbow at the right (frame coords): length l, biceps bulge along the top. */
export const UpperArm: React.FC<{x: number; y: number; l?: number; t?: number; c?: string; o?: number; muscle?: number; mc?: string}> = ({x, y, l = 560, t = 120, c = PAPER, o = 1, muscle = 0, mc}) => (
  <g opacity={o}>
    <path d={`M${x},${y - t / 2} C${x + l * 0.3},${y - t / 2 - 34} ${x + l * 0.62},${y - t / 2 - 40} ${x + l - 30},${y - t / 2 + 6} Q${x + l + 18},${y} ${x + l - 20},${y + t / 2} L${x},${y + t / 2} Z`} fill={rgba(c, 0.22)} stroke={c} strokeWidth={4} />
    {/* the biceps */}
    <path d={`M${x + l * 0.18},${y - t / 2 + 4} C${x + l * 0.35},${y - t / 2 - 30} ${x + l * 0.6},${y - t / 2 - 34} ${x + l * 0.8},${y - t / 2 + 8} C${x + l * 0.6},${y - 4} ${x + l * 0.35},${y - 4} ${x + l * 0.18},${y - t / 2 + 4} Z`} fill={rgba(mc || c, 0.18 + 0.35 * muscle)} stroke={mc || c} strokeWidth={2.5} strokeOpacity={0.7} />
  </g>
);

/** The lilac artificial hand, side on: palm at (x, y) (left edge, middle), fingers to the right; close 0..1. */
export const ProHand: React.FC<{x: number; y: number; close?: number; o?: number; c?: string; s?: number}> = ({x, y, close = 0, o = 1, c = LIL, s = 1}) => {
  const k = clamp01(close);
  const f1 = chain([x + 120 * s, y - 58 * s], -4, [62 * s, 50 * s, 40 * s], [0, 62 * k, 58 * k]);
  const f2 = chain([x + 120 * s, y - 20 * s], 0, [66 * s, 52 * s, 40 * s], [0, 64 * k, 60 * k]);
  const th = chain([x + 96 * s, y + 62 * s], 30, [48 * s, 40 * s], [-58 * k, -30 * k]);
  return (
    <g opacity={o}>
      <ChainDraw pts={f2.pts} w={30 * s} c={mix(c, '#000000', 0.25)} />
      <rect x={x} y={y - 80 * s} width={128 * s} height={160 * s} rx={30 * s} fill={rgba(c, 0.3)} stroke={c} strokeWidth={4} />
      <ChainDraw pts={th.pts} w={30 * s} c={c} />
      <ChainDraw pts={f1.pts} w={32 * s} c={c} />
    </g>
  );
};

/** A grey cup, side on, centred at x, sitting with its base at y. */
export const Cup: React.FC<{x: number; y: number; w?: number; h?: number; o?: number}> = ({x, y, w = 110, h = 130, o = 1}) => (
  <g opacity={o}>
    <path d={`M${x - w / 2},${y - h} L${x + w / 2},${y - h} L${x + w * 0.4},${y} L${x - w * 0.4},${y} Z`} fill={rgba(PAPER, 0.22)} stroke={PAPER} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={x} cy={y - h} rx={w / 2} ry={10} fill={rgba(PAPER, 0.15)} stroke={PAPER} strokeWidth={3} />
  </g>
);

/** A grey handheld unit with a screen (frame coords, top-left). */
export const Handheld: React.FC<{x: number; y: number; s?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, o = 1, children}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={0} y={0} width={110} height={170} rx={16} fill="#262b35" stroke={PAPER} strokeWidth={4} />
    <rect x={14} y={18} width={82} height={74} rx={6} fill="#0d1016" stroke={rgba(PAPER, 0.5)} strokeWidth={2} />
    <line x1={86} y1={0} x2={86} y2={-30} stroke={PAPER} strokeWidth={4} /><circle cx={86} cy={-32} r={5} fill={PAPER} />
    {[0, 1, 2].map(i => <circle key={i} cx={30 + i * 25} cy={128} r={8} fill="none" stroke={rgba(PAPER, 0.6)} strokeWidth={2.5} />)}
    {children}
  </g>
);

/** A lilac DC motor icon (centred). spin: degrees of the shaft mark. */
export const Motor: React.FC<{x: number; y: number; s?: number; o?: number; spin?: number; c?: string}> = ({x, y, s = 1, o = 1, spin = 0, c = LIL}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-34} y={-22} width={56} height={44} rx={8} fill={rgba(c, 0.3)} stroke={c} strokeWidth={3.5} />
    <rect x={22} y={-8} width={14} height={16} rx={3} fill={c} />
    <g transform={`translate(44,0) rotate(${spin})`}><circle r={10} fill="none" stroke={c} strokeWidth={3} /><line x1={0} y1={-10} x2={0} y2={10} stroke={c} strokeWidth={3} /></g>
  </g>
);

/** A small blue chip icon (centred). */
export const Chip8: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; c?: string; label?: string; glow?: number}> = ({x, y, w = 90, h = 70, o = 1, c = C.blue, label, glow = 0}) => (
  <g opacity={o}>
    {[0, 1, 2, 3].map(k => <g key={k}><line x1={x - w / 2 + (k + 0.5) * w / 4} y1={y - h / 2} x2={x - w / 2 + (k + 0.5) * w / 4} y2={y - h / 2 - 10} stroke={c} strokeWidth={3} /><line x1={x - w / 2 + (k + 0.5) * w / 4} y1={y + h / 2} x2={x - w / 2 + (k + 0.5) * w / 4} y2={y + h / 2 + 10} stroke={c} strokeWidth={3} /></g>)}
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill={rgba(c, 0.2 + 0.45 * glow)} stroke={c} strokeWidth={3.5} />
    {label ? <text x={x} y={y + 9} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={24}>{label}</text> : null}
  </g>
);

/** A hatched block (SVG pattern id must be unique per scene). */
export const Hatch: React.FC<{id: string; c?: string}> = ({id, c = C.red}) => (
  <defs><pattern id={id} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={14} height={14} fill={rgba(c, 0.12)} /><line x1={0} y1={0} x2={0} y2={14} stroke={c} strokeWidth={5} /></pattern></defs>
);

/** Pit tape: a strip of red-and-black hazard tape from (x1,y) to (x2,y), drawn by p, with a torn end. */
export const PitTape: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; h?: number; id: string; c?: string; c2?: string}> = ({x1, y1, x2, y2, p = 1, h = 30, id, c = C.red, c2 = '#111317'}) => {
  if (p <= 0) return null;
  const L = Math.hypot(x2 - x1, y2 - y1) * clamp01(p), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return (
    <g transform={`translate(${x1},${y1}) rotate(${a})`}>
      <defs><pattern id={id} width={36} height={36} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={36} height={36} fill={c2} /><rect width={18} height={36} fill={c} /></pattern></defs>
      <path d={`M0,${-h / 2} L${L},${-h / 2} l-6,${h * 0.25} l8,${h * 0.25} l-8,${h * 0.25} l6,${h * 0.25} L0,${h / 2} Z`} fill={`url(#${id})`} stroke={rgba(c, 0.8)} strokeWidth={1.5} />
    </g>
  );
};

/** A point along a polyline at u 0..1 (by length). */
export const along = (pts: P[], u: number): P => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = segs.reduce((a, b) => a + b, 0);
  let d = clamp01(u) * tot;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) { const t = segs[i] ? Math.min(1, d / segs[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};
export const polyD = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
export const polyLen = (pts: P[]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
/** A polyline that draws itself as p goes 0..1. */
export const DrawLine: React.FC<{pts: P[]; p: number; c?: string; w?: number; dash?: string; o?: number}> = ({pts, p, c = C.text, w = 4, dash, o = 1}) => {
  if (p <= 0) return null;
  const L = polyLen(pts);
  if (dash) {
    const e = along(pts, p);
    // a dashed line: draw the partial polyline up to e with the dash pattern
    const sub: P[] = [];
    const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
    let d = p * L; sub.push(pts[0]);
    for (let i = 0; i < segs.length; i++) { if (d >= segs[i]) { sub.push(pts[i + 1]); d -= segs[i]; } else { sub.push(e); break; } }
    return <path d={polyD(sub)} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
  }
  return <path d={polyD(pts)} fill="none" stroke={c} strokeWidth={w} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - clamp01(p))} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
};

// ---------------------------------------------------------------- the rover's block diagram (S1-4, called back in S6-1)
export const BDG = {
  sens: [0, 1, 2, 3].map(i => ({x: 110, y: 300 + i * 112, w: 300, h: 92})),
  sensT: ['ultrasonic', 'PIR (warmth)', 'gas sensors', 'GPS'],
  chip: {x: 560, y: 420, w: 290, h: 180},
  radio: {x: 590, y: 262, w: 230, h: 76},
  drv: [{x: 1000, y: 392, w: 230, h: 96}, {x: 1000, y: 606, w: 230, h: 96}],
  mot: [0, 1, 2, 3, 4, 5].map(i => ({x: 1350, y: 362 + i * 66 + (i > 2 ? 18 : 0), w: 190, h: 52})),
  nn: {x: 520, y: 680, w: 370, h: 250},
  hand: {x: 1660, y: 200},
};
type Bx = {x: number; y: number; w: number; h: number};
const rc = (b: Bx) => [b.x + b.w, b.y + b.h / 2] as P;
const lc = (b: Bx) => [b.x, b.y + b.h / 2] as P;
export type BDState = {
  sens?: number[]; chip?: number; mot?: number; drv?: number; flip?: number; radio?: number; zig?: number; pk?: number; hand?: number;
  reflex?: number; pulse?: number; nn?: number; nnSettle?: number; ghost?: number;
  plug?: {sens?: number; mot?: number; drv?: number; radio?: number}; // flash 0..1..0
  glow?: {body?: number; sens?: number; chip?: number; mus?: number; loops?: number}; dimAll?: number;
};
/** The wires (cables) of the block diagram. */
export const BDWires: React.FC<{st: BDState; o?: number}> = ({st, o = 1}) => {
  const G = BDG; const sv = st.sens || [0, 0, 0, 0];
  const dimK = 1 - 0.6 * (st.dimAll || 0);
  const wire = (a: P, b: P, p: number, c: string, key: string, red = 0) => p > 0 ? (
    <g key={key}>
      <path d={`M${a[0]},${a[1]} C${(a[0] + b[0]) / 2},${a[1]} ${(a[0] + b[0]) / 2},${b[1]} ${b[0]},${b[1]}`} fill="none" stroke={mix(c, C.red, red)} strokeWidth={4 + 3 * red} opacity={clamp01(p) * dimK} />
    </g>
  ) : null;
  const ch = G.chip;
  const rf = st.reflex || 0;
  return (
    <g opacity={o}>
      {G.sens.map((b, i) => wire(rc(b), [ch.x, ch.y + 30 + i * 40], Math.min(sv[i], st.chip || 0), C.amber, 's' + i, i === 0 ? rf : 0))}
      {G.drv.map((d, i) => wire(rc(ch), lc(d), Math.min(st.drv || 0, st.chip || 0), C.violet, 'd' + i, rf))}
      {G.mot.map((m, i) => wire(rc(G.drv[i < 3 ? 0 : 1]), lc(m), Math.min(st.mot || 0, st.drv || 0), C.violet, 'm' + i, rf))}
      {(st.radio || 0) > 0 ? <line x1={ch.x + ch.w / 2} y1={ch.y} x2={ch.x + ch.w / 2} y2={G.radio.y + G.radio.h} stroke={C.blue} strokeWidth={4} opacity={(st.radio || 0) * dimK} /> : null}
      {(st.hand || 0) > 0 ? <path d={`M${G.radio.x + G.radio.w},${G.radio.y + G.radio.h / 2} L${G.hand.x - 16},${G.radio.y + G.radio.h / 2}`} stroke={C.blue} strokeWidth={4} strokeDasharray="14 12" opacity={(st.hand || 0) * dimK} /> : null}
      {(st.nn || 0) > 0 ? <path d={`M${G.sens[2].x + G.sens[2].w},${G.sens[2].y + G.sens[2].h - 14} C${470},${G.sens[2].y + G.sens[2].h} ${470},${G.nn.y + 60} ${G.nn.x},${G.nn.y + 70}`} fill="none" stroke={C.amber} strokeWidth={4} opacity={(st.nn || 0) * dimK} /> : null}
    </g>
  );
};
/** The boxes of the block diagram (SVG). */
export const BDBoxes: React.FC<{st: BDState}> = ({st}) => {
  const G = BDG; const sv = st.sens || [0, 0, 0, 0];
  const gl = st.glow || {};
  const dimK = 1 - 0.6 * (st.dimAll || 0);
  const rf = st.reflex || 0;
  const box = (b: Bx, c: string, p: number, label: React.ReactNode, key: string, lit = 0, s = 28, red = 0) => p > 0 ? (
    <g key={key} opacity={Math.min(1, p * 1.5) * (lit > 0 ? 1 : dimK)} transform={`translate(${b.x + b.w / 2},${b.y + b.h / 2}) scale(${0.85 + 0.15 * clamp01(p)}) translate(${-b.x - b.w / 2},${-b.y - b.h / 2})`}>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={14} fill={mix('#1d2129', mix(c, C.red, red), 0.22 + 0.3 * lit)} stroke={mix(c, C.red, red)} strokeWidth={3.5 + 2 * lit} />
      <text x={b.x + b.w / 2} y={b.y + b.h / 2 + s * 0.36} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={s}>{label}</text>
    </g>
  ) : null;
  const nn = st.nn || 0, set = st.nnSettle || 0;
  const N = G.nn;
  const lay = [[0, 1, 2], [0, 1, 2, 3], [0, 1]];
  const np = (l: number, i: number): P => [N.x + 40 + l * 120, N.y + 60 + (i - (lay[l].length - 1) / 2) * 44 + 40];
  return (
    <g>
      {G.sens.map((b, i) => box(b, C.amber, sv[i], BDG.sensT[i], 's' + i, gl.sens || 0, 28, i === 0 ? rf : 0))}
      {box(G.chip, C.blue, st.chip || 0, 'microcontroller', 'chip', Math.max(gl.chip || 0, (st.pulse || 0)), 30, rf * 0.6)}
      {(st.chip || 0) > 0 ? <text x={G.chip.x + G.chip.w / 2} y={G.chip.y + G.chip.h / 2 + 46} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={500} fontSize={24} opacity={(st.chip || 0) * dimK}>a computer on one chip</text> : null}
      {box(G.radio, C.blue, st.radio || 0, 'radio', 'radio', gl.loops ? 0 : 0, 28)}
      {(st.zig || 0) > 0 ? <text x={G.radio.x + G.radio.w + 16} y={G.radio.y - 12} fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={28} opacity={(st.zig || 0) * dimK}>ZigBee: a low-power radio link</text> : null}
      {G.drv.map((d, i) => box(d, C.violet, st.drv || 0, 'H-bridge', 'd' + i, gl.mus || 0, 28, rf))}
      {(st.drv || 0) > 0 ? <text x={G.drv[0].x + G.drv[0].w / 2} y={G.drv[0].y - 14} textAnchor="middle" fill={C.violet} fontFamily={FONT} fontWeight={600} fontSize={24} opacity={(st.drv || 0) * dimK}>motor drivers</text> : null}
      {G.mot.map((m, i) => (
        <g key={'m' + i}>
          {box(m, C.violet, st.mot || 0, 'DC motor', 'm' + i, gl.mus || 0, 24, rf)}
          {(st.mot || 0) > 0 ? (() => {
            const cx = m.x + m.w + 34, cy = m.y + m.h / 2, f = st.flip || 0;
            const dir = f > 0.5 ? -1 : 1;
            return <g opacity={(st.mot || 0) * dimK} transform={`translate(${cx},${cy}) scale(${dir},1)`}><path d="M-14,-12 A18,18 0 1 1 -18,6" fill="none" stroke={C.violet} strokeWidth={3.5} /><polygon points="-22,4 -12,16 -26,16" fill={C.violet} /></g>;
          })() : null}
        </g>
      ))}
      {(st.hand || 0) > 0 ? <g opacity={(st.hand || 0) * dimK}><Handheld x={G.hand.x} y={G.hand.y} s={0.8} /><text x={G.hand.x + 44} y={G.hand.y + 172} textAnchor="middle" fill={PAPER} fontFamily={FONT} fontWeight={600} fontSize={24}>handheld</text></g> : null}
      {nn > 0 ? (
        <g opacity={Math.min(1, nn * 1.4) * (gl.loops ? 1 : dimK)}>
          <rect x={N.x} y={N.y} width={N.w} height={N.h} rx={16} fill={mix('#1d2129', C.blue, 0.1 + 0.25 * (gl.loops || 0))} stroke={rgba(C.blue, 0.7)} strokeWidth={3} strokeDasharray="10 6" />
          <text x={N.x + 18} y={N.y + 34} fill={C.blue} fontFamily={FONT} fontWeight={700} fontSize={26}>neural network</text>
          {lay[0].map(a => lay[1].map(b => { const p = np(0, a), q = np(1, b); return <line key={`a${a}${b}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={mix(C.slate, C.blue, set)} strokeWidth={1.5 + 2.5 * set * random(`w${a}${b}`)} opacity={0.35 + 0.5 * (set ? random(`o${a}${b}`) : 0.5)} />; }))}
          {lay[1].map(a => lay[2].map(b => { const p = np(1, a), q = np(2, b); return <line key={`b${a}${b}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={mix(C.slate, C.blue, set)} strokeWidth={1.5 + 2.5 * set * random(`v${a}${b}`)} opacity={0.35 + 0.5 * (set ? random(`p${a}${b}`) : 0.5)} />; }))}
          {lay.map((L, l) => L.map(i => { const p = np(l, i); return <circle key={`n${l}${i}`} cx={p[0]} cy={p[1]} r={11} fill={l === 0 ? C.amber : C.blue} />; }))}
          <text x={N.x + N.w - 14} y={N.y + N.h - 18} textAnchor="end" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={24}>gas name →</text>
        </g>
      ) : null}
    </g>
  );
};
