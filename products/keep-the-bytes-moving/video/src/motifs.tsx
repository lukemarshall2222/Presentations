// Keep the Bytes Moving's recurring elements (outline header R1–R5) and shared helpers.
//   Dot, Skier, DotRow    R1 bit dots: filled = 1, hollow = 0, always the same look; on the snow they get two short lines
//   Scope, tracePts, Trace R2 the scope strip: every waveform is drawn from a list of bits
//   WireCount             R3 the signal-wire badge, top left under the headline
//   ChairRing             R4 the chairlift: the circular buffer, drawn from the model's positions
//   Sky, Slope, Hut, Pine the hill, reused at different scales
//   Code                  the C code pane
// The countdown ring (R5) is the kit's Ring.
import React from 'react';
import {Easing, interpolate, random} from 'remotion';
import {C, FONT, MONO, rgba, useS, CL} from './kit';
import {P, CODE} from './palette';

export type KK = string | number;
export type SS = ReturnType<typeof useS>;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** eased 0..1 from a cue (0 before it) */
export const ez = (S: SS, k: KK, dur = 18, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
export const lin = (S: SS, k: KK, dur = 15, d = 0) => (S.on(k, d) ? S.lin(k, dur, d) : 0);
/** smooth in-out 0..1 from a cue: for things that travel */
export const go = (S: SS, k: KK, dur = 30, d = 0) => (S.on(k, d) ? easeIO(S.lin(k, dur, d)) : 0);
export const pulse = (S: SS, k: KK, dur = 18, d = 0) => {
  if (!S.on(k, d)) return 0;
  const t = (S.f - S.at(k, d)) / dur;
  return t >= 1 ? 0 : Math.sin(Math.PI * t);
};
/** steps a value through a list of [cue, value, delay] entries, easing between them */
export const steps = (S: SS, v0: number, list: [KK, number, number?][], dur = 16) => {
  let v = v0;
  for (const [k, to, d] of list) { if (S.on(k, d || 0)) v = lerp(v, to, S.ease(k, dur, d || 0)); }
  return v;
};
export const easeIO = Easing.inOut(Easing.cubic);
export const R = (seed: string | number) => random(seed);
export type Pt = [number, number];
/** a point a fraction t of the way along a polyline, with its heading in degrees */
export const along = (pts: Pt[], t: number): {x: number; y: number; a: number} => {
  const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = clamp01(t) * L.reduce((a, b) => a + b, 0);
  for (let i = 0; i < L.length; i++) {
    if (d <= L[i] || i === L.length - 1) {
      const k = L[i] ? d / L[i] : 0, a = pts[i], b = pts[i + 1];
      return {x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k), a: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI};
    }
    d -= L[i];
  }
  return {x: pts[0][0], y: pts[0][1], a: 0};
};
/** samples a cubic Bézier into a polyline */
export const bez = (a: Pt, b: Pt, c: Pt, d: Pt, n = 40): Pt[] => Array.from({length: n + 1}, (_, i) => {
  const t = i / n, u = 1 - t;
  return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]];
});
export const pd = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

// ================================================================ text
export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 28, w, center, right, o = 1, mono, wt = 600, style, children}) => (
    o <= 0 ? null :
    <div style={{position: 'absolute', left: center && w === undefined ? x - 500 : right && w === undefined ? x - 1000 : x, top: y, width: w ?? (center || right ? 1000 : undefined), textAlign: center ? 'center' : right ? 'right' : undefined,
      fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'pre', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
  );
/** svg text */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; mono?: boolean; wt?: number; o?: number; children?: React.ReactNode; tr?: string; halo?: string}> =
  ({x, y, s = 26, c = C.text, a = 'middle', mono, wt = 700, o = 1, tr, halo, children}) => (
    o <= 0 ? null : <text x={x} y={y} textAnchor={a} fontFamily={mono ? MONO : FONT} fontWeight={wt} fontSize={s} fill={c} opacity={o} transform={tr}
      stroke={halo} strokeWidth={halo ? s * 0.28 : undefined} paintOrder="stroke" strokeLinejoin="round">{children}</text>
  );
export const M: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.gold, children}) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, fontWeight: 600}}>{children}</span>;
export const md = (s: string, c: string = C.gold): React.ReactNode => <>{s.split('`').map((t, i) => (i % 2 ? <M key={i} c={c}>{t}</M> : <React.Fragment key={i}>{t}</React.Fragment>))}</>;

