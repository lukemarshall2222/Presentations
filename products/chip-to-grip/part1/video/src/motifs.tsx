// Sense, Decide, Act: this video's recurring elements and its household world.
// The Loop (amber read, blue decide with a memory strip and a clock, lilac act, a return arrow and a token),
// the chip (a small blue chip with pins), the two-link arm (lilac links, teal joint rings), and the flat
// household pieces later slides call back: the washing machine and its programme dial, the microwave,
// the rover. Everything is in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export const smooth = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
export {CL, interpolate};

/** Role colours (the outline's palette mapped onto the kit's). */
export const R = {
  read: C.amber, decide: C.blue, act: C.violet, geo: C.teal, bad: C.red, ok: C.green,
  paper: '#c9ced6', slate: C.slate, gold: '#e8c35a', ink: C.text, dim: C.dim, hair: '#343a46',
};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: 'nowrap'});

/** Absolutely placed text that fades in on a key (and out on another). */
export const Tx: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; s?: number; w?: number; c?: string; mono?: boolean; center?: boolean; right?: boolean; o?: number; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, at = 0, d = 0, out, s = 32, w = 600, c = C.text, mono, center, right, o = 1, width, style, children}) => {
    const S = useS();
    if (!S.on(at, d)) return null;
    const a = S.lin(at, 10, d) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
    if (a <= 0) return null;
    const ww = width ?? (center || right ? 1200 : undefined);
    const left = center ? x - (ww as number) / 2 : right ? x - (ww as number) : x;
    return <div style={{position: 'absolute', left, top: y, width: ww, textAlign: center ? 'center' : right ? 'right' : 'left', opacity: a, ...txt(s, w, c, mono), ...style}}>{children}</div>;
  };

/** A caption, italic, on a key. */
export const Cap: React.FC<{at: K; d?: number; y?: number; x?: number; w?: number; c?: string; s?: number; out?: K; left?: boolean; children?: React.ReactNode}> = ({at, d = 0, y = 930, x = 100, w = 1720, c = C.text, s = 36, out, left, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} from="fade" out={out}>
    <div style={{textAlign: left ? 'left' : 'center', fontFamily: FONT, fontSize: s, fontStyle: 'italic', fontWeight: 600, color: c, lineHeight: 1.25}}>{children}</div>
  </In>
);

/** The illustration / for example labels, stacked at the top right (right edge x 1820). */
export const Notes: React.FC<{items: {t: string; at?: K; out?: K}[]; y?: number}> = ({items, y = 54}) => {
  const S = useS();
  const vis = items.filter(it => S.on(it.at ?? 0) && !(it.out !== undefined && S.lin(it.out, 10) >= 1));
  return (
    <div style={{position: 'absolute', right: 100, top: y, display: 'flex', gap: 12}}>
      {vis.map((it, i) => (
        <div key={it.t + i} style={{opacity: S.lin(it.at ?? 0, 12) * (it.out === undefined ? 1 : 1 - S.lin(it.out, 10)), fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{it.t}</div>
      ))}
    </div>
  );
};

/** A small pill tag (HTML), centred on x. */
export const Pill: React.FC<{x: number; y: number; at?: K; d?: number; out?: K; c?: string; s?: number; o?: number; solid?: boolean; mono?: boolean; children?: React.ReactNode}> = ({x, y, at = 0, d = 0, out, c = C.blue, s = 30, o = 1, solid, mono, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  const a = Math.min(1, p * 1.6) * (out === undefined ? 1 : 1 - S.lin(out, 10)) * o;
  return (
    <div style={{position: 'absolute', left: x - 600, top: y, width: 1200, display: 'flex', justifyContent: 'center', opacity: a, transform: `translateY(${(1 - p) * 18}px)`}}>
      <span style={{padding: `${s * 0.24}px ${s * 0.6}px`, borderRadius: 999, fontSize: s, fontWeight: 700, fontFamily: mono ? MONO : FONT, color: solid ? C.bg : c, background: solid ? c : rgba(c, 0.14), border: `2px solid ${rgba(c, 0.75)}`, whiteSpace: 'nowrap', lineHeight: 1.15}}>{children}</span>
    </div>
  );
};

// ---------------------------------------------------------------- marks
export const Tick: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 30, o = 1, c = C.green}) => (
  <path d={`M${x - s * 0.5},${y} l${s * 0.35},${s * 0.38} l${s * 0.65},${-s * 0.75}`} fill="none" stroke={c} strokeWidth={s * 0.2} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);
export const Cross: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 30, o = 1, c = C.red}) => (
  <g opacity={o} stroke={c} strokeWidth={s * 0.2} strokeLinecap="round">
    <line x1={x - s / 2} y1={y - s / 2} x2={x + s / 2} y2={y + s / 2} /><line x1={x + s / 2} y1={y - s / 2} x2={x - s / 2} y2={y + s / 2} />
  </g>
);

