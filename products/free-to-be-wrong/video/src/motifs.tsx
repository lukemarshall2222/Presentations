// The recurring elements of the forms office (outline R1 to R7), and small timing helpers.
// R1 Card: a filled-in form (a document). R2 Film: the blank form on clear film (the schema).
// R3 Tape: the bill in bits (amber: schema bits, slate: data bits). R4 Checker: the brass machine under glass (the Kernel).
// R5 Tag: a reason on a string (provenance). R6 Planned: a dashed pencil outline with the word "planned". R7 is the kit's Ring.
import React from 'react';
import {C, FONT, HAND, MONO, rgba, useS, In} from './kit';

type S_ = ReturnType<typeof useS>;
type K = string | number;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const since = (S: S_, k: K, d = 0) => S.f - S.at(k, d);
/** 0..1 over dur frames from a cue, eased. */
export const ez = (S: S_, k: K, dur = 20, d = 0) => S.ease(k, dur, d);
/** 0..1 over dur frames from a cue, linear. */
export const li = (S: S_, k: K, dur = 15, d = 0) => S.lin(k, dur, d);
/** A smooth 0..1 between two cues (or frame numbers). */
export const span = (S: S_, a: K, b: K, da = 0, db = 0) => { const x = S.at(a, da), y = Math.max(x + 1, S.at(b, db)); return clamp01((S.f - x) / (y - x)); };
export const smooth = (t: number) => t * t * (3 - 2 * t);

/** Compact JSON with spaces after separators, as the outline prints it. */
export const js = (v: any): string => JSON.stringify(v).replace(/":/g, '": ').replace(/,(?=["{\[\d-tfn])/g, ', ');

// ---------------------------------------------------------------- R1 the filled-in card
export type Row = [string, string];
/** A filled-in form: printed labels in navy, entries handwritten in blue ink. */
export const Card: React.FC<{x: number; y: number; w?: number; rows: Row[]; rot?: number; s?: number; o?: number; title?: string; lab?: number; hand?: number; style?: React.CSSProperties; hl?: number[]; children?: React.ReactNode}> =
  ({x, y, w = 560, rows, rot = 0, s = 1, o = 1, title, lab = 24, hand = 34, style, hl = [], children}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: '0 0', opacity: o,
      background: C.paper, borderRadius: 10, boxShadow: '0 18px 40px rgba(0,0,0,0.5)', padding: '18px 26px 14px', boxSizing: 'border-box', color: C.ink, fontFamily: FONT, ...style}}>
      {title ? <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: rgba(C.ink, 0.75), borderBottom: `2px solid ${rgba(C.ink, 0.35)}`, paddingBottom: 6, marginBottom: 8}}>{title}</div> : null}
      {rows.map(([l, v], i) => (
        <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 14, borderBottom: `1.5px solid ${rgba(C.ink, 0.18)}`, padding: '3px 0', background: hl.includes(i) ? rgba(C.gold, 0.25) : undefined}}>
          <div style={{width: 150, flexShrink: 0, fontSize: lab, fontWeight: 700, color: rgba(C.ink, 0.7)}}>{l}</div>
          <div style={{fontFamily: HAND, fontSize: hand, color: C.blueInk, lineHeight: 1.15, whiteSpace: 'nowrap'}}>{v}</div>
        </div>
      ))}
      {children}
    </div>
  );
