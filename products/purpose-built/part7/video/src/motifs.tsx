// Flip One Bit: this video's recurring elements (the stop row, the board, the code card, the scope panel)
// and its pipe-organ world (jambs of stop knobs, pipes, pistons, sliders, tablets, the façade).
// Flat, thin-outlined drawings. Positions are in the 1920×1080 frame unless a component says "local".
import React from 'react';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, CL, interpolate} from './kit';
type K = string | number;

/** The organ world's two colours, for metaphor only: case wood and pipe metal. */
export const WOOD = '#a47c5b';
export const PIPE = '#c9ced6';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: string, b: string, t: number) => interpolateColors(clamp01(t), [0, 1], [a, b]);
export {CL, interpolate};

/** Inline text style. */
export const txt = (s: number, w = 600, c: string = C.text, mono = false): React.CSSProperties => ({fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.22, whiteSpace: 'nowrap'});

/** A placed text label that springs in on a key. */
export const Lb: React.FC<{at: K; d?: number; x: number; y: number; w?: number; s?: number; c?: string; wt?: number; center?: boolean; right?: boolean; from?: any; out?: K; dim?: K; it?: boolean; wrap?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({at, d = 0, x, y, w, s = 32, c = C.text, wt = 700, center, right, from = 'up', out, dim, it, wrap, mono, style, children}) => (
    <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
      <div style={{...txt(s, wt, c, mono), whiteSpace: wrap ? 'normal' : 'nowrap', textAlign: center ? 'center' : right ? 'right' : 'left', fontStyle: it ? 'italic' : 'normal', ...style}}>{children}</div>
    </In>
  );

/** A rounded tag as a plain element, for use inside placed blocks. */
export const Pill: React.FC<{c?: string; s?: number; solid?: boolean; mono?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({c = C.teal, s = 30, solid, mono, style, children}) => (
  <span style={{display: 'inline-block', padding: `${s * 0.22}px ${s * 0.55}px`, borderRadius: 12, ...txt(s, 700, solid ? C.bg : c, mono), background: solid ? c : rgba(c, 0.13), border: `2.5px solid ${rgba(c, 0.75)}`, ...style}}>{children}</span>
);

/** Inline mono, in a colour. */
export const mo = (t: React.ReactNode, c: string = C.lilac) => <span style={{fontFamily: MONO, color: c}}>{t}</span>;
/** Pass and fail marks: always the mark with the colour. */
export const Ok: React.FC<{s?: number}> = ({s = 34}) => <span style={{...txt(s, 800, C.green)}}>✓</span>;
export const No: React.FC<{s?: number}> = ({s = 34}) => <span style={{...txt(s, 800, C.red)}}>✗</span>;

/** A dashed or solid SVG path that draws itself from 0..1. */
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; len?: number; dash?: string; o?: number; fill?: string; cap?: 'round' | 'butt'}> = ({d, p, c = C.text, w = 4, len = 3000, dash, o = 1, fill = 'none', cap = 'round'}) => {
  if (p <= 0) return null;
  if (dash) return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} opacity={o * clamp01(p * 3)} strokeLinecap={cap} />;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - clamp01(p))} opacity={o} strokeLinecap={cap} strokeLinejoin="round" />;
};

/** Fade-in opacity for an element that appears on a key (0 before it). */
export const useFade = () => {
  const S = useS();
  return (k: K, dur = 10, d = 0) => S.lin(k, dur, d);
};

// ---------------------------------------------------------------- the stop row (recurring 1)
/** Left edge of bit i's cell in a row of n cells starting at x (bit 0 at the right). ng is the extra gap between nibbles. */
export const cellL = (x: number, n: number, cs: number, gap: number, ng: number, i: number) => {
  const j = n - 1 - i;
  return x + j * (cs + gap) + Math.floor(j / 4) * ng;
};
export const rowW = (n: number, cs: number, gap: number, ng: number) => n * cs + (n - 1) * gap + (Math.ceil(n / 4) - 1) * ng;

/** One stop knob seen from the front, in a lilac cell: drawn out (p = 1, filled, standing proud with a shaft
    shadow) is a 1, pushed home (p = 0, outline only) is a 0. Local SVG, centred on cx, cy. */
