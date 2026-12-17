// The instrument bench: this video's shared pieces.
//   Fx, Illus, Lab, Def          effect wrapper, "illustration" tag, small labels, a term's definition (bottom left)
//   Pool, BenchTop               the warm pool of bench light; the bench's front edge
//   Thermometer (R1)             the ceiling thermometer: scale 0-5, red spirit = the system ceiling, ghost, steel index
//   TaskChip (R2), Badge (R3)    task chips A-D with their priority riveted on; resource badges with their ceiling
//   RuleCard                     a numbered two-line rule card (copper = hardware, brass = policy)
//   Code                         the series code pane (Rust colours)
import React from 'react';
import {HtmlInCanvas} from 'remotion';
import {C, FONT, MONO, rgba, useS} from './kit';
import {PRIO, TASK, CODE, MATH, SERIF, monoStack} from './palette';

export type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export {MATH, SERIF};

export const Fx: React.FC<{x?: number; y?: number; w: number; h: number; effects: any[]; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, w: w0, h: h0, effects, children, style}) => {
  const w = Math.max(1, Math.ceil(w0)), h = Math.max(1, Math.ceil(h0));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>
    {effects.length ? (
      <HtmlInCanvas width={w} height={h} effects={effects}>
        <div style={{position: 'relative', width: w, height: h}}>{children}</div>
      </HtmlInCanvas>
    ) : <div style={{position: 'relative', width: w, height: h}}>{children}</div>}
  </div>;
};

/** Marks anything drawn for the video rather than taken from the source. */
export const Illus: React.FC<{x: number; y: number; t?: string; at?: K; d?: number}> = ({x, y, t = 'illustration', at, d = 0}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = at !== undefined ? S.lin(at, 12, d) : 1;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap', background: rgba(C.bg, 0.6)}}>{t}</div>;
};

export const Lab: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; center?: boolean; right?: boolean; o?: number; mono?: boolean; serif?: boolean; wt?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, c = C.muted, s = 26, w, center, right, o = 1, mono, serif, wt = 700, style, children}) => (
  <div style={{position: 'absolute', left: center && w ? x - w / 2 : right && w ? x - w : x, top: y, width: w, textAlign: center ? 'center' : right ? 'right' : undefined, fontFamily: mono ? monoStack(MONO) : serif ? SERIF : FONT, fontSize: s, fontWeight: wt, color: c, whiteSpace: w ? undefined : 'nowrap', lineHeight: 1.25, opacity: o, ...style}}>{children}</div>
);

/** A term's definition, said once where it first appears: a quiet line at the bottom left. */
export const Def: React.FC<{at?: K; d?: number; out?: K; term: string; y?: number; x?: number; children: React.ReactNode}> = ({at = 0, d = 0, out, term, y = 900, x = 100, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const o = S.lin(at, 12, d) * (out === undefined ? 1 : 1 - S.lin(out, 10));
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 25, fontWeight: 500, color: C.dim, whiteSpace: 'nowrap'}}>
    <span style={{fontWeight: 800, color: C.ink, marginRight: 12}}>{term}</span>{children}
  </div>;
};

/** A warm pool of bench light (#f3d9a4 at 8%) over whatever the narration is on. */
export const Pool: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 520, o = 1}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r * 0.72, width: 2 * r, height: 1.44 * r, borderRadius: '50%', background: `radial-gradient(closest-side, ${rgba(C.light, 0.08 * o)}, transparent)`}} />
);

/** The bench's front edge: a dark wooden band with a brass-lit lip. */
export const BenchTop: React.FC<{y?: number; o?: number}> = ({y = 880, o = 1}) => (
  <div style={{position: 'absolute', left: 0, top: y, width: 1920, height: 1080 - y, opacity: o,
    background: `linear-gradient(180deg, ${rgba('#2a1f14', 0.9)}, ${rgba('#120d08', 0.6)} 40%, transparent)`, borderTop: `2px solid ${rgba(C.brass, 0.28)}`}} />
);

