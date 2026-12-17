// Every Button Bounces: this video's recurring elements (the board, the scope panel with the shared bouncy
// press, the code card, the delay bar) and its pinball-machine world (ball, flipper, targets, lamps, plunger).
// All positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
/** 0 → 1 → 0 over p in 0..1 */
export const bump = (p: number) => Math.sin(clamp01(p) * Math.PI);
export {CL, interpolate};

/** World colour: the pinball hardware (ball, flippers, plunger, posts, tilt bob). */
export const CHROME = '#d5dbe5';
/** The three LEDs' own plastic colours (hardware, not roles). */
export const LED_C = {blue: '#5b9cff', red: '#ff5f5f', yellow: '#ffe25a'};

export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 30, solid, mono, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.25}px ${s * 0.6}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** SVG text. */
export const Tx: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; a?: 'start' | 'middle' | 'end'; o?: number; it?: boolean; children?: React.ReactNode}> = ({x, y, s = 28, c = C.text, w = 600, mono, a = 'middle', o = 1, it, children}) => (
  <text x={x} y={y} fill={c} fontFamily={mono ? MONO : FONT} fontWeight={w} fontSize={s} textAnchor={a} opacity={o} fontStyle={it ? 'italic' : undefined}>{children}</text>
);

/** A path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, len = 4000, dash, o = 1, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} strokeLinejoin="round" />;
};

// ================================================================ the board (recurring 1)
/** An LED, centred on x,y: a dome on two legs. lit 0..1 glows. pale draws it as unlit plastic. */
export const Led: React.FC<{x: number; y: number; c?: string; lit?: number; r?: number; o?: number}> = ({x, y, c = LED_C.red, lit = 0, r = 22, o = 1}) => (
  <g opacity={o}>
    {lit > 0 ? <circle cx={x} cy={y} r={r * 2.4} fill={rgba(c, 0.22 * lit)} /> : null}
    <path d={`M${x - r},${y + r * 0.6} L${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y} L${x + r},${y + r * 0.6} Z`} fill={mix(rgba(c, 0.16), c, lit)} stroke={mix(rgba(c, 0.7), '#ffffff', lit * 0.4)} strokeWidth={3} />
    <rect x={x - r - 5} y={y + r * 0.6} width={2 * r + 10} height={7} rx={2} fill={rgba(C.slate, 0.6)} />
  </g>
);

export const Gnd: React.FC<{x: number; y: number; c?: string; o?: number}> = ({x, y, c = C.copper, o = 1}) => (
  <g opacity={o} stroke={c} strokeWidth={4} strokeLinecap="round">
    <line x1={x - 22} y1={y} x2={x + 22} y2={y} /><line x1={x - 14} y1={y + 9} x2={x + 14} y2={y + 9} /><line x1={x - 6} y1={y + 18} x2={x + 6} y2={y + 18} />
  </g>
);

/** A resistor zigzag from (x1,y) to (x2,y). */
export const Res: React.FC<{x1: number; x2: number; y: number; c?: string; o?: number; dash?: boolean}> = ({x1, x2, y, c = C.copper, o = 1, dash}) => {
  const n = 6, w = (x2 - x1) / n;
  let d = `M${x1},${y}`;
  for (let i = 0; i < n; i++) d += ` L${x1 + w * (i + 0.5)},${y + (i % 2 ? 12 : -12)}`;
  d += ` L${x2},${y}`;
  return <path d={d} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" opacity={o} strokeDasharray={dash ? '6 6' : undefined} />;
};
/** Vertical resistor from (x,y1) to (x,y2). */
export const ResV: React.FC<{x: number; y1: number; y2: number; c?: string; o?: number; dash?: boolean}> = ({x, y1, y2, c = C.copper, o = 1, dash}) => {
  const n = 6, h = (y2 - y1) / n;
  let d = `M${x},${y1}`;
  for (let i = 0; i < n; i++) d += ` L${x + (i % 2 ? 12 : -12)},${y1 + h * (i + 0.5)}`;
  d += ` L${x},${y2}`;
  return <path d={d} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" opacity={o} strokeDasharray={dash ? '6 6' : undefined} />;
};