/** One on-screen statement with a coloured tick, arriving on a cue. */
export const Say: React.FC<{x: number; y: number; w?: number; at?: KK; d?: number; c?: string; s?: number; o?: number; children: React.ReactNode}> = ({x, y, w, at = 0, d = 0, c = C.gold, s = 32, o = 1, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, p * 1.5) * o, transform: `translateX(${(1 - p) * 26}px)`, display: 'flex', gap: 16, alignItems: 'stretch'}}>
    <div style={{width: 7, borderRadius: 4, background: c, flex: 'none'}} />
    <div style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: C.text, lineHeight: 1.28, padding: '3px 0', whiteSpace: w ? undefined : 'nowrap'}}>{typeof children === 'string' ? md(children, c) : children}</div>
  </div>;
};

/** A pill: a word on the picture with its own backing. */
export const Pill: React.FC<{x: number; y: number; c?: string; s?: number; o?: number; mono?: boolean; solid?: boolean; children: string; a?: 'start' | 'middle' | 'end'}> = ({x, y, c = C.text, s = 26, o = 1, mono, solid, children, a = 'middle'}) => {
  if (o <= 0) return null;
  const w = children.length * s * (mono ? 0.61 : 0.54) + s * 1.1, h = s * 1.62;
  const x0 = a === 'middle' ? x - w / 2 : a === 'start' ? x : x - w;
  return <g opacity={o}>
    <rect x={x0} y={y - h / 2} width={w} height={h} rx={h / 2} fill={solid ? c : rgba(P.deep, 0.88)} stroke={c} strokeWidth={2.5} />
    <text x={x0 + w / 2} y={y + s * 0.35} textAnchor="middle" fontFamily={mono ? MONO : FONT} fontWeight={700} fontSize={s} fill={solid ? P.deep : c}>{children}</text>
  </g>;
};

/** Headline under the chapter pill. */
export const Head: React.FC<{children: React.ReactNode; at?: KK; y?: number}> = ({children, at = 0, y = 106}) => {
  const S = useS();
  const p = S.ease(at, 20, 2);
  return <div style={{position: 'absolute', left: 100, top: y, opacity: p, transform: `translateX(${(1 - p) * -24}px)`, display: 'flex', gap: 20, alignItems: 'stretch'}}>
    <div style={{width: 8, borderRadius: 4, background: C.gold}} />
    <div style={{fontFamily: FONT, fontSize: 50, fontWeight: 800, color: C.text, lineHeight: 1.1}}>{children}</div>
  </div>;
};
export const SvgL: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}}>{children}</svg>
);
/** The illustration tag: always top right. */
export const Tag: React.FC<{t?: string; x?: number; y?: number; o?: number}> = ({t = 'illustration', x = 1820, y = 118, o = 1}) => (
  <div style={{position: 'absolute', right: 1920 - x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 1.5, color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 12px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.75)}}>{t}</div>
);

// ================================================================ R1 bit dots, and skiers
export const Dot: React.FC<{x: number; y: number; bit?: number; c?: string; r?: number; o?: number; glow?: number}> = ({x, y, bit = 1, c = P.blue, r = 15, o = 1, glow = 0}) => (
  o <= 0 ? null : <g opacity={o}>
    {glow > 0 ? <circle cx={x} cy={y} r={r * 1.9} fill={rgba(c, 0.3 * glow)} /> : null}
    <circle cx={x} cy={y} r={r - 2} fill={bit ? c : P.deep} stroke={c} strokeWidth={r * 0.28} />
  </g>
);
/** A dot on the snow: the same bit dot with two short lines under it. ang turns the skis with the slope. */
export const Skier: React.FC<{x: number; y: number; bit?: number; c?: string; r?: number; ang?: number; o?: number; glow?: number}> = ({x, y, bit = 1, c = P.blue, r = 15, ang = 0, o = 1, glow = 0}) => (
  o <= 0 ? null : <g opacity={o} transform={`translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${ang})`}>
    <line x1={-r * 1.25} y1={r * 1.32} x2={r * 1.45} y2={r * 1.32} stroke={P.snow} strokeWidth={r * 0.2} strokeLinecap="round" />
    <line x1={-r * 1.6} y1={r * 1.72} x2={r * 1.1} y2={r * 1.72} stroke={P.snow} strokeWidth={r * 0.2} strokeLinecap="round" />
    <Dot x={0} y={0} bit={bit} c={c} r={r} glow={glow} />
  </g>
);

