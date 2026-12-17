// Three Kinds of Code: this video's recurring pieces, on top of the shared kit. The Z3 machine, the
// contract card and the mode gutter come from verus.tsx; here are the integer line with its rulers,
// absolutely placed labels, the amber pause question and a few small helpers.
import React from 'react';
import {C, FONT, MONO, M, rgba, useS, In, CL, H} from './kit';
import {interpolate} from 'remotion';

type K = string | number;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const SANS = FONT;

/** Absolutely placed text that fades (and drifts) in on a key, and can fade out. Always coloured. */
export const Lbl: React.FC<{x: number; y: number; s?: number; c?: string; w?: number; mono?: boolean; at?: K; d?: number; out?: K; center?: boolean; width?: number; style?: React.CSSProperties; children?: React.ReactNode}> =
  ({x, y, s = 28, c = C.text, w = 600, mono, at, d = 0, out, center, width, style, children}) => {
    const S = useS();
    if (at !== undefined && !S.on(at, d)) return null;
    const p = at === undefined ? 1 : S.ease(at, 12, d);
    const o = out === undefined ? 1 : 1 - S.lin(out, 8);
    if (o <= 0) return null;
    return (
      <div style={{position: 'absolute', left: center && width ? x - width / 2 : x, top: y, width, textAlign: center ? 'center' : undefined, opacity: p * o,
        transform: `translateY(${(1 - p) * 12}px)`, fontFamily: mono ? MONO : FONT, fontSize: s, fontWeight: w, color: c, lineHeight: 1.25, whiteSpace: width ? undefined : 'nowrap', ...style}}>{children}</div>
    );
  };

/** The amber question of a pause beat, bottom-left. */
export const Question: React.FC<{at: K; out?: K; children: React.ReactNode; y?: number; w?: number}> = ({at, out, children, y = 900, w = 1300}) => (
  <In at={at} out={out} x={100} y={y} w={w} from="left">
    <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
      <div style={{width: 10, alignSelf: 'stretch', borderRadius: 5, background: M.q}} />
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: M.q, lineHeight: 1.2}}>{children}</div>
    </div>
  </In>
);

/** Recurring element 4: the integer line. Returns an SVG group; sx maps a value to x. */
export const mkScale = (x: number, w: number, min: number, max: number) => (v: number) => x + ((v - min) / (max - min)) * w;
export const IntLine: React.FC<{x: number; y: number; w: number; min: number; max: number; ticks?: number[]; o?: number; label?: string; labelC?: string; arrows?: boolean; fs?: number; tickC?: string}> =
  ({x, y, w, min, max, ticks = [], o = 1, label, labelC = C.dim, arrows = true, fs = 26, tickC = C.dim}) => {
    const sx = mkScale(x, w, min, max);
    return (
      <g opacity={o}>
        <line x1={x - 20} y1={y} x2={x + w + 20} y2={y} stroke={C.line} strokeWidth={4} strokeLinecap="round" />
        {arrows ? <polygon points={`${x + w + 34},${y} ${x + w + 18},${y - 9} ${x + w + 18},${y + 9}`} fill={C.line} /> : null}
        {arrows ? <polygon points={`${x - 34},${y} ${x - 18},${y - 9} ${x - 18},${y + 9}`} fill={C.line} /> : null}
        {ticks.map(t => (
          <g key={t}>
            <line x1={sx(t)} y1={y - 10} x2={sx(t)} y2={y + 10} stroke={tickC} strokeWidth={3} />
            <text x={sx(t)} y={y + 44} fill={tickC} fontFamily={MONO} fontSize={fs} textAnchor="middle">{t < 0 ? '−' + -t : t}</text>
          </g>
        ))}
        {label ? <text x={x - 40} y={y + 9} fill={labelC} fontFamily={MONO} fontWeight={700} fontSize={fs + 2} textAnchor="end">{label}</text> : null}
      </g>
    );
  };