/** The order as card rows. */
export const orderRows = (o: any): Row[] => [
  ['id', String(o.id)], ['placed', o.placed], ['status', o.status], ['email', o.email],
  ['items', o.items.map((it: any) => `sku ${it.sku} × ${it.quantity}`).join(', ')],
  ...(o.coupon !== undefined ? [['coupon', String(o.coupon)] as Row, ['discount', String(o.discount)] as Row] : []),
];
/** A small card drawn in SVG, for piles: a cream rectangle with a few ink lines. */
export const MiniCard: React.FC<{x: number; y: number; a?: number; w?: number; h?: number; seed?: number; o?: number; fill?: string}> = ({x, y, a = 0, w = 150, h = 96, seed = 0, o = 1, fill = C.paper}) => (
  <g transform={`translate(${x},${y}) rotate(${(a * 180) / Math.PI})`} opacity={o}>
    <rect x={-w / 2 + 4} y={-h / 2 + 6} width={w} height={h} rx={6} fill="#000" opacity={0.35} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={fill} stroke="#c9bfa8" strokeWidth={1.5} />
    {[0, 1, 2, 3].map(i => <g key={i}><line x1={-w / 2 + 10} x2={-w / 2 + 38} y1={-h / 2 + 18 + i * 20} y2={-h / 2 + 18 + i * 20} stroke={C.ink} strokeWidth={3} opacity={0.5} />
      <line x1={-w / 2 + 46} x2={-w / 2 + 46 + 30 + ((seed * 7 + i * 13) % 50)} y1={-h / 2 + 18 + i * 20} y2={-h / 2 + 18 + i * 20} stroke={C.blueInk} strokeWidth={3} strokeLinecap="round" opacity={0.8} /></g>)}
  </g>
);

// ---------------------------------------------------------------- R2 the film
/** The blank form printed in cyan on clear film. Children are laid out on it (absolute). */
export const Film: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; grid?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, grid = true, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, opacity: o, borderRadius: 8,
    background: `linear-gradient(135deg, ${rgba(C.film, 0.16)}, ${rgba(C.film, 0.07)} 55%, ${rgba('#ffffff', 0.12)})`, border: `2.5px solid ${rgba(C.film, 0.85)}`,
    boxShadow: `0 10px 30px rgba(0,0,0,0.35), inset 0 0 0 1px ${rgba('#ffffff', 0.25)}`,
    backgroundImage: grid ? `linear-gradient(${rgba(C.film, 0.22)} 1.5px, transparent 1.5px), linear-gradient(90deg, ${rgba(C.film, 0.22)} 1.5px, transparent 1.5px), linear-gradient(135deg, ${rgba(C.film, 0.16)}, ${rgba(C.film, 0.06)})` : undefined,
    backgroundSize: grid ? '48px 48px, 48px 48px, 100% 100%' : undefined, color: C.film, fontFamily: FONT, ...style}}>
    {/* a sheen across the film */}
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.14) 42%, transparent 52%)', borderRadius: 8}} />
    {children}
  </div>
);
/** A box printed on the film: a cyan outline with a small label. */
export const FBox: React.FC<{x: number; y: number; w: number; h: number; label?: string; o?: number; children?: React.ReactNode; dash?: boolean}> = ({x, y, w, h, label, o = 1, children, dash}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `3px ${dash ? 'dashed' : 'solid'} ${C.film}`, borderRadius: 6, opacity: o, boxSizing: 'border-box'}}>
    {label ? <div style={{position: 'absolute', left: 8, top: -15, background: '#1d2a2e', padding: '0 8px', fontSize: 24, fontWeight: 700, color: C.film, whiteSpace: 'nowrap'}}>{label}</div> : null}
    {children}
  </div>
);