export const KnobCell: React.FC<{cx: number; cy: number; cs: number; p: number; c?: string; o?: number; lit?: number; face?: string}> = ({cx, cy, cs, p, c = C.lilac, o = 1, lit = 0, face}) => {
  const r = cs * 0.31;
  const lift = clamp01(p);
  return (
    <g opacity={o}>
      <rect x={cx - cs / 2} y={cy - cs / 2} width={cs} height={cs} rx={cs * 0.16} fill={lit > 0 ? mix(C.panel, rgba(C.gold, 0.35), lit) : C.panel} stroke={rgba(c, 0.85)} strokeWidth={3} />
      {lift > 0.02 ? <ellipse cx={cx + 5 * lift} cy={cy + 7 * lift} rx={r} ry={r * 0.92} fill="rgba(0,0,0,0.55)" /> : null}
      <circle cx={cx - 3 * lift} cy={cy - 5 * lift} r={r * (1 + 0.1 * lift)} fill={face ? face : mix(C.bg, c, lift)} stroke={c} strokeWidth={3.5} />
      {lift > 0.02 ? <circle cx={cx - 3 * lift - r * 0.3} cy={cy - 5 * lift - r * 0.3} r={r * 0.22} fill={rgba('#ffffff', 0.35 * lift)} /> : null}
    </g>
  );
};

export type RowProps = {
  x: number; y: number; n?: number; cs?: number; gap?: number; ng?: number;
  /** drawn amount of bit i, 0..1 */
  d: (i: number) => number;
  col?: (i: number) => string; o?: number;
  /** opacity of each cell (to grey cells out) */
  co?: (i: number) => number;
  lit?: (i: number) => number;
  /** show "bit i" under each cell, with this opacity per bit */
  lab?: (i: number) => number; labS?: number; labWord?: boolean;
  hex?: React.ReactNode; hexO?: number; hexC?: string; hexS?: number;
};
/** The register row: n knob cells, bit 0 at the right, an optional hex chip at the right end. Absolutely placed (top-left at x, y). */
export const StopRow: React.FC<RowProps> = ({x, y, n = 8, cs = 96, gap = 14, ng = 26, d, col, o = 1, co, lit, lab, labS = 24, labWord = true, hex, hexO = 1, hexC = C.lilac, hexS}) => {
  const W = rowW(n, cs, gap, ng);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: cs, opacity: o}}>
      <svg width={W + 20} height={cs + 20} style={{position: 'absolute', left: -10, top: -10, overflow: 'visible'}}>
        {Array.from({length: n}, (_, i) => {
          const l = cellL(10, n, cs, gap, ng, i);
          return <KnobCell key={i} cx={l + cs / 2} cy={10 + cs / 2} cs={cs} p={d(i)} c={col ? col(i) : C.lilac} o={co ? co(i) : 1} lit={lit ? lit(i) : 0} />;
        })}
      </svg>
      {lab ? Array.from({length: n}, (_, i) => {
        const lo = lab(i);
        if (lo <= 0) return null;
        return <div key={i} style={{position: 'absolute', left: cellL(0, n, cs, gap, ng, i) - 20, width: cs + 40, top: cs + 10, textAlign: 'center', opacity: lo, ...txt(labS, 600, C.dim, true)}}>{labWord ? `bit ${i}` : i}</div>;
      }) : null}
      {hex !== undefined ? (
        <div style={{position: 'absolute', left: W + 30, top: cs / 2, transform: 'translateY(-50%)', opacity: hexO}}>
          <Pill c={hexC} s={hexS ?? Math.max(30, cs * 0.42)} mono>{hex}</Pill>
        </div>
      ) : null}
    </div>
  );
};
/** Bits of a value: drawn function for a fixed number. */
export const bitsOf = (v: number) => (i: number) => ((v >> i) & 1);
export const hex2 = (v: number) => '0x' + v.toString(16).toUpperCase().padStart(2, '0');
export const bin8 = (v: number) => {
  const s = v.toString(2).padStart(8, '0');
  return s.slice(0, 4) + ' ' + s.slice(4);
};