/** Push button S1, centred on its two contacts at x,y (local width ~110). down 0..1 presses the cap. */
export const PushBtn: React.FC<{x: number; y: number; down?: number; o?: number; label?: boolean; s?: number}> = ({x, y, down = 0, o = 1, label = true, s = 1}) => {
  const dy = down * 16;
  return (
    <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={-40} cy={0} r={7} fill={C.bg} stroke={C.copper} strokeWidth={4} />
      <circle cx={40} cy={0} r={7} fill={C.bg} stroke={C.copper} strokeWidth={4} />
      <line x1={-46} y1={-22 + dy} x2={46} y2={-22 + dy} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={-22 + dy} x2={0} y2={-48 + dy} stroke={C.slate} strokeWidth={5} />
      <rect x={-26} y={-62 + dy} width={52} height={16} rx={6} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} />
      {label ? <text x={0} y={44} fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">S1</text> : null}
    </g>
  );
};

/** The small board: slate chip, IO1_2 → 1 kΩ → LED → ground, IO2_2 → S1 → ground. Local origin top-left, ~640×400.
    show: [chip, led circuit, button circuit] opacities. */
export const BoardPic: React.FC<{x: number; y: number; s?: number; ledLit?: number; down?: number; show?: [number, number, number]; pinGlow?: number; leds?: {c: string; lit: number}[]; o?: number}> =
  ({x, y, s = 1, ledLit = 0, down = 0, show = [1, 1, 1], pinGlow = 0, leds, o = 1}) => {
    const [a, b, c] = show;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        <g opacity={a}>
          <rect x={0} y={40} width={220} height={320} rx={18} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={4} />
          {[90, 150, 250, 310].map(yy => <line key={yy} x1={-22} y1={yy} x2={0} y2={yy} stroke={rgba(C.copper, 0.6)} strokeWidth={6} />)}
          <text x={110} y={210} fill={C.slate} fontFamily={FONT} fontWeight={700} fontSize={26} textAnchor="middle">micro-</text>
          <text x={110} y={242} fill={C.slate} fontFamily={FONT} fontWeight={700} fontSize={26} textAnchor="middle">controller</text>
        </g>
        {leds ? (
          <g opacity={b}>
            {leds.map((l, i) => {
              const yy = 70 + i * 70;
              return (
                <g key={i}>
                  <line x1={220} y1={yy} x2={250} y2={yy} stroke={C.copper} strokeWidth={6} />
                  <path d={`M250,${yy} L330,${yy} L330,${yy + 2}`} fill="none" stroke={C.copper} strokeWidth={4} />
                  <Led x={360} y={yy - 4} c={l.c} lit={l.lit} r={18} />
                  <path d={`M380,${yy} L430,${yy}`} stroke={C.copper} strokeWidth={4} />
                </g>
              );
            })}
            <path d={`M430,70 L430,250`} stroke={C.copper} strokeWidth={4} />
            <Gnd x={430} y={256} />
          </g>
        ) : (
          <g opacity={b}>
            <line x1={220} y1={110} x2={250} y2={110} stroke={C.copper} strokeWidth={6} />
            <text x={232} y={94} fill={C.copper} fontFamily={MONO} fontWeight={700} fontSize={22}>IO1_2</text>
            <line x1={250} y1={110} x2={330} y2={110} stroke={C.copper} strokeWidth={4} />
            <Res x1={330} x2={410} y={110} />
            <text x={370} y={150} fill={C.copper} fontFamily={MONO} fontWeight={500} fontSize={22} textAnchor="middle">1 kΩ</text>
            <line x1={410} y1={110} x2={470} y2={110} stroke={C.copper} strokeWidth={4} />
            <Led x={500} y={104} c={LED_C.red} lit={ledLit} />
            <path d="M530,110 L580,110 L580,170" fill="none" stroke={C.copper} strokeWidth={4} />
            <Gnd x={580} y={176} />
          </g>
        )}
        <g opacity={c}>
          <line x1={220} y1={290} x2={250} y2={290} stroke={mix(C.copper, C.gold, pinGlow)} strokeWidth={6 + pinGlow * 4} />
          {pinGlow > 0 ? <circle cx={236} cy={290} r={26} fill={rgba(C.gold, 0.25 * pinGlow)} /> : null}
          <text x={232} y={330} fill={C.copper} fontFamily={MONO} fontWeight={700} fontSize={22}>IO2_2</text>
          <line x1={250} y1={290} x2={420} y2={290} stroke={C.copper} strokeWidth={4} />
          <PushBtn x={460} y={290} down={down} />
          <path d="M500,290 L580,290 L580,320" fill="none" stroke={C.copper} strokeWidth={4} />
          <Gnd x={580} y={326} />
        </g>
      </g>
    );
  };