// ---------------------------------------------------------------- R3 the bill tape
/** Paper tape with sprocket holes: amber for schema bits, slate for data bits. Lengths in px. */
export const Tape: React.FC<{x: number; y: number; a: number; b?: number; h?: number; label?: React.ReactNode; right?: React.ReactNode; o?: number; curl?: boolean}> = ({x, y, a, b = 0, h = 46, label, right, o = 1, curl = true}) => {
  const L = a + b, holes = Math.floor(L / 26);
  return (
    <g opacity={o}>
      <rect x={x + 4} y={y + 6} width={L} height={h} rx={3} fill="#000" opacity={0.3} />
      {a > 0 ? <rect x={x} y={y} width={a} height={h} fill={C.gold} /> : null}
      {b > 0 ? <rect x={x + a} y={y} width={b} height={h} fill={C.slate} /> : null}
      {Array.from({length: holes}, (_, i) => <circle key={i} cx={x + 13 + i * 26} cy={y + 8} r={3.2} fill={C.bg} opacity={0.75} />)}
      {Array.from({length: holes}, (_, i) => (i * 7) % 3 ? <rect key={'p' + i} x={x + 8 + i * 26} y={y + h / 2 - 2} width={10} height={10} rx={2} fill={C.bg} opacity={0.45} /> : null)}
      {curl && L > 20 ? <path d={`M ${x + L} ${y} q 18 ${h / 2} 0 ${h}`} fill="none" stroke={b > 0 ? C.slate : C.gold} strokeWidth={4} /> : null}
      {label ? <text x={x} y={y - 16} fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text}>{label}</text> : null}
      {right ? <text x={x + L + 30} y={y + h / 2 + 11} fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>{right}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------- R4 the brass checker
/** The Kernel: a small brass machine in a glass case, with an input slot on the left and an output slot on the right. */
export const Checker: React.FC<{x: number; y: number; s?: number; glow?: number; label?: boolean}> = ({x, y, s = 1, glow = 0, label = true}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={118} rx={190} ry={22} fill="#000" opacity={0.4} />
    <rect x={-175} y={70} width={350} height={46} rx={8} fill="#7a5f2a" />
    <rect x={-175} y={66} width={350} height={14} rx={6} fill={C.brass} />
    {/* the machine */}
    <rect x={-110} y={-40} width={220} height={108} rx={14} fill={C.brass} stroke="#8a6d2c" strokeWidth={4} />
    <rect x={-96} y={-26} width={192} height={10} rx={5} fill="#f1d58a" opacity={0.7} />
    <circle cx={-44} cy={22} r={24} fill="#8a6d2c" /><circle cx={-44} cy={22} r={16} fill={C.brass} /><line x1={-44} y1={22} x2={-34} y2={10} stroke="#3b2c10" strokeWidth={4} strokeLinecap="round" />
    <circle cx={34} cy={22} r={8} fill={glow > 0 ? C.green : '#5a4a2a'} opacity={0.4 + 0.6 * glow} />
    <circle cx={64} cy={22} r={8} fill="#5a4a2a" />
    <rect x={-150} y={10} width={40} height={10} rx={3} fill="#2a2015" /><rect x={110} y={10} width={40} height={10} rx={3} fill="#2a2015" />
    {/* the glass case */}
    <path d="M -170 68 V -70 Q -170 -120 -120 -120 H 120 Q 170 -120 170 -70 V 68" fill={rgba('#dff4ff', 0.08)} stroke={rgba('#e6f6ff', 0.55)} strokeWidth={4} />
    <path d="M -150 50 V -60 Q -150 -96 -114 -100" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={6} strokeLinecap="round" />
    {label ? <text y={100} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#2a2015" letterSpacing={3}>KERNEL</text> : null}
  </g>
);

// ---------------------------------------------------------------- R5 the reason tag
/** A manila tag on a string; the string starts at (x, y), the tag hangs below-right. */
export const Tag: React.FC<{x: number; y: number; lines: string[]; rot?: number; s?: number; o?: number; w?: number; mono?: boolean}> = ({x, y, lines, rot = 6, s = 1, o = 1, w = 300, mono}) => {
  const h = 30 + lines.length * 34;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d={`M 0 0 Q 30 20 44 ${46}`} fill="none" stroke="#b9a77d" strokeWidth={4} />
      <path d={`M 30 40 H ${30 + w} V ${40 + h} H 30 L 0 ${40 + h / 2} Z`} transform="translate(14,0)" fill={C.manila} stroke="#a8956a" strokeWidth={3} />
      <circle cx={52} cy={40 + h / 2} r={8} fill={C.bg} stroke="#a8956a" strokeWidth={3} />
      {lines.map((l, i) => <text key={i} x={74} y={40 + 38 + i * 34} fontFamily={mono ? MONO : FONT} fontWeight={700} fontSize={26} fill={C.ink}>{l}</text>)}
    </g>
  );
};

// ---------------------------------------------------------------- R6 planned
/** A dashed pencil outline with the word "planned" (HTML). */
export const Planned: React.FC<{x: number; y: number; w: number; h: number; at?: K; d?: number; label?: React.ReactNode; tag?: string; s?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, at = 0, d = 0, label, tag = 'planned', s = 28, style, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} h={h} from="fade">
    <div style={{position: 'relative', width: '100%', height: '100%', border: `3px dashed ${C.pencil}`, borderRadius: 12, boxSizing: 'border-box', color: C.pencil, fontFamily: FONT, ...style}}>
      {label ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: s, fontWeight: 700, padding: 8}}>{label}</div> : null}
      {children}
      <div style={{position: 'absolute', right: 10, top: -16, background: C.bg, padding: '0 8px', fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.pencil}}>{tag}</div>
    </div>
  </In>
);
/** The same in SVG, for diagrams. */
export const PlannedSvg: React.FC<{x: number; y: number; w: number; h: number; o?: number; label?: string; r?: number}> = ({x, y, w, h, o = 1, label = 'planned', r = 12}) => (
  <g opacity={o}><rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke={C.pencil} strokeWidth={3} strokeDasharray="12 9" />
    {label ? <text x={x + w - 12} y={y - 10} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={2} fill={C.pencil}>{label.toUpperCase()}</text> : null}</g>
);