// ---------------------------------------------------------------- the chip (recurring 2)
/** The chip, centred on (x, y): a blue body with pins. pins: per side; lit 0..1 brightens it. */
export const ChipG: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; lit?: number; pins?: number; label?: string; ls?: number; sides?: 'lr' | 'all'; c?: string}> =
  ({x, y, w = 90, h = 70, o = 1, lit = 0, pins = 4, label, ls, sides = 'all', c = C.blue}) => {
    const pl = Math.max(8, w * 0.12);
    const pinsV = Array.from({length: pins}, (_, i) => y - h / 2 + (h * (i + 0.5)) / pins);
    const pinsH = Array.from({length: pins}, (_, i) => x - w / 2 + (w * (i + 0.5)) / pins);
    const pw = Math.max(2.5, w * 0.035);
    return (
      <g opacity={o}>
        {lit > 0 ? <rect x={x - w / 2 - 14} y={y - h / 2 - 14} width={w + 28} height={h + 28} rx={18} fill={rgba(c, 0.25 * lit)} /> : null}
        {pinsV.map((py, i) => <g key={'v' + i}><line x1={x - w / 2 - pl} y1={py} x2={x - w / 2} y2={py} stroke={R.paper} strokeWidth={pw} /><line x1={x + w / 2} y1={py} x2={x + w / 2 + pl} y2={py} stroke={R.paper} strokeWidth={pw} /></g>)}
        {sides === 'all' ? pinsH.map((px, i) => <g key={'h' + i}><line x1={px} y1={y - h / 2 - pl} x2={px} y2={y - h / 2} stroke={R.paper} strokeWidth={pw} /><line x1={px} y1={y + h / 2} x2={px} y2={y + h / 2 + pl} stroke={R.paper} strokeWidth={pw} /></g>) : null}
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(10, w * 0.1)} fill={mix('#1d2f4d', '#2c4f86', lit)} stroke={c} strokeWidth={Math.max(2, w * 0.04)} />
        <circle cx={x - w / 2 + w * 0.16} cy={y - h / 2 + h * 0.2} r={Math.max(2, w * 0.045)} fill={rgba(c, 0.8)} />
        {label ? <text x={x} y={y + (ls ?? w * 0.22) * 0.36} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={ls ?? w * 0.22}>{label}</text> : null}
      </g>
    );
  };

// ---------------------------------------------------------------- the Loop (recurring 1)
/** Loop geometry for a centre and a scale: box centres and sizes (frame coordinates). */
export const loopGeo = (cx: number, cy: number, k = 1, dwx = 1) => {
  const bw = 290 * k, bh = 130 * k, dw = 330 * k * dwx, dh = 150 * k;
  const r = {x: cx - 390 * k, y: cy + 80 * k}, d = {x: cx, y: cy - 100 * k}, a = {x: cx + 390 * k, y: cy + 80 * k};
  const clock = {x: cx, y: cy + 70 * k, r: 30 * k};
  const ctrl = {x: cx, y: cy + 380 * k}; // the return curve's control point
  return {r, d, a, bw, bh, dw, dh, clock, ctrl, k};
};
type LG = ReturnType<typeof loopGeo>;
const qpt = (p0: {x: number; y: number}, c: {x: number; y: number}, p1: {x: number; y: number}, t: number) => ({
  x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * c.x + t * t * p1.x, y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * c.y + t * t * p1.y,
});
/** A point on the token's lap, u in laps (fractional part used): read → decide → act → back to read. */
export const loopTok = (g: LG, u: number) => {
  const t = ((u % 1) + 1) % 1;
  if (t < 1 / 3) { const s = t * 3; return {x: lerp(g.r.x, g.d.x, s), y: lerp(g.r.y, g.d.y, s)}; }
  if (t < 2 / 3) { const s = (t - 1 / 3) * 3; return {x: lerp(g.d.x, g.a.x, s), y: lerp(g.d.y, g.a.y, s)}; }
  const s = (t - 2 / 3) * 3;
  return qpt({x: g.a.x, y: g.a.y + g.bh / 2}, g.ctrl, {x: g.r.x, y: g.r.y + g.bh / 2}, s);
};
/** The lap as one closed path (for the blurred ring). */
export const loopRingPath = (g: LG) => `M${g.r.x},${g.r.y} L${g.d.x},${g.d.y} L${g.a.x},${g.a.y} L${g.a.x},${g.a.y + g.bh / 2} Q${g.ctrl.x},${g.ctrl.y} ${g.r.x},${g.r.y + g.bh / 2} Z`;