// ================================================================ R2 the scope strip
/** points of a trace: one cell per bit, drawn up to `upto` cells. y is the middle, amp the half height. */
export const tracePts = (bits: number[], x: number, y: number, cell: number, amp: number, upto = bits.length): Pt[] => {
  const yy = (b: number) => y + (b ? -amp : amp);
  const pts: Pt[] = [];
  for (let i = 0; i < bits.length && i < upto; i++) {
    const x0 = x + i * cell, x1 = x + Math.min(i + 1, upto) * cell;
    pts.push([x0, yy(bits[i])], [x1, yy(bits[i])]);
  }
  return pts.length ? pts : [[x, yy(bits[0] || 0)]];
};
export const Trace: React.FC<{bits: number[]; x: number; y: number; cell: number; amp: number; upto?: number; from?: number; c?: string; sw?: number; o?: number; dash?: string}> = ({bits, x, y, cell, amp, upto, from = 0, c = P.snow, sw = 6, o = 1, dash}) => {
  let pts = tracePts(bits, x, y, cell, amp, upto);
  if (from > 0) { const fx = x + from * cell; const k = Math.floor(from); pts = [[fx, y + (bits[Math.min(k, bits.length - 1)] ? -amp : amp)], ...pts.filter(p => p[0] > fx)]; }
  return <path d={pd(pts)} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" opacity={o} strokeDasharray={dash} />;
};
/** the dark strip with its graticule */
export const ScopeBox: React.FC<{x: number; y: number; w: number; h: number; grid?: number; o?: number}> = ({x, y, w, h, grid = 80, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={18} fill={P.deep} stroke={C.line} strokeWidth={3} />
    {Array.from({length: Math.floor((w - 2) / grid)}, (_, i) => <line key={'v' + i} x1={x + (i + 1) * grid} y1={y + 10} x2={x + (i + 1) * grid} y2={y + h - 10} stroke={rgba(P.rope, 0.14)} strokeWidth={1.5} />)}
    {Array.from({length: Math.floor((h - 2) / grid)}, (_, i) => <line key={'h' + i} x1={x + 10} y1={y + (i + 1) * grid} x2={x + w - 10} y2={y + (i + 1) * grid} stroke={rgba(P.rope, 0.14)} strokeWidth={1.5} />)}
  </g>
);

// ================================================================ R3 the wire count
export const WireCount: React.FC<{n: number; sub?: string; at?: KK; x?: number; y?: number}> = ({n, sub, at = 0, x = 100, y = 182}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at, 4);
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.4), transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: '0 50%', display: 'flex', alignItems: 'center', gap: 14, background: rgba(P.deep, 0.85), border: `2px solid ${P.rope}`, borderRadius: 12, padding: '7px 18px 7px 14px', fontFamily: FONT}}>
    <svg width={44} height={38}>{Array.from({length: Math.min(n, 4)}, (_, i) => <line key={i} x1={2} x2={42} y1={19 + (i - (Math.min(n, 4) - 1) / 2) * 9} y2={19 + (i - (Math.min(n, 4) - 1) / 2) * 9} stroke={P.ropeHi} strokeWidth={4} strokeLinecap="round" />)}</svg>
    <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.text, lineHeight: 1}}>{n}</span>
    <span style={{fontWeight: 600, fontSize: 24, color: C.dim}}>signal wire{n === 1 ? '' : 's'}{sub ? `: ${sub}` : ''}</span>
  </div>;
};