// ---------------------------------------------------------------- the board (recurring 2)
/** Local anchors of the board drawing (before scale): the LED pin's tip and the LED's centre. */
export const BRD = {pin: {x: 160, y: -20}, led: {x: 250, y: 40}, w: 560, h: 420};
/** The board: a slate microcontroller with six copper pins a side, an LED hanging off the third right-hand pin
    (pin 10) through a resistor to ground. Local SVG, drawn round (0, 0); place it with a transform. */
export const Board: React.FC<{x: number; y: number; s?: number; led?: number; tr?: number; o?: number; id?: string; pcb?: boolean; flip?: boolean; ledPin?: number; ledLift?: number; noLed?: boolean; pinLabels?: boolean}> =
  ({x, y, s = 1, led = 0, tr = 0, o = 1, id = 'b', pcb = true, flip = false, ledPin = 2, ledLift = 0, noLed = false, pinLabels = false}) => {
    const PY = [-100, -60, -20, 20, 60, 100];
    const py = PY[ledPin] - ledLift;
    const trace = mix(C.copper, C.gold, tr);
    const lx = BRD.led.x;
    return (
      <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
        <defs>
          <radialGradient id={`glow-${id}`}><stop offset="0%" stopColor={C.gold} stopOpacity={0.95} /><stop offset="45%" stopColor={C.gold} stopOpacity={0.35} /><stop offset="100%" stopColor={C.gold} stopOpacity={0} /></radialGradient>
        </defs>
        {pcb ? <rect x={-230} y={-170} width={560} height={380} rx={26} fill={rgba(C.slate, 0.06)} stroke={rgba(C.slate, 0.45)} strokeWidth={3} /> : null}
        {PY.map((yy, k) => (
          <g key={k}>
            <line x1={-160} y1={yy} x2={-130} y2={yy} stroke={C.copper} strokeWidth={8} strokeLinecap="round" />
            <line x1={130} y1={yy} x2={160} y2={yy} stroke={k === ledPin ? trace : C.copper} strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
        <rect x={-130} y={-125} width={260} height={250} rx={14} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={4} />
        <circle cx={-104} cy={-100} r={7} fill={rgba(C.slate, 0.7)} />
        <text x={0} y={10} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontSize={30} fontWeight={700}>MCU</text>
        {pinLabels ? null : null}
        {noLed ? null : (
          <g>
            {/* trace from the pin to the LED, the LED, the resistor, ground */}
            <path d={`M160,${py} L${lx},${py} L${lx},${BRD.led.y - 26}`} fill="none" stroke={trace} strokeWidth={6} strokeLinejoin="round" />
            {led > 0 ? <circle cx={lx} cy={BRD.led.y} r={95} fill={`url(#glow-${id})`} opacity={led} /> : null}
            <g transform={`translate(${lx},${BRD.led.y}) rotate(${flip ? 180 : 0})`}>
              <path d="M-22,-24 L22,-24 L0,14 Z" fill={led > 0 ? mix(rgba(C.gold, 0.15), C.gold, led) : rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={4} strokeLinejoin="round" />
              <line x1={-24} y1={16} x2={24} y2={16} stroke={C.gold} strokeWidth={5} />
            </g>
            <path d={`M${lx},${BRD.led.y + 26} L${lx},${BRD.led.y + 50} l14,8 l-28,14 l28,14 l-28,14 l28,14 l-14,8 L${lx},${BRD.led.y + 140}`} fill="none" stroke={C.copper} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M${lx - 26},${BRD.led.y + 140} L${lx + 26},${BRD.led.y + 140} M${lx - 16},${BRD.led.y + 151} L${lx + 16},${BRD.led.y + 151} M${lx - 7},${BRD.led.y + 162} L${lx + 7},${BRD.led.y + 162}`} stroke={C.copper} strokeWidth={4.5} strokeLinecap="round" />
          </g>
        )}
      </g>
    );
  };

// ---------------------------------------------------------------- the code card (recurring 3)
export type CLine = {t: string; g?: 'b' | 't' | 'l' | ''; at?: K; d?: number; hl?: number; o?: number; strike?: number; c?: string};
const GUT: Record<string, string> = {b: C.blue, t: C.teal, l: C.lilac};
const paintLine = (t: string, base: string) => {
  const m = t.match(/(\/\/.*|\/\*.*\*\/)\s*$/);
  if (!m || m.index === undefined) return <span style={{color: base}}>{t || ' '}</span>;
  return <><span style={{color: base}}>{t.slice(0, m.index)}</span><span style={{color: rgba(C.green, 0.8)}}>{m[0]}</span></>;
};
/** A dark card of C whose gutter colours each line's role: blue application code, teal interface or header, lilac register access. */
export const CodeCard: React.FC<{x: number; y: number; w: number; s?: number; lines: CLine[]; title?: string; at?: K; d?: number; o?: number; from?: any; out?: K; dim?: K; pad?: number; tc?: string}> =
  ({x, y, w, s = 28, lines, title, at = 0, d = 0, o = 1, from = 'up', out, dim, pad = 16, tc = C.slate}) => {
    const S = useS();
    return (
      <In at={at} d={d} x={x} y={y} w={w} from={from} out={out} dim={dim}>
        <div style={{opacity: o, boxSizing: 'border-box', width: '100%', borderRadius: 16, background: '#10141c', border: `2px solid ${rgba(tc, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
          {title ? <div style={{...txt(s * 0.82, 700, C.dim, true), padding: `${s * 0.3}px ${s * 0.8}px`, borderBottom: `1px solid ${C.line}`, background: rgba(C.panel2, 0.9)}}>{title}</div> : null}
          <div style={{padding: `${pad}px 0`}}>
            {lines.map((ln, i) => {
              const vis = ln.at === undefined ? 1 : S.lin(ln.at, 10, ln.d || 0);
              const hl = ln.hl || 0;
              const g = ln.g ? GUT[ln.g] : 'transparent';
              return (
                <div key={i} style={{position: 'relative', display: 'flex', alignItems: 'stretch', opacity: vis * (ln.o ?? 1), transform: `translateX(${(1 - vis) * -16}px)`, background: hl > 0 ? rgba(C.gold, 0.13 * hl) : undefined}}>
                  <div style={{width: 8, marginLeft: 12, marginRight: s * 0.6, borderRadius: 3, background: g, flexShrink: 0}} />
                  <div style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, position: 'relative'}}>
                    {paintLine(ln.t, ln.c || C.text)}
                    {ln.strike ? <div style={{position: 'absolute', left: 0, top: '52%', height: 3, width: `${100 * clamp01(ln.strike)}%`, background: C.red}} /> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </In>
    );
  };

// ---------------------------------------------------------------- the scope panel (recurring 4)
/** A dark panel with a faint grid; children are SVG in the panel's local coordinates (0..w, 0..h). */
export const Scope: React.FC<{x: number; y: number; w: number; h: number; at?: K; d?: number; o?: number; label?: string; children?: React.ReactNode}> = ({x, y, w, h, at = 0, d = 0, o = 1, label = 'scope', children}) => (
  <In at={at} d={d} x={x} y={y} w={w} h={h} from="fade">
    <div style={{position: 'relative', width: w, height: h, opacity: o, borderRadius: 16, background: '#0e1218', border: `2px solid ${rgba(C.slate, 0.4)}`, overflow: 'hidden'}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: Math.floor(w / 60)}, (_, i) => <line key={'v' + i} x1={(i + 1) * 60} y1={0} x2={(i + 1) * 60} y2={h} stroke={rgba('#ffffff', 0.05)} strokeWidth={1.5} />)}
        {Array.from({length: Math.floor(h / 60)}, (_, i) => <line key={'h' + i} x1={0} y1={(i + 1) * 60} x2={w} y2={(i + 1) * 60} stroke={rgba('#ffffff', 0.05)} strokeWidth={1.5} />)}
        {children}
      </svg>
      <div style={{position: 'absolute', right: 14, top: 8, ...txt(24, 700, rgba(C.gold, 0.6)), letterSpacing: 2, textTransform: 'uppercase'}}>{label}</div>
    </div>
  </In>
);
/** A square wave through bits (1 high), step px wide each, from x0. */
export const sqBits = (bits: number[], x0: number, step: number, yHi: number, yLo: number) => {
  let d = '', prev = -1;
  bits.forEach((b, k) => {
    const yy = b ? yHi : yLo, xx = x0 + k * step;
    d += k === 0 ? `M${xx},${yy}` : (b !== prev ? ` L${xx},${prev ? yHi : yLo} L${xx},${yy}` : '');
    prev = b;
  });
  return d + ` L${x0 + bits.length * step},${prev ? yHi : yLo}`;
};
/** A periodic square wave from x0 to x1: high for half a period, then low. */
export const sqWave = (x0: number, x1: number, period: number, yHi: number, yLo: number) => {
  const half = Math.max(1, period / 2);
  let d = `M${x0},${yHi}`, x = x0, hi = true;
  while (x < x1) {
    const nx = Math.min(x1, x + half);
    d += ` L${nx},${hi ? yHi : yLo}`;
    if (nx < x1) { hi = !hi; d += ` L${nx},${hi ? yHi : yLo}`; }
    x = nx;
  }
  return d;
};

// ---------------------------------------------------------------- the organ
/** A stop jamb: a wood panel with rows × cols of knobs. p(r, c) is how far each knob is drawn. Local SVG. */
export const Jamb: React.FC<{x: number; y: number; w: number; h: number; rows: number; cols: number; r?: number; p?: (r: number, c: number) => number; o?: (r: number, c: number) => number; c?: string; label?: (r: number, c: number) => string | null; ls?: number}> =
  ({x, y, w, h, rows, cols, r = 16, p = () => 0, o = () => 1, c = C.lilac, label, ls = 14}) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={rgba(WOOD, 0.18)} stroke={WOOD} strokeWidth={3} />
      {Array.from({length: rows}, (_, ri) => Array.from({length: cols}, (_, ci) => {
        const cx = x + (ci + 0.5) * (w / cols), cy = y + (ri + 0.5) * (h / rows);
        const pp = clamp01(p(ri, ci)), oo = o(ri, ci);
        if (oo <= 0) return null;
        const lb = label ? label(ri, ci) : null;
        return (
          <g key={ri + '-' + ci} opacity={oo}>
            {pp > 0.02 ? <ellipse cx={cx + 3 * pp} cy={cy + 4 * pp} rx={r} ry={r * 0.9} fill="rgba(0,0,0,0.5)" /> : null}
            <circle cx={cx - 2 * pp} cy={cy - 3 * pp} r={r * (1 + 0.08 * pp)} fill={mix(rgba(C.bg, 0.9), c, pp)} stroke={c} strokeWidth={2.5} />
            {lb ? <text x={cx - 2 * pp} y={cy - 3 * pp + ls * 0.35} textAnchor="middle" fill={pp > 0.5 ? C.bg : c} fontFamily={FONT} fontWeight={800} fontSize={ls}>{lb}</text> : null}
          </g>
        );
      }))}
    </g>
  );

/** An organ flue pipe standing on (x, yBase), h tall, w wide: a conical foot, a body, a mouth. Local SVG. */
export const Pipe: React.FC<{x: number; yBase: number; h: number; w?: number; c?: string; lit?: number; o?: number; dash?: boolean; solid?: boolean}> = ({x, yBase, h, w = 34, c = PIPE, lit = 0, o = 1, dash, solid}) => {
  const foot = Math.min(60, h * 0.22);
  const top = yBase - h;
  const base = solid ? mix(C.bg, c, 0.22) : rgba(c, 0.12);
  const fill = lit > 0 ? mix(base, solid ? mix(C.bg, C.gold, 0.6) : rgba(C.gold, 0.55), lit) : base;
  const st = lit > 0 ? mix(c, C.gold, lit) : c;
  const da = dash ? '8 7' : undefined;
  return (
    <g opacity={o}>
      <path d={`M${x - 5},${yBase} L${x - w / 2},${yBase - foot} L${x + w / 2},${yBase - foot} L${x + 5},${yBase} Z`} fill={fill} stroke={st} strokeWidth={3} strokeDasharray={da} strokeLinejoin="round" />
      <rect x={x - w / 2} y={top} width={w} height={h - foot} rx={3} fill={fill} stroke={st} strokeWidth={3} strokeDasharray={da} />
      <path d={`M${x - w * 0.3},${yBase - foot - 4} L${x - w * 0.3},${yBase - foot - Math.min(22, h * 0.12)} L${x + w * 0.3},${yBase - foot - Math.min(22, h * 0.12)} L${x + w * 0.3},${yBase - foot - 4}`} fill={rgba(C.bg, 0.8)} stroke={st} strokeWidth={2.5} strokeDasharray={da} />
    </g>
  );
};

/** A round piston button with a rim; pressed 0..1 pushes it in. Local SVG. */
export const Piston: React.FC<{x: number; y: number; r?: number; pressed?: number; c?: string; label?: string; ls?: number; glow?: number}> = ({x, y, r = 46, pressed = 0, c = PIPE, label, ls = 22, glow = 0}) => {
  const pr = clamp01(pressed);
  return (
    <g>
      {glow > 0 ? <circle cx={x} cy={y} r={r + 22} fill={rgba(C.gold, 0.25 * glow)} /> : null}
      <circle cx={x} cy={y} r={r + 10} fill={rgba(WOOD, 0.3)} stroke={WOOD} strokeWidth={3} />
      <circle cx={x + 3 * (1 - pr)} cy={y + 5 * (1 - pr)} r={r} fill="rgba(0,0,0,0.5)" />
      <circle cx={x - 2 * (1 - pr)} cy={y - 3 * (1 - pr)} r={r * (1 - 0.08 * pr)} fill={mix(rgba(c, 0.35), rgba(c, 0.15), pr)} stroke={c} strokeWidth={3.5} />
      {label ? <text x={x - 2 * (1 - pr)} y={y - 3 * (1 - pr) + ls * 0.35} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={ls}>{label}</text> : null}
    </g>
  );
};

/** A coupler tablet that tips between two ends (tilt -1 = left end down, +1 = right end down). Local SVG. */
export const Tablet: React.FC<{x: number; y: number; w?: number; tilt: number; a: string; b: string; c?: string; s?: number}> = ({x, y, w = 300, tilt, a, b, c = C.teal, s = 24}) => {
  const ang = 8 * tilt;
  return (
    <g transform={`translate(${x},${y}) rotate(${ang})`}>
      <rect x={-w / 2} y={-26} width={w} height={52} rx={10} fill={rgba(WOOD, 0.22)} stroke={WOOD} strokeWidth={3} />
      <line x1={0} y1={-22} x2={0} y2={22} stroke={rgba(WOOD, 0.8)} strokeWidth={2} />
      <text x={-w / 4} y={s * 0.36} textAnchor="middle" fill={tilt < -0.3 ? c : C.dim} fontFamily={FONT} fontWeight={800} fontSize={s}>{a}</text>
      <text x={w / 4} y={s * 0.36} textAnchor="middle" fill={tilt > 0.3 ? c : C.dim} fontFamily={FONT} fontWeight={800} fontSize={s}>{b}</text>
    </g>
  );
};

/** A row of display pipes (the façade), standing on yBase between x0 and x1, tallest in the middle. Local SVG. */
export const Facade: React.FC<{x0: number; x1: number; yBase: number; hMax: number; n?: number; o?: number; c?: string}> = ({x0, x1, yBase, hMax, n = 11, o = 1, c = PIPE}) => {
  const w = (x1 - x0) / n;
  return (
    <g opacity={o}>
      <rect x={x0 - 14} y={yBase} width={x1 - x0 + 28} height={26} rx={6} fill={rgba(WOOD, 0.35)} stroke={WOOD} strokeWidth={3} />
      {Array.from({length: n}, (_, k) => {
        const t = Math.abs(k - (n - 1) / 2) / ((n - 1) / 2);
        const h = hMax * (1 - 0.45 * t * t);
        return <Pipe key={k} x={x0 + (k + 0.5) * w} yBase={yBase} h={h} w={w * 0.72} c={c} solid />;
      })}
    </g>
  );
};