export type LoopProps = {
  cx: number; cy: number; k?: number; o?: number;
  /** box opacity/draw-in 0..1 for each of read, decide, act */
  show?: [number, number, number];
  /** how lit each box is 0..1 */
  lit?: [number, number, number];
  labels?: [React.ReactNode, React.ReactNode, React.ReactNode];
  ls?: number;
  /** arrows read→decide, decide→act drawn 0..1, and the return arrow 0..1 */
  fwd?: [number, number]; ret?: number; retPulse?: number;
  /** token position in laps, or null */
  tok?: number | null; clock?: boolean; clockTick?: number; mem?: boolean;
  power?: number; powerLines?: number; inner?: React.ReactNode; dwx?: number;
};
/** The Loop, drawn in SVG (wrap it in <Svg>). */
export const Loop: React.FC<LoopProps> = ({cx, cy, k = 1, o = 1, show = [1, 1, 1], lit = [0, 0, 0], labels = ['read', 'decide', 'act'], ls, fwd = [1, 1], ret = 1, retPulse = 0, tok = null, clock = true, clockTick = 0, mem = true, power = 0, powerLines = 0, inner, dwx = 1}) => {
  const g = loopGeo(cx, cy, k, dwx);
  const cols = [R.read, R.decide, R.act];
  const boxes = [g.r, g.d, g.a];
  const fs = ls ?? 40 * k;
  const edge = (p: {x: number; y: number}, q: {x: number; y: number}, w: number, h: number) => {
    // point on the box border of p towards q
    const dx = q.x - p.x, dy = q.y - p.y; const s = Math.min((w / 2 + 8 * k) / Math.abs(dx || 1e-6), (h / 2 + 8 * k) / Math.abs(dy || 1e-6));
    return {x: p.x + dx * s, y: p.y + dy * s};
  };
  const arr = (p: any, q: any, pw: number, ph: number, qw: number, qh: number, prog: number, c: string) => {
    if (prog <= 0) return null;
    const a = edge(p, q, pw, ph), b = edge(q, p, qw, qh);
    const e = {x: lerp(a.x, b.x, prog), y: lerp(a.y, b.y, prog)};
    const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    return <g><line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke={c} strokeWidth={5 * k} strokeLinecap="round" />{prog > 0.9 ? <polygon points={`0,0 ${-20 * k},${-10 * k} ${-20 * k},${10 * k}`} fill={c} transform={`translate(${b.x},${b.y}) rotate(${ang})`} /> : null}</g>;
  };
  // the return curve, from under act to under read
  const r0 = {x: g.a.x, y: g.a.y + g.bh / 2 + 8 * k}, r1 = {x: g.r.x, y: g.r.y + g.bh / 2 + 8 * k};
  const retPts = Array.from({length: 41}, (_, i) => qpt(r0, g.ctrl, r1, (i / 40) * ret));
  const retEnd = qpt(r0, g.ctrl, r1, 1), retPre = qpt(r0, g.ctrl, r1, 0.97);
  const retAng = Math.atan2(retEnd.y - retPre.y, retEnd.x - retPre.x) * 180 / Math.PI;
  const tp = tok === null ? null : loopTok(g, tok);
  return (
    <g opacity={o}>
      {power > 0 ? (
        <g opacity={clamp01(power * 1.5)}>
          <rect x={g.r.x - g.bw / 2} y={cy + 300 * k} width={(g.a.x + g.bw / 2 - (g.r.x - g.bw / 2)) * clamp01(power)} height={64 * k} rx={14 * k} fill={rgba(R.slate, 0.22)} stroke={R.slate} strokeWidth={3 * k} />
          {power > 0.6 ? <text x={cx} y={cy + 343 * k} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={32 * k}>power supply</text> : null}
          {powerLines > 0 ? boxes.map((b, i) => {
            const y0 = cy + 300 * k, y1 = b.y + (i === 1 ? g.dh : g.bh) / 2 + 6 * k;
            const xx = i === 1 ? b.x + 120 * k : b.x;
            return <line key={i} x1={xx} y1={y0} x2={xx} y2={lerp(y0, y1, clamp01(powerLines))} stroke={R.slate} strokeWidth={4 * k} strokeDasharray={`${10 * k} ${8 * k}`} />;
          }) : null}
        </g>
      ) : null}
      {arr(g.r, g.d, g.bw, g.bh, g.dw, g.dh, fwd[0], rgba(C.text, 0.75))}
      {arr(g.d, g.a, g.dw, g.dh, g.bw, g.bh, fwd[1], rgba(C.text, 0.75))}
      {ret > 0 ? (
        <g>
          <polyline points={retPts.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={mix(rgba(C.text, 0.75), C.green, retPulse)} strokeWidth={(5 + 4 * retPulse) * k} strokeLinecap="round" />
          {ret > 0.95 ? <polygon points={`0,0 ${-20 * k},${-10 * k} ${-20 * k},${10 * k}`} fill={mix(rgba(C.text, 0.75), C.green, retPulse)} transform={`translate(${retEnd.x},${retEnd.y}) rotate(${retAng})`} /> : null}
        </g>
      ) : null}
      {clock ? (
        <g>
          <circle cx={g.clock.x} cy={g.clock.y} r={g.clock.r} fill={C.panel} stroke={R.dim} strokeWidth={3 * k} />
          <line x1={g.clock.x} y1={g.clock.y} x2={g.clock.x + Math.sin(clockTick * Math.PI / 6) * g.clock.r * 0.75} y2={g.clock.y - Math.cos(clockTick * Math.PI / 6) * g.clock.r * 0.75} stroke={C.text} strokeWidth={3.5 * k} strokeLinecap="round" />
          <circle cx={g.clock.x} cy={g.clock.y} r={4 * k} fill={C.text} />
        </g>
      ) : null}
      {boxes.map((b, i) => {
        const w = i === 1 ? g.dw : g.bw, h = i === 1 ? g.dh : g.bh;
        const s = show[i];
        if (s <= 0) return null;
        const L = lit[i];
        return (
          <g key={i} opacity={clamp01(s * 1.4)} transform={`translate(${b.x},${b.y}) scale(${0.85 + 0.15 * clamp01(s)})`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20 * k} fill={C.bg} />
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20 * k} fill={rgba(cols[i], 0.08 + 0.22 * L)} stroke={rgba(cols[i], 0.35 + 0.65 * L)} strokeWidth={(3 + 2 * L) * k} />
            {i === 1 && mem ? <rect x={-w / 2 + 18 * k} y={h / 2 - 22 * k} width={w - 36 * k} height={9 * k} rx={4 * k} fill={rgba(R.decide, 0.3 + 0.4 * L)} /> : null}
            {labels[i] !== null && labels[i] !== undefined ? <text x={0} y={fs * 0.35 - (i === 1 && mem ? 6 * k : 0)} textAnchor="middle" fill={mix(R.dim, C.text, 0.4 + 0.6 * L)} fontFamily={FONT} fontWeight={800} fontSize={fs}>{labels[i]}</text> : null}
          </g>
        );
      })}
      {inner}
      {tp ? <circle cx={tp.x} cy={tp.y} r={14 * k} fill={C.text} stroke={C.bg} strokeWidth={3 * k} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- the two-link arm (recurring 3)
const rad = (d: number) => d * Math.PI / 180;
/** Joint positions: angles in degrees, t1 from the +x axis (up is positive), t2 relative to link 1. */
export const armPts = (bx: number, by: number, L1: number, L2: number, t1: number, t2: number) => {
  const j = {x: bx + L1 * Math.cos(rad(t1)), y: by - L1 * Math.sin(rad(t1))};
  const t = {x: j.x + L2 * Math.cos(rad(t1 + t2)), y: j.y - L2 * Math.sin(rad(t1 + t2))};
  return {b: {x: bx, y: by}, j, t, a: t1 + t2};
};
export const Arm: React.FC<{bx: number; by: number; L1?: number; L2?: number; t1: number; t2: number; c?: string; o?: number; k?: number; wire?: number; rings?: number; base?: boolean; dashed?: boolean; tool?: React.ReactNode; glow1?: number; glow2?: number}> =
  ({bx, by, L1 = 280, L2 = 210, t1, t2, c = R.act, o = 1, k = 1, wire = 0, rings = 1, base = true, dashed, tool, glow1 = 0, glow2 = 0}) => {
    const p = armPts(bx, by, L1, L2, t1, t2);
    const W1 = lerp(34, 6, wire) * k, W2 = lerp(26, 5, wire) * k;
    const lc = wire > 0.5 ? R.geo : c;
    const link = (a: any, b: any, w: number, g: number) => (
      <g>
        {g > 0 ? <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={rgba(lc, 0.35 * g)} strokeWidth={w + 26 * k} strokeLinecap="round" /> : null}
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={dashed ? 'none' : rgba(lc, lerp(0.85, 1, wire))} strokeWidth={w} strokeLinecap="round" />
        {dashed ? <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={lc} strokeWidth={4 * k} strokeDasharray={`${12 * k} ${10 * k}`} strokeLinecap="round" /> : null}
        {!dashed && wire < 0.5 ? <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={rgba('#000', 0.25)} strokeWidth={w * 0.3} strokeLinecap="round" /> : null}
      </g>
    );
    return (
      <g opacity={o}>
        {base ? <path d={`M${bx - 70 * k},${by + 34 * k} L${bx - 44 * k},${by - 6 * k} L${bx + 44 * k},${by - 6 * k} L${bx + 70 * k},${by + 34 * k} Z`} fill={rgba(R.slate, 0.25)} stroke={R.slate} strokeWidth={3 * k} /> : null}
        {link(p.b, p.j, W1, glow1)}
        {link(p.j, p.t, W2, glow2)}
        {tool ? <g transform={`translate(${p.t.x},${p.t.y}) rotate(${-p.a})`}>{tool}</g> : null}
        {rings > 0 ? (
          <g opacity={rings}>
            <circle cx={p.b.x} cy={p.b.y} r={22 * k} fill={C.bg} stroke={R.geo} strokeWidth={6 * k} />
            <circle cx={p.j.x} cy={p.j.y} r={19 * k} fill={C.bg} stroke={R.geo} strokeWidth={6 * k} />
          </g>
        ) : (
          <g><circle cx={p.b.x} cy={p.b.y} r={10 * k} fill={lc} /><circle cx={p.j.x} cy={p.j.y} r={9 * k} fill={lc} /></g>
        )}
        <circle cx={p.t.x} cy={p.t.y} r={8 * k} fill={lc} />
      </g>
    );
  };

// ---------------------------------------------------------------- household
/** A flat washing machine (local 0..300 × 0..360), placed at (x, y) with scale k. */
export const Washer: React.FC<{x: number; y: number; k?: number; o?: number; drum?: number; c?: string; door?: boolean; children?: React.ReactNode}> = ({x, y, k = 1, o = 1, drum = 0, c = R.paper, door = true, children}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    <rect x={0} y={0} width={300} height={360} rx={20} fill={rgba(c, 0.08)} stroke={c} strokeWidth={4} />
    <line x1={0} y1={70} x2={300} y2={70} stroke={c} strokeWidth={3} />
    <rect x={22} y={20} width={120} height={32} rx={6} fill={rgba(c, 0.12)} stroke={c} strokeWidth={2.5} />
    <circle cx={250} cy={36} r={20} fill="none" stroke={c} strokeWidth={3} />
    <line x1={250} y1={36} x2={250} y2={20} stroke={c} strokeWidth={3} />
    {door ? (
      <g>
        <circle cx={150} cy={190} r={92} fill={rgba(c, 0.06)} stroke={c} strokeWidth={4} />
        <circle cx={150} cy={190} r={70} fill="none" stroke={rgba(c, 0.7)} strokeWidth={3} />
        <g transform={`rotate(${drum} 150 190)`}>
          {[0, 120, 240].map(a => <line key={a} x1={150} y1={190} x2={150 + 60 * Math.cos(rad(a))} y2={190 + 60 * Math.sin(rad(a))} stroke={rgba(c, 0.6)} strokeWidth={4} strokeLinecap="round" />)}
        </g>
      </g>
    ) : null}
    {children}
  </g>
);

/** A programme dial (frame coordinates), with n stops on its upper arc; stop is fractional while it clicks. */
export const Dial: React.FC<{x: number; y: number; r?: number; stop: number; n?: number; o?: number; c?: string; lit?: number}> = ({x, y, r = 120, stop, n = 3, o = 1, c = R.paper, lit = 0}) => {
  const angOf = (i: number) => -150 + (i * 120) / Math.max(1, n - 1) - 0; // degrees from up, clockwise: -60, 0, 60 for 3 stops
  const a = (i: number) => -60 + i * 60;
  void angOf;
  const pa = a(stop);
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r + 34} fill="none" stroke={rgba(c, 0.25)} strokeWidth={2} />
      {Array.from({length: n}, (_, i) => {
        const aa = rad(a(i) - 90);
        const on = Math.abs(stop - i) < 0.5;
        return (
          <g key={i}>
            <circle cx={x + (r + 34) * Math.cos(aa)} cy={y + (r + 34) * Math.sin(aa)} r={24} fill={on ? R.decide : C.panel} stroke={on ? R.decide : c} strokeWidth={3} />
            <text x={x + (r + 34) * Math.cos(aa)} y={y + (r + 34) * Math.sin(aa) + 9} textAnchor="middle" fill={on ? C.bg : C.text} fontFamily={MONO} fontWeight={700} fontSize={26}>{i + 1}</text>
          </g>
        );
      })}
      <circle cx={x} cy={y} r={r} fill={mix(C.panel, '#22324d', lit)} stroke={c} strokeWidth={5} />
      <circle cx={x} cy={y} r={r * 0.72} fill="none" stroke={rgba(c, 0.4)} strokeWidth={3} />
      <g transform={`rotate(${pa} ${x} ${y})`}>
        <rect x={x - 14} y={y - r + 6} width={28} height={r * 0.9} rx={14} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
        <circle cx={x} cy={y - r + 26} r={8} fill={R.decide} />
      </g>
    </g>
  );
};

/** A flat microwave (local 0..440 × 0..260). heat 0..1 lights the interior lilac. disp: the display text. */
export const Microwave: React.FC<{x: number; y: number; k?: number; o?: number; heat?: number; disp?: string; dispC?: string; dispO?: number; c?: string; keys?: number}> = ({x, y, k = 1, o = 1, heat = 0, disp = '', dispC = C.green, dispO = 1, c = R.paper, keys = 0}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    <rect x={0} y={0} width={440} height={260} rx={18} fill={rgba(c, 0.08)} stroke={c} strokeWidth={4} />
    <rect x={24} y={26} width={280} height={208} rx={12} fill={heat > 0 ? rgba(R.act, 0.12 + 0.35 * heat) : rgba('#000', 0.3)} stroke={c} strokeWidth={3} />
    {heat > 0 ? [0, 1, 2].map(i => <path key={i} d={`M${90 + i * 70},200 q-14,-28 0,-56 q14,-28 0,-56`} fill="none" stroke={rgba(R.act, 0.8 * heat)} strokeWidth={4} strokeLinecap="round" />) : null}
    <line x1={322} y1={24} x2={322} y2={236} stroke={rgba(c, 0.6)} strokeWidth={2} />
    <rect x={338} y={30} width={86} height={40} rx={6} fill="#0b0d10" stroke={c} strokeWidth={2} />
    <text x={381} y={60} textAnchor="middle" fill={dispC} opacity={dispO} fontFamily={MONO} fontWeight={700} fontSize={26}>{disp}</text>
    {Array.from({length: 9}, (_, i) => (
      <rect key={i} x={344 + (i % 3) * 26} y={92 + Math.floor(i / 3) * 26} width={20} height={18} rx={4} fill={keys > 0 && i === 4 ? rgba(R.read, 0.9 * keys) : rgba(c, 0.18)} stroke={rgba(c, 0.8)} strokeWidth={1.5} />
    ))}
    <rect x={344} y={176} width={72} height={36} rx={8} fill={rgba(c, 0.18)} stroke={rgba(c, 0.8)} strokeWidth={2} />
  </g>
);

/** A flat rover (local, centred on 0,0, about 260 × 150), with optional marks on its deck. */
export const Rover: React.FC<{x: number; y: number; k?: number; o?: number; c?: string; wheel?: number; marks?: number}> = ({x, y, k = 1, o = 1, c = R.paper, wheel = 0, marks = 0}) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
    <rect x={-120} y={-50} width={240} height={70} rx={16} fill={rgba(c, 0.1)} stroke={c} strokeWidth={4} />
    <line x1={60} y1={-50} x2={80} y2={-100} stroke={c} strokeWidth={4} />
    <circle cx={84} cy={-108} r={10} fill="none" stroke={c} strokeWidth={4} />
    {[-80, 0, 80].map(wx => (
      <g key={wx} transform={`rotate(${wheel} ${wx} 40)`}>
        <circle cx={wx} cy={40} r={28} fill={C.bg} stroke={c} strokeWidth={4} />
        <line x1={wx - 20} y1={40} x2={wx + 20} y2={40} stroke={c} strokeWidth={3} />
      </g>
    ))}
    {marks > 0 ? (
      <g opacity={marks}>
        {/* no cable */}
        <g transform="translate(-88,-16)"><line x1={-12} y1={0} x2={10} y2={0} stroke={C.text} strokeWidth={3} /><line x1={-14} y1={-12} x2={12} y2={12} stroke={C.red} strokeWidth={3} /></g>
        {/* stopwatch */}
        <g transform="translate(-30,-16)"><circle r={13} fill="none" stroke={C.text} strokeWidth={3} /><line x1={0} y1={0} x2={0} y2={-8} stroke={C.text} strokeWidth={3} /><line x1={0} y1={-13} x2={0} y2={-18} stroke={C.text} strokeWidth={3} /></g>
        {/* antenna */}
        <g transform="translate(28,-16)"><line x1={0} y1={12} x2={0} y2={-10} stroke={C.text} strokeWidth={3} /><path d="M-10,-14 q10,-10 20,0" fill="none" stroke={C.text} strokeWidth={3} /></g>
        {/* battery */}
        <g transform="translate(-6,0)"><rect x={76} y={-28} width={30} height={20} rx={3} fill="none" stroke={C.text} strokeWidth={3} /><rect x={106} y={-22} width={4} height={8} fill={C.text} /><rect x={80} y={-24} width={18} height={12} fill={C.green} /></g>
      </g>
    ) : null}
  </g>
);

/** Paints one line of C: keywords blue, numbers amber, the rest ink. */
export const cPaint = (line: string) => {
  const parts: React.ReactNode[] = [];
  const re = /\b(while|if|else|for|return|int|void)\b|\b\d+(\.\d+)?\b/g;
  let last = 0; let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    parts.push(line.slice(last, m.index));
    parts.push(<span key={m.index} style={{color: m[1] ? C.blue : C.amber, fontWeight: m[1] ? 700 : 500}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  parts.push(line.slice(last));
  return parts;
};
/** A bit (0 or 1) standing for character i of line l: deterministic, for the "machine code" illustration. */
export const bitOf = (l: number, i: number) => ((l * 7 + i * 13 + ((i * i) % 5)) % 3 === 0 ? '1' : '0');