// ================================================================ the scope panel (recurring 2)
export const ScopePanel: React.FC<{x: number; y: number; w: number; h: number; o?: number; label?: string; grid?: number}> = ({x, y, w, h, o = 1, label = 'scope', grid = 60}) => {
  const vs: number[] = [], hs: number[] = [];
  for (let gx = x + grid; gx < x + w - 4; gx += grid) vs.push(gx);
  for (let gy = y + grid; gy < y + h - 4; gy += grid) hs.push(gy);
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={18} fill="#0f1217" stroke={C.line} strokeWidth={3} />
      {vs.map(v => <line key={'v' + v} x1={v} y1={y + 3} x2={v} y2={y + h - 3} stroke={rgba('#ffffff', 0.05)} strokeWidth={1.5} />)}
      {hs.map(v => <line key={'h' + v} x1={x + 3} y1={v} x2={x + w - 3} y2={v} stroke={rgba('#ffffff', 0.05)} strokeWidth={1.5} />)}
      {label ? <text x={x + 18} y={y + 34} fill={rgba(C.gold, 0.7)} fontFamily={FONT} fontWeight={700} fontSize={22} letterSpacing={2}>{label.toUpperCase()}</text> : null}
    </g>
  );
};

/** The shared bouncy press (the video's own redraw): transitions in 0..1, starting high.
    Press: 6 falls and 5 rises (rising edges 1–5); release: the release edge and 3 bounces (rising edges 6–9). */
export const BOUNCE: number[] = [
  0.16, 0.185, 0.205, 0.228, 0.246, 0.266, 0.282, 0.298, 0.31, 0.322, 0.332, // press burst (ends low)
  0.66, 0.678, 0.694, 0.708, 0.722, 0.734, 0.746, // release burst (ends high)
];
export const IDEAL: number[] = [0.16, 0.66];
/** Path for a two-level trace with transitions ts (fractions), starting high. */
export const traceD = (x0: number, w: number, yH: number, yL: number, ts: number[]) => {
  let d = `M${x0},${yH}`;
  let hi = true;
  for (const t of ts) {
    const x = x0 + t * w;
    d += ` L${x},${hi ? yH : yL} L${x},${hi ? yL : yH}`;
    hi = !hi;
  }
  d += ` L${x0 + w},${hi ? yH : yL}`;
  return d;
};
export const traceLen = (w: number, yH: number, yL: number, ts: number[]) => w + ts.length * Math.abs(yL - yH);
/** x positions of rising edges (odd transitions) */
export const risesX = (x0: number, w: number, ts: number[]) => ts.filter((_, i) => i % 2 === 1).map(t => x0 + t * w);
/** level (1 high / 0 low) at fraction t */
export const levelAt = (t: number, ts: number[]) => ts.filter(v => v <= t).length % 2 === 0 ? 1 : 0;

// ================================================================ the code card (recurring 3)
export type CL_ = {t: string; g?: string; i?: number};
/** A code card: rounded, mono, a coloured gutter per line (role). lit(i) 0..1 highlights line i; focus dims the rest. */
export const CodeCard: React.FC<{x: number; y: number; w: number; lines: CL_[]; s?: number; title?: React.ReactNode; lit?: (i: number) => number; focus?: number; at?: K; d?: number; out?: K; dim?: K; color?: string; vis?: (i: number) => number; hc?: string}> =
  ({x, y, w, lines, s = 28, title, lit, focus = 0, at = 0, d = 0, out, dim, color = C.blue, vis, hc = C.gold}) => (
    <In at={at} d={d} x={x} y={y} w={w} out={out} dim={dim}>
      <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 18, background: '#11151c', border: `2px solid ${rgba(color, 0.5)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
        {title ? <div style={{fontFamily: FONT, fontSize: s * 0.82, fontWeight: 700, color: C.dim, padding: `${s * 0.36}px ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.line, 0.9)}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
        <div style={{padding: `${s * 0.45}px 0`}}>
          {lines.map((ln, i) => {
            const l = lit ? lit(i) : 0;
            const v = vis ? vis(i) : 1;
            if (v <= 0) return null;
            const g = ln.g || color;
            return (
              <div key={i} style={{display: 'flex', alignItems: 'stretch', opacity: v * (1 - focus * 0.6 * (1 - l)), background: rgba(hc, 0.13 * l)}}>
                <div style={{width: 8, flexShrink: 0, background: rgba(g, 0.55 + 0.45 * l), marginRight: s * 0.7}} />
                <div style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, paddingLeft: (ln.i || 0) * s * 1.2, paddingRight: s * 0.6}}>{ln.t || ' '}</div>
              </div>
            );
          })}
        </div>
      </div>
    </In>
  );