// ================================================================ the hill
export const Stars: React.FC<{seed: string; n?: number; w?: number; h?: number}> = ({seed, n = 70, w = 1920, h = 420}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={R(seed + 'x' + i) * w} cy={R(seed + 'y' + i) * h} r={0.9 + R(seed + 'r' + i) * 1.5} fill={P.snow} opacity={0.2 + 0.5 * R(seed + 'o' + i)} />)}</g>
);
/** A snow slope: d is the closed area, edge the lit ridge line. */
export const Slope: React.FC<{d: string; edge?: string; id: string; top?: string; bottom?: string; sw?: number; y0?: number; y1?: number}> = ({d, edge, id, top = P.slopeHi, bottom = P.slopeLo, sw = 5, y0, y1}) => (
  <g>
    <defs><linearGradient id={`sl-${id}`} x1="0" x2="0" y1={y0 ?? 0} y2={y1 ?? 1} gradientUnits={y0 !== undefined ? 'userSpaceOnUse' : 'objectBoundingBox'}><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
    <path d={d} fill={`url(#sl-${id})`} />
    {edge ? <path d={edge} fill="none" stroke={P.snow} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} /> : null}
  </g>
);
export const Pine: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect x={-4} y={-14} width={8} height={16} fill={P.woodLo} />
    {[[-30, -12, 46], [-24, -38, 40], [-17, -62, 36]].map(([hw, yb, h], i) => <g key={i}>
      <polygon points={`${hw},${yb} ${-hw},${yb} 0,${yb - h}`} fill={i === 2 ? P.pine : i === 1 ? '#296252' : '#235546'} />
      <polygon points={`${hw * 0.5},${yb - h * 0.5} 0,${yb - h} ${-hw * 0.34},${yb - h * 0.66} ${-hw * 0.1},${yb - h * 0.52}`} fill={P.snow} opacity={0.75} />
    </g>)}
  </g>
);
/** A hut; (x, y) is the middle of its base, s = 1 is 130 px wide. c is the role colour (blue controller, coral peripheral). */
export const Hut: React.FC<{x: number; y: number; s?: number; c?: string; lit?: number; label?: string; ls?: number; labelY?: number; o?: number; bob?: number; children?: React.ReactNode}> = ({x, y, s = 1, c = P.coral, lit = 1, label, ls = 26, labelY, o = 1, bob = 0, children}) => {
  const body = c === P.blue ? P.blueLo : c === P.coral ? P.coralLo : P.wood;
  const win = (wx: number, wy: number, w = 22, h = 22) => <g key={wx}>
    {lit > 0 ? <rect x={wx - w / 2 - 7} y={wy - h / 2 - 7} width={w + 14} height={h + 14} rx={8} fill={rgba(P.lamp, 0.28 * lit)} /> : null}
    <rect x={wx - w / 2} y={wy - h / 2} width={w} height={h} rx={3} fill={P.deep} stroke={P.woodLo} strokeWidth={3} />
    <rect x={wx - w / 2} y={wy - h / 2} width={w} height={h} rx={3} fill={P.lamp} opacity={lit} />
    <path d={`M${wx} ${wy - h / 2}V${wy + h / 2}M${wx - w / 2} ${wy}H${wx + w / 2}`} stroke={P.woodLo} strokeWidth={2.5} />
  </g>;
  return o <= 0 ? null : <g opacity={o}>
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${bob})`}>
      <ellipse cx={0} cy={1} rx={78} ry={8} fill={rgba('#000000', 0.25)} />
      <rect x={-50} y={-62} width={100} height={62} fill={body} />
      {[-46, -30, -14].map(yy => <line key={yy} x1={-50} x2={50} y1={yy} y2={yy} stroke={rgba('#000000', 0.18)} strokeWidth={2.5} />)}
      <polygon points="-50,-60 50,-60 0,-104" fill={body} />
      <rect x={-11} y={-40} width={22} height={40} rx={2} fill={P.woodLo} />
      {win(-31, -34)}{win(31, -34)}
      <path d="M-70,-50 L0,-112 L70,-50" fill="none" stroke={P.woodLo} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M-72,-57 Q-40,-84 0,-120 Q40,-84 72,-57 Q60,-58 52,-64 Q30,-82 0,-108 Q-30,-82 -52,-64 Q-62,-57 -72,-57 Z" fill={P.snow} />
      {children}
    </g>
    {label ? <Pill x={x} y={labelY ?? y + 30 * Math.max(0.8, s)} c={c} s={ls}>{label}</Pill> : null}
  </g>;
};
/** A ski run seen from above/front: a trapezoid with groomed lines. */
export const Piste: React.FC<{x0: number; w0: number; y0: number; x1: number; w1: number; y1: number; lanes?: number; o?: number; lit?: number}> = ({x0, w0, y0, x1, w1, y1, lanes = 1, o = 1, lit = 1}) => (
  <g opacity={o}>
    <polygon points={`${x0 - w0 / 2},${y0} ${x0 + w0 / 2},${y0} ${x1 + w1 / 2},${y1} ${x1 - w1 / 2},${y1}`} fill={rgba(P.snow, 0.10 + 0.08 * lit)} stroke={rgba(P.snow, 0.35 + 0.4 * lit)} strokeWidth={4} strokeLinejoin="round" />
    {Array.from({length: lanes - 1}, (_, i) => { const k = (i + 1) / lanes - 0.5; return <line key={i} x1={x0 + w0 * k} y1={y0 + 6} x2={x1 + w1 * k} y2={y1 - 6} stroke={rgba(P.snow, 0.4)} strokeWidth={3} strokeDasharray="4 14" strokeLinecap="round" />; })}
  </g>
);

// ================================================================ R4 the chairlift (the circular buffer)
export type Hand = {name: string; pos: number; c: string; len?: number; off?: number; o?: number; lab?: boolean; lr?: number};
export const chairAng = (k: number, n = 8) => (k / n) * 360 - 90;
export const chairXY = (cx: number, cy: number, rr: number, k: number, n = 8): Pt => { const a = chairAng(k, n) * Math.PI / 180; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; };
/** Seen from above: a cable ring, eight chairs on it numbered 0–7, and hands from the bullwheel. The chairs never
    move; the hands stand where the model's positions are. item(k) draws what sits on chair k. */
export const ChairRing: React.FC<{cx: number; cy: number; r: number; hands: Hand[]; full?: number[]; itemC?: (k: number) => string; itemO?: (k: number) => number; itemK?: (k: number) => number; o?: number; num?: boolean; hub?: React.ReactNode; glow?: (k: number) => number; glowC?: string; under?: React.ReactNode; children?: React.ReactNode}> =
  ({cx, cy, r, hands, full = [], itemC, itemO, itemK, o = 1, num = true, hub, glow, glowC = P.gold, under, children}) => {
    const k = r / 310;
    return <g opacity={o}>
      {under}
      <circle cx={cx} cy={cy} r={r + 7 * k} fill="none" stroke={P.rope} strokeWidth={5 * k} />
      <circle cx={cx} cy={cy} r={r - 7 * k} fill="none" stroke={rgba(P.rope, 0.55)} strokeWidth={3 * k} />
      {Array.from({length: 8}, (_, i) => {
        const [x, y] = chairXY(cx, cy, r, i);
        const g = glow ? glow(i) : 0;
        const has = full.includes(i);
        const oo = itemO ? itemO(i) : has ? 1 : 0;
        const [nx, ny] = chairXY(cx, cy, r + 78 * k, i);
        return <g key={i}>
          <g transform={`translate(${x},${y}) rotate(${chairAng(i) + 90}) scale(${k})`}>
            {g > 0 ? <rect x={-62} y={-48} width={124} height={96} rx={24} fill={rgba(glowC, 0.3 * g)} /> : null}
            <rect x={-50} y={-34} width={100} height={70} rx={16} fill="#20364c" stroke={P.ropeHi} strokeWidth={4} />
            <rect x={-50} y={-40} width={100} height={17} rx={8} fill={P.ropeHi} />
            <line x1={-34} x2={34} y1={24} y2={24} stroke={rgba(P.snow, 0.25)} strokeWidth={4} strokeLinecap="round" />
          </g>
          {oo > 0 ? <Dot x={x} y={y} r={22 * k * (itemK ? itemK(i) : 1)} c={itemC ? itemC(i) : P.coral} o={oo} /> : null}
          {num ? <text x={nx} y={ny + 11 * Math.max(k, 0.8)} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.max(24, 32 * k)} fill={g > 0 ? glowC : C.dim}>{i}</text> : null}
        </g>;
      })}
      {hands.map(h => {
        if ((h.o ?? 1) <= 0) return null;
        const a = chairAng(h.pos);
        const L = (h.len ?? 0.78) * r;
        return <g key={h.name} transform={`translate(${cx},${cy}) rotate(${a})`} opacity={h.o ?? 1}>
          <g transform={`translate(0,${(h.off ?? 0) * k})`}>
            <line x1={0} y1={0} x2={L - 18 * k} y2={0} stroke={h.c} strokeWidth={13 * k} strokeLinecap="round" />
            <polygon points={`${L + 8 * k},0 ${L - 30 * k},${-19 * k} ${L - 30 * k},${19 * k}`} fill={h.c} />
          </g>
        </g>;
      })}
      <circle cx={cx} cy={cy} r={30 * k} fill={P.deep} stroke={P.ropeHi} strokeWidth={6 * k} />
      <circle cx={cx} cy={cy} r={9 * k} fill={P.ropeHi} />
      {hands.map(h => {
        if (h.lab === false || (h.o ?? 1) <= 0) return null;
        // the hand's name rides on it, kept upright
        const a = chairAng(h.pos) * Math.PI / 180, d = (h.lr ?? 0.46) * r, ox = -Math.sin(a) * (h.off ?? 0) * k, oy = Math.cos(a) * (h.off ?? 0) * k;
        return <Pill key={h.name} x={cx + Math.cos(a) * d + ox} y={cy + Math.sin(a) * d + oy} c={h.c} s={Math.max(22, 26 * k)} mono solid o={h.o ?? 1}>{h.name}</Pill>;
      })}
      {hub}
      {children}
    </g>;
  };
/** the unwrapped position of a hand stepping through model snapshots at given frames */
export const stepPos = (S: SS, v0: number, list: {f: number; v: number}[], dur = 10) => {
  let v = v0;
  for (const s of list) if (S.f >= s.f) v = lerp(v, s.v, easeIO(clamp01((S.f - s.f) / dur)));
  return v;
};

// ================================================================ the C code pane
const KW = /^(return|if|else|while|for|struct|enum|const|static|void)$/;
const TY = /^(uint8_t|uint16_t|uint32_t|int|char|sCircularBuffer|eError|eErrorBufferFull)$/;
export const paintC = (ln: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let i = 0, k = 0;
  const push = (t: string, c?: string, it?: boolean) => out.push(<span key={k++} style={{color: c, fontStyle: it ? 'italic' : undefined}}>{t}</span>);
  while (i < ln.length) {
    const rest = ln.slice(i);
    let m: RegExpExecArray | null;
    if (rest.startsWith('//')) { push(rest, CODE.com, true); break; }
    if ((m = /^(0x[0-9a-fA-F]+|\d+)\b/.exec(rest))) { push(m[0], CODE.num); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(rest))) {
      const w = m[0], next = ln.slice(i + w.length);
      push(w, KW.test(w) ? CODE.kw : TY.test(w) ? CODE.type : /^\s*\(/.test(next) ? CODE.fn : CODE.text);
      i += w.length; continue;
    }
    push(ln[i], CODE.text); i++;
  }
  return out;
};
export const LH = 1.5;
export type CHL = {at: KK; d?: number; until?: KK; a: number; b?: number; c?: string};
/** Shows a listing verbatim; hl lights lines on cues (the latest lit one wins). */
export const Code: React.FC<{x: number; y: number; w: number; s?: number; code: string; hl?: CHL[]; at?: KK; d?: number}> = ({x, y, w, s: s0 = 30, code, hl = [], at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const p = at !== undefined ? S.sp(at, d) : 1;
  const lines = code.split('\n');
  const s = Math.min(s0, (w - 16) / (0.6 * Math.max(...lines.map(l => l.length)) + 1.8));
  const lh = s * LH;
  const live = hl.filter(h => S.on(h.at, h.d || 0) && !(h.until !== undefined && S.on(h.until)));
  const cur = live[live.length - 1];
  const lp = cur ? S.lin(cur.at, 8, cur.d || 0) : 0;
  return <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: `${s * 0.5}px 0`, borderRadius: 14, background: CODE.bg, border: `2px solid ${CODE.border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.4)', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 26}px)`}}>
    {lines.map((ln, i) => {
      const on = cur && i >= cur.a && i <= (cur.b ?? cur.a);
      const hc = (cur && cur.c) || C.gold;
      return <div key={i} style={{height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: CODE.text, padding: `0 ${s * 0.7}px`, borderLeft: `6px solid ${on ? rgba(hc, lp) : 'transparent'}`, background: on ? rgba(hc, 0.15 * lp) : undefined, opacity: cur && !on ? 1 - 0.35 * lp : 1}}>{paintC(ln || ' ')}</div>;
    })}
  </div>;
};

/** A small bell; ring 0..1 shakes it and sends out arcs. */
export const Bell: React.FC<{x: number; y: number; s?: number; ring?: number; c?: string; o?: number}> = ({x, y, s = 1, ring = 0, c = P.gold, o = 1}) => (
  o <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s}) rotate(${Math.sin(ring * 26) * 16 * (ring > 0 && ring < 1 ? 1 - ring : 0)})`} opacity={o}>
    <path d="M-26,16 Q-20,10 -19,-6 Q-18,-30 0,-32 Q18,-30 19,-6 Q20,10 26,16 Z" fill={c} />
    <circle cx={0} cy={-35} r={5} fill={c} /><circle cx={0} cy={21} r={7} fill={c} />
    {ring > 0 && ring < 1 ? [0, 1].map(i => <g key={i} opacity={1 - ring}>
      <path d={`M${34 + i * 14 + ring * 14},-26 Q${46 + i * 16 + ring * 16},-6 ${34 + i * 14 + ring * 14},14`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${-(34 + i * 14 + ring * 14)},-26 Q${-(46 + i * 16 + ring * 16)},-6 ${-(34 + i * 14 + ring * 14)},14`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
    </g>) : null}
  </g>
);
export {interpolate, CL};