// ---------------------------------------------------------------- R1: the ceiling thermometer
export type Scale = {x: number; y0: number; step: number};
/** y of priority/ceiling level p on a scale whose 0 is at y0. */
export const yOf = (sc: Scale, p: number) => sc.y0 - p * sc.step;

/** The max-min thermometer: scale engraved 0-5 (numerals in the priority colours), Π on its cap,
    the red spirit at `level`; optional dashed ghost column, steel index and holding magnet. */
export const Thermometer: React.FC<{sc: Scale; level: number; ghost?: number | null; index?: number | null; magnet?: number; glint?: number; o?: number; max?: number}> =
  ({sc, level, ghost = null, index = null, magnet = 0, glint = 0, o = 1, max = 5}) => {
    const tw = 34, top = yOf(sc, max + 0.55), bulbY = sc.y0 + 46;
    const x = sc.x;
    return <g opacity={o}>
      {/* brass back plate with the engraved scale */}
      <rect x={x - 96} y={top - 54} width={150} height={bulbY - top + 112} rx={18} fill={rgba(C.brass, 0.1)} stroke={rgba(C.brass, 0.55)} strokeWidth={2} />
      {Array.from({length: max + 1}, (_, p) => <g key={p}>
        <line x1={x - tw / 2 - 26} x2={x - tw / 2 - 4} y1={yOf(sc, p)} y2={yOf(sc, p)} stroke={rgba(C.brass, 0.9)} strokeWidth={3} />
        <text x={x - tw / 2 - 34} y={yOf(sc, p) + 10} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={28} fill={PRIO[p]}>{p}</text>
        {p < max ? <line x1={x - tw / 2 - 14} x2={x - tw / 2 - 4} y1={yOf(sc, p + 0.5)} y2={yOf(sc, p + 0.5)} stroke={rgba(C.brass, 0.5)} strokeWidth={2} /> : null}
      </g>)}
      <text x={x - 20} y={top - 18} textAnchor="middle" fontFamily={MATH} fontSize={38} fontStyle="italic" fill={C.brass}>Π</text>
      {/* glass tube and bulb */}
      <rect x={x - tw / 2} y={top} width={tw} height={bulbY - top} rx={tw / 2} fill={rgba(C.glass, 0.12)} stroke={rgba(C.glass, 0.5)} strokeWidth={2.5} />
      <circle cx={x} cy={bulbY} r={30} fill={C.spirit} stroke={rgba(C.glass, 0.6)} strokeWidth={2.5} />
      {/* spirit column */}
      <rect x={x - 9} y={yOf(sc, level)} width={18} height={bulbY - yOf(sc, level)} fill={C.spirit} />
      <rect x={x - 9} y={yOf(sc, level) - 3} width={18} height={6} rx={3} fill="#ef7a76" />
      {ghost !== null ? <rect x={x - 9} y={yOf(sc, ghost)} width={18} height={Math.max(0, yOf(sc, 0) - yOf(sc, ghost))} fill="none" stroke={rgba(C.spirit, 0.85)} strokeWidth={2.5} strokeDasharray="6 5" /> : null}
      {index !== null ? <g>
        <rect x={x - 6} y={yOf(sc, index) - 28} width={12} height={26} rx={3} fill="#5b6470" stroke="#aeb6c0" strokeWidth={1.5} />
        {magnet > 0 ? <g opacity={magnet} transform={`translate(${x + tw / 2 + 6 + (1 - magnet) * 30}, ${yOf(sc, index) - 15})`}>
          <path d="M 0 -16 L 22 -16 A 16 16 0 0 1 22 16 L 0 16 L 0 8 L 22 8 A 8 8 0 0 0 22 -8 L 0 -8 Z" fill="#c33" stroke="#e88" strokeWidth={1.5} />
          <rect x={-2} y={-16} width={8} height={8} fill="#ccd" /><rect x={-2} y={8} width={8} height={8} fill="#ccd" />
        </g> : null}
      </g> : null}
      {/* highlight on the glass; glint > 0 brightens it */}
      <rect x={x - tw / 2 + 5} y={top + 14} width={5} height={bulbY - top - 60} rx={2.5} fill={rgba('#ffffff', 0.18 + 0.6 * glint)} />
    </g>;
  };