// ================================================================ the delay bar (recurring 4)
/** A gold bar for the blink delay. frac 0..1 of full length. */
export const DelayBar: React.FC<{x: number; y: number; w: number; frac: number; c?: string; o?: number; label?: boolean; h?: number}> = ({x, y, w, frac, c = C.gold, o = 1, label = true, h = 30}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={rgba(C.gold, 0.08)} stroke={rgba(C.gold, 0.35)} strokeWidth={2} />
    <rect x={x} y={y} width={Math.max(h * 0.4, w * frac)} height={h} rx={h / 2} fill={c} />
    {label ? <text x={x} y={y - 14} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={26}>blink delay</text> : null}
  </g>
);

// ================================================================ pinball pieces (flat, chrome, no brand)
export const Ball: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 18, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={rgba(CHROME, 0.85)} stroke="#ffffff" strokeWidth={2} />
    <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.32} fill="#ffffff" opacity={0.85} />
    <circle cx={x + r * 0.2} cy={y + r * 0.25} r={r * 0.55} fill={rgba('#7d8696', 0.35)} />
  </g>
);

/** A flipper, pivot at x,y, length L, angle in degrees (0 = pointing right, positive = clockwise/down). */
export const Flipper: React.FC<{x: number; y: number; L?: number; ang: number; flip?: boolean; o?: number}> = ({x, y, L = 170, ang, flip, o = 1}) => {
  const r1 = 20, r2 = 9;
  const d = `M0,${-r1} L${L},${-r2} A${r2},${r2} 0 0 1 ${L},${r2} L0,${r1} A${r1},${r1} 0 0 1 0,${-r1} Z`;
  return (
    <g opacity={o} transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1) rotate(${ang})`}>
      <path d={d} fill={rgba(CHROME, 0.3)} stroke={CHROME} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={0} r={7} fill={CHROME} />
    </g>
  );
};

/** A round playfield insert / lamp. lit 0..1. */
export const Insert: React.FC<{x: number; y: number; r?: number; c: string; lit?: number; o?: number; pale?: string}> = ({x, y, r = 30, c, lit = 0, o = 1, pale}) => (
  <g opacity={o}>
    {lit > 0 ? <circle cx={x} cy={y} r={r * 1.9} fill={rgba(c, 0.2 * lit)} /> : null}
    <circle cx={x} cy={y} r={r} fill={mix(pale || rgba(c, 0.12), c, lit)} stroke={mix(rgba(c, 0.5), '#ffffff', lit * 0.3)} strokeWidth={3} />
    <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.25} fill="#ffffff" opacity={0.15 + 0.35 * lit} />
  </g>
);

/** A drop target: a rectangular face standing up from a slot; down 0..1 sinks it. */
export const DropTarget: React.FC<{x: number; y: number; w?: number; h?: number; down?: number; c?: string; flash?: number}> = ({x, y, w = 90, h = 110, down = 0, c = C.lilac, flash = 0}) => {
  const hh = h * (1 - down);
  return (
    <g>
      <rect x={x - w / 2 - 8} y={y - 6} width={w + 16} height={12} rx={5} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2} />
      {hh > 1 ? <rect x={x - w / 2} y={y - hh} width={w} height={hh} rx={8} fill={mix(rgba(c, 0.3), C.gold, flash)} stroke={mix(c, C.gold, flash)} strokeWidth={4} /> : null}
      {hh > 20 ? <rect x={x - w / 2 + 12} y={y - hh + 14} width={w - 24} height={10} rx={4} fill={rgba('#ffffff', 0.18)} /> : null}
    </g>
  );
};