/** A rigid ruler for a Rust integer type, sitting on the integer line between a and b (screen x). */
export const Ruler: React.FC<{a: number; b: number; y: number; c?: string; label?: string; o?: number; h?: number; lit?: number; sub?: string}> = ({a, b, y, c = C.blue, label, o = 1, h = 30, lit = 0, sub}) => (
  <g opacity={o}>
    <rect x={a} y={y - h / 2} width={Math.max(0, b - a)} height={h} rx={6} fill={rgba(c, 0.18 + 0.3 * lit)} stroke={c} strokeWidth={3} />
    {label ? <text x={(a + b) / 2} y={y - h / 2 - 12} fill={c} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle">{label}</text> : null}
    {sub ? <text x={(a + b) / 2} y={y + h / 2 + 34} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{sub}</text> : null}
  </g>
);

/** Opacity helper: in on a key over n frames, out on another. */
export const op = (S: ReturnType<typeof useS>, at?: K, out?: K, n = 12) => (at === undefined ? 1 : S.lin(at, n)) * (out === undefined ? 1 : 1 - S.lin(out, 10));

/** A small grey "run" style panel with a title and mono body. */
export const Panel: React.FC<{x: number; y: number; w: number; c?: string; title: string; at?: K; out?: K; children?: React.ReactNode; from?: any}> = ({x, y, w, c = C.slate, title, at = 0, out, children, from = 'up'}) => (
  <In at={at} out={out} x={x} y={y} w={w} from={from}>
    <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, border: `2px solid ${rgba(c, 0.7)}`, background: rgba(c, 0.1), padding: '14px 20px'}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: c, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8}}>{title}</div>
      <div style={{fontFamily: MONO, fontSize: 28, color: C.text}}>{children}</div>
    </div>
  </In>
);

export const ilin = (f: number, a: number, b: number, v0 = 0, v1 = 1) => interpolate(f, [a, b], [v0, v1], CL);

/** A scene headline that can fade out on a key. */
export const Hd: React.FC<{c?: string; out?: K; children: React.ReactNode}> = ({c = C.blue, out, children}) => {
  const S = useS();
  const o = out === undefined ? 1 : 1 - S.lin(out, 10);
  return o > 0 ? <div style={{position: 'absolute', inset: 0, opacity: o}}><H color={c}>{children}</H></div> : null;
};

/** The illustration label (as Illus in fx.tsx) with an optional fade-out key. */
export const Ill: React.FC<{x: number; y: number; t?: string; at?: K; d?: number; out?: K}> = ({x, y, t = 'illustration', at, d = 0, out}) => {
  const S = useS();
  if (at !== undefined && !S.on(at, d)) return null;
  const o = (at !== undefined ? S.lin(at, 12, d) : 1) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>;
};

/** Top of line i (1-based) inside a CodeCard placed at y with font size s (no title; add title height ≈ s*1.18 + 2). */
export const lineTop = (y: number, s: number, i: number, title = false) => y + 2 + (title ? s * 0.72 * 1.25 + s * 0.68 + 1 : 0) + s * 0.5 + (i - 1) * s * 1.45;
/** A glow over one code line from a key until another. */
export const LineGlow: React.FC<{x: number; y: number; w: number; s: number; line: number; at: K; until?: K; c?: string; title?: boolean; pad?: number}> = ({x, y, w, s, line, at, until, c = C.amber, title, pad = 0}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const o = S.lin(at, 8) * (until === undefined ? 1 : 1 - S.lin(until, 8));
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: x + 2, top: lineTop(y, s, line, title) + pad, width: w - 4, height: s * 1.45, background: rgba(c, 0.16), borderLeft: `5px solid ${c}`, opacity: o}} />;
};
/** A box drawn round columns a..b (0-based, end exclusive) of a code line. */
export const ColBox: React.FC<{x: number; y: number; s: number; line: number; a: number; b: number; at: K; out?: K; c?: string; gut?: boolean; title?: boolean; fill?: string}> = ({x, y, s, line, a, b, at, out, c = C.amber, gut, title, fill}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const o = S.lin(at, 8) * (out === undefined ? 1 : 1 - S.lin(out, 8));
  if (o <= 0) return null;
  const padL = gut ? s * 1.1 : s * 0.8;
  return <div style={{position: 'absolute', left: x + 2 + padL + a * s * 0.6 - 4, top: lineTop(y, s, line, title) + 2, width: (b - a) * s * 0.6 + 8, height: s * 1.45 - 4, border: `3px solid ${c}`, borderRadius: 6, background: fill, opacity: o}} />;
};