// ---------------------------------------------------------------- R2: task chips, R3: resource badges
/** A rounded, brass-edged chip lettered A-D, its priority numeral on a rivet. Centred on (x, y). */
export const TaskChip: React.FC<{x: number; y: number; t: string; p: number; lit?: number; o?: number; s?: number; badge?: React.ReactNode}> = ({x, y, t, p, lit = 1, o = 1, s = 1, badge}) => {
  const col = TASK[t] || C.teal;
  const w = 96 * s, h = 64 * s;
  return <g opacity={o * (0.35 + 0.65 * lit)} transform={`translate(${x}, ${y})`}>
    {lit > 0.5 ? <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={22 * s} fill={rgba(col, 0.18 * lit)} /> : null}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16 * s} fill={rgba(col, 0.9)} stroke={C.brass} strokeWidth={3.5 * s} />
    <text x={-10 * s} y={13 * s} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38 * s} fill="#0d1117">{t}</text>
    <circle cx={w / 2 - 22 * s} cy={0} r={15 * s} fill="#2a2418" stroke={C.brass} strokeWidth={2.5 * s} />
    <text x={w / 2 - 22 * s} y={8 * s} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22 * s} fill={PRIO[p] || C.ink}>{p}</text>
    {badge ? <g transform={`translate(${w / 2 + 6 * s}, ${h / 2 - 4 * s})`}>{badge}</g> : null}
  </g>;
};

/** A slate-blue enamel badge: the resource's name, its ceiling engraved underneath (once known). Centred on (x, y). */
export const Badge: React.FC<{x?: number; y?: number; name: string; ceil?: number | null; s?: number; o?: number; ceilO?: number}> = ({x = 0, y = 0, name, ceil = null, s = 1, o = 1, ceilO = 1}) => {
  const w = (name.length > 1 ? 74 : 60) * s, h = 64 * s;
  return <g opacity={o} transform={`translate(${x}, ${y})`}>
    <path d={`M ${-w / 2} ${-h / 2 + 10 * s} Q ${-w / 2} ${-h / 2} ${-w / 2 + 10 * s} ${-h / 2} L ${w / 2 - 10 * s} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 10 * s} L ${w / 2} ${h / 2 - 16 * s} L 0 ${h / 2} L ${-w / 2} ${h / 2 - 16 * s} Z`}
      fill={C.slate} stroke="#c9d6f2" strokeWidth={2.5 * s} />
    <text x={0} y={(ceil === null ? 9 : 0) * s} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={(name.length > 1 ? 26 : 30) * s} fill="#0d1117">{name}</text>
    {ceil !== null ? <text x={0} y={22 * s} textAnchor="middle" fontFamily={MATH} fontSize={19 * s} fontStyle="italic" fill="#14213d" opacity={ceilO}>π = {ceil}</text> : null}
  </g>;
};

// ---------------------------------------------------------------- rule cards
/** A numbered two-line rule card: the hardware's in copper type, the policy's in brass. */
export const RuleCard: React.FC<{x: number; y: number; w: number; title: string; lines: React.ReactNode[]; c: string; shown?: number[]; s?: number}> = ({x, y, w, title, lines, c, shown, s = 30}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 14, background: rgba(C.panel, 0.92), border: `2px solid ${rgba(c, 0.7)}`, fontFamily: FONT}}>
    <div style={{fontSize: 21, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: c, marginBottom: 8}}>{title}</div>
    {lines.map((l, i) => <div key={i} style={{display: 'flex', gap: 14, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.35, opacity: shown ? shown[i] ?? 0 : 1}}>
      <span style={{fontFamily: MONO, fontWeight: 700}}>{i + 1}.</span><span>{l}</span>
    </div>)}
  </div>
);