// ---------------------------------------------------------------- text blocks
/** JSON or a command in mono, on a dark panel. hl: line numbers to light; dim: line numbers to dim. */
export const Code: React.FC<{x: number; y: number; w?: number; text: string; s?: number; at?: K; d?: number; out?: K; hl?: number[]; dim?: number[]; title?: string; color?: string; style?: React.CSSProperties}> = ({x, y, w, text, s = 28, at = 0, d = 0, out, hl = [], dim = [], title, color = C.film, style}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w}>
    <div style={{background: 'rgba(16,12,10,0.88)', border: `2px solid ${rgba(color, 0.45)}`, borderRadius: 14, padding: '16px 22px', boxShadow: '0 16px 40px rgba(0,0,0,0.45)', ...style}}>
      {title ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8, letterSpacing: 1}}>{title}</div> : null}
      {text.split('\n').map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.4, whiteSpace: 'pre', color: dim.includes(i) ? rgba(C.text, 0.35) : C.text, background: hl.includes(i) ? rgba(color, 0.2) : undefined, borderRadius: 4, padding: '0 6px', margin: '0 -6px'}}>{l}</div>)}
    </div>
  </In>
);
/** A short line of text on a soft panel. */
export const Pane: React.FC<{x: number; y: number; w?: number; at?: K; d?: number; out?: K; s?: number; c?: string; center?: boolean; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, at = 0, d = 0, out, s = 32, c = C.text, center, children, style}) => (
  <In at={at} d={d} out={out} x={x} y={y} w={w}>
    <div style={{display: 'inline-block', width: w ? '100%' : undefined, boxSizing: 'border-box', background: 'rgba(16,12,10,0.72)', border: `1.5px solid ${rgba(C.dim, 0.3)}`, borderRadius: 12, padding: '10px 20px', fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, lineHeight: 1.3, textAlign: center ? 'center' : undefined, ...style}}>{children}</div>
  </In>
);
/** A word in mono with a tinted background, for keywords inside running text. */
export const K_: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.film, children}) => <span style={{fontFamily: MONO, color: c, background: rgba(c, 0.12), borderRadius: 6, padding: '0 6px'}}>{children}</span>;