// ---------------------------------------------------------------- the code pane (series-standard)
const KW = /^(fn|let|mut|if|else|match|static|const|loop|return|async|await|move|pub|use|struct|impl|for|in|while|unsafe|ref|as)$/;
/** Splits one line of Rust into coloured spans. */
export const rust = (line: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(#\[[^\]]*\])|(\b\d+\b)|([A-Za-z_][A-Za-z0-9_]*)(!?)(\s*\()?|(\s+|.)/g;
  let m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(line))) {
    const [all, com, str, attr, num, id, bang, call] = m;
    if (!all) { re.lastIndex++; continue; }
    if (com) out.push(<span key={k++} style={{color: CODE.com, fontStyle: 'italic'}}>{com}</span>);
    else if (str) out.push(<span key={k++} style={{color: CODE.str}}>{str}</span>);
    else if (attr) out.push(<span key={k++} style={{color: CODE.ty}}>{attr}</span>);
    else if (num) out.push(<span key={k++} style={{color: CODE.num}}>{num}</span>);
    else if (id) {
      const col = KW.test(id) ? CODE.kw : bang ? CODE.fn : call ? CODE.fn : /^[A-Z]/.test(id) ? CODE.ty : CODE.text;
      out.push(<span key={k++} style={{color: col}}>{id}{bang}</span>);
      if (call) out.push(<span key={k++} style={{color: CODE.text}}>{call}</span>);
    } else out.push(<span key={k++} style={{color: CODE.text}}>{all}</span>);
  }
  return out;
};
/** Panel ground, mono, Rust colours. `lineStyle(i)` styles one line (opacity, highlight). */
export const Code: React.FC<{x: number; y: number; w: number; lines: string[]; s?: number; title?: string; lineStyle?: (i: number) => React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, lines, s = 26, title, lineStyle, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', background: C.panel, border: `2px solid ${C.line}`, borderRadius: 14, padding: '16px 22px', fontFamily: monoStack(MONO), fontSize: s, lineHeight: 1.5}}>
    {title ? <div style={{fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, marginBottom: 8}}>{title}</div> : null}
    {lines.map((l, i) => <div key={i} style={{whiteSpace: 'pre', minHeight: s * 1.5, ...(lineStyle ? lineStyle(i) : {})}}>{rust(l)}</div>)}
    {children}
  </div>
);

// ---------------------------------------------------------------- pause beats
/** The question card for a pause beat (R4's companion). Stays still through the countdown. */
export const Question: React.FC<{x?: number; y?: number; w?: number; at?: K; children: React.ReactNode}> = ({x = 100, y = 226, w = 1100, at = 'q', children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: S.lin(at, 10), boxSizing: 'border-box', padding: '16px 24px', borderRadius: 14, background: rgba(C.panel, 0.94), border: `2px solid ${rgba(C.amber, 0.7)}`, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: 1.3}}>
    <span style={{fontSize: 20, fontWeight: 800, letterSpacing: 2, color: C.amber, marginRight: 14}}>BEFORE THE ANSWER</span><br />{children}
  </div>;
};
/** A sequence of moves: each [cue, delay, x, y] eases the point from where it was to (x, y). */
export const track = (S: ReturnType<typeof useS>, start: [number, number], moves: [K, number, number, number][], dur = 20): [number, number] => {
  let [x, y] = start;
  for (const [k, d, tx, ty] of moves) { const t = S.ease(k, dur, d); x = lerp(x, tx, t); y = lerp(y, ty, t); }
  return [x, y];
};
/** Where R1 stands on the right of the bench whenever it appears at full size. */
export const R1: Scale = {x: 1600, y0: 780, step: 92};
/** x for a task chip standing beside R1 at the height of its priority. */
export const besideR1 = (k = 0) => R1.x - 230 - k * 130;
